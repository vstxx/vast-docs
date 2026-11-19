---
title: "Command Palette"
description: "Search actions, tabs, workspaces, bookmarks, history, notes, settings, and extension commands."
---

The Command Palette is Vast's fastest control surface. Open it with `Ctrl/Cmd+K`.

It searches across actions, tabs, workspaces, bookmarks, history, notes, settings, and supported extension contributions.

## Common commands

Examples include:

* create, close, duplicate, or reopen a tab;
* toggle split view;
* switch workspace;
* open Settings;
* open Notes;
* save a page to Reading List;
* add a bookmark;
* copy the current URL or title;
* print;
* open Extensions;
* open Smart Unload;
* open Session Timeline;
* clear History;
* open Labs tools when available.

## Search behavior

Since 0.6.0 the palette ranks results with a new engine. It ignores accents, matches several words in any order and initials, and prefers title matches over URL matches. Recent and favorite commands can surface faster, but usage alone never admits a result that does not match.

It searches all of your history and bookmarks, shows the same page only once, and orders sections by their best match. Typing an address offers **Open** for it; otherwise the palette offers a search with your engine.

## Scopes

Start the query with a scope to search one source:

| Prefix | Searches |
| --- | --- |
| `@tabs` | Open tabs |
| `@history` | History |
| `@bookmarks` | Bookmarks |
| `@notes` | Notes |
| `>` | Commands |

Press **Shift+Delete** on a highlighted history result to remove it from history.

## Internal pages

Advanced settings can hide or show Vast internal pages in the palette. Labs-gated pages remain unavailable until their corresponding feature is enabled.
