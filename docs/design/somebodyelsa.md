<!-- docs/design/somebodyelsa.md -->
# Design Research: somebodyelsa.com

Reference site Naz pointed at ("Something like this") as a model for her combined
bio + art-portfolio landing page. This document breaks down how it is built so we
can borrow the structure while keeping Naz's own brand.

**Screenshots** (in `docs/design/screenshots/somebodyelsa/`):
- `homepage-desktop-grid.png` — full homepage, portfolio grid populated (the accurate render)
- `homepage-desktop.png` — same page captured before lazy-load fired (grid blank; kept only as a record of the lazy-load behavior)
- `homepage-mobile.png` — homepage at 390px
- `about-desktop.png` — About page
- `books-desktop.png` — Books page

---

## 1. Overview

**Artist:** Elsa Martins — a children's-book illustrator based in Portugal (works for
Penguin Random House, Usborne, Yoyo Books, Auzou, Highlights for Children, etc.;
represented by Tracy Marchini Literary). Brand name: "somebodyelsa illustration & design."

**The site's job:** function as a portfolio-first calling card for art directors,
publishers, and licensing clients. Everything funnels toward "look at my work, then
hire/commission me" — there is a persistent "LET'S WORK TOGETHER" button and a
newsletter capture.

**First impression (from screenshots):** bright, clean, and cheerful. A white page,
a playful multicolor hand-lettered wordmark, one big friendly first-person headline
in blue, a circular photo of the artist, and then wall-to-wall illustration. It reads
as professional but warm — the personality lives in the artwork and the lettering, not
in heavy chrome. This is the exact "small bio on top, work immediately below" pattern
Naz wants.

---

## 2. Information Architecture

**Primary nav** (top-left of header, 4 items):
- `portfolio` → `/` (the homepage *is* the portfolio — this is the combined landing page)
- `books` → `/books`
- `about` → `/about`
- `contact` → `/contact`

**Header social icons** (top-right): Instagram, YouTube, email (`info@somebodyelsa.com`).

**Header logo** (centered): the hand-lettered "SOMEBODY elsa" wordmark, served as a PNG
image (`new-logo-somebodyelsa.png`), not web-font text — "SOMEBODY" in playful multicolor
block caps, "elsa" underneath in a blue script.

**Full page inventory:** just 4 real pages (portfolio/home, books, about, contact) plus a
JS lightbox overlay. It is deliberately tiny.

**Footer** (same on every page, light-pink band):
- Left column: "Let's talk!" — a short paragraph + `Email me at info@somebodyelsa.com` +
  "Want to keep it casual? You can also follow me on social media:" with the 3 social icons.
- Center: a small footer nav (`Portfolio | About | Contact`) and a spot illustration of her
  dog (Tosta).
- Right column: "Subscribe to my newsletter!" with descriptive copy.
- Bottom: `© Copyright Elsa Martins 2025`.

**Visitor flow:** land on home → immediately scroll the illustration grid → click any
image to open the lightbox and browse full-size → hit About for the personal story and
client list, or Books for published titles → Contact / newsletter to convert. Short,
linear, portfolio-driven.

---

## 3. Homepage Anatomy (top → bottom)

1. **Fixed header.** Nav (left) · centered wordmark logo · social icons (right). The header
   is fixed with a "scroll-back" reveal (`tweak-fixed-header-style-scroll-back`): it hides on
   scroll-down and reappears on scroll-up.

2. **Bio / intro band (the pattern Naz wants).** A two-column fluid-engine row on a white
   background:
   - **Left:** a circular photo of Elsa sitting on a stack of her books, composited on a
     bright-yellow circle with a small illustrated penguin overlapping the edge. The photo
     is *small* relative to the page — roughly one-third width, not a full-bleed hero.
   - **Right:** the headline **"Hi, I'm Elsa Martins and I illustrate for children."**
     (Poppins ~600, blue `#377ec0`) followed by a two-line tagline in body text:
     *"I create whimsical funny stories to make them happy. Explore my work below!"*
   - That's the entire "about" footprint on the landing page — a photo + ~3 lines. It sits
     above the fold and hands off straight to the work.

3. **Portfolio grid.** Immediately below the intro: a **3-column masonry** of 32
   illustrations running nearly the full content width, edge-to-edge, with a very tight
   gutter. No section heading, no filters — the work speaks for itself. (Details in §5.)

4. **Footer** (pink band, described in §2).

There is **no** separate "hero section" beyond the bio row, and **no** marketing copy
between the bio and the grid — bio and portfolio are stacked directly, which is the whole
point of the reference.

---

## 4. Visual Design System

Built on **Squarespace 7.1**; the design tokens below come from its theme variables
(HSL in the CSS, converted to hex).

**Palette**
| Role | Token | HSL | Hex |
|---|---|---|---|
| Page background | white | 0,0%,100% | `#ffffff` |
| Body text | black | 0,0%,0% | `#000000` (near-black) |
| Headings / links / active nav | darkAccent | 208.9,55.5%,48.4% | `#377ec0` (medium blue) |
| Accent + primary buttons + hover | accent / safeLightAccent | 191.1,70.1%,69.8% | `#7cd4e8` (light cyan) |
| Footer background | lightAccent | 343.2,100%,85.3% | `#ffb4c9` (light pink) |

Plus incidental brights from the artwork and the multicolor logo (yellow, red, green,
purple panels on the Books page). Note: the page background is **white**, not cream — the
warmth comes from the artwork and the pink footer, not the paper.

**Typography** — a **single typeface, Poppins**, used for *everything* (body, all headings,
all buttons, meta). Served as `woff2` via `@font-face` from `file.squarespace-cdn.com`
(Squarespace's hosted Google-font library), `font-display: swap`.
- Headings: Poppins **600**, line-height 1.4em, letter-spacing 0, no uppercase.
  - h1 `4rem` / 64px · h2 `2.8rem` / 44.8px · h3 `2.2rem` / 35.2px · h4 `1.2rem` / 19.2px
    (base font 16px).
- Body: Poppins **400**, ~16px, **line-height 1.8em** (very airy), letter-spacing 0.

**Spacing rhythm.** Content column measured ~1354px inside a 1440px viewport (side gutter
~43px desktop; `6vw` mobile). Lots of vertical whitespace around the bio band; the grid
itself is dense. The generous 1.8 body line-height keeps text blocks (About page) relaxed.

**Buttons / links.**
- Primary button ("LET'S WORK TOGETHER"): **solid cyan `#7cd4e8`**, white uppercase label,
  Poppins 600 / 16px, padding 1.5rem × 2.2rem, border-radius **6.4px** (softly rounded,
  not a full pill), no border. Centered as a standalone CTA.
- Links: blue `#377ec0`, underlined in body copy (e.g. "youtube", client/press links).

**Decorative motifs.** The hand-lettered multicolor wordmark; circular photo crops set on
solid color circles; small spot illustrations of her characters (penguin at the bio, dog
Tosta in the footer) tucked against other elements; on the Books page, book covers grouped
on **solid pastel color-block panels** (pink / green / purple / lilac).

**Imagery treatment.** Illustrations are shown **borderless and edge-to-edge** — no frames,
no drop shadows, no captions. Photos of the artist are **circle-cropped** on color circles.
(This is the biggest visual contrast with Naz's current 3px-black-border + hard-offset-shadow
framing — see §9.)

---

## 5. Portfolio / Gallery Mechanics

- **Type: true masonry.** Squarespace `GalleryMasonry` controller; items are absolutely
  positioned by JS into fixed-width columns of variable height (not a uniform-cell grid,
  not CSS `grid`).
- **Columns / gutter (measured at 1440px):** **3 columns**, each **445px** wide, gutter
  **~10px** — a deliberately tight grid so the art dominates.
- **Aspect ratios: native, never cropped.** Source images vary wildly (e.g. 851×1000,
  1500×755, 2233×2734, 730×1001, 1932×1705); each keeps its own ratio, which is exactly
  what produces the masonry stagger. Portrait, landscape, and square pieces mix freely.
- **Captions:** none on the grid.
- **Interaction:** every tile is a **lightbox link** (`gallery-masonry-lightbox-link`).
  Clicking opens a full-screen **lightbox** (white background) with **prev / next arrow
  controls and a close button** — you browse the whole set without leaving the page. No
  per-image detail pages.
- **Category filtering:** none. It is one unified feed; "books" get their own page instead
  of being a filter.
- **Lazy loading:** yes — `loading="lazy"` + `data-src` + Squarespace's `data-loader="sqs"`
  (IntersectionObserver). Images request responsively via `?format=NNNw`
  (100w/300w/500w/750w/1000w/1500w/2500w). (Side effect: a naïve full-page screenshot
  captures a blank grid until you actually scroll — see the two homepage-desktop images.)

The Books page (`books-desktop.png`) is *not* a masonry gallery — it's a hand-laid fluid
layout of book covers grouped onto colored panels, intro'd by one line of copy and closed
by the cyan CTA button.

---

## 6. Responsive Behavior

- **Header → hamburger.** On mobile (390px) the desktop nav collapses to a **hamburger menu
  (top-right)** with the wordmark logo top-left; social icons move into the opened menu /
  footer.
- **Bio band stacks.** The two-column intro becomes a single centered column: circular photo
  on top, headline below, tagline below that — all centered.
- **Grid collapses.** The 3-column masonry reduces to fewer columns on narrow screens
  (roughly 1–2 columns at 390px); side gutter switches to `6vw`.
- **Type scales down** via Squarespace's fluid heading scaling (the 64px h1 renders
  noticeably smaller on mobile), but the family/weights stay constant.
- Footer's three columns stack vertically.

---

## 7. Motion & Interaction

Restrained and tasteful — motion supports the work rather than competing with it.
- **Scroll-in fades.** Global animation style is set to **fade** (`tweak-global-animations-
  animation-style-fade`, complexity "detailed") — sections and images fade/rise in as they
  enter the viewport.
- **Hover reveals.** The custom CSS defines paired hover fade-ins (`opacity 0 → 1`, `1s`
  transition) on specific blocks — used to reveal a caption/overlay when hovering certain
  images. The masonry tiles themselves have only a subtle default hover (no text overlay).
- **Lightbox transitions** on open/next/prev.
- **Fixed-header scroll-back** reveal (header slides back in on scroll-up).
- No parallax, no autoplay, no aggressive scroll-jacking.

---

## 8. Tech Notes

- **Platform: Squarespace 7.1** — confirmed by the `<!-- This is Squarespace. -->` comment,
  `sqs-seven-one` body class, fluid-engine sections, and the `GalleryMasonry` / `Lightbox`
  controllers. (Not a hand-built stack — relevant because Naz's site must reproduce these
  behaviors in plain HTML/CSS/JS.)
- **Image hosting/optimization:** `images.squarespace-cdn.com` with on-the-fly responsive
  sizing (`?format=750w` etc.) and lazy loading. `preconnect` to the image + file CDNs.
- **Fonts:** Poppins `woff2` from `file.squarespace-cdn.com` (SQSP-hosted Google font),
  `font-display: swap`, subset by `unicode-range`.
- **CSS:** a large versioned `site.css` (theme tokens as CSS custom properties) + a small
  LESS-compiled `custom.css` (mostly the hover fade-reveal rules).
- **Misc:** `lang="pt-PT"`, EUR currency, custom favicon, OpenGraph/Twitter cards wired up.

---

## 9. What to Borrow for Naz's Site (opinionated)

**Borrow the structure — this site nails Naz's exact goal:**

1. **Bio-on-top, work-immediately-below, in one scroll.** Small circular headshot + a
   one-line first-person hook ("Hi, I'm Naz and I…") + a two-line blurb, then the grid with
   *no* marketing filler in between. Keep the photo intentionally small (≈⅓ width on desktop,
   stacked/centered on mobile) — the art is the hero.
2. **One unified masonry gallery with native aspect ratios (no cropping).** Perfect for Naz's
   mixed art (tall illustrations, wide spreads, square pieces) — nothing gets awkwardly
   cropped. In plain CSS this is achievable with the CSS `columns` property (zero JS) or a
   tiny masonry script; either preserves per-image ratios.
3. **Click-to-lightbox with prev/next**, instead of per-image detail pages — lighter to build
   and better for browsing a body of work. A small vanilla-JS lightbox covers this within her
   no-bundler constraint.
4. **Minimal nav + social icons in the header**, and a warm accent-colored footer that
   doubles as the contact + newsletter CTA. Maps cleanly onto Naz's ART / CAKE / TEACHER
   sections (keep them as pages or in-page anchors, like SBE keeps "books" separate).
5. **One expressive display element carried by the logo, clean type everywhere else.** SBE
   uses a hand-lettered PNG wordmark + Poppins for all running text. Naz already has a
   hand-drawn wordmark — keep it as an image logo and pair it with one clean, readable body
   face. Poppins (or her current body face) is fine; a single family keeps it coherent.
6. **A single standout CTA button** ("Work with me" / "Commission a cake" / "Contact"),
   solid-filled in a brand accent, reused across pages.
7. **Lazy-load + responsively-sized images** — matters because Naz will upload art herself
   via the planned CMS; enforce `loading="lazy"` and sized variants so the gallery stays fast.

**Adapt, don't copy — keep Naz's brand identity:**

- **Palette:** SBE is white + blue/cyan/pink. Do **not** adopt that. Keep Naz's cream
  `#f7eac9` background and purple `#800080` — the *layout* is the borrow, not the colors.
  Cream reads warmer/handmade vs. SBE's brighter white, which actually suits her better.
- **Image framing:** SBE is borderless/edge-to-edge. Naz's **3px black border + hard offset
  shadow** is a genuine brand signature — keep it, but give it room: a tight ~10px masonry
  gutter looks cramped once every tile has a border + shadow, so use a larger gutter
  (~20–28px) than SBE does.
- **Density:** SBE's grid is deliberately dense and edge-to-edge. With framed thumbnails,
  aim for a slightly calmer 2–3 columns desktop / 2 columns mobile (art benefits from 2-up
  on phones rather than SBE's 1-column collapse).

**Avoid:**
- Don't lean on Squarespace-only mechanics — everything here (masonry, lightbox, fixed
  scroll-back header, scroll fades) must be re-implemented in plain HTML/CSS/JS. Prefer the
  CSS-`columns` masonry + a ~50-line vanilla lightbox over pulling in a heavy library.
- Don't over-animate. SBE's motion is minimal (subtle fades only); match that restraint.
- Don't split the work into many category pages if the goal is a combined landing page —
  keep the main grid unified and use light in-page sections/anchors (or a simple filter)
  for ART vs CAKE if needed.
