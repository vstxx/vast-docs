---
title: "Feature Availability"
description: "Distinguish stable, experimental, Labs-gated, developer-only, and platform-dependent behavior."
---

Vast deliberately distinguishes stable features from opt-in and experimental surfaces.

:::note[Source verification]
This reference describes Vast Browser `1.2.4`. Feature gates and defaults can change in later releases; extension compatibility also depends on the particular extension.
:::

| Feature                                     | Status       | How it becomes available                    |
| ------------------------------------------- | ------------ | ------------------------------------------- |
| Web browsing and navigation                 | Available    | Always                                      |
| Tabs, groups, pinned tabs, split view       | Available    | Always                                      |
| Workspaces                                  | Available    | Always                                      |
| Multiple workspaces                         | Available    | Always                                      |
| Notes / Advanced Notes                      | Available    | Always                                      |
| Bookmarks, History, Downloads, Reading List | Available    | Always                                      |
| Session Timeline                            | Available    | Always                                      |
| Advanced import/export                      | Available    | Always                                      |
| Extensions                                  | Available    | Open Extensions                             |
| Extension network providers (content blocking) | Available from `0.2.7` | Install a network-provider extension such as Adblocker for Vast |
| Chrome Web Store browsing and **Install in Vast** | Available from `0.5.5` | Open the store in a tab; packaged release on its bundled engine |
| Visual Profiles (`.vastvisual`)             | Available from `0.5.5` | Settings → Appearance → Visual profiles     |
| Linux AppImage                              | Available from `0.6.0` | Download the AppImage; standard Electron runtime |
| Motion levels (Off, Standard, Enhanced)     | Available from `0.6.0` | Settings → Appearance → Motion              |
| Translator for Vast                         | Available from `0.6.0` | Install from the Extensions Hub             |
| Video & Audio                               | Labs         | Review the individual switch, then **Download & Install** the module (Windows) |
| Network Devices                             | Labs         | Review the individual switch for Network Devices      |
| Automation                                  | Labs         | Review the individual switch for Automation           |
| Agentic Use                                 | Labs         | Enable in Settings → Labs and approve a session in Vast |
| Workspace history and cover history         | Available from `1.2.4` | Settings → Privacy → Workspace history |
| Delete browsing data and Clear when Vast closes | Available from `1.2.4` | Settings → Privacy |
| Download folder and per-file save prompt    | Available from `1.2.4` | Settings → Downloads |
| Saved site sign-ins | Available | Settings > Security. Use a password-manager extension for website forms. |
| Screen sharing of tabs, windows and screens | Available from `1.1.0` | Site permission; choose in the sharing picker |
| Mouse lock, keyboard lock, multi-display full screen | Available from `1.1.0` | Site permissions |
| HTTPS-First and Secure DNS | Available from `1.1.0` | Settings → Security |
| Advanced Diagnostics                        | Labs         | Review the individual switch for Advanced Diagnostics |
| Spoofing tools                              | Labs         | Review the individual switch for Spoofing             |
| Purist layout                               | Experimental | Enable Experimental features                |
| Deeper developer actions                    | Developer    | Enable Developer Mode                       |
| Experimental themes                         | Coming soon  | Not active in the current build             |

Native ad-block filter lists and Cat Addon are not available in 1.2.4. Manifest V2 extensions that block web requests stay installed but are not loaded; see [Extensions](/extensions/extensions/). Content blocking beyond the built-in common-tracker policy is provided by an installed extension. Store, Portable and Linux AppImage update behavior differs from installed Windows direct builds; see [Installation & Updates](/get-started/installation-and-updates/).

## What a Labs switch means

Fresh onboarding selects individual Labs through `DEFAULT_DATA`; the generic `DEFAULT_SETTINGS` fallback is fail closed. Global `labs.enabled` is not the effective gate. Each feature uses its own switch.

Turning a feature off hides and blocks it but does not automatically erase its local data.

## Why Vast does this

Experimental controls often have a narrower compatibility envelope, more complex local dependencies, or a higher support burden than normal browsing. Individual controls make feature status visible and let users disable features they do not need.
