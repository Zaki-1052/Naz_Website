<!-- docs/design/design.md -->
# All Things Snazzy — Current Design System & Architecture

> Ground-truth reference for the existing site, written to plan a UI revamp against.
> The planned redesign will **merge the homepage (`index.html`) with an art-portfolio
> landing page** (photo + short bio up top, art grid below) and later add a lightweight
> CMS dashboard for uploading artwork. This document describes **what exists today**, in
> code, as of the `upgrade` branch.

Repo: `/Users/zakiralibhai/Documents/GitHub/Naz_Website`
Stack: hand-written static HTML/CSS/JS, **no build step, no bundler, no framework**. One
shared `styles.css`, one modular masonry CSS/JS pair, everything else inline in the pages.
Screenshots for visual grounding: `docs/design/screenshots/current/index.png`, `.../art.png`.

---

## 1. Site inventory

Eight root HTML pages. All are hand-authored and each **duplicates** the `<head>`, header/nav,
footer, and a hamburger `<script>` rather than sharing a template.

| Page | `<title>` | Purpose | Distinctive head/assets |
|---|---|---|---|
| `index.html` | `Naz Alibhai - All Things Snazzy…` | Home / hero: name + bio + portrait | Only page with `<meta description/keywords/author>` and `<link rel="author"/rel="me">` (Mastodon). `styles.css?v=2` |
| `about.html` | `About Me - All Things Snazzy...` | Bio narrative + partner logos | No meta description; footer has 3 partner logos |
| `art.html` | `Art - All Things Snazzy…` | Procreate art gallery (masonry) | Loads `css/masonry-grid.css`, Masonry 4.2.2 + imagesLoaded **@5**, `js/masonry-grid.js` |
| `cakes.html` | `Cakes - All Things Snazzy…` | Cake gallery (masonry) | Loads Masonry 4.2.2 + imagesLoaded **4.1.4**; **inline** masonry, NOT the modular JS. `<body class="cakes-page">` |
| `teacher.html` | `Teaching - All Things Snazzy…` | Favorite picture books + kids' crafts | Two 3-column sections split by a purple rule |
| `announcements.html` | `Announcements - All Things Snazzy…` | "What's New" — mentorship news | Single article + heading |
| `contact.html` | `Contact Me - All Things Snazzy…` | Contact form + social links | `styles.css?v=3` (all others `?v=2`); Formspree form + heavy inline validation JS |
| `dubai.html` | `Dubai - All Things Snazzy…` | Reprinted 2009 Time Out Dubai newspaper feature | **Has NO header/nav** — two-column newsprint layout; reachable only from `about.html` |

### Section maps (top → bottom)

- **index.html**: `header` (wordmark + nav) → `main > section.container.home` — flex row: `.left-side` (`h2.title` "Naz Alibhai" + `p.paragraph` bio) and `.right-side` (`img.owner-photo`) on a **light-grey `#d3d3d3` panel** → `footer` (`.designer` credit only).
- **about.html**: `header` → `main.about-page` (`img.about-header-image` banner → `.about-text` with four `p.about-paragraph`, one links to `dubai.html`) → `footer` with `.footer-logos` (SCBWI / Storyteller Academy / 12×12, links out) **plus** `.designer`.
- **art.html**: `header` → `section.cake-section > h2.cake-title` "Procreate Art" → two `p.art-paragraph` (tutorial credits) → `section.masonry-section > main.masonry-grid-container[data-masonry-grid]` with 18 `div.cake > img` → **commented-out** "Collage and Paint" section (lines 105-142) → `footer` (`.copyright © 2022-<year>` + `.designer`).
- **cakes.html**: `header` → `section.cake-section > h2.cake-title` "Some of My Cakes" → `section.cakes-section > main.cakes-container` with 19 `div.cake > img` → `footer` (`.copyright © 2012-<year>` + `.designer`).
- **teacher.html**: `header` → `section.teacher-section` ("Some of My Favorite Picture Books", 3 × `.teacher-column`, each with `.teacher-row` book cards) → `div.purple-line` → `section.crafts-section` ("Some of My Favorite Activities for Kids", 3 × `.crafts-column`) → `footer` (`.designer`).
- **announcements.html**: `header` → `article.mentor-page > .mentor-text` (`p.cake-title` "Some News:", `p.mentor-paragraph`, `img.mentor-image`) → `h2.announcements-heading` "More exciting updates coming soon!" → `footer` (`.designer`).
- **contact.html**: `header` → `main > section.container.cream > .columns` (`.picture-column` img, `.hello-column` `h2.purple-cursive` "Hello There!" + intro, `.form-column` Formspree form + privacy note + `#formStatus`) → `.social-media` (Twitter/Instagram, Flaticon CDN PNGs) → `footer` (`.designer`).
- **dubai.html**: `main.dubai-page > #newspaper` (two-column CSS-columns newsprint: `.top-row`, `.dubai-title` "All That Naz", `.subtitle-paragraph`, `img.dubai-image`, `.dubai-paragraph` body, `.dubai-bottom`) → `article.dubai-link` "Return to About Me" → `footer` (`.designer`). No site nav.

---

## 2. Shared chrome (header / nav / footer)

**Not shared — copy-pasted into every page.** There is no server-side include, no JS
templating, no web components. Editing the nav means editing 7 files (dubai has none).

### Header + nav
Identical block on 7 pages (`index`, `about`, `art`, `cakes`, `teacher`, `announcements`, `contact`):
```html
<header>
  <h1>All Things Snazzy…</h1>
  <nav>
    <ul>
      <li><a href="index.html">HOME</a></li>
      <li><a href="about.html">ABOUT</a></li>
      <li><a href="cakes.html">CAKE STUFF</a></li>
      <li><a href="teacher.html">TEACHER STUFF</a></li>
      <li><a href="art.html">ART STUFF</a></li>
      <li><a href="announcements.html">WHAT'S NEW</a></li>
      <li><a href="contact.html">CONTACT</a></li>
    </ul>
    <div class="hamburger-menu"><span></span><span></span><span></span></div>
  </nav>
</header>
```
- `header` (styles.css:22-28): white `#ffffff` bar, `display:flex; justify-content:space-between; align-items:center; padding:1rem`.
- Nav order is **CAKE → TEACHER → ART** left-to-right, but `<title>`/URL order differs. No active-page state anywhere.
- **No nav on `dubai.html`.** It is an orphan page linked only from About.

### Mobile nav mechanism
Pure CSS + a 4-line inline script repeated on every page:
```js
document.querySelector('.hamburger-menu').addEventListener('click', function () {
  document.querySelector('nav ul').classList.toggle('show');
});
```
- Desktop: `.hamburger-menu { display:none }` (styles.css:714). The three `<span>` bars are drawn in CSS (styles.css:872-886), only shown at `max-width:768px`.
- `nav ul` is `display:none` on mobile and becomes a `position:absolute` dropdown (`top:100%; left:25%; width:75%`, white bg, `box-shadow:0 2px 5px rgba(0,0,0,.3)`) when `.show` is toggled (styles.css:888-903).
- **Bug:** `dubai.html` runs the same inline script (dubai.html:68-72) but has **no `.hamburger-menu` element**, so `querySelector('.hamburger-menu')` is `null` and `.addEventListener` throws a `TypeError` on load.

### Footer — drifts per page
Base footer is `footer > .designer` ("Designed by Zakir Alibhai" + "Hosted on GitHub Pages"),
styled lilac `#dcd0ff` (styles.css:163-167, 718-733). Variants:
- **index / teacher / announcements / contact / dubai**: `.designer` only.
- **about**: adds `.footer-logos` (3 partner logos, 100×100) **above** `.designer`.
- **cakes**: adds `p.copyright` `© 2012-<year>` above `.designer`.
- **art**: adds `p.copyright` `© 2022-<year>` above `.designer`.
- The copyright `<span id="current-year">` is filled by a per-page inline script (cakes:104-106, art:242-245). Only cakes & art carry a copyright line at all.

### Per-page drift between "identical" chrome
- **Wordmark text differs:** `about.html` uses `All Things Snazzy...` (three periods) and its `<title>` uses `...`; every other page uses the real ellipsis `…`.
- **Stylesheet cache-bust differs:** `contact.html` links `styles.css?v=3`; all others `?v=2`.
- **Head completeness differs:** only `index.html` has description/keywords/author meta and the Mastodon `rel` links; `about`/`teacher`/`dubai` have no `<meta description>`.
- Whitespace/indentation of the nav block varies slightly between files (cosmetic).

---

## 3. Design tokens as implemented

There are **no CSS custom properties in the actual site** — all values are hard-coded
literals in `styles.css` (the token files under `website-design/tokens/` are the *design
brief's* reconstruction, not wired into the live site). The brief's tokens are a faithful
distillation; the live values below are authoritative.

### Palette (hex / named, and where used)
| Color | Value | Used for |
|---|---|---|
| Brand purple | CSS named `purple` = **`#800080`** | Every heading, paragraph, link, `.purple-line`, `.homepage-link` border. Written as the keyword `purple`, never as hex. |
| Cream (page) | **`#f7eac9`** | `body` bg; `.about-page`, `.mentor-page`, `.cakes-section`, `.cake-section`, `.teacher-section`, `.crafts-section`, `.masonry-section`, `.announcements-page`, `.thanks-page`, `.cream` |
| White | **`#ffffff`** | `header` bar; `#newspaper`; `.white`; mobile nav dropdown bg |
| Lilac | **`#dcd0ff`** | `footer` background |
| Light grey | **`#d3d3d3`** | `.home` hero panel — **the only page using grey** (index hero) |
| Black | `black` / `#000000` | nav-hover bg; the 3px photo frame + offset shadow; `.copyright`/`.designer` text; editorial hairlines |
| Off-white | **`#fafafa`** | `.dubai-page` background |
| Orange | named `orange` = `#ffa500` | `.food` masthead label on dubai page only |
| Red / green | inline `style.color` | contact form error (red) / success (green) status text |

Effectively a **two-color brand (purple on cream)** with lilac/grey/white as structural
panels and black for the frame device. Matches the brief's "single purple + cream" claim.

### Typography — `@font-face`, stacks, and who uses what

`@font-face` declared in `styles.css:39-65` (note: **no `Poppins` or `Angelina` face is declared**):
| Declared family | `src` file | Reality |
|---|---|---|
| `HelloKennedy` | `./fonts/Poppins-Regular.ttf` | **Alias → Poppins.** The real `HelloKennedy.ttf` is never referenced. |
| `HelloWordsmith` | `./fonts/HelloWordsmith.ttf` | The bouncy hand-drawn wordmark face (real). |
| `HelloSixBoys` | `./fonts/HelloSixBoys.ttf` | Marker face (real). |
| `HelloAli` | `./fonts/Poppins-Regular.ttf` | **Alias → Poppins.** The real `HelloAli.ttf` is never referenced. |

Plus a Google Fonts link on every page:
`<link href="…css?family=Lemon|Montserrat|Raleway|Roboto|Angelina|HelloWordsmith">`.
Only **Montserrat** is both a real Google font and used in CSS. `Lemon/Raleway/Roboto` are
requested but never used; `Angelina/HelloWordsmith` are not Google fonts so silently ignored
(HelloWordsmith is served locally via `@font-face`; **Angelina is never served or used at all**).

**Font → element map (as rendered):**
- **`HelloWordsmith`, cursive** → `h1` wordmark (styles.css:33), and inherited by the whole `.teacher-section` (declared `'HelloWordSmith'` — a casing typo that still matches, styles.css:480).
- **`Montserrat`, sans-serif** → `body` default (styles.css:8) and `nav ul li a` links (styles.css:94). The only "UI" typeface.
- **`HelloKennedy` (=Poppins)** → `.title`, `.paragraph`, `.container`, `.purple-cursive`, `.cake-section`, `.announcements-heading`, `.thanks-*`, `.homepage-link`, `.dubai-link p`.
- **`HelloAli` (=Poppins)** → `.about-paragraph`, `.about-text`, `.mentor-paragraph`, `.mentor-text`, `.art-paragraph`.
- **`HelloSixBoys`, sans-serif** → `.crafts-section` (and inherited by its headings/paragraphs) — playful marker for the crafts block only.
- **`Times New Roman`, monospace** → `.dubai-page` newsprint (styles.css:227 — note the odd `serif`+`monospace` fallback mix).

So the *effective* type system is just **three faces**: HelloWordsmith (display/wordmark),
Poppins (all headings + body, via two aliases), Montserrat (nav). HelloSixBoys is a one-section
accent. This matches the brief, which correctly flags the Poppins aliasing.

**Font sizes (px, hard-coded):** wordmark `h1` 36px (28px mobile, 25px tablet); `.title` 40px;
section titles (`.teacher-title`/`.cake-title`) 36px; `.announcements-heading` 36px (an earlier
48px rule is overridden later in the file); body/paragraph 24px; `.art-paragraph` 20px; nav 16px
(14.4px tablet); `.designer` 14px; captions 12px. Line-heights: 1.15 (body), 1.2, 1.3, 2 (`.title`).

### Spacing / sizing conventions
- Rhythm is `rem`-based: `padding:1rem` (header), `2rem` (containers/sections), row gaps `1.5rem`,
  title margins `1rem`–`3rem`. Font sizes are in **px**, spacing in **rem** — no scale/tokens.
- Content widths: text columns cap at `width:80%` centered (`.about-text`, `.mentor-text` 78%);
  galleries `max-width:1200px`; masonry items `max-width:220px`.
- `body` is a `min-height:100vh` flex column with `footer { margin-top:auto }` for sticky-to-bottom.

### Borders & shadows — the signature frame
The brand device (styles.css: 4 occurrences, lines 159-160, 209-210, 334-335, 794-795):
```css
border: 3px solid black;
box-shadow: 2px 2px 0px 0px black;   /* flat, un-blurred, offset down-right */
```
**Important scope finding:** this frame is applied to **only four image classes** —
`.owner-photo` (home portrait), `.about-header-image` (about banner), `.contact-picture`,
and `.mentor-image`. It is **NOT** on gallery images (`.cake img`), `.teacher-image`,
`.crafts-image`, `.dubai-image`, or the partner `.logo`s. The art screenshot confirms the
gallery tiles are **unframed**. (See §8 — this contradicts the brief's "every image wears the frame.")

Other borders: `.homepage-link`/button outline `2px solid purple`; `.purple-line` divider is a
`6px` solid-purple full-width bar (styles.css:649-654); dubai newsprint uses `1px solid #000`
editorial hairlines. Corners are square everywhere — **no `border-radius` anywhere in the site**.

### Breakpoints
Two different, **inconsistent** strategies coexist:
- `styles.css`: mobile `@media (max-width:768px)` (viewport) + tablet
  `@media screen and (min-device-width:768px) and (max-device-width:1024px)` (**device-width**, deprecated/unreliable).
- `css/masonry-grid.css`: viewport `@media` at `767 / 768 / 1023 / 1024 / 1399 / 1400` px,
  mapping to 1 / 3 / 4 / 5 columns.

---

## 4. Components & patterns

- **Buttons.** Two kinds. (a) The Formspree submit `button` (styles.css:422-425): unstyled default
  chrome, just `padding:1rem 2rem; font-size:1rem`. (b) `.homepage-link` (styles.css:675-693):
  purple text, `2px solid purple` outline, `padding:.5em 1em`, `transition:background-color .3s`.
  Note its `:hover/:focus/:active` only set `color:purple` and **never change the background**, so
  the advertised "fills purple on hover" interaction is effectively a **no-op** in the live CSS.
- **Links / hover states.** Nav links **invert** on hover: `nav ul li a:hover { background:black; color:white }`
  (styles.css:102-105) — the site's one bold interaction. Body links (`.about-paragraph a`,
  `.git-caption a`, `.design-caption a`, etc.) are purple/black, `text-decoration:none`, and add an
  `underline` on hover. That is the entire link vocabulary.
- **Section titles.** `h2.cake-title` / `h2.teacher-title` — 36px purple, centered, Poppins. Announcements
  reuses `p.cake-title` (a *paragraph* styled as a title) for "Some News:" — a heading-semantics gap.
- **Dividers.** `.purple-line` — 6px full-width purple bar between stacked sections (used on teacher.html;
  present-but-commented on art.html).
- **Framed-photo device.** See §3 — `border:3px + box-shadow:2px 2px 0 0 black`, four classes only.
- **Cards.** `.teacher-row` / `.crafts-row` are the only card-like units: centered `flex-column` with
  `h3` title(s), 1-2 `<p>` captions, and a `width:60%` image; fixed `height:375px` (teacher) / `285px`
  (crafts) on desktop, `height:auto` on mobile. No border/shadow — they are plain text+image stacks.
- **Forms.** Single form on contact.html — 3 text/email inputs + textarea + submit, `flex-column`,
  `width:80%`, inputs `width:100%; padding:.5rem; font-size:.75rem`. Plus `.privacy-statement` and a
  `#formStatus` line. Uses native `required`, `type="email"`, and `placeholder`s (no `<label>`s).

### Gallery / grid implementations — the important part
There are **two divergent masonry systems**, and a third documented-but-unused approach:

**(A) art.html → the "modular" system (`css/masonry-grid.css` + `js/masonry-grid.js`).**
- Markup matches `masonry-usage-examples.md`: `section.masonry-section > main.masonry-grid-container[data-masonry-grid]` with `div.cake > img` items (still `.cake`, **not** the new `.grid-item` class — relies on the CSS's "legacy `.cake` support" block, masonry-grid.css:116-158).
- `js/masonry-grid.js` defines a `MasonryGrid` class, auto-inits every `[data-masonry-grid]` on `DOMContentLoaded` (after a 200ms `setTimeout` "to ensure CSS is applied"). Config: breakpoints mobile≤768→1 col, tablet≤1023→3, desktop≤1399→4, large→5; `gutter:15`; `itemSelector:'.cake'`.
- **Mobile (<768px): masonry is deliberately skipped** (js:48-55) — CSS flexbox single-column takes over (`.masonry-grid-container` becomes `display:flex; flex-wrap:wrap`, items `flex:1 1 100%; max-width:220px`).
- Desktop uses `imagesLoaded` → `new Masonry(container, { itemSelector:'.cake', columnWidth, gutter:15, percentPosition:true, fitWidth:true })`, **no `horizontalOrder`** (deliberately removed to allow gap-filling — see GRID.md). `columnWidth = floor(containerWidth / (columns * 2.2))`. Adds class `masonry-initialized`.
- The file is drowning in `console.log` **debug noise** (breakpoint checks, CSS-validation logs, centering math) that ships to production. art.html adds its **own** ~90-line inline debug `<script>` on top (art.html:149-241).

**(B) cakes.html → inline, legacy Masonry (does NOT use the modular system).**
- Loads Masonry 4.2.2 + imagesLoaded **4.1.4** (art uses **@5** — version drift), and links **neither** `masonry-grid.css` nor `masonry-grid.js`.
- Inline `window.onload` (cakes.html:107-134): only runs at `screenWidth >= 768`; `new Masonry('.cakes-container', { itemSelector:'.cake', columnWidth:100, gutter:15, percentPosition:true, horizontalOrder:true })`. Keeps `horizontalOrder:true` (the very thing GRID.md concluded was the bug on the art page). The inner `if (screenWidth < 768)` branch is **dead code** (unreachable under the outer guard).
- Layout base: `.cakes-container` is `display:flex; flex-wrap:wrap; justify-content:center; max-width:1200px`; `.cake { display:inline-block; max-width:220px }`.

**(C) `masonry-usage-examples.md`** prescribes putting *every* gallery (including cakes and a
teacher grid) on system (A) with `data-masonry-config` JSON. **Only art.html follows it.** cakes.html
still runs the old inline path; teacher.html uses a plain flexbox 3-column layout, not masonry at all.

**GRID.md / CENTER.md** are post-mortems, not specs: GRID.md documents 11 failed attempts to fix
gap-filling on the art grid, concluding the fix was simply removing `horizontalOrder:true` + dropping
container flexbox on desktop (which the modular JS now does). CENTER.md documents an accepted,
unresolved cosmetic bug: `fitWidth:true` makes Masonry compute ~1257px for 5 columns, overflowing the
CSS `max-width:1200px` and leaving ~57px of extra left margin (grid is slightly off-center). The code
matches these docs — the "known imperfection" is live.

---

## 5. JavaScript behaviors

No external app JS beyond the masonry libs; everything else is inline per page.

1. **Hamburger toggle** (all 7 chrome'd pages, inline): toggles `.show` on `nav ul`. Throws on
   `dubai.html` (no hamburger element).
2. **Copyright year** (cakes.html:104-106, art.html:242-245): `getElementById('current-year').textContent = new Date().getFullYear()`.
3. **Masonry** — art.html via `js/masonry-grid.js` (`MasonryGrid` class, auto-init, resize handler with
   250ms debounce, breakpoint-aware re-init); cakes.html via inline `window.onload` + raw `new Masonry`.
   Both gate on ≥768px. See §4.
4. **art.html inline debug script** (149-241): logs container/`.cake` geometry, polls every 100ms up to
   50× for `masonry-initialized`, prints per-tile positions. Pure diagnostics — should not ship.
5. **Lazy-load IntersectionObserver** (art, cakes, teacher — inline): observes `img.lazyload`, swaps
   `data-src`→`src`. **Dead code:** no `<img>` anywhere uses `class="lazyload"` or `data-src`, so the
   observer set is always empty. (teacher.html instead uses native `loading="lazy"` on its images.)
6. **contact.html form logic** (two scripts, 79-235):
   - On `window.onload`, reads `?error=` from the URL and injects a red error `<div>` above the form.
   - On submit (`preventDefault` + `fetch` to Formspree with `Accept: application/json`): client-side
     validation — required fields, email regex, min-10-char message, **link detection**, **email-in-message
     detection**, plus a **localStorage rate limiter** (max 5 submissions/day via `formSubmissionCount` +
     `lastSubmitTime`, reset after 24h) and a `hasSubmittedLink/attempts` "suspicious activity" block.
     Success/error surface in `#formStatus` (green/red).

---

## 6. Assets

### `photos/` — 70 files, **~30 MB total**, unoptimized full-resolution
Flat directory, sequential naming by category:
- `art1.jpg`–`art19.jpg` (mixed case: `art16.JPG`–`art19.JPG` are uppercase-extension), `cake1`–`cake19`,
  `book1`–`book9`, `craft1`–`craft6`, `collage1`–`collage9` (only referenced in art.html's commented-out
  block — effectively unused), `logo1`–`logo3` (partner logos), plus `naz_profile_pic.jpg`, `about_pic.jpg`,
  `contact_pic.jpg`, `dubai.jpg`, `mentor.png`.
- Formats: **65 `.jpg`, 4 `.JPG`, 1 `.png`**. No WebP/AVIF, no responsive `srcset`, no thumbnails.
- **Images are shipped at camera/native resolution and downscaled by CSS** — heavy. Spot-checks (`sips`):
  - `art18.JPG` **4000×5000, 6.03 MB** (single largest file; displayed ~220px wide)
  - `mentor.png` 2880×1620, 2.59 MB · `art19.JPG` 2245×… 2.25 MB · `art16.JPG` 2.16 MB · `art17.JPG` 1.76 MB
  - `naz_profile_pic.jpg` **2803×2784, 540 KB** (home hero) · `art1.jpg` 2500×2500 · `cake1.jpg` 1536×2048
  - `about_pic.jpg` 1779×1067 · `contact_pic.jpg` 909×1264 · `dubai.jpg` 1794×1460 · `logo1.jpg` 300×234
- The five `art*.JPG`/big files alone are ~14 MB — the dominant performance cost. This is the #1
  perf target for the revamp (compress + resize + modern formats + `srcset`).

### `fonts/` — 6 files, **696 KB**, all TrueType
| File | Size | Wired up? |
|---|---|---|
| `HelloWordsmith.ttf` | 95 KB | Yes — wordmark / display |
| `HelloSixBoys.ttf` | 285 KB | Yes — crafts section |
| `Poppins-Regular.ttf` | 145 KB | Yes — served as **both** `HelloKennedy` and `HelloAli` |
| `HelloKennedy.ttf` | 55 KB | **No** — real face never referenced (aliased to Poppins) |
| `HelloAli.ttf` | 44 KB | **No** — real face never referenced (aliased to Poppins) |
| `angelina.TTF` | 77 KB | **No** — never `@font-face`'d or used in styles.css |
Montserrat is pulled from Google Fonts, not local. No `font-display` set on the local faces (FOIT risk).

### Other assets
- Social icons: hot-linked from Flaticon CDN (`cdn-icons-png.flaticon.com/512/733/733579.png` Twitter,
  `…/733558.png` Instagram) on contact.html — external dependency, 32×32 declared / 40×40 CSS.
- `masonry.pkgd.min.js` (4.2.2) + `imagesloaded` (art:@5 via unpkg, cakes:4.1.4 via cdnjs) — all from CDNs, none vendored.

---

## 7. Deployment

- **No Netlify configuration exists.** No `netlify.toml`, no `_redirects`, no `_headers`, no `CNAME`
  anywhere in the repo. The site is plain static files servable from any host/root.
- **Every footer still says "Hosted on GitHub Pages"** (links to `github.com/Zaki-1052/Naz_Website`) on
  all 7 chrome'd pages — a leftover label even though the site now deploys on Netlify. If deploying on
  Netlify, this text is stale/inaccurate.
- **Form handling is Formspree, not Netlify Forms.** `contact.html` posts to
  `https://formspree.io/f/xeoopoaw`. There is **no `data-netlify` attribute and no `name` on the `<form>`**,
  so Netlify's form detection would not pick it up as-is. Submission is an AJAX `fetch` with client-side
  validation + localStorage rate-limiting (§5).
- No 404 page, no redirects, no security headers, no cache config. No `robots.txt`/`sitemap.xml`.
- `index.html` carries Mastodon `rel="author"`/`rel="me"` verification links; that is the only
  identity/verification wiring present.

---

## 8. Tech debt & revamp considerations

### Load-bearing brand elements to PRESERVE
- **Purple (`#800080`) on cream (`#f7eac9`)** as the whole palette; lilac `#dcd0ff` footer; grey `#d3d3d3`
  hero panel; restrained everything-else.
- **Hand-drawn `HelloWordsmith` wordmark** "All Things Snazzy…" (typographic logo — there is no logo image).
- **The 3px-black-frame + hard 2px offset shadow** on portraits/feature photos (scrapbook-sticker look).
- **Square corners, flat fills, no gradients/textures**, and the single `background-color .3s` motion +
  nav-invert hover. First-person warm voice, trailing-ellipsis cadence, "…STUFF" nav labels.
- The **6px purple divider** between stacked sections.

### Duplication
- Header/nav/footer + hamburger script hand-copied across 7 pages → any nav/brand change is a 7-file edit.
  A templating/partial/include layer (or a static generator) is the single biggest maintainability win,
  and is a prerequisite for cleanly merging home+art.

### Inconsistencies / drift (verified)
- Wordmark `...` vs `…` (about.html), `styles.css?v=3` vs `?v=2` (contact.html), meta completeness varies.
- **Two masonry implementations** (modular on art, inline on cakes) with **imagesLoaded 4.1.4 vs @5** drift;
  `horizontalOrder:true` still on cakes though GRID.md flagged it as the bug.
- Breakpoint strategy split between `device-width` (styles.css tablet query) and `width` (masonry css).
- `.JPG` vs `.jpg` extension casing (matters on case-sensitive hosts/CDNs).
- Footer content differs page-to-page (copyright only on cakes/art; logos only on about).

### Inline styles / hard-coded values
- No CSS variables in the live site — every color/size is a literal (purple is the *keyword* `purple`,
  not hex). contact.html injects inline `style.color` for status/error text.
- The design brief's `website-design/tokens/*.css` are a reconstruction and are **not** loaded by the site.

### Dead / vestigial code
- **Lazy-load IntersectionObserver scripts** on art/cakes/teacher — never match any element (no `.lazyload`/`data-src`).
- **art.html commented-out "Collage and Paint" section** + the 9 `collage*.jpg` it references (unused).
- **art.html ~90-line inline debug script** + verbose `console.log`s throughout `js/masonry-grid.js` (ship to prod).
- Unused fonts on disk: `HelloKennedy.ttf`, `HelloAli.ttf`, `angelina.TTF`.
- Dead CSS: `.cakes-page` body class (no rule), `.white`, `.form-section`, `.centered-text`, `.thanks-*`,
  `.mentor-section`, `.teacher-caption`/`.crafts-caption` (no such elements in the HTML), commented `//`
  properties inside a CSS `@media` block (tablet `.cakes-container`, styles.css:1162-1163 — `//` is not
  valid CSS comment syntax).
- `.homepage-link:hover` never changes background — the intended fill interaction is inert.

### Accessibility gaps
- **Alt text is generic/duplicated:** gallery images are all `alt="Art Image"` / `"Cake Image"`; teacher book
  covers are `alt="Image"`; portraits `alt="Owner photo"`/`"About Header Image"`. No meaningful descriptions.
- **Heading semantics:** every page's `h1` is the wordmark (not page content); announcements uses `p.cake-title`
  for a section heading (no `h2`/`h3` there); some pages jump `h1`→`h2` fine but the wordmark-as-h1 pattern
  means no page has a content-level `<h1>`.
- **Form has no `<label>`s** — placeholder-only fields; the injected error `<div>` is not linked via `aria`.
- **No skip link, no `:focus-visible` styling, no ARIA on the hamburger** (no `aria-expanded`/`aria-controls`,
  it's a `<div>` not a `<button>` — not keyboard-operable).
- `dubai.html` has **no nav at all** — a keyboard/screen-reader dead end except the one return link.
- Contrast: purple `#800080` on cream `#f7eac9` is comfortably readable; black nav text on white is fine.
  The lilac footer's black italic credit is small (14px) but passes.

### Performance
- **~30 MB of unoptimized photos**, several 2-6 MB multi-thousand-pixel JPEG/PNGs downscaled to ~220px by CSS.
  No `srcset`/`sizes`, no WebP/AVIF, no real lazy-loading (dead observer; only teacher uses native `loading="lazy"`).
- Render-blocking Google Fonts request that also asks for 5 unused/nonexistent families.
- Masonry + imagesLoaded from CDNs (render/layout depends on external JS); art page ships heavy debug JS.
- No caching headers / no fingerprinted asset names (manual `?v=` bump only).

### Notes for the planned home+art merge
- The home hero (`.home` grey panel, `.owner-photo` framed portrait, `.title`/`.paragraph` bio) and the art
  gallery (`masonry-section` + modular masonry) are today on **separate pages with separate backgrounds**
  (grey vs cream) — merging means reconciling the hero panel color with the cream gallery, and deciding
  whether the merged landing keeps the framed portrait device (yes — it's load-bearing) while the grid stays
  unframed. The modular masonry system (A) is the one to build on; retire the cakes inline path onto it.
- A CMS/upload dashboard implies moving the hard-coded `<div class="cake"><img></div>` lists in art/cakes
  into data-driven rendering — the current all-static, per-file-duplicated markup is the main obstacle.

---

## Appendix: where the `website-design/readme.md` brief matches vs diverges

**Matches (accurate):** single purple `#800080` + cream `#f7eac9` palette; lilac footer / grey hero;
HelloWordsmith wordmark with no logo image; Poppins aliasing of HelloKennedy/HelloAli; Montserrat for nav;
square corners / no radius; flat fills / no gradients; restrained `background-color .3s` motion; nav-invert
hover; masonry gallery; 6px purple divider; first-person warm voice; social icons from Flaticon CDN;
hamburger drawn as 3 `<span>`s.

**Diverges (brief overstates / the code says otherwise):**
- **"Every image on the site wears `border:3px solid black` + offset shadow."** False — the frame is on
  only 4 classes (owner/about/contact/mentor). Gallery tiles, book covers, craft images, dubai image, and
  partner logos are **unframed** (confirmed in `screenshots/current/art.png`).
- **"The outline button fills purple on hover."** The live `.homepage-link:hover` only re-sets `color:purple`
  and never changes the background — the fill is not implemented.
- **Angelina "occasional accent / script face."** Not wired into the live `styles.css` at all (not `@font-face`'d,
  not used); it's requested from Google Fonts where it doesn't exist. Effectively unused on the real site.
- **"Hosted on GitHub Pages."** The footer says so, but the task states current deployment is Netlify, and
  there is zero Netlify (or GitHub Pages) config in the repo — the label is stale either way.
- The brief presents a full CSS-variable token system (`tokens/*.css`); **the live site uses no custom
  properties** — those files are a reconstruction, not the running code.
