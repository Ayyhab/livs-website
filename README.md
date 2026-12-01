# LIVS@UBCO lab website

Static site built with [Astro](https://docs.astro.build). No server, database or login.

## Setup

1. Install Node 26.13.1 or newer in the 26 line (see `.nvmrc`).
2. `npm ci` installs the exact dependency versions.
3. `npm run dev` starts the site at http://localhost:4321.

## Commands

| Command           | What it does                                       |
| ----------------- | -------------------------------------------------- |
| `npm run dev`     | Local server with live reload                      |
| `npm run build`   | Builds the site into `dist/` and validates content |
| `npm run preview` | Serves the built site                              |
| `npm run format`  | Formats all files                                  |
| `npm run lint`    | Lints the code                                     |
| `npm run check`   | Type checks                                        |
| `npm run links`   | Checks internal links (build first)                |
| `npm test`        | Tests the publication helpers                      |

## Where things live

To add a person, project, paper or news item, see `CONTRIBUTING.md`.

- `src/content/` holds people, projects, news and publications (`.bib`).
- `src/content.config.ts` defines the required fields.
- `src/config/areas.ts` lists the research areas.
- `src/styles/tokens.css` holds the design values from `DESIGN.md`.
- `content-inbox/` is for raw files and is never committed.

## Deploying

Pushing to `main` builds and deploys to GitHub Pages (Settings → Pages → Source: GitHub Actions). Pull requests run the checks without deploying. To host elsewhere, set `SITE_URL` and `BASE_PATH`, run `npm run build` and upload `dist/`.
