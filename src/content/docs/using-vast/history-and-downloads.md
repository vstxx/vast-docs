---
title: "History & Downloads"
description: "Understand local history, Recently Closed, download controls, and safety status."
---

## History

Vast history records local visit information so pages can be found again through History, New Tab, and the Command Palette.

A history entry can include:

* title;
* URL;
* favicon;
* visit count;
* last-visited time;
* optional workspace association.

### Workspace history

Switch to the workspace you want to configure, then open **Settings → Privacy → Workspace history**. Choose **Record history**, **Off**, or **Cover history**. Off and Cover history pause recording and keep saved visits. Choose Record history again to see the saved visits. Temporary workspaces do not save browsing history.

### Remove history

Since 0.6.0 you can remove exactly what you want from the History page:

* a single page, from its row (hover) or its context menu;
* every page from a site;
* the pages matching the current search;
* a time range.

Each deletion is saved immediately and offers **Undo**. Removing all history asks for one confirmation and also removes it from Vast's storage backups. In the Command Palette, **Shift+Delete** removes the highlighted history entry.

### Clear history

Use [Delete browsing data](/privacy/privacy-controls-reference/#delete-browsing-data) in Settings or from the Command Palette to clear history across workspaces.

Pages that rewrite their own address many times a second with `history.replaceState` update one history entry instead of adding new ones, so they no longer push your real history out of the list.

### Cover history

Cover history shows generated visits in the workspace’s History panel. Choose a routine, English or Polish, and a range of 7, 14 or 30 days. Use **Preview cover history** to see an example before enabling it. Sites, networks and the operating system can still observe activity.

## Recently Closed

Recently Closed exists separately from full history so you can recover accidentally closed tabs. It can be disabled independently in Privacy settings.

## Downloads

The Downloads surface tracks active and completed downloads. A download record can include filename, source URL, MIME type, save path, progress, total size, transfer state, checksum, and locally determined safety status where available.

Possible states include progressing, completed, cancelled, and interrupted. Supported downloads can also expose pause/resume and open/show-in-folder actions.

In **Settings → Downloads**, change **Download folder** or turn on **Ask where to save each file**. **Use default** restores the system Downloads folder. Links, media menus and the PDF viewer use these preferences.

### Dangerous download warnings

Security settings can warn before or around potentially dangerous downloads. A warning is not a guarantee that an unflagged file is safe; source reputation and file behavior still matter.

### Download metadata vs. downloaded files

The Downloads list is profile metadata. The actual downloaded file lives at the filesystem location you selected. Clearing Vast's history or metadata does not imply deletion of the downloaded file itself.

## Workspace-aware downloads in 0.3.0

Downloads are tracked for shared, isolated, and temporary sessions, including workspaces initialized by enabled extensions during startup. Multiple downloads have separate progress records. Reloading the Vast interface recovers active downloads from the browser process instead of losing the progress display.

Persistent-session history records download start and completion. A later security-scan result updates that record separately; completed does not itself mean a file passed a security scan. Browser restart preserves history, but does not guarantee that every interrupted server transfer can resume.

**Retry** uses the originating workspace session. For authenticated downloads, keep that workspace signed in. A destroyed temporary session, expired URL, revoked login, or removed workspace can require reopening the original page and starting a new download.

Temporary-session records are not saved in durable download history. A file explicitly saved to disk remains there even after the temporary workspace closes.
