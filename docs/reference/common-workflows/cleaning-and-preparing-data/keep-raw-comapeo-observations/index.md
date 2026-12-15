---
sidebar_position: 2
tags: [itu-3, opu, tsp]
---
import RawCopyWorkflow from '@site/src/components/RawCopyWorkflow';

# Keep a raw copy while cleaning CoMapeo observations

Some teams prefer to review and correct their observations directly in CoMapeo, in particular **CoMapeo Desktop**, because that is where photos, categories, and fields are easiest to check. Those edits sync to the CoMapeo archive server, and Guardian Connector picks them up on its regular schedule. Unless you take extra steps, the version of each observation from before it was cleaned is lost.

This workflow keeps a separate **raw dataset** in Guardian Connector alongside the cleaned one. Before each round of cleaning (sometimes known as "validation"), you import a new export into the raw dataset. The raw dataset adds observations it has not seen before. It keeps the first version it received of every observation it already holds, so edits made in later rounds never overwrite it.

It is also a worked example of when to use the **Merge** goal in the [GC Dataset Importer](/reference/gc-toolkit/gc-scripts-hub/dataset-importer/).

:::info Before you start
This workflow assumes that Guardian Connector already imports observations from your CoMapeo archive server on a schedule. See [From CoMapeo to Explorer](/reference/common-workflows/from-comapeo-to-explorer/) to set that up. For cleaning outside CoMapeo, for example in OpenRefine or QGIS, see [Clean and re-import a dataset](/reference/common-workflows/cleaning-and-preparing-data/data-cleaning/) instead.
:::

## How it works

You end up with two datasets for the same CoMapeo project:

| Dataset | Kept up to date by | What it holds |
|---|---|---|
| `comapeo_<project>_observations` | The CoMapeo connector, on its schedule | The **current** version of each observation, including cleaning edits. Observations deleted in CoMapeo are removed. |
| `<project> observations (Raw)` | You, with the Dataset Importer, before each cleaning round | The **first imported** version of each observation, captured before it was cleaned. Nothing is updated or removed. |

This works because every CoMapeo observation has a stable ID (its `docId`). Editing an observation in CoMapeo creates a new version, but the ID does not change. The importer can use that ID to recognize observations that the raw dataset already holds, and leave them alone.

Each cleaning round follows the same three steps:

<RawCopyWorkflow />

## Export from CoMapeo Desktop

Each round starts with a GeoJSON export of the project's observations from CoMapeo Desktop. See the [CoMapeo documentation](https://docs.comapeo.app/) for the export steps.

Export **before you start editing**, once the desktop has received the latest observations from the field devices.

:::note
Observations are only collected in **CoMapeo Mobile**. You cannot add new observations in CoMapeo Desktop; you use it to review, filter, edit, and export the observations that sync from the field devices.
:::

In this export, the observation ID is usually a field called `id`. Before the first import, open the file in a text editor or QGIS and confirm which field holds the ID. You will select that field in every later round.

:::tip Media attachments are not included
The Dataset Importer imports records, not photos or audio. The raw dataset keeps the original field values, category, and location of each observation. Media files stay where the CoMapeo connector stores them, in File Browser.
:::

## 1. Before the first round: create the raw dataset

1. Export the observations from CoMapeo Desktop.
2. In Guardian Connector, open **GC Scripts Hub → Apps → Dataset Importer**.
3. Under **What's your goal?**, choose **Create**.
4. Name the dataset after the project, with ` (Raw)` at the end, for example `Forest Patrol Observations (Raw)`. The importer shows the table name it will use, here `forest_patrol_observations_raw`.
5. Upload the export, preview the changes, and confirm. Every observation should appear under **Rows added**.

Do not start the name with the CoMapeo connector's table prefix, for example `comapeo_`. That way the raw dataset is never mistaken for a table the connector manages.

## 2. Clean the observations in CoMapeo

Validate and edit observations in CoMapeo Desktop as usual, then sync the edits with the CoMapeo archive server. On its next run, the CoMapeo connector brings the changes into `comapeo_<project>_observations`. The raw dataset does not change.

## 3. Before each later round: merge the new export into the raw dataset

Between rounds, the team collects new observations in the field. Before you edit any of them, capture them in the raw dataset:

1. Export the observations again from CoMapeo Desktop.
2. Open the Dataset Importer and choose **Merge**.

   ![Dataset Importer goals: Create, Append, Merge, and Sync](/img/reference/gc-toolkit/gc-scripts-hub/dataset-importer-v2-goals.jpg)

3. Under **Select target dataset**, choose the raw dataset, for example `forest_patrol_observations_raw`.
4. Upload the export.
5. Under **Choose record identity**, select only the observation ID field, usually `id`.
6. Under **Update policy**, choose **Existing records win; matching rows stay unchanged**.

   ![Choose record identity, with the id field selected and the two update policies](/img/reference/gc-toolkit/gc-scripts-hub/dataset-importer-v2-record-identity.jpg)

   The default is **Imported records win**, so you need to change it every round.

7. Click **Preview changes** and check the numbers before you confirm (see below).

### What the preview should show

| Metric | Expected value |
|---|---|
| **Rows added** | The number of observations collected since the last round |
| **Rows updated** | 0 |
| **Rows deleted** | 0 |
| **Unchanged records** | The number of observations the raw dataset already holds |
| **Columns added** | Usually 0. More than 0 means the export has new fields, for example from a new category. Older rows will be empty in those columns. |

:::warning If almost every row shows as added
If **Rows added** is close to the total number of rows in the export, the importer did not recognize the existing observations. Usually the wrong identity field was selected. Click **Back**, check the identity field, and do not confirm. Confirming would create a duplicate of every existing observation.
:::

## Things to keep in mind

- **Timing matters for new observations.** The raw dataset only captures the version it receives first. If a new observation is edited and synced before you run the Merge, its first imported version is already cleaned. Make the export part of the routine at the start of every cleaning session.
- **Observations that were never exported are missing.** If an observation is created and then deleted between two exports, the raw dataset never sees it.
- **Tracks work the same way.** To keep raw tracks too, repeat the workflow with the tracks export in a separate dataset, for example `Forest Patrol Tracks (Raw)`.
- **Treat the raw dataset as read-only.** Do not point cleaning or editing workflows at it. If you build charts or Explorer views on it, label them clearly as raw data.
- **The original files are archived too.** After each confirmed import, the Dataset Importer saves the uploaded file in the raw dataset's folder in File Browser. This gives you a dated copy of every export alongside the merged table.

## See also

- [Clean and re-import a dataset](/reference/common-workflows/cleaning-and-preparing-data/data-cleaning/): cleaning outside the source tool, and choosing between Create, Append, Merge, and Sync
- [From CoMapeo to Explorer](/reference/common-workflows/from-comapeo-to-explorer/): set up the CoMapeo connector
- [CoMapeo](/reference/core-integrations/comapeo/): how the archive server and connector handle deletions and generated fields
- [GC Dataset Importer](/reference/gc-toolkit/gc-scripts-hub/dataset-importer/): import goals, record identity, and update policies
- [File Browser](/reference/gc-toolkit/filebrowser/): find the archived uploads
