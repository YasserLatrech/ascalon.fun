#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';

const SITE_URL = process.env.SITE_URL || 'https://ascalon.fun';
const WRITE_REPORT = process.argv.includes('--write');
const SKIP_LIVE = process.argv.includes('--offline');
const today = new Date();
const todayIso = today.toISOString().slice(0, 10);

const LIVE_SLUGS = [
  'starsavior',
  'arknights-endfield',
  'azur-promilia',
  'silver-palace',
  'nte',
  'stella-sora',
  'ananta',
  'blue-archive',
  'wizardry-daphne',
  'g-generation-eternal',
  'fate-grand-order',
  'arknights',
  'slime-isekai-memories',
  'puzzle-and-dragons',
  'pixel-heroes',
  'bang-dream-on',
];

const MONTHS = {
  jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5,
  jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11,
};

function parseEndDate(periodText) {
  const cleaned = String(periodText).replace(/\s+/g, ' ').trim();
  const rangeParts = cleaned.split(/\s*[–—~-]\s*/);
  const candidate = rangeParts.length >= 2 ? rangeParts[rangeParts.length - 1] : cleaned;
  const m = candidate.match(/\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\.?\s+(\d{1,2})(?!\d)(?:,?\s+(20\d{2}))?/i);
  if (!m) return null;
  const month = MONTHS[m[1].slice(0, 3).toLowerCase()];
  const day = Number(m[2]);
  let year = m[3] ? Number(m[3]) : today.getUTCFullYear();
  if (!m[3] && month === 0 && today.getUTCMonth() === 11) year += 1;
  if (!m[3] && month === 11 && today.getUTCMonth() === 0) year -= 1;
  return new Date(Date.UTC(year, month, day, 23, 59, 59));
}

const expiredAlerts = [];
const dbDir = path.join(process.cwd(), 'src', 'infrastructure', 'db');
if (fs.existsSync(dbDir)) {
  for (const name of fs.readdirSync(dbDir).filter((f) => f.endsWith('-data.ts')).sort()) {
    const content = fs.readFileSync(path.join(dbDir, name), 'utf8');
    const periodMatches = [...content.matchAll(/(?:period|periodLabel|["']periodLabel["']):\s*['"]([^'"]+)['"]/g)];
    for (const m of periodMatches) {
      const p = m[1];
      if (/started |ended|expired|archive|concluded|bi-weekly|active standard|permanent|active dec \d{4}/i.test(p)) continue;
      const end = parseEndDate(p);
      if (end && end.getTime() < today.getTime()) {
        expiredAlerts.push({ file: name, period: p, expiredOn: end.toISOString().slice(0, 10) });
      }
    }
  }
}

// Also verify active LiveJstCountdown targets inside StarSaviorTopMacro.tsx (outside <details> archives)
const topMacroPath = path.join(process.cwd(), 'src', 'components', 'macro', 'StarSaviorTopMacro.tsx');
if (fs.existsSync(topMacroPath)) {
  const macroSrc = fs.readFileSync(topMacroPath, 'utf8').replace(/<details[\s\S]*?<\/details>/g, '');
  for (const m of macroSrc.matchAll(/targetIso="([^"]+)"/g)) {
    const dt = new Date(m[1]);
    if (!Number.isNaN(dt.getTime()) && dt.getTime() < today.getTime()) {
      expiredAlerts.push({ file: 'StarSaviorTopMacro.tsx', period: m[1], expiredOn: dt.toISOString().slice(0, 10) });
    }
  }
}

const liveResults = [];
const seoEndpoints = ['sitemap.xml', 'sitemap-index.xml', 'robots.txt', 'llms.txt', 'ads.txt'];
const seoResults = [];
const mojiRe = /\u00e2\u20ac\u201d|\u00e2\u20ac\u201c|\u00c2\u00b7|\u00e2\u2020\u2019|\u00e2\u02dc\u2026|\u00e2\u02dc\u2020|\u00e2\u20ac\u00a2|\uFFFD/g;
if (!SKIP_LIVE) {
  await Promise.all(
    seoEndpoints.map(async (ep) => {
      try {
        const res = await fetch(`${SITE_URL}/${ep}`, {
          headers: { 'User-Agent': 'AscalonFreshnessWatchdog/1.0' },
          signal: AbortSignal.timeout(15000),
        });
        seoResults.push({ ep, status: res.status });
      } catch (err) {
        seoResults.push({ ep, status: 0, error: String(err.message || err) });
      }
    }),
  );
  await Promise.all(
    LIVE_SLUGS.map(async (slug) => {
      const url = `${SITE_URL}/${slug}`;
      const start = Date.now();
      try {
        const res = await fetch(url, {
          headers: { 'User-Agent': 'AscalonFreshnessWatchdog/1.0' },
          signal: AbortSignal.timeout(15000),
        });
        const html = await res.text();
        const moji = (html.match(mojiRe) || []).length;
        liveResults.push({ slug, status: res.status, ms: Date.now() - start, moji });
      } catch (err) {
        liveResults.push({ slug, status: 0, ms: Date.now() - start, moji: 0, error: String(err.message || err) });
      }
    }),
  );
  liveResults.sort((a, b) => a.slug.localeCompare(b.slug));
}

const lines = [
  `# Ascalon.fun Freshness & Health Status`,
  ``,
  `Checked: **${today.toISOString()}** (\`${todayIso}\`)`,
  ``,
  `## Expired Banner Alerts (${expiredAlerts.length})`,
  ``,
];

if (expiredAlerts.length === 0) {
  lines.push(`No expired active banner periods detected.`);
} else {
  lines.push(`| Dataset | Expired On | Period String |`);
  lines.push(`|---|---|---|`);
  for (const a of expiredAlerts) {
    lines.push(`| \`${a.file}\` | ${a.expiredOn} | ${a.period} |`);
  }
}

if (!SKIP_LIVE) {
  const seoOk = seoResults.filter((r) => r.status === 200).length;
  lines.push(``, `## SEO Endpoints (${seoOk}/${seoEndpoints.length} OK)`, ``);
  lines.push(`| Endpoint | HTTP |`);
  lines.push(`|---|---|`);
  for (const r of seoResults.sort((a, b) => a.ep.localeCompare(b.ep))) {
    lines.push(`| \`/${r.ep}\` | ${r.status || 'ERR'} |`);
  }
  const okCount = liveResults.filter((r) => r.status === 200 && r.moji === 0).length;
  lines.push(``, `## Live Hub Health (${okCount}/${LIVE_SLUGS.length} OK)`, ``);
  lines.push(`| Hub | HTTP | Latency | Mojibake |`);
  lines.push(`|---|---|---|---|`);
  for (const r of liveResults) {
    lines.push(`| \`/${r.slug}\` | ${r.status || 'ERR'} | ${r.ms}ms | ${r.moji} |`);
  }
}

const report = lines.join('\n') + '\n';
console.log(report);

if (WRITE_REPORT) {
  const outPath = path.join(process.cwd(), 'docs', 'freshness-status.md');
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, report, 'utf8');
  console.log(`Wrote ${outPath}`);
}

const hasLiveFail =
  !SKIP_LIVE &&
  (liveResults.some((r) => r.status !== 200 || r.moji > 0) ||
    seoResults.some((r) => r.status !== 200));
if (hasLiveFail || expiredAlerts.length > 0) {
  process.exitCode = 1;
}
