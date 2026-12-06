# Home page quiz

- **Status:** Decided
- **Date:** 2026-12-05 (first recorded 2026-11-07)
- **Issue:** [#36](https://github.com/natalia-builds/financial-wellness-app/issues/36)

## Question

What the home page quiz is for, what it asks, how answers are scored, and where the results point people. The first version of this decision (2026-11-07) described a quiz that suggests tools from a list and waits until there are five or six tools. Planning in December 2026 changed its purpose: the quiz gives a rough picture of a person's general financial health and points them to a place to start, so it no longer depends on how many tools exist.

## Options compared

**Where the questions come from:**

1. **The CFPB Financial Well-Being Scale:** 10 statements, or a validated 5-item version, free and not copyrighted. It measures how secure people feel, not what they do, and doesn't sort people into groups. ([CFPB](https://consumerfinance.gov/data-research/research-reports/financial-well-being-scale/))
2. **The Financial Health Network's FinHealth Score:** 8 questions on spending, saving, borrowing, and planning, scored 0 to 100 and grouped as Financially Vulnerable (0–39), Coping, and Healthy (80–100). Its license is revocable and renewed each year, and building it into software needs a paid license, so it doesn't fit a free, open-source site. ([toolkit](https://finhealthnetwork.org/score/), [license](https://finhealthnetwork.org/finhealth-score-license-agreement/))
3. **The project's own questions (chosen):** written for this site, covering the same four areas as the FinHealth Score, with one question framed like the Federal Reserve's $400 expense question so results can be compared with a published national figure. Not copied from either source, and not validated by research.

**Whether to show people a level:**

1. **Show a label,** such as a tier or a score. Clear, but it can read as a grade, against the "Dignity first" principle and the [tools page](tools-page.md) rule that groups are never named by a person's level.
2. **Show only where to start (chosen):** the level is worked out on the page and used only to choose what to show.

**When to point people to 2-1-1:**

1. **A score cutoff only:** below 40 leads with 2-1-1. A low score doesn't always mean a crisis, and leading with help can feel patronizing.
2. **Two levels (chosen):** urgent needs put 2-1-1 first, and a low score or either of two warning answers shows it beside the tools.
3. **Combinations of warning answers:** more precise, but harder to explain and review, and one serious answer alone could be missed.

**Which tools the basics group sees** (added 2026-12-05, [Issue #95](https://github.com/natalia-builds/financial-wellness-app/issues/95)). Under the weakest-area rule, someone below 40 whose weakest area is Save was shown the savings goal tool first, even with no savings, no way to cover $400, and an urgent need ticked:

1. **Budget leads, weakest-area tools follow:** keeps most of the weakest-area idea, but a person in crisis still sees the savings goal tool second.
2. **Save leads to debt or savings in the basics:** someone with no debt would see a debt tool first.
3. **Budget leads only when an urgent need is ticked:** someone with a low score and no urgent need still sees the savings goal tool first.
4. **Keep the current rule:** every tool stays one click away, but the first suggestion can feel out of touch.
5. **The basics shows only its own tools, budget first (chosen):** the simplest rule to explain and review, and no savings goal tool for someone who can't cover this month.

**How the home page is laid out** (added 2026-12-05, [Issue #92](https://github.com/natalia-builds/financial-wellness-app/issues/92)). With the quiz fully open above the tool cards, the page is very long on a phone and the tools sit far down. Four layouts were compared in mockups, at phone width in light and dark mode (a private canvas, linked in [Operations](../operations.md)):

1. **The quiz fully open on top:** the quiz is hard to miss, but the page is too long.
2. **Two doors:** a closed "Not sure where to start?" panel, then the tools. Short, but with no standing 2-1-1 line.
3. **Tools first, with the check closed below:** the tools come soonest, but the quiz is easy to miss.
4. **A 2-1-1 line, then the two doors (chosen):** the page stays short, the tools are one scroll away, the quiz is something people choose to open, and someone in crisis can find 2-1-1 without answering any questions.

## Decision

The home page has two parts: a short quiz, and a way to go straight to the tools page. The quiz gives a rough picture of the person's financial health and suggests where they might start. It never shows a tier, a score, or a label, and every tool stays one click away. Every question has a "Prefer not to say" choice.

**The home page** shows, in order: the heading and intro, a 2-1-1 line, a "Not sure where to start?" panel with the quiz closed behind a "Start the questions" button, and the tool cards. The 2-1-1 line is always shown above the quiz, so help is reachable without answering anything. Whether the quiz was open isn't remembered.

**Part 1, urgent needs (not scored).** One question: "Is any of these happening now?" with any of: worry about losing housing in the next month; running out of food, or worry about it, without money to get more; a gas, electric, or water shutoff or shutoff notice; or none of these. The topics follow common clinical screeners for food, housing, and utilities ([Hunger Vital Sign](https://odphp.health.gov/foodismedicine/research-and-measurement/screeners-fim-eligibility), [CMS screening tool](https://cms.gov/priorities/innovation/media/document/ahcm-screeningtool-companion)), without copying their wording.

**Part 2, six scored questions, 0 to 4 points each:**

| Area | Question | Answers (points) |
| --- | --- | --- |
| Spend | In a usual month, how does what comes in compare with what goes out? | Less goes out (4), about the same (2), more goes out (0) |
| Spend | How often are bills paid on time? | All (4), most (3), some (1), few or none (0) |
| Save | If a $400 expense came up tomorrow, how would you cover it? | Cash or savings (4), a credit card paid off next month (3), borrowing or a card balance (1), couldn't cover it (0) |
| Save | About how long could savings cover your usual costs? | None (0), under a month (1), 1–2 months (2), 3–5 months (3), 6 months or more (4) |
| Borrow | How does your debt feel right now? | No debt (4), manageable (3), hard to keep up with (1), more than I can handle (0) |
| Plan | Are you putting money toward a longer-term goal, such as retirement or a home? | Regularly (4), now and then (2), not right now (0) |

**Scoring.** The points from answered questions are turned into a score from 0 to 100 (points earned divided by points possible). Skipped questions are left out. With fewer than 4 scored answers, the results show all tools with no suggestion.

**Where the results point.**

- **Starting group:** below 40 starts with the basics (budget, and debt or savings); 40 to 79 with building habits (debt or savings, and the savings goal tool, the same as the tools page's Building habits group); 80 and above with planning ahead (the savings goal tool, and retirement once it exists).
- **The basics group:** below 40, the weakest area doesn't decide. The results show the budget first, then debt or savings, and suggest no other tool. The budget shows where the money goes and already points to 2-1-1 when more goes out than comes in.
- **First tool, in building habits and planning ahead:** the area with the lowest share of its possible points decides which tool is shown first. Shares are compared, not raw points, because the areas have different numbers of questions. A tie goes to the earlier area in the order Spend, Save, Borrow, Plan. When no answered area is below full points, there is no weakest area, so the planning-ahead tool leads instead (the savings goal tool today). Without this rule, a perfect score would lead with the budget through the tie order. Spend leads to the budget; Save to the savings goal tool, then debt or savings; Borrow to debt or savings, then credit score; Plan to the savings goal tool. The results show the first tool, then the second one named here for Save or Borrow, then the rest of the starting group, with no tool twice.
- **2-1-1 first:** any urgent need in Part 1 puts 2-1-1 and 211.org at the top of the results, with everything else below.
- **2-1-1 beside the tools:** a score below 40, "more goes out" in the first Spend question, or "couldn't cover it" in the $400 question shows 2-1-1 alongside the suggested tools, in gentle wording like the budget tool's.

**Privacy and counting.** The quiz runs on the page and sends nothing. Answers and results are forgotten when the page closes. The only count is one anonymous total that the quiz was finished, plus the usual "Was this helpful?" under the results. No answer, score, or urgent need is ever sent.

**Accessibility.** All questions are on one page as a normal form with a button to see the results. Focus then moves to the results heading, so the results are read once.

## Consequences

- The quiz no longer waits for five or six tools. The 2026-11-07 version's rule was replaced on 2026-12-05.
- The quiz points to 2-1-1 and 211.org, not 211info, matching the [budget tool](budget-tool.md), because Phase 1 isn't tied to one place. Tier 1 (Multnomah County) may change this.
- The results heading reads as a suggestion ("Where you might start"), following [Tools show, people choose](tools-show-people-choose.md).
- The cutoffs (40 and 80) come from the FinHealth Score's groups, but the questions differ, so they are untested here. The point values are the project's own. The page says the quiz is a rough guide, not a measurement, and the cutoffs should be reviewed once there is feedback.
- Judging financial health is closer to advice than a calculator is, so the quiz wording joins the qualified wording review in [Issue #16](https://github.com/natalia-builds/financial-wellness-app/issues/16).
- With no Tier 3 tools yet, people in the planning-ahead group see the savings goal tool. Adding a retirement tool will need one line in the routing.
- In the basics group, the weakest area no longer changes the suggestion ([Issue #95](https://github.com/natalia-builds/financial-wellness-app/issues/95), built in [Issue #96](https://github.com/natalia-builds/financial-wellness-app/issues/96)). Worked through for three people below 40, from the earlier rule to this one:
  - every answer at its lowest except bills "some", with an urgent food need (score about 4): 2-1-1 first, then savings goal, debt or savings, budget became 2-1-1 first, then budget, debt or savings
  - no debt, no savings, short each month (about 29): savings goal, debt or savings, budget became budget, debt or savings
  - debt as the main problem (about 21): debt or savings, credit score, budget became budget, debt or savings
- The cost: people below 40 whose weakest area is Borrow no longer see the credit score tool suggested, and someone with no debt still sees "Paying down debt or building savings" second, whose savings half applies to them. Every tool stays one click away on the tools page.
- Saving quiz answers, counting individual answers, and showing a score are out of scope.
