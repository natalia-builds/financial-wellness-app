# Savings goal tool

- **Status:** Decided
- **Date:** 2026-11-29
- **Issue:** [#35](https://github.com/natalia-builds/financial-wellness-app/issues/35)

## Question

How a savings goal tool should work, so that people who are starting to save can see how long a goal such as a first $500 cushion could take, using their own numbers. A goal that feels endless is easy to give up on, and seeing the time in months, with a rough date, makes it concrete.

## Options compared

1. **Include interest in the result (not chosen):** at the FDIC national average in `src/data/reference-rates.ts` (0.38%), saving $50 a month for 10 months earns about $0.87. Including it would add a rate field or an assumption for almost no change, and it would make the result look slightly better than leaving it out.
2. **Leave interest out (chosen):** the result can never look better than it is, and "About these numbers" says it was left out.
3. **A "what it's for" name field (not chosen):** left out to keep the tool short.
4. **A reverse mode, "how much a month to reach it by a date" (not chosen):** left out of this version.
5. **Fixed comparison amounts (not chosen):** they could feel presumptuous. The chosen comparison amounts are half, one and a half times, and double the person's amount, rounded to $5, so the table scales with whatever the person enters.
6. **Group under "Getting started" (not chosen):** that group stays for understanding the basics. Building habits was chosen because regular saving is a habit and the debt and savings tool is already there.
7. **Saving the goal in the browser (not in this version):** as with the budget ([Issue #47](https://github.com/natalia-builds/financial-wellness-app/issues/47)), saving numbers changes the privacy promise, so it would be its own opt-in Issue if it's wanted.

## Decision

The savings goal tool answers one question, how long a goal will take at the person's own monthly amount, and shows the same goal at half, one and a half times, and double that amount, rounded to $5, so the table scales with whatever is entered instead of using fixed amounts that could feel presumptuous. It has three fields (the goal, how much is already saved, and the monthly amount), no name for the goal, and no reverse mode ("how much a month to reach it by a date"). It starts empty like the budget, because example amounts in a personal goal feel presumptuous.

## Consequences

- The result must not look better than it is: months are always rounded up, it assumes the same amount every month with nothing taken out, $0 a month says the goal can't be reached that way instead of showing a broken number, and anything over 50 years says "more than 50 years".
- Interest is left out: at the FDIC national average in `src/data/reference-rates.ts` (0.38%), saving $50 a month for 10 months earns about $0.87, so including it would add a rate or an assumption for almost no change and would make the result look slightly better than leaving it out. "About these numbers" says so.
- The tool sits under Building habits next to the debt and savings tool, because regular saving is a habit.
- The two answer different questions, where extra money should go and how long a goal will take, so one plain sentence links to the debt tool for people who also carry debt, without telling them to use it.
- Saving the goal in the browser is not in this version: as with the budget, it changes the privacy promise, so it would be its own opt-in Issue.
