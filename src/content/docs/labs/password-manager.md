---
title: "Password Manager"
description: "Use a password-manager extension for website forms and manage saved site sign-ins in Vast."
---

In Vast **1.2.4**, browser extensions handle website password saving and filling. Install Bitwarden, Proton Pass, iCloud Passwords or another compatible password manager from [Extensions](/extensions/extensions/).

## Site sign-ins

When a site asks you to sign in through Vast's own dialog, choose **Remember** to reuse those credentials. Use the dialog or **Settings → Security → Saved site sign-ins** to forget a saved login. Vast encrypts these credentials using the operating system's key store.

## Export passwords saved by Vast 1.1.0

Open **Settings → Security → Website passwords from Vast 1.1** and export the saved logins as CSV. Import that file into your password-manager extension. After you verify the import, delete the old saved entries from Vast. A CSV contains readable passwords, so keep it private and delete the file when you finish.

## Limits

Extension compatibility depends on the extension and the site. Extensions are unavailable in private and ephemeral workspaces. Keep passwords, cookies and tokens out of issue reports. See [Data, Backup & Migration](/privacy/data-backup-and-migration/) for backups.
