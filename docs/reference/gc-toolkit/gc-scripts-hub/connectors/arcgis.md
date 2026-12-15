---
sidebar_position: 2
tags: [itu-3, opu, tsp]
---

import ConnectorFacts from '@site/src/components/ConnectorFacts';

# ArcGIS Online and Survey123

[ArcGIS Online](https://www.arcgis.com/) is Esri's platform for maps and spatial data. Many organizations use it with **Survey123**, Esri's survey app, whose submissions are stored as an ArcGIS **feature layer**. Government agencies and research institutions also publish feature layers, such as protected areas or concessions, that a community may want next to its own data.

There are two ArcGIS connectors:

- **[Download a feature layer](#account)** with an ArcGIS account, into a table in your data warehouse. Use this for Survey123 submissions and other layers your organization owns.
- **[Download public feature layers](#public)** without an account, as files. Use this for layers that anyone can view.

<ConnectorFacts id="arcgis" />

## 🔐 Download a feature layer with an account {#account}

### What you'll get

- **A table with one row per feature**, with its geometry (point, line or area) and its fields. For Survey123, each feature is a submission.
- **Attachments**, such as Survey123 photos, in an `attachments/` folder named after the dataset in File Browser.

### Before you start

You need:

- **An ArcGIS Online username and password** for an account that can see the layer.
- **The feature layer URL.** Open the layer's item page in ArcGIS Online and copy the URL shown at the bottom right, under **URL**. It ends in `/FeatureServer/0` or similar.

### Set it up in Windmill

1. A Windmill [Admin](/reference/gc-toolkit/gc-scripts-hub/user-roles/#administrator) creates an **arcgis_account** Resource with the **username** and **password**.
2. Open **ArcGIS: Download Feature Layer (i.e. Survey123)** (`f/connectors/arcgis/arcgis_feature_layer`) and fill in:

   | Field | What to enter |
   | --- | --- |
   | **arcgis_account** | The Resource from step 1. |
   | **feature_layer_url** | The feature layer URL. |
   | **db** | Your data warehouse. Usually already selected. |
   | **Dataset** | **Enter dataset name** to create a new dataset (up to 54 characters), or **Use existing dataset** to keep adding to one. |

3. Run it once, then [schedule it](/reference/gc-toolkit/gc-scripts-hub/triggers/#scheduling).

[From Survey123 to Superset](/reference/common-workflows/from-survey123-to-superset/) walks through the whole setup with screenshots.

## 🌐 Download public feature layers {#public}

This script downloads one or more layers from a public ArcGIS feature service, without logging in, and saves each layer as a **GeoJSON or CSV file** in File Browser. It does not write a table to the data warehouse. To get a table, import the file with the [Dataset Importer](/reference/gc-toolkit/gc-scripts-hub/dataset-importer/), or use it as the source for a [Mapbox tileset](/reference/companion-applications/spatial-tools/mapbox/update-tileset/).

### Find the layer details

Open the feature service in a browser. Its address looks like this:

```
https://services1.arcgis.com/kR0hsNZYfkbTfrRz/arcgis/rest/services/AlertData_2024/FeatureServer
```

From it, you need:

| Field | In the example |
| --- | --- |
| **subdomain** | `services1` |
| **service_id** | `kR0hsNZYfkbTfrRz` |
| **feature_id** | `AlertData_2024` |
| **layer_index_list** | The numbers of the layers you want, listed on the service's page, for example `[0, 1]`. |

### Set it up in Windmill

Open **ArcGIS: Download Feature Layers Anonymously** (`f/connectors/arcgis/arcgis_download_feature_layer_anonymously`), fill in the fields above, and choose:

- **output_format**: `geojson` (the default) or `csv`.
- **download_attachments**: whether to download photos and other attachments.
- **folder_name**: the folder in File Browser to save into. The default is `arcgis`.

Each layer is saved as its own file, named after the layer.

## ⚠️ Limits to know about

- **Public layers become files, not tables.** See [Download public feature layers](#public).
- **Check the terms of use.** A layer published by an agency can come with conditions on how it is used or shared. Check them before combining it with your own data.

## 🧰 Troubleshooting

- **The run fails with a login error.** The username or password in the Resource is wrong. Accounts that sign in through an organization's single sign-on may not work with a username and password.
- **The run fails with a `403` or "does not exist" error.** The account can't see the layer, or the URL isn't a feature layer URL.

For anything else, contact us at [guardianconnector@conservationmetrics.com](mailto:guardianconnector@conservationmetrics.com) or [open an issue on GitHub](https://github.com/ConservationMetrics/gc-scripts-hub/issues).

## Related documentation

- [From Survey123 to Superset](/reference/common-workflows/from-survey123-to-superset/)
- [Updating a Mapbox tileset](/reference/companion-applications/spatial-tools/mapbox/update-tileset/)

## 📚 Further reading

- [ArcGIS REST API: Query (Feature Service/Layer)](https://developers.arcgis.com/rest/services-reference/enterprise/query-feature-service-layer/)
- [Connector source code and technical README](https://github.com/ConservationMetrics/gc-scripts-hub/tree/main/f/connectors/arcgis)
