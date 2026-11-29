# Progress

Last updated 2026-11-29. A new session should read this, then `DESIGN.md`.

The project brief (phases, working rules and content) is `livs-website-mega-prompt.md` in the project root. It is git-ignored because it contains personal emails.

## Done

- Phase 1 (plan) and Phase 2 (best practices) approved.
- Phase 3: Astro 7 scaffold, pinned dependencies, content schemas, research area list, lint, format, type check, link check, GitHub Pages workflow and README.
- Impeccable installed (local scope), hooks off in `.impeccable/config.json`, `PRODUCT.md` written. Use only `audit`, `critique` and `polish`; no live mode or Apply; no other design skills.
- Tokens and base styles, alumni schema, shared layout, Home page.

## Next

1. Merge the layout PR (#4), then the Home PR.
2. Run `/impeccable critique` on Home.
3. Phase 4, one page at a time: Team, Projects (add the `#aerial` style anchors Home links to), Publications, News, 404.
4. Phase 5 (real content), then Phase 6 (polish and launch).

Work goes on a branch per task, then a PR, CI, and Ahab merges.

Ahab planned to write the member card, carousel HTML and CSS, and News grouping by year. Tokens, the alumni schema and the header and footer were written for them on request. Ask before writing the others.

## Schedule

6 hours per week.

| Week of | Milestone                                                  |
| ------- | ---------------------------------------------------------- |
| Nov 30  | Finish setup, tokens, alumni schema                        |
| Dec 7   | Header, footer, Home                                       |
| Dec 14  | Team, member card, Projects carousel                       |
| Dec 21  | Publications, News                                         |
| Dec 28  | Real content and checklist review, draft ready about Jan 2 |

After the draft: 404 page, old URL redirects, Lighthouse CI, structured data, launch polish.

## Key decisions

- `DESIGN.md` controls design; the brief controls scope and process. Build from the Figma v4 frames.
- Hand-written CSS, Lucide icons only, no Open Props. npm and Node 26.13.1.
- GitHub Pages for now, possibly UBC later, so the build stays host-agnostic (`SITE_URL`, `BASE_PATH`). Internal links must respect the base path.
- Orange is `#A65F14` for contrast. The header stays white on scroll.
- Pages stay `noindex` until Dr. Shehata approves the content.
- No analytics, preview deploys, per-paper pages or full ARIA carousel pattern.
- No subagents. Raw files go in `content-inbox/` (git-ignored). No personal emails in the repo.
- A missing person reference fails the build through a check in `src/content.config.ts`.
- `npm audit` moderate warnings from the dev-only link checker are accepted.

## Open questions

- Dr. Shehata: research summary, the "Core Vision Methods" area (kept off Home), exact blue, UBC branding, hosting.
- Members: confirm publication status wording for papers still in review before publishing them.
- Content: see the "Still missing" list in the brief. Start `TODO-CONTENT.md` in Phase 5.
