---
title: "Troubleshooting"
description: "Resolve common startup, browsing, data, extension, Labs, media, network, and update problems."
---

## A site is broken after changing privacy settings

Temporarily test the site with stricter controls relaxed one at a time: the content-blocking extension’s per-site setting, third-party cookie policy, fingerprinting mode, WebRTC policy, or force-dark website styling. Prefer a narrow site exception over globally weakening a protection that works elsewhere.

## A website will not stay signed in

Check:

1. whether the workspace is Temporary;
2. third-party cookie blocking;
3. cookie/login exceptions;
4. clear-on-close rules;
5. clear-cookies-on-exit behavior;
6. whether you migrated the profile to another OS account or machine.

## A tab keeps reloading when I return to it

It may have been discarded to release memory. Review the memory target, hibernate timer, discard timer, and **Keep pinned tabs awake** setting.

## A Labs page is missing

Review the individual feature switch in Settings. Fresh onboarding selects individual Labs, but migrated choices and the fail-closed generic fallback can differ. Global `labs.enabled` does not gate individual features. Some controls also require Experimental features or Developer Mode instead of Labs.

## Network Devices finds nothing

Confirm the feature is enabled, trigger a scan manually, allow the OS firewall prompt if appropriate, and check that you are on the same local network as the device. Active probing is off by default and should not be required for every device type.

## Vast does not offer to save a password

Vast offers to save a login only after the sign-in worked, never in private or ephemeral workspaces, and not on sites where you chose **Never**. A password-manager extension that turns off browser password saving also turns Vast's manager off for that workspace. On Linux, a system key store (GNOME Keyring or KWallet) is required. See [Password Manager](/labs/password-manager/).

## An extension does not work fully

Open Extensions and review its compatibility badge, runtime state, website permissions, Vast permissions, and update state. Partial compatibility usually means the extension expects an API or environment Vast does not fully provide. A Manifest V2 extension that blocks web requests stays installed but is not loaded on the current browser engine; its card says so. Use its Manifest V3 version if one exists.

## A custom shortcut does not work

Reset it to the default, then test a different key combination. The operating system or another application can intercept global combinations.

## A backup imports but logins are missing

Browser cookies and encrypted credentials can be machine/account-bound. A successful profile import validates the archive; it does not guarantee cross-machine decryption or server-side session validity.

## Reporting a bug

Include the Vast version, platform, clear reproduction steps, expected behavior, actual behavior, and the least-sensitive diagnostic information needed to reproduce the issue. Security vulnerabilities should use the project's private reporting path rather than a normal public issue.

## A downloaded file is missing from the side panel

Confirm you are running the current direct release, 1.1.0. The download fixes introduced in 0.3.0 cover workspaces created early at startup and recover active records after an interface reload. Inspect the Downloads panel and the chosen filesystem location separately. Temporary-session records are not durable history, and clearing a record does not delete its file.

## Retry fails for a signed-in download

Return to the original workspace, verify that the website is still signed in, and request a fresh download link. An expired URL or destroyed private session cannot be repaired by switching to another workspace's cookies.

## The standalone updater returns 404

The updater needs its version's public GitHub manifest and ZIP. A private candidate is not a public update feed. Check the [official release](https://github.com/vstxx/vast-public/releases/tag/v0.6.0), network access, and the URL shown in its log. A pre-publication `stable-v2.yml` 404 should clear after restarting against the public release. Do not replace a failed download with a file from an untrusted mirror.

## Video & Audio asks to download its runtime

Since 0.6.0 the Video & Audio runtime is a separate signed module. Open Video & Audio and choose **Download & Install** once; your jobs, settings and media are kept. If verification fails, choose **Retry**; Vast never runs a module that does not match its signature. See [Video & Audio](/labs/video-and-audio/).

## The Linux AppImage does not update itself

Self-update needs write access to the AppImage and its folder, and Vast must have been started from that AppImage. A copy in `/opt` or another read-only location is not updated; replace the file or use your AppImage manager. See [Linux updates](/get-started/installation-and-updates/#linux-updates).

## I installed Vast from Microsoft Store

Use Microsoft Store to check for updates. The standalone direct updater cannot update an MSIX installation. A newer GitHub version can be available before Store certification completes.

## A prepared update does not install

Close every instance of that Vast installation normally, reopen it, and review any Windows prompt. Check the update status in Settings and preserve the log if the problem repeats. Portable, unpacked, and renamed copies do not use the normal installed-browser automatic update path. Avoid repeated manual changes to application files while Vast is running.

If Vast shows **Update could not finish**, another Vast process was still running, so the installer waited and changed nothing. Close every Vast window, check Task Manager for a leftover **Vast** process (end it, or restart Windows), then open Vast again to retry.

## Vast does not appear after an update

This affected 0.5.4, which was withdrawn: after its automatic update, Vast could keep running without a window, and opening it again did nothing. Restart Windows, or end **Vast** in Task Manager, then open Vast. It updates to the current release, which always shows its window after an update.

## Purist or a menu does not respond

Confirm you are running the current direct release, 1.1.0. Try Ctrl/Cmd+L and test the Horizontal layout to isolate the issue. Report the layout, display scaling, window size, and exact control. The relevant Purist hit-testing and More Tabs/context-menu fixes were introduced in 0.3.0.
