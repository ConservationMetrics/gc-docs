---
sidebar_position: 6
tags: [itu-3, opu, tsp]
---

import ConnectorFacts from '@site/src/components/ConnectorFacts';

# Earth Index

[Earth Index](https://earthindex.ai) is a search engine for satellite imagery, developed by [Earth Genome](https://earthgenome.org). You show it a few examples of what you are looking for, such as a mining pit, a new clearing, or an airstrip, and it finds places across a large area that look similar. You then mark the results as correct or not. The Earth Index connector copies the places found in an Earth Index project into Guardian Connector, so they can be mapped and checked next to your other data.

<ConnectorFacts id="earthindex" />

## 📦 What you'll get

- **A table with one row per place found**, as a map point, with the project's title. The table is named `earthindex_<project title>`.
- **The project's details**, saved in File Browser.

## ✅ Before you start

You need:

- **The project ID.** Open the project in Earth Index and copy it from the address bar: `https://app.earthindex.ai/project-view/<project ID>/...`
- **An API key.** In Earth Index, go to **Manage Account → API Keys** and create one.

## 🛠️ Set it up in Windmill

Open **Earth Index: Fetch Features from Project** (`f/connectors/earthindex/earthindex_pull`) and fill in:

| Field | What to enter |
| --- | --- |
| **api_key** | The API key. |
| **project_id** | The project ID. |
| **db_table_prefix** | The start of the table name. Leave it as `earthindex`. |
| **db** | Your data warehouse. Usually already selected. |

Run it once. If the project is still changing, [schedule it](/reference/gc-toolkit/gc-scripts-hub/triggers/#scheduling).

:::note The API key is a script field
The API key is typed into the script rather than stored as a Resource, so anyone who can open the script or its schedule in Windmill can see it.
:::

## ⚠️ Limits to know about

This connector is new, and Earth Index is still adding features.

- **Everything in the project comes in together.** Places you marked as correct, places you marked as wrong, and places not yet reviewed are all imported into one table. There is not yet a way to import only the places you confirmed.
- **One layer per project.** If a project has more than one layer, only one is imported.

## 📚 Further reading

- [Earth Index API guide](https://api.earthindex.dev/docs/index.html)
- [Connector source code and technical README](https://github.com/ConservationMetrics/gc-scripts-hub/tree/main/f/connectors/earthindex)
