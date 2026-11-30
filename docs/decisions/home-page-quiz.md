# Home page quiz

- **Status:** Decided
- **Date:** 2026-11-07
- **Issue:** [#36](https://github.com/natalia-builds/financial-wellness-app/issues/36)

## Question

Whether to split the home page into two parts, a short financial wellness quiz that suggests tools that may help and a way to go straight to the tools, and what rules the quiz must follow. The Issue is a plan, and the quiz is not built yet.

## Options compared

None recorded.

## Decision

The home page will have two parts: a short quiz that suggests tools that may help, and a way to go straight to the tools page. The quiz runs in the browser and sends nothing anywhere. Results suggest and never direct, and every tool stays one click away. If answers point to an urgent need, the results lead with 211info until Tier 1 exists. The quiz waits until there are about five or six tools to choose from.

## Consequences

- The quiz follows [Tools show, people choose](tools-show-people-choose.md). (Recorded in the Issue.)
- The [budget tool](budget-tool.md) points people to 2-1-1 and 211.org instead of 211info, because Phase 1 tools aren't tied to one place. The quiz's crisis path should probably do the same until Tier 1 exists, to be decided when the quiz is planned. (Recorded in a comment on the Issue.)
- Still to be planned, and recorded in the Issue as open: the questions themselves, how answers map to tools, whether results are remembered, how results are announced to screen readers, and how the quiz could feed the success measures without tracking anyone.
