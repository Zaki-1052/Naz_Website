# All Things Snazzy — Design System

A design system distilled from **Naz Alibhai's personal portfolio website**, *"All Things Snazzy…"* — the online home of a children's-book author & illustrator, award-winning cake artist, and elementary-school teacher based in California (born in Toronto, formerly of Dubai).

The site is a warm, handmade, personal portfolio. It is not a product or a brand in the corporate sense — it is one creative person's showcase across four crafts: **cakes, art, teaching, and writing**. Everything here reflects that: a single dominant purple, a buttery cream page, hand-drawn display lettering, and photographs framed like scrapbook stickers.

## Sources

Everything in this system was derived from the attached repository. Explore it to build richer, more faithful designs:

- **GitHub:** https://github.com/Zaki-1052/Naz_Website (branch `main`)
  - `styles.css` — the single source of truth for color, type, and the framed-photo device
  - `index.html`, `about.html`, `cakes.html`, `teacher.html`, `art.html`, `announcements.html`, `contact.html`, `dubai.html` — the site's pages
  - `fonts/` — the custom TrueType faces (HelloWordsmith, HelloSixBoys, Poppins, Angelina)
  - `photos/` — portraits, cakes, Procreate art, picture-book covers, kids' crafts

The live portfolio is hosted on GitHub Pages. Only a curated subset of the ~69 source photos was copied into this system (see `photos/`).

---

## Content Fundamentals

**Voice — warm, humble, first-person.** All site copy is written by Naz in the **first person** ("I share my passion…", "Some of My Cakes", "My students give me inspiration…"). It reads like a friendly note from a real person, never like marketing.

- **Tone:** heartfelt, modest, gently enthusiastic. Achievements (winning cake competitions, a mentorship) are mentioned with gratitude, not boastfulness — *"I was lucky enough to have been picked…"*, *"I feel so grateful…"*.
- **Casing:** Section titles use **Title Case** ("Some of My Favorite Picture Books"). Navigation is **ALL CAPS** ("CAKE STUFF", "TEACHER STUFF", "WHAT'S NEW"). Body copy is sentence case.
- **Playful section labels:** the nav intentionally says *"CAKE STUFF"* / *"ART STUFF"* / *"TEACHER STUFF"* rather than formal nouns — approachable and a little whimsical. The site's name itself, *"All Things Snazzy…"*, always trails an **ellipsis**.
- **Signature ellipsis:** trailing "…" recurs — "Welcome to my site…", "…and so my journey continues…" — giving copy an unhurried, storyteller cadence.
- **You & I:** addresses the visitor directly and warmly ("Thanks for visiting my site", "Feel free to drop in your email and say hi!").
- **No emoji, no jargon, no hype words.** No exclamation-heavy sales language. Enthusiasm comes through content, not punctuation spam.
- **Vibe:** a craft-fair table run by a kind teacher — personal, tactile, encouraging, kid-friendly.

Example (About page): *"All Things Snazzy, where I share my passion for teaching, writing children's books, illustration, art, and cake design."*

---

## Visual Foundations

**Color.** One hue does almost all the work: **purple `#800080`** (the CSS named `purple`) for every heading, paragraph, link, and accent. The page sits on a warm **cream `#f7eac9`**. The footer is a soft **lilac `#dcd0ff`**. The home hero uses a flat **light grey `#d3d3d3`** panel. **White** is the header bar and form fields; **black** is reserved for borders and shadows. A lone **orange** appears only in the Dubai newspaper feature. Max one or two background colors per page. See `tokens/colors.css`.

**Typography.** Four working faces (see `tokens/typography.css`, `tokens/fonts.css`):
- **HelloWordsmith** — a bouncy hand-drawn display face, used *only* for the "All Things Snazzy…" wordmark and hero headings.
- **Poppins** — the workhorse for section titles and body copy. (The source declares two custom family names, `HelloKennedy` and `HelloAli`, but both `@font-face` `src`s point at `Poppins-Regular.ttf`, so both render as Poppins. This aliasing is preserved faithfully.)
- **Montserrat** — thin-weight, letterspaced, for nav links and buttons (the only UI type).
- **HelloSixBoys** and **Angelina** — occasional accent faces (a marker face on the crafts section; a script face for editorial flourishes).

**The signature device: framed photos.** Every image on the site wears `border: 3px solid black` plus a flat, **un-blurred offset drop shadow `box-shadow: 2px 2px 0 0 black`**. This single treatment — like a photo taped into a scrapbook — is the most recognizable brand element. No blur, no soft shadows anywhere. See `FramedPhoto` and `tokens/effects.css`.

**Corners & borders.** Almost everything is **square-cornered** — photos, cards, buttons, form fields. Borders are hard black hairlines (1px editorial rules, 2px purple button outlines, 3px photo frames). Radii are essentially unused.

**Backgrounds.** Flat solid color fills — cream, lilac, grey, white. **No gradients, no textures, no patterns, no background images.** Photography is the only imagery; it is warm, real, and un-stylized (natural light, candid).

**Layout.** Centered, symmetrical, generous whitespace on cream. Galleries use a masonry column wall (`GalleryGrid`). Text columns cap at ~80% width and center. A full-width **6px solid purple rule** (`PurpleDivider`) separates stacked sections. The page is a flex column with a sticky-to-bottom footer.

**Motion.** Extremely restrained. The only transition is a `background-color 0.3s` on nav links and buttons. No entrance animations, no parallax, no bounce.

**Interaction states.** Nav links **invert** on hover — black background, white text. The outline button **fills purple** on hover (transparent → purple, text goes white). No shrink/scale press states, no opacity dimming. Simple, high-contrast, obvious.

**Imagery vibe.** Cakes are photographed outdoors/in natural light; Procreate art is soft, rounded, pastel children's-book illustration (green/coral palette, gentle brush texture); picture-book covers are bright and primary-colored. Overall warm, friendly, unpretentious.

---

## Iconography

The source site uses **almost no icons**. There is no icon font, no SVG icon set, and no emoji anywhere in the UI.

- **Social icons** are the only icon-like elements: flat **white PNG glyphs loaded from Flaticon's CDN** (Twitter, Instagram) on the contact page — see `SocialLinks`. When you need social icons, reuse those exact CDN URLs.
- The **hamburger menu** (mobile) is drawn with three plain `<span>` bars in CSS — not an icon glyph.
- **Partner logos** (SCBWI, Storyteller Academy, 12×12 Challenge) appear as small raster images in the About-page footer — copied into `photos/logo1–3.jpg`.
- **No decorative iconography** otherwise. If a design genuinely needs icons, prefer small raster/photo marks in keeping with the handmade feel, or a light-stroke CDN set (e.g. Lucide) — and flag the addition, since it is not native to the brand.

**There is no logo / wordmark image.** The brand identity is purely typographic: the words *"All Things Snazzy…"* set in HelloWordsmith. Render that text wherever a mark is needed — do not invent a logo graphic.

---

## Font substitutions & caveats

- **HelloKennedy / HelloAli → Poppins.** The real `HelloKennedy.ttf` and `HelloAli.ttf` ship in `fonts/`, but the source CSS maps both family names to `Poppins-Regular.ttf`. This system preserves that (both aliases resolve to Poppins) to match the live site exactly. If you want the *actual* HelloKennedy/HelloAli faces, repoint their `@font-face` `src` in `tokens/fonts.css` to their own files.
- **Angelina** is loaded from Google Fonts on the source pages; the local `angelina.TTF` is bundled as the offline fallback.
- All custom faces are single-weight (`normal`). There are no italic or bold binaries — bold text is synthesized by the browser.

---

## Index / manifest

**Root**
- `styles.css` — the entry point consumers link (imports all tokens + fonts)
- `thumbnail.html` — the homepage tile
- `SKILL.md` — Agent-Skills wrapper
- `readme.md` — this file

**Tokens** (`tokens/`)
- `colors.css` · `typography.css` · `spacing.css` · `effects.css` · `fonts.css`

**Components** (`components/`) — namespace `window.AllThingsSnazzyDesignSystem_3a7536`
- **forms/** — `Button` (outline / solid), `TextField` (input / textarea)
- **media/** — `FramedPhoto` (the signature bordered photo), `MediaCard` (book/craft card), `GalleryGrid` (masonry wall)
- **layout/** — `SectionTitle` (purple headings), `PurpleDivider` (6px rule)
- **navigation/** — `NavBar` (site header + wordmark), `SiteFooter` (lilac footer), `SocialLinks` (icon row)

**UI kits** (`ui_kits/`)
- **website/** — interactive recreation of the portfolio: Home, About, Cakes, Teacher, Contact (`index.html` + screen JSX)

**Guidelines / specimen cards** (`guidelines/`)
- Color, Type, Spacing, and Brand cards that populate the Design System tab.

**Assets**
- `fonts/` — the custom TrueType faces
- `photos/` — a curated subset of the portfolio's photography (portraits, cakes, art, book covers, crafts, partner logos)

*(The generated files `_ds_bundle.js`, `_ds_manifest.json`, `_adherence.oxlintrc.json` are produced automatically — do not edit them.)*
