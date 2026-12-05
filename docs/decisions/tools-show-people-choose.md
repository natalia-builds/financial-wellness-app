# Tools show, people choose

- **Status:** Decided
- **Date:** 2026-11-01
- **Issue:** None. Settled in pull request [#18](https://github.com/natalia-builds/financial-wellness-app/pull/18) and renamed in pull request [#22](https://github.com/natalia-builds/financial-wellness-app/pull/22).

## Question

Whether the advice boundary set for Tier 3 also applies to Tier 2. It was first written as a decision extending the education-only rule to Tier 2, and it reflects how the debt and savings tool was built.

## Options compared

None recorded.

## Decision

The [Tier 3 boundary](tier-3-boundary.md) also applies to Tier 2. Tools show what happens with the person's own numbers and don't pick an option for them, as the debt and savings tool does.

## Consequences

- The [home page quiz](home-page-quiz.md) follows this decision: results suggest where a person might start, never "You should", show no tier or score, and nothing is gated behind the quiz. (Recorded in [Issue #36](https://github.com/natalia-builds/financial-wellness-app/issues/36).)
- The entry was first named "Education-only tools", and pull request #22 renamed it to "Tools show, people choose" when the Tier 3 boundary changed.
