<!-- docs/design/abicushman.md -->

# Design Research: abicushman.com

Research for the Naz Alibhai website revamp. abicushman.com is the reference site Naz called out:
"I like this one too — instead of published books, I would put my art." So throughout this doc,
wherever Abi shows **book covers** on the landing page, read that slot as **Naz's illustration
portfolio** instead.

Sources analyzed: homepage HTML + `wp-content/themes/abicushman/style.css` (3,752 lines), the
Typekit CSS, and the `/illustration/`, `/books/`, `/about/` pages. Screenshots in
`docs/design/screenshots/abicushman/` (homepage desktop + mobile, illustration desktop).

---

## 1. Overview

**Who:** Abi Cushman — children's-book author-illustrator from the Connecticut shoreline
(*Soaked!*, *Animals Go Vroom!*, *Wombats Are Pretty Weird*, *Flamingos Are Pretty Funky*,
*The Quiet Ocean/Forest*, *Penguins Don't Wear Pants*). Same professional category as Naz.

**The site's job:** Function as a picture-book author-illustrator's shopfront — introduce Abi in one
line, showcase her books, funnel visitors to individual book pages / illustration portfolio / school-visit
booking / newsletter signup. It is a marketing/portfolio site, not a blog or store.

**First impression from the screenshots:** Warm, hand-drawn, kid-friendly but tidy and
"professional-illustrator," not cluttered. A white header with a big teal hand-lettered wordmark and a
waving mouse mascot sits above a soft pale-blue page (`#ebf3f5`). A wide illustration banner leads, then
a very compact "here's me" row (small circular headshot + one sentence), then a centered "My Books!"
heading over a grid of covers. Everything is centered in a ~1000px column with generous whitespace. The
palette is aqua/teal on pale blue — the structural opposite of Naz's purple-on-cream, but the *layout
recipe* is exactly what Naz asked for.

---

## 2. Information Architecture

**Primary nav (left→right):** Home · Books · Fun Stuff · Illustration · Author Visits · Newsletter ·
About · Resources · Contact.

Four items carry dropdown sub-menus:
- **Books** → Penguins Don't Wear Pants, The Quiet Ocean, The Quiet Forest, Flamingos Are Pretty Funky,
  Wombats Are Pretty Weird, Animals Go Vroom!, Soaked!, Upcoming Books
- **Fun Stuff** → Activities & Crafts, Online Games, Giveaways / Swag, World Wombat Day
- **About** → Biography, Press Kit, Interviews
- **Resources** → How To Articles, Best Book Lists

**Full page inventory:** Home (front-page template), `/books/` + one detail page per title, `/coming-soon/`,
`/fun-stuff/` (+ activities-crafts, games, giveaways-book-swag, world-wombat-day), `/illustration/`,
`/author-visits/`, `/join-my-email-list/`, `/about/` (+ press-kit, interviews), `/resources/`
(+ how-to-articles, book-lists), `/contact/`.

**Footer contents** (3 widget columns, then a credit bar):
- **About** — short bio + "Represented by:" BookStop Literary Agency logo + SCBWI member badge.
- **Connect** — Instagram link (icon + label), decorative dancing-mouse PNG.
- **Join my Email List** — Mailchimp embedded form: email / first name / last name inputs + SUBSCRIBE.
- **Credit bar** (`#footer2`): "WordPress Website Design by Brown Bear Creative" at 12px.

**Visitor flow:** Land → read one-sentence intro → scan book grid → click a cover to its detail page
(buy links, description). Secondary paths: Illustration (portfolio/lightbox), Author Visits (booking),
Newsletter (capture). The homepage deliberately does *one* job: identity + book showcase. Everything
deeper lives one nav-click away.

---

## 3. Homepage Anatomy (top → bottom)

1. **Nav bar** — full-width teal textured strip (`images/nav_bgd_2.png`), white 21px links, centered.
   Sits above the header on desktop (`position:absolute; top:0`).
2. **Masthead** (`#masthead`, white bg, `padding:21px 0 7px`, `border-bottom:1px solid #cfdfe4`,
   centered): the **wordmark** "Abi Cushman" as a raster PNG (`logo-abi-cushman.png`, hand-lettered
   teal) + tagline **"Children's Book Author & Illustrator"** as live text (`<h2>`,
   `ff-providence-sans-web-pro` 700, 24px, `#869ea6`). A waving-mouse illustration floats to the right.
3. **Hero banner** (`.panorama` → MetaSlider `#36`) — a **1000×500 (2:1) auto-rotating illustration
   slider**, max-width 1000px, 8 slides of scenes from her books, fade transition, arrows on hover only,
   no dots. Every slide links to `/illustration/`.
4. **Bio / intro row** (`.hpintrobox`, `display:flex; align-items:center` on desktop) — the pattern Naz
   wants:
   - Left: a **small circular headshot** (`hello.png`, 300×271, `float:left`) — a photo of Abi with a
     hand-drawn **"Hello!" speech bubble** baked into the PNG.
   - Right: **one sentence** — *"My name is Abi Cushman, and I write and illustrate funny books for kids.
     Welcome to my website!"* (`p.hpintro`, 24px, `line-height:1.6`).
   - This is intentionally tiny — no long bio, no CV. Identity in one glance, then straight to the work.
5. **Divider** (thin horizontal rule).
6. **"My Books!"** — centered `<h1>` (34px, 700, teal `#3c92ab`).
7. **Book grid** — Envira **justified-rows gallery**, 7 covers, each linking to its detail page (see §5).
   *(Renders blank in a static full-page screenshot because it is JS-lazy-loaded — see Tech notes.)*
8. **Footer** (`#d1dee2` band) — the 3 columns above + Brown Bear credit, with decorative mice.

**Key takeaway for Naz:** bio and showcased work coexist by making the bio *minimal and horizontal*
(small photo + one line) so the grid begins almost immediately — the whole "who am I" block is maybe
250px tall. Substitute Naz's art grid for the book grid and this is her requested landing page verbatim.

---

## 4. Visual Design System

### Palette (exact hex)
| Role | Value |
|---|---|
| Page background | `#ebf3f5` (very pale blue) |
| Header background | `#ffffff` |
| Footer background | `#d1dee2` (light blue-gray) |
| **Primary brand teal** (headings, links, buttons, nav bar, "My Books!") | `#3c92ab` |
| Accent / hover (links, button hover, active nav) | `#d92a4f` (raspberry) |
| Body text | `#494949`; footer body `#373e40` / `#67797f` |
| Muted slate (tagline, widget titles) | `#869ea6` |
| Interior page-title bar (`.panheader h1`, e.g. "ILLUSTRATION") | bg `#95aab2`, white text |
| Entry-title variant (list pages) | `#1aa99c` |
| Blue link variants | `#0088d0`, `#009cee` |
| Yellow accents (games pages only) | `#f9ea88`, `#fff9c0` |

The wordmark PNG uses a brighter cyan (~`#1a9cc0`) baked into the image, slightly punchier than the CSS
teal. Overall it is a monochrome-teal scheme on pale blue with one raspberry accent for interaction.

### Typography
Three families, layered:
- **`bosque`** — a local hand-lettered display face, self-hosted at
  `wp-content/themes/abicushman/fonts/bosque.otf`. In the theme CSS it is only wired to game-page
  headings, but it is the visual DNA of the hand-drawn wordmark (the wordmark itself is shipped as a PNG).
- **`ff-providence-sans-web-pro`** — Adobe **Typekit** (weights 400/700), a casual rounded sans. Used for
  the tagline and display accents.
- **`neuzeit-grotesk`** — Adobe **Typekit** (400/700), the workhorse. `body.custom-font-enabled` sets it
  for all body copy, nav, headings, footer.
- Fallbacks: `Helvetica, Arial, sans-serif`. Google **Open Sans** is also loaded (Twenty Twelve legacy)
  but effectively unused.

Fonts are served from `use.typekit.net/vfa2jgq.css` (blocking `<link>` in `<head>`) plus one local OTF.

Sizes (px): base body **14px** (with `1rem` *redefined* to 14px — a quirk), `p.hpintro` **24px/1.6**,
`.entry-content h1` **34px/700/#3c92ab**, `h2` 32px, nav links **21px** (sub-menu 18px), footer widget
titles **28px/700**, footer copy **19px**, widget body 18px, buttons **18px uppercase**, `#footer2`
credit **12px**.

### Spacing rhythm
Centered content column, **max-width 1000px** (`71.43rem`) on `.wrapper` / `.site-mast`. Header
`21px 0 7px`; banner section `margin-bottom:48px`; widgets `margin-bottom:35px`; footer `padding:24px 0`.
Generous vertical air; nothing is edge-to-edge except the nav strip and footer band.

### Buttons & links
Links: `#3c92ab`, **bold**, no underline; hover `#d92a4f`. Buttons (incl. Subscribe, mobile Menu):
teal `#3c92ab` fill, white **uppercase** text, `18px`, **no border**, **`border-radius:0`** (hard
rectangles), `padding:10px 14px`; hover/active `#d92a4f`. `a.bigbutton` variant adds `border-radius:10px`
+ 2px white border.

### Decorative motifs
Hand-drawn **mouse/rat characters** recur as personality accents: waving mouse by the wordmark, dancing
mice in the footer. Nav pills (hover + current page) are drawn with slice PNGs
(`navhover_start/end.png`, `nav2_bgd_start/end.png`) rather than CSS. Bullets use a custom aqua PNG.

### Imagery treatment
Illustrations sit **clean and borderless** on the tinted background — **no** frame, no drop shadow. The
one photo (headshot) is **circular** with an illustrated speech bubble. This is the opposite of Naz's
current 3px-black-border + hard-offset-shadow treatment (a deliberate brand decision point — see §9).

---

## 5. Portfolio / Gallery Mechanics

Both the book showcase and the illustration portfolio are **Envira Gallery** instances, but configured
very differently — and that difference is the single most useful thing in this research for Naz.

### A. Homepage / `/books/` — book grid (maps to "which artworks to feature")
- Layout: **`automatic` = justified rows** (Flickr-style / justifiedGallery.js).
- `justified_row_height: 220`, `justified_margins: 14`, `gutter: 10`, last row **centered**.
- Columns: fluid (`0-columns`) — the row-fill algorithm decides how many per row from each image's
  aspect ratio, so **portrait and landscape covers mix in the same row without cropping** (`crop:0`).
- **Lightbox DISABLED** (`lightbox_enabled:0`); **`gallery_link_enabled:1`** → each cover is an `<a>`
  to `/books/<slug>/` (a **detail page**, not a popup).
- Captions: none shown (titles are `title=`/alt only). `title_display:"float"` but unused here.
- Images served at ~450px-wide variants via `srcset`; **lazy-loaded** (`lazy_loading:1`,
  `lazy_loading_delay:500`) — which is why the grid is blank in a static screenshot.
- `/books/` uses the same recipe, split into two galleries (published vs. upcoming).

### B. `/illustration/` — art portfolio (this is Naz's target pattern)
- Layout: **`square`, `columns:3`** — a uniform 3-column grid.
- `gutter:5`, `margin:5`, `justified_margins:5` (tight gutters), `justified_row_height:300`.
- `image_size:"thumbnail"` with **`crop:1`** → **square-cropped** thumbnails, uniform cells.
- **Lightbox ENABLED** (`lightbox_enabled:1`, envirabox, fade open/close) → clicking opens the **full
  illustration in an overlay**, with prev/next arrows and keyboard nav (`keyboard:true`), instead of
  navigating away.
- **54 images**, lazy-loaded (only ~6 render before scroll, confirmed in the screenshot).
- Page is topped by a slate title bar ("ILLUSTRATION", `.panheader h1`, bg `#95aab2`, white).
- No category filtering, no visible per-image captions, no infinite scroll — just lazy-load-on-scroll.

**Two patterns, one decision for Naz:**
- **Justified rows (no crop)** — faithful to art of varying shapes; nothing gets cut off. Best when the
  work itself is the product (illustrations).
- **Square-cropped 3-col grid + lightbox** — tidier, more "gallery wall," but crops each piece.

For an illustrator whose art *is* the portfolio, the **justified-rows layout (row-height ~220–300px, no
crop) feeding a lightbox** is the strongest borrow — it preserves each illustration's composition and
lets visitors zoom in without a page reload.

---

## 6. Responsive Behavior

- **Single meaningful breakpoint at `min-width:800px`.** Other queries exist at 400px and 1050px for
  minor tweaks.
- **Nav:** ≥800px the full horizontal menu shows and the Menu button is `display:none`; <800px the nav
  `collapse`s and a teal **"MENU"** button (Bootstrap `data-toggle="collapse"`) reveals a full-width
  vertical stack with its own background image. Dropdowns become inline stacked items.
- **Bio row:** `.hpintrobox` flex-row on desktop → **stacks** on mobile (circular headshot centered
  above the one-line intro), visible in the mobile screenshot.
- **Book grid:** justified rows reflow to fewer/one-per-row; on the square illustration grid,
  `mobile_justified_row_height:100` shrinks cells.
- **Footer:** three columns stack vertically (About → Connect → Email List order on mobile).
- **Type:** the wordmark scales up on wide screens (`.site-header h1` 30pt→60px in wider queries);
  body copy is largely fixed-px, not fluid.
- Content column is capped at 1000px, so on large desktops everything stays centered with side gutters
  rather than stretching.

---

## 7. Motion & Interaction

Restrained, tasteful, no scroll-driven choreography:
- **Hero slider**: auto-advancing MetaSlider with **fade**; arrows fade in **on hover** only.
- **Lightbox** (illustration page): **fade** open/close, arrow + keyboard navigation.
- **Nav**: hover and current-page **pill** swap (background-image slices); dropdown sub-menus on hover.
- **Links/buttons**: color transition teal→raspberry on hover.
- No parallax, no reveal-on-scroll, no entrance animations. Motion is confined to the slider and
  lightbox; the rest is static and fast.

---

## 8. Tech Notes

- **Platform:** WordPress. Custom theme `abicushman` (a re-skinned **Twenty Twelve** — `twentytwelve-*`
  handles remain) built by **Brown Bear Creative** (credited in footer; a studio that specializes in
  children's-author sites). Body classes: `wp-theme-abicushman`, `template-front-page`,
  `custom-font-enabled`.
- **Plugins doing the heavy lifting:** **Envira Gallery** (all portfolio grids + lightbox),
  **MetaSlider Pro** (hero), **Mailchimp** embed (newsletter), **Yoast SEO**, Sassy Social Share,
  Download-After-Email / DAE-Plus.
- **Fonts:** Adobe **Typekit** (`use.typekit.net/vfa2jgq.css` → `ff-providence-sans-web-pro`,
  `neuzeit-grotesk`), self-hosted **`bosque.otf`**, plus legacy Google **Open Sans**. Three font
  services — heavier than needed.
- **JS libs:** jQuery 3.2.0 (Google CDN), **Bootstrap 3.3.7** (CDN, used only for the collapse nav),
  Font Awesome 4.6.1, Envira/MetaSlider bundles. Analytics via `gtag` (GA4 `G-CB65VVJ568`) + ipmeta.io.
- **Images:** WordPress media library under `/wp-content/uploads/YYYY/MM/`. Aggressive **responsive
  `srcset`** with many pre-generated sizes (named crops: `book` 450px, `thumbnail` 400×400, `medium`
  ~300px, etc.), `loading="lazy"`, `decoding="async"`. Envira adds its own lazy-load (base64 GIF
  placeholder swapped for `data-envira-src` on scroll). Schema.org `ImageGallery`/`ImageObject` markup.
- **Hosting:** own domain (`abicushman.com`), self-hosted WP — *not* Netlify/static.

**Implication for Naz's stack:** none of this machinery is needed. The *visual patterns* are ~150 lines
of vanilla CSS grid + a tiny lightbox script — reproducible with plain HTML/CSS/JS and no bundler.

---

## 9. What to Borrow for Naz's Site (opinionated)

Naz's goal: landing = **compact bio + art portfolio** (small photo + short blurb up top, art grid
immediately below), plain HTML/CSS/JS, later a lightweight CMS. Map Abi's teal role → Naz's purple
`#800080`; Abi's `#ebf3f5` page bg → Naz's cream `#f7eac9`.

**Borrow (high value):**
1. **The exact landing skeleton:** compact header (wordmark + tagline) → optional single hero band →
   **horizontal bio row (small circular photo + ONE-to-two-sentence blurb, flex, `align-items:center`)**
   → section heading → **art grid** → footer. Abi proves the bio can be ~250px tall and one sentence —
   exactly Naz's "smaller than today."
2. **Justified-rows portfolio grid (no crop), row-height ~220–300px, ~10–14px gutters, last row
   centered.** Preserves each illustration's true aspect ratio — right choice for mixed-shape art. Trivial
   in modern CSS; a small JS justified-layout is optional, or use CSS `grid` with `grid-auto-rows` +
   `object-fit`.
3. **A lightweight vanilla-JS lightbox** for viewing full artwork (the `/illustration/` behavior), so
   clicking art zooms in-place instead of a page load. Fits the no-bundler constraint (~50 lines).
4. **Real `<img>` + `loading="lazy"` + `srcset`** with 2–3 pre-generated sizes per artwork — big perf
   win for an image-heavy page, and (unlike Envira) render actual tags so the grid shows without JS.
5. **Single-breakpoint responsive nav** (~800px): inline menu on desktop, one **hamburger/MENU toggle**
   → vertical stack on mobile. ~20 lines of JS, no Bootstrap.
6. **Capped ~1000px centered column** so the portfolio never stretches on wide monitors.
7. **Hand-drawn character motifs** sprinkled in header/footer (Abi's mice). Naz already has hand-drawn
   brand assets — small spot illustrations add warmth and match her hand-lettered wordmark.
8. **Optional newsletter capture** in the footer (a simple form; provider-agnostic).
9. **Square, hard-cornered CTA buttons** in the brand color (Abi's teal → Naz's purple) with a single
   contrasting hover — clean and consistent.

**Adapt / decide:**
- **Image framing.** Abi's art is clean and borderless; Naz's brand is a 3px black border + hard offset
  shadow. That frame is a genuine signature — recommend **keeping a subtle version** (or making it a
  hover state) rather than dropping it wholesale, so the redesign stays recognizably Naz. Prototype both.
- **Grid crop style.** Prefer **aspect-preserving justified rows** over Abi's square-crop illustration
  grid, since cropping an illustrator's compositions is lossy.

**Avoid:**
- The whole **WordPress/Envira/MetaSlider/Bootstrap/jQuery stack** — reproduce the patterns in vanilla
  code; don't import the machinery (violates the no-bundler, plain-HTML constraint).
- A **dominant auto-rotating hero slider** as the first thing — it pushes bio + portfolio below the fold
  and adds JS weight. Use one **static** hero image, or go straight to the grid.
- **14px base font** and `1rem`-redefined-to-14px — set base **16–18px**, keep `rem` normal.
- **Three font services.** Self-host **one or two** fonts (a hand-lettered display + a clean body) to
  stay fast and bundler-free.
- **JS-only galleries that flash blank** before hydration — Naz's plain HTML should ship real image tags.
- **Low-contrast teal-on-pale text** in some spots — verify AA contrast; Naz's purple `#800080` on cream
  `#f7eac9` already passes, so keep it.
