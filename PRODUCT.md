# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- Primary: prospective students who want to see research areas, people and openings.
- Also: collaborators, reviewers and funders who scan research, people and papers.
- Maintainers: future lab students with basic Git skills.

## Product Purpose

The website of LIVS@UBCO (Laboratory for Interdisciplinary Vision Systems), Dr. Mohamed Shehata's lab at UBC Okanagan. It replaces https://mshehata.ok.ubc.ca/. Success means Dr. Shehata is happy with it, and a student can add a person, project, paper or news item in under 5 minutes without touching HTML.

## Operating Context

Pages: Home, Team (with alumni), Projects, Publications, News (with an archive) and 404. Content lives in Markdown/YAML files, plus BibTeX for publications.

## Capabilities and Constraints

- Static output only: no database, login or server code.
- Must hold 100+ projects, 200+ papers and years of news.
- Minimal JavaScript: carousel arrows, publication search and "Show all".
- Research areas come from a config list.
- GitHub Pages for now, possibly UBC hosting later.
- Pages stay `noindex` until Dr. Shehata approves the content.
- Undecided: research summary, the "Core Vision Methods" area, exact blue, UBC branding, hosting.

## Brand Commitments

- Name: LIVS@UBCO.
- Keep the blue from the current site.
- `DESIGN.md` controls all visual decisions.

## Evidence on Hand

Member replies, posters, slides and BibTeX are in `content-inbox/` (git-ignored). News, alumni, funding sources, partners and the full publication list are still missing. Use `[placeholders]`; never invent facts.

## Product Principles

1. Simple to maintain and easy to scale, with nothing complicated.
2. Every section gives real information.
3. Use members' own wording; don't embellish.
4. Text first, so visitors can scan quickly.

## Accessibility & Inclusion

WCAG 2.1 AA, including the carousel (keyboard, focus, labels, reduced motion).
