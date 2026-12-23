import { SITE_URL } from './seo.service';

export const DEFAULT_INDEXNOW_KEY = 'a5ca10n7f9e2b4d8c1a3e5f7092468ab';
export const INDEXNOW_ENDPOINT = 'https://api.indexnow.org/indexnow';
export const INDEXNOW_MAX_BATCH_SIZE = 500;

const INDEXNOW_KEY_PATTERN = /^[a-zA-Z0-9-]{8,128}$/;

export interface IndexNowPayload {
  readonly host: string;
  readonly key: string;
  readonly keyLocation: string;
  readonly urlList: string[];
}

export interface IndexNowBatchResult {
  readonly count: number;
  readonly status: number;
  readonly ok: boolean;
  readonly error?: string;
}

export interface IndexNowSubmitResult {
  readonly ok: boolean;
  readonly dryRun: boolean;
  readonly host: string;
  readonly keyLocation: string;
  readonly submittedCount: number;
  readonly batches: IndexNowBatchResult[];
  readonly sampleUrls?: string[];
}

/** Validates an IndexNow key or falls back to the verified Ascalon.fun key file in public/. */
export function resolveIndexNowKey(envKey?: string): string {
  const trimmed = envKey?.trim() ?? '';
  if (trimmed && INDEXNOW_KEY_PATTERN.test(trimmed)) {
    return trimmed;
  }
  return DEFAULT_INDEXNOW_KEY;
}

/**
 * Resolves relative paths against siteUrl, strictly rejects off-origin URLs,
 * strips URL fragments, and deduplicates while preserving order.
 */
export function normalizeIndexNowUrls(
  inputs: readonly string[],
  siteUrl: string = SITE_URL
): string[] {
  const base = new URL(siteUrl);
  const expectedOrigin = base.origin;
  const seen = new Set<string>();
  const normalized: string[] = [];

  for (const raw of inputs) {
    const trimmed = raw.trim();
    if (!trimmed) continue;

    let parsed: URL;
    try {
      parsed = /^https?:\/\//i.test(trimmed)
        ? new URL(trimmed)
        : new URL(trimmed.startsWith('/') ? trimmed : `/${trimmed}`, base);
    } catch {
      continue;
    }

    if (parsed.origin !== expectedOrigin) continue;
    parsed.hash = '';
    const href = parsed.toString();
    if (seen.has(href)) continue;
    seen.add(href);
    normalized.push(href);
  }

  return normalized;
}

/** Builds a spec-compliant IndexNow JSON payload for a single host. */
export function buildIndexNowPayload(input: {
  readonly urls: readonly string[];
  readonly siteUrl?: string;
  readonly key?: string;
}): IndexNowPayload {
  const normalizedSiteUrl = (input.siteUrl || SITE_URL).replace(/\/$/, '');
  const host = new URL(normalizedSiteUrl).host;
  const key = resolveIndexNowKey(input.key);
  const urlList = normalizeIndexNowUrls(input.urls, normalizedSiteUrl);

  return {
    host,
    key,
    keyLocation: `${normalizedSiteUrl}/${key}.txt`,
    urlList,
  };
}

/** Splits an array into bounded sequential chunks. */
export function chunkArray<T>(items: readonly T[], size: number): T[][] {
  const safeSize = Math.max(1, Math.floor(size));
  const chunks: T[][] = [];
  for (let i = 0; i < items.length; i += safeSize) {
    chunks.push(items.slice(i, i + safeSize));
  }
  return chunks;
}

/** Submits same-origin URLs to IndexNow in bounded batches (or validates via dryRun). */
export async function submitIndexNowUrls(options: {
  readonly urls: readonly string[];
  readonly siteUrl?: string;
  readonly key?: string;
  readonly endpoint?: string;
  readonly dryRun?: boolean;
  readonly fetchImpl?: typeof fetch;
}): Promise<IndexNowSubmitResult> {
  const normalizedSiteUrl = (options.siteUrl || SITE_URL).replace(/\/$/, '');
  const host = new URL(normalizedSiteUrl).host;
  const key = resolveIndexNowKey(options.key);
  const keyLocation = `${normalizedSiteUrl}/${key}.txt`;
  const dryRun = Boolean(options.dryRun);
  const endpoint = options.endpoint || INDEXNOW_ENDPOINT;
  const fetchImpl = options.fetchImpl ?? fetch;
  const normalized = normalizeIndexNowUrls(options.urls, normalizedSiteUrl);

  if (normalized.length === 0) {
    return {
      ok: false,
      dryRun,
      host,
      keyLocation,
      submittedCount: 0,
      batches: [],
    };
  }

  const chunks = chunkArray(normalized, INDEXNOW_MAX_BATCH_SIZE);

  if (dryRun) {
    return {
      ok: true,
      dryRun: true,
      host,
      keyLocation,
      submittedCount: normalized.length,
      batches: chunks.map((chunk) => ({
        count: chunk.length,
        status: 0,
        ok: true,
      })),
      sampleUrls: normalized.slice(0, 10),
    };
  }

  const batches: IndexNowBatchResult[] = [];
  let allOk = true;

  for (const chunk of chunks) {
    const payload: IndexNowPayload = {
      host,
      key,
      keyLocation,
      urlList: chunk,
    };

    try {
      const response = await fetchImpl(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json; charset=utf-8',
        },
        body: JSON.stringify(payload),
        signal: AbortSignal.timeout(15_000),
      });
      const batchOk = response.status === 200 || response.status === 202;
      if (!batchOk) allOk = false;
      batches.push({
        count: chunk.length,
        status: response.status,
        ok: batchOk,
        ...(batchOk ? {} : { error: `IndexNow returned HTTP ${response.status}` }),
      });
    } catch (error) {
      allOk = false;
      batches.push({
        count: chunk.length,
        status: 0,
        ok: false,
        error: error instanceof Error ? error.message : 'Network error submitting to IndexNow',
      });
    }
  }

  return {
    ok: allOk,
    dryRun: false,
    host,
    keyLocation,
    submittedCount: normalized.length,
    batches,
  };
}
