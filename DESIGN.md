# DESIGN.md: LIVS@UBCO Lab Website (Design v4)

The single source of truth for how the site looks. Read this before writing or changing any UI.

**Figma:** https://www.figma.com/design/3FvsMCrARMpo6aFkwOsqIj
**Build from the "v4" row:** `v4 / Home`, `v4 / Team`, `v4 / Projects`, `v4 / Publications`, `v4 / News`. Reusable parts are in the "Components" section. The "v3" row above it is an older version: ignore it.

## 1. Character

Modern minimal academic site. The structure and calm come from https://www.roylee.sg/ (Home) and https://www.roylee.sg/publications. The headings borrow the confident, tight, near-black typography of a modern product site.
Text-first, lots of white space, bold clear headings. It should feel like a well-kept faculty page with a modern edge, not a startup landing page.

**Audience:** prospective students, collaborators, reviewers and funders. They come to scan research, people and papers quickly.
**Maintainers:** future students with basic Git skills. Layouts must be predictable and driven by content files.

## 2. Hard rules (anti-slop)

Never use:
- Pill chips, badge tags, "eyebrow" labels above headings
- Boxed sections, drop shadows, glassmorphism, nested cards
- Tinted icon squares above headings, emoji, decorative icons (one exception: the grey area-icon tile on project cards without a figure, see section 4)
- Gradients, glows, blurred colour blobs, background patterns
- Hero sections with big CTA buttons ("Get started", "Learn more")
- Auto-playing carousels, scroll-triggered animations, parallax
- Shadows or glows on hover; bounce, spring or attention-seeking motion
- Fake stats, testimonials, lorem ipsum
- Inter, the Tailwind default palette (indigo/violet), shadcn default styling

Always:
- White space and thin 1px lines separate content
- Real underlined text links instead of buttons (exceptions: carousel arrows, form controls)
- Every section gives real information (research, people, papers, projects, news)
- Missing content is hidden by the templates, never shown as `[brackets]` on the site; what is missing is listed in `TODO-CONTENT.md`

## 3. Tokens

### Colour
| Token | Hex | Use |
|---|---|---|
| `--color-ink` | `#111111` | Page titles, section titles, item titles, active nav, carousel arrow icons |
| `--color-heading` | `#222222` | Logo text, names in body copy |
| `--color-body` | `#333333` | Body text |
| `--color-muted` | `#6B7280` | Dates, roles, captions, counts, inactive nav |
| `--color-accent` | `#2E6A9E` | Links and the "@" in the logo ONLY |
| `--color-accent-hover` | `#1C4A73` | Link hover |
| `--color-line` | `#EEF0F2` | Dividers, header and footer borders |
| `--color-control-border` | `#D7DBE0` | Carousel arrow button border |
| `--color-panel` | `#F4F5F7` | The links panel on Home |
| `--color-photo` | `#E9EBEE` | Photo and figure placeholders |
| `--color-bg` | `#FFFFFF` | Page background |

The exact accent blue is still to be confirmed with Dr. Shehata. Change it in one place only.

### Type
- **Headings:** Geist, weight 600 (self-host via Fontsource or the Geist package)
- **Body and UI:** Lato, weights 300 / 400 / 700 (self-host via Fontsource)

| Role | Font | Size / line height | Weight | Tracking | Colour |
|---|---|---|---|---|---|
| Page title (h1) | Geist | 56 / 63 | 600 | -3.5% | ink |
| Section title (h2) | Geist | 28–32 / 1.12 | 600 | -2.5% | ink |
| Item title (h3: names, project titles) | Geist | 18–20 / 1.35 | 600 | -1% | ink |
| Publication title | Lato | 17 / 1.6 | 700 | 0 | heading |
| Body | Lato | 17 / 1.75 | 400 | 0 | body |
| Secondary | Lato | 14–16 / 1.5 | 400 | 0 | muted |
| Nav | Lato | 18 | 300 (active 400) | 0 | muted (active ink) |
| Logo | Lato | 25 | 400 | +2% | heading, "@" in accent |

On phones, scale h1 to about 40px and h2 to about 26px.

### Spacing, shape, layout
- Content column: max 1040–1100px, centred, 32px side padding on small screens (200px gutter at 1440 wide)
- Main padding: 72px top, 80–96px bottom; gap between major sections 72–80px
- List rows: 14–28px vertical padding with a 1px top line
- Corner radius: **16px** on photos, figures, project cards' images and the links panel; 22px (full circle) on carousel arrows; 0 everywhere else
- Breakpoints to test: 375, 768, 1024, 1440

### Links and focus
Links: accent colour, 1px underline, 3px offset, hover accent-hover. Links inside running text keep the underline; link groups outside text (link lists, card links, footer) show it on hover only. Every interactive element has a visible focus ring (2px, accent, 2px offset).

## 4. Components

- **Header (sticky):** white with a 1px bottom line, and it stays white when scrolling (no colour change). Logo on the left (links Home); nav on the right (Home, Team, Projects, Publications, News), 32px apart. On phones the nav collapses to a simple menu button with a plain dropdown list.
- **Footer:** 1px top line, small muted text: copyright and department on the left, "Last updated [build date]" on the right.
- **Links panel (Home):** grey, 16px radius, links stacked one per line under the director photo. Only links that exist are listed.
- **Member card:** 4:5 photo (16px radius), Geist name, muted role, bio cut to two lines with "Read more" (or a click on the card) for the rest, small text links. A missing photo is a plain grey box; a missing bio or links are left out. No border, no shadow.
- **Project card (carousel item):** a third of the column on desktop; a 16:10 figure box at the top of every card (16px radius, the image shown whole on the photo grey, or, until the project has one, a grey tile with its research area's line icon in muted grey: drone, heartbeat, sprout, people, scan, shapes), Geist title, 1–2 line description, a small "Read more" link, muted "Lead: … · Status". Clicking the card (or "Read more") swaps the short description for the full one in place; "Show less" closes it. Cards in a row are the same height, with "Read more" and the Lead line at the bottom. Within an area, ongoing and unlabelled projects come first and completed ones last, each group by its `order` number.
- **Carousel (Projects):**
  - Every Projects area uses it. The arrow buttons appear **only when the cards don't fit**, so a short row on a wide screen looks like a plain row, and on a phone it becomes a carousel.
  - Built on **native horizontal scrolling with CSS scroll-snap** (`overflow-x: auto; scroll-snap-type: x mandatory`), so touch swipe, trackpads and shift+scroll work with no library.
  - Rows show **whole cards only** (3 on desktop, 2 on tablet, 1 on phone), never a cut-off card. The arrows and the count ("4 projects") show there is more, and each arrow click moves to the next full row of cards.
  - Heading row: Geist section title, a muted count ("4 projects"), and **Previous / Next arrow buttons** on the right: real `<button>`s, 44×44px circles, 1px `--color-control-border`, ink chevron icon. Previous is dimmed at the start, Next at the end.
  - A small script (vanilla JS, a few lines) scrolls by one card per click. Without JS it's still a scrollable row.
  - Keyboard: the track is focusable (`tabindex="0"`) with an `aria-label` such as "Aerial Surveillance projects"; arrow keys scroll. Each card is a list item in a `<ul>`.
  - **No autoplay, no dots, no infinite loop.** Respect `prefers-reduced-motion` (no smooth scrolling).
- **Publication entry:** three lines: bold title; "By" plus authors with lab members in bold; venue, location, MM/YYYY, then `[PDF][Code]` bracket links. Optional small award marker after the title.
- **Publication section (by type):** shows the newest ~10 entries, then an underlined "Show all journal publications (N) ▾" link that expands the rest in place. Search filters across everything and expands sections automatically. **Publications are never a carousel.**
- **News row:** fixed-width muted date column (~140px), then text; 1px line above.
- **Year section (News):** native `<details>`/`<summary>`, Geist year title with an ink chevron; the current year is open by default.
- **Search field (Publications):** bottom border only, small "Search" label, filters the list live as you type.

### Motion

Small, quick and quiet. Tokens: `--duration-fast` 150ms (colour), `--duration-base` 250ms (lift, reveal), `--duration-enter` 450ms (page entrance), `--ease-out`.

- Page content fades up 8px once as each page loads. Never on scroll.
- Member and project cards rise 6px on hover or when something inside has keyboard focus. No shadow, no scaling of photos (a scaled photo would spill past the carousel edges). On a project card's icon tile, the icon grows 10%.
- Link groups outside running text (nav, card links, footer, area links) draw their underline in from the left on hover.
- Opening a project card or a News year fades its content in; the News chevron turns.
- Carousel arrows: on hover, ink border and panel-grey fill; a slight press when clicked.
- Everything that moves is off under `prefers-reduced-motion: reduce`, and the hover lift only applies on devices with a pointer that can hover.

## 5. Pages

- **Home:** two columns: photo + links panel (left, ~300px); big Geist title, 3 intro paragraphs with inline links, and the "Opportunities" line with a bold ink label (right). Then Research areas (4 text columns, each title linking to its Projects section) and Recent news (3–5 rows with an "All news" link, shown only when there is news).
- **Team:** Geist title; director block (photo left, bio right); "Researchers and students" grid (4 columns on desktop, 2 on tablet and phone); Alumni as a plain list, shown once there are alumni.
- **Projects:** title, intro ("Use the arrows or scroll sideways to see more."), in-page links to each area, then one section per area using the carousel rules above.
- **Publications:** title + search on one row; one line pointing to Google Scholar and noting lab members are in bold; sections by type (Journal, Conference, Theses, …) with "Show all" expanders; generated from BibTeX.
- **News:** title, intro, collapsible year sections, the last one "2022 and earlier (archive)".

## 6. Review checklist (run before calling any page done)

- [ ] Matches the v4 Figma frame for that page
- [ ] Nothing from "Never use" in section 2
- [ ] Text contrast at least 4.5:1; focus rings visible; `prefers-reduced-motion` respected
- [ ] Works at 375 / 768 / 1024 / 1440; carousel swipes on touch and works with the keyboard
- [ ] All images have alt text; headings in order (h1, then h2, …)
- [ ] `/impeccable audit` and `/impeccable critique` run, with P0 and P1 findings fixed
