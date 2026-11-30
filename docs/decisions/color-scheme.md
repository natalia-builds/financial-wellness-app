# Color scheme

- **Status:** Decided
- **Date:** 2026-11-01
- **Issue:** [#19](https://github.com/natalia-builds/financial-wellness-app/issues/19)

## Question

Whether to make the site's color scheme less drab. The Issue set the conditions: mock up options first, using the Design System, so they can be compared before any code changes; keep the look calm and trustworthy, not like a sales page; and meet the contrast rules in `CLAUDE.md` in both light and dark modes.

## Options compared

1. **Option A, fresher teal (chosen):** live on the site, and the Design System matches it.
2. **Option B, calm blue (approved fallback):** its values and the steps to switch are in [Operations](../operations.md).

The mockups of the options are on a private color scheme canvas.

## Decision

The site uses fresher teal (Option A). Calm blue (Option B) is the approved fallback, and [Operations](../operations.md) holds its values and the steps to switch.

## Consequences

- Option A was confirmed on the live site on 2026-11-01. An automated check (axe-core) found no violations at desktop width in light mode or at 375px in dark mode, and the credit score table scrolls by keyboard at 320px. This doesn't show the site is fully WCAG 2.2 Level AA compliant. (Recorded in the Issue.)
- The change added the colors, a full-width header band, and a plain red for errors (pull request #26), and fixed a keyboard scrolling gap in the results tables (pull request #27). (Recorded in the Issue.)
- A favicon was not part of this change and is tracked with the launch checks in [Issue #16](https://github.com/natalia-builds/financial-wellness-app/issues/16). (Recorded in the Issue.)
