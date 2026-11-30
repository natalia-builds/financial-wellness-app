# Roadmap tracking

- **Status:** Decided
- **Date:** 2026-11-08
- **Issue:** None. Settled in pull request [#55](https://github.com/natalia-builds/financial-wellness-app/pull/55).

## Question

Where the status of the roadmap should live. The same status was kept in four places (the brief's roadmap, its Next Steps, Issue #16, and the README), and they had already fallen out of date.

## Options compared

1. **Status in several documents (replaced):** the brief's roadmap, its Next Steps, a list in Issue #16, and the README each held a copy. They fell out of date.
2. **GitHub milestones and labels (chosen):** milestones update themselves as Issues close.
3. **A GitHub Projects board (left out):** for one maintainer, it would be one more thing to keep in sync.

## Decision

Each roadmap stage is a GitHub milestone, and every piece of work is an Issue assigned to one. Two labels show readiness: "ready to build" and "needs a detailed plan." The [concept brief](../concept-brief.md) explains the order and why, and status lives only in the milestones.

## Consequences

- This replaces tracking status in the brief's roadmap, its Next Steps, and a list in Issue #16, because keeping the same status in several places let them fall out of date.
- A GitHub Projects board was left out because, for one maintainer, it would be one more thing to keep in sync.
