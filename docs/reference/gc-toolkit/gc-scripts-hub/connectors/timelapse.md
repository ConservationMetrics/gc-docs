---
sidebar_position: 18
tags: [itu-3, opu, tsp]
---

import ConnectorFacts from '@site/src/components/ConnectorFacts';

# Timelapse

[Timelapse](https://timelapse.ucalgary.ca/) is a desktop app for reviewing and tagging camera trap images and videos, and one of Guardian Connector's [core integrations](/reference/core-integrations/timelapse/). Communities use it to record which species appear, using their own names and categories. The Timelapse connector imports a whole Timelapse project, with its tags and images, into Guardian Connector, so the work is kept safely and can be analyzed with other data.

To set up and tag a Timelapse project, follow the [Timelapse project guide](/guides/biodiversity/guide-timelapse-project/).

<ConnectorFacts id="timelapse" />

## 📦 What you'll get

**Tables named with the prefix you choose**, for example with the prefix `timelapse_2025`:

- `timelapse_2025_data`: one row per image or video, with every tag.
- `timelapse_2025_level_1`, `timelapse_2025_level_2`, and so on: one table per **folder level** you set up in Timelapse, such as station or deployment, with that level's details.
- `timelapse_2025_data_template`, `timelapse_2025_folder_metadata` and `timelapse_2025_folder_metadata_template`: descriptions of the project's fields and folder levels.

Every project is set up differently, so the columns match your project's fields and folder levels.

**Files in File Browser**: the images and videos, and the project's other files, such as its template, so the Timelapse project could be rebuilt later.

## ✅ Prepare the project

1. In Timelapse, finish or pause tagging and close the project.
2. ZIP the **whole project folder**: the `TimelapseData.ddb` file and the folders of images and videos. You can leave out the `Backups` folder to make the ZIP smaller.
3. Upload the ZIP to the Azure Blob Storage container your Guardian Connector team set up for this.

The connector reads the project's database file, rather than a CSV export, because the database keeps every field's settings and the folder levels.

## 🛠️ Import it

1. A Windmill [Admin](/reference/gc-toolkit/gc-scripts-hub/user-roles/#administrator) creates an **azure_blob** Resource for the storage container, once.
2. Open **Timelapse: Import Annotated Camera Trap Data** (`f/connectors/timelapse/timelapse`) and fill in:

   | Field | What to enter |
   | --- | --- |
   | **azure_blob** | The Resource from step 1. |
   | **blob_name** | The ZIP file's name in the container, for example `project_station1.zip`. |
   | **db** | Your data warehouse. Usually already selected. |
   | **db_table_prefix** | The start of the table names, for example `timelapse_2025`. |

3. Run it.

## 🗺️ See your data

- **[Superset](/reference/gc-toolkit/superset/):** count detections by species, station or date.
- **[GC Wildlife Viewer](/reference/gc-toolkit/custom-applications/#-gc-wildlife-viewer):** browse tagged images on a map. It uses its own export from Timelapse: see [Step 6: Exporting data for GC Wildlife Viewer](/guides/biodiversity/guide-timelapse-project/step-6-exporting-data-for-gc-wildlife/).

## ⚠️ Limits to know about

- **Timelapse versions.** The connector was built for Timelapse 2.3.3.0. Later versions may store their database differently. If an import fails after a Timelapse update, let us know.
- **Large uploads.** Camera trap projects can be very large. Upload the ZIP from a good connection, and consider splitting a project by station.

## 📚 Further reading

- [Timelapse guides](https://timelapse.ucalgary.ca/guides/)
- [Connector source code and technical README](https://github.com/ConservationMetrics/gc-scripts-hub/tree/main/f/connectors/timelapse)

## Related documentation

- [Timelapse in Guardian Connector](/reference/core-integrations/timelapse/)
- [Timelapse project guide](/guides/biodiversity/guide-timelapse-project/)
- [Camera trap deployment guide](/guides/biodiversity/guide-camera-trap-deployment/)
