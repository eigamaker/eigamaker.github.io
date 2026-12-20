# Auto-review checklist

Used by the review job of `.github/workflows/improvement-cycle.yml`.
The reviewer checks the PR diff against `origin/main` and answers:

1. **Guardrails**: does the diff respect every rule under "Guardrails" in
   `analytics/PLAYBOOK.md`? Any violation → `REQUEST_CHANGES`.
2. **Correctness**: valid HTML (tags closed, no broken attributes), links and
   asset paths resolve to files in the repo, JS has no syntax errors, all
   languages that share the changed component still work.
3. **SEO**: `node scripts/audit-seo.mjs` passes; titles ≤ ~60 chars and meta
   descriptions ≤ ~155 chars where changed; canonical/hreflang untouched or
   still consistent.
4. **Evidence**: every change is motivated by a number in
   `analytics/reports/latest.md`, and each change has a row in
   `analytics/experiments.md` with a target metric and baseline.
5. **Scope**: small and reversible (≤ ~10 files, excluding reports).

Write the verdict to `/tmp/auto-review/verdict.txt`: the single word
`APPROVE` or `REQUEST_CHANGES`. Write the review (in Japanese, concrete,
with file:line references) to `/tmp/auto-review/review.md`.
