---
sidebar_position: 2
slug: /reference/common-workflows/from-survey123-to-superset
tags: [itu-3, opu, tsp]
---

import ParamText from '@site/src/components/ParamText';
import ParamLink from '@site/src/components/ParamLink';

# From Survey123 to Superset

This document describes how to download form submission data from **ArcGIS Survey123** and visualize the data in **Superset** in **Guardian Connector**.
The goal is to preserve your survey data, and to visualize it through dashboards. This is useful for monitoring ongoing surveys and creating clear visualizations for completed ones.

This is the parallel workflow to [From KoboToolbox to Superset](/reference/common-workflows/from-kobotoolbox-to-superset/) — the same schedule → warehouse → visualization pattern, with a different linkage setup.

The workflow involves the following tools:

- **Survey123 / [ArcGIS Online](https://www.arcgis.com/)** – The survey collection tool. Each Survey123 survey writes to a hosted feature layer, which is what Guardian Connector reads.
- **[Windmill](/reference/gc-toolkit/gc-scripts-hub/)** – Handles data ingestion and processing, transferring it from ArcGIS Online to the data warehouse.
- **PostgreSQL** – The database where Guardian Connector stores and makes your data available for analysis.
- **[Superset](/reference/gc-toolkit/superset/)** – The visualization tool used to create dashboards and charts based on the stored data.

:::info Why bring Survey123 data into Superset?

Sharing an ArcGIS dashboard or item with people outside your ArcGIS organization without requiring ArcGIS logins requires public sharing. For territorial data that should stay under community control, that is often not acceptable.

Keeping a copy in your Guardian Connector warehouse and visualizing it in Superset — which is private to your instance and login-required — lets you share dashboards with chosen stakeholders without making the underlying ArcGIS items public.

See [Data Sharing Protocols Grounded in Indigenous Data Sovereignty](/guides/data-sovereignty/guide-data-sovereignty-and-protocols/) and the [CARE Principles for Indigenous Data Governance](https://www.gida-global.org/care).

:::

## 1. Data Collection: Survey123

### One time setup

You only need to do this once per ArcGIS account — you won't have to repeat this for each survey that account can access.

1. **Choose which ArcGIS account Guardian Connector will use**

   Ideally, use a dedicated service account (for example, `guardian-connector-puller`) rather than someone's personal account, and keep its credentials safe. You may not be able to create one — for example, if your ArcGIS organization restricts who can invite members — in which case use an existing account that already has access to the surveys.

   Be aware of what this choice implies: Guardian Connector authenticates as that account, so it can query everything that account can access — not just the single survey you link in Section 2. That is practical, since one setup can sync multiple surveys, but keep track of it for access auditing: note whose account is connected, share with it only the surveys you intend to sync, and rotate or revoke the stored credentials if that person changes roles or leaves.

2. **Share your survey's feature layer with that account**

   In ArcGIS Online, open the survey's hosted feature layer view and share it with the Guardian Connector account (or with a group that account belongs to). The account needs permission to query the layer. See Esri's documentation on [sharing items](https://doc.arcgis.com/en/arcgis-online/share-maps/share-items.htm).

3. **Set Windmill variables for ArcGIS**

   Windmill will be used to fetch the data from ArcGIS Online, and store the data in your data warehouse.

   You will need to share the following information with your **Windmill [Admin](/reference/gc-toolkit/gc-scripts-hub/user-roles/#administrator)**:
   - Your ArcGIS username
   - Your ArcGIS password

:::info

### For Windmill Admins only

If you are a **Windmill [Admin](/reference/gc-toolkit/gc-scripts-hub/user-roles/#administrator)**, you will use this data to set up the account in Windmill.

This is done by creating a **Resource** within Windmill that stores the information needed to access your ArcGIS account. In order to set it up, you need to:
1. Access your Windmill instance, as described below in [Data Processing: Windmill](#2-data-processing-windmill).
2. Go to the **Resources** section in the left tab menu.
3. Create a new Resource with the `+ New Resource` button in the top right corner of the page and add the following information in the form:

   | Parameter | Value |
   |------------|-------------|
   | **Resource type** | ArcGIS account (`arcgis_account`) |
   | **Path** | `f/connectors/arcgis` (or a sub-path per account, e.g. `f/connectors/arcgis/my-org`) |
   | **Description** | Optional detailed explanation |
   | **username** | The ArcGIS username |
   | **password** | The ArcGIS password |

:::

### Data Collection workflow

Do this once per Survey123 survey you want to sync.

1. **Create your Survey123 survey**

   Follow Esri's Survey123 documentation to author and publish your survey. Publishing creates a hosted feature layer in ArcGIS Online that holds the submissions.

2. **Find the feature layer URL**

   In ArcGIS Online, go to **Content**, open the survey's feature layer (the item whose type is *Feature Layer*, not the form item itself), and copy the **URL** from the item details page — for example:

   ```
   https://services.arcgis.com/EXAMPLEorg123/arcgis/rest/services/my_survey/FeatureServer
   ```

   Use the base `.../FeatureServer` URL without a layer index. The connector script appends `/0/query` itself using the [Query Feature Service / Layer](https://developers.arcgis.com/rest/services-reference/enterprise/query-feature-service-layer/) endpoint.

Once you have this information, continue to the Windmill configuration.

## 2. Data Processing: Windmill

Access your Windmill instance at:

**<ParamLink template="https://windmill.{alias}.guardianconnector.net/" paramName="alias" defaultValue="alias">https://windmill.<ParamText paramName="alias" defaultValue="alias" />.guardianconnector.net/</ParamLink>**

### Create a new schedule

Configure a new schedule with the following parameters:

| Parameter | Description |
|------------|-------------|
| **Summary** | Short description of the task |
| **Path** | `/f/connectors/arcgis/...` |
| **Description** | Optional detailed explanation |
| **Schedule** | How often the task should run (you can use the "Simplified Builder" UI to easily set the schedule) |
| **Runnable** | Choose **Script**, then select `f/connectors/arcgis/arcgis_feature_layer` (summary: *ArcGIS: Download Feature Layer (i.e. Survey123)*) |
| **arcgis_account** | The username + password pair already set up by your Windmill admin |
| **feature_layer_url** | Your `.../FeatureServer` URL from Section 1 |
| **db** | The PostgreSQL warehouse connection |
| **Dataset** | Either enter a new dataset name (`db_table_name`) or choose an existing one (`existing_db_table_name`) |
| **attachment_root** | Where Survey123 attachments (photos, audio) are stored; default `/persistent-storage/datalake`, files land under `{db_table_name}/attachments/` |

:::tip

If you use a dataset name that already exists, new data updates that table.
To avoid conflicts, we recommend using your survey title as a base for your naming scheme, and respecting these naming conventions:
- must begin with a letter
- can include letters, underscore, digits or the dollar sign ($)
- its maximum length is 54 characters (also used as the datalake subdirectory name)

:::

:::info

There are some conventions that we found are useful to keep your Windmill instance tidy:
- **Summary**: `ArcGIS: surveyTitle`, where surveyTitle is the title of the Survey123 survey.
- **Path**: `/f/connectors/arcgis/surveyTitle`, same surveyTitle as in the Summary

:::

Once saved, you’ll see your schedule in the **Schedules** page.

### Test your schedule

1. Open the **Schedules** page and locate your new schedule (use the search bar if needed).
2. You’ll see:
   - A **chart of previous runs** (green = success, red = error)
   - A **list of runs** with detailed logs
   - A **More options** menu with a `Run now` button
3. Click **Run now** to manually test the schedule.
   - A notification will appear confirming that the run was scheduled.
   - Click **Go to run page** to view progress and logs.

Once the scheduled script has run successfully, your data will be available in the Guardian Connector PostgreSQL database, and attachments (if any) under your datalake path.

## 3. Data Visualization: Superset

Access your Superset instance at:

**<ParamLink template="https://superset.{alias}.guardianconnector.net/" paramName="alias" defaultValue="alias">https://superset.<ParamText paramName="alias" defaultValue="alias" />.guardianconnector.net/</ParamLink>**

After logging in, you can create **Datasets**, **Charts**, and **Dashboards** using the `+` button on the top-right corner.

### Create a Dataset

1. Click the `+` button → **Data** → **Create dataset**
2. Choose:
   - **Database:** `Warehouse`
   - **Schema:** `public`
   - **Table:** the same name as your dataset / `db_table_name` in Windmill
3. Superset will display the table columns so you can confirm your selection.
4. If correct, click **CREATE DATASET AND CREATE CHART**.

You’ll be redirected to the chart creation screen.

### Create a Chart

1. From the Superset homepage, click the `+` button → **Chart**.
2. Choose a dataset (the one you just created).
3. Select a chart type — for example, **Big Number**.
4. Click **CREATE NEW CHART**.

In the chart editor:

- **Name:** Choose how the chart will appear in listings.
- **Metric:** Defines what data the chart displays.
  For a Big Number chart, use the `COUNT(*)` metric by dragging it from *Chart source* to *Metric* in the **DATA** section.

You can further customize your chart in the **DATA** and **CUSTOMIZE** tabs.
When done, click **CREATE CHART**, then **SAVE** in the top-right corner.

### Create a Dashboard

1. Click the `+` button → **Dashboard**.
2. You’ll see an empty canvas where you can add charts and layout elements.
3. Drag charts from the right pane into the dashboard canvas.
4. Adjust their position and size as needed.
5. Give your dashboard a name (top-left corner) and click **SAVE** (top-right).

By default, the dashboard is saved as a **draft**.
To publish it for your team:

- Click the **Draft** label next to the title → it changes to **Published**.
- The dashboard will now appear under **Dashboards** in your Superset instance.

:::tip

For more details on how to create charts and dashboards, you can refer to the [specific Superset documentation](/reference/gc-toolkit/superset/).
:::

---

✅ **You’ve completed the full workflow!**

Your survey data now flows automatically from Survey123 → Windmill → PostgreSQL → Superset, ready for visualization and analysis — without making your ArcGIS items public.

## Related

- [From KoboToolbox to Superset](/reference/common-workflows/from-kobotoolbox-to-superset/) — same pattern with KoboToolbox linkage (API key + form ID)
- [Import from third-party platforms](/reference/common-workflows/getting-data-in/import-from-third-party-platforms/) — overview of other connectors (GBIF, iNaturalist, ArcGIS, and more)
- [Create dashboards for stakeholders](/reference/common-workflows/sharing-and-presenting/dashboards-for-stakeholders/) — presenting Superset and Explorer views
- [GC Scripts Hub — Data Connectors](/reference/gc-toolkit/gc-scripts-hub/#-data-connectors) — full connector list, including ArcGIS
