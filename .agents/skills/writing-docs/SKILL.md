---
name: writing-docs
description: Write or substantially revise a Guardian Connector documentation page in gc-docs (a guide, tutorial, reference page, comparison, or integration page). Use when asked to draft a new doc, rewrite an existing one, or add a significant section. Not for the monthly what's-new post, which has its own skill.
---

# Writing Guardian Connector docs

The house style is best learned from examples, not rules. Before drafting, read the exemplar closest to the page you are writing, and skim one other. Match their voice, structure, and conventions.

## Exemplars

| Page | Read it for |
|---|---|
| `docs/reference/gc-toolkit/gc-explorer/index.md` | A page describing core Guardian Connector functionality: a one-paragraph summary of what the app does and where its data comes from, then the features (views, exporting, configuring) under emoji H2s, with tips on practical workflows and a closing "which version am I using?" section. |
| `docs/reference/gc-toolkit/gc-scripts-hub/dataset-importer.md` | A how-to page for a single Guardian Connector tool: a summary of what it does, a "What this tool does" list, a numbered step-by-step walkthrough with bold UI paths, "After you import" next steps that link to the related GC tools, then tips and troubleshooting and "See also". |
| `docs/reference/gc-toolkit/superset/queries.md` | A recipe collection: short intro with admonitions on when and how to use the recipes, guidance on using LLMs responsibly (with a copyable prompt), then grouped recipes, each with a descriptive heading, a code block, and a before/after example table. |
| `docs/reference/core-integrations/comapeo/camera-trap-deployment.md` | A reference page for a downloadable artifact or configuration: what it is, a download link, a field-mapping table, then customization guidance field by field. |
| `docs/reference/common-workflows/collecting-data/compare-field-data-collection-apps/index.md` | A comparison page: plain, neutral framing of what the page does and doesn't cover, a staleness warning with a date, a symbol legend, feature tables with linked evidence, `### Notes` sections with more information (when needed) that the table cells link to. |
| `docs/guides/biodiversity/guide-gbif/index.md` | A conceptual guide: what a tool is, why a community might use it, and the governance trade-offs, written from the community's point of view. Question-style H2s, emoji H3s for use cases, admonitions that carry real content, "Reasons to… / Reasons not to…" framing. |
| `docs/guides/biodiversity/guide-timelapse-project/` (`index.md`, then a `step-*.md`) | A multi-page, step-by-step guide: an `index.md` introduction with scope and key resources, then numbered `step-N-*.md` pages and `appendix-N-*.md` pages. Numbered actions with bold lead-ins, UI paths in bold (**File → Load template**), keyboard shortcuts, captioned screenshots. |

## What the exemplars have in common

- **Write for the reader named in the tags.** Read the personas in `docs/tags.yaml` for the tags you choose. An `itu-1` page needs plainer language and more hand-holding than an `itu-3, opu, tsp` page.
- **Community first.** Explain why a community organization would care before explaining how. Treat data sharing and hosting as governance choices with valid outcomes either way, and link to the data sovereignty guide (`/guides/data-sovereignty/guide-data-sovereignty-and-protocols/`) where relevant.
- **Honest about limits.** Say what a tool can't do, what the page doesn't cover, and where data may be incomplete or stale.
- **Avoid false dichotomies when contrasting tools.** Don't sort tools into neat opposites ("CoMapeo works offline, KoboToolbox needs internet"; "X is simple, Y is powerful") when the real difference is one of degree, setup, or workflow. Most tools overlap more than a one-line contrast suggests. Say what each does, the conditions or preparation involved ("KoboCollect supports offline collection; web forms need preparation"), and where they genuinely differ. If a contrast only holds with caveats, state the caveats or drop the example.
- **Link out rather than duplicate.** Point to upstream docs (CoMapeo, KoboToolbox, GBIF…) for depth, and keep this page about the Guardian Connector context. Cross-link related gc-docs pages.
- **Admonitions carry real content**, not decoration: `:::note` for caveats, `:::tip` for practical shortcuts and pointers to related guides, `:::important` / `:::warning` for things that cause harm or bad data if missed. Give them a title when it helps (`:::note For Guardian Connector users`).
- **Common closing sections:** `## Related documentation` for gc-docs links and `## 📚 Further reading` for external sources.
- **Sentence-level:** short paragraphs, plain words, bold for key terms on first use and for UI labels, and concrete examples ("a guardian program might log useful plant locations…").

## Additional notes on language and terminology

- **Use precise technical language.** Describe what actually happens to data and which system or component performs the operation. Avoid vague expressions such as data "reaching," "flowing into," or "landing in" the warehouse when the intended meaning is that a connector retrieves data and writes or updates records in a database table.
- **Use consistent terminology.** Distinguish between records (rows), fields, columns, values, datasets, and tables. Use established Guardian Connector terminology and the terminology of integrated tools where appropriate. Avoid substituting synonyms for variety when they have different technical meanings.
- **Write in connected, complete sentences.** Avoid sequences of short, punctuated sentences intended to create emphasis or dramatic effect. Explain related ideas together and make their relationships explicit.
- **Use descriptive headings and bullet lead-ins.** Describe the subject or recommended practice directly. Avoid slogans, rhetorical devices, and overly condensed phrases such as "Name for data, not for display," "Close the period cleanly," or "Pilot on a clone."
- **Avoid unnecessary metaphors and invented terminology.** Prefer established concepts over phrases such as "the change ladder," "the data contract," or "breaking the chain," unless these terms have a specific, established technical meaning in the context.
- **Use measured, descriptive language.** Explain consequences, conditions, and limitations without dramatizing them. Avoid sweeping claims, artificial contrasts, rhetorical flourishes, and persuasive language.
- **Keep recommendations proportional.** Distinguish between technical requirements, recommended practices, and optional approaches. Avoid absolute instructions such as "never" or "always" unless the underlying technical behavior or risk warrants them.

## Mechanics

The repo rules in `AGENTS.md` apply: front matter with `sidebar_position` and persona `tags`, images in `static/img/<section>/<page>/` referenced by absolute path, root-relative internal links, and a passing `pnpm build`.

For a new folder of pages, add a `_category_.json` (copy a sibling's). For a multi-page guide, put the overview in `index.md`.

## Before finishing

- Review technical descriptions for precision. Is it clear which component performs an operation, what happens to the data, and under what conditions?
- Review the prose for unnecessary metaphors, slogans, fragmented sentences, rhetorical contrasts, and vague technical language. Replace these with direct, descriptive explanations.
- Re-read the draft beside the exemplar you chose: does it sound like the same team wrote it?
- Check every internal link target exists, and run `pnpm build`.
- List anything you assumed or could not verify (feature claims, version-specific behavior, screenshots still needed) in your reply to the user, rather than stating it as fact in the page.
