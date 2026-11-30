# Tools page

- **Status:** Decided
- **Date:** 2026-11-07
- **Issue:** [#33](https://github.com/natalia-builds/financial-wellness-app/issues/33)

## Question

How a page that lists every tool should group them. The page structure had to be settled before the launch checks, so those checks test the layout that will stay.

## Options compared

1. **Group by goal (replaced):** group tool cards under goal-based headings such as "Understand debt and credit" and "Plan ahead", once there are enough tools for the groups to feel full. The earlier Issue ([#29](https://github.com/natalia-builds/financial-wellness-app/issues/29)) said to wait for more tools, because two tools can't fill two groups, and to keep "Tier" labels off the page, because they can read as ranking people. Its mockup was Option C on a private card options canvas.
2. **Group from simplest to most advanced (chosen):** Getting started, Building habits, and Planning ahead, with only groups that have tools shown.

## Decision

Tools appear as clickable cards with an icon and a description. A tools page lists them in groups ordered from simplest to most advanced: Getting started, Building habits, and Planning ahead. The group names describe topics, never the person's level, and only groups with tools are shown.

## Consequences

- This replaces grouping by goal ([Issue #29](https://github.com/natalia-builds/financial-wellness-app/issues/29)), because a simple-to-advanced order helps people find a starting point.
- No empty headings and no "coming soon". Planning ahead stays hidden until a Tier 3 tool exists. (Recorded in the Issue.)
- The tools live in one list used by both the home page and the tools page, so the two never drift apart. (Recorded in the Issue.)
