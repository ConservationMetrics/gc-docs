---
sidebar_position: 1
slug: /reference/common-workflows/from-kobotoolbox-to-superset
tags: [itu-3, opu, tsp]
---

import ParamText from '@site/src/components/ParamText';
import ParamLink from '@site/src/components/ParamLink';

# From KoboToolbox to Superset

This document describes how to download form submission data from **KoboToolbox** and visualize the data in **Superset**, using **Windmill** and the **PostgreSQL** data warehouse included in **Guardian Connector**.  
The goal is to preserve your survey data, and to visualize it through dashboards. This is useful for monitoring ongoing surveys and creating clear visualizations for completed ones.

The workflow involves the following tools:

- **[KoboToolbox](/reference/core-integrations/kobotoolbox/)** – The survey collection tool. (Similar workflows can be adapted for other survey collection tools such as ODK or Survey123, but here we’ll focus on KoboToolbox.)
- **[Windmill](/reference/gc-toolkit/gc-scripts-hub/)** – Handles data ingestion and processing, transferring it from KoboToolbox to the data warehouse.  
- **PostgreSQL** – The database where Guardian Connector stores and makes your data available for analysis.  
- **[Superset](/reference/gc-toolkit/superset/)** – The visualization tool used to create dashboards and charts based on the stored data.

## 1. Data Collection: KoboToolbox

### One time setup

You only need to do this once per KoboToolbox account -- you won't have to repeat this for each project you create within the account.

1. **Create a KoboToolbox account**  

   If you don’t have one yet, follow the official KoboToolbox documentation to [create an account](https://support.kobotoolbox.org/quick_start.html#creating-an-account-and-signing-in).

:::info

Make sure you create a Kobotoolbox account that you want to use for your Guardian Connector instance, as Guardian Connector will have access to all of the projects on the account. Additionally, make sure you keep the account credentials safe.

:::
   

2. **Set Windmill variables for KoboToolbox**

Windmill will be used to fetch the data from Kobotoolbox, and store the data in your data warehouse.

   You will need to share the following information with your **Windmill [Admin](/reference/gc-toolkit/gc-scripts-hub/user-roles/#administrator)**:
   - Your KoboToolbox server: Either `kc.kobotoolbox.org` or `kf.kobotoolbox.org` .
   - Your account API Key: You can find this in `Account Settings` → `Security` tab → `API Key`, and pressing the `DISPLAY` button to the right of that label.

:::info


### For Windmill Admins only

If you are a **Windmill [Admin](/reference/gc-toolkit/gc-scripts-hub/user-roles/#administrator)**, you will use this data to to set up the account in Windmill.

This is done by creating a **Resource** within Windmill that stores the information needed to access to your KoboToolbox account.

In order to set it up, you need to:
1. Access your Windmill instance, as described below in [Data Processing: Windmill](#2-data-processing-windmill).
2. Go to the **Resources** section in the left tab menu.
3. Create a new Resource with the `+ New Resource` button in the top right corner of the page and add the following information in the form:
   

   | Parameter | Value |
   |------------|-------------|
   | **Resource type**|  KoboToolbox |
   | **Path** | `f/connectors/kobotoolbox` |
   | **Description** | Optional detailed explanation |
   | **server_url** | `https://kf.kobotoolbox.org` or `https://kc.kobotoolbox.org` |
   | **api_key** | The obtained API Key|

:::

### Data Collection workflow

1. **Create a KoboToolbox project**  
   
   Follow the KoboToolbox instructions to [create a project](https://support.kobotoolbox.org/quick_start.html#creating-your-first-project).

2. **Add the account to be used with Guardian Connector**  

In case the owner of the project is not the same as the account used for Guardian Connector defined in the setup, add it to the KoboToolbox project. (See the [documentation to sharing projects](https://support.kobotoolbox.org/managing_permissions.html)).
Make sure you provide it with `Manage project` permissions in order for it to be able to pull the data.
This account will be used by Guardian Connector to download your data.

3. **Gather project details**  

   You’ll need the following information in the next step:
   - **KoboToolbox instance**: either `kf.kobotoolbox.org` or `kc.kobotoolbox.org`
   - **Project ID**: You can find the Project ID in the URL of your KoboToolbox project's Summary page.
   For example, for a URL like `https://kf.kobotoolbox.org/#/forms/a26w95BYpDoxBJbxDAaSbH/summary`, the Project ID is found in between "forms/" and "/summary". In this case it would be: `a26w95BYpDoxBJbxDAaSbH`

Once you have this information, continue to the Windmill configuration.

## 2. Data Processing: Windmill

Access your Windmill instance at:

**<ParamLink template="https://windmill.{alias}.guardianconnector.net/" paramName="alias" defaultValue="alias">{"https://windmill."}<ParamText paramName="alias" defaultValue="alias" />.guardianconnector.net/</ParamLink>**

In Windmill, **Schedules** are automated tasks that run at specific intervals — for example, regularly fetching new data from KoboToolbox.

### Create a new schedule

Configure a new schedule with the following parameters:

| Parameter | Description |
|------------|-------------|
| **Summary** | Short description of the task |
| **Path** | `/f/connectors/kobotoolbox/...` |
| **Description** | Optional detailed explanation |
| **Schedule** | How often the task should run (you can use the "Simplified Builder" UI to easily set the schedule) |
| **Runnable** | Choose **Script**, then select `f/connectors/kobotoolbox/kobotoolbox_responses` |
| **kobotoolbox** | A server and API key pair already set up by your Windmill admin |
| **form_id** | Your Kobo form ID |
| **db_table_name** | The database table name for the imported data |

:::tip

If you use a `db_table_name` that already exists, new rows and columns will be appended to that table.  
To avoid conflicts, we recommend using your formTitle as a base for your naming scheme, and respecting these nameing conventions:
- must begin with a letter
- can include letters, underscore, digits or the dollar sign ($)
- it's maximum length is 63 characters

:::

:::info

There are some conventions that we found are useful to keep your Windmill instance tidy:
- **Summary**: `Kobotoolbox: formTitle`, where formTitle is the title of the KoboToolbox Form.
- **Path**: `/f/connectors/kobotoolbox/formTitle`, same formTitle as in the Summary
- **Schedule**: you can use the `simplified builder` button, it makes it easy to write the schedule config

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

Once the scheduled script has run successfully, your data will be available in the Guardian Connector PostgreSQL database.

## 3. Data Visualization: Superset

Access your Superset instance at:

**<ParamLink template="https://superset.{alias}.guardianconnector.net/" paramName="alias" defaultValue="alias">{"https://superset."}<ParamText paramName="alias" defaultValue="alias" />.guardianconnector.net/</ParamLink>**

After logging in, create a **Dataset** on your synced table (`Warehouse` database, `public` schema, your `db_table_name` from Windmill), then build **Charts** and a **Dashboard** from it and publish the dashboard for your team.

For step-by-step instructions, see the [official Apache Superset documentation](https://superset.apache.org/docs/intro/) and [Useful Superset Charts and Visualizations](/reference/gc-toolkit/superset/charts/).

---

✅ **You’ve completed the full workflow!**
  
Your survey data now flows automatically from KoboToolbox → Windmill → PostgreSQL → Superset, ready for visualization and analysis.

:::note Changing a form that is already live
Form field names become warehouse table columns that Superset datasets and charts depend on. Before you rename, delete, or change the type of a question on a collecting form, see [Update live forms without breaking existing data](/reference/common-workflows/update-live-forms/).
:::
