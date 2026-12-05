# Financial Wellness App: Concept Brief

*Prepared by Natalia. A living document, with its full history on [GitHub](https://github.com/natalia-builds/financial-wellness-app/commits/main/docs/concept-brief.md).*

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

Each decision has its own record in [docs/decisions](decisions/README.md), with the question, the options compared, and the consequences. This section keeps one line for each.

- **Platform:** The pilot will be a mobile-friendly website. ([record](decisions/platform.md))
- **User data:** Phase 1 stores no user data on a server, with no accounts, and anything saved stays in the person's own browser. ([record](decisions/user-data.md))
- **Languages:** The project supports English only for the time being. ([record](decisions/languages.md))
- **Measuring progress:** Phase 1 does not track individuals and counts only anonymous totals and button answers, using GoatCounter. ([record](decisions/measuring-progress.md))
- **Tier 3 boundary:** Tier 3 is education, not financial advice, and never recommends specific investments, products, or companies. ([record](decisions/tier-3-boundary.md))
- **Budget tool:** The budget tool shows only the person's own numbers and their shares of income, with no target percentages such as 50/30/20. ([record](decisions/budget-tool.md))
- **Savings goal tool:** The savings goal tool shows how long a goal will take at the person's own monthly amount, with interest left out so the result never looks better than it is. ([record](decisions/savings-goal-tool.md))
- **Components:** New interactive components come from Accessible Astro Components, and each is still tested against WCAG 2.2 Level AA. ([record](decisions/components.md))
- **Tools show, people choose:** The Tier 3 boundary also applies to Tier 2, so tools show what happens with the person's own numbers and don't pick an option for them. ([record](decisions/tools-show-people-choose.md))
- **Color scheme:** The site uses fresher teal (Option A), with calm blue (Option B) as the approved fallback. ([record](decisions/color-scheme.md))
- **Tools page:** A tools page lists the tools as cards in groups from simplest to most advanced, named by topic and never by the person's level. ([record](decisions/tools-page.md))
- **Lessons:** A lesson is 2 to 3 plain-language paragraphs shown above a tool, open by default and collapsible. ([record](decisions/lessons.md))
- **Saved preferences:** Settings such as a collapsed lesson stay in the browser's local storage, and the budget's numbers are kept there only if the person ticks a box. ([record](decisions/saved-preferences.md))
- **Home page quiz:** The home page will have a short quiz that gives a rough picture of a person's financial health and suggests where to start, without showing a tier or score, plus a way to go straight to the tools page. The home page always shows a 2-1-1 line above the quiz, which opens from a button, and urgent needs put 2-1-1 first in the results. ([record](decisions/home-page-quiz.md))
- **Hosting:** The site is built with Astro and hosted on Cloudflare Pages, which publishes `main` automatically. ([record](decisions/hosting.md))
- **Rate upkeep:** A monthly routine checks published rates against their sources and proposes changes in a pull request, and a person reviews and merges every update. ([record](decisions/rate-upkeep.md))
- **Roadmap tracking:** Each roadmap stage is a GitHub milestone, and every piece of work is an Issue assigned to one. ([record](decisions/roadmap-tracking.md))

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

As of December 2026, Phase 1 has started and the [site is live](https://financial-wellness-app.pages.dev).

- **Built:** four tools, each with a short lesson, [how a credit score affects what you pay](https://financial-wellness-app.pages.dev/credit-score-and-interest/), [where your money goes each month](https://financial-wellness-app.pages.dev/budget/) (a budget), [paying down debt or building savings](https://financial-wellness-app.pages.dev/debt-or-emergency-fund/), and [how long a savings goal could take](https://financial-wellness-app.pages.dev/savings-goal/).
- **Why these first:** conversations with many people about finance basics pointed to the first two topics, credit scores and debt or savings, so building started without a separate round of validation interviews.
- **Also built:** a [tools page](https://financial-wellness-app.pages.dev/tools/) that groups the tools from simplest to most advanced.
- **Also built:** a short [quiz on the home page](https://financial-wellness-app.pages.dev) that suggests where to start without showing a score or level ([Issue #90](https://github.com/natalia-builds/financial-wellness-app/issues/90)). The home page shows a 2-1-1 line, then the quiz behind a button, then the tools ([Issue #92](https://github.com/natalia-builds/financial-wellness-app/issues/92)).
- **Also built:** the Phase 1 success measures ([Issue #23](https://github.com/natalia-builds/financial-wellness-app/issues/23)): anonymous page visit and calculator use totals, with "Was this helpful?" and an optional goal question under each tool's results. The quiz counts only that it was finished, and its own "Was this helpful?" answer.
- **Not built yet:** the Tier 3 planning tools such as retirement, and Tier 1.
- **Before sharing widely:** the launch checks in [Issue #16](https://github.com/natalia-builds/financial-wellness-app/issues/16), including a qualified review of the wording.

## Roadmap

This section explains the order of the work and why. Which Issues belong to each milestone, and how far along each one is, lives only in [GitHub milestones](https://github.com/natalia-builds/financial-wellness-app/milestones), so it can't go stale here.

Work moves through these milestones in order, except where a milestone waits on people outside the project. Each milestone is split into small Issues, with one pull request each. Page structure is settled before the expensive human checks in Issue #16, so those checks test the layout that will stay. Most of the launch checks wait on outside people (a screen reader user, a qualified wording reviewer, real devices), so the budget tool from milestone 3 was built while they're arranged. How Issues are planned, built, and reviewed is in [Operations](operations.md).

### Phase 1: education and tools

1. **Foundation:** lessons on the tools and a tools page, so the page structure is settled first.
2. **Ready to share:** the launch checks on the settled layout and the Phase 1 success measures. Then share with a small group and ask for feedback.
3. **Core of Tier 2:** a budget tool and a savings goal tool, each with a lesson.
4. **Quiz and new home page (done, December 2026):** add a short financial health quiz that suggests where to start, and split the home page in two. It doesn't wait for more tools, because it points people to a starting place, not a pick from a list.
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
