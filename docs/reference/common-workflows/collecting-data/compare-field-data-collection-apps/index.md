---
sidebar_position: 1
slug: /reference/common-workflows/compare-field-data-collection-apps
tags: [itu-1, itu-2, itu-3, opu, tsp]
---

# Compare field data collection apps

This page compares five commonly used tools for field data collection: **CoMapeo**, **KoboToolbox**, **ODK**, **Epicollect5**, and **ArcGIS Survey123**. It covers offline collection, how teams share and review data, hosting, access, and export options.

It is not meant to be a comprehensive survey of all available data collection applications, nor a breakdown of all of the criteria that may be used to evaluate them. The intent is simply to give a snapshot of some of the most commonly asked questions and considerations that come to bear when evaluating these applications for your use case. 

See [other field data collection tools](#other-field-data-collection-tools) for more options used by Indigenous community organizations and [additional resources](#additional-resources) for other comparisons.

:::warning Content may become stale over time
This page was last updated in December 2026. App features and hosting options change. Check the official documentation before choosing a tool.
:::

In the tables below: ✅ supported · ⚠️ possible, with caveats · ❌ not available
## 📱 Field collection and workflows {#field-collection-and-workflows}

| Feature | CoMapeo | KoboToolbox | ODK | Epicollect5 | ArcGIS Survey123 |
|---|---|---|---|---|---|
| **User persona difficulty level (see [user personas](/overview/user-personas/index.md))** | ITU-1 | ITU-2 | ITU-2 | ITU-2 | ITU-2 |
| **Offline collection** | ✅ Yes, in the app | ✅ KoboCollect or a prepared web form | ✅ ODK Collect or a prepared Enketo form | ✅ Yes, in the mobile app | ✅ Download the survey in the mobile or field app first |
| **When the team can see new records (see [note](#when-the-team-can-see-new-records))** | 🤝 After devices exchange data, even offline | ☁️ After server submission | ☁️ After server submission | ☁️ After server submission | ☁️ After server submission |
| **Submit through a web link** | ❌ App required | ✅ Yes | ✅ Yes | ✅ Yes, with sign-in | ✅ Yes |
| **Media** | [Photos, audio](https://docs.comapeo.app/docs/editing-observations-and-tracks/) | [Photos, audio, video, files](https://support.kobotoolbox.org/collecting_signatures.html) | [Photos, audio, video, signatures](https://docs.getodk.org/collect-intro/) | [Photos, audio, video](https://docs.epicollect.net/formbuilder/input-types) | [Photos, audio, files](https://doc.esri.com/en/arcgis-survey123/latest/create/main/xlsformmedia.html) |
| **Form setup and customization** | [Custom categories and questions](https://awana.digital/comapeo). Limited skip logic and validation. | [Visual builder or XLSForm](https://support.kobotoolbox.org/form_design.html). Skip logic, validation, repeats. | [XLSForm](https://docs.getodk.org/web-forms-intro/). Logic, calculations, validation, repeats. | [Drag-and-drop builder](https://docs.epicollect.net/formbuilder/add-inputs). Conditional jumps, validation, repeatable subforms. | [Web designer or Survey123 Connect](https://doc.esri.com/en/arcgis-survey123/latest/get-started/installsurvey123.html). XLSForm for advanced logic and repeats. |
| **Repeat monitoring** | [Separate observations](https://docs.comapeo.app/docs/editing-observations-and-tracks/). Link visits outside the app. | [Dynamic data attachments](https://support.kobotoolbox.org/dynamic_data_attachment_formbuilder.html) link follow-up forms | [ODK Entities](https://docs.getodk.org/central-entities/) link visits to a persistent record | [Child entries or branches](https://docs.epicollect.net/mobile-application/download-entries) record visits | [Inbox and related records](https://doc.esri.com/en/arcgis-survey123/latest/create/connect/prepareforediting.html) support revisits and separate visit records |

### Notes

#### When the team can see new records

All five apps let collectors review entries on their own devices, whether those are drafts, queued forms, or sent records. The table shows when the team can explore everyone’s entries together.

- With CoMapeo, teammates can exchange observations and tracks directly between nearby devices without internet. After the exchange, each person can view the shared records on their device. See [how CoMapeo exchange works](https://docs.comapeo.app/docs/understanding-how-exchange-works/).

- With KoboToolbox, ODK, Epicollect5, and Survey123, collectors can review entries on their own devices. For the standard survey workflow shown here, the rest of the team can view submissions after they reach the server and the team has access.

## 🔐 Hosting, security, and data governance {#hosting-security-and-data-governance}

| Feature | CoMapeo | KoboToolbox | ODK | Epicollect5 | ArcGIS Survey123 |
|---|---|---|---|---|---|
| **Server required** | No, remote archive optional | Yes | Yes | Yes | Yes |
| **Free hosted option** | ⚠️ Through Awana Digital or via Guardian Connector | ⚠️ [Community Plan](https://support.kobotoolbox.org/creating_account.html) for eligible nonprofits, with limits | ❌ ODK Cloud is paid | ✅ Yes | ❌ No (free trial only) |
| **Self-hosting** | ✅ Optional remote archive | ⚠️ Server code available (see [note](#about-self-hosting)) | ✅ ODK Central | ⚠️ Server code available (see [note](#about-self-hosting)) | ✅ ArcGIS Enterprise |
| **Data storage** | Participating devices, plus optional archive | KoboToolbox server or own deployment | ODK Cloud or own Central deployment | Epicollect5 service or own deployment | ArcGIS Online or ArcGIS Enterprise |
| **Sensitive records** | Invite-only exchange and [mobile app passcode](https://docs.comapeo.app/docs/selecting-device-roles-and-teams/) | Project permissions and optional [KoboCollect encryption](https://support.kobotoolbox.org/encrypting_forms.html) | Project roles and optional [submission encryption](https://docs.getodk.org/central-encryption/) | [Private projects](https://docs.epicollect.net/web-application/set-project-details) with member-only access | Separate [submission and results permissions](https://doc.esri.com/en/arcgis-survey123/latest/analyze/sharesurveyresults.html) |
| **FAIR: Export formats (see [note](#about-fair-and-care))** | [GeoJSON, ZIP with media](https://docs.comapeo.app/docs/understanding-comapeo-s-core-concepts-and-functions/) | [XLSX, CSV, GeoJSON, KML](https://support.kobotoolbox.org/data_analysis.html) | [CSV ZIP](https://docs.getodk.org/central-submissions/) with repeat tables and attachment options | [CSV, JSON](https://docs.epicollect.net/web-application/downloading-data). Media separately. | [CSV, Excel, KML, shapefile, file geodatabase](https://doc.esri.com/en/arcgis-survey123/latest/get-started/faqanalyzeresults.html) |
| **CARE: Who grants access? (see [note](#about-fair-and-care))** | Project coordinators | Project owners or authorized collaborators | Project managers or server admins | Project managers for private projects | Survey owners or authorized admins |
| **CARE: Can communities control where data is stored? (see [note](#about-fair-and-care))** | ✅ Yes, on community devices or a community-run archive | ⚠️ Server code available for a community-run deployment (see [note](#about-self-hosting)) | ✅ Yes, with community-run ODK Central | ⚠️ Server code available for a community-run deployment (see [note](#about-self-hosting)) | ✅ Yes, with community-managed ArcGIS Enterprise |

### Notes

#### About self-hosting

Self-hosting means your organization or its technical partner runs and maintains the server. CoMapeo can exchange data without a server and offers an optional remote archive. ArcGIS Survey123 can run with a self-managed ArcGIS Enterprise deployment.

Some of the servers mentioned above can be self-hosted, but it is difficult, so they are typically used through their hosted service. These are marked ⚠️ "Server code available" instead of ✅ "Yes."

#### About encryption

Encryption has trade-offs
Encrypting submissions can affect downstream workflows. KoboCollect encryption requires the private key to decrypt submissions. ODK submission encryption limits access through some exports and integrations. See [KoboToolbox encryption](https://support.kobotoolbox.org/encrypting_forms.html) · [ODK encryption](https://docs.getodk.org/central-encryption/)

#### About FAIR and CARE

Choosing a field app is also a data governance choice: where the data lives, who can see it, and whether it stays usable afterwards. The widely adopted FAIR and CARE principles help frame these questions.

- **FAIR** stands for Findable, Accessible, Interoperable, and Reusable. In this comparison, export formats show how you can take records into other tools. For long-term reuse, also check whether you can keep field definitions, metadata, and attachments with the records. FAIR allows for authentication and permissions where needed. See the [GO FAIR principles](https://www.go-fair.org/fair-principles/).

- **CARE** stands for Collective Benefit, Authority to Control, Responsibility, and Ethics. CARE asks who decides how Indigenous data is collected, accessed, and used, who benefits from its use, and what responsibilities go with it. Where data is hosted, who administers access, and what terms apply all affect how a community can exercise that authority. Check those settings and agreements against the community’s own protocols for sharing and reuse. See the [CARE Principles](https://www.gida-global.org/careprinciples) and our guide to [Data Sharing Protocols Grounded in Indigenous Data Sovereignty](/guides/data-sovereignty/guide-data-sovereignty-and-protocols/). Below, we primarily consider the "Authority to Control" principle.

## 🔎 About each app {#about-each-app}

:::note For Guardian Connector users

Guardian Connector can sync data from all five tools. Once imported, you can explore the data on maps and dashboards or download it for long-term storage.

:::

### CoMapeo

CoMapeo is designed for communities mapping and monitoring their territories. On a phone, collectors can record GPS observations with photos or audio, walk tracks, and work with offline maps. Project coordinators can set up categories with icons and labels that fit the team’s work.

CoMapeo runs on Android, iPhone, and desktop. Team members can exchange records directly between devices without internet. An optional remote archive keeps a shared copy and provides a way to connect the project to Guardian Connector. See the [CoMapeo documentation](https://docs.comapeo.app/) and [Guardian Connector integration](/reference/core-integrations/comapeo/).

### KoboToolbox

KoboToolbox is a survey platform used in humanitarian and community work. You can build a questionnaire in the browser or upload an XLSForm spreadsheet. After submissions come in, you can review them in built-in tables and charts or download the data for analysis.

Collectors can use KoboCollect on Android or open a web form from a shared link. Both support offline collection with preparation. Eligible nonprofit users can use the hosted Community Plan within its limits, and organizations can also self-host. See the [KoboToolbox documentation](https://support.kobotoolbox.org/data-offline.html) and [Guardian Connector integration](/reference/core-integrations/kobotoolbox/).

### ODK

ODK is an open-source survey platform. Forms use XLSForm, which supports conditional questions, calculations, and repeat groups. ODK Entities lets teams revisit the same household, site, or other record across multiple surveys, which is useful when a project needs to track change over time.

Collectors can download forms in ODK Collect on Android for offline work or use a web form. Offline browser collection requires a form configured for Enketo’s offline mode. Submissions go to ODK Central, which you can self-host or use through paid ODK Cloud hosting. See the [ODK documentation](https://docs.getodk.org/getting-started/).

### Epicollect5

Epicollect5 is a free mobile and web survey tool developed at the University of Oxford. Its browser-based form builder supports conditional jumps, numeric validation, and repeatable subforms called branches. For example, you can record several species observations within one site visit. Branches cannot contain other branches.

Collectors can use the Android or iPhone app offline and upload entries later. They can also submit through a web link after signing in. Epicollect5 provides a free hosted service, and its server code is open source. See the [Epicollect5 user guide](https://docs.epicollect.net/) and [server repository](https://github.com/epicollect5/epicollect5-server).

### ArcGIS Survey123

ArcGIS Survey123 is Esri’s survey tool for ArcGIS. You can design forms in a browser or from an XLSForm spreadsheet. Submissions can feed ArcGIS maps and dashboards. Creating and publishing a survey requires an ArcGIS account with the appropriate permissions.

Collectors can download forms in Survey123 Mobile or the field app, fill them in offline, and submit when they reconnect. Browser forms require a connection to the survey service. Public surveys can accept responses without sign-in. Data is stored in ArcGIS Online or an ArcGIS Enterprise deployment. See the [ArcGIS Survey123 documentation](https://doc.esri.com/en/arcgis-survey123/latest/capture/main/capture-data-overview.html).

## 🧰 Other field data collection tools {#other-field-data-collection-tools}

Not included in the comparison above, but have been used by Indigenous community organizations:

* [Locus Map](https://www.locusmap.app/) for recording GPS tracks and using offline maps.
* [QField](https://qfield.org/) for collecting field data offline using projects prepared in QGIS.
* [SMART](https://smartconservationtools.org/) for collecting patrol data on smartphones and managing it in SMART Desktop.
* [CyberTracker](https://www.cybertracker.org/) for recording wildlife and tracking observations.

:::note For Guardian Connector users

You can export data from these tools and load supported files in Guardian Connector using the [Dataset Importer](/reference/gc-toolkit/gc-scripts-hub/dataset-importer).

:::

## 📚 Additional resources {#additional-resources}

* [Earth Defenders Toolkit Toolfinder](https://www.earthdefenderstoolkit.com/toolfinder/) filters tools by purpose, devices, and data rules. Note that its tool entries were last updated in 2022, so newer features or apps may be missing.
* [Awana Digital’s CoMapeo comparison webpage](https://lab.digital-democracy.org/comapeo-comparison/) compares CoMapeo with other field data collection tools.
* [SurveyLoopr’s offline survey app comparison](https://www.surveyloopr.com/docs/guides/offline-survey-app) covers ODK, KoboToolbox, Epicollect5, and other tools, with an emphasis on ODK.