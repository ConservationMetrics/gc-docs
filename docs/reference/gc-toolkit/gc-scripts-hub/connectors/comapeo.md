---
sidebar_position: 4
tags: [itu-3, opu, tsp]
---

import ConnectorFacts from '@site/src/components/ConnectorFacts';

# CoMapeo

[CoMapeo](https://comapeo.app/) is an offline-first app for community mapping and monitoring, and one of Guardian Connector's [core integrations](/reference/core-integrations/comapeo/). People record observations and tracks in the field and sync them, device to device, or to a **CoMapeo archive server** when they have a connection. The archive server is a member of each project that keeps a copy of everything synced to it.

There are two CoMapeo connectors:

- **[Fetch observations, tracks, and categories](#fetch)** copies everything on the archive server into Guardian Connector: observations, tracks, photos, audio, and the project's categories and icons.
- **[Post alerts](#post-alerts)** works the other way. It sends change detection alerts from Guardian Connector to the archive server, so people in the field receive them the next time they sync.

<ConnectorFacts id="comapeo" />

## 📥 Fetch observations, tracks, and categories {#fetch}

### What you'll get

The script fetches **every project** on the archive server, unless you exclude it. Each project gets two tables, named from the table prefix and the project name. With the default prefix `comapeo` and a project called "Forest Patrol":

- **`comapeo_forest_patrol_observations`**: one row per observation, as a map point. The connector adds fields that are useful for maps and filters:
  - `category`: the category chosen in CoMapeo.
  - `color`: the category's color.
  - `category_icon`: the file name of the category's icon, which GC Explorer can show on the map.
  - `created_at`: when the observation was created.
- **`comapeo_forest_patrol_tracks`**: one row per track, as a line, with a timestamp for each point along it.

**Files in File Browser**, in `comapeo/<project name>/`:

- `attachments/`: photos and audio attached to observations.
- `icons/`: the category icons.
- `presets.json` and `fields.json`: the project's full category and field configuration, kept so the data can still be understood later.

### Deleted observations and tracks

When an observation or track is deleted in CoMapeo and the deletion reaches the archive server, the connector removes it from the table. If the deletion is undone in CoMapeo, the record comes back on the next run.

The GeoJSON copy saved in File Browser still includes deleted records. To keep a copy of observations before they are edited or deleted, see [Keep raw CoMapeo observations](/reference/common-workflows/cleaning-and-preparing-data/keep-raw-comapeo-observations/).

### Before you start

You need:

- **A CoMapeo archive server** that has been added to your projects. Guardian Connector can host one for you. See [CoMapeo Archive Server](/reference/core-integrations/comapeo/#comapeo-archive-server).
- **The server address and its access token**, from whoever set up the archive server.

### Set it up in Windmill

1. A Windmill [Admin](/reference/gc-toolkit/gc-scripts-hub/user-roles/#administrator) creates a **comapeo_server** Resource with the **server_url** and **access_token**.
2. Open **CoMapeo: Fetch Observations, Tracks, and Categories** (`f/connectors/comapeo/comapeo_pull`) and fill in:

   | Field | What to enter |
   | --- | --- |
   | **comapeo** | The Resource from step 1. |
   | **comapeo_project_blocklist** | Names of projects to skip, such as training or test projects. Leave empty to fetch every project. See [Excluding projects from a fetch](/reference/core-integrations/comapeo/#excluding-projects-from-a-fetch). |
   | **db_table_prefix** | The start of each table name. Leave it as `comapeo` unless you have several archive servers. |
   | **db** | Your data warehouse. Usually already selected. |
   | **attachment_root** | Where files are saved. Leave the default. |

3. Run the script once, then [schedule it](/reference/gc-toolkit/gc-scripts-hub/triggers/#scheduling), for example every hour.

[From CoMapeo to Explorer](/reference/common-workflows/from-comapeo-to-explorer/) walks through the whole setup, including the GC Explorer view.

### Check that everything synced

Each run reports how many projects it found, how many observations it imported for each, how many of those observations are new, and any attachments it couldn't download. Missing attachments usually mean a photo or recording hasn't reached the archive server yet. See [Verify CoMapeo sync](/reference/common-workflows/monitoring-and-analysis/verify-comapeo-sync/).

### Get a WhatsApp message when new observations arrive {#notify}

The **CoMapeo: Fetch Observations and Notify** flow (`f/flows/comapeo_pull_notify`) fetches from the archive server like the script above, then sends a WhatsApp message through [Twilio](/reference/gc-toolkit/externally-hosted/twilio/) when new observations were written for one project:

> NOTIFICATION:
>
> 3 new observations were written to *comapeo_forest_patrol_observations*. Categories: Camp, Water Source. View them here: https://explorer.yourcommunity.guardianconnector.net/map/comapeo_forest_patrol_observations
>
> [Sent by Conservation Metrics, Inc.]

An observation counts as new the first time it reaches Guardian Connector. Observations that are fetched again, edited, or deleted don't trigger a message.

To set it up, schedule the flow **instead of** the fetch script, so the data isn't fetched twice. Fill in the same fields as for the script, plus:

| Field | What to enter |
| --- | --- |
| **comapeo_project_name** | The project to send messages about, as it is named in CoMapeo. For more than one project, set up one flow per project. |
| **category** | Optional. Only send a message when there are new observations in this category, such as `Threat`. Leave empty for every category. |
| **language** | The language of the message: English, Español, Português, Nederlands, Swahili, or Thai. |
| **instance_slug** | Your community's name in the Guardian Connector web address, used for the GC Explorer link. Without it, the message has no link. |
| **twilio_message_template** | The Twilio Resource for dataset update messages. This is not the same Resource as for change detection alerts. See [Twilio](/reference/gc-toolkit/externally-hosted/twilio/#new-records). |

No message is sent when there are no new observations. **Missing attachments don't stop the flow**: people are told about new observations right away, and the photos and audio follow on a later run. Because the run still succeeds, a failed run won't warn you about missing media. Check `attachments_failed` in the fetch step's result instead. See [Verify CoMapeo sync](/reference/common-workflows/monitoring-and-analysis/verify-comapeo-sync/).

## 📤 Post alerts {#post-alerts}

This script reads change detection alerts from a Guardian Connector dataset and posts them to one or more projects on the archive server. When people sync with the archive server, the alerts appear in CoMapeo, so they can see where changes were detected and visit them, even offline.

Each run only posts alerts that aren't already on the server, so it is safe to run on a schedule.

### Set it up in Windmill

Open **CoMapeo: Post Alerts** (`f/connectors/comapeo/comapeo_alerts`) and fill in:

| Field | What to enter |
| --- | --- |
| **db** | Your data warehouse. Usually already selected. |
| **Dataset** | The alerts dataset, for example one created by the [Proprietary alerts](/reference/gc-toolkit/gc-scripts-hub/connectors/proprietary-alerts/) or [Global Nature Watch](/reference/gc-toolkit/gc-scripts-hub/connectors/global-nature-watch/) connector. |
| **comapeo** | The **comapeo_server** Resource. |
| **comapeo_projects** | The IDs of the CoMapeo projects that should receive the alerts. |

For proprietary alerts, the **Alerts: Download, Post, and Notify** flow runs this script for you after each fetch. See [Proprietary alerts](/reference/gc-toolkit/gc-scripts-hub/connectors/proprietary-alerts/#flow).

## ⚠️ Limits to know about

- **All projects, unless you exclude them.** New projects on the archive server are fetched automatically. Add training and test projects to the blocklist.
- **Photos and audio only arrive once they reach the archive server.** If a device hasn't finished syncing its media, the observation arrives without them. A later run picks them up.
- **WhatsApp messages cover one project per flow.** The fetch still copies every project, but the notify flow only sends messages about the project you name.

## 🧰 Troubleshooting

- **The run fails with a `401` or `403` error.** The access token in the Resource is wrong.
- **A project is missing.** The archive server hasn't been added to that project, or the project is in the blocklist.
- **Observations are missing photos.** See [Check that everything synced](#check-that-everything-synced).

For anything else, contact us at [guardianconnector@conservationmetrics.com](mailto:guardianconnector@conservationmetrics.com) or [open an issue on GitHub](https://github.com/ConservationMetrics/gc-scripts-hub/issues).

## Related documentation

- [CoMapeo in Guardian Connector](/reference/core-integrations/comapeo/)
- [From CoMapeo to Explorer](/reference/common-workflows/from-comapeo-to-explorer/)
- [Verify CoMapeo sync](/reference/common-workflows/monitoring-and-analysis/verify-comapeo-sync/)
- [Use change detection alerts in Guardian Connector](/reference/common-workflows/remote-sensing/)

## 📚 Further reading

- [CoMapeo website](https://comapeo.app/)
- [Connector source code and technical README](https://github.com/ConservationMetrics/gc-scripts-hub/tree/main/f/connectors/comapeo)
