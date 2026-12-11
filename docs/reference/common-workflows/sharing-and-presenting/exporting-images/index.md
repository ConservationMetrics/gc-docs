---
sidebar_position: 3
tags: [itu-1, itu-2, itu-3, idm, opu, tsp]
---

# Export a chart or dashboard as an image

A static image is an easy way to share your work: a snapshot of a state, a chart for a slide deck, or a visualization that complements a narrative report. It works offline, needs no account, and can easily be input into WhatsApp / Signal, email, or a printed handout.

The catch is that an image is a copy, not a live view. This page covers how to get one out of [Superset](/reference/gc-toolkit/superset/) and [GC Explorer](/reference/gc-toolkit/gc-explorer/), when an image is the right choice, and what to check before sharing it.

## Image or live link?

| Use an image when... | Share a live link when... |
| :--- | :--- |
| You are presenting a slide deck, or preparing a printed report or PDF | The data keeps changing and the audience should see the latest |
| You are sharing over WhatsApp / Signal or email with people who have no Guardian Connector account | The audience needs to filter, hover for tooltips, or drill into details |
| You need to show exactly what the data looked like on a given date | The recipients already have access, and a stale copy would be misleading |
| You are complementing a written narrative with one clear visualization | The data is sensitive and access control matters |

:::tip

You can use both if needed: a static image in the deck, and a live link (or QR code) for anyone who wants to explore further.
:::


## Superset

In Superset, you can export images for a single chart, for a chart embedded in a dashboard, or for an entire dashboard.

### A chart in Explore

1. Open the chart and set the filters you want.
2. Open the **⋮** (more actions) menu in the top right of the chart.
3. Choose **Download** → **Data export options** → **Export all data** → **Export screenshot (jpeg)**.

The image contains the chart itself. It does not include the chart title or description, so you may want to put those in the slide or report caption.

### A chart on a dashboard

1. Open the dashboard.
2. Optionally, you can interact with any dashboard filters.
3. Hover over the chart card and open its **⋮** menu.
4. Choose **Download** → **Download as image**.

You get a PNG of the chart. If you used dashboard filters, the exported image of your chart will be filtered as well. The same submenu has **Export to .CSV** and **Export to Excel** if you need the numbers rather than a picture.

### A whole dashboard

1. Open the dashboard in the state you want to share: filters, time range, and active tab.
2. Open the **⋮** menu in the dashboard header.
3. Choose **Download** → **Download as Image** for a PNG, or **Export to PDF** for a paginated file.

What you see is what you get. The image is generated from the page as it is currently displayed, so set the filters and switch to the tab you want before exporting. Charts that are collapsed or on another tab are not expanded automatically.

### When you need the data instead

If the goal is to reuse or check the numbers, export the data rather than a picture of it. The same **Download** submenu offers **Export to .CSV** and **Export to Excel**, and Explore adds **Export to .JSON**. The values stay intact, and you can re-chart them, combine them with other data, or verify the figures. A screenshot of a table is rarely useful for that.

## GC Explorer

GC Explorer does not currently have a built-in "export as image" button; its exports are data exports (CSV, GeoJSON, and KML). In the absence of a built-in feature, there are two good ways to get a picture.

### Take a screenshot of the view

1. Open a view in GC Explorer.
2. Set the date range and column filters you want.
3. Use your operating system's screenshot tool. (Some options to do this are described below.) Capture the map together with its legend so the image can be read on its own.

### Export the source data and make the map elsewhere

If you need a print-quality map, a different layout, or more control over styling, do not screenshot the screen. Export the data and open it in a GIS tool:

1. Use the CSV, GeoJSON, or KML export on the Map or Alerts view. Active filters apply to the export; see [Exporting Data](/reference/gc-toolkit/gc-explorer/#exporting-data).
2. Open the file in [QGIS](/reference/companion-applications/qgis/), following [Use your data in QGIS](/reference/common-workflows/use-your-data-in-qgis/). (Or use a different GIS tool of your choosing.)
3. Style the map layout, and produce the image for your report from there.

## Use your operating system's screenshot tool

Any app — a dashboard, a map, a chat thread, a spreadsheet — can be captured with the screenshot tool built into your computer. The screenshot tool will capture what you are looking at and save it as a file in your computer.

| System | Whole screen | One window | Part of the screen |
| :--- | :--- | :--- | :--- |
| **macOS** | `Cmd` + `Shift` + `3` | `Cmd` + `Shift` + `4`, then `Space` | `Cmd` + `Shift` + `4` |
| **Windows** | `PrtScn` | `Alt` + `PrtScn` | `Win` + `Shift` + `S` |
| **Linux (GNOME)** | `PrtScn` | `Alt` + `PrtScn` | `Shift` + `PrtScn` |

On macOS, `Cmd` + `Shift` + `5` opens a toolbar with all the options. On Windows, `Win` + `Shift` + `S` opens the Snipping Tool. On Linux, the exact shortcuts vary with the desktop environment; the screenshot tool usually opens from the system menu.

A good third party screenshotting tool that we recommend is [Flameshot](https://flameshot.org/).

A few tips:

- Capture the app window rather than the whole desktop, so browser tabs, bookmarks, and notifications stay out of the picture.
- Hide personal information first: names in a sidebar, email addresses, avatars, open chats, and the browser tab titles.
- Take the screenshot after setting filters, so the image matches the story in the text.

## Related

- [Dashboards for stakeholders](/reference/common-workflows/sharing-and-presenting/dashboards-for-stakeholders/)
- [Apache Superset](/reference/gc-toolkit/superset/)
- [GC Explorer: Exporting Data](/reference/gc-toolkit/gc-explorer/#exporting-data)
- [Use your data in QGIS](/reference/common-workflows/use-your-data-in-qgis/)
- [QGIS](/reference/companion-applications/qgis/)
