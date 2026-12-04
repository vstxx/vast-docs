---
title: "Settings Reference"
description: "A high-level map of the current Vast Settings surface and feature-gated sections."
---

This is the complete high-level map of the current Settings surface. Labs-gated sections appear only when the required feature is enabled.

## Appearance

| Setting                            | Purpose                                                   |
| ---------------------------------- | --------------------------------------------------------- |
| Visual profiles                    | Save, apply, import, and export the whole Appearance page |
| Layout                             | Horizontal, Vertical, or experimental Purist              |
| Theme                              | Dark, Dim, Light, System                                  |
| Force dark mode on websites        | Best-effort dark styling for web content                  |
| Accent color                       | Primary interface highlight                               |
| Secondary accent                   | Supporting highlight                                      |
| Background tint                    | Main background tone                                      |
| Surface tint                       | Panel/surface tone                                        |
| Motion                             | Off, Standard, or Enhanced interface motion               |
| Opening animation                  | Startup animation                                         |
| Opening sound                      | Startup audio volume                                      |
| Bookmarks bar                      | Bar visibility                                            |
| Show bookmarks bar only on New Tab | Restrict bar to New Tab                                   |
| Clean toolbar icons                | Plain, slightly larger toolbar icons                      |
| Sidebar density                    | Comfortable or compact spacing in the vertical sidebar    |
| Side panel mode                    | Automatic, Beside the page, or Pinned over page           |
| Side panel width                   | Side panel width                                          |
| Side panel labels                  | Show/hide section labels                                  |
| Corner radius                      | Interface roundness                                       |
| Background blur                    | Blur behind Settings, the command palette, and dialogs    |
| Transparency                       | See-through strength of floating surfaces                 |
| Frost                              | Frosting of see-through surfaces                          |
| Glow                               | Highlight bloom                                           |
| Borders                            | Surface outline strength                                  |
| Shadow depth                       | Elevation strength                                        |
| Gradients                          | Gradient intensity                                        |
| Panel opacity                      | Dark theme internal-page panel tint                       |
| Saturation                         | Interface color intensity                                 |

See [Appearance Reference](/customization/appearance-reference/) for ranges and Visual Profiles.

## Advanced

| Setting                                | Purpose                                             |
| -------------------------------------- | --------------------------------------------------- |
| Compact sidebar                        | Same as Sidebar density: Compact                    |
| Memory target (best effort)            | Resource-management target                          |
| Hibernate after minutes                | When inactive tabs enter sleep                      |
| Discard after minutes                  | When inactive tabs can unload more aggressively     |
| Keep pinned tabs awake                 | Exempt pinned tabs from normal inactivity unloading |
| Confirm before closing many tabs       | Bulk-close guardrail                                |
| Confirm before deleting workspace      | Workspace-deletion guardrail                        |
| Show advanced More actions             | Reveal deeper browser actions                       |
| Show internal pages in command palette | Include `vast://` destinations in search            |
| Experimental features                  | Enable experimental UI such as Purist               |
| Developer Mode                         | Enable development/troubleshooting controls         |


The side panel (notes, bookmarks, and history) has its visibility button beside the address bar. Its pin control switches between beside-the-page and pinned-over-page behavior; only a pinned side panel can be dragged. The position is saved locally.

## Labs

Individual switches exist for Video & Audio, Network Devices, Automation, Diagnostics, Spoofing, and [Agentic Use](/labs/vast-labs/#agentic-use). Setup can select individual Labs. Agentic Use starts off.

## Network

| Setting                       | Purpose                                            |
| ----------------------------- | -------------------------------------------------- |
| Enable Network Devices        | Enable local discovery capability                  |
| Allow local scans             | Remember scan confirmation preference              |
| Passive mDNS / SSDP discovery | Use passive local discovery                        |
| Active local probing          | Allow optional local host/service probes           |
| Remember devices              | Persist discovered-device metadata                 |
| Show raw metadata             | Expose deeper discovery details                    |
| Probe timeout                 | Per-probe waiting limit                            |
| Probe concurrency             | Parallel probing level                             |
| Include VPN adapters          | Include eligible VPN interfaces in discovery scope |
| Open Network Devices          | Navigate to the device inventory                   |
| Clear network cache           | Forget cached discovery state                      |

## Developer

Developer Mode, tab DevTools, active-webview reload, application-chrome reload, debug-report copying, Diagnostics access, diagnostic copying, and runtime version information for Vast, Electron, Chromium, and Node.

## Privacy

Built-in common-tracker blocking, tracking-parameter cleaning, optional affiliate-parameter removal, third-party cookie blocking, cookie/login exceptions, fingerprinting protection and exceptions, WebRTC policy and exceptions, leak-test shortcut, **Workspace history**, temporary-workspace default, Recently Closed disable, page-text capture disable, favicon disable, [Delete browsing data and Clear when Vast closes](/privacy/privacy-controls-reference/#delete-browsing-data), and site-data clearing.

The native ad-block engine and its filter-list controls were removed in 0.3.0. Configure filter lists, custom ad-block rules, and ad-block allowlists in the optional [Adblocker for Vast](/extensions/adblocker-for-vast/) extension. The privacy page groups normal controls in two columns and longer exception inputs below; narrower windows use the available width.

## Spoofing

Enable switch, browser profile, languages, timezone, Do Not Track, custom user agent, CPU cores, device memory, touch points, WebGL vendor, WebGL renderer, location mode, latitude, longitude, accuracy, reset, and the convenience Warsaw profile.

## Security

HTTPS-only mode, external-link confirmation, dangerous-download warnings, reset security settings, permission defaults, per-site permissions, and [Saved site sign-ins](/labs/password-manager/#site-sign-ins).

## Downloads

Set the **Download folder** or enable **Ask where to save each file**. See [History & Downloads](/using-vast/history-and-downloads/#downloads).

## Site Data

Diagnostics/Site Data entry point, cached-site-data clearing, global permission defaults, per-site overrides, and revoke controls.

## Search

Default search engine, startup behavior, New Tab mode, compact dashboard cards, individual New Tab sections, restore previous session, hibernate inactive tabs, and default-browser integration.

## Automation

Automation page entry point, macro status/count, first-run convenience actions, and the local visible-action model.

## Workspaces

Create, rename, customize, delete, session identity, network route, proxy URL, and proxy bypass rules.

## Shortcuts

Edit the keyboard map or reset all shortcuts.

## Data

Active Vast data directory, open folder, change directory, Run setup again, clear history, Session Timeline, full `.vastbackup` export/import, local JSON restore point, and backup/migration status reporting.
