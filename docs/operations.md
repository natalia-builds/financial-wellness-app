# Operations

How the project runs day to day. For what it is and why, see the [concept brief](concept-brief.md). For rules, see `CLAUDE.md`.

## Where things live

| What | Where |
| --- | --- |
| Live site | <https://financial-wellness-app.pages.dev> |
| Code and history | <https://github.com/natalia-builds/financial-wellness-app> |
| Open work and checks | [GitHub Issues](https://github.com/natalia-builds/financial-wellness-app/issues), with launch checks in [Issue #16](https://github.com/natalia-builds/financial-wellness-app/issues/16) |
| Roadmap progress | [GitHub milestones](https://github.com/natalia-builds/financial-wellness-app/milestones), one per roadmap stage. The order and reasons are in the [brief](concept-brief.md#roadmap) |
| Design System (private) | <https://claude.ai/artifact/1ptfPFQa6QSyvikzTUZLBe> |
| Home page layout mockups (private) | <https://claude.ai/artifact/AY1J3fUoH7hjMcP5VLiGYv>, the four layouts compared for the quiz ([Issue #92](https://github.com/natalia-builds/financial-wellness-app/issues/92)). Option D was built |
| Monthly rate check routine (private) | <https://claude.ai/code/routines/trig_01N3Z9JKpjoyj4QHCZ9MXGJn> |
| Visit and answer counts (private login) | GoatCounter dashboard: <https://fin-wellness.goatcounter.com>. How counting works is under "Counting visits" below |
| Visits dashboard (private) | <https://claude.ai/artifact/GqEUQG8VuTJEmasNdgaFop>, a snapshot refreshed on request. See "The visits dashboard" below |
| Rates and their sources | `src/data/` |
| User-facing wording | `src/text/en.ts` |
| Colors and the library connection | `src/layouts/Base.astro` and `src/styles/theme.css` |
| Shared form and table styles | `src/styles/tools.css` |
| Favicon | `public/favicon.svg`, with PNG copies beside it |
| Tool card icons | `public/icons/`, from [Lucide](https://lucide.dev) with its license beside them |
| Tool card styles | `src/styles/cards.css` |
| The list of tools and their groups | `src/lib/tools.ts`, used by the home page and the tools page. Add a new tool here, with its wording in `src/text/en.ts` |

## Running it locally

```bash
npm install      # download the packages the project needs
npm run dev      # start a private preview at http://localhost:4321
npm test         # run the automated tests
npm run build    # build the finished website
```

Node.js and the GitHub CLI are installed in `~/.local`, and `~/.local/bin` is on the terminal's path.

## Publishing

Cloudflare Pages publishes `main` automatically, usually within a minute of a merge. Anything merged goes public, so review before merging.

- Every pull request gets its own test address from Cloudflare. Find it in the pull request's checks, or use `https://<branch-name>.financial-wellness-app.pages.dev`, with any `/` in the branch name written as `-`. Anyone with the link can open it.
- `main` is protected: changes must go through a pull request, for everyone, and force pushes and deletion are blocked. Zero approvals are required, because GitHub doesn't let people approve their own pull requests. Raise this when there are collaborators. A pull request also can't merge until its `Test` check (the tests and the build, defined in [`.github/workflows/test.yml`](../.github/workflows/test.yml)) passes. The check is required by its exact name, so renaming the `Test` job blocks every merge until the ruleset ("Protect main", repository Settings, Rules) is updated to match: the maintainer runs `~/Projects/protect-main.sh` with the new check name exactly. The Cloudflare Pages preview check is not required.
- When a pull request merges, GitHub deletes its branch automatically (repository Settings, General, "Automatically delete head branches").

## Scheduled jobs

### Monthly rate check

- **When:** on the 1st of each month at 16:00 UTC, which is 8am Pacific in standard time and 9am in daylight time.
- **What it does:** a Claude Code routine runs in the cloud. It reads the Experian, Federal Reserve, and FDIC sources, compares them with `src/data/`, and opens a pull request with any changes and new "Last checked" dates. It never merges.
- **If it fails:** if it can't read any source, it comments on Issue #16 instead.
- **Your part:** open the pull request, look at the old and new values, spot-check the source links when a rate changed, and merge it. A pull request with no rate changes is normal, because it keeps "Last checked" true.

**If a source is added or changed:**

- Add the site to the allowed domains in the routine's Default environment, or the routine can't reach it.
- Update the routine's instructions, including its sanity limits.

**Keep the routine's access small.** It reads public web pages, so it should reach only this repository and its listed sources. Creating a routine attached the account's connected services automatically, including Google Drive and Granola. They were removed on purpose. Check that `mcp_connections` stays empty after any change to the routine.

## Outside accounts and secrets

| Service | Used for | Where the key lives |
| --- | --- | --- |
| Cloudflare Pages | Publishing `main` and pull request previews | No key in the repository |
| GoatCounter | Anonymous visit and answer counts | A read-only API key in `.env` as `GOATCOUNTER_API_TOKEN` |
| Claude Code routine | The monthly rate check | No key |

GitHub's Dependabot alerts are turned on for the repository (repository Settings). They compare `package-lock.json` with GitHub's list of known security problems, show matches on the repository's Security tab, and notify the maintainer as their GitHub notification settings say. Dependabot's automatic fix pull requests ("security updates") are off. They were turned on on 2026-12-06, when `npm audit` reported no findings.

### Counting visits

The site counts anonymous totals with [GoatCounter](https://www.goatcounter.com/) ([Issue #23](https://github.com/natalia-builds/financial-wellness-app/issues/23)). It sets no cookies, and nothing a person types is ever sent.

- **What is counted:** page visits, and these events: `helpful/<tool>/yes|no`, `goal/<tool>/yes|not-yet`, and `used/<tool>`. `<tool>` is the tool's `key` in `src/lib/tools.ts`, so a new tool needs no new counting code. It does need `<Feedback tool="…" />` under its results, and `createUsedReporter('…')` in its page script. The home page quiz counts under the name `quiz`: `used/quiz` once its results are first shown, and `helpful/quiz/yes|no`. Its answers are never sent. The dashboard's snapshot script lists tools from `src/lib/tools.ts` only, so the quiz's totals appear among its other events.
- **Where the code is:** `src/lib/count.ts` (event names and safe sending, with tests), `src/lib/analytics.ts` (the GoatCounter address and the live hostname), `src/components/Feedback.astro` (the two questions), and `public/goatcounter.js`.
- **Live site only:** counting runs only on `financial-wellness-app.pages.dev`. Local and Cloudflare preview addresses load nothing and send nothing. If the site gets its own domain, add it in `src/lib/analytics.ts` and in GoatCounter's site settings.
- **The script is a copy:** `public/goatcounter.js` is GoatCounter's `count.js` exactly as published in [its repository](https://github.com/arp242/goatcounter) at commit `478f026eb9deacb9378a46b96db72e11e9f20557` (April 7, 2026), under the ISC license shown in its first lines. Keep that header. To update it, replace the file with a newer commit's `public/count.js` and record the commit here. GoatCounter promises its `/count` address stays compatible, so an old copy keeps working.
- **Skip your own visits:** open any page of the live site with `#toggle-goatcounter` added to the address. GoatCounter then ignores that browser. This is the one case where it saves anything in a browser, and only because you asked.
- **Blocked is fine:** if an ad blocker stops counting, the questions still work and the thank-you still shows. Those answers just aren't counted.

### The visits dashboard

A friendlier view of the same totals, as a private Claude artifact (linked above). It's a snapshot, not live: it shows the numbers as of its last refresh, with the date.

- **The key:** in GoatCounter, open your username, then API, and create a key with only the "Read statistics" permission. Save it in `.env` as `GOATCOUNTER_API_TOKEN=...`. Git ignores `.env`, so the key never reaches this public repository. Never put it in the dashboard or paste it into a chat.
- **Refreshing:** ask Claude to update the visits dashboard. It runs `node scripts/goatcounter-snapshot.mjs`, which reads the key from `.env`, asks GoatCounter for the totals since counting started, and prints them as one file of anonymous totals. Claude then uploads that file to the dashboard. The script reads the GoatCounter address from `src/lib/analytics.ts` and the tools from `src/lib/tools.ts`, so a new tool needs no change to it. The quiz isn't a tool, so its totals are listed under `otherEvents`.
- **Reading the numbers:** GoatCounter counts visitors, not clicks or visits. Someone who answers "Yes" and then "No" counts once for each. With only a few answers, percentages can look better than they are, so the dashboard shows counts beside them.

## Recurring chores

### Keeping the README current

The README is written for people who don't code, such as recruiters and hiring managers, so it describes what the project does today. When a pull request changes what the README says (a tool ships, a launch check finishes, a limitation goes away), update the README's Status, What it does today, and Limitations in the same pull request. The roadmap stages there change rarely, and live progress stays in the milestones.

The screenshot in the README is `docs/images/debt-or-savings-tool.png`. If that tool's page changes, retake it so it matches:

- Run `npm run build`, then `npm run preview`, and open the debt or savings tool. Use the production preview, because the dev server shows Astro's toolbar over the page.
- Use light mode, collapse the lesson, and keep the tool's own example numbers, so the screenshot shows real results without anyone's data.
- Capture from the top of the page through the results table, at about 880px wide and double resolution.
- Update the image's alt text in the README if the numbers or results change.

### Design System

The Design System describes the site and doesn't control it. Changing it doesn't change the site. When the site's look changes, change the code through a pull request, then update the Design System to match. Mockups built from it still have to pass the accessibility rules before they're merged.

A change that adds a new layout pattern, or moves content into or out of columns, starts from an Issue that compares mockups of 3 to 4 options, and is checked against the Design System before it is built. The Design System is updated after the pull request merges, never from a branch still under review.

### Switching to the fallback color scheme

The site uses Option A, fresher teal. Option B, calm blue, is the approved fallback ([Issue #19](https://github.com/natalia-builds/financial-wellness-app/issues/19)). All the options are compared on the [color scheme canvas](https://claude.ai/artifact/N1N4Tg3J1A4fmDh6jcyZ36) (private).

Switching only means changing color values, because the header, focus rings, and highlighted row all read from these variables. This was tested by loading Option B's values into the running credit score tool in light and dark, with no other code changes.

| Variable | Light | Dark |
| --- | --- | --- |
| `--background` | `#faf8f3` | `#12181f` |
| `--surface` | `#ffffff` | `#1b232d` |
| `--text` | `#1c2b3a` | `#edf1f5` |
| `--muted` | `#4f5f6f` | `#adb8c4` |
| `--border` | `#d8dadb` | `#3a4552` |
| `--accent` | `#1d5a99` | `#8cc4ff` |
| `--highlight` | `#e0edf9` | `#1f3550` |
| `--band` | `#1d4f86` | `#1b3350` |
| `--band-text` | `#ffffff` | `#eaf3fc` |
| `--band-link` | `#ffffff` | `#eaf3fc` |

These values passed the contrast rules in `CLAUDE.md`. The error colors stay the same in both schemes.

To switch:

1. On a new branch, replace the values in `src/layouts/Base.astro`, in both the light and dark blocks.
2. Change the favicon's `#00695a` to `#1d5a99` in `public/favicon.svg`. Remake `favicon-32.png` at 32px and `apple-touch-icon.png` at 180px with square corners and no transparency, because iOS rounds the corners itself. Change the same color in each file in `public/icons/`.
3. Check all three pages in a browser at a 375px phone width and in dark mode. Include keyboard focus in the header, an error in a field, and the "Your rate" row.
4. Merge through a pull request, then update the Design System and the [color scheme decision](decisions/color-scheme.md), along with its one line in the [concept brief](concept-brief.md).

### Answering a Dependabot alert

When GitHub reports a Dependabot alert, or once a month:

1. Run `npm audit`, then `npm audit --omit=dev`, which leaves out tools used only to build and test. Dependabot lists each advisory separately, so its count can be higher than npm's, which counts each package once.
2. If the second command reports a finding, the live site may be affected: open an Issue labeled `bug` straight away.
3. Otherwise, if `npm audit fix` (without `--force`) would fix something, open an Issue for it. Check its result on the pull request's Cloudflare Pages preview before merging.
4. If the only fix is `npm audit fix --force` or a move back to an older major version, don't apply it. Write down which release would fix it and check again next month.

## Planning, building and reviewing

Work is split between two Claude models: a more capable one (Opus) plans and reviews, and a faster one (Sonnet, at medium effort) builds, to save cost. The plan lives in the GitHub Issue, so a build chat needs nothing else to start.

Every chat opens in the project folder (`financial-wellness-app`), so `CLAUDE.md` loads automatically. A build chat handles one Issue; a `/next` chat can plan, start and review several. For a specific task, point the chat at what's relevant instead of typing `/next`, such as the brief and an Issue. Before a chat ends, everything important is written down in the repository or on GitHub.

1. **Plan (Opus):** open a chat, choose Opus, and type `/next`. It reads `CLAUDE.md`, the README Roadmap, open pull requests and the earliest open milestone, then recommends what comes next. Once told to start, it settles the open decisions, then rewrites the Issue so it can be built without further choices: numbered steps naming the files and commands, Done-when checkboxes, and what is out of scope. Work too big for one short session is split into several Issues. Each Issue is assigned to the milestone for its roadmap stage, and the decisions and why are recorded in a comment on it. A planned Issue gets the `ready to build` label; one still waiting on a decision gets `needs a detailed plan`. `/next` and `/build` are the maintainer's own Claude Code commands, not part of this repository. In this project, planning also:
   - reads the open items and the latest comments on [Issue #16](https://github.com/natalia-builds/financial-wellness-app/issues/16) (launch checks), because some checks wait on outside people;
   - plans the first Issue of the next milestone when the earliest open milestone is only waiting on outside people (such as the screen reader and wording reviews in Issue #16), as the [brief's roadmap](concept-brief.md#roadmap) allows;
   - goes ahead with milestones 9 and 10 only if milestone 8 decides the app needs accounts, and closes them if it decides "no";
   - mentions open Issues with no milestone (`gh issue list --state open --search "no:milestone"`) only when they bear on what comes next.
2. **Build (Sonnet):** in the Claude desktop app, the `/next` chat starts the build itself once the maintainer says yes: a linked session on Sonnet at medium effort, on its own branch in a separate copy of the project (a Git worktree). Anywhere else, open a new chat, choose Sonnet and medium effort in the model picker, and type `/build NN`, with the Issue's number. It reads the Issue and the project's docs, works on a new branch, runs the tests (`npm test`) and the build (`npm run build`), checks the change in a browser at a 375px width and in dark mode, and opens a pull request that says what was and wasn't tested. It stops and asks if the Issue is unclear. One Issue per chat. In this project a build also:
   - runs the [accessibility checks](accessibility-checks.md) on each page the change touches, and lists the results by WCAG criterion in the pull request;
   - changes a decision record only where the Issue says to.
3. **Review (Opus):** a `/next` chat that started the build reviews the pull request when the build session reports back. Otherwise, bring the pull request back to a `/next` chat. The review checks the change against the Issue, runs the tests and the build, tries it in a browser (awkward inputs, a 375px width, dark mode, the keyboard), runs the [accessibility checks](accessibility-checks.md), and checks any change to how a page looks against the Design System, including where headings sit. Small fixes go on the pull request's branch. It also checks that the README and docs are still accurate (see "Keeping the README current" under Recurring chores). Only verified Done-when boxes are ticked, and merging stays with the maintainer, who then confirms the change on the live site.

Issues that change the same files are built one at a time, each merged before the next starts, so they don't conflict.

**Issues and pull requests.** Every issue starts from a template in `.github/ISSUE_TEMPLATE/`, the two GitHub offers on "New issue": `task.md` for build work, or `decision.md` for a choice that ends in a record under `docs/decisions/`. Every Done-when item is a real checkbox. Before a pull request is merged, only the boxes that were actually verified are ticked, and a comment on the issue says what was not. "Tests and the build pass" is ticked only once CI is green on the pull request, and a box is never ticked just because the issue is closing. The pull request description says "Closes #N" when every box is verified, so the merge closes the issue, and "Part of #N" while manual testing remains, so the issue stays open. Commit messages always say "Part of #N". GitHub treats a closing word next to an issue number as closing it even when negated, so none is used for an issue that should stay open. While the maintainer is the only contributor, the templates assign new issues to the maintainer, and issues made with `gh issue create` pass `--assignee @me`. When a second person starts contributing, the assignee line comes out of both templates, so whoever takes an issue assigns themselves.
