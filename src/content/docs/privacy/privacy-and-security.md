---
title: "Privacy & Security"
description: "Understand Vast’s local-first data model, browser isolation, workspace identities, and security controls."
---

Vast is local-first and does not collect browsing telemetry.

Core browsing data remains on your device unless you explicitly use a feature that sends data elsewhere, such as visiting a website, using a network service, or exporting data yourself.

## Separate data contexts

Vast Browser, Vast Relay, the Extensions Hub, and independently published extensions do not have the same data practices:

* **Vast Browser** does not send browsing history, URLs, searches, tabs, bookmarks, page content, passwords, or account identity to Vast as product analytics.
* **Vast Relay** in official public builds receives a random installation UUID, the running Vast version, cumulative launch count, and `instance_kind` (`packaged`, `development`, `test`, or `unknown`) through production Relay. It derives first-seen and last-seen timestamps to deliver signed service/update notices and maintain pseudonymous installation counts. It does not receive browsing history, visited URLs, searches, tabs, bookmarks, page content, passwords, cookies, account identity, device fingerprints, session duration, or notice interaction events. Cloudflare may process request IPs ephemerally for transport security and native rate limiting; Vast does not store them in Relay D1. Test cleanup is permitted only for records explicitly tagged `test`.
* **Extensions Hub** processes a publisher's GitHub identity/profile, session and CSRF records, ephemeral hashed request keys used by Cloudflare native rate limiting, D1/R2 listings and artifacts, automated and human review records, audit events, versioned Publisher Terms acceptances, and extension reports. Rate-limit keys are not stored in Hub D1. Artifacts and evidence may be retained for distribution, security response, disputes, and legal compliance.
* **Publisher extensions** are independent software. Their listings must state requested permissions, data practices, and remote services. A publisher privacy-policy URL is required whenever an extension transmits data or uses external processing.

Vast review and package signing reduce risk but do not replace a publisher's privacy obligations. See [Publishing & policies](/extensions/publishing-and-policies/).

## Workspace isolation

Persistent isolated workspaces use distinct persistent browser partitions for website cookies and storage. Private/ephemeral workspaces use nonpersistent partitions and do not load extensions. Shared workspaces use the default shared partition. Bookmarks and history are browser-level state; workspace isolation does not promise anonymity or a separate fingerprint. Networks, websites, the operating system, and files saved by downloads can retain traces. See the [workspace isolation matrix](/using-vast/tabs-and-workspaces/).

## Tracking and ad blocking

Vast 0.3.0 retains built-in common-tracker protection. Its former native ad-block engine, downloadable filter lists, blocking modes, and ad-block allowlist controls have been removed.

Install [Adblocker for Vast](/extensions/adblocker-for-vast/) from Extensions → Explore for filter-list-driven network and cosmetic blocking. Its lists, custom filters, and allowlist are configured in the extension, not in browser Privacy settings. The browser's cookie, link-cleaning, fingerprinting, and WebRTC controls remain separate.

Private and temporary workspaces do not load extensions, including Adblocker for Vast. Built-in privacy controls still apply there.

## Link cleaning

Vast can remove common tracking parameters from links while opening them. Affiliate parameter removal is a separate option because it can change referral attribution.

## Cookies

Vast can block third-party cookies, define cookie/login exceptions, clear selected site data on close, and clear broader cookies/site data on exit.

## Fingerprinting protection

Modes include Standard, Strict, and Maximum. Exceptions can be defined per domain.

Fingerprinting resistance is best-effort. No browser can promise that all websites see an identical fingerprint in every context.

## WebRTC privacy

Policies include:

* Public interface only
* Default compatibility
* Disabled

Exceptions can be created for sites that need full WebRTC behavior.

## History and local traces

Privacy controls can disable:

* browsing history;
* recently closed tabs;
* page text capture;
* favicons.

Vast can also use a temporary workspace by default for newly created workspaces. Use [Workspace history](/using-vast/history-and-downloads/#workspace-history) to set the history mode for one workspace, or [Delete browsing data](/privacy/privacy-controls-reference/#delete-browsing-data) to remove selected data across workspaces.

## HTTPS-only mode

HTTPS-only mode prefers or requires secure connections where supported. Some legacy or local sites may need exceptions or may not work with strict HTTPS behavior.

## External protocol confirmation

Vast can ask before opening links that hand off to other applications.

## Download warnings

Potentially dangerous downloads can trigger additional warnings.

## Password-manager extensions

Password-manager extensions handle website forms, including unlock and autofill. Vast can remember credentials entered in its own site sign-in dialog. See [Password Manager](/labs/password-manager/) for saved site sign-ins and exporting passwords saved by Vast 1.1.0.

## Security boundaries

Web content is isolated from Vast's privileged application APIs. Vast also restricts unsafe navigation and privileged browser behaviors. Implementation details that would meaningfully expose the attack surface are intentionally omitted from public documentation.
