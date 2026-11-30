# Components

- **Status:** Decided
- **Date:** 2026-11-01
- **Issue:** None. Settled in pull request [#13](https://github.com/natalia-builds/financial-wellness-app/pull/13).

## Question

Which component library the site should use for interactive components. The site's components were hand-written, and tested components are a better base as more interactive tools are added.

## Options compared

1. **Accessible Astro Components (chosen):** built for Astro and focused on accessibility, with no dependencies of its own. It is not Material Design.
2. **MUI:** real Material Design, but it needs React added to the site.
3. **USWDS:** well established, but could make the site look like a government service.
4. **Angular Material:** needs the site rebuilt in Angular.
5. **Material Web:** in maintenance mode.

## Decision

New interactive components come from [Accessible Astro Components](https://github.com/incluud/accessible-astro-components), which is built for Astro, adds no dependencies, and focuses on accessibility. Existing plain HTML stays where it works.

## Consequences

- A library doesn't guarantee accessibility, so each component is still tested against WCAG 2.2 Level AA.
- Checked on 2026-11-01: version 5.8.1 (October 19, 2026), MIT license, supports Astro 7, repository not archived. The package was not installed then, because nothing used it, and it is added with the first tool that needs it. (Recorded in the pull request.)
- The library's accessibility claims had not been independently verified. (Recorded in the pull request.)
