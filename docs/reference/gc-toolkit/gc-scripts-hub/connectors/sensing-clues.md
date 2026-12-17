---
sidebar_position: 16
tags: [itu-3, opu, tsp]
---

import ConnectorFacts from '@site/src/components/ConnectorFacts';

# Sensing Clues

[Sensing Clues](https://sensingclues.org/) is a wildlife and ranger monitoring platform. Rangers and community members record observations in the **Cluey** app, and the observations are stored in Sensing Clues, tagged with concepts such as species and activities. They can be viewed in **Sensing Clues Central**, where CSV files can also be uploaded. The Sensing Clues connector copies the observations from one **group** (Sensing Clues' word for a project) into your Guardian Connector data warehouse.

<ConnectorFacts id="sensingclues" />

## 📦 What you'll get

- **A table with one row per observation**, as a map point. The species, activities and other concepts are listed in `conceptLabels`, and the answers to the observation's form are in their own columns.
- **Files in File Browser**, in a folder named after the dataset: the observations as Sensing Clues returned them, and as GeoJSON.

## ✅ Before you start

You need:

- **A Sensing Clues account**: the username and password you use for Cluey and Sensing Clues Central.
- **The group's identifier**, a number such as `1234`. In Cluey, open the **Groups** tab and select the group. In Sensing Clues Central, open **My Groups**, select the group, and look under **Group Information**.

## 🛠️ Set it up in Windmill

Open **Sensing Clues: Fetch Observations** (`f/connectors/sensingclues/sensingclues_observations`) and fill in:

| Field | What to enter |
| --- | --- |
| **username** and **password** | The Sensing Clues account. |
| **group_identifier** | The group's identifier. |
| **date_from** and **date_until** | Optional. Only fetch observations between these dates, as `YYYY-MM-DD`. |
| **db** | Your data warehouse. Usually already selected. |
| **Dataset** | **Enter dataset name** to create a new dataset (up to 54 characters), or **Use existing dataset** to keep adding to one. |

Run it once, then [schedule it](/reference/gc-toolkit/gc-scripts-hub/triggers/#scheduling).

:::warning The password is a script field
The username and password are typed into the script rather than stored as a Resource, so anyone who can open the script or its schedule in Windmill can see them. Use an account made for Guardian Connector, not a person's own account.
:::

## ⚠️ Limits to know about

- **No photos.** Observations refer to photos by an ID that can't be downloaded yet. The IDs are kept in the table.
- **Observations only.** Tracks and map layers are not imported.

## 🧰 Troubleshooting

- **The run fails with a login error.** Check the username and password by logging in to Sensing Clues Central.
- **No observations.** Check the group identifier, the date range, and that the account is a member of the group.

For anything else, contact us at [guardianconnector@conservationmetrics.com](mailto:guardianconnector@conservationmetrics.com) or [open an issue on GitHub](https://github.com/ConservationMetrics/gc-scripts-hub/issues).

## 📚 Further reading

- [Sensing Clues](https://sensingclues.org/)
- [Cluey API documentation](https://sensingclues.freshdesk.com/support/solutions/articles/48001248536-cluey-api-documentation)
- [Connector source code and technical README](https://github.com/ConservationMetrics/gc-scripts-hub/tree/main/f/connectors/sensingclues)
