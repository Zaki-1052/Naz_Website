<!-- docs/design/joynicolas.md -->
# Design teardown: joynicolas.com

Research reference for the Naz Alibhai site revamp. Target site: **https://www.joynicolas.com/** — sent by Naz as the author-illustrator site she wants hers to "work like," specifically "combine the homepage with a portfolio landing page the way that other website did."

Screenshots captured for this analysis live in `docs/design/screenshots/joynicolas/`:
`home-desktop.png`, `home-mobile.png`, `about-desktop.png`, `mailclub-desktop.png`, `contact-desktop.png`.

> Method note: values below come from the raw HTML/CSS (`curl`), the Wix theme palette embedded as CSS custom properties (`--color_N`, RGB triples), the fluid font-size coefficients in the stylesheet, and direct reading of the five screenshots. Exact px for type is computed from the site's fluid formulas at a 1440px desktop width (the site scales type continuously with viewport, so these are the rendered values at that width, not fixed declarations).

---

## 1. Overview

**Who:** Joy Nicolas — a Filipino-American **author-illustrator of children's books** and certified child life specialist (MA in Early Childhood Education). She works primarily digitally, exploring gouache, collage, and pan pastels. Painterly, whimsical, child-centered illustration.

**The site's job:** It is a **portfolio-first calling card for publishers and art directors**, not a shop. The landing page's `<title>` is literally `Portfolio | Joy Nicolas` — the home page *is* the portfolio. Its jobs, in order: (1) show the artwork immediately, (2) say who she is in two sentences, (3) route publishing inquiries to her literary agent, (4) convert fans into a paid monthly snail-mail club.

**First impression from the screenshots:** Calm, warm, and gallery-like. A single soft-cream field runs edge to edge; the only saturated color on the page is the artwork itself. A playful multicolor hand-lettered "joy nicolas" wordmark sits top-left, a quiet text nav top-right, then a full-bleed illustrated hero, one short friendly paragraph, and straight into a clean 3-column grid of illustrations. It reads as "the work speaks; the chrome gets out of the way." This is exactly the bio-small-then-portfolio pattern Naz described.

---

## 2. Information architecture

**Primary nav (top-right, all pages, identical):**

| Label | URL | What it is |
|---|---|---|
| Portfolio | `/` (home) | The portfolio grid landing page |
| About the Artist | `/about-us` | Headshot + bio |
| Join the Mail Club | `/pricing-plans` | Wix Pricing Plans subscription |
| Contact | `/Contact` | Contact form + agent info |

**Full page inventory** (from the Wix page manifest in the HTML):
- Portfolio (home), About the Artist, Contact, Plans & Pricing ("Join the Mail Club"), Privacy Policy.
- Plus Wix Pricing-Plans infrastructure pages that ship with the membership feature and aren't in the nav: Cart, Checkout, Paywall, Plan Customization, Side Cart, Thank You. Naz's site will not need these unless she sells memberships.

**Footer (every page, identical):** A decorative white scalloped/cloud top edge, then a single centered **Instagram** glyph (magenta `#d6249f`) linking out, and a small **Privacy Policy** link bottom-right. No nav repeat, no address, no big sitemap. Deliberately minimal.

**Visitor flow:** Land on the grid → scan artwork → (optional) About for the person, or Contact/Mail Club to act. It's a shallow, 4-item site — no nested menus, no breadcrumbs. Everything is one click from everywhere.

---

## 3. Homepage anatomy (top → bottom)

This is the section Naz cares about most: **how bio and portfolio coexist on one landing page.** Joy's answer is "a thin bio band sandwiched between a hero image and the grid, then nothing but grid."

1. **Header bar** (~110px tall, cream, no border/shadow): hand-lettered `joy nicolas` wordmark left; text nav right (Portfolio / About the Artist / Join the Mail Club / Contact). Sits inline at the top; not sticky.
2. **Full-bleed hero illustration** (edge-to-edge, ~110px inset from very top, roughly 420px tall at 1440): one wide illustration — a girl reading in an armchair beside a tall stack of books, wood-panel wall. The single word **`WELCOME`** is overlaid at left in light cream (`#eee7de`), uppercase, wide `0.2em` tracking. The hero is a *mood-setter*, not a headline — no tagline, no button, no "buy my book" CTA.
3. **Bio band** (cream, generous vertical padding, centered, max ~760px wide): two short paragraphs, ~20px, in dusty mauve `#C3A2BD`:
   - *"Hi, I'm Joy, author-illustrator of children's books, mom of two littles, child life specialist, and flower enthusiast! I strive to bring childhood magic and wonder in the most unlikely places, filled with beautifully complex emotions."*
   - *"For any book publishing inquiries, please contact my agent, Daniele Hunter with McIntosh & Otis."* (the agent name is a link).
   - Note how small this is: **no headshot on the home page** (the face lives on /About), no long story — three lines, then the work. The intro is subordinate to the portfolio.
4. **Portfolio grid** (the bulk of the page): uniform **3-column** grid of ~15 illustrations, ~5 rows, tight white gutters. No section heading, no filters, no captions — the grid starts immediately under the bio and is the whole rest of the page.
5. **Footer:** scalloped white edge → centered Instagram icon → Privacy Policy.

**Takeaway for Naz:** the entire "combined homepage" is just *hero image → 3-sentence blurb → grid → footer.* That's the template.

---

## 4. Visual design system

### Palette (from Wix theme `--color_N` custom properties, exact)

| Role | Hex | RGB | Where |
|---|---|---|---|
| Page background (brand cream) | `#FDF6EE` | 253,246,238 | Every page's field |
| Secondary warm gray | `#F0EEE9` | 240,238,233 | "Best Value" pricing card fill, subtle panels |
| Pale blue-gray | `#D5DEDF` | 213,222,223 | Dividers / faint fills |
| **Primary text/heading — dusty blue** | `#77A6BD` | 119,166,189 | Nav, About heading + bio, Mail Club headings/body |
| Light dusty blue | `#A6C2CE` | 166,194,206 | Secondary text tints |
| **Warm accent — dusty mauve** | `#C3A2BD` | 195,162,189 | Home bio blurb, "JULY'S THEME" line, Contact copy, links |
| **Action — deep teal-blue** | `#267198` | 38,113,152 | Solid buttons, "Best Value" badge, outline buttons |
| Pale blue tint | `#EFF4FF` | 239,244,255 | Faint backgrounds |
| Hero overlay text cream | `#eee7de` | — | "WELCOME" over hero |
| Instagram glyph | `#d6249f` | — | Footer only |

The whole system is **one warm cream + two desaturated pastels (dusty blue, dusty mauve) + one deeper teal-blue for actions.** Nothing is pure black or pure saturated. The illustrations supply all the vivid color; the UI stays muted so it never competes.

### Typography

Three custom Google fonts, self-hosted through Wix's font cache (`static.parastorage.com/tag-bundler/api/v1/fonts-cache/googlefont/woff2/…`, `font-display: swap`). The Wix default theme fonts (Madefor, etc.) are overridden per-element by:

| Font | Classification | Usage | Rendered size @1440 |
|---|---|---|---|
| **Aboreto** | all-caps display serif (engraved look) | Hero `WELCOME` only; uppercase, `letter-spacing:0.2em`, weight 400 | ~47px |
| **Epilogue** | geometric sans | Body copy, bio blurb, nav items (weight 400), pricing/feature text | Bio ~20px; nav ~18px |
| **Fraunces** | high-contrast display serif | Section titles on interior pages (e.g. `FORGET-ME-NOT MAIL CLUB`, `How the mail club system works:`) | Title ~44px; subhead ~24px |

- The **wordmark is not a font** — it's a hand-lettered logo image (`static.wixstatic.com`), lowercase `joy nicolas`, each letter a different pastel (purple/yellow/green/blue/pink/orange/teal), bouncy and playful. It is the single most "brand" element and it's an asset, not type. (Direct analogue to Naz's existing hand-drawn wordmark.)
- Type is **fluid**: sizes are `calc(coefficient * viewport)` (e.g. bio `0.0140625 × 1440 ≈ 20px`, WELCOME `0.0328125 × 1440 ≈ 47px`), so everything scales continuously with the window rather than snapping at breakpoints.
- Body text is frequently **center-aligned** (bio, About paragraph, Mail Club intro), which reinforces the calm, editorial feel.

### Spacing, buttons, motifs, imagery

- **Spacing rhythm:** very airy. Large vertical padding around the bio band and between sections; the About page is mostly whitespace with one photo and one paragraph. Whitespace is a design choice, not filler.
- **Buttons (two styles, by context):**
  - *Solid* — deep teal-blue `#267198` fill, white Epilogue label, rectangular with slight/near-zero rounding ("Sign Up!" on Mail Club, "Best Value" badge).
  - *Outline pill* — transparent fill, teal-blue border, fully rounded (`Submit` on the Contact form).
- **Links:** underlined, in dusty mauve `#C3A2BD` or teal.
- **Decorative motifs:** (1) the **scalloped/cloud footer edge** (repeating white semicircles on cream) on every page — the site's signature shape; (2) small spot illustrations used sparingly as decoration (a forget-me-not bouquet beside the Mail Club title). No drop-shadows, no borders, no frames anywhere in the chrome.
- **Imagery treatment:** Illustrations are shown **flat and borderless** — no frame, no shadow, no rounded corners — flush in the grid. The About headshot is a plain rectangular photo, also borderless. This is a notable contrast with Naz's current 3px-black-border + hard-offset-shadow photo treatment.

---

## 5. Portfolio / gallery mechanics

- **Component:** Wix **Pro Gallery** (`ProGallery` markers in the DOM), **Grid** layout.
- **Grid type:** **uniform cells, not masonry.** Every image is cropped to the same landscape aspect ratio (~4:3, Wix `al_c` center-crop / "cube" fill), so rows line up perfectly. Mixed-orientation source art is force-cropped to fit.
- **Columns / gutters:** **3 columns** on desktop, fixed; small white gutters (~8–12px). ~15 images in a 5×3 arrangement on the home page.
- **Captions:** **none** — pure visual grid, no titles or descriptions under cells.
- **Category filtering:** **none** — a single flat, curated set of ~15 pieces. No tabs, no "Books / Personal / Editorial" toggle.
- **Hover / click:** No text overlay on hover (the static grid shows none). No per-artwork detail-page URLs exist in the site map, so clicking uses **Wix Pro Gallery's built-in fullscreen expand/lightbox** (its default), rather than routing to a dedicated page. (Exact click behavior wasn't script-verified — capped tooling per instructions — but the absence of item URLs rules out detail pages.)
- **Loading:** Wix serves each image from its CDN with **on-the-fly resizing + WebP negotiation** and a **blur-up LQIP placeholder** (visible as the blurred pricing-card images mid-load). Lazy-loading is JS/intersection-observer driven — there is **no** native `loading="lazy"` attribute in the markup.

---

## 6. Responsive behavior

- **Mobile nav:** the text nav collapses to a **hamburger** (top-right) that opens a menu overlay; the wordmark stays top-left. (See `home-mobile.png`.)
- **Grid collapse:** **3 columns → 1 column** on a 390px viewport. Each illustration goes full-width, stacked, in the same source order. No 2-column intermediate is used on phone width.
- **Type scaling:** continuous/fluid (the `calc(coeff × viewport)` sizing), so headings and body shrink smoothly with the viewport instead of jumping at breakpoints. Center alignment is preserved.
- **Hero & sections:** hero image scales full-width; bio band stays centered and narrows. Interior two-column layouts (About: photo+text; Contact: form+agent) stack to single column on mobile.

---

## 7. Motion & interaction

Deliberately **minimal and calm.** No autoplay carousels, no parallax, no big scroll-jacking. Interaction is limited to: nav hover/underline state (the active page label is underlined), button hover on the teal buttons, the Pro Gallery expand transition, and the blur-up fade as images resolve. Wix's optional on-scroll reveal fades may be present but are subtle if so. The restraint is intentional — motion would fight the quiet, book-illustration mood. The artwork is the only thing asked to be lively.

---

## 8. Tech notes

- **Platform / CMS:** **Wix** — `<meta name="generator" content="Wix.com Website Builder">`, rendered by Wix's **Thunderbolt** runtime (680+ references). "Join the Mail Club" is the **Wix Pricing Plans** app (recurring subscriptions + Cart/Checkout/Paywall pages). The Contact form is a **Wix Form** (fields: First name, Last name, Email, Additional information). None of this is hand-coded.
- **Image hosting:** Wix Media CDN — `https://static.wixstatic.com/media/620e70_…~mv2.jpg` (site media prefix `620e70`). Served through on-the-fly transforms like `/v1/fit/w_2484,h_1522,al_c,q_90/…` — quality 90, center-fit, responsive `srcset`, **WebP/AVIF auto-negotiated** by browser. Source files are large (up to ~6700px wide) and downscaled per viewport.
- **Fonts:** Google Fonts (Aboreto, Epilogue, Fraunces) **proxied and self-hosted** via `static.parastorage.com/tag-bundler/api/v1/fonts-cache/…woff2`, `font-display: swap`, subset with `unicode-range`.
- **Relevance to Naz's constraint:** this entire site is **Wix-generated**, i.e. the opposite of Naz's "plain HTML/CSS/JS, no bundler" requirement. **We're borrowing the *design and IA*, not the stack.** Every pattern here (fluid type, blur-up images, WebP, a simple CSS grid, a lightbox) is reproducible in vanilla HTML/CSS/JS. The planned lightweight upload dashboard replaces what Wix's Pro Gallery editor does for Joy.

---

## 9. What to borrow for Naz's site (opinionated)

**Borrow — these directly serve Naz's goal and fit her existing brand:**

1. **The exact landing template:** `wordmark + quiet nav` → `one hero/banner image` → `3-sentence bio (no headshot here)` → `portfolio grid` → `minimal footer`. This is the "combine homepage with portfolio" pattern she asked for, in its simplest form. Keep the bio to ~3 lines and put the fuller bio + headshot on a separate About page, exactly as Joy does.
2. **UI recedes, art pops:** one warm background (Naz already has cream `#f7eac9` — keep it), desaturated brand text colors, and let the artwork be the only saturated color. Joy's dusty-blue/dusty-mauve pairing is the move; Naz's purple `#800080` can play the "action/accent" role that teal `#267198` plays here (buttons, links, active nav).
3. **Keep the hand-lettered wordmark as an image**, top-left, as the primary brand signal — Naz already has this; it's the one element that should stay bespoke rather than becoming a web font.
4. **Uniform grid over masonry** for a first version: a fixed 3-column CSS grid with center-cropped cells (`aspect-ratio` + `object-fit: cover`) is dramatically simpler to build and to feed from an upload dashboard than masonry, and it looks intentional. Collapse 3 → 1 on mobile.
5. **Modern image handling in plain JS:** responsive `srcset`/`<picture>` with WebP, plus a blur-up/LQIP placeholder and lazy loading. This is the single biggest perceived-quality lift and is fully doable without a bundler.
6. **A signature decorative shape** used consistently (Joy's scalloped footer). Naz can lean on her own existing motif language instead — but adopt the principle of *one repeated decorative flourish*, not many.
7. **Two-column interior pages** (photo/form on one side, text on the other) for About and Contact — clean, conventional, stacks gracefully on mobile.
8. **Route professional inquiries explicitly** (Joy sends publishing to her agent; Naz can send cake/teaching/commission inquiries to the right channel) so the portfolio stays about the art.

**Adapt / diverge — where Naz should *not* copy Joy:**

1. **Naz has more than one "kind" of work** (children's-book art, cake art, teaching). Joy's single flat grid works because she has one practice. Naz likely needs **category filtering or clearly separated sections** (ART / CAKE / TEACHER) that Joy deliberately omits. Borrow the grid, add lightweight category tabs.
2. **Photo framing:** Joy shows art flat and borderless. Naz's current **3px black border + hard offset shadow** is a real part of her brand identity — decide deliberately whether to keep it (it adds craft/personality) or drop it for the cleaner gallery look. Don't lose it by accident; it's distinctive.
3. **No captions is fine for a mood grid, but** since Naz's work spans media (art vs. cake), consider hover titles or a caption-on-expand so a viewer knows what they're looking at.
4. **Skip the paid membership** (Joy's "Mail Club" is a Wix-specific monetization) unless Naz specifically wants a shop — it pulls in Cart/Checkout/Paywall complexity that fights the "plain HTML/CSS/JS" constraint.
5. **Don't adopt Wix itself.** Reproduce the look in her hand-rolled stack; the CMS upload dashboard is the piece that replaces Wix's editor.
