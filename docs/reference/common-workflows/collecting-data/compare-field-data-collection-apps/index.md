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

## How to read the comparison table

### About self-hosting

Self-hosting means your organization or its technical partner runs and maintains the server. CoMapeo can exchange data without a server and offers an optional remote archive. ArcGIS Survey123 can run with a self-managed ArcGIS Enterprise deployment.

Some of the servers mentioned below can be self-hosted, but it is difficult and so they are typically used through their hosted service. For these, they are indicated as "Server code is available" instead of "Yes."

### About being able to explore data together

All five apps let collectors review entries on their own devices, whether those are drafts, queued forms, and sent records. The table shows when the team can explore everyone’s entries together.

- With CoMapeo, teammates can exchange observations and tracks directly between nearby devices without internet. After the exchange, each person can view the shared records on their device. See [how CoMapeo exchange works](https://docs.comapeo.app/docs/understanding-how-exchange-works/).

- With KoboToolbox, ODK, Epicollect5, and Survey123, collectors can review entries on their own devices. For the standard survey workflow shown here, the rest of the team can view submissions after they reach the server and the team has access.

### About FAIR and CARE

Choosing a field app is also a data governance choice: where the data lives, who can see it, and whether it stays usable afterwards. The widely adopted FAIR and CARE principles help frame these questions.

- **FAIR** stands for Findable, Accessible, Interoperable, and Reusable. In this comparison, export formats show how you can take records into other tools. For long-term reuse, also check whether you can keep field definitions, metadata, and attachments with the records. FAIR allows for authentication and permissions where needed. See the [GO FAIR principles](https://www.go-fair.org/fair-principles/).

- **CARE** stands for Collective Benefit, Authority to Control, Responsibility, and Ethics. CARE asks who decides how Indigenous data is collected, accessed, and used, who benefits from its use, and what responsibilities go with it. Where data is hosted, who administers access, and what terms apply all affect how a community can exercise that authority. Check those settings and agreements against the community’s own protocols for sharing and reuse. See the [CARE Principles](https://www.gida-global.org/careprinciples) and our guide to [Data Sharing Protocols Grounded in Indigenous Data Sovereignty](/guides/data-sovereignty/guide-data-sovereignty-and-protocols/). Below, we primarily consider the "Authority to Control" principle.

## Comparison table

| Question | CoMapeo | KoboToolbox | ODK | Epicollect5 | ArcGIS Survey123 |
|---|---|---|---|---|---|
| **Can you collect data offline?** | Yes, in the app | Yes, in KoboCollect or a web form prepared for offline use | Yes, in ODK Collect or an Enketo form prepared for offline use | Yes, in the mobile app | Yes, in Survey123 Mobile or the field app after downloading the survey |
| **[When can the team view shared records?](#about-being-able-to-explore-data-together)** | After devices exchange data, even offline | After submission to the server | After submission to the server | After submission to the server | After submission to the server |
| **Can people submit through a web link?** | No, use the app | Yes | Yes | Yes, with sign-in | Yes |
| **What kinds of media can you collect?** | Photos and audio on observations. [Comapeo Documentation](https://docs.comapeo.app/docs/editing-observations-and-tracks/) | Photos, audio, video, and file attachments. [KoboToolbox documentation](https://support.kobotoolbox.org/collecting_signatures.html) | Photos, audio, video, and signatures in ODK Collect. [ODK Docs](https://docs.getodk.org/collect-intro/?trk=article-ssr-frontend-pulse_little-text-block\&utm_source=chatgpt.com) | Photos, audio, and video. [Epicollect5 User Guide](https://docs.epicollect.net/formbuilder/input-types) | Photos, audio, and file attachments. Supported file types vary by app. [ArcGIS Survey123 documentation](https://doc.esri.com/en/arcgis-survey123/latest/create/main/xlsformmedia.html) |
| **Can you customize surveys?** | Yes. Customize observation categories, icons, labels, and questions for each category. But limited skip logic or validations. [awana.digital](https://awana.digital/comapeo) | Yes. Use the visual Formbuilder or XLSForm for features such as skip logic, validation, and repeat groups. [KoboToolbox form design](https://support.kobotoolbox.org/form_design.html) | Yes. XLSForm supports conditional questions, calculations, validation, and repeat groups. [docs.getodk.org](https://docs.getodk.org/web-forms-intro/) | Yes. The browser form builder supports conditional jumps, validation, and repeatable subforms called branches. [docs.epicollect.net](https://docs.epicollect.net/formbuilder/add-inputs) | Yes. Use the web designer for basic forms or Survey123 Connect and XLSForm for more advanced logic and repeats. [doc.esri.com](https://doc.esri.com/en/arcgis-survey123/latest/get-started/installsurvey123.html) |
| **How easy is it to learn?** | Collectors choose a category and record an observation. Designing a custom category set takes more setup. [awana.digital](https://awana.digital/comapeo) | Collectors can open a web link. The visual Formbuilder is a simpler starting point for authors than XLSForm. [KoboToolbox form design](https://support.kobotoolbox.org/form_design.html) | Collectors fill in a prepared form. Form authors need to learn XLSForm, and someone needs to administer Central. [docs.getodk.org](https://docs.getodk.org/getting-started/) | A drag-and-drop builder helps authors get started. Linked forms and branches take more planning. [docs.epicollect.net](https://docs.epicollect.net/formbuilder/add-inputs) | Collectors can use a web form or an app. Authors starting with simple surveys can use the web designer. Advanced forms and sharing require more ArcGIS setup. [doc.esri.com](https://doc.esri.com/en/arcgis-survey123/latest/capture/main/capture-data-overview.html) |
| **Can you monitor the same site, incident, or other record over time?** | You can edit an observation or collect separate observations at the same place. Linking visits into a history requires a separate workflow. [Comapeo Documentation](https://docs.comapeo.app/docs/editing-observations-and-tracks/) | Yes. Use dynamic data attachments to look up an existing record from a separate follow-up form. [KoboToolbox documentation](https://support.kobotoolbox.org/dynamic_data_attachment_formbuilder.html) | Yes. ODK Entities lets follow-up forms select and update a persistent record while keeping visits as separate submissions. [docs.getodk.org](https://docs.getodk.org/central-entities/) | Yes. Add child entries or branches to an existing record, such as one entry per site visit. [Epicollect5 User Guide](https://docs.epicollect.net/mobile-application/download-entries) | Yes. The field app’s Inbox can load existing records for updates. Configure related repeat records to keep separate visits. [ArcGIS Survey123 documentation](https://doc.esri.com/en/arcgis-survey123/latest/create/connect/prepareforediting.html) |
| **Is a server required?** | No, a remote archive is optional | Yes | Yes | Yes | Yes |
| **Is there a free hosted option?** | A server is optional | Yes, [Community Plan](https://support.kobotoolbox.org/creating_account.html) for eligible nonprofit users, with limits | ODK Cloud is paid | Yes | Free trial available |
| **Can you self-host?** | Yes, the optional remote archive | [Server code is available](#about-self-hosting) | Yes, with ODK Central | [Server code is available](#about-self-hosting) | Yes, with ArcGIS Enterprise |
| **Where is the data stored?** | On participating devices and in the remote archive if configured | On a KoboToolbox server or your own deployment | On ODK Cloud or another ODK Central deployment | On the Epicollect5 service or your own deployment | In ArcGIS Online or ArcGIS Enterprise |
| **How can you protect sensitive records?** | Keep records on participating devices, control which devices join, and enable the mobile app passcode. [docs.comapeo.app](https://docs.comapeo.app/docs/understanding-how-exchange-works/) | Restrict submission access with project permissions. KoboCollect also supports form encryption that requires a private key to decrypt submissions. [KoboToolbox documentation](https://support.kobotoolbox.org/encrypting_forms.html) | Restrict access with Central project roles and optionally encrypt submissions. Encryption limits how some exports and integrations can access the data. [ODK Docs](https://docs.getodk.org/central-encryption/) | Use a private project with authorized members. Private media requires authentication, and device-level encryption can protect local copies. [Epicollect5 User Guide](https://docs.epicollect.net/web-application/set-project-details) | Restrict who can submit and who can view results separately. Check the sharing settings on the underlying feature layer or view. [ArcGIS Survey123 documentation](https://doc.esri.com/en/arcgis-survey123/latest/analyze/sharesurveyresults.html) |
| **FAIR: What formats can you export?** | [GeoJSON or ZIP with media](https://docs.comapeo.app/docs/understanding-comapeo-s-core-concepts-and-functions/) | [XLSX, CSV, GeoJSON, or KML](https://support.kobotoolbox.org/data_analysis.html), among others | [CSV ZIP](https://docs.getodk.org/central-submissions/), with options for repeat tables and attachments | [CSV or JSON](https://docs.epicollect.net/web-application/downloading-data). Media can be retrieved separately | [CSV, Excel, KML, shapefile, or file geodatabase](https://doc.esri.com/en/arcgis-survey123/latest/get-started/faqanalyzeresults.html) |
| **CARE: Who decides who can access collected records?** | Project coordinators invite members to exchange records | Project owners or authorized collaborators grant access to submissions | Central project managers or server administrators grant project access | Project managers control membership in private projects. Public projects allow broader access | Survey owners or authorized ArcGIS administrators manage sharing of survey results |
| **CARE: Can the community keep data on devices or servers it controls?** | Yes, on community devices, with an optional community-run archive | Server code is available for a community-run deployment | Yes, by self-hosting ODK Central | Server code is available for a community-run deployment | Yes, with a community-managed ArcGIS Enterprise deployment |

:::info For Guardian Connector users

Guardian Connector can sync data from all five tools. Once imported, you can explore the data on maps and dashboards or download it for long-term storage.

:::

## About each app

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

## Other field data collection tools

Not included in the comparison above, but have been used by Indigenous community organizations:

* [Locus Map](https://www.locusmap.app/) for recording GPS tracks and using offline maps.
* [QField](https://qfield.org/) for collecting field data offline using projects prepared in QGIS.
* [SMART](https://smartconservationtools.org/) for collecting patrol data on smartphones and managing it in SMART Desktop.
* [CyberTracker](https://www.cybertracker.org/) for recording wildlife and tracking observations.

**For Guardian Connector users**: you can export data from these tools and load supported files in Guardian Connector using the [Dataset Importer](/reference/gc-toolkit/gc-scripts-hub/dataset-importer).

## Additional resources

* [Earth Defenders Toolkit Toolfinder](https://www.earthdefenderstoolkit.com/toolfinder/) filters tools by purpose, devices, and data rules. Note that its tool entries were last updated in 2022, so newer features or apps may be missing.
* [Awana Digital’s CoMapeo comparison webpage](https://lab.digital-democracy.org/comapeo-comparison/) compares CoMapeo with other field data collection tools.
* [SurveyLoopr’s offline survey app comparison](https://www.surveyloopr.com/docs/guides/offline-survey-app) covers ODK, KoboToolbox, Epicollect5, and other tools, with an emphasis on ODK.