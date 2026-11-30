# Hosting

- **Status:** Decided
- **Date:** 2026-11-01
- **Issue:** None. Recorded in pull request [#18](https://github.com/natalia-builds/financial-wellness-app/pull/18).

## Question

How the site is built and where it is hosted. No written question was found beyond the decision itself.

## Options compared

None recorded.

## Decision

The site is built with Astro and hosted on Cloudflare Pages, which publishes `main` automatically.

## Consequences

- A Postgres database can be added later if the [user data](user-data.md) decision changes.
