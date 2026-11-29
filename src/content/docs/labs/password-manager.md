---
title: "Password Manager"
description: "Vast 1.1.0 saves, fills and checks your passwords, encrypted with the operating system's key store."
---

Vast **1.1.0** brings back a built-in password manager. (The earlier built-in vault was retired in 0.5.0; this is a new implementation.) It is on for new and existing profiles.

## Saving and filling

- After you sign in and the login worked, Vast offers to save it. If you change a password, it offers to update the saved one. Choose **Never** to stop offers for that site.
- On a login field, saved accounts for the site appear in a list that the page cannot read. Pick one to fill it.
- On a sign-up form, Vast suggests a strong password.
- HTTP and proxy sign-in dialogs can fill from and save to the password manager.
- Private and ephemeral workspaces never offer to save or update a login. Logins you already saved can still be filled there.

## Managing passwords

Open `vast://passwords`, or **Settings → Security → Passwords**. You can search, add, edit and delete saved passwords, import and export CSV files, and run a checkup for weak or reused passwords.

Before a password is revealed, copied or exported, Vast asks Windows Hello to confirm it is you, and remembers that confirmation for a minute. Without Windows Hello, Vast asks you to confirm in Vast instead. A CSV export is not encrypted: anyone who can open it can read every password, so delete it after you use it.

## How passwords are stored

Passwords are encrypted with the operating system's key store: Windows DPAPI on Windows, and the Secret Service (GNOME Keyring) or KWallet on Linux. On Linux without a key store, Vast does not store passwords rather than fall back to a fixed key.

## Password-manager extensions

When a password-manager extension turns off the browser's own password saving, as Bitwarden and similar extensions can, Vast's manager steps aside for that workspace. Bitwarden, Proton Pass and iCloud Passwords remain available through [Extensions](/extensions/extensions/); their evidence covers smoke tests only, not every website or vault workflow. Extensions are unavailable in private and ephemeral workspaces.

## Limits

The exhaustive formal password-manager gate is still open; Vast does not claim that every website or sign-in workflow is certified. Do not include vault contents, credentials, cookies or tokens in issue reports. See [Data, Backup & Migration](/privacy/data-backup-and-migration/) for backups.
