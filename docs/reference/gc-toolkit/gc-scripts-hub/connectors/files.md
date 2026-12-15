---
sidebar_position: 30
tags: [itu-3, opu, tsp]
---

# Files

Not all data comes from a tool that Guardian Connector can connect to directly. A GPS unit saves a GPX track, a government portal offers a shapefile, a camera trap project lives in a folder on a laptop, and a patrol team exports a file from SMART Desktop. This page lists every file format and tool export that Guardian Connector can import, and how to bring each one in.

There are two ways to import a file:

- **The [Dataset Importer](/reference/gc-toolkit/gc-scripts-hub/dataset-importer/)**: an app in Windmill where you upload a file in your browser, preview the result, and choose whether to create a new dataset or add to an existing one. Use this for most files.
- **A file connector script**: for exports from a few tools that need special handling, such as Timelapse or Locus Map, or to import a file that is already in your file storage. You upload the file first (to [File Browser](/reference/gc-toolkit/filebrowser/) or cloud storage), then run the script.

:::tip Is there a connector for the tool?
If the data comes from a tool that has a connector, such as KoboToolbox, ODK, or CoMapeo, use the connector instead of exporting a file. A connector keeps your data up to date and keeps more of its structure. See [When to use the Dataset Importer](/reference/gc-toolkit/gc-scripts-hub/dataset-importer/#when-to-use).
:::

## 📄 File formats

All of these can be uploaded with the Dataset Importer. Check [Supported files and limits](/reference/gc-toolkit/gc-scripts-hub/dataset-importer/#supported-files) for size limits before you upload: files can be up to 25 MiB, and a dataset can have up to 150 columns.

### CSV {#csv}

A spreadsheet saved as comma-separated values. Each row becomes a record and each column a field. The first row must hold the column names.

If the CSV is already in your file storage, for example because another tool saves it there, the **CSV: Upload to Postgres** script (`f/connectors/csv/csv_to_postgres`) can import it without downloading and uploading it again. It stores every value as text.

### Excel (XLS, XLSX) {#excel}

An Excel workbook. Each row becomes a record and each column a field.

:::note Latitude and longitude columns
The Dataset Importer imports spreadsheets (CSV, Excel, and JSON) as tables. It keeps latitude and longitude columns, but doesn't turn them into map points. To show a spreadsheet's records on a map, first save it as GeoJSON, for example in QGIS: open it with **Layer → Add Layer → Add Delimited Text Layer**, then right-click the layer and choose **Export → Save Features As…** with the GeoJSON format.
:::

### JSON {#json}

A JSON file containing a list of records, such as the output of a web API. For a JSON file with map geometry, use [GeoJSON](#geojson).

### GeoJSON {#geojson}

The most common format for sharing map data on the web. GeoJSON can hold points, lines and areas, and each one becomes a record, with its properties as fields.

If the GeoJSON is already in your file storage, the **GeoJSON: Upload to Postgres** script (`f/connectors/geojson/geojson_to_postgres`) can import it directly.

GeoJSON files that contain a `GeometryCollection` (several shapes combined in one feature) are not supported.

### KML {#kml}

The format used by Google Earth and many other mapping tools for places, paths and areas.

A **KMZ** file is a compressed KML file. Open it in Google Earth or QGIS and save it as KML before importing.

### GPX {#gpx}

The format GPS units and many phone apps use for waypoints and recorded tracks.

### Shapefile {#shapefile}

A common GIS format, often offered by government and research data portals. A shapefile is several files with the same name and different endings (`.shp`, `.shx`, `.dbf`, and usually `.prj`). Put them together in one ZIP file and upload the ZIP.

### GeoPackage {#geopackage}

A single-file GIS format used by QGIS, QField and other tools. The Dataset Importer accepts a GeoPackage with one spatial layer. If yours has several, save each layer as its own GeoPackage in QGIS and import them one at a time.

**From QField:** a QField project's data is stored in a GeoPackage. Copy the `.gpkg` file from the device, or export it from QFieldCloud, and import it.

### ZIP {#zip}

A ZIP file containing supported files can be uploaded as it is. This is how shapefiles are uploaded.

## 🧰 Exports from field and monitoring tools

These tools save their data in a format of their own. Guardian Connector recognizes these formats.

| Tool | What to export | How to import |
| --- | --- | --- |
| [SMART](https://smartconservationtools.org/) | Patrol XML from SMART Desktop: in **Patrols**, right-click a patrol and choose **Export**. | Upload it with the Dataset Importer, which recognizes SMART XML. The **SMART: Import Patrol Data** script (`f/connectors/smart/smart_patrols`) can also import an XML file that is already in file storage. |
| [CyberTracker](https://www.cybertracker.org/) | A backup from the mobile app: **Settings → Data archive → Backup**. Works for CyberTracker Classic and CyberTracker Online projects. | Upload the backup's `data/0.json` file with the Dataset Importer, which recognizes it. To import the whole backup with the **CyberTracker: Import Observations From Backup** script, see the [technical README](https://github.com/ConservationMetrics/gc-scripts-hub/tree/main/f/connectors/cybertracker). Tracks are not imported. |
| [Locus Map](https://www.locusmap.app/) | Points as CSV, KML or GPX, or a ZIP if you include photos and other attachments. | Upload the file to File Browser, then run the **Locus Map: Import Data** script (`f/connectors/locusmap/locusmap`), which also saves the attachments. Points only: tracks are not imported. See the [technical README](https://github.com/ConservationMetrics/gc-scripts-hub/tree/main/f/connectors/locusmap). |
| [QField](https://qfield.org/) | The project's GeoPackage. | See [GeoPackage](#geopackage). |
| [Timelapse](https://timelapse.ucalgary.ca/) | The whole project folder, zipped, including the `TimelapseData.ddb` file and the images. | Upload the ZIP to Azure Blob Storage, then run the **Timelapse: Import Annotated Camera Trap Data** script (`f/connectors/timelapse/timelapse`). See the [Timelapse project guide](/guides/biodiversity/guide-timelapse-project/) and the [technical README](https://github.com/ConservationMetrics/gc-scripts-hub/tree/main/f/connectors/timelapse). |
| [Auditor 2](https://github.com/ConservationMetrics/AuditorServer) | The project export ZIP, with its CSV files, audio clips and spectrograms. | Upload the ZIP to Azure Blob Storage, then run the **Auditor 2: Import Annotated Acoustic Data** script (`f/connectors/auditor2/auditor2`). See the [technical README](https://github.com/ConservationMetrics/gc-scripts-hub/tree/main/f/connectors/auditor2). |
| [CoMapeo](/reference/core-integrations/comapeo/) | Observations exported as GeoJSON from CoMapeo Desktop. | Use the [CoMapeo connector](https://github.com/ConservationMetrics/gc-scripts-hub/tree/main/f/connectors/comapeo) if you have an archive server. Otherwise, upload the GeoJSON with the Dataset Importer. See [Keep raw CoMapeo observations](/reference/common-workflows/cleaning-and-preparing-data/keep-raw-comapeo-observations/). |
| [KoboToolbox](/reference/gc-toolkit/gc-scripts-hub/connectors/kobotoolbox/) and [ODK](/reference/gc-toolkit/gc-scripts-hub/connectors/odk/) | Submissions exported as CSV or Excel. | Use the connector while the project is still available. For an export, use the Dataset Importer, and see the [note on KoboToolbox and ODK](/reference/gc-toolkit/gc-scripts-hub/dataset-importer/#when-to-use) for which identity column to choose. |

For photos and other attachments that came with an export, see [Upload media attachments](/reference/gc-toolkit/gc-scripts-hub/dataset-importer/#upload-media-attachments).

## 💡 Format not listed?

Many tools can save to one of the formats above. Look for an export option for CSV, GeoJSON or GPX, or open the file in QGIS and save it as GeoJSON. If you regularly receive a format that Guardian Connector doesn't support, [open an issue on GitHub](https://github.com/ConservationMetrics/gc-scripts-hub/issues) or contact us at [guardianconnector@conservationmetrics.com](mailto:guardianconnector@conservationmetrics.com).

## Related documentation

- [Dataset Importer](/reference/gc-toolkit/gc-scripts-hub/dataset-importer/)
- [File Browser](/reference/gc-toolkit/filebrowser/)
- [Data Connectors](/reference/gc-toolkit/gc-scripts-hub/connectors/)
- [Use your data in QGIS](/reference/common-workflows/use-your-data-in-qgis/)
