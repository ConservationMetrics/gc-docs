---
sidebar_position: 14
tags: [itu-3, opu, tsp]
---

import ConnectorFacts from '@site/src/components/ConnectorFacts';

# ODK

[ODK](https://getodk.org/) is an open-source set of tools for building forms and collecting survey data in the field, often offline, with the ODK Collect app. Submissions are stored on an **ODK Central** server, either one your organization runs or one hosted by ODK. The ODK connector copies the submissions from one form on ODK Central into your Guardian Connector data warehouse, along with photos and other attachments.

ODK and [KoboToolbox](/reference/gc-toolkit/gc-scripts-hub/connectors/kobotoolbox/) use the same form standard (XLSForm), so if you are choosing between them, [KoboToolbox or ODK?](/reference/core-integrations/kobotoolbox/#kobotoolbox-or-odk) may help. The two connectors work in much the same way, but the ODK connector does less with the form's structure. See [Limits to know about](#limits).

<ConnectorFacts id="odk" />

## 📦 What you'll get

**A table with one row per submission.** Each form question becomes a column named after the question's **name** in the form. The connector also adds:

- `g__type` and `g__coordinates`: the submission's location as a map point, taken from a geopoint question named `location`. If the form has no question with that name, the table has no map points.
- `dataset_name`: the form ID.
- `data_source`: always `ODK`.

**Files in File Browser**, in a folder named after the dataset:

- `attachments/`: photos, audio, video and other files attached to submissions.
- A CSV copy of the submissions, as last downloaded.

## ✅ Before you start

You need:

- **An ODK Central account that can see the form's submissions.** It's best to create a separate **Web User** for Guardian Connector and give it the **Project Viewer** role on the project, rather than use a person's own account. The connector only reads data, so it doesn't need more than that.
- **The server address**, for example `https://central.example.org`.
- **The project ID.** Open the project in ODK Central and copy the number from the address bar. In `https://central.example.org/#/projects/3/forms/household_survey/submissions`, the project ID is `3`.
- **The form ID.** In the same address, the form ID is `household_survey`. It is the `form_id` from the form's XLSForm settings sheet, and ODK Central shows it on the form's overview page.

## 🛠️ Set it up in Windmill

### 1. Store the account as a Resource (Admin, once per project)

A Windmill [Admin](/reference/gc-toolkit/gc-scripts-hub/user-roles/#administrator) goes to **Resources**, clicks **+ New Resource**, chooses the **odk** resource type, and fills in:

| Field | Value |
| --- | --- |
| **base_url** | The server address |
| **username** | The Web User's email address |
| **password** | The Web User's password |
| **default_project_id** | The project ID |

The project ID is part of the Resource, so a form in a different project needs its own Resource.

### 2. Fill in the script

Open **ODK: Fetch Survey Responses** (`f/connectors/odk/odk_responses`) and fill in:

| Field | What to enter |
| --- | --- |
| **odk** | The Resource from step 1. |
| **form_id** | The form ID. |
| **db** | Your data warehouse. Usually already selected. |
| **Dataset** | **Enter dataset name** to create a new dataset (up to 54 characters), or **Use existing dataset** to keep adding to one. |
| **attachment_root** | Where files are saved. Leave the default. |

Run the script once, then open the run to check its logs. A successful run ends with a line saying the responses were written to the dataset's table.

### 3. Keep it up to date

Create a schedule for the script, for example every hour or every night. See [Scheduling](/reference/gc-toolkit/gc-scripts-hub/triggers/#scheduling).

## 🗺️ See your data

- **[GC Explorer](/reference/gc-toolkit/gc-explorer/):** add the table to a view. Use the **Map** view if the form has a `location` question, and the **Gallery** view to browse photos.
- **[Superset](/reference/gc-toolkit/superset/):** create a dataset from the table to build charts and dashboards.

## ⚠️ Limits to know about {#limits}

- **Repeat groups are not imported yet.** Answers inside a repeat group, such as one row per household member, don't appear in the table. The [KoboToolbox connector](/reference/gc-toolkit/gc-scripts-hub/connectors/kobotoolbox/) does handle them. If repeat groups matter for your project, let us know.
- **No translations table.** Unlike the KoboToolbox connector, the ODK connector does not save the form's labels or translations, so the table shows choice values (`forest_01`) rather than their labels (`Forest`). Keep a copy of your XLSForm to look labels up.
- **Only a question named `location` becomes a map point.** If your form's geopoint question has another name, or sits inside a group, the submissions are imported without map points. Rename the question to `location` in a new version of the form if you want them on the map.
- **Each run downloads every submission.** Edited submissions are updated, and attachments that were already downloaded are skipped. Large forms take longer to run.
- **Deleted submissions are not removed.** If you delete a submission in ODK Central, it stays in Guardian Connector until you delete it there.

## 🧰 Troubleshooting

- **The run fails with a `401` error.** The username or password in the Resource is wrong.
- **The run fails with a `403` or `404` error.** The Web User doesn't have a role on this project, the project ID is wrong, or the form ID is wrong. Form IDs are case-sensitive.
- **The run succeeds but no table appears.** The form has no submissions yet. The log says that no submissions were returned and nothing was written.
- **Submissions are missing from the map.** See the `location` limit above.

For anything else, contact us at [guardianconnector@conservationmetrics.com](mailto:guardianconnector@conservationmetrics.com) or [open an issue on GitHub](https://github.com/ConservationMetrics/gc-scripts-hub/issues).

## Related documentation

- [KoboToolbox connector](/reference/gc-toolkit/gc-scripts-hub/connectors/kobotoolbox/)
- [Dataset Importer](/reference/gc-toolkit/gc-scripts-hub/dataset-importer/): for an ODK export file when the server is no longer available
- [Compare field data collection apps](/reference/common-workflows/compare-field-data-collection-apps/)

## 📚 Further reading

- [ODK Central documentation](https://docs.getodk.org/central-intro/)
- [ODK Central user roles](https://docs.getodk.org/central-users/)
- [pyODK](https://getodk.github.io/pyodk/), the library the connector uses
- [Connector source code](https://github.com/ConservationMetrics/gc-scripts-hub/tree/main/f/connectors/odk)
