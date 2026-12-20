// Fetch web analytics for the auto-improvement cycle and write a report.
//
// Sources (each optional; missing credentials => that source is skipped):
//   - GA4 Data API          (env GA4_PROPERTY_ID)
//   - Search Console API    (env GSC_SITE_URL, e.g. "sc-domain:profilecode.codes")
//   Both use one Google service account: env GOOGLE_SERVICE_ACCOUNT_JSON
//   (the JSON key itself, not a path).
//
// Output:
//   analytics/reports/<YYYY-MM-DD>.json  raw rows, current vs previous window
//   analytics/reports/<YYYY-MM-DD>.md    human/LLM-readable summary
//   analytics/reports/latest.md          copy of the newest summary
//
// Usage:
//   node scripts/analytics/fetch-analytics.mjs [--days 7] [--sample]
//   --sample writes a report from bundled fake data (for testing the pipeline).

import { writeFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(fileURLToPath(import.meta.url), '..', '..', '..');
const OUT_DIR = join(ROOT, 'analytics', 'reports');

const args = process.argv.slice(2);
const DAYS = Number(args[args.indexOf('--days') + 1]) || 7;
const SAMPLE = args.includes('--sample');

// ---------------------------------------------------------------- dates ----
// GA4/GSC data for "yesterday" can be incomplete; GSC lags ~2-3 days.
function isoDate(d) {
  return d.toISOString().slice(0, 10);
}
function windowFor(lagDays) {
  const end = new Date();
  end.setUTCDate(end.getUTCDate() - lagDays);
  const start = new Date(end);
  start.setUTCDate(start.getUTCDate() - (DAYS - 1));
  const prevEnd = new Date(start);
  prevEnd.setUTCDate(prevEnd.getUTCDate() - 1);
  const prevStart = new Date(prevEnd);
  prevStart.setUTCDate(prevStart.getUTCDate() - (DAYS - 1));
  return {
    current: { startDate: isoDate(start), endDate: isoDate(end) },
    previous: { startDate: isoDate(prevStart), endDate: isoDate(prevEnd) },
  };
}

// ----------------------------------------------------------------- auth ----
async function googleToken(scopes) {
  const raw = process.env.GOOGLE_SERVICE_ACCOUNT_JSON;
  if (!raw) return null;
  const { GoogleAuth } = await import('google-auth-library');
  const auth = new GoogleAuth({ credentials: JSON.parse(raw), scopes });
  const client = await auth.getClient();
  const { token } = await client.getAccessToken();
  return token;
}

async function postJson(url, token, body) {
  const res = await fetch(url, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`${res.status} ${url}: ${await res.text()}`);
  return res.json();
}

// ------------------------------------------------------------------ GA4 ----
const GA4_REPORTS = {
  overview: {
    metrics: ['activeUsers', 'newUsers', 'sessions', 'screenPageViews', 'engagementRate', 'averageSessionDuration', 'bounceRate'],
  },
  pages: {
    dimensions: ['pagePath'],
    metrics: ['screenPageViews', 'activeUsers', 'engagementRate', 'averageSessionDuration'],
    limit: 50,
  },
  landingPages: {
    dimensions: ['landingPage'],
    metrics: ['sessions', 'engagementRate', 'bounceRate', 'keyEvents'],
    limit: 40,
  },
  channels: {
    dimensions: ['sessionDefaultChannelGroup'],
    metrics: ['sessions', 'engagementRate', 'keyEvents'],
  },
  sources: {
    dimensions: ['sessionSource'],
    metrics: ['sessions', 'engagementRate'],
    limit: 20,
  },
  devices: {
    dimensions: ['deviceCategory'],
    metrics: ['sessions', 'engagementRate', 'averageSessionDuration'],
  },
  languages: {
    dimensions: ['language'],
    metrics: ['activeUsers', 'sessions'],
    limit: 20,
  },
  // Engagement per country/channel helps spot bot traffic (Direct-heavy,
  // near-zero engagement spikes).
  countries: {
    dimensions: ['country'],
    metrics: ['activeUsers', 'sessions', 'engagementRate', 'averageSessionDuration'],
    limit: 20,
  },
  countryChannels: {
    dimensions: ['country', 'sessionDefaultChannelGroup'],
    metrics: ['sessions', 'engagementRate', 'averageSessionDuration'],
    limit: 30,
  },
  events: {
    dimensions: ['eventName'],
    metrics: ['eventCount', 'totalUsers'],
    limit: 60,
  },
};

function gaRows(resp) {
  const dims = (resp.dimensionHeaders || []).map((h) => h.name);
  const mets = (resp.metricHeaders || []).map((h) => h.name);
  return (resp.rows || []).map((r) => {
    const o = {};
    dims.forEach((d, i) => (o[d] = r.dimensionValues[i].value));
    mets.forEach((m, i) => (o[m] = Number(r.metricValues[i].value)));
    return o;
  });
}

async function fetchGa4() {
  const property = process.env.GA4_PROPERTY_ID;
  if (!property) return { skipped: 'GA4_PROPERTY_ID not set' };
  const token = await googleToken(['https://www.googleapis.com/auth/analytics.readonly']);
  if (!token) return { skipped: 'GOOGLE_SERVICE_ACCOUNT_JSON not set' };
  const win = windowFor(1);
  const url = `https://analyticsdata.googleapis.com/v1beta/properties/${property}:runReport`;
  const out = { window: win, reports: {} };
  for (const [name, spec] of Object.entries(GA4_REPORTS)) {
    const result = {};
    for (const which of ['current', 'previous']) {
      const body = {
        dateRanges: [win[which]],
        dimensions: (spec.dimensions || []).map((n) => ({ name: n })),
        metrics: spec.metrics.map((n) => ({ name: n })),
        limit: spec.limit || 100,
      };
      if (spec.metrics[0]) body.orderBys = [{ metric: { metricName: spec.metrics[0] }, desc: true }];
      result[which] = gaRows(await postJson(url, token, body));
    }
    out.reports[name] = result;
  }
  return out;
}

// --------------------------------------------------------- Search Console ----
async function fetchGsc() {
  const site = process.env.GSC_SITE_URL;
  if (!site) return { skipped: 'GSC_SITE_URL not set' };
  const token = await googleToken(['https://www.googleapis.com/auth/webmasters.readonly']);
  if (!token) return { skipped: 'GOOGLE_SERVICE_ACCOUNT_JSON not set' };
  const win = windowFor(3);
  const url = `https://www.googleapis.com/webmasters/v3/sites/${encodeURIComponent(site)}/searchAnalytics/query`;
  const out = { window: win, reports: {} };
  const specs = { queries: ['query'], pages: ['page'], queryPage: ['query', 'page'], countries: ['country'] };
  for (const [name, dimensions] of Object.entries(specs)) {
    const result = {};
    for (const which of ['current', 'previous']) {
      const resp = await postJson(url, token, { ...win[which], dimensions, rowLimit: name === 'queryPage' ? 100 : 50 });
      result[which] = (resp.rows || []).map((r) => {
        const o = {};
        dimensions.forEach((d, i) => (o[d] = r.keys[i]));
        return { ...o, clicks: r.clicks, impressions: r.impressions, ctr: r.ctr, position: r.position };
      });
    }
    out.reports[name] = result;
  }
  return out;
}

// --------------------------------------------------------------- report ----
const fmt = (n) => (typeof n !== 'number' ? String(n) : Math.abs(n) < 1 && n !== 0 ? (n * 100).toFixed(1) + '%' : Number.isInteger(n) ? String(n) : n.toFixed(1));
function delta(cur, prev) {
  if (typeof cur !== 'number' || typeof prev !== 'number') return '';
  if (prev === 0) return cur === 0 ? '±0' : 'new';
  const pct = ((cur - prev) / prev) * 100;
  return (pct >= 0 ? '+' : '') + pct.toFixed(0) + '%';
}

function table(cur, prev, keys) {
  if (!cur || !cur.length) return '_no data_\n';
  const dimKeys = keys.filter((k) => typeof cur[0][k] === 'string');
  const metKeys = keys.filter((k) => typeof cur[0][k] === 'number');
  const idx = new Map((prev || []).map((r) => [dimKeys.map((k) => r[k]).join('|'), r]));
  const head = `| ${[...dimKeys, ...metKeys.flatMap((m) => [m, 'Δ'])].join(' | ')} |`;
  const sep = `|${head.split('|').slice(1, -1).map(() => '---').join('|')}|`;
  const rows = cur.map((r) => {
    const p = idx.get(dimKeys.map((k) => r[k]).join('|')) || {};
    return `| ${[...dimKeys.map((k) => r[k]), ...metKeys.flatMap((m) => [fmt(r[m]), delta(r[m], p[m])])].join(' | ')} |`;
  });
  return [head, sep, ...rows].join('\n') + '\n';
}

function summarize(data) {
  const lines = [`# Analytics report ${data.generatedAt.slice(0, 10)}`, ''];
  lines.push(`Window: last ${DAYS} days vs the ${DAYS} days before. Δ = change vs previous window.`, '');
  const ga = data.ga4;
  if (ga.skipped) lines.push(`## GA4\n\n_skipped: ${ga.skipped}_\n`);
  else {
    lines.push(`## GA4 (${ga.window.current.startDate} – ${ga.window.current.endDate})`, '');
    for (const [name, r] of Object.entries(ga.reports)) {
      const keys = r.current[0] ? Object.keys(r.current[0]) : [];
      lines.push(`### ${name}`, '', table(r.current.slice(0, 30), r.previous, keys));
    }
  }
  const gsc = data.gsc;
  if (gsc.skipped) lines.push(`## Search Console\n\n_skipped: ${gsc.skipped}_\n`);
  else {
    lines.push(`## Search Console (${gsc.window.current.startDate} – ${gsc.window.current.endDate})`, '');
    for (const [name, r] of Object.entries(gsc.reports)) {
      const keys = r.current[0] ? Object.keys(r.current[0]) : [];
      lines.push(`### ${name}`, '', table(r.current.slice(0, 30), r.previous, keys));
    }
    // Opportunity list: high impressions, low CTR, position 4-20.
    const opp = (gsc.reports.queryPage.current || [])
      .filter((r) => r.impressions >= 20 && r.position >= 4 && r.position <= 20 && r.ctr < 0.05)
      .sort((a, b) => b.impressions - a.impressions)
      .slice(0, 15);
    lines.push('### Opportunities (impressions ≥20, position 4–20, CTR <5%)', '', table(opp, [], opp[0] ? Object.keys(opp[0]) : []));
  }
  return lines.join('\n');
}

// ----------------------------------------------------------------- main ----
async function main() {
  let data;
  if (SAMPLE) {
    data = JSON.parse(readFileSync(join(ROOT, 'scripts', 'analytics', 'sample-data.json'), 'utf8'));
    data.generatedAt = new Date().toISOString();
  } else {
    const [ga4, gsc] = await Promise.all([fetchGa4(), fetchGsc()]);
    data = { generatedAt: new Date().toISOString(), days: DAYS, ga4, gsc };
  }
  if (data.ga4.skipped && data.gsc.skipped) {
    console.error('No analytics source configured (GA4 and Search Console both skipped).');
    console.error(`GA4: ${data.ga4.skipped} / GSC: ${data.gsc.skipped}`);
    process.exit(2);
  }
  mkdirSync(OUT_DIR, { recursive: true });
  const day = data.generatedAt.slice(0, 10);
  const md = summarize(data);
  writeFileSync(join(OUT_DIR, `${day}.json`), JSON.stringify(data, null, 2));
  writeFileSync(join(OUT_DIR, `${day}.md`), md);
  writeFileSync(join(OUT_DIR, 'latest.md'), md);
  console.log(`wrote analytics/reports/${day}.{json,md} and latest.md`);
}

main().catch((e) => {
  console.error(e);
  process.exit(1);
});
