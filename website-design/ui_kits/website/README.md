# All Things Snazzy — Website UI Kit

An interactive, click-through recreation of Naz Alibhai's *"All Things Snazzy…"* portfolio, built from the design-system components.

## Screens
- **HomeScreen** — grey hero panel; intro copy on the left, framed portrait on the right.
- **AboutScreen** — full-width framed header photo + centered purple bio.
- **CakesScreen** — "Some of My Cakes" masonry gallery wall.
- **TeacherScreen** — favorite picture books grid → purple divider → kids' activities grid.
- **ContactScreen** — three columns (photo / hello / form) with a working (fake) submit and the social-icon row.

## Running
Open `index.html`. It loads React + Babel, the design-system bundle (`../../_ds_bundle.js`), then each screen. The `NavBar` is intercepted so the whole kit behaves as a single-page click-through — click **HOME / ABOUT / CAKE STUFF / TEACHER STUFF / ART STUFF / CONTACT** to move between screens.

## Composition
Screens are cosmetic recreations that compose the primitives — `NavBar`, `SiteFooter`, `FramedPhoto`, `GalleryGrid`, `MediaCard`, `SectionTitle`, `PurpleDivider`, `TextField`, `Button`, `SocialLinks` — rather than re-implementing them. Photos resolve from the project's `photos/` directory.
