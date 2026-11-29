# Shared layout: header and footer

Build one layout that every page uses. Design: `DESIGN.md` sections 3 and 4, and the header and footer in the Figma v4 frames.

Files

- `src/layouts/Base.astro`: `<head>`, header, `<main><slot /></main>`, footer. Move the style imports here from `index.astro`.
- `src/components/Header.astro` and `src/components/Footer.astro`
- `src/styles/utilities.css`: `.container`, `.skip-link`, `.list-reset`. The tokens it needs are already in `tokens.css`.
- `src/pages/`: `team.astro`, `projects.astro`, `publications.astro`, `news.astro`, each only a layout and an `h1`, so the nav links work and CI's link check passes

Hints

- `Base.astro` takes a `title` prop. Keep `<meta name="robots" content="noindex" />`.
- Build every internal link from `import.meta.env.BASE_URL`. It may or may not end in `/`, so handle both. On GitHub Pages the site lives under `/livs-website/`.
- Use `<header>`, `<nav aria-label="Main">`, `<ul>` and `<footer>`.
- Mark the current page with `aria-current="page"` and style that attribute.
- `position: sticky` needs a `top` value. The header stays white.
- Mobile menu: native `<details>`/`<summary>` needs no JavaScript. Give it a visible "Menu" label or an accessible name.
- Footer date: `new Date()` in the frontmatter runs at build time.
- Footer wording: the text in the Figma footer. UBC branding is undecided.
- Icons, if needed, come from `@lucide/astro`.

Checklist

- [ ] All five pages use the layout, with one `h1` each
- [ ] Logo links Home; only the "@" is accent blue
- [ ] Nav: 32px gaps, muted, current page in ink at weight 400
- [ ] Header stays at the top when scrolling, with a 1px bottom line
- [ ] Footer: 1px top line, small muted text, "Last updated [build date]" on the right
- [ ] Skip link appears on the first Tab and jumps to `main`
- [ ] Menu works by keyboard at 375px
- [ ] No sideways scroll at 375, 768, 1024 and 1440
- [ ] `npm run format:check`, `lint`, `check`, `build` and `links` pass
- [ ] `BASE_PATH=/livs-website npm run build` then `BASE_PATH=/livs-website npm run links` passes
