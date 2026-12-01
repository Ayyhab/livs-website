# Updating the website

Everything on the site comes from plain files in `src/content/`. You never need to edit HTML. Each task below takes a few minutes.

## Before you start

1. Make a branch: `git switch -c add-<what>` (for example `add-dina-profile`).
2. `npm ci` once, then `npm run dev` and open http://localhost:4321 to see changes as you save.
3. When done: `npm run build`. If a file has a mistake (a missing field, a typo in a field name, a year written as text), the build stops and names the file.
4. Commit, push and open a pull request. When the checks pass and it's merged, the site updates by itself.

Anything not provided yet (a photo, a bio, a link) is simply left out of the file. The site hides it; it never shows `[brackets]`. Note what is missing in `TODO-CONTENT.md`.

## Add a person

1. Copy `src/content/team/_example.md` to `src/content/team/firstname-lastname.md` and fill it in.
2. Photo (optional): a portrait, about 1200px tall, saved as `src/assets/team/firstname-lastname.jpg`. The site crops it to 4:5 and makes smaller copies itself.
3. `order` sets the position on the Team page (smallest first). The director has `director: true`.

Their name is then shown in bold in publications automatically, as long as the BibTeX uses the same surname and the same first name or its initial.

## Add a project

1. Copy `src/content/projects/_example.md` to `src/content/projects/short-name.md`.
2. `area` must be an id from `src/config/areas.ts`. `team` lists team file names (without `.md`); a name that doesn't exist stops the build. People without a team file go in `otherLeads`.
3. `summary` is the 1–2 lines on the card. The text below the `---` is the full description shown when the card is opened.
4. Figure (optional): save it in `src/assets/projects/` and fill in `figure` with a short `alt` description. Without one, the card shows its research area's icon.
5. `order` sets the position within the area (smallest first). Projects with `status: Completed` always go after the others.
6. Not ready yet? Add `draft: true` and the project stays off the site until you remove it.

An area with more projects than fit in a row becomes a carousel automatically.

## Add a paper

Paste the BibTeX entry (from Google Scholar: "Cite" → "BibTeX") into a `.bib` file in `src/content/publications/`. You can add to an existing file or start a new one, such as `mahmoud-soliman.bib`.

- Journal articles, conference papers and theses go into their own sections automatically, newest first.
- A paper that is already in another file (same DOI or title) is shown once.
- Optional: add `code = {https://github.com/...}` inside the entry to show a [Code] link.

## Add news

Copy `src/content/news/_example.md` to `src/content/news/YYYY-MM-DD-short-name.md`. The newest five appear on Home; the News page groups items by year and moves older years into the archive.

## Add an alumnus

Copy `src/content/alumni/_example.md` to `src/content/alumni/firstname-lastname.md`. The Alumni section appears on Team once there is at least one.

## Add or rename a research area

Edit `src/config/areas.ts`: one line per area, in display order. Each area needs an `icon` (a Lucide icon name from lucide.dev/icons). Areas with `showOnHome: true` need a `summary`.

## Change the Home page text

Edit `src/content/home.md`. Contact links without a `url` are hidden until one is added.

## Checks

| Command          | What it checks                               |
| ---------------- | -------------------------------------------- |
| `npm run build`  | Content files are valid, and the site builds |
| `npm test`       | Publication helpers (bold names, code links) |
| `npm run links`  | No broken internal links (run after a build) |
| `npm run format` | Tidies formatting; CI fails without it       |

Design rules (colours, fonts, spacing, what not to use) are in `DESIGN.md`.
