---
sidebar_position: 1
tags: [itu-2, itu-3, opu]
---

# Capturing and Verifying External Sensor Readings: Photo & Transcription Workflow

Many field-ready environmental monitoring instruments — such as handheld water-quality meters or mercury testing devices — do not export digital files like CSVs. In practice, the field team reads the value off the device display, takes a photo of that display, and manually transcribes the numbers into a mobile data-collection form.

This guide shows how to make that **"reading + photo"** pattern reliable: design a form that constrains what can be entered, photograph the device so date, time, and units stay auditable, and verify transcriptions at three moments before the data reaches reports.

The worked example uses **water monitoring with a YSI ProDSS meter in [KoboToolbox](/reference/core-integrations/kobotoolbox/)**. The same pattern applies to any external sensor without a digital export.

## The pattern: one reading, one photo

Each form submission represents **one device reading at one site and time** and always contains both parts:

1. **Transcribed numeric fields** — typed values with fixed units, validation ranges, and no free-text units.
2. **A required photo of the device display** — showing the same values, units, parameter mode, and the device's own date/time.

The transcribed numbers make the data queryable for maps, dashboards, and summary reports. The photo makes it verifiable: a Data Manager can always cross-check the typed value against what the screen actually showed.

![YSI ProDSS handheld display showing a logged water sample with date 08/20/26 06:38:19PM and eight parameters: temperature 27.7 °C, barometric pressure 717.8 mmHg, dissolved oxygen 87.5 DO %, specific conductance 11.3 SPC-µS/cm, pH 6.09, turbidity 123.59 FNU, total suspended solids 0.00 TSS mg/L, and depth 10.525 m.](/img/guides/guide-external-sensor-readings/ysi-prodss-display.jpg)

_Figure 1: A good verification photo. The full screen is legible in one frame: device date/time (08/20/26 06:38:19PM), all eight parameters, and every unit (°C, mmHg, DO %, SPC-µS/cm, pH, FNU, TSS mg/L, DEP m). This is the audit trail for the transcribed values below._

## Designing the form in KoboToolbox

Build one KoboToolbox form per monitoring protocol (for example, "Water Quality — ProDSS Reading"). Keep units **fixed in the question label** — never ask the data collector to type or choose a unit per reading.

### 1. Recommended fields

| # | Field (`name`) | Type in Kobo | Why constrained this way |
| --- | --- | --- | --- |
| 1 | `site_id` | `select_one` site list | An option amongst a group — avoids spelling variants of site names |
| 2 | `water_body_type` | `select_one` (river / lake / stream / well / other) | An option amongst a group — keeps categories comparable |
| 3 | `temperature_c` | `decimal`, range `-5 to 45` | Float; negative allowed (cold climates), bounded to plausible water temps |
| 4 | `baro_mmhg` | `decimal`, range `500 to 800` | Float; positive-only realistic atmospheric range at field altitudes |
| 5 | `do_percent` | `decimal`, range `0 to 200` | Float; zero or greater (supersaturation can exceed 100%) |
| 6 | `spc_us_cm` | `decimal`, `>= 0` | Float; conductivity can never be negative |
| 7 | `ph` | `decimal`, range `0 to 14` | Float; pH scale is fixed — catches decimal-point typos like `60.9` |
| 8 | `turbidity_fnu` | `decimal`, `>= 0` | Float; positive only |
| 9 | `tss_mg_l` | `decimal`, `>= 0` | Float; positive only |
| 10 | `depth_m` | `decimal`, range `-1 to 100` | Float; negative allowed (sensor above water datum or shallow offset) |
| 11 | `reading_count` | `integer`, `>= 1` | Integer; e.g. replicate number — rejects `1.5` |
| 12 | `meter_photo` | `image`, required | The device-display photo — mandatory, not optional |
| 13 | `notes` | `text`, optional | Only free-text field; never for numbers or units |

Let Kobo capture the rest automatically: `start`, `end`, `today`, GPS (`geopoint`), and device ID. Do not add a manual "what is today's date?" question — the photo of the device clock plus Kobo's automatic timestamp gives you two independent times to compare (see [Survey Design Best Practices](/reference/core-integrations/kobotoolbox/survey-design)).

### 2. Setting it up in the Form Builder

For each numeric question:

1. Choose **Decimal** (float) or **Integer** — never **Text**. Use **Integer** only for true counts (replicate number); everything from the ProDSS screen is **Decimal**.
2. Check **Required** for every reading and for the photo.
3. Under **Validation → Range**, set the min/max from the table above (e.g. pH: minimum `0`, maximum `14`).
4. Set a clear **validation message**, for example: `"pH must be between 0 and 14. Check the decimal point and try again."`
5. Put the unit in the **Label** (e.g. `Water temperature (°C) — read from ProDSS screen`), so nobody has to guess or convert.
6. For `site_id` and `water_body_type`, use **Select One** with a fixed choice list.

### 3. Equivalent XLSForm (for advanced users)

If you edit the XLSForm directly, the same design looks like this. Or skip the copy-paste and download the ready-to-upload file:

**[Download water_quality_prodss_reading.xlsx](/xlsform-templates/water_quality_prodss_reading.xlsx)**

**survey** sheet — paste exactly as-is, starting with the `type` header row (no title or comment rows above it; Kobo reads row 1 as headers):

```csv
type,name,label,required,constraint,constraint_message
select_one site_list,site_id,Monitoring site,yes,,
select_one water_body,water_body_type,Water body type,yes,,
decimal,temperature_c,Water temperature (°C) — from ProDSS screen,yes,. >= -5 and . <= 45,Temperature must be between -5 and 45 °C
decimal,baro_mmhg,Barometric pressure (mmHg) — from ProDSS screen,yes,. >= 500 and . <= 800,Pressure must be between 500 and 800 mmHg
decimal,do_percent,Dissolved oxygen (DO %) — from ProDSS screen,yes,. >= 0 and . <= 200,DO % must be between 0 and 200
decimal,spc_us_cm,Specific conductance (µS/cm) — from ProDSS screen,yes,. >= 0,Conductance cannot be negative
decimal,ph,pH — from ProDSS screen,yes,. >= 0 and . <= 14,pH must be between 0 and 14
decimal,turbidity_fnu,Turbidity (FNU) — from ProDSS screen,yes,. >= 0,Turbidity cannot be negative
decimal,tss_mg_l,Total suspended solids (mg/L) — from ProDSS screen,yes,. >= 0,TSS cannot be negative
decimal,depth_m,Depth (m) — from ProDSS screen (negative allowed above datum),yes,. >= -1 and . <= 100,Depth must be between -1 and 100 m
integer,reading_count,Replicate number,yes,. >= 1,Replicate number must be a whole number of 1 or more
image,meter_photo,Photo of the meter display (must show values + units + date/time),yes,,
text,notes,Notes (optional),no,,
```

**choices** sheet — every `select_one` type above needs a matching `list_name` here. Same rule: `list_name` headers must be row 1, no comment rows above.

```csv
list_name,name,label
site_list,boca_maniqui,Boca Maniqui
site_list,arroyo_negro,Arroyo Negro
site_list,laguna_centro,Laguna Centro
water_body,river,River
water_body,lake,Lake
water_body,stream,Stream
water_body,well,Well
water_body,other,Other
```

:::tip
Pilot the form with the actual meter in hand. Enter a deliberately wrong value (e.g. pH `60.9`) and confirm Kobo blocks it with your message before deploying. See [Survey Design Best Practices](/reference/core-integrations/kobotoolbox/survey-design) for more on constraints.
:::

:::note Use of data collection tools other than KoboToolbox
The same constraints exist in many other data collection tools: For example, ODK and Survey123 have the same constraints (e.g. `bind::type`, `constraint`, and `required`) as KoboToolbox does, as they  all use XLSForm. CoMapeo has number fields and the ability to take a photo, but more limited validations. If your team already uses one of those tools, keep it — the reading + photo discipline matters more than the app.
:::

## Field protocol: photographing the device display

A transcription is only as good as its photo. Train the team on this 30-second routine:

1. **Stabilize the reading first.** Let the sonde settle, then freeze/hold the screen if the device supports it.
2. **Fill the frame with the display.** The photo must show every value, every unit, the parameter mode, and the device's date/time in a single shot (as in Figure 1 above).
3. **Remove the glare.** Tilt the meter or your body to move reflections and shadows off the screen. Wipe droplets off the screen cover. Retake if any digit is unreadable.
4. **Check before leaving the site.** Zoom in on the phone preview: can you read `6.09` vs `60.9`, `FNU` vs `mg/L`, and the timestamp? If not, retake now — you cannot go back later.
5. **One reading → one photo → one form.** Never reuse a photo across submissions, and never transcribe from memory after the fact.

The device clock in the photo is your backup timestamp: if Kobo's automatic time and the screen time disagree by more than a few minutes, flag it in `notes`.

## QA/QC: three chances to catch errors

Errors get cheaper to fix the earlier you catch them. Check at all three stages:

### Stage 1 — In KoboCollect, before upload (data collector self-check)

- Kobo blocks out-of-range entries immediately via constraints. If it blocks you, **re-read the screen** — do not force the value by changing the form.
- Open the photo thumbnail and compare each typed number digit-by-digit against the screen before tapping _Save_. Pay special attention to decimal points (`6.09` vs `60.9`) and similar-looking parameters (FNU vs TSS).
- Incomplete or blurry-photo records stay on the device as drafts until fixed. Upload only clean records.

### Stage 2 — In KoboToolbox, after sync (Data Manager review)

1. Open each submission in the Kobo **Table view**, then click through to the record to see the `meter_photo` alongside the transcribed fields.
2. Verify: every number matches the photo, units match the label (no °F entered as °C, no depth in cm entered as m), and the device date/time in the photo is consistent with the submission timestamp.
3. Use Kobo's **Edit** action to correct obvious transcription typos, adding a note about what was changed. For unreadable photos or ambiguous values, return the record to the enumerator for clarification rather than guessing.
4. Common error patterns to watch: shifted decimal point, swapped parameters (e.g. turbidity value typed into the TSS field), negative sign dropped, and photos that cut off the units row.

### Stage 3 — In Superset, spotting outliers (analyst review)

Once data flows into the Guardian Connector warehouse:

1. Build a simple Superset table or time-series chart per parameter (e.g. pH over time by site). Out-of-range spikes — a pH of `60.9`, a sudden `0.00` across all parameters — stand out visually even if they passed form validation.
2. Click through to the record, open the attached meter photo (synced alongside the row), and confirm whether it is a real environmental event or a transcription error.
3. **Fix at the source:** correct the value back in KoboToolbox (Stage 2 edit), then let the connector re-sync so the warehouse, dashboards, and reports all update from the single corrected source. Never patch only the warehouse copy.

For dashboard setup, see [Monitor data collection progress](/reference/common-workflows/monitoring-and-analysis/monitor-data-collection-progress/).

## How this flows into Guardian Connector

Once the form above is deployed, follow [From KoboToolbox to Superset](/reference/common-workflows/from-kobotoolbox-to-superset/) to bring the submissions into the warehouse and visualize them: numeric columns become queryable fields for trends per parameter and site, the `meter_photo` attachment travels with each row as audit evidence, and the resulting views feed seasonal summary tables for Council reporting and advocacy.

## 📚 Further reading

- [KoboToolbox integration](/reference/core-integrations/kobotoolbox/) — how Kobo data reaches Guardian Connector
- [Survey Design Best Practices](/reference/core-integrations/kobotoolbox/survey-design) — constraints, naming, and skip logic
- [Monitor data collection progress](/reference/common-workflows/monitoring-and-analysis/monitor-data-collection-progress/) — Superset dashboards for ongoing campaigns
- [KoboToolbox — Question types and constraints](https://support.kobotoolbox.org/constraints_xls.html)
