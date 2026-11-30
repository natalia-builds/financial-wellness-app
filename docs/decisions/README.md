# Decision records

A decision record is a short file that writes down one choice the project made: the question, the options that were compared, what was chosen, and what follows from it. Each decision has its own file in this folder, so a single decision can be linked from an Issue, a pull request, or the [concept brief](../concept-brief.md).

The brief's Decisions section keeps one line per decision and links here for the full record.

## When to write one

Write a record when a choice shapes later work and would be hard to explain from the code alone: which technology to use, what the project will or won't store, where a boundary sits, or how work is tracked. Don't write one for a small choice that a pull request already explains.

A decision usually starts as a "decide X" Issue (the `decision` template in `.github/ISSUE_TEMPLATE/`). The Issue ends in a record here, and the build Issues that depend on it say which record they assume.

## How to write one

1. Copy the template below to `docs/decisions/<topic>.md`, with `<topic>` in lowercase words joined by hyphens (for example `budget-tool.md`).
2. Keep the headings and their order. Where a section has nothing recorded, write "None recorded." instead of leaving the heading out.
3. Write only what was written down at the time. Where the options or reasons were never recorded, say so. Don't reconstruct them afterward.
4. Add one line for the decision to the Decisions section of the brief, linking to the record.
5. When a later decision replaces an earlier one, set the earlier record's Status to "Replaced by" with a link to the new record, and say so in the new record's Consequences.

Records follow the same voice as the rest of the repository: neutral and impersonal, with no first person and no mention of who or what worked on the project.

## Template

```markdown
# <Decision in a few words>

- **Status:** <Decided | Replaced by [<topic>](<topic>.md)>
- **Date:** <YYYY-MM-DD>
- **Issue:** [#<n>](<link to the Issue that settled it>)

## Question

<What had to be decided, and why it had to be settled before the work that depends on it.>

## Options compared

1. **<Option A>:** <What it is, what it gives, what it costs.>
2. **<Option B>:** <What it is, what it gives, what it costs.>

## Decision

<The option chosen, in one or two sentences, and the main reason.>

## Consequences

- <What follows from the choice: what it makes possible, what it rules out, what has to be maintained, and anything to revisit later.>
```

The fields:

- **Status:** "Decided", or "Replaced by" and a link to the record that took its place.
- **Date:** when the decision was recorded in its Issue, as YYYY-MM-DD. Where that isn't clear, the date its line first appeared in the brief. If neither is known, "Not recorded".
- **Issue:** the Issue that settled it. Where a decision was settled in a pull request with no Issue, say so and link the pull request.
