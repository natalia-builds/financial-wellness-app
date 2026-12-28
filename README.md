# Financial Wellness App

A free, open-source tool that meets people wherever they are financially. It connects people in crisis to help available today, teaches the basics as they stabilize, and supports them as they build long-term financial security.

**Try it:** [financial-wellness-app.pages.dev](https://financial-wellness-app.pages.dev)

## Contents

- [Status](#status)
- [Who it's for and the problem it solves](#who-its-for-and-the-problem-it-solves)
- [What it does today](#what-it-does-today)
- [Design decisions and tradeoffs](#design-decisions-and-tradeoffs)
- [Roadmap](#roadmap)
- [Limitations and known gaps](#limitations-and-known-gaps)
- [How to use it](#how-to-use-it)
  - [First steps](#first-steps)
  - [Your data and backups](#your-data-and-backups)
- [For developers](#for-developers)
  - [Run it for development](#run-it-for-development)
  - [Where things live](#where-things-live)
  - [Contributing](#contributing)
  - [License](#license)

## Status

**In progress.** Phase 1 is live with four calculators, each with a short lesson, and a short quiz on the home page that suggests where to start. It hasn't been shared widely yet. First come testing with screen reader users and a review of the wording by a qualified person.

## Who it's for and the problem it solves

People who are struggling financially often don't know which public programs they qualify for. That information is spread across agencies, each with its own rules and applications. People who are more stable still lack simple, trustworthy tools that aren't selling something. Most financial apps are built to sell products, not to serve the people with the least.

The project is designed around three stages, and people can start at whichever one fits them:

1. **In crisis: connect to help available today.** A guided intake that matches people to food, housing, utility, healthcare, and cash assistance programs, with clear next steps. *(Planned for Phase 2, starting in Multnomah County, Oregon.)*
2. **Stabilizing: learn the basics.** Short, plain-language lessons paired with calculators for budgeting, debt, saving, and credit. *(Being built now.)*
3. **Planning ahead: build long-term security.** Education and tools for goals like an emergency fund, retirement, and homebuying. *(Planned for later in Phase 1.)*

Nothing is locked behind another stage. As people stabilize, the site invites them toward the next step.

## What it does today

- **A short quiz on the home page, under "Not sure where to start?":** seven optional questions, opened with a button, that suggest a tool to try first, without showing a score or level. An urgent need with housing, food, or utilities puts 2-1-1 at the top. The answers never leave the page and nothing is saved.
- **Help without answering anything:** a line at the top of the home page points to 2-1-1 for help with rent, food, or bills.
- **How a credit score affects what you pay:** see what the same car loan costs at different credit scores, using published average rates.
- **Where your money goes each month:** a budget that shows what comes in, what goes out, and what's left, using your own numbers. When costs are higher than income, it says so plainly and points to 2-1-1 for local help.
- **Paying down debt or building savings:** see what happens when extra money goes toward debt, savings, or both. The tool shows the results and leaves the choice to the person.
- **How long a savings goal could take:** enter a goal, what is already saved, and what could go in each month. The tool shows how many months it could take and about when the goal would be reached, next to the same goal at half, one and a half times, and double the monthly amount. Months are always rounded up, and the tool says plainly when a goal can't be reached.
- **A short lesson above each tool** that explains the idea before people try it with their own numbers.
- **A tools page** that lists the tools from the basics to planning ahead.
- **Anonymous feedback:** a "Was this helpful?" question after the quiz results and after each tool's results, plus an optional goal question after each tool's results. Page visits and calculator use are also counted as anonymous totals, and the quiz counts only that it was finished.

<img src="docs/images/debt-or-savings-tool.png" width="600" alt="The 'Paying down debt or building savings' tool. Its seven fields sit in three tinted panels headed 'Your debt', 'Your savings', and 'Extra money and surprises'. Example numbers ($5,000 owed at 22.36% interest, $100 extra each month, a $500 surprise expense) produce a table comparing three choices: all extra to debt pays the debt off in 29 months, half and half in 37 months, and all to savings in 53 months, with the interest paid and savings for each. A note above says there is no single right answer and the choice is yours.">

## Design decisions and tradeoffs

- **The basics come first, the crisis stage second.** Phase 1 builds the stabilizing and planning stages because they don't depend on agency partnerships and can serve anyone, anywhere. Connecting people in crisis to programs carries much higher stakes: wrongly telling someone they qualify, or sending them to a closed office, can do real harm. That stage waits for verified, regularly checked program data, and likely partners. Until it exists, the budget tool points people who are short each month to 2-1-1. Within the basics, credit scores and the choice between paying down debt and saving came first, because conversations with many people about money basics kept pointing to those topics. Building started on that evidence, without a separate round of validation interviews, and feedback from a small group comes once the launch checks are done.
- **Education, not advice. Tools show, people choose.** Calculators use the person's own numbers and never recommend a product, company, or investment. The budget tool deliberately shows no target percentages such as 50/30/20. Rent alone often takes more than half of a low income, and a target could make people feel they're failing at something they can't control. Retirement tools come last because they carry the most risk of reading like advice, and they wait for a qualified review of the wording.
- **Privacy by default.** There are no accounts, and nothing a person types is stored on a server. Saving a budget is opt-in, stays on that device, and comes with a warning about shared computers. Success is measured with anonymous totals (no cookies) and answers given by tapping a button. The tradeoff is that the project can't follow any one person's progress, so it asks people directly whether they've moved on to a new goal.
- **Dignity in the details.** The site uses plain language and avoids industry labels like "subprime." Tool groups are named by topic, never by the person's level. Example amounts are left out of the budget because they can feel presumptuous.
- **Accessibility and sourced numbers are requirements, not extras.** Every page aims to meet WCAG 2.2 Level AA. Every rate comes from a named public source (Experian, the Federal Reserve, the FDIC) with a date. A monthly check proposes updates, and a person reviews each one.

**Deliberately not built:** accounts, ads or any revenue model, tracking of individuals, product recommendations, and target percentages. The site is English only for now.

## Roadmap

Live progress for each stage is on the [milestones page](https://github.com/natalia-builds/financial-wellness-app/milestones).

1. **Launch checks:** screen reader testing, a full accessibility review, real-device testing, and a qualified review of the wording ([#16](https://github.com/natalia-builds/financial-wellness-app/issues/16)). Then share with a small group and gather feedback.
2. **Done: a short financial health quiz and a two-part home page** (finished December 2026, [milestone 4](https://github.com/natalia-builds/financial-wellness-app/milestone/4?closed=1)). The quiz suggests where to start without showing a score or level, and points to 2-1-1 first when something is urgent. The home page shows a 2-1-1 line, then the quiz behind a button, then the tools.
3. **First retirement tool** ([#20](https://github.com/natalia-builds/financial-wellness-app/issues/20) or [#21](https://github.com/natalia-builds/financial-wellness-app/issues/21)), after the wording review.
4. **Phase 2: connecting people in crisis to programs in Multnomah County.** It starts with research into whether public data sources exist and where program data would come from ([#59](https://github.com/natalia-builds/financial-wellness-app/issues/59), [#3](https://github.com/natalia-builds/financial-wellness-app/issues/3)), then a guided resource finder. It needs no accounts.
5. **Phase 3: accounts, only if they're needed.** First a decision on whether the project needs accounts at all, weighing the privacy cost ([#61](https://github.com/natalia-builds/financial-wellness-app/issues/61)). Only if the answer is yes would a database and sign-in follow. Nothing here is decided, and the no-accounts promise above holds today.

One person maintains the project and plans to for the foreseeable future, so each stage has to be small enough for one person to keep accurate and safe ([decision](docs/decisions/maintenance.md)).

## Limitations and known gaps

- **The crisis stage isn't built.** Today it's a pointer to 2-1-1, not program matching.
- **Accessibility isn't fully verified.** Each change gets automated and manual checks, but there's been no full WCAG 2.2 AA review and no testing by someone who uses a screen reader every day.
- **The wording hasn't had a qualified review yet.**
- **The quiz is a rough guide, not a measurement.** Its questions, points, and cutoffs are the project's own and haven't been validated with people.
- **There's no user feedback yet**, because the site hasn't been shared widely.
- **Rates are national averages**, checked monthly. Real loan offers vary.
- **A saved budget lives in one browser.** Clearing the browser or switching devices loses it.
- **The savings goal tool is a simple estimate.** It assumes the same amount every month with nothing taken out, leaves interest out, and doesn't remember a goal between visits. It has no mode for working out the monthly amount needed to reach a goal by a date.
- **English only**, with no decision yet on other languages.
- **The project depends on one maintainer**, with no backup ([decision](docs/decisions/maintenance.md)).

---

## How to use it

Open the [live site](https://financial-wellness-app.pages.dev). There is nothing to install and no account to create.

### First steps

1. **Pick a tool** from the home page, or open the tools page for the full list. Not sure which? On the home page, under "Not sure where to start?", press "Start the questions".
2. **Read the short lesson** above the tool. It explains the idea before you try it with your own numbers.
3. **Enter your own numbers.** Nothing you type is sent anywhere.
4. **Optional, in the budget tool:** tick **Remember my numbers on this device** to keep them for next time. Untick the box to erase them.
5. **Optional:** answer the "Was this helpful?" question after the results. Answers are counted as totals, with no cookies.

### Your data and backups

Nothing you type is stored on a server, and there are no accounts. A saved budget is the only thing kept, and only if you choose to: it stays in that browser on that device. Clearing the browser's data, or switching to another device, loses it. There is no backup or restore, so write down anything you need to keep, and avoid saving on a shared computer.

---

## For developers

Built with [Astro](https://astro.build) and hosted on Cloudflare Pages, which publishes `main` automatically. Interactive components come from [Accessible Astro Components](https://github.com/incluud/accessible-astro-components). Tests use [Vitest](https://vitest.dev). Every pull request runs the tests and the build on GitHub.

### Run it for development

You'll need [Node.js](https://nodejs.org) installed.

```bash
npm install      # download the packages the project needs
npm run dev      # start a private preview at http://localhost:4321
npm test         # run the automated tests
npm run build    # build the finished website
```

### Where things live

- [Concept brief](docs/concept-brief.md): vision, principles, a one-line summary of each decision, open questions, and the order of the roadmap (the source of truth)
- [Decision records](docs/decisions/README.md): one file for each decision, with the options compared and the consequences
- [Operations](docs/operations.md): publishing, the monthly rate check, counting visits, and the Design System
- [Accessibility checks](docs/accessibility-checks.md): what to run before every pull request
- `src/data/`: published rates, each with its source, period, and date checked
- `src/text/en.ts`: all user-facing wording, kept separate from code
- `src/lib/`: calculations and their tests

### Contributing

Issues are welcome. [Open one](https://github.com/natalia-builds/financial-wellness-app/issues) to report a problem, flag a confusing word, or suggest an idea. Open work is tracked there too. [CLAUDE.md](CLAUDE.md) has the working rules the project follows.

### License

[MIT](LICENSE)
