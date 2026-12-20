# Auto-improvement playbook

This file is the standing instruction for the scheduled improvement cycle
(`.github/workflows/improvement-cycle.yml`). Claude reads it on every run.
Edit it to steer what the automation does.

## Goal

Grow Profilecode's useful traffic and conversions:

1. **Primary KPI**: test completions (`test_completed`) and app clicks
   (`app_link_clicked`, `compat_app_clicked`) per session.
2. **Secondary**: organic search clicks (Search Console), engagement rate on
   landing pages, test start rate (`test_started` / sessions on test pages).

## Site theme (stay inside it)

Profilecode is a **personality-type site**: personality tests (MBTI-style
16 types, Enneagram, DISC, 16PF), type descriptions, compatibility, travel
stories per type, and self-understanding, plus the Profilecode app.
Every change must serve visitors who come for that. Improving how well the
existing pages do their job is the work; changing what the site is about is
not.

- Do **not** add content outside the theme (news, generic travel guides,
  unrelated SEO pages, trending-keyword pages) even if a query has volume.
- Do **not** retarget the site at a country, language or audience because
  of one cycle's numbers. Localization work only for languages the site
  already supports, and only when sustained, real (non-bot) traffic shows it.
- When in doubt whether something fits the theme, do not do it; note the
  idea in the PR body instead.

## Reading the data (what does NOT count as evidence)

- **Small samples**: do not act on a segment with fewer than ~100 sessions
  in the window, or on a % change whose absolute change is under ~20
  sessions/users. With the site's current traffic, many cycles should end
  with only small, safe fixes (titles, meta descriptions, CTAs, broken
  links) or no change.
- **Likely bots / crawlers**: a country, source or page spike that is mostly
  `Direct`, with very low engagement rate or average session duration, or
  that appears suddenly from data-center-heavy countries (e.g. Singapore,
  China, US cloud regions), is treated as non-human. Call it out in the PR
  body; never base a change on it.
- **Country numbers alone never justify a change.** Use them only to
  explain other signals (e.g. a language page that real searchers reach).
- Prefer signals tied to the theme: Search Console queries about types /
  tests, landing pages for type descriptions and tests, the test funnel
  (`test_started` → `test_completed` → app click).

## Each cycle

1. Read `analytics/reports/latest.md` (this cycle's data) and
   `analytics/experiments.md` (past changes).
   Then **always write the analysis report** to
   `/tmp/auto-improve/analysis.md`, in Japanese, as a web-analytics expert
   explaining to the site owner — even when nothing will be changed and
   even for small movements. Sections:
   - **今回の要点** (3 lines max).
   - **誤解しやすい点**: movements that look important but are not (likely
     bots, small samples, seasonality, tracking artifacts), each with the
     evidence (absolute numbers, channel, engagement) and why.
   - **本当の注目点**: real signals worth watching, with numbers, and how
     confident you are (low / medium / high).
   - **確認するとよいこと**: concrete GA4 / Search Console / Cloudflare
     steps the owner can do to confirm an uncertain reading.
   - **施策の判断**: what this cycle changes (or why nothing), and ideas
     that need more data before acting.
2. **Mark merged experiments**: a row on `main` with status `proposed` was
   merged. Set it to `shipped` and fill `shipped` with the date of the
   commit that added the row
   (`git log --reverse --format=%cs -S'<id>' -- analytics/experiments.md | head -1`).
3. **Evaluate past experiments** whose status is `shipped` and that shipped at
   least 7 days ago: compare the target metric before/after using the report
   JSON files in `analytics/reports/`, then set status to `win`, `loss` or
   `inconclusive` with one line of evidence. Low traffic (<100 sessions on the
   page in either window) is `inconclusive`, not a win.
4. **Pick at most 2 improvements** with the best expected impact ÷ effort.
   Good candidates:
   - Search queries with many impressions but low CTR → better `<title>` /
     meta description on that page (en/ja content pages).
   - Landing pages with low engagement → clearer first screen, CTA to the test.
   - Test pages with drop-off (`test_started` vs `test_completed`) → UX fixes.
   - Pages that get traffic but have broken links, missing hreflang/canonical.
   Do not repeat an idea marked `loss` unless the data clearly changed.
5. **Implement** the change in the repository files.
6. **Verify**: run `node scripts/audit-seo.mjs` (must pass) and any other
   relevant script in `scripts/` (e.g. `check-travel-pages.mjs`).
7. **Log** each change as a new row in `analytics/experiments.md` with status
   `proposed`, the hypothesis, the target metric and its current value.
8. Write the PR title to `/tmp/auto-improve/pr-title.txt` and the PR body to
   `/tmp/auto-improve/pr-body.md` (in Japanese): data that motivated the
   change, what changed, the hypothesis, the metric to watch, and the
   evaluation of past experiments.

If the data shows nothing worth changing, change nothing except the
experiments log, and say so in the PR body.

## Guardrails (never break these)

- Keep each cycle small: at most ~10 files changed, excluding generated
  report files. No site-wide rewrites, no new frameworks or dependencies.
- Never touch `auth/callback.html`, Supabase config/keys, `CNAME`,
  `.well-known/`, `app-ads.txt`, `privacy-policy*`, `eula*`, or workflows in
  `.github/`.
- Do not remove or rename existing analytics events in
  `assets/js/analytics.js`; you may add new ones for new measurement.
- Keep all 11 languages working; if you change shared text, change it in
  every language file that has it, or limit the change to en/ja pages.
- Do not invent data. Quote numbers from the report, with absolute counts,
  not only percentages.
- Stay inside the site theme (see "Site theme" above).
- Do not push, merge or create PRs yourself; the workflow does that.
