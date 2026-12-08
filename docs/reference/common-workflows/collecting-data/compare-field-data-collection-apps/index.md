---
sidebar_position: 1
slug: /reference/common-workflows/compare-field-data-collection-apps
tags: [itu-1, itu-2, itu-3, opu, tsp]
---

# Compare field data collection smartphone apps

This page is for anyone who needs to choose an app to collect data in the field with a smartphone.

Here, we (CMI) compare five apps that are often discussed with our partners: CoMapeo, KoboToolbox, ODK, EpiCollect5, and Survey123 (Esri).

:::info

Guardian Connector can import data from all five. Once the data is imported, you can explore it on maps and dashboards and download it for long-term keeping.

:::

## How to read this comparison

Choosing a field app is also a data-governance choice: where the data lives, who can see it, and whether it stays usable afterwards. Two widely used lenses frame this page:

* **FAIR** — Findable, Accessible, Interoperable, Reusable. Asks whether data stays usable for maps, reports, and archives after collection, even when it is not public. See the [GO FAIR principles](https://www.go-fair.org/fair-principles/).
* **CARE** — Collective Benefit, Authority to Control, Responsibility, Ethics. A people-centered complement to FAIR that asks whether the community stays in control of data about them. See [What are the CARE Principles?](/guides/data-sovereignty/guide-data-sovereignty-and-protocols/#what-are-the-care-principles-for-indigenous-data-governance) in our guide on [Data Sharing Protocols Grounded in Indigenous Data Sovereignty](/guides/data-sovereignty/guide-data-sovereignty-and-protocols/).

The 🟢🟡🔴 ratings in the table below apply these lenses to each app; the note at the end explains what sits behind each rating.

## At a glance

| Question | CoMapeo | KoboToolbox | ODK | EpiCollect5 | Survey123 |
|---|---|---|---|---|---|
| Does the app work without internet? | Yes – fully, even sharing data across devices | Yes – collect offline, send to server later | Yes – collect offline, send to server later | Yes – collect offline, send to server later | Yes – collect offline, send to server later |
| [When can the team explore everyone's data together?](#exploring-together) | Immediately, on devices, no internet | After submission to server | After submission to server | After submission to server | After submission to server |
| Can collect via web link (for example shared on WhatsApp)? | No – app install required | Yes | Yes | Yes | Yes |
| Server needed? | No – works without one (archive server optional) | Yes | Yes | Yes | Yes |
| Free hosted option? | Not needed | Yes – Community plan | No | Yes – free service | No – trial only |
| Self-hostable? | Yes – archive server | [Yes*](#self-hosting-note) | Yes | [Yes*](#self-hosting-note) | No |
| Where does the data live? | On community phones, shared by choice; optionally, on remote archive server | On Kobo server | On your own server if self-hosted, otherwise on a hosted server | On EpiCollect server | On Esri server (or self-hosted Esri Enterprise server) |
| FAIR: can the data be reused later? | 🟢 | 🟢 | 🟢 | 🟢 | 🟢 |
| CARE: does the community stay in control? | 🟢 | 🟡 – lives on Kobo server | 🟡 – full control only if self-hosted | 🟡 – lives on EpiCollect server | 🔴 – lives on a commercial Esri server (unless Enterprise, or a governed setup like Cadasta's) |

### Self-hosting KoboToolbox and EpiCollect5 {#self-hosting-note}

:::important

Both are open source and technically self-hostable, but it is difficult and rarely done in practice — almost everyone uses their free hosted services. In what follows, both are evaluated as hosted options. ODK, by contrast, is designed to be practical to self-host.

:::

### When can the team explore everyone's data together? {#exploring-together}

:::info

Every app below lets the collector review their own entries on the device before sending — drafts, queued forms, and (where enabled) sent records. The difference is the *shared* dataset.

**Immediately, on devices, no internet (CoMapeo only):** the collector can open, show, and use the photo, point, or track right away — including sharing device-to-device with the team. See [how Awana Digital describes CoMapeo](https://comapeo.app/post/introducing-comapeo-abare).

**After submission to server (all others):** forms are filled and checked offline (for example, ODK Collect can show your own filled forms on a [map](https://docs.getodk.org/collect-form-map/), EpiCollect5 lists entries for on-device viewing and editing, Survey123 keeps Drafts, Outbox, and Sent folders), but the data must be submitted once online before the team can explore it together.

:::

## About each app

### CoMapeo

Made for communities mapping their own territory: simple icons in your own language, one tap for a photo, audio, or GPS point, plus walking tracks and offline maps. Everything stays on the device until the community decides to share it, including device-to-device sharing with no internet.

Available on Android, iPhone, and desktop. An optional remote archive server can hold a central backup, which is how Guardian Connector connects to it. See [CoMapeo](/reference/core-integrations/comapeo/).

### KoboToolbox

A hosted survey platform widely used in humanitarian and community work. It grew out of the ODK ecosystem and shares the same XLSForm form standard. Its strengths are an easy visual form builder, free hosted plans within limits, and built-in tables and charts for a first look at results.

Collectors use the Android app or open a link in the browser — handy on WhatsApp where installing and training on an app is impractical. Self-hosting is technically possible but difficult and rarely done; most teams use the Kobo server. See [KoboToolbox](/reference/core-integrations/kobotoolbox/).

### ODK

ODK is an open-source platform for field data collection: a mobile app (ODK Collect) plus a server (ODK Central) that stores forms and submissions. Forms use the XLSForm standard, which supports complex logic, repeat groups, background location, and longitudinal follow-up through Entities (revisiting the same incident, household, or place over time).

Available on Android plus web forms, and forms can be shared as a web link, for example on WhatsApp. Self-hostable; paid hosting, including ODK Cloud, exists for teams that prefer not to run a server.

### EpiCollect5

EpiCollect5 is primarily a free hosted service for simple field surveys with a light mapping component, run by a small research team at the University of Oxford — and the platform is open source and self-hostable ([server code](https://github.com/epicollect5/epicollect5-server)), though almost everyone uses the hosted service. Forms are designed in the browser with basic branching; GPS, photos, audio, and video are collected offline.

Available as native apps for Android and iPhone, plus web forms that can be shared as a link, for example on WhatsApp.

Trade-offs: the builder is not XLSForm, so complex skip logic, cross-question constraints, calculated fields, repeat groups that grow with household size, and cascading selects are hard or impossible; forms cannot be ported to other platforms without rebuilding; and there is no enumerator audit trail for timing and GPS ([limits compared here](https://www.surveyloopr.com/docs/guides/epicollect5-alternative)). Data lives on the EpiCollect server, and entries export as CSV or JSON.

### Survey123 (Esri)

Survey123 is Esri's form-based field data collection tool, part of the ArcGIS system. Forms are designed on the web or from a spreadsheet, then filled in the field app or browser — offline if needed — and submissions flow straight into ArcGIS maps and dashboards.

Creating and publishing a survey always needs an Esri account; once shared, anyone can submit responses through a web link or the app — including anonymously, if the survey is set to public ([sharing options](https://doc.esri.com/en/arcgis-survey123/latest/analyze/sharesurvey.html)). Viewing results and managing data need an account, and data lives on the Esri server unless you run Esri Enterprise yourself. Guardian Connector can still pull that data in for backup.

## A note on FAIR, CARE, and control

**FAIR is about keeping data usable over time:** standard formats and clear descriptions, so maps and reports still work years later.

**CARE is about who decides:** the community should benefit from data about them and control who sees it. That is why hosting matters. Data on community devices (CoMapeo) or a community-run server (self-hosted ODK) stays under community control; data on someone else's server (hosted KoboToolbox, EpiCollect5, Survey123) depends on that provider's terms, location, and exit options. The two hosted 🟡s differ: KoboToolbox offers US or EU hosting; EpiCollect5 runs everything on a single UK host, as-is. For Esri, an Enterprise deployment or a governed setup like [Cadasta's](https://cadasta.org/data-sovereignty-governance/) changes the picture.

## Other tools

Not included in the comparison above. All four are integrated with Guardian Connector as file imports rather than automated server syncs — you export a file from the app or desktop tool, and Guardian Connector ingests it:

* [Locus Map](https://www.locusmap.app/) – GPS tracks and offline maps on Android. Often discussed for recording tracks, but there are no automated workflows for its information: tracks are exported as files and imported manually, so it sits outside this table.
* [QField](https://qfield.org/) – map packages prepared elsewhere and carried offline; imported as GeoPackage files.
* [SMART](https://smartconservationtools.org/) – patrol data managed in SMART Desktop, imported from an exported patrol XML file.
* [CyberTracker](https://www.cybertracker.org/) – wildlife and patrol observations, imported from a mobile-app Backup ZIP.

## Further reading

* [Earth Defenders Toolkit Toolfinder](https://www.earthdefenderstoolkit.com/toolfinder/) — filters field-tested tools by goal, devices, and data rules; a good way to evaluate the options above for your own situation. Note its tool entries were last updated in 2022, so newer features may be missing.
* [CoMapeo comparison by Digital Democracy](https://lab.digital-democracy.org/comapeo-comparison/) — a detailed, category-by-category comparison of field tools from the Awana and Digital Democracy team.
* Comparison current as of December 2026 — apps change often, so check the official docs before deciding.
