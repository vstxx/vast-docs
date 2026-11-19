---
title: "Video & Audio"
description: "Use Vast’s optional local media workspace for supported editing, conversion, recording, and download tasks."
---

Video & Audio is a Vast Labs media utility for local media workflows on Windows.

It provides tools for editing, converting, recording, downloading, and processing video or audio through a local runtime that you install once.

## Install the runtime

Since Vast 0.6.0 the installer no longer bundles the Video & Audio runtime (the local media service, its Chromium and FFmpeg). Enable Video & Audio in **Settings → Labs**; enabling it downloads nothing.

When you open Video & Audio and the runtime is missing, the page shows the signed download size and **Download & Install**. The download is about 220 MiB. Vast then downloads, verifies and installs the module, showing progress and a **Cancel** button. If a step fails, the page shows the reason and **Retry**. An interrupted download resumes where it stopped. Installation continues if you leave the page.

The module is signed by Vast. Before installing, Vast checks the signature against keys built into Vast, the archive size and SHA-256 hash, and every extracted file against the signed inventory. An older signed module can never replace a newer one. Before each start, the main executables are hashed again; if a file was changed, the page asks you to repair the module.

The module is installed per user outside the Vast installation and outside your profile:

| Distribution | Module folder |
| --- | --- |
| Installed (Direct) | `%LOCALAPPDATA%\Vast\Modules\video-audio` |
| Portable | `Vast Modules\video-audio` beside the portable `Vast Data` folder |

Updates of Vast keep a compatible module. When a new module version is required, the page offers **Download update**; the previous version stays active until the update is verified.

Video & Audio is not available in the Microsoft Store edition or on Linux.

## Starting the tool

When the runtime is installed, the page shows the installed runtime version, **Start backend** and **Stop**. The backend never starts by itself. You can refresh status and read recent backend output.

## Storage

Jobs, settings and media-tool metadata are stored in your Vast profile and are unchanged by the move to a separate module. The module itself is not part of profile backups; reinstall it with **Download & Install** on a new computer.

## Isolation

The Video & Audio interface runs separately from normal web pages and does not receive general browser privileged access simply because it is displayed inside Vast.

## Logs

The page can show recent local backend log output to help diagnose startup or processing failures.

## Licenses

The module includes FFmpeg. Its corresponding source is published with the [module release](https://github.com/vstxx/vast-public/releases/tag/avidae-module-v1.0.0).
