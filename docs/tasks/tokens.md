# [I WRITE] Tokens and base typography

Fill `src/styles/tokens.css`, add `src/styles/base.css`, and import both in `src/pages/index.astro` until the shared layout exists. Values come from `DESIGN.md` section 3.

Hints

- `tokens.css` holds only custom properties in `:root`: all 12 colours, two font stacks, the type sizes, the radii and the content width.
- Fonts are installed. Import one CSS file per weight, such as `@fontsource/lato/300.css`. You need Lato 300, 400 and 700, and Geist 600.
- Give each font stack a fallback ending in `sans-serif`.
- `clamp()` scales h1 from 40px to 56px and h2 from 26px up, with no media query. Use `rem` so browser font settings still work.
- Tracking of -3.5% is `-0.035em`.
- `base.css` styles elements only (`body`, `h1` to `h3`, `a`, `:focus-visible`). Component styles come later.

---

Done: see `src/styles/tokens.css` and `src/styles/base.css`.

Checklist

- [ ] Every colour in `base.css` uses `var(...)`, with no hex values
- [ ] Links match "Links and focus", including hover
- [ ] Tab to a link shows the 2px focus ring
- [ ] The network tab shows fonts loading from your own site, not a CDN
- [ ] Check at 375px and 1440px: h1 is about 40px and 56px
- [ ] `npm run build` passes
