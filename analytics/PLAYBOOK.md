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

## Each cycle

1. Read `analytics/reports/latest.md` (this cycle's data) and
   `analytics/experiments.md` (past changes).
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
- Do not invent data. Quote numbers from the report.
- Do not push, merge or create PRs yourself; the workflow does that.
