---
name: all-things-snazzy-design
description: Use this skill to generate well-branded interfaces and assets for All Things Snazzy — Naz Alibhai's children's-book-author, cake-artist, and teacher portfolio — either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

Read the README.md file within this skill, and explore the other available files.

If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create static HTML files for the user to view. If working on production code, you can copy assets and read the rules here to become an expert in designing with this brand.

If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.

Key things to get right for this brand:
- Palette is purple (#800080) on cream (#f7eac9), lilac footer, hard black borders. One dominant hue.
- Every photo gets the signature frame: `border:3px solid #000; box-shadow:2px 2px 0 0 #000;` — flat, un-blurred, square corners.
- Type: HelloWordsmith (hand-drawn display/wordmark), Poppins (headings + body), Montserrat (nav/buttons, ALL CAPS). No emoji, no gradients, no textures.
- Voice is warm, humble, first-person, with a trailing "…" and playful nav labels ("CAKE STUFF").
- Link `styles.css` for tokens; mount components from `window.AllThingsSnazzyDesignSystem_3a7536`.
