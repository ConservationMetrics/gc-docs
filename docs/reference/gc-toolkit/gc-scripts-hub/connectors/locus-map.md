---
sidebar_position: 13
tags: [itu-3, opu, tsp]
---

import ConnectorFacts from '@site/src/components/ConnectorFacts';

# Locus Map

[Locus Map](https://www.locusmap.app/) is an Android app for navigation and outdoor mapping that works offline. Guardians and field teams use it to record points, with notes, photos and other attachments, and to follow or record routes. The Locus Map connector imports a Locus Map export, including its attachments, into Guardian Connector.

<ConnectorFacts id="locusmap" />

## 📦 What you'll get

- **A table with one row per point**, with its name, description and other fields.
- **Files in File Browser**, in a folder named after the dataset: the points as GeoJSON, a copy of the export, and an `attachments/` folder with the photos and other files.

## ✅ Export from Locus Map

In Locus Map, export the points you want to bring in as **CSV**, **KML** or **GPX**. To include photos and other attachments, export with attachments: Locus Map then saves a **ZIP** (or KMZ) file with the points and an attachments folder.

## 🛠️ Import it

1. Upload the export to [File Browser](/reference/gc-toolkit/filebrowser/).
2. Open **Locus Map: Import Data** (`f/connectors/locusmap/locusmap`) and fill in:

   | Field | What to enter |
   | --- | --- |
   | **locusmap_export_path** | The path to the export in File Browser, including the file name. |
   | **db** | Your data warehouse. Usually already selected. |
   | **Dataset** | **Enter dataset name** to create a new dataset (up to 54 characters), or **Use existing dataset** to add to one. |

3. Run it.

:::note The uploaded export is removed
After a successful import, the connector deletes the file you uploaded and anything it unzipped from it. A copy of the export is kept in the dataset's folder.
:::

If you don't need the attachments, you can also upload a CSV, KML or GPX export with the [Dataset Importer](/reference/gc-toolkit/gc-scripts-hub/dataset-importer/).

## ⚠️ Limits to know about

- **Points only.** Tracks and routes are not imported.
- **An edited point is imported as a new record.** Each point is identified by its contents, so importing the same unchanged point twice doesn't create a duplicate, but if a point was edited between exports, both versions end up in the table.
- **Not automatic.** Someone has to export and upload a file each time.

## 📚 Further reading

- [Locus Map manual](https://docs.locusmap.app/)
- [Connector source code and technical README](https://github.com/ConservationMetrics/gc-scripts-hub/tree/main/f/connectors/locusmap)
