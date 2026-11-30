# Measuring progress

- **Status:** Decided
- **Date:** 2026-11-08
- **Issue:** [#23](https://github.com/natalia-builds/financial-wellness-app/issues/23)

## Question

How to tell whether the Phase 1 tools help people without tracking anyone. The Issue named four measures to count: visits to each page as totals, "Was this helpful?" under each tool's results, an optional "Have you moved on to a new goal?" question, and whether each calculator was used, as totals.

## Options compared

1. **Cloudflare Web Analytics:** free and already part of the host, but it only counts page visits. It can't count button answers, so it can't record "Was this helpful?" on its own.
2. **GoatCounter (chosen):** free for non-commercial sites, open source, no cookies, counts visits and button clicks, with a ready-made dashboard. Very little code and no server code of its own. The trade-off is that a second company, besides Cloudflare, receives each visit. It uses a daily-changing hash, so it can't follow a person across days.
3. **A counter of its own on Cloudflare** (a Pages Function plus a database): no new company and no outside script, and good practice for the server code and database Phase 2 will need. It is more to build and maintain, with no dashboard. Not chosen for now, so the success measures can run sooner with little upkeep.

## Decision

Phase 1 will not track individuals. It relies on anonymous totals and optional questions, including asking people directly whether they've moved on to a new goal. Totals of page visits, calculator use, and button answers ("Was this helpful?" and the goal question) are counted with [GoatCounter](https://www.goatcounter.com/). It sets no cookies, and the site serves its own copy of its script. Nothing a person types is ever sent, and answers are buttons, never typed text. Counting runs only on the live site.

## Consequences

- The trade-off is that a second company, besides Cloudflare, receives each visit. It uses a daily-changing hash, so it can't follow a person across days.
- Cloudflare Web Analytics can't count button answers, and a counter of its own would be more to build with no dashboard.
- Counting code is small and in one place, so switching tools later wouldn't need a rewrite.
- This choice doesn't decide the Phase 2 database.
- The principle of not tracking individuals was first recorded on 2026-11-01 ([pull request #9](https://github.com/natalia-builds/financial-wellness-app/pull/9)). With no accounts, the tool can't follow one person between tiers, so asking directly keeps everyone anonymous, though answers are self-reported and less exact. GoatCounter was chosen on 2026-11-08.
