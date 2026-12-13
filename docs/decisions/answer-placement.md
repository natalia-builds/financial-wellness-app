# Where a tool's headline answer goes

- **Status:** Decided
- **Date:** 2026-12-12
- **Issue:** [#133](https://github.com/natalia-builds/financial-wellness-app/issues/133)

## Question

Where a tool's one headline answer, such as the savings goal tool's number of months, sits in relation to the form that produces it. [Pull request #132](https://github.com/natalia-builds/financial-wellness-app/pull/132) put the answer beside the form on wide screens under its own `h2`, "How long it could take", so a section heading sat in a column beside content of its own section, and the page read as two sections side by side. This had to be settled before the launch checks in [Issue #16](https://github.com/natalia-builds/financial-wellness-app/issues/16) test the layout, and before another tool copies the pattern.

## Options compared

In every option, "Try your numbers" stays the one section heading, spanning the form and the answer. Mockups of options 1 to 4 were compared.

1. **Stacked, as before #132:** the answer under the form at every width. The simplest layout, but on a wide screen the answer can fall below the bottom of the window.
2. **Beside the form, under a caption:** the answer beside the form, with a small `h3` instead of an `h2`. The answer stays in view, but it floats in open space, and an empty tool leaves that column nearly blank.
3. **Beside the form, in a result box:** as option 2, inside a box, so the answer reads as the form's result and not as a new section. On narrow screens the box goes under the form.
4. **A full-width result box under the form:** clear at every width, but on a wide screen the answer sits below the form, as in option 1.
5. **Keep the layout from #132:** rejected, because a section heading beside content of its own section breaks the page's heading structure as people see it.

## Decision

Option 3: the answer goes in a result box beside the form from 44rem wide, and under the form below that, with "How long it could take" as an `h3` under the section's `h2`. It keeps the answer in view without making it look like a second section.

Two weak spots of option 3 are softened:

- The `highlight` tint alone is too faint to mark the box (1.12:1 against `background` in light mode, 1.53:1 in dark), so a box with an answer has a 2px `accent` outline, the same pairing as the person's own row in a results table.
- An empty tinted box would draw attention before anything is entered, so the box stays plain (`surface` fill, `border` outline, `muted` text) until a number of months shows. Errors, $0 a month, a goal already reached and more than 50 years stay plain too.

## Consequences

- Contrast, calculated from the color tokens: `text` on `highlight` is 11.64:1 in light and 10.21:1 in dark, `muted` on `surface` 6.77:1 and 7.79:1, and `accent` on `highlight` 5.49:1 and 6.84:1. The empty box's `border` outline (1.34:1 and 1.98:1) is decorative and carries no meaning. These were calculated, not measured on the page; the build is checked in a browser.
- A heading always sits above the content it names and spans its width. Columns divide content inside a section, never across a heading.
- The page change is [Issue #134](https://github.com/natalia-builds/financial-wellness-app/issues/134). The rules for where headings sit, and for comparing mockups before a new layout is built, are [Issue #135](https://github.com/natalia-builds/financial-wellness-app/issues/135).
- The Design System's Answer guidance, which describes the layout from #132, is updated to match once #134 merges.
- A future tool with one headline answer follows the same pattern.
