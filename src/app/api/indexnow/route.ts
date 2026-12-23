import { NextResponse } from 'next/server';
import { IndexNowSubmitBodySchema, type ApiResponse } from '@/domain/schemas';
import {
  getAllSitemapEntries,
  getSitemapEntriesByBucket,
} from '@/di/sitemap-response';
import {
  PRIORITY_HUB_PATHS,
  isSitemapBucketSlug,
} from '@/application/sitemap.service';
import {
  resolveIndexNowKey,
  submitIndexNowUrls,
  type IndexNowSubmitResult,
} from '@/application/indexnow.service';
import {
  BoundedSlidingWindowLimiter,
  extractClientIp,
  hashClientIp,
  readBoundedJsonBody,
  SECURITY_NO_STORE_HEADERS,
  timingSafeVerifyBearerSecret,
} from '@/application/security.service';

export const dynamic = 'force-dynamic';

// Strict critical-endpoint rate limit: max 5 IndexNow submissions per 60s per IP
const indexNowLimiter = new BoundedSlidingWindowLimiter(5, 60_000, 1_000);

export async function POST(request: Request) {
  const ipHash = hashClientIp(extractClientIp(request.headers));
  const rateCheck = indexNowLimiter.check(ipHash);

  if (!rateCheck.allowed) {
    const body: ApiResponse<never> = {
      success: false,
      error: {
        message: 'Too many IndexNow submission attempts. Please wait before retrying.',
        code: 'RATE_LIMITED',
      },
    };
    return NextResponse.json(body, {
      status: 429,
      headers: {
        ...SECURITY_NO_STORE_HEADERS,
        'Retry-After': String(rateCheck.retryAfterSec),
      },
    });
  }

  const secretCheck = timingSafeVerifyBearerSecret(
    request.headers.get('authorization'),
    process.env.INDEXNOW_SUBMIT_SECRET || process.env.REVALIDATE_SECRET
  );

  if (!secretCheck.ok) {
    const body: ApiResponse<never> = {
      success: false,
      error: {
        message: secretCheck.message,
        code: secretCheck.code,
      },
    };
    return NextResponse.json(body, {
      status: secretCheck.status,
      headers: SECURITY_NO_STORE_HEADERS,
    });
  }

  const boundedBody = await readBoundedJsonBody(request, {
    maxBytes: 32_768,
    allowEmpty: true,
  });

  if (!boundedBody.ok) {
    const body: ApiResponse<never> = {
      success: false,
      error: {
        message: boundedBody.message,
        code: boundedBody.code,
      },
    };
    return NextResponse.json(body, {
      status: boundedBody.status,
      headers: SECURITY_NO_STORE_HEADERS,
    });
  }

  const parsed = IndexNowSubmitBodySchema.safeParse(boundedBody.data ?? {});
  if (!parsed.success) {
    const body: ApiResponse<never> = {
      success: false,
      error: {
        message: 'Invalid IndexNow submission payload.',
        code: 'VALIDATION_ERROR',
      },
    };
    return NextResponse.json(body, {
      status: 400,
      headers: SECURITY_NO_STORE_HEADERS,
    });
  }

  const { scope, game, urls, dryRun } = parsed.data;
  let targetUrls: string[] = [];

  if (scope === 'priority-hubs') {
    targetUrls = [...PRIORITY_HUB_PATHS];
  } else if (scope === 'game') {
    if (!game || !isSitemapBucketSlug(game)) {
      const body: ApiResponse<never> = {
        success: false,
        error: {
          message: 'A valid game sitemap bucket slug is required when scope is "game".',
          code: 'INVALID_GAME_SLUG',
        },
      };
      return NextResponse.json(body, {
        status: 400,
        headers: SECURITY_NO_STORE_HEADERS,
      });
    }
    targetUrls = (await getSitemapEntriesByBucket(game)).map((entry) => entry.loc);
  } else if (scope === 'all') {
    targetUrls = (await getAllSitemapEntries()).map((entry) => entry.loc);
  } else if (scope === 'urls') {
    if (!urls || urls.length === 0) {
      const body: ApiResponse<never> = {
        success: false,
        error: {
          message: 'At least one URL is required when scope is "urls".',
          code: 'MISSING_URLS',
        },
      };
      return NextResponse.json(body, {
        status: 400,
        headers: SECURITY_NO_STORE_HEADERS,
      });
    }
    targetUrls = urls;
  }

  const result = await submitIndexNowUrls({
    urls: targetUrls,
    key: resolveIndexNowKey(process.env.INDEXNOW_KEY),
    dryRun,
  });

  const responseBody: ApiResponse<IndexNowSubmitResult> = result.ok
    ? {
        success: true,
        data: result,
      }
    : {
        success: false,
        error: {
          message: 'IndexNow submission failed for one or more batches.',
          code: 'INDEXNOW_ERROR',
          details: result,
        },
      };

  return NextResponse.json(responseBody, {
    status: result.ok ? 200 : 502,
    headers: SECURITY_NO_STORE_HEADERS,
  });
}
