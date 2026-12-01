# Progress

Last updated 2026-11-29. A new session should read this, then `DESIGN.md`.

The project brief (phases, working rules and content) is `livs-website-mega-prompt.md` in the project root. It is git-ignored because it contains personal emails.

## Done

- Phase 1 (plan) and Phase 2 (best practices) approved.
- Phase 3: Astro 7 scaffold, pinned dependencies, content schemas, research area list, lint, format, type check, link check, GitHub Pages workflow and README.
- Impeccable installed (local scope), hooks off in `.impeccable/config.json`, `PRODUCT.md` written. Use only `audit`, `critique` and `polish`; no live mode or Apply; no other design skills.
- `CONTRIBUTING.md` with templates for people, projects, papers, news and alumni; `npm test` covers the publication helpers. Scale-tested with 141 projects, about 220 papers, 39 people and 10 years of news (build about 2 s).
- Full draft of all five pages with real content from `content-inbox/` (branch `site-draft`). What is still missing is in `TODO-CONTENT.md`.

## Way of working (changed 2026-11-29)

Speed over learning: Claude writes everything. No [I WRITE] tasks, and no stopping after each page. Work goes on a branch, then a PR, CI, and Ahab merges.

## Next

1. Merge the draft PR.
2. Fill in `TODO-CONTENT.md` as replies arrive.
3. 404 page, old URL redirects, Lighthouse CI, structured data, `/impeccable critique` and `polish`, launch.

## Schedule

6 hours per week. The full draft was built on Nov 29, ahead of the original plan (draft by about Jan 2). The remaining weeks go to real content, Dr. Shehata's review, and launch polish.

## Key decisions

- `DESIGN.md` controls design; the brief controls scope and process. Build from the Figma v4 frames.
- Hand-written CSS, Lucide icons only, no Open Props. npm and Node 26.13.1.
- GitHub Pages for now, possibly UBC later, so the build stays host-agnostic (`SITE_URL`, `BASE_PATH`). Internal links must respect the base path.
- One accent colour (blue). The orange "Opportunities" label was dropped on Dec 1. The header stays white on scroll.
- Missing content is hidden, not shown in brackets; `TODO-CONTENT.md` is the record of what is missing.
- Pages stay `noindex` until Dr. Shehata approves the content.
- No analytics, preview deploys, per-paper pages or full ARIA carousel pattern.
- No subagents. Raw files go in `content-inbox/` (git-ignored). No personal emails in the repo.
- A missing person reference fails the build through a check in `src/content.config.ts`.
- `npm audit` moderate warnings from the dev-only link checker are accepted.

## Open questions

- Dr. Shehata: research summary, the "Core Vision Methods" area (kept off Home), exact blue, UBC branding, hosting.
- Members: confirm publication status wording for papers still in review before publishing them.
- Content: see the "Still missing" list in the brief. Start `TODO-CONTENT.md` in Phase 5.
