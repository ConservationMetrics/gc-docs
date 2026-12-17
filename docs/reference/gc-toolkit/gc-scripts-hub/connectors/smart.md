---
sidebar_position: 17
tags: [itu-3, opu, tsp]
---

import ConnectorFacts from '@site/src/components/ConnectorFacts';

# SMART

[SMART](https://smartconservationtools.org/) (Spatial Monitoring and Reporting Tool) is a set of tools that ranger and patrol teams use to record what they see on patrol, such as wildlife, threats, and illegal activity, and to report on it. Patrols are managed in **SMART Desktop**, which can export each patrol as an XML file. The SMART connector imports those files into Guardian Connector.

<ConnectorFacts id="smart" />

## 📦 What you'll get

**A table with one row per observation**, as a map point. Each observation keeps the details of the patrol it was recorded on:

- **Patrol**: `patrol_id`, `patrol_type`, start and end dates, and the team.
- **Leg**: `leg_id`, dates, and transport type.
- **Waypoint**: `waypoint_id`, coordinates, and time.
- **Observation**: the category and attributes recorded.

**A copy of the XML file** is kept in the dataset's folder in File Browser, so the data can be imported again later.

## ✅ Export from SMART Desktop

In SMART Desktop, open **Patrols**, right-click a patrol, and choose **Export**. Save the XML file.

## 🛠️ Import it

**The simplest way** is to upload the XML file with the [Dataset Importer](/reference/gc-toolkit/gc-scripts-hub/dataset-importer/), which recognizes SMART patrol files.

**With the script:**

1. Upload the XML file to [File Browser](/reference/gc-toolkit/filebrowser/).
2. Open **SMART: Import Patrol Data** (`f/connectors/smart/smart_patrols`) and fill in:

   | Field | What to enter |
   | --- | --- |
   | **smart_patrols_path** | The path to the XML file in File Browser, for example `SMART_000006_001.xml`. |
   | **db** | Your data warehouse. Usually already selected. |
   | **Dataset** | **Enter dataset name** to create a new dataset (up to 54 characters), or **Use existing dataset** to add more patrols to one. |

3. Run it.

Import each patrol into the same dataset to build up a record of all patrols. Importing the same patrol again updates its observations instead of duplicating them.

## ⚠️ Limits to know about

- **SMART Connect is not supported yet.** SMART Connect, SMART's web server, has an API, but there is no connector for it yet. If you use SMART Connect, [let us know](https://github.com/ConservationMetrics/gc-scripts-hub/issues).
- **One patrol per file.** Each patrol is exported and imported separately.

## 📚 Further reading

- [SMART manuals](https://smartconservationtools.org/en-us/Resources/SMART-Manuals)
- [Connector source code and technical README](https://github.com/ConservationMetrics/gc-scripts-hub/tree/main/f/connectors/smart)
