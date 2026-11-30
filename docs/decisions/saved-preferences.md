# Saved preferences

- **Status:** Decided
- **Date:** 2026-11-08
- **Issue:** [#47](https://github.com/natalia-builds/financial-wellness-app/issues/47)

## Question

Whether and how the site may keep anything on a person's device: first a setting such as a collapsed lesson ([Issue #32](https://github.com/natalia-builds/financial-wellness-app/issues/32), 2026-11-07), then the budget's numbers (Issue #47, 2026-11-08). Saving the budget changes the tool's privacy promise, so it was split out of the budget tool's own Issue.

## Options compared

None recorded.

## Decision

Settings such as a collapsed lesson are kept in the browser's local storage, not a cookie, so they're never sent to a server. If storage is blocked, the site uses its defaults. The budget's numbers can also be kept there, but only if the person ticks "Remember my numbers on this device" (off by default, with a warning about shared computers).

## Consequences

- Unticking erases them right away, saved data that doesn't match the form is ignored and erased, and saving is never counted.
- If storage is blocked, the box is turned off with an explanation.
- The budget's privacy note changes, because saving is now possible. Other tools' privacy notes stay as they are. (Recorded in the Issue.)
- Saving any other tool's numbers, accounts, and syncing between devices are out of scope. (Recorded in the Issue.)
- The part about settings such as a collapsed lesson was recorded on 2026-11-07. The part about the budget's numbers was added on 2026-11-08.
