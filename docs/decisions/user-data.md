# User data

- **Status:** Decided
- **Date:** 2026-11-01
- **Issue:** [#7](https://github.com/natalia-builds/financial-wellness-app/issues/7), amended by [#23](https://github.com/natalia-builds/financial-wellness-app/issues/23)

## Question

What user data, if any, should be stored, and how. The question came from the Open Questions section of the concept brief.

## Options compared

None recorded.

## Decision

Phase 1 will store no user data on a server, with no accounts. Anything saved stays in the person's own browser.

Reasons recorded in the Issue:

- It follows the "privacy by default" principle and lets everyone stay anonymous.
- With no sensitive data held on a server, there is less to secure and it costs less to host.

## Consequences

- The one thing counted is anonymous totals of visits, calculator use, and button answers, with no cookies and nothing a person types. See [Measuring progress](measuring-progress.md).
- Review before Phase 2. The accounts part was reviewed on 2026-12-27 and stands: see [Accounts](accounts.md).
- Saved progress is tied to one device and is lost if the browser data is cleared. (Recorded in the Issue.)
- The decision covers Phase 1 only. It should be reviewed before Phase 2, when Tier 1 resource matching may have different needs. (Recorded in the Issue.)
- The sentence about anonymous totals was added on 2026-11-08, when the counting was built ([#23](https://github.com/natalia-builds/financial-wellness-app/issues/23)). The rest was recorded on 2026-11-01.
