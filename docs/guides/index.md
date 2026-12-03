---
sidebar_position: 0
tags: [itu-2, itu-3, idm, opu, tsp]
---

# Introduction

Welcome to the guides & tutorials section of the Guardian Connector documentation! This section provides comprehensive, step-by-step guidance to help Indigenous community organizations make the most of the tools and workflows available across the Guardian Connector ecosystem.

## What You'll Find Here

Our guides & tutorials are crafted with community needs in mind, focusing on practical skills that support Indigenous guardianship objectives: environmental monitoring, data sovereignty, and conservation advocacy. Whether you're new to digital data collection or looking to expand your technical capabilities, these guides provide clear, accessible instruction.

:::note
Most of these guides are actually not about Guardian Connector itself! Rather, they are about tools and workflows that are integrated with Guardian Connector, or about the principles of Indigenous data sovereignty and guardianship.
:::

## Available Learning Resources

### [KoboToolbox: Data Management Syllabus](./data-collection/syllabus-data-management-with-kobotoolbox/)

A comprehensive 4-week self-paced learning program that takes you from KoboToolbox basics to advanced data management techniques. Perfect for communities looking to establish robust mobile data collection workflows.

**What you'll learn:**
- Creating and deploying surveys for field data collection
- Managing data quality and validation
- Advanced form design with skip logic and calculations
- Data analysis and export strategies
- Integration workflows with other Guardian Connector tools

**Format:** Weekly modules with video tutorials, reading materials, and practical exercises.

### [Capturing and Verifying External Sensor Readings](./data-collection/guide-external-sensor-readings/)

A practical workflow for sensors without digital exports (such as handheld water-quality meters): design a KoboToolbox form that constrains entries to valid numbers and units, photograph the device display so date, time, and units stay auditable, and verify transcriptions before they reach reports.

**What you'll learn:**
- Constraining form fields (integer vs. decimal, positive/negative ranges, fixed choice lists) with water-monitoring examples
- Photographing device displays so values, units, and timestamps stay legible
- Catching errors at three stages: KoboCollect before upload, KoboToolbox review, and Superset outlier spotting
- How reading + photo records flow into Guardian Connector views and summary reports

**Format:** Single-page guide with a worked KoboToolbox example and a YSI ProDSS field photo.

### [Camera Traps: Deployment and Collecting Data](./biodiversity/guide-camera-trap-deployment/)

A practical guide for documenting camera trap deployments, maintenance, and retrievals. Includes a field protocol for preparing equipment, deploying and servicing cameras, and processing SD cards. Designed to help communities keep a reliable record of which camera was placed where, during what period, and under what conditions — so later imagery can still be mapped, compared, and reused.

**What you'll learn:**
- Distinguishing Monitoring Sessions, locations, cameras, and deployments so identifiers stay consistent
- Which deployment metadata to record, including Camtrap DP fields
- Choosing a data collection tool such as CoMapeo, ODK, KoboToolbox, or a simple form
- Following a field protocol for deployment, maintenance, retrieval, and SD card handling
- Organizing photos and videos by project, Monitoring Session, and camera

**Format:** Multi-page guide (concepts, metadata, tools, field protocol, and media organization) with tables, practical examples, and a ready-to-use CoMapeo category set.

### [Timelapse: Setting up a Project for Camera Trap Annotation](./biodiversity/guide-timelapse-project/)

A detailed, hands-on guide for setting up camera trap data analysis projects using Timelapse software. Designed to help communities document wildlife presence and biodiversity in their territories.

**What you'll learn:**
- Organizing camera trap media for analysis in Timelapse
- Creating custom annotation templates with community-specific species names
- Metadata management and folder organization
- Image review and tagging workflows
- Exporting data for further analysis and reporting

**Format:** Step-by-step tutorial with screenshots, practical examples, and downloadable resources.

### [iNaturalist: Community Biodiversity Monitoring](./biodiversity/guide-inaturalist/)

An overview of using iNaturalist to document plants, animals, and other organisms during community fieldwork — including how observations become Research Grade, when they may be exported to GBIF, and how to pull project data into Guardian Connector.

**What you'll learn:**
- Recording georeferenced observations with photos or sound for shared community projects
- How Research Grade status and data licenses control whether observations reach GBIF
- Privacy options such as obscured or private coordinates for sensitive species
- Setting observation licenses (including All Rights Reserved) to keep data out of global archives
- Importing public project observations into Guardian Connector with **iNaturalist: Fetch Observations**

**Format:** Single-page guide covering use cases, licensing, GBIF export, and Guardian Connector integration, plus links to official iNaturalist help.

### [AudioMoth: Bioacoustics Basics](./biodiversity/guide-audiomoth/)

An overview of the AudioMoth sensor workflow, covering the full lifecycle of deploying, maintaining, and managing data from AudioMoth bioacoustic sensors.

**What you'll learn:**
- Preparing AudioMoth devices and microSD cards before deployment
- Programming recording schedules, gain, sampling rate, and time sync
- Field deployment, mounting, and LED checks
- Mid-season checks, redeployment, and required deployment metadata
- Offloading SD cards and organizing audio for project storage

**Format:** Step-by-step guide covering sensor preparation through data management, plus testing and troubleshooting appendices.

### [GBIF: Discovering and Publishing Biodiversity Records](./biodiversity/guide-gbif/)

A guide to using [GBIF](https://www.gbif.org/) as a discovery and inventory tool for public biodiversity records in or near a territory — and to deciding whether community observations should be published there.

**What you'll learn:**
- How museums, research projects, and citizen-science platforms publish occurrence records to GBIF
- Summarizing who collected data, which species appear, and over what period with the [GBIF Map Search](https://conservationmetrics.github.io/gbif-map-search/) tool
- Downloading occurrence records as Darwin Core Archive for mapping and analysis
- Reasons to share — or not share — community observations through GBIF
- Using GBIF's Excel templates when publishing, or reaching out about a Scripts Hub mapping workflow

**Format:** Single-page guide covering discovery, import, and publishing decisions, plus links to GBIF and Indigenous data-governance resources.

### [Local Contexts: Annotating Datasets with TK/BC Labels](./data-sovereignty/guide-local-contexts/)

A practical workflow for communities that want to use [Local Contexts](https://localcontexts.org/) TK and BC labels with Guardian Connector: set up a Hub project, curate labels, sync them into your warehouse with Windmill, and apply chosen labels to specific datasets without altering the underlying data table.

**What you'll learn:**
- Creating a Local Contexts Hub Community project and curating TK/BC labels
- Configuring Windmill resources and running **Local Contexts: Fetch Labels**
- Using the **GC Local Contexts Annotations** app to map labels to warehouse tables
- How per-dataset label metadata (`__lc_labels`) is stored separately from dataset rows

**Format:** Multi-page guide (Hub project and labels, Fetch Labels script, Annotations app) plus links to official Local Contexts documentation.

### [Data Sharing Protocols Grounded in Indigenous Data Sovereignty](./data-sovereignty/guide-data-sovereignty-and-protocols/)

A comprehensive guide for creating data sharing protocols grounded in Indigenous Data Sovereignty principles, designed for communities looking to establish ethical and community-controlled data governance frameworks.

**What you'll learn:**
- Understanding Indigenous Data Sovereignty and the CARE Principles
- Establishing community-controlled data sharing protocols
- Implementing Free, Prior, and Informed Consent (FPIC) frameworks
- Creating Memorandums of Understanding for data partnerships
- Protecting sensitive cultural and territorial information
- Building capacity for community data governance

### [Preparing Mining Alert Field Briefings](./land-monitoring/guide-mining-alert-field-briefings/)

An example workflow for monitoring leads: review change detection alerts in GC Explorer, export them, analyze mining sites in QGIS (distance to river and village), and print per-site briefing maps to take to community meetings before a field visit.

**What you'll learn:**
- Reacting to alerts via WhatsApp notifications, or reviewing accumulated alerts in Explorer before planning a field trip
- Grouping related alerts into incidents and exporting alerts as GeoJSON/KML
- Combining new alerts with historical mining areas from File Browser
- Calculating distance from rivers and villages for each site in QGIS
- Designing per-site print layouts with labels, scale, and north indicator for field use

### [From Mining Alerts to Drone Maps](./land-monitoring/guide-drone-photogrammetry-workflow/)

A workflow for monitoring teams to assess remote mining sites without costly expeditions: export alert areas as KML, fly an automated photogrammetry mission, stitch the photos into an orthomosaic with OpenDroneMap (locally) or Geostitch (cloud), and print the result into the same briefing packets and reports used for community visits.

**What you'll learn:**
- Exporting mining alerts as KML for import into a drone mission planner (MavenRoute as worked example)
- Setting overlap, altitude, and mission size so a site is captured in one battery
- Why automated flights guarantee photogrammetry success, and what to check before leaving the site
- Processing imagery on a beefy computer with WebODM, or in the cloud with Geostitch
- Loading the orthomosaic in QGIS and dropping it into existing briefing print layouts

### [Turning Monitoring Tracks into Field Trip Reports](./land-monitoring/guide-monitoring-field-trip-reports/)

A post-fieldwork workflow for monitoring teams: take the GPS tracks already recorded during a monitoring field trip and turn them into a one-page report for the community — surfacing the effort the field trip cost and backing up which planned sites were actually reached and verified.

**What you'll learn:**
- Recording field trips so GPX files stay usable (one track per team per day, site-named waypoints)
- Extracting distance, elevation gain, and moving/stopped time with in-browser tools (nothing uploaded)
- Verifying in QGIS which planned alert sites the tracks physically reached
- Building a one-page field trip report: route map, effort box, and per-site findings table
- Archiving tracks into the instance so cumulative effort per season accumulates automatically

### [Responsible Use of AI Assistants](./llms-and-ai/guide-responsible-llm-usage/)

A practical guide for anyone using ChatGPT, Claude, or similar tools, including Indigenous Peoples' organizations and other groups. You can follow it with or without Guardian Connector. It explains which information stays in your own systems, how to turn off model training, and how to keep communications in your own words.

**What you'll learn:**
- Which files, locations, names, recordings, and partner messages to keep out of AI chats
- How to ask a general question, or get help with a formula, using column names and made-up examples
- Where to turn off training in ChatGPT and Claude, and what that switch does and does not change
- Why reports, emails, and community briefings should be written by a person who knows the context

**Format:** Single-page guide with a simple test, setting steps, and a short example of a safe prompt.

## Support and Community

These tutorials are living documents that evolve based on community feedback and needs. If you have questions, suggestions, or would like to share how you've adapted these workflows for your community, we encourage you to reach out and contribute to the collective learning process.

---

*Ready to get started? Choose your learning path above and begin building the technical skills that support your community's monitoring, conservation, and advocacy work.*
