---
sidebar_position: 1
tags: [itu-2, itu-3, opu, tsp]
---

# Spatial tools

Use this guide to choose a tool for working with spatial data or making a map. You can use more than one tool in the same workflow. For example, you might check and edit territory boundaries in QGIS, then use an approved copy of those boundaries in a web map or story map.

:::tip Tool pages
Some spatial tools have their own pages with more detail on using them with Guardian Connector:

- **[QGIS](/reference/companion-applications/spatial-tools/qgis/)**: how QGIS fits with Guardian Connector. For step-by-step instructions, see [Use your data in QGIS](/reference/common-workflows/use-your-data-in-qgis/).
- **[Mapbox](/reference/companion-applications/spatial-tools/mapbox/)**: how Mapbox is used in Guardian Connector, including customizing map styles, updating tilesets, and downloading vector tiles.
:::

## What do you want to do?

| Task | Examples | Where to start |
| --- | --- | --- |
| Explore spatial data | Inspect boundaries and attributes, filter observations, or compare layers with satellite imagery. | **QGIS** or **ArcGIS Pro** for multiple layers and detailed inspection. **Google Earth web** for imagery and place-based review. **geojson.io** for a quick check of a GeoJSON file. |
| Edit spatial data | Draw a survey area, correct a boundary, or update attributes on existing features. | **QGIS** or **ArcGIS Pro** for editing datasets and checking geometry. **ArcGIS Online** for editing a shared feature layer when you have permission. **Google Earth web** for project annotations or **geojson.io** for simple edits to a file. |
| Run spatial analysis | Measure area, create a buffer, clip a layer to a territory, or count observations by management zone. | **QGIS** or **ArcGIS Pro** for a broad range of vector and raster tools. **ArcGIS Online** can run many common analyses, depending on privileges and available credits. |
| Produce a print map | Lay out a map with a title, legend, scale bar, and inset, then export it to PDF. | **QGIS** or **ArcGIS Pro** for page layouts and map series. **Mapbox Studio** can export a [high-resolution map image](https://docs.mapbox.com/console-tools/studio/studio-interface/) to place in a print layout. |
| Publish an interactive web map | Let people pan and zoom, switch layers, or click features to see details. | **ArcGIS Online** for hosted web maps. **QGIS with qgis2web** for a static web export. **Mapbox GL JS** or **MapLibre GL JS** for a custom map on a website. |
| Publish a story map | Combine maps, text, and photos to guide readers through a topic or a series of places. | **ArcGIS StoryMaps** or **Terraso Story Maps** for a hosted visual editor, **Google Earth web** for a tour of places, or a **Mapbox** or **MapLibre** template for a custom site. |

## Tools at a glance

| Tool | Where it runs | Data and sharing |
| --- | --- | --- |
| [QGIS](/reference/companion-applications/spatial-tools/qgis/) | Free and open source. Install on Windows, macOS, or Linux. | Work with local vector and raster files, connect to PostGIS, or use online layers. Exchange files and project packages or work with a shared database when your team has access. |
| [ArcGIS Pro](https://pro.arcgis.com/en/pro-app/latest/get-started/get-started.htm) | Licensed desktop GIS for Windows. | Work with local files and geodatabases, connect to enterprise databases, or use and publish layers through ArcGIS Online or ArcGIS Enterprise. Supports offline work with local data and an appropriate license setup. |
| [ArcGIS Online](https://www.esri.com/en-us/arcgis/products/arcgis-online/overview) | Hosted platform that runs in a browser. Publishing and editing depend on your account and privileges. | Publish hosted layers, build web maps, and share them with groups, your organization, or the public. Edit shared layers when enabled. Some operations consume credits. |
| [Google Earth web](https://earth.google.com/web/) | Browser-based. Sign in with a Google account to create and share Drive projects. | Explore imagery and build projects with placemarks, lines, polygons, and slides. [Import supported files](https://developers.google.com/maps/documentation/earth/import-data) as editable features or read-only layers, subject to format and size limits. |
| [Mapbox](https://docs.mapbox.com/) | [Mapbox Studio](https://docs.mapbox.com/console-tools/studio/) is a browser-based visual editor for map styles. Mapbox GL JS is a JavaScript library for websites. | Use Studio to preview changes to colors, labels, and layer visibility, then publish the style and use its URL in your web map. Mapbox services use an access token and may incur [usage charges](https://www.mapbox.com/pricing/). |
| [MapLibre GL JS](https://maplibre.org/projects/gl-js/) | Open-source JavaScript library for websites. | Build interactive maps using your choice of basemap, tiles, and data sources. [Maputnik](https://maputnik.github.io/) is a visual style editor for MapLibre. Applying a style takes more setup than with Studio. Export the style JSON, make it available to your web map, and check that its tiles, fonts, and icons load. |
| [geojson.io](https://geojson.io/) | Free, open-source browser tool. Basic file work requires no account. | Open a GeoJSON file, inspect its attributes, draw or edit features, and save a new file. Useful for a quick visual check before importing or publishing a layer. |

:::note Experimental GIS tools

**[GeoLibre](https://geolibre.app/)** and **[RustGIS](https://rustgis.app/)** are open-source GIS projects under active development. Features can change quickly, and both have a shorter track record in day-to-day GIS workflows. Try a representative dataset and check that the features you need work on your platform before relying on either for fieldwork or production.

- **GeoLibre** offers a browser-based GIS workspace alongside desktop and mobile versions. Its [print layout editor](https://geolibre.app/user-guide/print-layout/) and [built-in story map editor](https://geolibre.app/user-guide/storymaps/) are worth exploring if you want to work on both outputs in the same project.
- **RustGIS** offers desktop, browser, and mobile versions. Its [offline field packages](https://rustgis.app/user-guide/field-work/) can bundle selected features, local basemaps, and referenced photos for use away from a connection. [Supported formats](https://rustgis.app/installation/) vary by platform.

:::

### Work offline or share data with a team

- **Prepare for offline work.** QGIS and ArcGIS Pro can open, edit, and analyze local data without an internet connection. Download the layers and basemaps you need before going offline. For ArcGIS Pro with a Named User license, [authorize offline use](https://pro.arcgis.com/en/pro-app/latest/get-started/start-arcgis-pro-with-a-named-user-license.htm) before disconnecting, if your organization allows it.
- **Decide what people need to share.** A map link lets people see the layers they have access to. A shared feature layer or database can let authorized editors work on the same data. If you share a desktop GIS project that refers to local files, include those files or package the project so others can open its layers.
- **Check access to the data as well as the map.** Before publishing, confirm which layers, attributes, and photos are approved for that audience. If a web map loads a GeoJSON file, viewers can retrieve the file even when some properties are hidden from the pop-ups.

## Publish a web map or story map

### Interactive web maps

- **[Mapbox GL JS](https://docs.mapbox.com/mapbox-gl-js/) or [MapLibre GL JS](https://maplibre.org/maplibre-gl-js/docs/)** give you control over how a map behaves on your site. Use them when you need interactions such as selecting a territory to filter observations or toggling between survey years. Plan for who will update the data and maintain the page.
- **ArcGIS Online** is a starting point when your organization already manages layers and sharing permissions there. Build the map in Map Viewer, configure pop-ups, and set access for both the map and its layers.
- **[qgis2web](https://github.com/qgis2web/qgis2web)** exports a QGIS project as an interactive web page. Upload the exported files to a web server. Check the result in a browser before sharing, since some QGIS styling and settings may not carry over.

### Story maps

- **[Mapbox Storytelling](https://github.com/mapbox/storytelling)** and the **[MapLibre GL Storytelling template](https://github.com/digidem/maplibre-storymap)** provide starting points for stories that change the map view as the reader scrolls. Both require editing the template files and hosting the resulting site. Check which map services and data files the story loads.
- **[Terraso Story Maps](https://terraso.org/terraso-story-maps/)** is a free, open-source tool with a hosted editor for nonprofits and community groups. Build a story in chapters that move the map from place to place, with map layers, text, photos, video, or audio.
- **[ArcGIS StoryMaps](https://www.esri.com/en-us/arcgis/products/arcgis-storymaps/overview)** has a visual editor for combining text, images, and maps. It can use your organization's ArcGIS web maps.
- **[Google Earth projects](https://www.google.com/earth/outreach/learn/create-a-map-or-story-in-google-earth-web/)** work well for a guided tour with places, photos, and views of the terrain.

:::tip Use an LLM to adapt a story map template

An LLM can help you adapt a Mapbox or MapLibre template, for example by setting up chapters or changing which layers appear as readers scroll. Use made-up data while building and keep community records, sensitive locations, and credentials out of prompts and any files the assistant can access. Have a developer review what the site exposes and what it sends to outside services before connecting real data. See our [guide to responsible LLM usage](/guides/llms-and-ai/guide-responsible-llm-usage/).

:::

## Advanced work not covered here

QGIS and ArcGIS Pro also support more involved workflows, often with extensions or other tools. Examples include terrain and raster analysis, remote sensing and change detection, drone imagery processing, LiDAR and 3D, network analysis, topology checks, coordinate transformations, and automated processing. The [QGIS documentation](https://docs.qgis.org/) and [ArcGIS Pro documentation](https://pro.arcgis.com/en/pro-app/latest/help/main/welcome-to-the-arcgis-pro-app-help.htm) cover these in more detail.

:::note For Guardian Connector users

Guardian Connector stores spatial data in PostgreSQL/PostGIS and as GeoJSON files.

- **Use data in a GIS.** Depending on the dataset, start with an export from [GC Explorer](/reference/gc-toolkit/gc-explorer/) or [Superset](/reference/gc-toolkit/superset/), or download an existing GeoJSON file from [File Browser](/reference/gc-toolkit/filebrowser/). See [Use your data in QGIS](/reference/common-workflows/use-your-data-in-qgis/).
- **Import data into Guardian Connector.** Use the [GC Dataset Importer](/reference/gc-toolkit/gc-scripts-hub/dataset-importer/) to import a supported dataset into the warehouse. Use [File Browser](/reference/gc-toolkit/filebrowser/) to upload a GeoJSON file for file storage. If a connector manages the dataset you're editing, see [Clean and re-import a dataset](/reference/common-workflows/cleaning-and-preparing-data/data-cleaning/).
- **Host a web map or story map.** Use [GC HTTP Server](/reference/gc-toolkit/custom-applications/#-gc-http-server) to host a static web map or story map, such as a qgis2web export or a site built with a storytelling template.

:::