---
sidebar_position: 4
slug: /reference/common-workflows/compare-field-data-collection-apps
tags: [itu-1, itu-3, opu, tsp]
---

# Compare field data collection smartphone apps

This page is for non-technical readers who need to choose an app to collect data in the field with a smartphone.

Here, we compare the five apps most often discussed with our partners: CoMapeo, KoboToolbox, ODK, EpiCollect5, and Survey123 (Esri).

> Guardian Connector can receive data from all five. Once the data arrives, you can see it on maps and dashboards and download it for long-term keeping.

For details on CoMapeo and KoboToolbox in Guardian Connector, see [CoMapeo](/reference/core-integrations/comapeo/) and [KoboToolbox](/reference/core-integrations/kobotoolbox/). For information on how automatic imports work in Guardian Connector, see [GC Scripts Hub](/reference/gc-toolkit/gc-scripts-hub/).

## At a glance

| Question | CoMapeo | KoboToolbox | ODK | EpiCollect5 | Survey123 |
|---|---|---|---|---|---|
| Works without internet? | Yes – fully, even sharing data across devices | Yes – collect offline, send to server later | Yes – collect offline, send to server later | Yes – collect offline, send to server later | Yes – collect offline, send to server later |
| When can the collector see and use it? | **Immediately** | **After sync** | **After sync** | **After sync** | **After sync** |
| Can collect via web link (for example shared on WhatsApp)? | No – app install required | Yes | Yes | Yes | Yes |
| Cost | Free, no server required (though optionally available) | Free software, self-hosted server possible (but difficult). Free hosted plan within limits. Costs may vary. | Free software, self-hosted server possible. Paid hosted plans. Costs may vary. | Free (see [terms](https://docs.epicollect.net/about/privacy-policy) | Paid – needs an Esri account. No ongoing free plan. Costs may vary. |
| Effort to keep running | Low | Low, unless self-hosted – then needs technical help | Low, unless self-hosted – then needs technical help | Low | Low |
| Where does the data live? | On community phones, shared by choice; optionally, on remote archive server | On your own server if self-hosted, otherwise on hosted servers | On your own server if self-hosted, otherwise on hosted servers | On EpiCollect servers | On Esri servers (or self-hosted Esri Enterprise surver) |
| FAIR: can the data be reused later? | 🟢 | 🟢 | 🟢 | 🟡 – simple exports only | 🟡 – works best inside Esri |
| CARE: does the community stay in control? | 🟢 | 🟡 – full control only if self-hosted | 🟡 – full control only if self-hosted | 🟡 – lives on external servers, no self-host | 🔴 – lives on commercial Esri servers, paid accounts needed (unless Esri Enterprise is used) |

**What “Immediately” vs “After sync” means:**

* **Immediately (CoMapeo only):** the person who collected the photo, point, or track can open it, show it, and use it on their own phone right away, with no signal and no upload.
* **After sync (all others):** the data first has to be uploaded when internet is available. Only then does it appear on the server, map, or dashboard for others to use.

**Collection-centric vs data-centric in plain language:**

* CoMapeo is **collector-first**. It is designed so the collector always has the data, even with no server.
* The other four are **server-first**. They are designed so data quickly ends up in one central place for dashboards and rapid response, but the collector needs internet before it is useful to others.

## About each app

### CoMapeo

Made for communities mapping their own territory. Simple icons in your own language, one tap for a photo, audio, or GPS point, plus walking tracks and offline maps. Everything stays on the phones until the community decides to share it.

Android and desktop. No iPhone app, no web link — everyone needs the app installed. See [CoMapeo](/reference/core-integrations/comapeo/).

### KoboToolbox

A good default when you need a questionnaire up quickly. You build the form on the web, collectors use the Android app or just open a link in the browser. That link is handy on WhatsApp when you cannot train everyone on an app.

Free software, self-host possible. Most teams use the free hosted plan for nonprofits (within monthly limits), then paid above that. Otherwise the data sits where you host it. See [KoboToolbox](/reference/core-integrations/kobotoolbox/).

### ODK

Shares roots with KoboToolbox. A good fit when you need to return to the same place or case over time and keep that history linked.

Android app plus web forms, plus the same WhatsApp link option. Free software, self-host possible — what costs is hosting and someone to maintain it if you do it yourself. Otherwise the data sits where you host it.

### EpiCollect5

The simplest to start, and the only one here with native apps for both Android and iPhone. Set up a project in a few minutes, collect GPS, photos, and videos offline.

Trade-off: forms stay basic, and there is no self-host option — data lives on EpiCollect servers.

### Survey123 (Esri)

Only pick this if your organization already works in Esri / ArcGIS. Data collection works well enough offline, and the application is integrated with ArcGIS Online so that the submissions can be explored live in your Esri maps and dashboards.

It is paid, needs an Esri account for everyone managing data, and the data lives on Esri servers. Like the others above, Guardian Connector can still pull that data in for backup and other visualizations — see [GC Scripts Hub](/reference/gc-toolkit/gc-scripts-hub/).

## Community-owned processes: which supports them most?

By community-owned we mean: the community decides what to collect, in what language, where the data lives, and what gets shared, when – without needing internet or an outside server.

Strongest to weakest:

1. **CoMapeo – strongest.** No server needed. Data stays on local phones in a community database. Peer-to-peer sharing. Categories and offline maps can be fully local. Sharing to a CoMapeo remote archive server is opt-in.
2. **KoboToolbox and ODK – strong if self-hosted, otherwise depends on hosting.** Both are free software you can host yourself, so you choose where the server lives and who has access. Good for long-term community monitoring. If you use the hosted option, data sits on someone else's servers and counts toward monthly limits. Plan an exit / backup (Guardian Connector keeps a copy).
3. **EpiCollect5 – easy but external.** Simplest to start and works on iPhone, but data sits on external servers with limited control.
4. **Survey123 – weakest for community ownership.** Requires paid Esri accounts and lives inside the commercial Esri system. Choose it only if your organization already depends on ArcGIS.

## FAIR and CARE – quick indicators

We use 🟢 good, 🟡 partly / depends, 🔴 limited. Only yellow and red include an explanation.

### FAIR: can we find, open, combine and reuse the data later?

Plain meaning: will the data still be usable for maps, reports, and archives after collection?

| App | Rating | Why if not green |
|---|---|---|
| CoMapeo | 🟢 | – |
| KoboToolbox | 🟢 | – |
| ODK | 🟢 | – |
| EpiCollect5 | 🟡 | Exports are simple CSV/JSON. Complex survey logic and rich types do not transfer as well. |
| Survey123 | 🟡 | Works well inside Esri, but needs conversion to use fully outside Esri. |

Guardian Connector helps all five stay FAIR by keeping a central copy in the data warehouse where it can be mapped, charted, and downloaded – even if the original collection was offline. FAIR does not mean open: sensitive locations can stay restricted while still being documented.

### CARE: does the community stay in control?

Plain meaning: collective benefit, authority to control, responsibility, and ethics – who decides and who benefits?

| App | Rating | Why if not green |
|---|---|---|
| CoMapeo | 🟢 | – |
| KoboToolbox | 🟡 | Full control only if self-hosted. |
| ODK | 🟡 | Full control only if self-hosted. |
| EpiCollect5 | 🟡 | Data lives on external university servers with no self-host option. |
| Survey123 | 🔴 | Data lives on commercial Esri servers and requires paid accounts to access and manage. |

Practical tip for all tools: agree *before* collecting where data will be stored, who can see it, whether photos/voices/GPS of people need consent, and how results return to the community.

## Other tools you may already use

Not compared in full here, but Guardian Connector can already import data from them:

* QField, Locus Map – GPS tracks and map packages
* SMART – patrol data
* CyberTracker – wildlife / patrol observations

If you collect with one of these, you can still bring the data into Guardian Connector for storage and visualization.

## How to choose – three questions

1. **Do collectors need to use the data with no internet?** If yes, lean CoMapeo.
2. **Do you need a link to share on WhatsApp for quick responses?** If yes, lean Kobo, ODK, EpiCollect, or Survey123.
3. **Where must the data live, and who pays long-term?** If community phones only and free, lean CoMapeo. If central dashboards, lean Kobo or ODK — free hosted plan within limits for Kobo, self-host either one for full control. If iPhone + simplest, lean EpiCollect. If already in Esri, lean Survey123.
