---
sidebar_position: 8
tags: [itu-3, opu, tsp]
---

import ConnectorFacts from '@site/src/components/ConnectorFacts';

# EpiCollect5

[EpiCollect5](https://five.epicollect.net/) is a free mobile and web app for building forms and collecting data, including locations, photos, audio and video, developed at the University of Oxford. Projects are hosted for free on EpiCollect5's own server. The EpiCollect5 connector copies a project's entries into your Guardian Connector data warehouse, along with their media.

<ConnectorFacts id="epicollect" />

## 📦 What you'll get

- **A table with one row per entry**, with the entry's location as a map point.
- **Files in File Browser**, in a folder named after the dataset:
  - `attachments/`: photos, audio and video attached to entries.
  - The project's details and logo.

## ✅ Before you start

You need:

- **The project slug**: the last part of the project's address. For `https://five.epicollect.net/project/forest-survey`, the slug is `forest-survey`. It is also on the project's **API** tab.
- **For a private project, a Client ID and Client Secret.** On the project's **Apps** page, create an app and copy both values. Public projects don't need them.

## 🛠️ Set it up in Windmill

Open **EpiCollect5: Fetch Survey Entries** (`f/connectors/epicollect/epicollect_pull`) and fill in:

| Field | What to enter |
| --- | --- |
| **project_slug** | The project slug. |
| **client_id** and **client_secret** | For a private project only. |
| **db** | Your data warehouse. Usually already selected. |
| **Dataset** | **Enter dataset name** to create a new dataset (up to 54 characters), or **Use existing dataset** to keep adding to one. |

Run it once, then [schedule it](/reference/gc-toolkit/gc-scripts-hub/triggers/#scheduling).

:::note The Client Secret is a script field
The Client ID and Secret only work for one project, so they are typed into the script rather than stored as a Resource. Anyone who can open the script or its schedule in Windmill can see them.
:::

## 🗺️ See your data

- **[GC Explorer](/reference/gc-toolkit/gc-explorer/):** use the **Map** view for entries and the **Gallery** view for photos.
- **[Superset](/reference/gc-toolkit/superset/):** build charts and dashboards from the table.

## 🧰 Troubleshooting

- **The run fails with a `401` or `403` error.** The project is private and the Client ID or Secret is missing or wrong.
- **The run fails with a `404` error.** The project slug is wrong.

For anything else, contact us at [guardianconnector@conservationmetrics.com](mailto:guardianconnector@conservationmetrics.com) or [open an issue on GitHub](https://github.com/ConservationMetrics/gc-scripts-hub/issues).

## Related documentation

- [Compare field data collection apps](/reference/common-workflows/compare-field-data-collection-apps/)

## 📚 Further reading

- [EpiCollect5 user guide](https://docs.epicollect.net/)
- [EpiCollect5 API documentation](https://developers.epicollect.net/)
- [Connector source code and technical README](https://github.com/ConservationMetrics/gc-scripts-hub/tree/main/f/connectors/epicollect)
