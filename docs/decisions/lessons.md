# Lessons

- **Status:** Decided
- **Date:** 2026-11-07
- **Issue:** [#32](https://github.com/natalia-builds/financial-wellness-app/issues/32)

## Question

How to add a short lesson to each tool, so people can learn the idea behind a tool and then try it with their own numbers, while those who just want the tool can skip the lesson.

## Options compared

None recorded.

## Decision

A lesson is 2 to 3 plain-language paragraphs that explain the idea behind a tool, shown above the tool so people can learn and then try it with their own numbers. Lessons are open by default and can be collapsed.

Also recorded in the Issue:

- Lessons use the `Accordion` and `AccordionItem` components from the component library, which are built on the browser's own `<details>` element, so keyboard and screen reader support come built in. No custom disclosure component is written.
- Lessons explain concepts only, with no new numbers, rates, or statistics.

## Consequences

- Collapsing one keeps all lessons collapsed on later visits. The setting is one preference for all lessons, kept as described in [Saved preferences](saved-preferences.md).
- Notes about privacy and "no single right answer" stay outside the lesson, so they're always visible.
- Both lessons are included in the qualified wording review tracked in [Issue #16](https://github.com/natalia-builds/financial-wellness-app/issues/16). (Recorded in the Issue.)
