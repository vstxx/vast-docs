---
title: "Website Passwords & Site Sign-ins"
description: "Use a password-manager extension for website forms and manage saved site sign-ins in Vast."
---

In Vast **1.2.4**, browser extensions handle website password saving and filling. Install Bitwarden, Proton Pass, iCloud Passwords or another compatible password manager from [Extensions](/extensions/extensions/).

## Site sign-ins

For HTTP Basic and Digest authentication, choose **Remember** in Vast's sign-in dialog to reuse the credentials. Use the dialog or **Settings → Security → Saved site sign-ins** to forget a saved login. Vast encrypts these credentials using the operating system's key store.

## Export passwords saved by Vast 1.1.0

1. Open **Settings → Security → Website passwords from Vast 1.1** and choose **Export**. This row appears when the profile contains website passwords from 1.1.0.
2. Import the CSV into your password-manager extension and check that your logins are present.
3. Delete the unencrypted CSV. Use **Delete** in the same Vast settings row when you are ready to remove the old copies.

## Limits

Extension compatibility depends on the extension and the site. Extensions are unavailable in private and ephemeral workspaces. Keep passwords, cookies and tokens out of issue reports. See [Data, Backup & Migration](/privacy/data-backup-and-migration/) for backups.
