---
sidebar_position: 2
tags: [opu, tsp]
---

# GC Scripts Hub

The [Guardian Connector (GC) Scripts Hub](https://github.com/conservationmetrics/gc-scripts-hub) is the collection of scripts, flows and apps that move data into, around, and out of Guardian Connector. It connects the tools communities already use to their own data warehouse, imports files, sends alerts to the field, and exports everything when the community wants it. The scripts run on [Windmill](https://www.windmill.dev/), a platform for running and scheduling scripts, so they can run on their own once they are set up.

:::note Clarification
We do not build or maintain Windmill ourselves. It is a third-party tool that we integrate with Guardian Connector. However, we **do** maintain the scripts, flows, and apps that are part of the GC Scripts Hub.
:::

![A Windmill Workspace populated with some of the tools in the GC Scripts Hub.](/img/reference/gc-toolkit/gc-scripts-hub/gc-scripts-hub.jpg)
_A Windmill Workspace populated with some of the tools in the GC Scripts Hub._

## 🔗 Data Connectors

Connectors bring data from other tools into Guardian Connector on a schedule: survey apps such as KoboToolbox and ODK, mapping and patrol apps such as CoMapeo and SMART, satellite alerts from Global Nature Watch, public biodiversity records from GBIF and iNaturalist, and more. A few work the other way, sending alerts to CoMapeo or WhatsApp.

**[Browse all Data Connectors →](/reference/gc-toolkit/gc-scripts-hub/connectors/)**

## 💾 Dataset Importer

The [Dataset Importer](/reference/gc-toolkit/gc-scripts-hub/dataset-importer/) is an app for files: spreadsheets, GeoJSON, KML, GPX, shapefiles, GeoPackages, and exports from tools such as SMART and CyberTracker. It creates a new dataset, or adds to, merges with, or syncs an existing one, and previews every change before anything is written. See [Files](/reference/gc-toolkit/gc-scripts-hub/connectors/files/) for every format it accepts.

## 📤 Export and sharing

### Get your data out

Your data stays yours, and you can take all of it with you at any time. The export scripts are in the `f/export` folder in Windmill:

| Script | What it does |
| --- | --- |
| **Export: Download All Data from PostgreSQL to CSV** | Saves every table in your data warehouse as a CSV file. |
| **Export: Generate commands for downloading all files from Azure Blob Storage** | Creates a time-limited link and the [`azcopy`](https://learn.microsoft.com/en-us/azure/storage/common/storage-use-azcopy-v10) commands to copy all your files (photos, media, documents) to a computer, or to another cloud such as AWS S3 or Google Cloud Storage. |
| **Export: Postgres to CSV** and **Export: Postgres to GeoJSON** | Save one table as a CSV or GeoJSON file. |

[Download all of your data](/reference/common-workflows/download-all-of-your-data/) explains when and how to use them, for example as part of an exit plan.

### Send alerts to the field

- **CoMapeo:** post change detection alerts to a CoMapeo archive server, so they reach people in the field when they sync. See [CoMapeo: post alerts](/reference/gc-toolkit/gc-scripts-hub/connectors/comapeo/#post-alerts).
- **WhatsApp:** send a message when new alerts or records arrive. See [Twilio](/reference/gc-toolkit/externally-hosted/twilio/).

The **Alerts: Download, Post, and Notify** flow does all three in one run: it fetches new alerts, posts them to CoMapeo, and announces them on WhatsApp. See [Proprietary alerts](/reference/gc-toolkit/gc-scripts-hub/connectors/proprietary-alerts/#flow).

The **CoMapeo: Fetch Observations and Notify** flow fetches CoMapeo data and sends a WhatsApp message when new observations arrive for a project, optionally for one category only. See [CoMapeo](/reference/gc-toolkit/gc-scripts-hub/connectors/comapeo/#notify).

## 🏷️ Local Contexts Labels

Guardian Connector can store your community's [Local Contexts](https://localcontexts.org/) Traditional Knowledge (TK) and Biocultural (BC) Labels and apply them to datasets, so the rules for using the data travel with it. See the [Local Contexts guide](/guides/data-sovereignty/guide-local-contexts/).

## 📊 Metrics

**Guardian Connector: Generate Metrics** (`f/metrics/guardianconnector/guardianconnector_metrics`) records how a Guardian Connector instance is used: for example how many CoMapeo projects there are, how many tables and records are in the data warehouse, and how much space files take up. Schedule it to run once a month to build up a history.

## ⚙️ Running the Scripts Hub

- [Running, scheduling, or triggering scripts and flows](/reference/gc-toolkit/gc-scripts-hub/triggers/): run a script once, on a schedule, or when something happens in another tool.
- [User roles](/reference/gc-toolkit/gc-scripts-hub/user-roles/): who can set up credentials, edit scripts, and run them.

New scripts are added as communities need them. If you need something that isn't here, [open an issue on GitHub](https://github.com/ConservationMetrics/gc-scripts-hub/issues) or contact us at [guardianconnector@conservationmetrics.com](mailto:guardianconnector@conservationmetrics.com).
