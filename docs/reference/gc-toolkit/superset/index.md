---
sidebar_position: 4
tags: [itu-1, itu-2, itu-3, idm, opu, tsp]
---

# Apache Superset

[Apache Superset](https://superset.apache.org/) is a modern, enterprise-ready business intelligence platform that provides rich data visualization and exploration capabilities. It supports a wide variety of visualizations, from simple to complex charts, and allows users to create interactive dashboards. Superset is designed to be intuitive for both technical and non-technical users, making it ideal for sharing insights across diverse stakeholder groups.

:::note
We do not build or maintain Superset ourselves. It is a third-party tool that we integrate with Guardian Connector.
:::

## Why Superset is Integrated with Guardian Connector

- **Data Visualization**: Creates compelling visual narratives from collected data to support advocacy efforts
- **Interactive Dashboards**: Enables real-time monitoring dashboards for biocultural or environmental indicators
- **Stakeholder Communication**: Provides accessible visualizations for sharing findings with communities, policymakers, and funders
- **Multi-source Integration**: Connects data from various sources into unified views
- **Self-service Analytics**: Allows non-technical users to explore data and create their own basic visualizations
- **Export and Sharing**: Enables easy sharing of insights through embedded dashboards and exported reports
- **Scalable Architecture**: Handles large datasets efficiently for comprehensive analysis

## Documentation

For detailed information about using Apache Superset, visit the [official Apache Superset documentation](https://superset.apache.org/docs/intro/). 

## Other Resources

- [User Roles and Permission Mapping](./user-roles.md) - How Guardian Connector user roles synchronize with Superset roles (`Admin`, `Alpha`, `Gamma`, and `Public`)
- [Useful Superset Charts and Visualizations](./charts/charts.md) - How to pick and use chart types, including multi-dimensional filtering and custom HTML dashboards with the Handlebars chart
- [Export a Chart or Dashboard as an Image](/reference/common-workflows/sharing-and-presenting/exporting-images/) - How to get a static image out for slides and reports, and when a live link is the better choice
- [Helpful Superset SQL Queries for Charts](./queries.md) - Recipes for common SQL queries to improve your Superset datasets and charts
- [Troubleshooting](./troubleshooting.md) - Solutions for common Superset issues