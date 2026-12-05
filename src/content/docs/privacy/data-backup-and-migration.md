---
title: "Data, Backup & Migration"
description: "Move the Vast data directory, create restore points, and export or import full Vast backups."
---

Vast stores its primary browser profile locally and keeps application installation files separate from user data.

## Default data directory

On a standard installed Windows profile, the default data root is normally:

```
%APPDATA%\Vast
```

A custom data root selected in Settings becomes the authoritative Vast/Chromium profile location after restart.

## What the profile can contain

The local profile includes Vast-owned state such as:

* workspaces, tabs, groups, pinned state, and active-tab state;
* bookmarks and folders;
* history and Recently Closed state;
* download metadata;
* Notes;
* Reading List;
* Quick Links and todos;
* site memory and UI preferences;
* Automation macros and logs;
* Session Timeline snapshots;
* recent/favorite Command Palette state;
* Settings and Labs choices;
* shortcuts;
* permission decisions;
* reader/focus preferences;
* spoofing preferences;
* optional local-feature state.

The same root also contains Chromium profile state where applicable, including cookies, Local Storage, IndexedDB, Session Storage, service workers, session data, and related browser state.

Sensitive local features and extensions can keep separate files within the profile. External password-manager storage and recovery depend on that extension.

## Open data folder

**Settings → Data → Open data folder** opens the current profile location in the system file manager.

Avoid manually editing live browser databases or state files while Vast is running.

## Change Vast data directory

When you choose another data directory, Vast:

1. asks for a target folder;
2. rejects unsafe locations such as filesystem roots, protected Windows directories, the active application installation directory, or locations inside the current data root;
3. creates a backup;
4. copies relevant profile data while skipping disposable caches;
5. records the new profile root;
6. restarts into it.

The previous data directory is left in place rather than being silently deleted.

## Live profile storage

Since Vast 1.1.0, the live Vast profile is stored in `ProfileStorage/profile.sqlite`. On the first launch after upgrading from an older JSON profile, Vast migrates it into SQLite. A `vast-data.json` snapshot is kept for compatibility and refreshed on normal exit. A full export uses a fresh snapshot, and a restored profile initializes its own database. Chromium keeps website session data in separate files within the profile.

## Full `.vastbackup` export

**Export all Vast data** creates a ZIP-formatted `.vastbackup` archive. A normal export contains:

* a machine-readable manifest with product/format metadata, checksums, included/excluded sections, and warnings;
* a human-readable migration note;
* exportable profile data.

The backup can include Vast state, local feature data, and browser-profile state where present. Historical files from retired features may remain; retaining them does not restore a working feature.

Disposable data such as ordinary browser caches, shader/GPU caches, crash scratch data, updater scratch data, and temporary folders is intentionally excluded.

## Full import

Import performs validation before switching profiles. Vast creates a pre-import backup of the current profile and imports into a separate data root rather than trying to destructively replace locked Chromium files in place.

The old profile remains available for rollback/recovery.

## Restore points

Vast can create local JSON restore points for Vast-owned state in addition to full `.vastbackup` migration archives. These serve different purposes: a restore point is lightweight state recovery; a full export is profile migration/backup.

## Password portability

For website passwords saved by Vast 1.1.0, use **Settings → Security → Website passwords from Vast 1.1** to export a CSV, then import it into your password-manager extension. Confirm the import and delete the CSV. Use your extension's own backup or sync feature for its vault. [Password migration](/labs/password-manager/)

Vast's saved site sign-ins and Chromium cookies can depend on the operating system account and device. An archive can contain credentials that cannot be decrypted on another machine.

## Website-session portability

Cookies and browser session files can be backed up, but a website's login session is not guaranteed to survive a move. Browser encryption, server-side invalidation, device binding, or account security can all make a copied session unusable.

## Updates and your profile

Updates replace application files and preserve the profile. Any data you select under **Clear when Vast closes** is cleared during a normal quit, including when you quit to apply a Windows Direct update. [Clear when Vast closes](/privacy/privacy-controls-reference/#clear-when-vast-closes)

## Download records and files

Persistent download records are saved separately from high-frequency progress updates and survive normal restart. Temporary-session download records are not part of durable history. Neither a profile backup nor a download record necessarily contains the downloaded file itself; back up that file from its save location if needed.

Keep different versions or installations on separate profiles. See [Installation & Updates](/get-started/installation-and-updates/) for each package.
