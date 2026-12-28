# Accounts

- **Status:** Decided
- **Date:** 2026-12-27
- **Issue:** [#61](https://github.com/natalia-builds/financial-wellness-app/issues/61)

## Question

Whether the app should have accounts, stored user IDs, or social login. This had to be settled before planning a database ([Issue #62](https://github.com/natalia-builds/financial-wellness-app/issues/62)) or sign-in ([Issue #63](https://github.com/natalia-builds/financial-wellness-app/issues/63)). It also reviews the [user data decision](user-data.md), which covers Phase 1 only.

## Options compared

1. **No accounts (chosen):** people stay anonymous, and there is no store of personal data to protect. A saved budget stays tied to one browser and is lost if its data is cleared.
2. **Exporting and importing numbers as a file:** people could move their numbers between devices without an account or a server. Anyone who can open the file could read it. Not planned now, but the first option to consider if the need appears.
3. **Accounts with passkeys:** no password, and no other company is told that a person uses the app. It still needs a database of users, with backups, deletion and breach handling.
4. **Accounts with social login:** a familiar way to sign in. The sign-in company learns that a person uses a financial help tool, which matters most for people in crisis. It needs the same database.

### What accounts would put at risk

- **What would be stored:** at least an ID for each person and their saved progress, which could include income, bills and debts.
- **What could go wrong:** a breach or a mistake could expose that data. Someone who shares a device or gets into an account could see it. A person could also lose access to their own account.
- **How a person would delete their data:** the project would need a working way to erase it, including from backups. Today, unticking "Remember my numbers on this device" or clearing the browser's data erases it.
- **What a breach would mean:** one maintainer would have to find it, stop it, and tell the people affected. With no accounts, there is no server-side store of people's numbers to breach.

## Decision

The app has no accounts, stored user IDs, or social login for now. No specific need for them has been recorded, and [one person maintains the project](maintenance.md), so the risk to people's privacy outweighs the benefit.

## Consequences

- The Phase 1 [user data decision](user-data.md) stands, and the no-accounts part now applies beyond Phase 1. The Phase 2 resource finder is planned to work without accounts.
- The database and sign-in work (Issues #62 and #63, milestones 9 and 10) is not going ahead.
- The privacy wording on the site doesn't change.
- A saved budget still can't move between devices, and there is no backup.
- Revisit this decision if feedback shows that people need their numbers on more than one device. Consider a file export and import before accounts.
