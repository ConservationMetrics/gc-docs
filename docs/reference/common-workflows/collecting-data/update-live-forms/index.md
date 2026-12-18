---
sidebar_position: 2
slug: /reference/common-workflows/update-live-forms
tags: [itu-3, opu, tsp]
---

# Update live forms without breaking existing data

Most changes to a data collection form are best made before collection begins: pilot it, test it on the channels the team will actually use, and fix what you find. That is the goal. It is not always what happens. Requirements shift, or a mistake only turns up once submissions are already coming in.

This page covers what keeps already-collected data, and the structures built on it, safe. It starts with the rule that applies to any tool, then applies it in [KoboToolbox](/reference/core-integrations/kobotoolbox/) and [CoMapeo](/reference/core-integrations/comapeo/), using [Superset](/reference/gc-toolkit/superset/) charts as a running example of a downstream tool.

Whether old and new records should stay separate or be combined is also a governance decision. The [Data Sharing Protocols guide](/guides/data-sovereignty/guide-data-sovereignty-and-protocols/) covers the community side of that.

## 🧱 The contract: names, types, and meaning

When field data reaches [the warehouse](/reference/gc-toolkit/#warehouse-and-file-storage), each answer ends up in a **column**. The column name comes from the form field's **name**, not its on-screen label: a KoboToolbox question's name, or a CoMapeo field's `tagKey`. The column's **type and meaning** are what its values represent — a measurement in a given unit, a choice value meaning "river", an observation category.

Once a field holds data, that pair is the contract. A lot of things depend on it:

- The warehouse table itself
- Superset datasets, charts, and dashboards built on the table
- GC Explorer views, filters, and map categories
- QGIS layers and projects, exports, scripts, and finished reports or documents

That dependence multiplies. One field can feed several Superset charts, a dashboard, an Explorer view, and a published report at the same time. Break it and you may see the effects in all of them, so check where a field is used before you change it.

Two kinds of edits are easy to confuse:

- **Changing a label or help text** changes what people read in the form, not the column name or the values stored under it. It is safe when the name and the meaning of the values stay the same.
- **Changing a name, a type, or a meaning** changes the contract. A renamed field starts a new column while older rows stay in the old one. A type or meaning change under the same name puts different kinds of values into one column: [ODK Central](https://docs.getodk.org/central-forms/#updating-forms-to-a-new-version) forbids changing a published field's type except to `text`, and [KoboToolbox](https://support.kobotoolbox.org/deploy_form_new_project.html#implications-for-data-structure) warns that it creates inconsistent data and can break reports.

:::important Guardian Connector stores columns as text
The KoboToolbox and CoMapeo connectors add warehouse columns as `TEXT`. A type or meaning change will usually produce no database error; it simply leaves values that look alike to the database but no longer mean the same thing. Check whether the data still means the same, not just whether the sync ran.
:::

**Rule of thumb:** once a field holds data, keep its name and the meaning of its values fixed. Add a new field instead of repurposing an old one.

## 🛠️ Before deployment: plan for change

A few habits at design time make later changes much cheaper:

- **Name for data, not for display.** Choose stable field names — lowercase with underscores is the convention in our [Survey Design Best Practices](/reference/core-integrations/kobotoolbox/survey-design/). In CoMapeo, treat category IDs and field `tagKey`s as permanent. Labels, translations, icons, and colors are for people; names and IDs are for the data.
- **Never reuse a retired name for a new meaning.** Add a new name or choice code instead.
- **Plan for additive change.** Keep existing choice codes and their meanings, and add a new code rather than editing an old one. New questions, fields, and categories are the easiest changes to absorb later.
- **Pilot on a clone.** Test the form in a copy or draft with test submissions, on the exact channels people will use (KoboCollect and web forms, if both). [KoboToolbox's deployment guidance](https://support.kobotoolbox.org/deploy_form_new_project.html#best-practices-for-deploying-forms) recommends testing the preview, the live form, and the mobile app before staff begin collecting.
- **Keep a schema log.** Save each deployed XLSForm or `.comapeocat` file with its date, and record what changed and why. Guardian Connector also keeps a copy of the form definition in [File Browser](/reference/gc-toolkit/filebrowser/) (`dataset_metadata.json` for KoboToolbox; `presets.json` and `fields.json` for CoMapeo), but a short human log is quicker to read when something goes wrong.
- **Agree how devices will get the next version.** Decide the cutover before it is needed: downloading a new form version in KoboCollect, refreshing a web form, or exchanging project data in CoMapeo. People working offline keep using the version they already have until they update.
- **Give each site or record a stable ID from day one.** For example `site_id` or `household_id`. If a later phase needs a new form, that ID is what lets the new table join back to the old one; see [Redesign](#redesign) below.

## 🗓️ When to change: cycles and cutovers

Timing is a separate decision from what changes. Before collection starts, agree whether it is continuous or runs in rounds or seasons, and set start and end dates. Planned changes default to the boundary between cycles.

When a change comes up, ask two questions: is the current form actively producing wrong or unusable data, and can the change wait until the cycle ends?

- **If it can wait**, batch the change into the next cycle. If the next cycle is a substantial redesign, start it as a new form or project, as described under [Redesign](#redesign). Additive changes can often go in earlier without disturbing the cycle.
- **If it cannot wait**, additive changes can usually go live mid-cycle. Breaking changes need a deliberate cutover: treat the data before and after as separate periods rather than changing a type or option meaning in place mid-cycle.
- **If a cutover is unavoidable**, pick a date or moment, tell collectors, redeploy or re-import, and make sure devices update. Record the switch date in your schema log. People working offline keep submitting with the old version until they update, so some submissions may straddle the cutover.
- **Close the period cleanly.** Stop collection in the old form or category set at the cutover and leave old data untouched. Link old and new periods through a stable site or record ID so they can be joined later.

The change ladder below describes what each kind of change does to data.

## 🪜 Changing a live form: the change ladder

Changes fall into four levels by what they do to already-collected rows. Lower rungs are routine; higher rungs need a plan and a check of what relies on the field.

| Level | Examples | What happens to existing rows | What a Superset chart or Explorer view sees |
| --- | --- | --- | --- |
| **Cosmetic** | label, help text, translation, icon, or color | nothing changes; names and values stay the same | display labels may update; data unchanged |
| **Additive** | new optional question or field, new valid choice code, new category | rows stay as they are; the new field is empty for them | existing charts keep working; the new column appears when you add it |
| **Breaking** | renaming a question or field, moving into or out of a group, changing type or meaning, deleting or retiring a field or category | old values stay in the old column; new values go to a new column, or mix in the same column | charts tied to the old column stop updating or mix meanings; views and filters may break |
| **Redesign** | new form, category set, or project for a new phase | untouched in the old dataset; the new dataset starts separately | old charts keep working; combine old and new through a stable ID |

### Cosmetic changes

Changing wording, help text, a translation, an icon, or a color changes what people see, not what is stored. The field name, choice values, and existing answers stay as they were. Form titles and media work the same way.

KoboToolbox's documentation notes that changing a question or choice label does not affect the data structure when the question or choice name stays the same, though previously collected data will show the updated label. In CoMapeo, keep the category ID and field `tagKey` untouched while editing the visible text.

Translations are easy to forget. Whenever you change the wording, update every language the project uses and redeploy where the tool requires it.

### Additive changes

Add a new question or field, a new category, or a new option to an existing list. Existing rows have no value for it, so the new column is blank for older submissions and fills from the moment it goes live.

Leave old names and codes alone. In a select question, give each new choice a new unique value; never reuse a retired value for a new meaning. Earlier tables and charts are unaffected, and you can add the new column to a chart whenever you are ready.

In CoMapeo, adding a field with a new `tagKey` to a category, or adding a category with a new ID, is additive. Give the new field or category its own ID rather than borrowing an old one.

### Breaking changes

This rung covers renaming a field, moving a question into or out of a group, changing a question's type, changing the meaning of a choice value, deleting a question or category, or changing a CoMapeo category ID or field `tagKey`.

Most tools do not delete the stored answers, but they stop presenting them the same way:

- In XLSForm-based tools, a field's identity includes its name and its parent group or repeat. ODK Central's documentation puts it simply: *"Renaming a field is the same as removing a field and then adding a new one."* The [ODK Forum](https://forum.getodk.org/t/backend-consequences-of-modifying-odk-collect-forms/56772) adds that changing which group or repeat a field sits in is like deleting the original field and adding a new one.
- KoboToolbox's [table of deployed-form changes](https://support.kobotoolbox.org/deploy_form_new_project.html#implications-for-data-structure) lists the same effects: a new question name or a new group creates a new column; changing type under the same name mixes values and can break reports; removing choices leaves old answers without labels; deleted questions and choices lose their labels when exporting.
- In Guardian Connector, the KoboToolbox connector adds newly seen columns and keeps the old ones. Old rows stay under the old column; new submissions fill the new one.

The safest general route is **add the new field, keep the old one**:

1. Add a new question or field with a new name and the new meaning.
2. Keep the old question in the definition but stop asking it. In KoboToolbox, hide it with [skip logic](https://support.kobotoolbox.org/skip_logic.html) set to `FALSE` rather than deleting it; [KoboToolbox's deployment guide](https://support.kobotoolbox.org/deploy_form_new_project.html#implications-for-data-structure) recommends this to preserve the structure and retain question and choice labels. In ODK Central, a field with relevance `false()` still appears in default exports; ODK's documentation also describes turning the old field into a `calculate` that pulls the new field's value into the old column when both measure the same thing.
3. If the meaning itself changes, do not copy old values into the new column automatically. Record the mapping between old and new and combine them only where that makes sense for analysis.
4. Test the draft or clone with sample submissions, check what the exports and warehouse columns look like, update translations, then publish or redeploy and make sure devices pick up the new version.

Removing a question can also change how old submissions behave when someone edits them. New required questions, new constraints, or new skip logic may block saving an older record until it is changed. Test that edit flow before publishing.

### Redesign

When a new season, a new monitoring approach, or a very different questionnaire comes along, do not overwrite the live form. Finish or close the old form for collection, leave its submissions and warehouse table intact, and start a new form, category set, or project connected to a new dataset.

Old Superset charts, Explorer views, and exports remain valid for the earlier period. To bring old and new records together in one chart or map, join them through a stable ID such as `site_id` or `household_id`. Without a stable ID you can try matching on site name or coordinates, but expect manual reconciliation. That is why the planning checklist asks for a stable site or record ID from day one.

For CoMapeo, a new project is the clean option for a redesign. Importing a different category set into an existing project replaces the project's categories, whereas a new project starts with fresh category IDs and its own observation and track tables. Keep a stable site ID field in both projects if you want to join them later.

Whether the old and new periods should be combined or kept separate is for the community and project team to decide. The [Data Sharing Protocols guide](/guides/data-sovereignty/guide-data-sovereignty-and-protocols/) is a place to record that choice.

## 🧰 In practice: KoboToolbox

KoboToolbox forms are XLSForm definitions built in the Form Builder or uploaded as a spreadsheet. A change does not reach collectors until you **redeploy**. After that, KoboCollect users must download the new version — manually or on a schedule in the app's form update settings — and web form users see a banner asking them to refresh.

[Survey Design Best Practices](/reference/core-integrations/kobotoolbox/survey-design/) covers naming and structure before launch; this section is about what to do once submissions exist. ODK and ArcGIS Survey123 also use XLSForm and behave closely on field names; see [Compare field data collection apps](/reference/common-workflows/compare-field-data-collection-apps/) for how the tools differ.

**What Guardian Connector sees:** The [KoboToolbox connector](/reference/gc-toolkit/gc-scripts-hub/connectors/kobotoolbox/) writes one table with one row per submission. Each question's name becomes a column; a question inside a group carries the group name in its column name, and repeat groups are spread across numbered columns. On later runs the connector updates edited submissions, adds new columns when it sees new fields, and keeps the old ones.

### A Kobo example

A team is halfway through a dry-season water survey. Their form asks a select question `water_source` with the choices `river`, `well`, and `spring`, and a Superset chart counts submissions by `water_source`.

**Additive: a new choice or question.** The team wants to allow `pond` as a fourth source and to start recording `storage_volume_litres` when the source is a tank. They add the choice with a new choice name `pond`, add a new optional question named `storage_volume_litres`, and redeploy. Existing submissions still have their original `water_source` value and a blank value for the new column. The existing chart keeps working; `pond` appears for new submissions, and a chart of storage volume starts when the question goes live.

**Breaking: replacing `water_source` with a more detailed question.** The team decides `well` hides too much detail and wants a new question `source_detail` with values `river`, `stream`, `well`, `borehole`, `spring`, and `pond`. If they rename `water_source` to `source_detail` and change the choices, KoboToolbox treats `source_detail` as a new variable and creates a new column. Old answers remain under `water_source`; new answers go to `source_detail`. If instead they keep the name `water_source` but change its type or the meaning of its choices, old and new rows end up in the same column with different meanings, which can break reports and mislead anyone reading the chart.

The safer route is to add `source_detail` as a new question, keep `water_source` in the form but hide it with skip logic set to `FALSE` once the team stops using it, and leave both columns in the warehouse. If the team needs old and new answers in one place, create a combined column or view after agreeing how each old choice maps to the new ones. If the meaning is unchanged and only the name was confusing, another option from the [ODK Central docs](https://docs.getodk.org/central-forms/#updating-forms-to-a-new-version) is a `calculate` field that carries the new answer into the old column.

**What the Superset chart sees**

| How the change is made | What a chart counting submissions by `water_source` sees |
| --- | --- |
| **Unplanned:** rename `water_source` to `source_detail` and redeploy | `water_source` keeps the older submissions and receives no new answers; new submissions fill `source_detail`. The chart stops growing at the change date. If the team instead changed the type or choice meanings under the same name, new values mix into the chart as if they meant the old thing. |
| **Planned:** add `source_detail`; keep `water_source` hidden with skip logic `FALSE` | The old chart keeps showing what `water_source` measured, and the new question has its own column. Update that chart, or build a combined view, only after the mapping from old choices to new ones is agreed. Other charts, dashboards, and Explorer views built on `water_source` keep working through the transition. |

Editing old submissions also changes with a redeploy. Adding a required question or a new constraint can stop an older submission from being saved again until someone fills in or fixes the value. KoboCollect users must download the new form version; until they do, they keep submitting with the version on their device, so make sure everyone updates after the redeploy.

## 🧰 In practice: CoMapeo

CoMapeo does not have deployed form versions the way KoboToolbox does. A project uses a **category set** — its categories (presets) and the fields attached to each category — and collects observations and tracks with it. A Coordinator changes the category set by importing a `.comapeocat` file through **Coordinator Tools → Project Categories**; category sets are part of project data and reach teammates when they Exchange. A device that has not exchanged yet keeps using the category set it has.

Inside an observation, each field answer is stored as a tag keyed by the field's `tagKey`, and the observation is linked to its category by its ID/tags. The [CoMapeo connector](/reference/gc-toolkit/gc-scripts-hub/connectors/comapeo/) in Guardian Connector flattens those tags into columns and derives `category`, `color`, and `category_icon` from the project's current presets. It also saves `presets.json` and `fields.json` in [File Browser](/reference/gc-toolkit/filebrowser/).

The official CoMapeo docs cover [changing a category set](https://docs.comapeo.app/docs/changing-categories-set), [building a custom category set](https://docs.comapeo.app/docs/creating-a-custom-categories-set), and [editing observations](https://docs.comapeo.app/docs/editing-observations-and-tracks).

### A CoMapeo example

A territorial monitoring project has a `Water Source` category with a field `water_source_type` (`river`, `well`, `spring`) and a field `condition`. A Superset chart counts observations by `water_source_type`.

**Cosmetic and additive changes.** Renaming the visible label, updating helper text, or changing the icon or color is presentation, as long as the category ID and the field's `tagKey` stay the same. To start recording flow, add a field `flow_rate` with a new `tagKey` and include it on the `Water Source` category; existing observations simply have no value for it. Adding a whole new category with its own new ID is also additive. The Coordinator exports a new `.comapeocat` file and imports it, teammates receive it when they Exchange, and the new column arrives in the warehouse with the next observations.

Avoid editing the auto-generated category ID or field ID columns in the category spreadsheet. The [CoMapeo category spreadsheet plugin](https://github.com/digidem/comapeo-category-spreadsheet-plugin/blob/main/docs/reference/categories-sheet.md) warns that changing a category ID after data collection can break links to existing observations.

**Breaking: changing an existing field or category.** Renaming `water_source_type` to a new `tagKey`, giving a field a different type or set of option meanings under the same `tagKey`, or changing a category ID affects the link to everything already collected. Old observations keep their tags under the old key, and the new definition no longer points at them. Changing an option's meaning under the same key (for example, `well` now covering boreholes too) is the hardest to spot: old and new values look identical but mean different things. Note also that editing an old observation uses the current category definition, so a field removed from a category will no longer be offered when someone opens that observation.

The safe route is to keep existing `tagKey`s and category IDs fixed, and add a new field with a new `tagKey` for new meaning. Keep the old field listed on the category for as long as old observations may need editing; only remove it once you accept it will not appear in the app's edit view.

**What the Superset chart sees**

| How the change is made | What a chart counting observations by `water_source_type` sees |
| --- | --- |
| **Unplanned:** import a category set that changes the field's `tagKey`, changes option meanings, or changes the category ID | Old observations keep their existing tags, but new observations store values under the new key or with different meanings. A chart built on `water_source_type` stops receiving new observations while a new column fills; if meanings changed under the same key, old and new values mix. A changed category ID can stop older observations from resolving to the category, splitting category counts and labels. |
| **Planned:** keep the category ID and `tagKey`; relabel only, or add a new field with a new `tagKey` | Existing chart keeps measuring what it measured, and the new field arrives as a separate column. Update the chart or add a combined view only after deciding how the new field relates to the old one. Other charts, dashboards, and Explorer views are untouched. |

Because CoMapeo spreads category sets through Exchange, choose a cutover moment with the team. Devices that have not exchanged yet keep the old categories and fields, and the archive server only receives changes when a device syncs with it.

## 🚑 If a breaking change is already live

If a rename, type change, or category-set replacement has already gone out, the data is usually not gone — it is just split or relabelled. Work in this order:

1. **Pause and make a copy.** Do not rename or delete anything else. Download the current submissions or export the warehouse table before making further changes.
2. **Reconstruct what happened.** Use your schema log and the form-definition copies in File Browser (`dataset_metadata.json` for KoboToolbox; `presets.json` and `fields.json` for CoMapeo) to list old and new field names or `tagKey`s, their meanings, and the date of the switch.
3. **Consolidate outside the live table.** Keep the old warehouse columns where they are, because Superset datasets and Explorer views point at them. Build a combined column or view with an explicit old-to-new mapping. [Clean and re-import a dataset](/reference/common-workflows/cleaning-and-preparing-data/data-cleaning/) walks through the cleaning and re-import workflow; for CoMapeo edits, [Keep a raw copy while cleaning CoMapeo observations](/reference/common-workflows/cleaning-and-preparing-data/keep-raw-comapeo-observations/) shows how to preserve the uncleaned version.
4. **Update downstream tools deliberately.** Once the combined column is checked, repoint Superset charts and dashboards, GC Explorer views, and any scripts or reports that reference the field. Leave the old column in place.

## Related documentation

- [Compare field data collection apps](/reference/common-workflows/compare-field-data-collection-apps/)
- [Survey Design Best Practices](/reference/core-integrations/kobotoolbox/survey-design/)
- [KoboToolbox integration](/reference/core-integrations/kobotoolbox/) and [CoMapeo integration](/reference/core-integrations/comapeo/)
- [KoboToolbox connector](/reference/gc-toolkit/gc-scripts-hub/connectors/kobotoolbox/) and [CoMapeo connector](/reference/gc-toolkit/gc-scripts-hub/connectors/comapeo/)
- [GC Explorer](/reference/gc-toolkit/gc-explorer/) and [Superset](/reference/gc-toolkit/superset/)
- [Monitor data collection progress](/reference/common-workflows/monitoring-and-analysis/monitor-data-collection-progress/)
- [Clean and re-import a dataset](/reference/common-workflows/cleaning-and-preparing-data/data-cleaning/)
- [Keep a raw copy while cleaning CoMapeo observations](/reference/common-workflows/cleaning-and-preparing-data/keep-raw-comapeo-observations/)
- [Data Sharing Protocols Grounded in Indigenous Data Sovereignty](/guides/data-sovereignty/guide-data-sovereignty-and-protocols/)

## 📚 Further reading

- [KoboToolbox: Deploying forms for data collection](https://support.kobotoolbox.org/deploy_form_new_project.html) — including its tables on changes to deployed forms and device updates
- [KoboToolbox: Adding skip logic](https://support.kobotoolbox.org/skip_logic.html)
- [ODK Central: Managing Forms](https://docs.getodk.org/central-forms/#updating-forms-to-a-new-version) — updating forms to a new version
- [ODK Forum: Backend consequences of modifying ODK Collect forms](https://forum.getodk.org/t/backend-consequences-of-modifying-odk-collect-forms/56772)
- [CoMapeo: Changing Categories Set](https://docs.comapeo.app/docs/changing-categories-set)
- [CoMapeo: Building a Custom Category Set](https://docs.comapeo.app/docs/creating-a-custom-categories-set)
- [CoMapeo: Editing Observations & Tracks](https://docs.comapeo.app/docs/editing-observations-and-tracks)
- [XLSForm documentation](https://xlsform.org/)
