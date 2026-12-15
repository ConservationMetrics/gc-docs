# Guardian Connector documentation (gc-docs)

Docusaurus site for docs.guardianconnector.net. Content is Markdown; `pnpm build` is the check and must pass before you finish. CI builds and deploys from `main`.

`README.md` and `CONTRIBUTING.md` are for humans (local setup, Docker, CLA, branching policy, editor setup). You don't need to read them: everything here that matters for editing content is below.

## Layout

- `docs/` holds the docs, served from the site root (`docs/guides/foo.md` → `/guides/foo/`).
- Sidebars are generated from the `overview/`, `reference/` and `guides/` folders. Order pages with `sidebar_position` in front matter; label and order folders with `_category_.json`. A new page shows up in the sidebar without editing `sidebars.ts`.
- When you add or move a page, check the `sidebar_position` values (or `_category_.json` `position` values) of its siblings. If the new page belongs between existing ones, or two siblings would share a position, renumber the siblings so the sidebar order makes sense.

## Adding a page

- Before finishing, skim the repo for pages that should link to the new one: the section's `index.md`, related guides and reference pages, comparison pages, and "Related documentation" / "See also" lists. Add links where a reader would want them. A page nothing links to is hard to find.
- Link from the new page to related existing pages too.
- `whats-new/` holds the monthly product updates, served by the blog plugin at `/whats-new/`.

## Content rules

- Images go in `static/img/` and are referenced by absolute path, such as `/img/guides/example.png`. What's-new images go in `static/img/whatsnew/`.
- Internal links are root-relative: `/reference/gc-toolkit/gc-explorer/`, `/guides/...`, `/overview/faq/`. Never link to the docs site by absolute URL.
- `onBrokenLinks` is `throw`, so a dead internal link fails the build. Check that the target exists under `docs/` before linking it.
- Tag each doc page with the personas it serves, in front matter: `tags: [itu-1, itu-2]`. Valid tags and what each persona means are in `docs/tags.yaml` (`itu-1`, `itu-2`, `itu-3`, `idm`, `icm`, `opu`, `tsp`). Match the reader's technical level to the tags.

## Writing docs

When drafting a new doc page or substantially rewriting one, load `.agents/skills/writing-docs/SKILL.md`. It points to exemplar pages to match for voice and structure.

## Monthly "what's new" posts

When asked for the monthly product update ("what's new", "monthly updates", product update post), load `.agents/skills/whats-new/SKILL.md` and follow it. It covers extracting changes from the call agenda and transcript, editorial triage, screenshot planning, link and image rules, and validation.

## Scope

- Change only the files the task needs; do not reformat or reorder unrelated content. Renumbering sibling pages and adding cross-links to a new page count as related.
- Do not commit or push unless explicitly asked.
