---
title: "Privacy Controls Reference"
description: "A practical reference for blocking, cookie, fingerprinting, WebRTC, history, and clear-on-exit controls."
---

This page explains the purpose and trade-offs of every major user-facing privacy control.

## Blocking in 0.3.0

**Block common trackers** remains a built-in browser setting. Test compatibility when a website depends on a blocked request.

The old native Ad blocker, Standard/Strict/Custom ad-block modes, list switches, custom filter rules, refresh action, and ad-block allowlist are no longer browser settings. Install [Adblocker for Vast](/extensions/adblocker-for-vast/) for filter-list and cosmetic blocking and manage those options in the extension.

The extension does not run in private or temporary workspaces. Browser cookie, fingerprinting, WebRTC, and tracking-parameter controls remain available independently.

## URL cleaning

**Clean tracking parameters** removes common campaign/tracking query parameters while opening links.

**Also remove affiliate parameters** is separate because referral parameters may support a creator, publisher, or partner and removing them changes attribution.

## Cookies

**Block third-party cookies** restricts cross-site cookie behavior.

**Cookie/login exceptions** preserve required behavior for selected domains.

**Clear site data on close** targets configured domains.

**Clear when Vast closes** can clear cookies and other selected data across workspaces.

## Fingerprinting

* **Standard** targets commonly abused fingerprinting surfaces while prioritizing compatibility. Since 0.6.0 it reports the real number of CPU cores, which web workers could observe anyway, so sites that split work across workers are not slowed down.
* **Strict** applies stronger, stable per-site protections, including a masked CPU core count.
* **Maximum** aims for a more uniform exposed profile and has the greatest compatibility risk.

Domain exceptions exist because authentication, conferencing, graphics, and anti-fraud systems can depend on browser-exposed characteristics.

## WebRTC

* **Public interface only** limits network-interface exposure while retaining common calling functionality.
* **Default** favors compatibility.
* **Disabled** prevents WebRTC functionality entirely.

Vast ships with compatibility-oriented exceptions for common real-time communication services. You can review or change exceptions locally.

## Local traces

* **Workspace history** controls recording for the active workspace. See [History & Downloads](/using-vast/history-and-downloads/#workspace-history).
* **Disable recently closed tabs** — stop maintaining the reopen list.
* **Disable page text capture** — prevent local page-text capture used by relevant local features.
* **Disable favicons** — stop storing/displaying site icons where that setting applies.
* **Make new workspaces temporary by default** — start new workspaces with ephemeral-session behavior.

## Workspace boundaries

Temporary/private sessions use nonpersistent browser partitions and do not load extensions. Persistent isolated sessions keep their own cookies and site storage across restarts; shared sessions use the default partition. Bookmarks and history remain browser-level state. Changing a privacy switch does not create anonymous browsing or fingerprint isolation. See [Tabs & Workspaces](/using-vast/tabs-and-workspaces/).

## Delete browsing data

Open **Settings → Privacy → Delete browsing data**, or find it in the Command Palette. Select the data and the time range, then choose **Delete data**. This applies across workspaces, including Vast’s automatic backups. Cookies, site storage, cached files and site permissions are cleared for all time when selected. Extension data, bookmarks, saved sign-ins, active downloads and downloaded files are kept.

## Clear when Vast closes

In **Settings → Privacy**, select which data to clear on every exit. If Vast closes unexpectedly, it clears the selected data before loading pages the next time it starts. Per-site permission decisions can be reset through **Delete browsing data**.
