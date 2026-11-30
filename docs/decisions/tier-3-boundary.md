# Tier 3 boundary

- **Status:** Decided
- **Date:** 2026-11-01
- **Issue:** None. Settled in pull requests [#9](https://github.com/natalia-builds/financial-wellness-app/pull/9) and [#22](https://github.com/natalia-builds/financial-wellness-app/pull/22).

## Question

How far Tier 3 may go in guiding people who plan ahead, such as for retirement, without giving personal financial advice. The boundary had to be set before any Tier 3 tool was planned.

## Options compared

1. **Education only (replaced):** Tier 3 would explain concepts and show results from the person's own numbers, and the tool would state clearly that it is educational. It fits the non-commercial principle and keeps the tool from giving personal financial advice. ([Pull request #9](https://github.com/natalia-builds/financial-wellness-app/pull/9), 2026-11-01.)
2. **Education plus general best practices (chosen):** people planning for retirement need more than concepts, so the site defines investment types and shares general best practices, labeled as general guidance. The line that doesn't move is that the site never tells someone what to invest in, and never recommends specific investments, products, or companies. ([Pull request #22](https://github.com/natalia-builds/financial-wellness-app/pull/22), 2026-11-01.)

## Decision

Tier 3 is education, not financial advice. It defines investment types and shares general best practices for planning for retirement, labeled as general guidance rather than personal advice. It never tells someone what to invest in, and never recommends specific investments, products, or companies.

## Consequences

- Calculators work with the person's own numbers, and the tool states clearly that it is educational.
- Have a qualified person review the wording before launch.
- This replaces the earlier education-only boundary, because people planning for retirement also need clear general guidance on how to start.
- The same boundary applies to Tier 2. See [Tools show, people choose](tools-show-people-choose.md).
