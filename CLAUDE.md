# Financial Wellness App

A free, open-source tool that meets people wherever they are financially. See `docs/concept-brief.md` for the vision, principles, and a one-line summary of each decision, and `docs/decisions/` for the full record of each one (question, options compared, decision, consequences). Treat them as the source of truth. See `docs/operations.md` for how the project runs: publishing, the monthly rate check, the Design System, and where things live.

## Accessibility

Everything we build must meet **WCAG 2.2 Level AA**. This applies to every page, tool, and change, not only new features.

- Use real HTML elements (`button`, `label`, `table`) before adding custom behavior.
- Everything must work with a keyboard alone, with a visible focus indicator.
- Give every form field a label. Link error messages to the field and mark it with `aria-invalid`.
- Announce content that changes on the page, such as results and errors, to screen readers.
- Keep text contrast at 4.5:1 or higher, and 3:1 or higher for large text and interface parts. Check light and dark modes.
- Never use color alone to show meaning.
- Check every page at a 375px phone width, with no sideways page scrolling.
- Automated checks catch only some problems. Say what has and hasn't been tested, and don't claim a page is fully compliant unless it has had a full review.

## Working principles

- **Education, not advice:** define investment types, explain concepts, and show results using the person's own numbers. General best practices are fine when labeled as general guidance, not personal advice. Never tell someone what to invest in, and never recommend specific investments, products, or companies. Tools don't pick an option for the person.
- **Dignity first:** use plain language that never shames or patronizes. Avoid industry labels such as "subprime" in user-facing text.
- **Privacy by default:** Phase 1 stores no user data on a server, with no accounts. Don't add tracking of individuals.
- **Sourced numbers:** never invent rates or statistics. Keep them in `src/data/` with a named source, date, and period.
- **Wording:** user-facing text lives in `src/text/en.ts`, separate from code.
- **Components:** use `accessible-astro-components` for interactive components. Use plain HTML for simple elements such as tables and links. Before writing a custom component, check the library and say why it doesn't fit. Add the package when something first uses it, and test each component against the accessibility rules above.
- **Library quirks:** `Input` has no number type, so use its text type with `inputmode="decimal"` and read values with `parseUserNumber`. `Input` also ignores a passed `aria-describedby`, so add hints from the page script and keep its `-validation` id in the list. There is no Select, so use a plain `select`. `Fieldset` is a grid, which stops a legend floating in Safari, so set `display: block` on one used as a tinted panel. Library variables need bridging in `src/styles/theme.css`, or components use the library's purple. `Card` loads a placeholder from an outside site unless `img` is set, so always set it, and keep cards inside `.tool-list` so they get the overrides in `src/styles/cards.css`.

## Where things live

- `src/data/`: rates, each with its source, date and period
- `src/text/en.ts`: all user-facing wording
- `src/lib/`: the money math and other logic, with tests beside the files they cover (`*.test.ts`)
- `docs/decisions/`: one record per decision; `docs/accessibility-checks.md`: the checks before every pull request
- `scripts/preview-a11y.mjs` (`npm run preview:a11y`): serves the built site with axe for those checks. It copies axe into `dist/` only while it runs; never add that copy to `npm run build`, so axe is never published.
- Everything else, including outside accounts and private links: [Operations](docs/operations.md#where-things-live)

## Running it

`npm install`, then `npm run dev` for a local preview, `npm test` for the tests and `npm run build` for the site. Details are in [Operations](docs/operations.md#running-it-locally).

## Workflow

- Never commit directly to `main`. Use a short-lived branch and a pull request, and keep each pull request to one purpose.
- GitHub enforces that: a ruleset named "Protect main" (repository Settings, Rules) requires a pull request and blocks force pushes and deletion of `main`, and it applies to the maintainer too. It requires no approving reviews, because the maintainer is the only reviewer. It also requires the `Test` check (the tests and the build, from [`.github/workflows/test.yml`](.github/workflows/test.yml)) to pass before a pull request can merge. The Cloudflare Pages preview check stays optional. Still run `npm test` and `npm run build` before every commit, because that catches problems before a push. Renaming the `Test` job blocks every merge until the ruleset is updated with `~/Projects/protect-main.sh`, giving the new check name exactly.
- Run `npm test` and `npm run build` before every commit. Money math needs automated tests.
- Check changes in a browser, not only with tests. Test the awkward inputs, a 375px phone width, and dark mode.
- Before opening a pull request that changes anything on a page, run the [accessibility checks](docs/accessibility-checks.md) on every page it touches, and list the results by WCAG criterion in the pull request.
- Before a change that could affect existing pages, measure them first, then compare afterward.
- Check money results against a separate calculation. Make sure a result can't look better than it is, such as savings shown without the debt still owed.
- Never commit secrets. Keep them in `.env`, which Git ignores. This repository is public.
- After merging, confirm the change on the live site.
- Start every issue from a template in `.github/ISSUE_TEMPLATE/`, the two GitHub offers on "New issue": `task.md` (Why, What to do, Out of scope, Done when as real checkboxes, Before you start) and `decision.md` (a "decide X" issue that ends in a record under `docs/decisions/`). When an issue closes, tick the Done-when boxes that were actually verified, and leave the others unticked with a comment saying why. The templates assign new issues to the maintainer. Issues made with `gh issue create` need `--assignee @me`, because the command doesn't apply a template's assignee line. When a second person starts contributing, remove the assignee line from both templates so whoever takes an issue assigns themselves.

## Keeping knowledge

Anything that matters must end up in the repository or on GitHub, because new sessions start with no memory of earlier ones.

- Keep this file short. Link to details instead of copying them.
- Update the decision's record in `docs/decisions/` and its one line in the brief in the same pull request as a change that alters a decision. Record why in the Issue or pull request.
- Keep open work in GitHub Issues, assigned to a milestone for its roadmap stage and labeled "ready to build" or "needs a detailed plan" when it is build work. What comes next is the earliest open milestone. See [Operations](docs/operations.md).
- Give each fact one home, and mark replaced decisions as replaced.

## Explaining the work

The maintainer studied computer science and is getting back into hands-on coding through this project. Explain each step and command in plain language before running it, including why teams work this way.
