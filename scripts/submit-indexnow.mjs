#!/usr/bin/env node
/**
 * Standalone IndexNow submission CLI for Ascalon.fun (zero external deps).
 *
 * Flags:
 *   --site=https://ascalon.fun   Target site origin (default env NEXT_PUBLIC_SITE_URL)
 *   --key=<key>                  IndexNow key (default env INDEXNOW_KEY or verified key)
 *   --sitemap=/sitemap.xml       Sitemap path to crawl for URLs
 *   --game=<slug>                Filter to a single game (uses /sitemaps/<slug>.xml if live, else filters /sitemap.xml)
 *   --hubs-only                  Submit only top-level hub/tier-list/reroll/codes/teams/guides paths
 *   --dry-run                    Verify key file and print URL count without POSTing to IndexNow
 */

const DEFAULT_SITE = (process.env.NEXT_PUBLIC_SITE_URL || 'https://ascalon.fun').replace(/\/$/, '');
const DEFAULT_KEY = process.env.INDEXNOW_KEY || 'a5ca10n7f9e2b4d8c1a3e5f7092468ab';
const INDEXNOW_ENDPOINT = 'https://api.indexnow.org/indexnow';
const MAX_BATCH_SIZE = 500;

function parseArgs(argv) {
  const opts = {
    site: DEFAULT_SITE,
    key: DEFAULT_KEY,
    sitemap: '/sitemap.xml',
    game: '',
    hubsOnly: false,
    dryRun: false,
  };

  for (const arg of argv) {
    if (arg === '--dry-run') opts.dryRun = true;
    else if (arg === '--hubs-only') opts.hubsOnly = true;
    else if (arg.startsWith('--site=')) opts.site = arg.slice(7).replace(/\/$/, '');
    else if (arg.startsWith('--key=')) opts.key = arg.slice(6).trim();
    else if (arg.startsWith('--sitemap=')) {
      const value = arg.slice(10).trim();
      opts.sitemap = value.startsWith('/') ? value : `/${value}`;
    } else if (arg.startsWith('--game=')) opts.game = arg.slice(7).trim().toLowerCase();
  }

  return opts;
}

function decodeXmlEntities(value) {
  return value
    .replaceAll('&amp;', '&')
    .replaceAll('&lt;', '<')
    .replaceAll('&gt;', '>')
    .replaceAll('&quot;', '"')
    .replaceAll('&apos;', "'");
}

function extractLocUrls(xml, expectedOrigin) {
  const matches = xml.matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/gi);
  const seen = new Set();
  const urls = [];

  for (const match of matches) {
    const raw = decodeXmlEntities(match[1].trim());
    try {
      const parsed = new URL(raw);
      if (parsed.origin !== expectedOrigin) continue;
      parsed.hash = '';
      const href = parsed.toString();
      if (seen.has(href)) continue;
      seen.add(href);
      urls.push(href);
    } catch {
      // Skip malformed URLs
    }
  }

  return urls;
}

function isHubPath(pathname) {
  if (pathname === '/') return true;
  const parts = pathname.split('/').filter(Boolean);
  if (parts.length === 1) return true;
  if (parts.length === 2) {
    return [
      'tier-list',
      'reroll',
      'gacha-reroll',
      'characters',
      'operators',
      'arcana',
      'guides',
      'codes',
      'teams',
      'weapons-gear',
      'combat-guide',
      'gameplay',
      'pc-specs',
      'selectors',
      'anima-kibo',
      'gacha-kibo',
      'aic-factory',
      'discs',
    ].includes(parts[1]);
  }
  return false;
}

function chunk(items, size) {
  const out = [];
  for (let i = 0; i < items.length; i += size) {
    out.push(items.slice(i, i + size));
  }
  return out;
}

async function fetchText(url) {
  const res = await fetch(url, { signal: AbortSignal.timeout(15_000) });
  const text = await res.text();
  return { status: res.status, ok: res.ok, text };
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  const siteOrigin = new URL(opts.site).origin;
  const host = new URL(opts.site).host;
  const keyLocation = `${opts.site}/${opts.key}.txt`;

  // 1. Verify live key file is reachable and matches exactly
  const keyRes = await fetchText(keyLocation);
  if (!keyRes.ok || keyRes.text.trim() !== opts.key) {
    console.error(
      `ERROR: Key verification failed at ${keyLocation} (HTTP ${keyRes.status}, body length ${keyRes.text.trim().length}).`
    );
    process.exit(1);
  }
  console.log(`Key verified: ${keyLocation} (HTTP ${keyRes.status})`);

  // 2. Fetch sitemap (try per-game sitemap first when --game is specified)
  let xml = '';
  let fetchedFrom = `${opts.site}${opts.sitemap}`;
  if (opts.game) {
    const gameSitemapUrl = `${opts.site}/sitemaps/${opts.game}.xml`;
    const gameRes = await fetchText(gameSitemapUrl);
    if (gameRes.ok && gameRes.text.includes('<urlset')) {
      xml = gameRes.text;
      fetchedFrom = gameSitemapUrl;
    } else {
      const fallbackRes = await fetchText(fetchedFrom);
      if (!fallbackRes.ok) {
        console.error(`ERROR: Failed to fetch sitemap at ${fetchedFrom} (HTTP ${fallbackRes.status}).`);
        process.exit(1);
      }
      xml = fallbackRes.text;
    }
  } else {
    const sitemapRes = await fetchText(fetchedFrom);
    if (!sitemapRes.ok) {
      console.error(`ERROR: Failed to fetch sitemap at ${fetchedFrom} (HTTP ${sitemapRes.status}).`);
      process.exit(1);
    }
    xml = sitemapRes.text;
  }

  let urls = extractLocUrls(xml, siteOrigin);
  if (opts.game && !fetchedFrom.endsWith(`/sitemaps/${opts.game}.xml`)) {
    urls = urls.filter((u) => {
      const seg = new URL(u).pathname.split('/')[1] || '';
      return seg === opts.game;
    });
  }
  if (opts.hubsOnly) {
    urls = urls.filter((u) => isHubPath(new URL(u).pathname));
  }

  console.log(`Source: ${fetchedFrom} | URLs matched: ${urls.length}`);
  if (urls.length === 0) {
    console.error('ERROR: No matching URLs found to submit.');
    process.exit(1);
  }

  if (opts.dryRun) {
    console.log('DRY RUN — Sample URLs:');
    for (const sample of urls.slice(0, 12)) {
      console.log(`  - ${sample}`);
    }
    return;
  }

  // 3. Submit chunks to IndexNow
  const batches = chunk(urls, MAX_BATCH_SIZE);
  let totalSubmitted = 0;
  let failed = false;

  for (let i = 0; i < batches.length; i++) {
    const batch = batches[i];
    const payload = {
      host,
      key: opts.key,
      keyLocation,
      urlList: batch,
    };

    const res = await fetch(INDEXNOW_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(15_000),
    });

    const ok = res.status === 200 || res.status === 202;
    console.log(
      `Batch ${i + 1}/${batches.length}: ${batch.length} URLs -> HTTP ${res.status} (${ok ? 'OK' : 'FAILED'})`
    );
    if (!ok) {
      const detail = await res.text().catch(() => '');
      if (detail) console.error(`  Response: ${detail.slice(0, 300)}`);
      failed = true;
    } else {
      totalSubmitted += batch.length;
    }
  }

  console.log(`Total submitted successfully: ${totalSubmitted}/${urls.length}`);
  if (failed) process.exit(1);
}

main().catch((err) => {
  console.error('ERROR:', err instanceof Error ? err.message : err);
  process.exit(1);
});
