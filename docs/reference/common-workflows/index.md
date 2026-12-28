---
sidebar_position: 3
tags: [itu-1, itu-2, itu-3, idm, opu, tsp]
---

# Common Workflows

Reference information for common tasks that involve Guardian Connector and related tools.

:::note
In Guardian Connector, your data can be stored in two forms: as a **table** in the data warehouse, or as a **file** in file storage. Each is viewed, downloaded, and updated differently — see [data warehouse and file storage](/reference/gc-toolkit/#warehouse-and-file-storage).
:::

## I want to...

### 📝 Collect data

| Task | Start with | Also consider |
| --- | --- | --- |
| 🧾 Plan and update a live form | [Update live forms without breaking existing data](/reference/common-workflows/update-live-forms/) — prepare for change and make cosmetic, additive, breaking, or redesign edits in KoboToolbox and CoMapeo | [Survey Design Best Practices](/reference/core-integrations/kobotoolbox/survey-design/) for design mechanics and [Compare field data collection apps](/reference/common-workflows/compare-field-data-collection-apps/) for choosing a tool |

### 📥 Get data in

Uploading a file is a manual step: doing it again, whether one-off or recurrent, takes manual work each time. Connecting a data source sets up a scheduled sync, so the warehouse is updated as the source changes.

| Task | Start with | Also consider |
| --- | --- | --- |
| 📄 Add a file | [GC Dataset Importer](/reference/gc-toolkit/gc-scripts-hub/dataset-importer/) — creates a warehouse table and archives the original and transformed file in file storage | [File Browser](/reference/gc-toolkit/filebrowser/) — stores a file as-is without creating a warehouse table |
| 🔌 Connect a data source | [GC Scripts Hub Data Connectors](/reference/gc-toolkit/gc-scripts-hub/connectors/) — Windmill-based connectors that schedule a sync into the warehouse | [Import from third-party platforms](/reference/common-workflows/getting-data-in/import-from-third-party-platforms/) — setup pattern and walkthroughs |

**Walkthroughs**: [KoboToolbox → Superset](/reference/common-workflows/from-kobotoolbox-to-superset/), [Survey123 → Superset](/reference/common-workflows/from-survey123-to-superset/), and [CoMapeo → Explorer](/reference/common-workflows/from-comapeo-to-explorer/).

### 👀 View data

Use Guardian Connector's online tools to explore data in the browser, or export a copy to view it with external or offline tools.

| Task | Start with | Also consider |
| --- | --- | --- |
| 👀 View a table | Online: [Superset](/reference/gc-toolkit/superset/) for filters, charts, and exports; [Windmill Database Manager](https://www.windmill.dev/docs/core_concepts/resources_and_types#database-manager) to inspect rows | Offline/external: export a CSV and open it in a spreadsheet or [OpenRefine](/reference/companion-applications/data-cleaning/openrefine/) |
| 🗺️ View data on a map | Online: [GC Explorer](/reference/gc-toolkit/gc-explorer/) for interactive maps with pop-ups and media; [Superset](/reference/gc-toolkit/superset/) for chart maps | Offline/external: export GeoJSON and open it in [QGIS](/reference/companion-applications/spatial-tools/qgis/) — see [Use your data in QGIS](/reference/common-workflows/use-your-data-in-qgis/) |

### 🔎 Analyze & monitor

| Task | Start with | Also consider |
| --- | --- | --- |
| 📐 Run spatial analysis | [Spatial tools](/reference/companion-applications/spatial-tools/) — choose and compare tools by task | [Use your data in QGIS](/reference/common-workflows/use-your-data-in-qgis/) |
| 💻 Work locally or offline | [QGIS](/reference/companion-applications/spatial-tools/qgis/) for spatial data, [OpenRefine](/reference/companion-applications/data-cleaning/openrefine/) for tables | [Use your data in QGIS](/reference/common-workflows/use-your-data-in-qgis/) and [Clean and re-import a dataset](/reference/common-workflows/cleaning-and-preparing-data/data-cleaning/) |
| 🔍 Monitor data collection progress | [Monitor data collection progress in Superset](/reference/common-workflows/monitoring-and-analysis/monitor-data-collection-progress/) | [Superset](/reference/gc-toolkit/superset/) |
| ✅ Verify CoMapeo sync and track missing media | [Verify CoMapeo sync](/reference/common-workflows/monitoring-and-analysis/verify-comapeo-sync/) | [From CoMapeo to Explorer](/reference/common-workflows/from-comapeo-to-explorer/) |
| 🛰️ Use change detection alerts | [Remote sensing](/reference/common-workflows/remote-sensing/) | [GC Explorer incidents](/reference/gc-toolkit/gc-explorer/incidents/) |
| 🎛️ Apply multi-dimensional filters in Superset | [Multi-dimensional filtering](/reference/gc-toolkit/superset/charts/filtering) | [Dashboards for stakeholders](/reference/common-workflows/sharing-and-presenting/dashboards-for-stakeholders/) |

### 🧹 Clean & prepare data

| Task | Start with | Also consider |
| --- | --- | --- |
| 🧹 Clean and re-import a dataset | [Clean and re-import a dataset](/reference/common-workflows/cleaning-and-preparing-data/data-cleaning/) — get raw data out, clean it, and bring it back without breaking views or connector workflows | [OpenRefine](/reference/companion-applications/data-cleaning/openrefine/) for tabular data and [QGIS](/reference/companion-applications/spatial-tools/qgis/) for spatial data |
| 🗂️ Keep a raw copy while cleaning CoMapeo observations | [Keep a raw copy while cleaning CoMapeo observations](/reference/common-workflows/cleaning-and-preparing-data/keep-raw-comapeo-observations/) — clean in CoMapeo Desktop and keep each observation's uncleaned version in Guardian Connector | [From CoMapeo to Explorer](/reference/common-workflows/from-comapeo-to-explorer/) |
| ⬡ Create polygons from walked tracks | [Create polygons from walked tracks](/reference/common-workflows/cleaning-and-preparing-data/create-polygons-from-tracks/) — turn a GPS track into one polygon and get its area in hectares | [QGIS](/reference/companion-applications/spatial-tools/qgis/) |

### 📤 Share & present

| Task | Start with | Also consider |
| --- | --- | --- |
| 📊 Build a dashboard for stakeholders | [Dashboards for stakeholders](/reference/common-workflows/sharing-and-presenting/dashboards-for-stakeholders/) | [Superset](/reference/gc-toolkit/superset/) and [GC Explorer](/reference/gc-toolkit/gc-explorer/) |
| 🖼️ Export a chart or dashboard as an image | [Export a chart or dashboard as an image](/reference/common-workflows/sharing-and-presenting/exporting-images/) | [Superset](/reference/gc-toolkit/superset/) and [GC Explorer](/reference/gc-toolkit/gc-explorer/) |
| 🌐 Host a custom web experience | [Custom web experiences](/reference/common-workflows/sharing-and-presenting/custom-web-experiences/) | [GC HTTP Server or GC Wildlife Viewer](/reference/gc-toolkit/custom-applications/) |

### ⬇️ Get data out

| Task | Start with | Also consider |
| --- | --- | --- |
| ⬇️ Download a table or filtered view | [GC Explorer exports](/reference/gc-toolkit/gc-explorer/#exporting-data) for filtered map views, or [Superset](/reference/gc-toolkit/superset/) for tables and charts | [File Browser](/reference/gc-toolkit/filebrowser/) for files already stored there |
| 📍 Use your data in QGIS | [Use your data in QGIS](/reference/common-workflows/use-your-data-in-qgis/) | [GC Explorer exports](/reference/gc-toolkit/gc-explorer/#exporting-data) and [File Browser](/reference/gc-toolkit/filebrowser/) |
| 📦 Download all of your data | [Download all of your data](/reference/common-workflows/download-all-of-your-data/) | [File Browser](/reference/gc-toolkit/filebrowser/) for individual files and [GC Explorer exports](/reference/gc-toolkit/gc-explorer/#exporting-data) for one dataset |
