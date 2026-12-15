---
sidebar_position: 12
tags: [itu-3, opu, tsp]
---

import ConnectorFacts from '@site/src/components/ConnectorFacts';

# KoboToolbox

[KoboToolbox](https://www.kobotoolbox.org/) is one of the most widely used tools for field surveys, and one of Guardian Connector's [core integrations](/reference/core-integrations/kobotoolbox/). The KoboToolbox connector copies the submissions from one form into your Guardian Connector data warehouse, together with photos and other attachments and the form's labels in every language it was translated into. Once it is set up, new submissions arrive on a schedule, or as soon as they are sent from the field.

<ConnectorFacts id="kobotoolbox" />

## 📦 What you'll get

**A table with one row per submission.** Each form question becomes a column, named after the question's **name** in the form (not its label). Questions inside a group are named question first, then group: `village_name` in the group `location` becomes `village_name__location`. The connector also adds:

- `g__type` and `g__coordinates`: the submission's location as a map point, so the table can be shown on a map. KoboToolbox takes this location from the form's first geopoint question.
- `dataset_name`: the form's title.
- `data_source`: always `KoboToolbox`.
- `form_translations`: the languages the form was translated into, if any.

**Repeat groups and matrix questions are spread across numbered columns.** If a household form has a repeat group of members, the first member's name goes in `member_name__1__household_members`, the second in `member_name__2__household_members`, and so on. This keeps every answer in its own cell, so you can filter and chart it. A submission with five members uses five sets of columns; one with two members leaves the rest empty.

**A `__labels` table with the form's labels in each language.** For a form whose dataset is named `household_survey`, this table is `household_survey__labels`. It has one row per question label and per choice label, per language. Use it to show answers in another language, or to show a choice's label (`Forest`) instead of its stored value (`forest_01`). To look up a choice label, match on both the question name and the choice name, because two questions can reuse the same choice values.

**Files in File Browser**, in a folder named after the dataset:

- `attachments/`: photos, audio, video and other files attached to submissions.
- A CSV copy of the submissions, as last downloaded.
- `<dataset>_metadata.json`: the full form definition from KoboToolbox, kept so the form can be understood later even if the KoboToolbox project is gone.

## ✅ Before you start

You need:

- **A KoboToolbox account that can see the form's submissions.** Guardian Connector uses this account to download the data. It's best to use one account for Guardian Connector and share each project with it, rather than a person's own account. [From KoboToolbox to Superset](/reference/common-workflows/from-kobotoolbox-to-superset/#one-time-setup) walks through this.
- **The account's API key.** In KoboToolbox, go to **Account Settings → Security**, then click **Display** next to **API Key**.
- **The server address** the account is on, for example `https://kf.kobotoolbox.org` or `https://eu.kobotoolbox.org`.
- **The form ID.** Open the form in KoboToolbox and copy the ID from the address bar. In `https://kf.kobotoolbox.org/#/forms/a26w95BYpDoxBJbxDAaSbH/summary`, the form ID is `a26w95BYpDoxBJbxDAaSbH`.

:::warning Keep the API key private
The API key gives full access to every project the account can see. Share it only with your Windmill Admin, who stores it as a Resource.
:::

## 🛠️ Set it up in Windmill

### 1. Store the account as a Resource (Admin, once per account)

A Windmill [Admin](/reference/gc-toolkit/gc-scripts-hub/user-roles/#administrator) goes to **Resources**, clicks **+ New Resource**, chooses the **kobotoolbox** resource type, and fills in:

| Field | Value |
| --- | --- |
| **server_url** | The server address, such as `https://kf.kobotoolbox.org` |
| **api_key** | The account's API key |

Every KoboToolbox form on that account can reuse this Resource.

### 2. Fill in the script

Open **KoboToolbox: Fetch Survey Responses** (`f/connectors/kobotoolbox/kobotoolbox_responses`) and fill in:

| Field | What to enter |
| --- | --- |
| **kobotoolbox** | The Resource from step 1. |
| **form_id** | The form ID. |
| **db** | Your data warehouse. Usually already selected. |
| **Dataset** | **Enter dataset name** to create a new dataset (up to 54 characters), or **Use existing dataset** to keep adding to one. |
| **attachment_root** | Where files are saved. Leave the default. |

Run the script once, then open the run to check its logs. A successful run ends with a line saying the responses were written to the dataset's table.

### 3. Keep it up to date

- **On a schedule.** Create a schedule for the script, for example every hour or every night. See [Scheduling](/reference/gc-toolkit/gc-scripts-hub/triggers/#scheduling), and the naming tips in [From KoboToolbox to Superset](/reference/common-workflows/from-kobotoolbox-to-superset/#create-a-new-schedule).
- **In real time.** KoboToolbox can send each new submission to Windmill as soon as it arrives. See [Real-time syncing with KoboToolbox webhooks](/reference/gc-toolkit/gc-scripts-hub/triggers/#real-time-syncing-with-kobotoolbox-webhooks).

:::tip Use a schedule even with a webhook
If KoboToolbox or Windmill is briefly offline, a webhook delivery can be missed. A daily schedule alongside the webhook picks up anything that was missed.
:::

## 🗺️ See your data

- **[GC Explorer](/reference/gc-toolkit/gc-explorer/):** add the table to a view. Use the **Map** view for submissions with a location, and the **Gallery** view to browse photos.
- **[Superset](/reference/gc-toolkit/superset/):** create a dataset from the table to build charts and dashboards. See [From KoboToolbox to Superset](/reference/common-workflows/from-kobotoolbox-to-superset/).

## ⚠️ Limits to know about

- **Each run downloads every submission.** Submissions that were edited in KoboToolbox are updated in Guardian Connector. Photos and other attachments that were already downloaded are skipped. For a form with many thousands of submissions, each run takes longer, so choose a schedule that leaves time for the run to finish.
- **Deleted submissions are not removed.** If you delete a submission in KoboToolbox, it stays in Guardian Connector until you delete it there.
- **One point per submission.** Only the location KoboToolbox reports for the submission becomes a map point. Answers to other geopoint, geotrace (line) or geoshape (area) questions are kept as text in their own columns, not drawn on the map.
- **One form per dataset.** To bring in several forms, set up the script once per form, each with its own dataset.

## 🧰 Troubleshooting

- **The run fails with a `401` or `403` error.** The API key is wrong, or the account can't see this form. Check the key in the Resource, and check that the form is shared with the account.
- **The run succeeds but no table appears.** The form has no submissions yet. The log says that no submissions were returned and nothing was written.
- **Webhook submissions don't arrive.** In KoboToolbox, open the form's **Settings → REST Services** and check the delivery log for errors. In Windmill, check the script's **Runs** for failed runs.
- **A submission is missing from the map.** It has no location, or its location question was skipped. It is still in the table.

For anything else, contact us at [guardianconnector@conservationmetrics.com](mailto:guardianconnector@conservationmetrics.com) or [open an issue on GitHub](https://github.com/ConservationMetrics/gc-scripts-hub/issues).

## Related documentation

- [KoboToolbox in Guardian Connector](/reference/core-integrations/kobotoolbox/): why we integrate with KoboToolbox, survey design, templates, and best practices
- [From KoboToolbox to Superset](/reference/common-workflows/from-kobotoolbox-to-superset/): an end-to-end walkthrough
- [ODK connector](/reference/gc-toolkit/gc-scripts-hub/connectors/odk/): for forms on ODK Central
- [Dataset Importer](/reference/gc-toolkit/gc-scripts-hub/dataset-importer/): for a KoboToolbox export file when the project is no longer available

## 📚 Further reading

- [KoboToolbox API documentation](https://support.kobotoolbox.org/api.html)
- [KoboToolbox REST Services](https://support.kobotoolbox.org/rest_services.html)
- [Connector source code and technical README](https://github.com/ConservationMetrics/gc-scripts-hub/tree/main/f/connectors/kobotoolbox)
