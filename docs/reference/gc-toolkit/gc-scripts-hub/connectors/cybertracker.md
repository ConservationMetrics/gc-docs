---
sidebar_position: 5
tags: [itu-3, opu, tsp]
---

import ConnectorFacts from '@site/src/components/ConnectorFacts';

# CyberTracker

[CyberTracker](https://www.cybertracker.org/) is a mobile data collection app used for wildlife sightings, patrols and other field monitoring, including by people who don't read or write, thanks to its icon-based forms. It comes in two versions: **CyberTracker Classic**, with a Windows form designer, and the newer **CyberTracker Online**, with a web-based designer and data store. Both use the same mobile app.

CyberTracker Online doesn't have an open API that Guardian Connector can connect to. Instead, the CyberTracker connector imports a **backup** made on the phone, which works for both versions.

<ConnectorFacts id="cybertracker" />

## 📦 What you'll get

- **A table with one row per observation**, as a map point, with the answers to the form in their own columns. A backup can hold observations from several projects, and from both Classic and Online.
- **Files in File Browser**, in a folder named after the dataset: the backup's observation file, so the data can be imported again later.

## ✅ Make a backup

On the phone, open the CyberTracker menu and go to **Settings → Data archive → Backup**. Save the ZIP file, or share it by WhatsApp, Signal or email to whoever will import it.

The backup contains the forms, the observations in `data/0.json`, and attached photos, audio and tracks.

## 🛠️ Import it

**The simplest way** is to unzip the backup and upload `data/0.json` with the [Dataset Importer](/reference/gc-toolkit/gc-scripts-hub/dataset-importer/), which recognizes CyberTracker backups.

**With the script:**

1. Unzip the backup and upload its folder to [File Browser](/reference/gc-toolkit/filebrowser/).
2. Open **CyberTracker: Import Observations From Backup** (`f/connectors/cybertracker/cybertracker_observations_from_backup`) and fill in:

   | Field | What to enter |
   | --- | --- |
   | **cybertracker_observations_path** | The path to the observations file in File Browser, for example `my_cybertracker_backup/data/0.json`. |
   | **db** | Your data warehouse. Usually already selected. |
   | **Dataset** | **Enter dataset name** to create a new dataset (up to 54 characters), or **Use existing dataset** to add to one. |

3. Run it.

Each new backup can be imported into the same dataset. Observations already in the dataset are updated, not duplicated.

## ⚠️ Limits to know about

- **Tracks are not imported.** Track-only sessions have no point to put on the map, so they are left out. Keep the track files (`.kmz` and `.db`) by uploading them to [File Browser](/reference/gc-toolkit/filebrowser/).
- **Photos and audio are not imported** into the table. Upload the backup's `attachments/` folder to File Browser to keep them.
- **Not automatic.** Someone has to make and upload a backup each time.

## 📚 Further reading

- [CyberTracker Classic wiki](https://cybertrackerwiki.org/classic/)
- [CyberTracker Online wiki](https://cybertrackerwiki.org/online/)
- [Connector source code and technical README](https://github.com/ConservationMetrics/gc-scripts-hub/tree/main/f/connectors/cybertracker)
