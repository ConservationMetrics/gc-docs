---
sidebar_position: 3
tags: [itu-3, opu, tsp]
---

import ConnectorFacts from '@site/src/components/ConnectorFacts';

# Auditor 2

[Auditor 2](https://github.com/ConservationMetrics/AuditorServer) is a tool for reviewing and labeling sounds recorded by acoustic monitors, such as AudioMoths, for example to find which birds, frogs or other animals called at each site. The Auditor 2 connector imports a project export into Guardian Connector: the labels, the recording sites and deployments, and the audio clips and spectrograms.

<ConnectorFacts id="auditor2" />

## 📦 What you'll get

**Five tables**, named after the project. For a project called `lake_accotink_2023`:

| Table | What it holds |
| --- | --- |
| `auditor2_lake_accotink_2023_sites` | The recording sites, as map points. |
| `auditor2_lake_accotink_2023_deployments` | When and where each recorder was deployed. |
| `auditor2_lake_accotink_2023_labels` | The labels given to sounds. |
| `auditor2_lake_accotink_2023_human_readable_labels` | The labels with readable names. |
| `auditor2_lake_accotink_2023_sound_file_summary` | A summary of each recording. |

**Files in File Browser**, in `auditor2/<project name>/`: the audio clips and spectrogram images.

## ✅ Prepare the export

Export the project from Auditor 2 as a ZIP with its five CSV files and the folder of audio clips and spectrograms, then upload it to the Azure Blob Storage container your Guardian Connector team set up for this.

## 🛠️ Import it

1. A Windmill [Admin](/reference/gc-toolkit/gc-scripts-hub/user-roles/#administrator) creates an **azure_blob** Resource for the storage container, once.
2. Open **Auditor 2: Import Annotated Acoustic Data** (`f/connectors/auditor2/auditor2`) and fill in:

   | Field | What to enter |
   | --- | --- |
   | **azure_blob** | The Resource from step 1. |
   | **blob_name** | The ZIP file's name in the container, for example `lake_accotink_2023.zip`. |
   | **db** | Your data warehouse. Usually already selected. |
   | **project_name** | A name for the project, used in the table names. |

3. Run it.

## ⚠️ Limits to know about

- **One import per project name.** If tables with that project name already exist, the run stops with an error, so a project can't be updated in place. To import a newer export, use a new project name.
- **Little processing yet.** The tables match Auditor 2's CSV files closely. Only the sites are given map points.

## 📚 Further reading

- [AudioMoth guide](/guides/biodiversity/guide-audiomoth/)
- [Connector source code and technical README](https://github.com/ConservationMetrics/gc-scripts-hub/tree/main/f/connectors/auditor2)
