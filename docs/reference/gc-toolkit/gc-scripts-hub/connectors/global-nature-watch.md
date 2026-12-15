---
sidebar_position: 10
tags: [itu-3, opu, tsp]
---

import ConnectorFacts from '@site/src/components/ConnectorFacts';

# Global Nature Watch

[Global Nature Watch](https://www.globalforestwatch.org/), formerly **Global Forest Watch**, publishes near-real-time alerts about changes to the land, made from satellite imagery: forest loss, vegetation disturbance, and fires. The Global Nature Watch connector downloads the alerts for your territory into Guardian Connector, where you can review them on the GC Explorer **Alerts Dashboard**, send them to CoMapeo, or announce them on WhatsApp.

For many communities this is the quickest way to start monitoring with satellite data, because the alerts are free, cover most of the world, and are updated every day or every week.

:::note Older names
The script, its folder, and the API still use the old name: you'll see `gfw` and `globalforestwatch` in Windmill, and `Global Forest Watch` in the `data_source` column.
:::

<ConnectorFacts id="global-nature-watch" />

## 🛰️ Which alerts? {#which-alerts}

Choose one alert type each time you set up the script. To bring in more than one type, set up the script again with a different dataset.

| Alert type | In the script | What it shows |
| --- | --- | --- |
| [Integrated deforestation alerts](https://data.globalforestwatch.org/datasets/gfw::integrated-deforestation-alerts/about) | `gfw_integrated_alerts` | Tree cover loss, combining the GLAD and RADD alerts below. **Start here** if you're not sure. |
| [GLAD alerts (Landsat)](https://glad.umd.edu/dataset/glad-forest-alerts) | `umd_glad_landsat_alerts` | Tree cover loss detected with Landsat imagery. |
| [GLAD alerts (Sentinel-2)](https://glad.umd.edu/dataset/glad-forest-alerts) | `umd_glad_sentinel2_alerts` | Tree cover loss detected with Sentinel-2 imagery, which shows smaller details. |
| [RADD alerts](https://data.globalforestwatch.org/datasets/gfw::deforestation-alerts-radd/about) | `gfw_radd_alerts` | Forest disturbance detected with radar, which sees through clouds. |
| [DIST-ALERT](https://doi.org/10.5067/SNWG/OPERA_L3_DIST-ALERT-HLS_V1.001) | `umd_glad_dist_alerts` | Vegetation disturbance in **all** ecosystems, not only forests, updated weekly. |
| [VIIRS fire alerts](https://data.globalforestwatch.org/documents/gfw::viirs-active-fires/about) | `nasa_viirs_fire_alerts` | Active fires. |

Not every alert type covers every part of the world. Before you choose, open the alert type's page above, or turn its layer on in the [Global Nature Watch map](https://www.globalforestwatch.org/map/), and check that it covers your territory.

:::important Alerts are not confirmed
A satellite alert means something changed at that place. It does not say what changed or why. Alerts become evidence when someone checks them, on the ground or on newer imagery. See [Mining alert field briefings](/guides/land-monitoring/guide-mining-alert-field-briefings/) for one way to turn alerts into field visits.
:::

## 📦 What you'll get

**A table with one row per alert.** Each alert is a point, with:

- `alert_type`: the alert type you chose.
- `confidence`: how sure the source is. Values depend on the alert type: for example DIST-ALERT uses `nominal` or `high`, and VIIRS fire alerts use `low`, `nominal`, or `high`.
- The date the change was detected, in `date_start_t0` and in `year_detec`, `month_detec`, and `day_detec`.
- `data_source`: always `Global Forest Watch`.

**A `__metadata` table** with one row for every day in the period you asked for, including days with no alerts, and how many alerts each day had. The Alerts Dashboard uses this to show which period was monitored, so "no alerts" can be told apart from "not checked".

**A GeoJSON file** of the alerts, in a folder named after the dataset in File Browser. Open it in QGIS or another GIS tool.

## ✅ Before you start

You need a **Global Nature Watch Data API key** and the **area** you want to monitor.

### Get an API key

Getting a key takes a few technical steps on the command line. If that is new to you, ask your technical support partner to do it.

1. Create an account on the [Resource Watch API](https://api.resourcewatch.org/). Global Nature Watch uses these accounts.
2. Get a **token** for your account, following [Obtain your JWT](https://resource-watch.github.io/doc-api/quickstart.html#2-obtain-your-jwt-for-authentication).
3. Use the token to create an API key:

   ```bash
   curl -X POST "https://data-api.globalforestwatch.org/auth/apikey" \
     -H "Content-Type: application/json" \
     -H "Authorization: Bearer <your-token>" \
     -d '{
       "alias": "guardian-connector",
       "email": "<your-email>",
       "organization": "<your-organization>",
       "domains": []}'
   ```

   The response includes the API key.

:::warning The API key expires after one year
When it expires, the script fails every run until the key is replaced. Note the date somewhere your team will see it, and create a new key before then.
:::

### Draw your area

The script takes a **bounding box**: a rectangle around your territory, written as coordinates. To get one:

1. Open [BoundingBox](https://boundingbox.klokantech.com/) and draw a rectangle around your territory.
2. In the menu at the bottom left, choose **GeoJSON**.
3. Copy the coordinates. They look like this:

   ```json
   [[[-55.2308,5.6945],[-55.2158,5.6945],[-55.2158,5.7055],[-55.2308,5.7055],[-55.2308,5.6945]]]
   ```

Keep the area as small as you can. Alerts are counted for the whole rectangle, so it also picks up alerts outside your territory, and a large area makes each run slower.

## 🛠️ Set it up in Windmill

### 1. Store the API key as a Resource (Admin, once)

A Windmill [Admin](/reference/gc-toolkit/gc-scripts-hub/user-roles/#administrator) goes to **Resources**, clicks **+ New Resource**, chooses the **gfw** resource type, and pastes the API key.

### 2. Fill in the script

Open **Global Nature Watch: Fetch Alerts** (`f/connectors/globalforestwatch/gfw_alerts`) and fill in:

| Field | What to enter |
| --- | --- |
| **type_of_alert** | The alert type. See [Which alerts?](#which-alerts) |
| **gfw** | The Resource from step 1. |
| **bounding_box** | The coordinates you copied. |
| **max_months_lookback** | How many months back to look on each run, for example `6`. Counting starts on the first day of the month, so `6` in mid-July starts from January 1. |
| **db** | Your data warehouse. Usually already selected. |
| **Dataset** | **Enter dataset name** to create a new dataset (up to 54 characters), or **Use existing dataset** to keep adding to one. |
| **attachment_root** | Where files are saved. Leave the default. |

Run the script once, then open the run to check its logs. The log says how many alerts were received.

### 3. Keep it up to date

The alerts are updated daily or weekly, so a **daily** or **weekly** schedule is usually enough. See [Scheduling](/reference/gc-toolkit/gc-scripts-hub/triggers/#scheduling).

## 🗺️ See your data

- **[GC Explorer](/reference/gc-toolkit/gc-explorer/):** add the table to a view and choose the **Alerts Dashboard**. [Use change detection alerts in Guardian Connector](/reference/common-workflows/remote-sensing/) walks through the setup.
- **CoMapeo:** send the alerts to a CoMapeo archive server, so people in the field receive them when they sync. See the [CoMapeo: post alerts](https://github.com/ConservationMetrics/gc-scripts-hub/tree/main/f/connectors/comapeo) script.
- **WhatsApp:** announce new alerts with [Twilio](/reference/gc-toolkit/externally-hosted/twilio/).

## ⚠️ Limits to know about {#limits}

- **Keep the dataset small for the Alerts Dashboard.** The dashboard works best with fewer than about **2,500 alerts**. Deforestation alerts over a large area, or over many months, can add up to far more. Use a smaller area, a shorter `max_months_lookback`, or a higher-confidence alert type, or explore large datasets in [Superset](/reference/gc-toolkit/superset/) instead.
- **Alerts build up over time.** Each run downloads the alerts for the whole lookback period again and updates the ones already in the table. Alerts older than the lookback period stay in the table: they are not removed.
- **Large areas can fail.** Global Nature Watch analyzes the area while you wait, and stops if the answer is too large (about 6 MB). If a run fails for that reason, use a smaller area or a shorter lookback.
- **A rectangle, not your exact boundary.** See [Draw your area](#draw-your-area).

## 🧰 Troubleshooting

- **The run fails with a `401` or `403` error.** The API key is wrong or has expired. Create a new key and update the Resource.
- **The run fails or times out on a large area.** See [Large areas can fail](#limits).
- **The run succeeds with 0 alerts.** There may be no alerts in the area for that period. Check the area on the [Global Nature Watch map](https://www.globalforestwatch.org/map/) with the same alert layer turned on, and check that the alert type covers your territory.
- **The bounding box is rejected.** Check that it has three opening brackets (`[[[`), and that the first and last coordinates are the same.

For anything else, contact us at [guardianconnector@conservationmetrics.com](mailto:guardianconnector@conservationmetrics.com) or [open an issue on GitHub](https://github.com/ConservationMetrics/gc-scripts-hub/issues).

## Related documentation

- [Use change detection alerts in Guardian Connector](/reference/common-workflows/remote-sensing/)
- [GC Explorer Alerts Dashboard](/reference/gc-toolkit/gc-explorer/)
- [Mining alert field briefings](/guides/land-monitoring/guide-mining-alert-field-briefings/)
- [Twilio](/reference/gc-toolkit/externally-hosted/twilio/)

## 📚 Further reading

- [Global Nature Watch Data API: available datasets](https://data-api.globalforestwatch.org/datasets)
- [Resource Watch API quickstart](https://resource-watch.github.io/doc-api/quickstart.html)
- [Connector source code and technical README](https://github.com/ConservationMetrics/gc-scripts-hub/tree/main/f/connectors/globalforestwatch)
