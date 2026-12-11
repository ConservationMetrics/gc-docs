---
sidebar_position: 1
tags: [itu-2, itu-3, opu, tsp]
---

# Spatial tools

Geographic information systems (GIS) and related mapping tools are used to open, inspect, edit, and publish maps and spatial data. They can be grouped by how they run and how much they do: desktop GIS, browser-based GIS, lightweight mapping tools, and single-purpose editors for one file or task.

## Tasks

These are the main tasks people use a GIS tool for. Most of the tools here cover them; where a tool does not, the exception is noted.

### Viewing local files

Viewing means opening a file that is already on the device. Full GIS tools open common formats; lighter tools support a narrower set.

### Adding data

Adding data means creating a feature, such as a point, line, or polygon, or importing a set of features from a file. Most tools can do both by drawing on the map or opening a file. A spreadsheet is limited to edit tabular data like feature attributes.

### Modifying data

Modifying data means changing the geometry or attributes of existing features, one at a time or in a set.

### Reporting

Reporting covers three outputs: a printable map or PDF, a story map, and a static web page. 

| Output | Tools |
|---|---|
| Printable map or PDF | [QGIS](https://docs.qgis.org/latest/en/docs/user_manual/print_layout/index.html), [GeoLibre](https://geolibre.app/user-guide/print-layout/), [RustGIS](https://rustgis.app/user-guide/layouts/), [ArcGIS Pro](https://pro.arcgis.com/en/pro-app/latest/help/layouts/layouts-in-arcgis-pro.html), [ArcGIS Online](https://doc.arcgis.com/en/arcgis-online/get-started/print-maps-mv.htm) |
| Story map or narrative | [QGIS with QStoryMap](https://plugins.qgis.org/plugins/QStoryMap), [GeoLibre Story Maps](https://geolibre.app/user-guide/storymaps/), [ArcGIS StoryMaps](https://www.esri.com/en-us/arcgis/products/arcgis-storymaps/overview), [Google Earth projects](https://www.google.com/earth/outreach/learn/create-a-map-or-story-in-google-earth-web) |
| Static web page | [QGIS with qgis2web](https://github.com/qgis2web/qgis2web), [GeoLibre Export as HTML](https://geolibre.app/user-guide/projects/#export-as-html), [RustGIS](https://rustgis.app/user-guide/sharing/) |

The static web page row lists tools that export a static page. ArcGIS and Google Earth are not listed for static pages because they produce hosted maps or file exports, and geojson.io exports data files.

## The tools

### QGIS

QGIS is a free, open source desktop GIS, and runs on Windows, macOS, and Linux. Opens common vector and raster formats, edits features and attributes, and produces print layouts, atlases, and reports.

### GeoLibre

Free, open-source GIS that runs in a browser, as a desktop app, and on Android and iOS. Opens common vector and raster formats, edits attributes and geometry, and includes field collection, a print layout with atlas, and story maps. 

### RustGIS

Free, open-source GIS for Windows, macOS, Linux, browser, Android, and iOS. Opens common vector and raster formats, edits features, and includes layouts, map series, and field packages for offline work. GDAL formats and folder File Geodatabases are desktop-only.

### ArcGIS (Pro and Online)

Commercial Esri platform. ArcGIS Pro is a Windows desktop application with editing, layouts, map series, and offline license checkout. ArcGIS Online runs in a browser with online editing and sharing, and prints maps with layout templates. ArcGIS Pro requires a license; ArcGIS Online requires an ArcGIS account. ArcGIS StoryMaps is included with ArcGIS user types; a free public account can create stories with some features unavailable.

### Google Earth web

Google Earth Standard is free; Professional and Professional Advanced are paid plans. The web and mobile app work with Google imagery and KML projects, and add placemarks, paths, and polygons. Projects require a Google account and are saved in Google Drive.

:::note Google Earth Pro on desktop
Google Earth Pro for desktop will no longer be available for download beginning June 25, 2027. Google's notice says existing installations can continue to be used and recommends Google Earth on web and mobile. The web version supports projects with placemarks, paths, and polygons. See [Import data into Google Earth](https://developers.google.com/maps/documentation/earth/import-data) for supported formats, the import limits, and read-only data layers. Projects can be exported as KML.
:::

### geojson.io

A static browser application for creating, viewing, and editing spatial data. It imports and exports GeoJSON, KML, CSV, and Shapefile; draws points, lines, polygons, rectangles, and circles; and edits feature properties in bulk. It has no server component and can be hosted as static files. The basemap needs a connection. It works on a file rather than a project, and it does not produce reports.

## Differences

### Access and cost

| Tool | [Type](#type) | Maturity | Open source | Cost | Account | Install | Platform |
|---|---|---|---|---|---|---|---|
| QGIS | Full GIS | Established | Yes | Free | None | Required | Windows, macOS, Linux |
| GeoLibre | Full GIS | Newcomer | Yes | Free | None | Optional | Browser, desktop, Android, iOS |
| RustGIS | Full GIS | Newcomer | Yes | Free | None | Optional | Browser, desktop, Android, iOS |
| ArcGIS (Pro and Online) | Full GIS | Established | No | Subscription | ArcGIS account | Pro: required; Online: none | Windows, browser |
| Google Earth web | Lightweight mapping | Established | No | Free / paid plans | Google account | Web: none; mobile: app | Browser, Android, iOS |
| geojson.io | Single-purpose | Established | Yes | Free | None | None | Browser |

#### Type

- Full GIS: editing, layouts, and a project workspace.
- Lightweight mapping: imagery and map projects with fewer GIS controls. Single-purpose: one file or one task.

### Offline, data, and collaboration

| Tool | [Offline](#offline) | [Data location](#data-location) | [Collaboration](#collaboration) |
|---|---|---|---|
| QGIS | Yes | Local | File-based |
| GeoLibre | Partial | Local | Shared link |
| RustGIS | Partial | Local | File or field package |
| ArcGIS (Pro and Online) | Partial | Local or ArcGIS cloud | Shared maps |
| Google Earth web | No | Google Drive | Shared project |
| geojson.io | No | Browser | File-based |

#### Offline

Partial: a desktop or mobile component works offline, or offline basemaps are available, but the browser version needs a connection.

#### Data location

QGIS, GeoLibre, and RustGIS work from local files. ArcGIS Pro can work locally or with ArcGIS Online or ArcGIS Enterprise. Google Earth projects are stored in Google Drive. geojson.io processes data in the browser.

#### Collaboration

Collaboration ranges from exchanging exported files to sharing a live map or project. QGIS and geojson.io are file-based. GeoLibre shares links and embeds. RustGIS exports a static page and field packages. ArcGIS shares web maps and groups. Google Earth shares projects.

## Spreadsheets

A spreadsheet is a common way to inspect the attribute table behind an exported dataset. Google Sheets runs in a browser; Excel and LibreOffice Calc are the common desktop options.

Good for:

- Reading and sorting the rows in a CSV export.
- Fixing attribute values and adding columns.
- Preparing a CSV for import into another system.

Cannot:

- Open GeoJSON, KML, GeoPackage, or Shapefile as geometry.
- Store a coordinate reference system or geometry type.
- Draw or reshape features, check topology, or measure area.
- Handle large tables or repeatable multi-step cleaning; use [OpenRefine](https://openrefine.org/) for that.

Keep column names and ID columns unchanged when the file will be re-imported.

## When a full GIS is more than the task needs

The distinction that matters is the task. Whether the tool runs on a desktop or in a browser is secondary. A full GIS, desktop or browser, carries layers, attribute tables, and coordinate systems.

| Situation | Better fit | Why |
|---|---|---|
| The work is attribute-only: clean values, join labels, inspect a CSV | Spreadsheet or OpenRefine | No geometry to draw, edit, or validate. |
| The audience only needs to view a finished map | Hosted map: GeoLibre, ArcGIS Online, Google Earth. Static page: qgis2web (QGIS), GeoLibre HTML export, RustGIS Web Map | The viewer avoids a project file and an install. The author still uses the tool and may need an account. |
| You need to review satellite | Google Earth web | Search for places, view satellite and aerial imagery, and add placemarks, paths, or polygons without setting up a GIS project. |
| You cannot install software | The browser versions: GeoLibre, RustGIS, ArcGIS Online, Google Earth, geojson.io | Browser access, with the documented limits of each browser version. |
| You need to inspect, fix, or convert one file | geojson.io | One file and one job; no project or report. |

The table matches the task to the tool. A full GIS is still the right choice when the work needs layers, attribute tables, and coordinate systems; for simpler viewing or annotation, the lighter options are enough.

## Advanced work not covered here

While we've covered the basics, full GIS tools can do much more. The list below names common advanced work that this page does not cover.

| Topic | Examples |
|---|---|
| Spatial analysis | Buffers, overlays, spatial joins, clipping, dissolve |
| Raster and terrain | Hillshade, slope, aspect, zonal statistics |
| Remote sensing | Change detection and imagery time series |
| Drone photogrammetry | Orthomosaics, DEMs, point clouds |
| 3D and LiDAR | Point clouds, 3D scenes, extrusion |
| Topology and validation | Invalid geometry repair, topology rules, overlap checks |
| Coordinate systems | Reprojection and datum transformations |
| Network analysis | Routing and service areas |
| Automation | Model builders, Python, command line |
| Custom web maps | Building and hosting a map for a website |

Each topic needs its own guide or training; this page does not explain the methods.

:::note For Guardian Connector users

Guardian Connector stores spatial data in PostgreSQL.

- To get data out into a GIS, use [GC Explorer](/reference/gc-toolkit/gc-explorer/), [Superset](/reference/gc-toolkit/superset/), or [File Browser](/reference/gc-toolkit/filebrowser/); see [Use your data in QGIS](/reference/common-workflows/use-your-data-in-qgis/) for the export-and-open steps.
- To bring data back, use the [GC Dataset Importer](/reference/gc-toolkit/gc-scripts-hub/dataset-importer/) for tables or [File Browser](/reference/gc-toolkit/filebrowser/) for files.
- For connector-managed tables, see [Clean and re-import a dataset](/reference/common-workflows/cleaning-and-preparing-data/data-cleaning/).
- Static story maps and static maps can be hosted inside Guardian Connector with [GC HTTP Server](/reference/gc-toolkit/custom-applications/#-gc-http-server).
:::

## Sources

| Tool or project | Key sites |
|---|---|
| QGIS | [QGIS page](/reference/companion-applications/qgis/); [QGIS documentation](https://docs.qgis.org/) |
| GeoLibre | [GeoLibre](https://geolibre.app/); [Repository](https://github.com/opengeos/GeoLibre) |
| RustGIS | [RustGIS](https://rustgis.app/); [Repository](https://github.com/opengeos/RustGIS) |
| ArcGIS | [ArcGIS Pro](https://www.esri.com/en-us/arcgis/products/arcgis-pro/overview); [ArcGIS Online](https://www.esri.com/en-us/arcgis/products/arcgis-online/overview) |
| Google Earth | [Google Earth](https://www.google.com/earth/about/); [Plans](https://mapsplatform.google.com/maps-products/earth/plans/) |
| geojson.io | [geojson.io](https://geojson.io/); [Repository](https://github.com/mapbox/geojson.io) |
| OpenRefine | [OpenRefine page](/reference/companion-applications/openrefine/); [OpenRefine](https://openrefine.org/) |
