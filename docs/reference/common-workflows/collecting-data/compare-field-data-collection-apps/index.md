---
sidebar_position: 1
slug: /reference/common-workflows/compare-field-data-collection-apps
tags: [itu-1, itu-2, itu-3, opu, tsp]
---

# Compare field data collection smartphone apps

This page is for anyone who needs to choose an app to collect data in the field with a smartphone.

Here, we (CMI) compare five apps that are often discussed with our partners: CoMapeo, KoboToolbox, ODK, EpiCollect5, and Survey123 (Esri).

:::info

Guardian Connector can import data from all five, and many others. Once the data is imported, you can set up map and dashboard views to explore the data in Guardian Connector (see **Monitoring & analysis section)**, and download it for usage elsewhere (see **Getting data out** section)

:::

## At a glance

Here are a set of questions to help you determine which tool is most fit-for-purpose for your needs.

| Question | CoMapeo | KoboToolbox | ODK | EpiCollect5 | Survey123 |
|---|---|---|---|---|---|
| Does the app work without internet? | Yes – fully, even sharing data across devices | Yes – collect offline, send to server later | Yes – collect offline, send to server later | Yes – collect offline, send to server later | Yes – collect offline, send to server later |
| When can the collector explore collected data? | **Immediately on device** | **After submission to server** | **After submission to server** | **After submission to server** | **After submission to server** |
| Can collect via web link (for example shared on WhatsApp)? | No – app install required | Yes | Yes | Yes | Yes |
| Cost | Free, no server required (though optionally available) | Free software, self-host possible (but difficult). Free hosted plan within limits. Costs may vary. | Free software, self-host possible. Paid hosted plans. Costs may vary. | Free | Paid – needs an Esri account. No ongoing free plan. Costs may vary. |
| Effort to keep running | Low | Low | Low, unless self-hosted – then needs technical help | Low | Low |
| Where does the data live? | On community phones, shared by choice; optionally, on remote archive server | On Kobo server (self-host possible but rarely done) | On your own server if self-hosted, otherwise on hosted server by ODK | On EpiCollect server | On Esri server (or self-hosted Esri Enterprise server) |
| FAIR: can the data be reused later? | 🟢 | 🟢 | 🟢 | 🟢 | 🟢 |
| CARE: does the community stay in control? | 🟢 | 🟡 – lives on Kobo servers | 🟡 – full control only if self-hosted | 🟡 – lives on external servers, no self-host | 🔴 – lives on commercial Esri servers, paid accounts needed (unless Esri Enterprise is used) |

**Note on KoboToolbox self-hosting:** while it is technically possible to self-host KoboToolbox, it is difficult and rarely done in practice. In what follows, we evaluate KoboToolbox as the hosted option on Kobo servers. ODK, by contrast, is designed to be practical to self-host.

**What “Immediately on device” vs “After submission to server” means:**

* **Immediately on device (CoMapeo only):** the person who collected the photo, point, or track can open it, show it, and use it on their own phone right away, with no signal and no upload.
* **After submission to server (all others):** forms are filled offline, but the data has to be submitted once internet is available, and until then, the user cannot easily open, show, or use the data on their phone. Presentation formats like maps and dashboards are available through the server.

## About each app

### CoMapeo

Made for communities mapping their own territory. Simple icons in their own language, one tap for a photo, audio, or GPS point, plus walking tracks and offline maps. Everything stays on the device until the community decides to share it, including device-to-device sharing with no internet.

Available on Android, iPhone, and desktop. (There is no version you can run in the browser.) An optional remote archive server can hold a central backup, which is how Guardian Connector connects to it. See [CoMapeo](/reference/core-integrations/comapeo/).

### KoboToolbox

A good default when you need a questionnaire, from a short form to a robust survey that takes a long time to build. You build the form on the web with a visual form builder, collectors use the Android app or just open a link in the browser. That link is handy on WhatsApp when you cannot train everyone on an app. KoboToolbox's biggest strengths are that form builder and a [free hosted tier (up to monthly submission and around 1 GB storage limits)](https://www.kobotoolbox.org/pricing/).

Self-hosting is technically possible but difficult and rarely done. Most teams just use the free KoboToolbox server. See [KoboToolbox](/reference/core-integrations/kobotoolbox/).

### ODK

KoboToolbox is a fork of ODK — ODK is the root. ODK can do anything Kobo can, and more. The salient differences are that ODK supports longitudinal follow-up through Entities (revisiting the same incident, household, or place over time) on top of everything else, and strong mapping support including offline maps.

Available on Android app plus web forms, plus the same WhatsApp link option. Free software that is practical to self-host if you have technical help; paid hosting exists if you do not want to run it yourself. Otherwise the data sits where you host it.

### EpiCollect5

Simple to start, with native apps for both Android and iPhone. Set up a project in a few minutes, collect GPS, photos, and videos offline.

Trade-off: the web builder covers basic branching but is not XLSForm, so the following do not transfer well: complex skip patterns, cross-question constraints, calculated fields, repeat groups that grow with household size, and cascading selects. There is also no XLSForm portability (you rebuild the form if you move platforms) and no enumerator audit trail for timing and GPS. See [this comparison of EpiCollect5 limits](https://www.surveyloopr.com/docs/guides/epicollect5-alternative). Data lives on EpiCollect servers with no self-host option.

### Survey123 (Esri)

A good choice if your organization already works in Esri / ArcGIS. Data collection works offline, and the application is integrated with ArcGIS Online so that the submissions can be explored live in your Esri maps and dashboards.

Its usage requires an Esri account unless you set the survey to public, and the data lives on Esri servers unless you run Esri Enterprise yourself. Like the others above, Guardian Connector can still pull that data in for backup and other visualizations — see [GC Scripts Hub](/reference/gc-toolkit/gc-scripts-hub/).

## Community-owned processes: which supports them most?

By community-owned we mean: the community decides what to collect, in what language, where the data lives, and what gets shared, when. A central copy in Guardian Connector is always opt-in — the community decides if and when to exchange data with it, and collecting itself never needs internet or an outside server.

Strongest to weakest:

1. **CoMapeo – strongest.** No server needed. Data stays on local devices. Peer-to-peer sharing. Categories and offline maps can be fully local. Sharing to a CoMapeo remote archive server is opt-in.
2. **ODK self-hosted – strong if you have technical help.** You choose where the server lives and who has access. Good for long-term community monitoring, including follow-up over time through Entities.
3. **KoboToolbox (hosted) – good starter.** Very low barrier, multilingual, generous free tier for nonprofits. Trade-off: data is stored on KoboToolbox's server and counts toward monthly limits. Plan an exit / backup (Guardian Connector keeps a copy).
4. **EpiCollect5 – easy but external.** Simplest to start and works on iPhone, but data is stored on EpiCollect's server with limited control and simpler form logic.
5. **Survey123 – weakest for community ownership in the default setup.** Requires paid Esri accounts and lives inside the commercial Esri system. A good choice if your organization already depends on ArcGIS. Running Esri Enterprise yourself changes this picture, as does an explicit governance setup with an intermediary — see for example [how Cadasta approaches data sovereignty and governance on Esri](https://cadasta.org/data-sovereignty-governance/).

## FAIR and CARE – quick indicators

We use 🟢 good, 🟡 partly / depends, 🔴 limited.

* **FAIR** stands for Findable, Accessible, Interoperable, Reusable — see the [GO FAIR principles](https://www.go-fair.org/fair-principles/). Plain meaning here: will the data still be usable for maps, reports, and archives after collection? All five get 🟢 because Guardian Connector keeps a central copy that can be mapped, charted, and downloaded — even if collection was offline. FAIR does not mean open: sensitive locations can stay restricted while still being documented.
* **CARE** stands for Collective Benefit, Authority to Control, Responsibility, Ethics — see the [CARE Principles for Indigenous Data Governance](https://www.gida-global.org/care). Plain meaning here: does the community stay in control — who decides and who benefits?

| App | CARE rating | Why if not green |
|---|---|---|
| CoMapeo | 🟢 | – |
| KoboToolbox (hosted) | 🟡 | Lives on Kobo servers. Full control would need self-hosting, which is rarely done. |
| ODK | 🟡 | Full control only if self-hosted. |
| EpiCollect5 | 🟡 | Data lives on external servers with no self-host option. |
| Survey123 | 🔴 | Data lives on commercial Esri servers and requires paid accounts to access and manage (unless Esri Enterprise is used). See [Cadasta on sovereignty with Esri](https://cadasta.org/data-sovereignty-governance/). |

Practical tip for all tools: agree *before* collecting where data will be stored, who can see it, whether photos/voices/GPS of people need consent, and how results return to the community.

## Other tools

Not included in the comparison are, but you may have come across them:

* QField, Locus Map – GPS tracks and map packages
* SMART – patrol data
* CyberTracker – wildlife / patrol observations

If you collect with one of these, you can still bring the data into Guardian Connector for storage and visualization.

## How to choose

Borrowing the style of the [Earth Defenders Toolkit Toolfinder](https://www.earthdefenderstoolkit.com/toolfinder/): start from your goal, your constraints, and your data rules — not from the tool.

1. **What do you want to do?**
   * Map territory and share evidence offline with the team → lean CoMapeo.
   * Run a questionnaire, from quick to robust → lean KoboToolbox or ODK.
   * Follow up on the same cases over time → lean ODK (Entities).
   * Get quick answers through a WhatsApp link → lean Kobo, ODK, EpiCollect, or Survey123.
   * Feed results live into Esri maps you already use → lean Survey123.
2. **What do you have?**
   * Android only, no internet, no tech support → lean CoMapeo.
   * iPhones in the mix → CoMapeo, EpiCollect5, and Survey123 all have iPhone apps; KoboToolbox and ODK collect through the browser on iPhone.
   * Someone who can run a server → ODK self-hosted becomes viable.
3. **What must be true for your data?**
   * Stay on community phones unless the community shares it → CoMapeo.
   * Live on a server you control → self-host ODK (Kobo self-host is rarely done).
   * Fine on someone else's server if there is a backup → hosted Kobo, EpiCollect, or Survey123 with a Guardian Connector copy and an agreed exit plan.
