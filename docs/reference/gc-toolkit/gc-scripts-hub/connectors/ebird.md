---
sidebar_position: 7
tags: [itu-3, opu, tsp]
---

import ConnectorFacts from '@site/src/components/ConnectorFacts';

# eBird

[eBird](https://ebird.org/) is the Cornell Lab of Ornithology's database of bird sightings, with records from birdwatchers around the world. The eBird connector brings recent, notable, or historic bird observations for a region or a place into Guardian Connector.

<ConnectorFacts id="ebird" />

## 📦 What you'll get

- **A table with one row per observation**, as a map point, with the species, the count, and the date and place it was seen.
- **The observations as returned by eBird**, saved in a folder named after the dataset in File Browser.

## 🐦 Which observations?

Each run makes one request, for one of these lists:

| Observations | What you get |
| --- | --- |
| **Recent observations in a region** | The most recent sighting of each species in the region. |
| **Recent notable observations in a region** | Rare or unusual sightings in the region, with observer and place details. |
| **Recent nearby observations** | The most recent sighting of each species near a point. |
| **Recent nearby notable observations** | Rare or unusual sightings near a point. |
| **Historic observations on a date** | Sightings in the region on one day. |

"Recent" means the last 14 days.

## ✅ Before you start

You need:

- **An eBird API key.** Request one at [ebird.org/api/keygen](https://ebird.org/api/keygen).
- **A region code** for region and historic observations, such as `SR-SI` for Sipaliwini in Suriname. List a country's regions with eBird's [Sub Region List](https://documenter.getpostman.com/view/664302/S1ENwy59#382da1c8-8bff-4926-936a-a1f8b065e7d5), or look them up on [Statoids](https://statoids.com/) and replace the dot with a hyphen (`SR.SI` becomes `SR-SI`).
- **Or a point**, for nearby observations: longitude, then latitude, such as `-55.2, 3.9`.

## 🛠️ Set it up in Windmill

1. A Windmill [Admin](/reference/gc-toolkit/gc-scripts-hub/user-roles/#administrator) saves the API key as a **secret variable** (under **Variables**, not Resources).
2. Open **eBird: Fetch Observations** (`f/connectors/ebird/ebird_pull`) and fill in:

   | Field | What to enter |
   | --- | --- |
   | **API token** | The variable from step 1. |
   | **Observations** | Which list. See above. |
   | **Region code** | For region and historic observations. |
   | **Date** | For historic observations, as `YYYY-MM-DD`. |
   | **Longitude, latitude** | For nearby observations. |
   | **db** | Your data warehouse. Usually already selected. |
   | **Dataset** | **Enter dataset name** to create a new dataset (up to 54 characters), or **Use existing dataset** to keep adding to one. |

3. Run it once. For recent observations, [schedule it](/reference/gc-toolkit/gc-scripts-hub/triggers/#scheduling) at least every two weeks so nothing falls out of the 14-day window.

## ⚠️ Limits to know about

- **No custom area.** eBird can't be searched by a drawn area such as your territory: use a region or a point. The [GBIF](/reference/gc-toolkit/gc-scripts-hub/connectors/gbif/) and [iNaturalist](/reference/gc-toolkit/gc-scripts-hub/connectors/inaturalist/) connectors can.
- **No full history.** Historic observations come one day at a time, and recent observations only go back 14 days. For a full history, GBIF includes eBird data.
- **Up to 10,000 observations per run.**
- **Terms of use.** Read the [eBird API Terms of Use](https://www.birds.cornell.edu/home/ebird-api-terms-of-use/) before storing or sharing observations, and credit eBird.

## 📚 Further reading

- [eBird API 2.0](https://documenter.getpostman.com/view/664302/S1ENwy59)
- [Connector source code and technical README](https://github.com/ConservationMetrics/gc-scripts-hub/tree/main/f/connectors/ebird)
