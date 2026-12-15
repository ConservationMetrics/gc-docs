---
sidebar_position: 1
tags: [itu-3, opu, tsp]
---

import ConnectorCatalog from '@site/src/components/ConnectorCatalog';

# Data Connectors

Communities and the organizations that support them collect information with many different tools: survey apps, mapping apps, camera traps, GPS units, satellite alert services, and public biodiversity databases. **Data connectors** bring that information together in one place that the community controls, the Guardian Connector data warehouse, where it can be mapped in [GC Explorer](/reference/gc-toolkit/gc-explorer/), analyzed in [Superset](/reference/gc-toolkit/superset/), and kept for the long term. A few connectors work in the other direction, sending alerts and data out to the tools people use in the field.

Each connector is a script in [GC Scripts Hub](/reference/gc-toolkit/gc-scripts-hub/). You set it up once in Windmill, then run it on a schedule so your data stays up to date without anyone needing to export and upload files by hand.

## 🔎 Find a connector

Search by name, or narrow the list by category, by what the connector does, and by how it runs. To find every way to import a file, choose **From a file**. Connectors that don't have a page here yet link to their technical README on GitHub.

<ConnectorCatalog />

## ⚙️ How connectors work

Most connectors follow the same pattern:

1. **Store the credentials once.** If the source needs an account or an API key, a Windmill [Admin](/reference/gc-toolkit/gc-scripts-hub/user-roles/#administrator) saves it as a **Resource**. After that, anyone who sets up the connector chooses the Resource from a list instead of typing the password or key again.
2. **Choose a dataset.** In the **Dataset** field, enter a name to create a new dataset, or choose an existing one to keep adding to it.
3. **Run it on a schedule.** Run the script once to check that it works, then [schedule it](/reference/gc-toolkit/gc-scripts-hub/triggers/) to run every hour, day, or week. KoboToolbox can also send each new submission as soon as it arrives, using a [webhook](/reference/gc-toolkit/gc-scripts-hub/triggers/#webhooks).

### Where your data ends up

- **A table in your data warehouse**, named after the dataset. This is what GC Explorer, Superset, and other tools read.
- **A folder in your file storage** with the same name, holding photos and other attachments, plus a copy of what the source returned (for example a CSV or GeoJSON file, or the form definition). You can browse and download these in [File Browser](/reference/gc-toolkit/filebrowser/).
- **Some connectors add small companion tables** next to the main one, ending in `__columns`, `__labels`, or `__metadata`. These keep track of original column names, form translations, or alert coverage. Leave them in place: GC Explorer and the connectors rely on them.

### Running a connector again

When a connector runs again, it updates the records it has already imported and adds new ones. Records are matched by the ID the source gives them, so running a connector more than once does not create duplicates.

:::note Deleted records
Most connectors do not remove a record from Guardian Connector when it is deleted in the source tool. The exception is [CoMapeo](https://github.com/ConservationMetrics/gc-scripts-hub/tree/main/f/connectors/comapeo), which removes records that were deleted on the archive server. Each connector page says which applies.
:::

## 📁 Connector or Dataset Importer?

If a connector exists for your tool, use it. A connector keeps your data in step with the source, and it understands that tool's structure: form translations, repeat groups, photo attachments, and so on.

Use the [Dataset Importer](/reference/gc-toolkit/gc-scripts-hub/dataset-importer/) for files: a spreadsheet, a GPS track, a shapefile from a government portal, an export from a tool that has no connector, or a cleaned copy of a dataset you exported from Guardian Connector. The **Files** section of the catalog lists every file format and tool export that Guardian Connector can import. See [Files](/reference/gc-toolkit/gc-scripts-hub/connectors/files/) for details.

## 🤝 Public data and your community's data

Most connectors bring in data your community collected. Some, such as GBIF, iNaturalist, eBird, and Global Nature Watch, bring in **public data about your territory**, recorded by other people or produced by other organizations. Bringing that data into Guardian Connector is a different kind of decision: think about who recorded it, what its license allows, and whether it should sit alongside your own data. The [data sovereignty guide](/guides/data-sovereignty/guide-data-sovereignty-and-protocols/) and the [GBIF guide](/guides/biodiversity/guide-gbif/) cover these questions.

## 💡 Don't see your tool?

New connectors are added as communities need them. If you use a tool that isn't listed, [open an issue on GitHub](https://github.com/ConservationMetrics/gc-scripts-hub/issues) or contact us at [guardianconnector@conservationmetrics.com](mailto:guardianconnector@conservationmetrics.com). In the meantime, if the tool can export a file in one of the formats under **Files**, you can bring that file in with the Dataset Importer.

## Related documentation

- [Running, scheduling, or triggering scripts](/reference/gc-toolkit/gc-scripts-hub/triggers/)
- [Windmill user roles](/reference/gc-toolkit/gc-scripts-hub/user-roles/)
- [Import from third-party platforms](/reference/common-workflows/getting-data-in/import-from-third-party-platforms/)
- [Core integrations](/reference/core-integrations/): KoboToolbox, CoMapeo, and Timelapse
