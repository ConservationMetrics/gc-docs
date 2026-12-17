---
sidebar_position: 9
tags: [itu-3, opu, tsp]
---

import ConnectorFacts from '@site/src/components/ConnectorFacts';

# GBIF

The [Global Biodiversity Information Facility (GBIF)](https://www.gbif.org/) brings together hundreds of millions of records of where species have been found, from museums, research projects, and apps such as iNaturalist. Many of them may be about your territory. There are two GBIF connectors:

- **[Download occurrences](#download)** brings the records for an area into a table: one row per record.
- **[Save occurrence statistics](#statistics)** saves summary counts for an area: which species, datasets, publishers and years are represented. It's a quick way to see what GBIF holds before deciding whether to bring the records in.

Before using either, read the [GBIF guide](/guides/biodiversity/guide-gbif/). It covers what GBIF data can and can't tell you, and the questions to ask before bringing public data about your territory into Guardian Connector.

<ConnectorFacts id="gbif" />

## ✅ Draw your area

Both connectors take a **bounding box**: two corners of a rectangle, as `[[west, south], [east, north]]` in longitude and latitude. To get one, open [Mapbox Location Helper](https://labs.mapbox.com/location-helper), move the map to your area, and copy the bounds.

GBIF limits the size of the area. The form shows the current limit, about 35,000 km². The rectangle can't cross the 180° meridian.

## 📥 Download occurrences {#download}

This is a Windmill **flow**, **GBIF: Download occurrences**. It asks GBIF to prepare a download, waits until it is ready, and then imports it. GBIF prepares downloads in a queue, so this can take from a few minutes to several hours.

### What you'll get

- **A table with one row per occurrence**, as a map point when the record has coordinates. `_id` is the GBIF ID. The `dataset` and `publishing_org` columns name where each record came from.
- **A `__metadata` table** with the time of the last import.
- **Files in File Browser**, in a folder named after the dataset: the original GBIF download, a CSV, and a record of the download, including its **DOI**, license and query. Use the DOI to cite the data.

### Set it up in Windmill

1. Create a free [GBIF account](https://www.gbif.org/user/profile) if you don't have one.
2. A Windmill [Admin](/reference/gc-toolkit/gc-scripts-hub/user-roles/#administrator) creates a **gbif** Resource with the GBIF **username** (not the email address) and **password**.
3. Open the **GBIF: Download occurrences** flow and fill in:

   | Field | What to enter |
   | --- | --- |
   | **gbif_account** | The Resource from step 2. |
   | **bounding_box** | Your area. |
   | **max_months_lookback** | Leave empty for the first download, to get everything. For updates, see below. |
   | **db** | Your data warehouse. Usually already selected. |
   | **Dataset** | **Enter dataset name** to create a new dataset (up to 53 characters), or **Use existing dataset** to update one. |

4. Run it. Large downloads can take longer than Windmill's default 30-minute limit for a job. If the run times out, ask your Admin to raise the limit.

### Keep it up to date

Once a month is usually enough. Schedule the flow with a **max_months_lookback** of `2`, so each run covers records that changed since the last one, with some overlap.

The lookback counts from when GBIF **last processed** a record, not when the species was observed. A record from 1990 that GBIF updated last week is included.

## 📊 Save occurrence statistics {#statistics}

**GBIF: Save occurrence statistics** (`f/connectors/gbif/gbif_pull_statistics`) counts every record GBIF holds for your area, grouped by:

| `facet` | What is counted |
| --- | --- |
| `species` | Records per species, labeled with the scientific name. |
| `dataset` | Records per dataset. |
| `publisher` | Records per publishing organization. |
| `year` | Records per year. |
| `basis_of_record` | Records per type, such as human observation or preserved specimen. |

Fill in the **bounding_box**, **db** and **Dataset** fields and run it. It doesn't need a GBIF account. Each run **replaces** the table with the current counts. Export the table to a spreadsheet to discuss it in a meeting.

## ⚠️ Limits to know about

- **Removed records stay.** Records that GBIF deletes, or that move outside your area, are not removed from your table.
- **A rectangle, not your exact boundary.** Records outside your territory but inside the rectangle are included.
- **Check the licenses.** Each record keeps the license its publisher chose. See [GBIF's terms of use](https://www.gbif.org/terms) before sharing the data further.

## 🧰 Troubleshooting

- **The flow stops while waiting for GBIF.** The flow waits up to 24 hours. Check your downloads on your GBIF profile page: a slow download may still finish, and you can run the flow again later.
- **Submitting the download timed out.** Check your GBIF downloads before trying again. The download may have been accepted anyway.

For anything else, contact us at [guardianconnector@conservationmetrics.com](mailto:guardianconnector@conservationmetrics.com) or [open an issue on GitHub](https://github.com/ConservationMetrics/gc-scripts-hub/issues).

## Related documentation

- [GBIF guide](/guides/biodiversity/guide-gbif/)
- [iNaturalist connector](/reference/gc-toolkit/gc-scripts-hub/connectors/inaturalist/)
- [Data sovereignty guide](/guides/data-sovereignty/guide-data-sovereignty-and-protocols/)

## 📚 Further reading

- [GBIF download API restrictions](https://techdocs.gbif.org/en/data-use/api-downloads)
- [GBIF Map Search](https://conservationmetrics.github.io/gbif-map-search/)
- [Connector source code and technical README](https://github.com/ConservationMetrics/gc-scripts-hub/tree/main/f/connectors/gbif)
