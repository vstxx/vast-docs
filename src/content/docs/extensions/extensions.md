---
title: "Extensions"
description: "Install and manage Chrome-compatible, Vast-native, and hybrid extensions with separate permissions."
---

Vast supports an extension subsystem for Chrome-compatible website extensions and Vast-specific integrations.

Open it from the Command Palette or `vast://extensions`.

The Extensions page separates **Explore** (the Vast Extensions catalog) from **Installed** extensions. You can review an extension's source, compatibility, access, version, and current state before acting on it.

## Sources

Extensions can come from:

* Vast Extensions catalog;
* the Chrome Web Store, browsed inside Vast, or a pasted listing URL, including Apple's upstream iCloud Passwords listing;
* a local Vast extension package;
* an unpacked developer extension.

The catalog lists Bitwarden and Proton Pass with upstream publisher attribution; their packages keep the original extension IDs. iCloud Passwords is retrieved from Apple upstream with its original ID, not repackaged or hosted by Vast. A catalog listing does not imply that its upstream publisher has endorsed Vast.

## Chrome Web Store installation

Since 0.5.5 you can browse the Chrome Web Store inside Vast. On an extension's listing, Vast shows its own **Install in Vast** button beside the address bar; the store page itself gets no special access. Pasting a listing URL into Extensions still works. Either way, review the package, compatibility, and requested permissions before approving it.

Chrome Web Store browsing and installation require the patched Windows runtime. Compatibility depends on the APIs and permissions each extension uses.

### Manifest V2 extensions that block web requests

On the current browser engine, a Manifest V2 extension that blocks web requests (`webRequestBlocking`) would stop every page from loading. Vast keeps such an extension installed but does not load it, and the Extensions page shows why. Use the extension's Manifest V3 version if one exists. [Adblocker for Vast](/extensions/adblocker-for-vast/) is not affected: it filters requests through Vast's network-provider capability.

Bitwarden, Proton Pass, and iCloud Passwords have smoke-test evidence only. Every website, vault workflow, and integration is not certified. These extensions are unavailable in private/ephemeral workspaces.

## Translator for Vast

Translator for Vast is a first-party extension in the Extensions Hub for Vast 0.6.0 and later. It translates whole pages, selections and single words, can show the translation beside the original, and restores the original page without reloading. Translation runs on your device with Mozilla's Bergamot engine. Language models are downloaded on demand from Mozilla's public storage, checked against hashes included in the package, and stored per workspace for offline use; page text is not sent to a translation service. English and Polish work in both directions, and many other languages translate to or from English. Private workspaces, iframes and closed shadow roots are not supported. It was tested on Windows with Vast's patched runtime.

## Page menu entries

Since 0.6.0, entries that Chrome extensions add to the right-click menu with `chrome.contextMenus` appear in Vast's page menu for the tab they apply to.

## Compatibility

Each extension can be marked as:

* Good compatibility
* Partial compatibility
* Unsupported configuration

Compatibility depends on the APIs and permissions the extension expects.

## Runtime types

An extension can use:

* Chrome-compatible runtime behavior;
* Vast Native integration;
* a hybrid of both.

## Content blocking

Content-blocking extensions such as [Adblocker for Vast](/extensions/adblocker-for-vast/) use an opt-in network-provider capability that filters requests in normal workspaces after Vast's built-in privacy checks. A provider sees only requests its declared host permissions cover, and private workspaces never load extensions.

## Extension updates

In **Extensions → Installed**, use **Check for updates** to check immediately. Vast's scheduled checks account for time your device spent asleep.

If an update asks for new permissions, the installed version stays active until you approve the request. The approval can remain pending while offline. If the new version fails to start, Vast tries to restore the previous version from a verified copy. Use **Check for updates** to retry the failed version.

## Permissions

Website permissions and Vast permissions are shown separately. Vast-specific integration permissions require explicit review and can be granted or revoked individually.

Updates that request additional access require approval before replacing the active version.

Vast excludes extensions from private and ephemeral workspace sessions. This restriction is part of workspace isolation, not a per-extension toggle.

## Developer Mode

Developer Mode enables development-oriented actions such as loading or reloading unpacked extensions and viewing additional installation details.

Do not use Developer Mode for extensions you do not trust.

## Private workspaces

Extensions are unavailable in private and ephemeral workspace contexts to preserve isolation.
