# Financial Wellness App: Concept Brief

*Draft v0.1, prepared by Natalia*

## Vision

A free, open-source tool that meets people wherever they are financially. It connects people in crisis to help available today, teaches the basics as they stabilize, and supports them as they build long-term financial security.

## Problem

People facing financial insecurity often don't know which public resources they qualify for, and the information is scattered across agencies with different rules and applications. People who are more stable still lack simple, trustworthy, non-commercial tools to learn planning basics. Most existing financial apps are built to sell products, not to serve people with the least.

## Principles

- **Free and open source.** No revenue model, ads, or data monetization.
- **Enter at any level.** Users start at the tier that fits them, with no forced sequence.
- **Encourage the climb.** As people stabilize, the tool gently invites them toward the next tier.
- **Dignity first.** Language and design never shame or patronize.
- **Privacy by default.** Collect only what's needed, and let users stay anonymous wherever possible.
- **Accessible to everyone.** Everything we build meets WCAG 2.2 Level AA.

## Target Users

- **Tier 1:** Multnomah County residents experiencing financial insecurity, such as housing instability, food insecurity, job loss, or utility shutoff risk.
- **Tier 2:** People who are meeting basic needs but want to build skills in budgeting, debt, saving, and credit.
- **Tier 3:** People ready to plan ahead, with goals like emergency funds, retirement, homeownership, and building wealth.

## The Three Tiers

### Tier 1: Connect to Resources

A guided intake that matches users to the government, county, and nonprofit programs they're likely eligible for (food, housing, utilities, healthcare, cash assistance), with clear next steps and application links.

### Tier 2: Financial Basics

Short, plain-language lessons paired with simple calculators for budgeting, debt payoff, savings goals, and understanding credit. See the Lessons decision for what a lesson is.

### Tier 3: Build Your Future

Tools for setting and tracking long-term goals: emergency fund, retirement basics, homebuying readiness, and investing fundamentals. This tier is educational: it defines investment types, explains concepts, and shares general best practices for planning ahead. It never tells someone what to invest in, and never recommends specific investments, products, or companies.

## Progression and Motivation

Progress is framed as personal milestones rather than points or streaks, for example "rent covered this month" or "first $100 saved." A visual progress path shows where the user is and what the next step could be. Invitations to the next tier appear when they make sense for the user, and nothing is ever gated.

## Pilot Scope

- **Geography:** Multnomah County, Oregon, for Tier 1 in Phase 2; Phase 1 tools are not location-specific
- **Focus:** Phase 1 builds Tier 2 and Tier 3 (education, calculators, and goal tools), which don't depend on agency partnerships and can serve anyone. Phase 2 adds Tier 1 resource matching for Multnomah County.
- **Potential partners:** 211info, Multnomah County Department of County Human Services, local nonprofits and credit unions

## Success Measures (Draft)

### Phase 1

- Share of people who answer yes to "Was this helpful?" after a lesson or calculator
- Anonymous usage counts (totals only, with nothing tied to a person). Page visits and calculator use are counted. Lessons finished aren't counted yet
- Share of people who say, in an optional anonymous question, that they've moved on to a new goal

### Phase 2

- Number of users matched to at least one resource
- Share of users who report applying for or receiving a resource
- User-reported financial confidence over time

## Decisions

- **Platform:** The pilot will be a mobile-friendly website. ([Issue #5](https://github.com/natalia-builds/financial-wellness-app/issues/5))
- **User data:** Phase 1 will store no user data on a server, with no accounts. Anything saved stays in the person's own browser. The one thing counted is anonymous totals of visits, calculator use, and button answers, with no cookies and nothing a person types. See Measuring progress. Review before Phase 2. ([Issue #7](https://github.com/natalia-builds/financial-wellness-app/issues/7), [Issue #23](https://github.com/natalia-builds/financial-wellness-app/issues/23))
- **Languages:** The project will support English only for the time being. Review before Phase 2. ([Issue #6](https://github.com/natalia-builds/financial-wellness-app/issues/6))
- **Measuring progress:** Phase 1 will not track individuals. It relies on anonymous totals and optional questions, including asking people directly whether they've moved on to a new goal. Totals of page visits, calculator use, and button answers ("Was this helpful?" and the goal question) are counted with [GoatCounter](https://www.goatcounter.com/). It sets no cookies, and the site serves its own copy of its script. Nothing a person types is ever sent, and answers are buttons, never typed text. Counting runs only on the live site. The trade-off is that a second company, besides Cloudflare, receives each visit. It uses a daily-changing hash, so it can't follow a person across days. Cloudflare Web Analytics can't count button answers, and a counter of our own would be more to build with no dashboard. Counting code is small and in one place, so switching tools later wouldn't need a rewrite. This choice doesn't decide the Phase 2 database. ([Issue #23](https://github.com/natalia-builds/financial-wellness-app/issues/23))
- **Tier 3 boundary:** Tier 3 is education, not financial advice. It defines investment types and shares general best practices for planning for retirement, labeled as general guidance rather than personal advice. It never tells someone what to invest in, and never recommends specific investments, products, or companies. Calculators work with the person's own numbers, and the tool states clearly that it is educational. Have a qualified person review the wording before launch. This replaces the earlier education-only boundary, because people planning for retirement also need clear general guidance on how to start.
- **Budget tool:** The budget tool shows only the person's own numbers and their shares of income, with no target percentages such as 50/30/20, because rent alone often takes more than half of a low income and a target could make people feel they're failing at something they can't control. It has a fixed list of categories plus up to three costs people name themselves, a "how often" choice on every line (converted to a monthly amount), and starts empty because example amounts in someone's budget feel presumptuous. When more is going out than coming in, including when there are costs but no income at all, it says so in words and a sign, never by color alone, and points to 2-1-1 and 211.org: Phase 1 tools aren't tied to one place, and 211 works in most of the US, while 211info covers only Oregon and SW Washington. The home page quiz decision still names 211info until Tier 1 exists, so reconcile the two when the quiz is built. Saving numbers on the device is a separate, opt-in change, now built and described under Saved preferences ([Issue #47](https://github.com/natalia-builds/financial-wellness-app/issues/47)), because it changes the privacy promise. ([Issue #34](https://github.com/natalia-builds/financial-wellness-app/issues/34))
- **Savings goal tool:** The savings goal tool answers one question, how long a goal will take at the person's own monthly amount, and shows the same goal at half, one and a half times, and double that amount, rounded to $5, so the table scales with whatever is entered instead of using fixed amounts that could feel presumptuous. It has three fields (the goal, how much is already saved, and the monthly amount), no name for the goal, and no reverse mode ("how much a month to reach it by a date"). It starts empty like the budget, because example amounts in a personal goal feel presumptuous. The result must not look better than it is: months are always rounded up, it assumes the same amount every month with nothing taken out, $0 a month says the goal can't be reached that way instead of showing a broken number, and anything over 50 years says "more than 50 years". Interest is left out: at the FDIC national average in `src/data/reference-rates.ts` (0.38%), saving $50 a month for 10 months earns about $0.87, so including it would add a rate or an assumption for almost no change and would make the result look slightly better than leaving it out. "About these numbers" says so. The tool sits under Building habits next to the debt and savings tool, because regular saving is a habit. The two answer different questions, where extra money should go and how long a goal will take, so one plain sentence links to the debt tool for people who also carry debt, without telling them to use it. Saving the goal in the browser is not in this version: as with the budget, it changes the privacy promise, so it would be its own opt-in Issue. ([Issue #35](https://github.com/natalia-builds/financial-wellness-app/issues/35))
- **Components:** New interactive components come from [Accessible Astro Components](https://github.com/incluud/accessible-astro-components), which is built for Astro, adds no dependencies, and focuses on accessibility. Existing plain HTML stays where it works. A library doesn't guarantee accessibility, so each component is still tested against WCAG 2.2 Level AA.
- **Tools show, people choose:** The Tier 3 boundary also applies to Tier 2. Tools show what happens with the person's own numbers and don't pick an option for them, as the debt and savings tool does.
- **Color scheme:** The site uses fresher teal (Option A). Calm blue (Option B) is the approved fallback, and [Operations](operations.md) holds its values and the steps to switch. ([Issue #19](https://github.com/natalia-builds/financial-wellness-app/issues/19))
- **Tools page:** Tools appear as clickable cards with an icon and a description. A tools page lists them in groups ordered from simplest to most advanced: Getting started, Building habits, and Planning ahead. The group names describe topics, never the person's level, and only groups with tools are shown. This replaces grouping by goal ([Issue #29](https://github.com/natalia-builds/financial-wellness-app/issues/29)), because a simple-to-advanced order helps people find a starting point. ([Issue #33](https://github.com/natalia-builds/financial-wellness-app/issues/33))
- **Lessons:** A lesson is 2 to 3 plain-language paragraphs that explain the idea behind a tool, shown above the tool so people can learn and then try it with their own numbers. Lessons are open by default and can be collapsed. Collapsing one keeps all lessons collapsed on later visits. Notes about privacy and "no single right answer" stay outside the lesson, so they're always visible. ([Issue #32](https://github.com/natalia-builds/financial-wellness-app/issues/32))
- **Saved preferences:** Settings such as a collapsed lesson are kept in the browser's local storage, not a cookie, so they're never sent to a server. If storage is blocked, the site uses its defaults. The budget's numbers can also be kept there, but only if the person ticks "Remember my numbers on this device" (off by default, with a warning about shared computers). Unticking erases them right away, saved data that doesn't match the form is ignored and erased, and saving is never counted. If storage is blocked, the box is turned off with an explanation. ([Issue #47](https://github.com/natalia-builds/financial-wellness-app/issues/47))
- **Home page quiz:** The home page will have two parts: a short quiz that suggests tools that may help, and a way to go straight to the tools page. The quiz runs in the browser and sends nothing anywhere. Results suggest and never direct, and every tool stays one click away. If answers point to an urgent need, the results lead with 211info until Tier 1 exists. The quiz waits until there are about five or six tools to choose from. ([Issue #36](https://github.com/natalia-builds/financial-wellness-app/issues/36))
- **Hosting:** The site is built with Astro and hosted on Cloudflare Pages, which publishes `main` automatically. A Postgres database can be added later if the user data decision changes.
- **Rate upkeep:** A monthly routine checks published rates against their sources and proposes changes in a pull request. A person reviews and merges every update. See [Operations](operations.md).
- **Roadmap tracking:** Each roadmap stage is a GitHub milestone, and every piece of work is an Issue assigned to one. Two labels show readiness: "ready to build" and "needs a detailed plan." This brief explains the order and why, and status lives only in the milestones. This replaces tracking status in the brief's roadmap, its Next Steps, and a list in Issue #16, because keeping the same status in several places let them fall out of date. A GitHub Projects board was left out because, for one maintainer, it would be one more thing to keep in sync.

## Open Questions

- How will resource and eligibility data be sourced and kept current (partnership vs. self-maintained)? ([Issue #3](https://github.com/natalia-builds/financial-wellness-app/issues/3))
- Who maintains the project long term (volunteers, a fiscal sponsor, a nonprofit)? ([Issue #4](https://github.com/natalia-builds/financial-wellness-app/issues/4))
- Does the app need accounts, stored user IDs, or social login, and what would that cost people in privacy? Not decided. Review the Phase 1 user data decision first. ([Issue #61](https://github.com/natalia-builds/financial-wellness-app/issues/61))
- Do public APIs or open data exist that can supply community resources? ([Issue #59](https://github.com/natalia-builds/financial-wellness-app/issues/59))

## Tier 1 Data Notes (Planning, Not Decided)

The monthly rate check could grow into Tier 1, but the stakes are much higher. A slightly old interest rate is a small error, while wrongly telling someone in crisis that they qualify for help, or sending them to a closed office, can really hurt them. These notes feed into [Issue #3](https://github.com/natalia-builds/financial-wellness-app/issues/3):

- Give each program its own record, with its source, effective date, and when a person last verified it.
- Let automation flag that a source changed, and leave the rule change to a person, because eligibility rules need human judgment.
- Show or hide information based on how recently it was verified, so stale details can't pass as current.
- Look at partners first. 211info and county agencies may already maintain this data, and reusing it would likely be more accurate than monitoring many web pages.

## Current Status

As of November 2026, Phase 1 has started and the [site is live](https://financial-wellness-app.pages.dev).

- **Built:** four tools, each with a short lesson, [how a credit score affects what you pay](https://financial-wellness-app.pages.dev/credit-score-and-interest/), [where your money goes each month](https://financial-wellness-app.pages.dev/budget/) (a budget), [paying down debt or building savings](https://financial-wellness-app.pages.dev/debt-or-emergency-fund/), and [how long a savings goal could take](https://financial-wellness-app.pages.dev/savings-goal/).
- **Why these first:** conversations with many people about finance basics pointed to the first two topics, credit scores and debt or savings, so building started without a separate round of validation interviews.
- **Also built:** a [tools page](https://financial-wellness-app.pages.dev/tools/) that groups the tools from simplest to most advanced.
- **Also built:** the Phase 1 success measures ([Issue #23](https://github.com/natalia-builds/financial-wellness-app/issues/23)): anonymous page visit and calculator use totals, with "Was this helpful?" and an optional goal question under each tool's results.
- **Not built yet:** the quiz, the Tier 3 planning tools such as retirement, and Tier 1.
- **Before sharing widely:** the launch checks in [Issue #16](https://github.com/natalia-builds/financial-wellness-app/issues/16), including a qualified review of the wording.

## Roadmap

This section explains the order of the work and why. Which Issues belong to each milestone, and how far along each one is, lives only in [GitHub milestones](https://github.com/natalia-builds/financial-wellness-app/milestones), so it can't go stale here.

Work moves through these milestones in order, except where a milestone waits on people outside the project. Each milestone is split into small Issues, with one pull request each. Page structure is settled before the expensive human checks in Issue #16, so those checks test the layout that will stay. Most of the launch checks wait on outside people (a screen reader user, a qualified wording reviewer, real devices), so the budget tool from milestone 3 was built while they're arranged. How Issues are planned, built, and reviewed is in [Operations](operations.md).

### Phase 1: education and tools

1. **Foundation:** lessons on the tools and a tools page, so the page structure is settled first.
2. **Ready to share:** the launch checks on the settled layout and the Phase 1 success measures. Then share with a small group and ask for feedback.
3. **Core of Tier 2:** a budget tool and a savings goal tool, each with a lesson.
4. **Quiz and new home page:** add the quiz and split the home page in two, once there are enough tools to suggest.
5. **Start of Tier 3:** add one retirement tool, after the qualified wording review confirms the Tier 3 boundary holds. These carry the most risk of reading like advice, so they come last.

### Phase 2: connect to resources (planned)

6. **Resource data research:** find out whether public APIs or open data exist for community resources, and how program data would be sourced and kept current ([Issue #3](https://github.com/natalia-builds/financial-wellness-app/issues/3)). This comes first because everything after it depends on what data is available, and it costs no code.
7. **Resource finder:** a guided intake that matches people to programs they're likely eligible for, starting in Multnomah County. It is built to whatever milestone 6 finds, and it needs no accounts, so the Phase 1 privacy promise holds.

### Phase 3: accounts (planned, and only if needed)

8. **Decide on accounts:** a decision before any code. What need would accounts serve? Are lighter options enough, such as exporting and importing your numbers as a file, or passkeys? Social login tells the sign-in company that a person uses a financial help tool, which matters most for people in crisis. Storing user IDs also makes the project responsible for people's data, including deletion and breaches. This milestone may end with "no," and then milestones 9 and 10 are closed.
9. **Database foundation:** a database for saved progress, with secrets handling (the repository is public), backups, and a way to delete a person's data.
10. **Sign-in:** social login, or the lighter option chosen in milestone 8, with a security review and a screen reader check of the sign-in flow.

Accounts come last on purpose. Resource matching works without them, and each step in Phase 3 adds risk to the people the project serves. Milestones 6 and 8 are research and decisions, so the work is learned before it is committed to. None of Phase 2 or 3 is decided until its Issue records the decision and this brief says so. [Issue #4](https://github.com/natalia-builds/financial-wellness-app/issues/4) (long-term maintenance) bears on both phases.

## Next Steps

- The next pieces of work are the open Issues in the earliest open [milestone](https://github.com/natalia-builds/financial-wellness-app/milestones), starting with the launch checks that need outside people
- Validate the concept with potential partners and users
- Map the Tier 1 resource landscape in Multnomah County for Phase 2
- Begin early Tier 1 partner conversations in parallel with Phase 1
