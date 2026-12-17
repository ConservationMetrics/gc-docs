---
sidebar_position: 15
tags: [itu-3, opu, tsp]
---

import ConnectorFacts from '@site/src/components/ConnectorFacts';

# Proprietary alerts

Some communities work with an **alerts provider**: an organization that analyzes satellite imagery of their territory and publishes **change detection alerts**, such as signs of new mining, logging or roads, often checked by an analyst before they are released. The provider publishes each month's alerts to a Google Cloud Storage bucket. This connector downloads the alerts for your territory into Guardian Connector, together with **before-and-after satellite images** of each one, ready for the GC Explorer **Alerts Dashboard**.

The connector is usually run as part of a flow that also sends the new alerts to CoMapeo and announces them on WhatsApp. See [Download, post, and notify in one flow](#flow).

<ConnectorFacts id="proprietary-alerts" />

## 📦 What you'll get

**A table with one row per alert**, with the alert's area or location, its detection dates, and the details the provider includes.

**Before-and-after images** of each alert, as TIF (for GIS) and JPEG (for viewing). The Alerts Dashboard shows them side by side.

**A `__metadata` table** with the number of alerts per month and alert type for your territory, from the provider's summary file. The Alerts Dashboard uses it for its statistics.

**Files in File Browser**, in `change_detection/alerts/` by default, organized by territory, year, month, and alert.

## 🎯 Alert tiers {#alert-tiers}

Alerts can come with a **tier** that says how far the alert has been checked:

| Tier | Meaning |
| --- | --- |
| **1: Field validation** | Confirmed on the ground, by drone or aerial survey, or by an enforcement action. |
| **2: Confirmed alert** | Detected by AI and confirmed by an analyst on satellite imagery. |
| **3: Preliminary alert** | Detected by AI and waiting for an analyst to review it. |
| **4: Discarded** | Low probability, or marked as a false positive by an analyst. |

**Tier 3 alerts are not added to the alerts table** while they are waiting for review. Their file is still downloaded to File Browser, but their images are not, and they are left out of the alert counts.

Alerts published before November 2026 have a `confidence` value instead of a tier.

## ✅ Before you start

The alerts provider gives you:

- **A Google Cloud service account key**: a `service.json` file that lets Guardian Connector read the bucket.
- **The bucket name.**
- **Your territory ID**: the number the provider uses for your territory.

## 🛠️ Set it up in Windmill

1. A Windmill [Admin](/reference/gc-toolkit/gc-scripts-hub/user-roles/#administrator) creates a **gcp_service_account** Resource and pastes in the contents of `service.json`.
2. Open **Alerts: Fetch alerts from Google Cloud Storage** (`f/connectors/alerts/alerts_gcs`) and fill in:

   | Field | What to enter |
   | --- | --- |
   | **gcp_service_acct** | The Resource from step 1. |
   | **alerts_bucket** | The bucket name. |
   | **alerts_provider** | The provider's name. It is saved with the alerts. |
   | **territory_id** | Your territory ID. |
   | **db** | Your data warehouse. Usually already selected. |
   | **Dataset** | **Enter dataset name** to create a new dataset (up to 53 characters), or **Use existing dataset** to keep adding to one. |
   | **max_months_lookback** | Optional. Only process alerts from the last few months. Leave it empty to process all of them. |

3. Run it once, then schedule it, for example weekly. Alerts are usually published monthly.

### Download, post, and notify in one flow {#flow}

The **Alerts: Download, Post, and Notify** flow runs three steps in order:

1. This connector downloads new alerts.
2. [CoMapeo: Post Alerts](/reference/gc-toolkit/gc-scripts-hub/connectors/comapeo/#post-alerts) sends them to your CoMapeo projects.
3. [Twilio](/reference/gc-toolkit/externally-hosted/twilio/) sends a WhatsApp message with how many alerts were published and what was detected, with a link to the Alerts Dashboard.

The flow skips the CoMapeo and WhatsApp steps if you leave their settings empty, and only sends a WhatsApp message when there are new alerts. Schedule the flow instead of the script.

## 🗺️ See your data

- **[GC Explorer](/reference/gc-toolkit/gc-explorer/):** add the table to a view and choose the **Alerts Dashboard**. See [Use change detection alerts in Guardian Connector](/reference/common-workflows/remote-sensing/).
- **QGIS:** download the TIF images and alert files from File Browser.

## ⚠️ Limits to know about

- **Tier 3 alerts are held back.** See [Alert tiers](#alert-tiers).
- **Alerts with combined shapes are not supported.** If the provider's file contains a `GeometryCollection`, the run fails. Contact the provider.

## 🧰 Troubleshooting

- **The run fails with a permission error.** The service account can't read the bucket. Check the Resource, and ask the provider to check the account's access.
- **No new alerts.** The provider may not have published this month's alerts yet, or your territory had none. The metadata table shows which months have been published.

For anything else, contact us at [guardianconnector@conservationmetrics.com](mailto:guardianconnector@conservationmetrics.com) or [open an issue on GitHub](https://github.com/ConservationMetrics/gc-scripts-hub/issues).

## Related documentation

- [Use change detection alerts in Guardian Connector](/reference/common-workflows/remote-sensing/)
- [Mining alert field briefings](/guides/land-monitoring/guide-mining-alert-field-briefings/)
- [Global Nature Watch](/reference/gc-toolkit/gc-scripts-hub/connectors/global-nature-watch/): free public alerts

## 📚 Further reading

- [Connector source code and technical README](https://github.com/ConservationMetrics/gc-scripts-hub/tree/main/f/connectors/alerts)
