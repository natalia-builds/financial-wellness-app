# Budget tool

- **Status:** Decided
- **Date:** 2026-11-08
- **Issue:** [#34](https://github.com/natalia-builds/financial-wellness-app/issues/34)

## Question

How a budget tool should work so that people can see where their money goes each month (money coming in, money going out by category, and what's left) without it feeling like a judgment of them. The choices had to be settled before the tool was built.

## Options compared

1. **Target percentages such as 50/30/20 (not chosen):** the best-known rule of thumb assumes needs fit in half of income. Rent alone often takes more than half of a low income, so showing it could make people feel they're failing at something they can't control, which goes against "Dignity first".
2. **Only the person's own numbers and shares of income (chosen).**
3. **Example amounts shown at the start (not chosen):** unlike the other tools, the budget starts empty, because example amounts in someone's budget feel presumptuous.
4. **Help line to 211info (not chosen):** 211info covers only Oregon and SW Washington. 2-1-1 and 211.org were chosen instead, because Phase 1 tools aren't tied to one place and 211 works in most of the US.
5. **Saving numbers on the device in the same build (not chosen):** it changes the tool's privacy promise, so it was split into its own Issue, [#47](https://github.com/natalia-builds/financial-wellness-app/issues/47), with its own pull request and review.

Two further choices have recorded reasons but no alternative that was written down:

- **A fixed list of categories plus up to three costs people name themselves:** so people with costs the list doesn't cover aren't stuck with "Everything else".
- **A "how often" choice on every line, income and costs:** many people are paid weekly or every two weeks, and some costs come yearly. Converting for them removes mental arithmetic, which matters most for the people this project serves.

## Decision

The budget tool shows only the person's own numbers and their shares of income, with no target percentages such as 50/30/20, because rent alone often takes more than half of a low income and a target could make people feel they're failing at something they can't control. It has a fixed list of categories plus up to three costs people name themselves, a "how often" choice on every line (converted to a monthly amount), and starts empty because example amounts in someone's budget feel presumptuous. When more is going out than coming in, including when there are costs but no income at all, it says so in words and a sign, never by color alone, and points to 2-1-1 and 211.org: Phase 1 tools aren't tied to one place, and 211 works in most of the US, while 211info covers only Oregon and SW Washington.

## Consequences

- The [home page quiz](home-page-quiz.md) decision still names 211info until Tier 1 exists, so reconcile the two when the quiz is built.
- Saving numbers on the device is a separate, opt-in change, now built and described under [Saved preferences](saved-preferences.md) ([Issue #47](https://github.com/natalia-builds/financial-wellness-app/issues/47)), because it changes the privacy promise.
