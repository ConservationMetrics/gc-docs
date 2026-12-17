---
sidebar_position: 11
tags: [itu-3, opu, tsp]
---

import ConnectorFacts from '@site/src/components/ConnectorFacts';

# iNaturalist

[iNaturalist](https://www.inaturalist.org/) is a community science app for recording plants, animals and fungi with photos and sounds, where other users help identify them. Communities use it to document species on their territory, often through an iNaturalist **project**. The iNaturalist connector brings observations into Guardian Connector, with their photos and sounds, for a project, a person, or an area.

The [iNaturalist guide](/guides/biodiversity/guide-inaturalist/) covers how iNaturalist works with communities, location privacy, and licensing. Read it before you start.

<ConnectorFacts id="inaturalist" />

## 📦 What you'll get

- **A table with one row per observation**, as a map point, with the species, who observed it and when, its quality grade, and its license.
- **Photos and sounds** in an `attachments/` folder named after the dataset in File Browser.
- **The observations as JSON and GeoJSON**, in the same folder.

## ✅ Choose what to fetch

Fetch observations from a **project**, a **user**, an **area**, or a combination:

- **A project:** set **source** to `project`, and **slug** to the end of the project's address. For `https://www.inaturalist.org/projects/lake-accotink-park`, the slug is `lake-accotink-park`.
- **A user:** set **source** to `user`, and **slug** to the username, from `https://www.inaturalist.org/people/<username>`.
- **An area:** set **bounding_box** to `[[west, south], [east, north]]`. Copy the bounds from [Mapbox Location Helper](https://labs.mapbox.com/location-helper/).

If you set both a slug and a bounding box, you get the observations that match both.

## 🛠️ Set it up in Windmill

No account or key is needed. Open **iNaturalist: Fetch Observations** (`f/connectors/inaturalist/inaturalist_pull`) and fill in:

| Field | What to enter |
| --- | --- |
| **source** and **slug** | A project or user. See above. |
| **bounding_box** | An area. See above. |
| **max_months_lookback** | Optional. Only fetch observations made in the last few months. Leave empty to fetch all of them. |
| **db** | Your data warehouse. Usually already selected. |
| **Dataset** | **Enter dataset name** to create a new dataset (up to 54 characters), or **Use existing dataset** to keep adding to one. |

Run it once, then [schedule it](/reference/gc-toolkit/gc-scripts-hub/triggers/#scheduling), for example weekly.

## ⚠️ Limits to know about

- **Public observations only.** The connector only sees what anyone can see on iNaturalist. When a location is obscured, for example for a threatened species or because the observer chose to, the table has the **public, blurred location**. The `obscured`, `geoprivacy` and accuracy columns show when this is the case.
- **Large projects and areas take time.** The connector keeps to iNaturalist's request limits, so the first run for a large project can take a long time and may pass Windmill's 30-minute limit for a job. If it does, ask your Windmill Admin to raise the limit, or use **max_months_lookback** to start smaller.
- **Keep the licenses with the data.** Observers keep the rights to their observations and media. The `license_code`, `photo_license_code` and `photo_attribution` columns say what each allows.

## 📚 Further reading

- [iNaturalist Terms of Use](https://www.inaturalist.org/pages/terms)
- [iNaturalist API recommended practices](https://www.inaturalist.org/pages/api+recommended+practices)
- [Connector source code and technical README](https://github.com/ConservationMetrics/gc-scripts-hub/tree/main/f/connectors/inaturalist)

## Related documentation

- [iNaturalist guide](/guides/biodiversity/guide-inaturalist/)
- [GBIF connector](/reference/gc-toolkit/gc-scripts-hub/connectors/gbif/)
