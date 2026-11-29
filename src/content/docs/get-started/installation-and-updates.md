---
title: "Installation & Updates"
description: "Install Vast 1.1.0 on Windows or Linux and choose the correct update path for installer, Portable, AppImage, and Microsoft Store."
---

## Current release

Vast **1.1.0** is the current direct release for Windows x64 and Linux x64. The previous direct release is 0.6.0. Read the [release notes](/releases/1-1-0/); [0.6.0 notes](/releases/0-6-0/) remain available for historical reference.

| Package | Use it for | Updates |
| --- | --- | --- |
| [Windows installer](https://github.com/vstxx/vast-public/releases/download/v1.1.0/Vast-Setup-1.1.0.exe) | A normal installed copy of Vast on Windows | Built-in background updates from 0.4.3 onward, or the direct standalone updater |
| [Windows Portable](https://github.com/vstxx/vast-public/releases/download/v1.1.0/Vast-1.1.0-Portable.exe) | A separate portable copy | Download the newer Portable executable; close the old copy before replacing it |
| [Linux AppImage](https://github.com/vstxx/vast-public/releases/download/v1.1.0/Vast-1.1.0-x86_64.AppImage) | Vast on a 64-bit Linux distribution | Built-in self-update in place, or your AppImage manager |
| [Microsoft Store](https://apps.microsoft.com/detail/9MTWRJCKMDTX) | A Store-managed installation | Microsoft Store only |

The Store has a separate review and rollout. The Store update to 1.1.0 (Store package 1.2.14.0) is released after Store certification; until then the Store offers 0.5.5 (package 1.2.13.0). Its available version can lag the direct release; check the Store listing and your installed version. A development MSIX is not a Store submission or an official public package.

Windows x64 is the most extensively tested release target. Linux x64 ships as an AppImage from 0.6.0 and uses the standard Electron runtime; see [Linux AppImage](#linux-appimage). macOS build targets do not imply release support.

:::caution[Unsigned direct binaries]
The Windows installer, Portable, and standalone updater are intentionally not Authenticode-signed. Windows displays **Unknown publisher**, and SmartScreen may warn. Microsoft Defender may hold the first launch of a new build for up to a minute while it scans it. Download only from Vast's official site or its public GitHub release and compare published checksums before running. This is separate from Microsoft Store signing and certification.
:::

## Install and choose defaults

Run the installer and choose the installation directory. Application files and your profile are separate; changing the installation directory does not move the profile.

Use **Settings → Search → Set browser as default** to open Windows default-app selection. The installer also makes Vast available in **Open with** for PDFs. It does not silently replace your chosen PDF default.

The installer does not include the Video & Audio runtime. Open [Video & Audio](/labs/video-and-audio/) and choose **Download & Install** if you use it.

## Background updates for installed direct copies

Eligible packaged direct installations check for updates shortly after startup. When an update is available, Vast downloads it in the background and verifies it before preparing installation for the next launch.

Installed 0.4.3 and later use `stable-v2.yml` for automatic updates to 1.1.0.

**Important for 0.4.2 users:** its automatic updater can fail at the next-start installer handoff. The public legacy feed `latest.yml` is therefore pinned to 0.4.2. Close Vast and run the 1.1.0 installer or standalone updater once; do not wait for 0.4.2 to install 1.1.0 automatically. A direct-install upgrade preserves the profile.

Close Vast normally and reopen it to apply a prepared update. An external helper waits for the old browser process before installing. The installer runs only once every Vast process has closed; if one is still running, it waits and changes nothing, and the update is retried on a later start. Windows may require an elevation prompt for protected installation locations. If the handoff cannot start, Vast keeps the current version available; failed attempts are bounded rather than retried indefinitely.

The installation and profile are matched when preparing an update, including custom installation and data paths. Portable, renamed executables, unpacked copies, development builds, and Store installations do not use this normal installed-browser automatic path. Read the update status in Settings when automatic updates are unavailable.

**If you installed 0.5.4:** after its automatic update, Vast could keep running without showing a window, and opening it again did nothing. Restart Windows, or end **Vast** in Task Manager, then open Vast. It shows normally and updates to the current release.

## Standalone updater

The [Vast 1.1.0 standalone updater](https://github.com/vstxx/vast-public/releases/download/v1.1.0/VastUpdater-1.1.0.exe) downloads the public update manifest and verifies the update ZIP before replacing an existing direct installation's runtime. It also removes the Video & Audio runtime that versions before 0.6.0 bundled. It is not a fresh-install package.

Close Vast and use the updater for an existing direct installation. If installation detection fails, review the log and the updater's explicit installation-path option instead of pointing it at a profile directory.

**Do not use this executable for Microsoft Store/MSIX or Portable.** A Store package must be updated by Microsoft Store. The standalone executable does not provide a Store migration or a dedicated MSIX-detection guarantee.

A 404 for the version's public manifest means that release URL is unavailable. A private release candidate is not a public update feed. If you saw a `stable-v2.yml` 404 before a release was published, close and restart Vast to retry against the now-public release; if it persists, see [Troubleshooting](/developers/troubleshooting/).

## Portable updates

Close the portable browser, back up important data, and replace its executable with the new official Portable build. Keep its existing portable data directory. Do not run the installed-browser updater against the temporary extracted runtime of a portable executable.

Portable data can still contain OS-encrypted credentials and cookies that will not decrypt under another Windows account or on another computer.

## Linux AppImage

Download [`Vast-1.1.0-x86_64.AppImage`](https://github.com/vstxx/vast-public/releases/download/v1.1.0/Vast-1.1.0-x86_64.AppImage). It runs on any recent 64-bit distribution and needs no FUSE 2 package. Vast picks Wayland or X11 automatically; to force X11, start it with `--ozone-platform=x11`.

### Gear Lever (recommended)

1. Install [Gear Lever](https://flathub.org/apps/it.mijorus.gearlever): `flatpak install flathub it.mijorus.gearlever`
2. Open the downloaded AppImage with Gear Lever, click **Unlock**, then **Move to the app menu**. Gear Lever moves it to `~/AppImages` and adds Vast to your app menu with its icon.
3. Optional: in Vast's page in Gear Lever, open **Update management**, choose **GitHub**, and enter `vstxx/vast-public` as Username/Repo and `Vast-*-x86_64.AppImage` as the release file name.

Vast also updates itself. The two don't conflict: Vast replaces the file in place, and Gear Lever compares the file with the release, so it shows no update once Vast has installed it.

### Manual installation

Make the AppImage executable, move it to `~/.local/bin`, extract its icon and add a menu entry. The `$HOME` in the menu entry is expanded when you run the command, because desktop files need an absolute path.

~~~bash
chmod +x Vast-*-x86_64.AppImage
mkdir -p ~/.local/bin ~/.local/share/applications ~/.local/share/icons/hicolor/512x512/apps
mv Vast-*-x86_64.AppImage ~/.local/bin/vast.AppImage

cd /tmp && ~/.local/bin/vast.AppImage --appimage-extract 'usr/share/icons/hicolor/512x512/apps/vast-browser.png' >/dev/null
mv /tmp/squashfs-root/usr/share/icons/hicolor/512x512/apps/vast-browser.png ~/.local/share/icons/hicolor/512x512/apps/
rm -rf /tmp/squashfs-root

cat > ~/.local/share/applications/Vast.desktop <<EOF
[Desktop Entry]
Type=Application
Name=Vast
GenericName=Web Browser
Exec=$HOME/.local/bin/vast.AppImage %U
Icon=vast-browser
Terminal=false
Categories=Network;WebBrowser;
MimeType=text/html;application/xhtml+xml;x-scheme-handler/http;x-scheme-handler/https;x-scheme-handler/vast;
StartupWMClass=Vast
EOF
update-desktop-database ~/.local/share/applications
~~~

Keep the file name without a version (`vast.AppImage`) so the menu entry stays valid after updates.

### Linux updates

Vast checks `latest-linux.yml` in the background, downloads and verifies an update, and installs it when you close Vast; the next start runs the new version. It replaces the AppImage at the same path, so menu entries keep working, and your profile (`~/.config/Vast`) is never touched.

Self-update needs write access to the AppImage and its folder. If Vast lives somewhere it cannot write (for example `/opt`), or was not started from its AppImage, it does not update itself; update it with your AppImage manager or by replacing the file.

### Sandbox on Ubuntu 24.04 and later

Vast runs web content in Chromium's sandbox, which needs unprivileged user namespaces. Ubuntu 24.04 and later restrict these through AppArmor, so there, like other AppImages, Vast starts without the sandbox. To allow it system-wide:

~~~bash
echo 'kernel.apparmor_restrict_unprivileged_userns=0' | sudo tee /etc/sysctl.d/60-userns.conf && sudo sysctl --system
~~~

### Linux differences

The Linux build uses the standard Electron runtime. Vast's patched runtime, which provides full Chrome Web Store compatibility for extensions such as password managers, is built for Windows only; on Linux, extensions run with standard Electron extension support. Video & Audio, Microsoft Store, Portable and the standalone updater are Windows-only.

## Profile data and channel changes

Installed direct and Store builds use separate default profile roots; a custom data root selected in Settings takes precedence after restart. Portable builds use their separate portable location. Use **Settings → Data → Open data folder** to identify the profile actually in use.

Normal updates preserve profile data. Back up important data before a channel switch, close every Vast instance, and confirm the active profile after opening the other installation. Sharing a default path is not a guarantee that encrypted website sessions survive every migration or downgrade. See [Data, Backup & Migration](/privacy/data-backup-and-migration/).

## Verify a download

The [release assets](https://github.com/vstxx/vast-public/releases/tag/v1.1.0) include SHA-256/SHA-512 lists, source provenance and update metadata. FFmpeg corresponding source is published with the [Video & Audio module release](https://github.com/vstxx/vast-public/releases/tag/avidae-module-v1.0.0).

For example, compute a local installer hash in PowerShell:

~~~powershell
Get-FileHash .\Vast-Setup-1.1.0.exe -Algorithm SHA256
~~~

Compare it with the matching installer entry in [SHA256SUMS.txt](https://github.com/vstxx/vast-public/releases/download/v1.1.0/SHA256SUMS.txt). On Linux, run `sha256sum -c --ignore-missing SHA256SUMS-linux.txt` next to the AppImage and [SHA256SUMS-linux.txt](https://github.com/vstxx/vast-public/releases/download/v0.6.0/SHA256SUMS-linux.txt). Do not run a file with a mismatching hash. The [full update ZIP](https://github.com/vstxx/vast-public/releases/download/v0.6.0/Vast-0.6.0-update.zip) is an updater payload, not an MSIX package.
