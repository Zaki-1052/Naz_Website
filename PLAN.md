<!-- PLAN.md -->
# All Things Snazzy… Revamp — Plan

## Context

Naz asked (via text, 2026-07-17) to retire the standalone homepage and make her art portfolio the landing page: her photo and a short blurb at top ("maybe a little smaller" than today), portfolio grid immediately below — the pattern used by joynicolas.com, abicushman.com, and somebodyelsa.com. She likes the current art-page behavior otherwise. Her final art lands ~mid-August 2026 (Toronto trip + ~2 weeks of Procreate rework), so design and plumbing come first; art drops in later.

Research ground truth (all in-repo): `docs/design/design.md` (current-site audit), `docs/design/{joynicolas,abicushman,somebodyelsa}.md` (reference-site research + screenshots), `docs/cms-research.md` (CMS/platform research, verified 2026-07-17). The `website-design/` Claude-Design bundle seeds token values.

Current state in one line: 8 hand-duplicated static pages, `purple #800080` on cream `#f7eac9`, two divergent Masonry.js systems, ~30MB unoptimized photos, shipped debug logging, no Netlify config (footers still say GitHub Pages), contact via Formspree.

## Decisions

- **Landing page = compact bio + art grid** — Naz's explicit request; all three reference sites converge on exactly this recipe (bio subordinate, art above the fold).
- **Grid: 3-column masonry, no crop** — user decision (Somebody Elsa model). 3 cols desktop / 2 cols tablet and mobile.
- **Grid engine: JS renderer from a JSON manifest, greedy height-balanced columns; Masonry.js deleted site-wide** — manifest + build-computed image dimensions make balancing deterministic and kill both legacy masonry systems (incl. the `horizontalOrder` bug cakes.html still has). CSS `grid-template-rows: masonry` isn't broadly shipped; CSS `columns` gives column-major order and no balancing control.
- **Tiles borderless** — user decision; matches current gallery behavior (frames were never on gallery tiles) and all three references. The 3px-black-frame device stays reserved for portrait/feature photos.
- **CMS: Sveltia now, custom later** — user decision. Sveltia at `/admin` (prebuilt page, no bundler in the site), GitHub OAuth, built-in on-upload downsizing/WebP. The manifest schema is the interface: a phase-2 custom dashboard (Netlify Functions + Blobs) writes the same schema, so migration is a drop-in swap of the writer, not the renderer. Full rationale: `docs/cms-research.md` §5–6.
- **Shared chrome: tiny build script** — user decision. `src/pages/*.html` + `src/partials/{header,footer}.html` stitched by `scripts/build.mjs` at deploy; publish `dist/`. A build *command*, not a bundler — pages remain plain HTML.
- **Brand preserved** — purple `#800080` on cream `#f7eac9`, lilac footer, HelloWordsmith wordmark, Poppins body, Montserrat nav, restrained motion; formalized as CSS custom properties.
- **Images: Sveltia downsizes on upload (~2048px max); Netlify Image CDN serves srcset variants for grid thumbs; lightbox loads the stored file** — verified free-tier-capable (`docs/cms-research.md` §2). One-time retrofit script normalizes existing oversized originals.
- **Posts ("What's New") v1 = structured plain text** (title, date, body, optional image) rendered client-side — avoids shipping a markdown parser; upgradeable later.
- **Contact stays on Formspree** — working validation JS is reused; no churn to Netlify Forms.
- **Netlify free-tier ceiling noted**: 300 credits/mo, 15/production deploy → ~20 deploys/mo. Naz's workflow guide will say "upload in batches, then publish once."

## Files

| Path | Change | Why |
|---|---|---|
| `scripts/build.mjs` | create | Stitch partials into `src/pages/*` → `dist/`, copy static dirs, inject image dimensions into built manifests (via `image-size` devDep); **fail fast** on missing partial/image |
| `scripts/optimize-images.mjs` | create | One-time retrofit: downsize/re-encode existing `photos/` originals (sharp), strip EXIF, normalize `.JPG`→`.jpg`; run by Zaki, not CI |
| `package.json` | create | devDeps for the two scripts only; the site itself ships no JS deps |
| `netlify.toml` | create | build command, `publish = "dist"`, `/art.html → /` 301, headers |
| `src/partials/header.html`, `src/partials/footer.html` | create | Single-source chrome (reuses current nav/footer markup, byte-identical today only by luck); footer credit fixed to Netlify |
| `src/pages/index.html` | rewrite | New landing: compact bio header (reuses `.owner-photo` framed-portrait treatment + existing bio copy, smaller) + grid mount + lightbox |
| `src/pages/{about,teacher,contact,announcements,dubai}.html` | move + refresh | Current pages restyled on new tokens; dubai gets chrome for the first time + `</article>` fix; teacher unclosed-div fix; about ellipsis fix |
| `src/pages/cakes.html` | move + convert | Same gallery renderer, `content/cakes.json`; deletes the legacy inline Masonry init |
| `art.html` | delete (redirect) | Landing page *is* the art portfolio now |
| `css/styles.css` | rewrite in place → `src/css/` | Tokenized rewrite: custom properties from `website-design/tokens/`, deduped rules, one breakpoint set, deprecated `device-width` query removed; reuses all current brand values |
| `src/js/gallery.js` | create | Manifest fetch → balanced 3/2-col masonry render → lightbox (~150 lines total, vanilla) |
| `src/js/posts.js` | create | Render `content/posts.json` on What's New |
| `src/js/site.js` | create | Hamburger toggle (+ `aria-expanded`), year fill — consolidated from per-page inline copies |
| `content/art.json`, `content/cakes.json`, `content/posts.json` | create | The CMS-writable interface; schema doubles as the phase-2 custom-dashboard contract |
| `js/masonry-grid.js`, `css/masonry-grid.css`, CDN masonry/imagesLoaded tags, inline debug scripts, dead lazyload observers, commented-out collage block | delete | Dead/duplicated per `docs/design/design.md` §8 |
| `admin/index.html`, `admin/config.yml` | create | Sveltia (pinned version, self-hosted script file — not "latest" CDN), collections for art/cakes/posts, media folder `photos/art/`, on-upload downsize config |
| `NAZ-GUIDE.md` | create | Plain-language: log in, upload a batch, title/reorder, publish once |
| Existing `photos/`, `fonts/` (used faces), contact-form JS | reuse | Assets and working validation logic carry over; unused fonts/collage images pruned |

## Steps

### Phase 0 — Cleanup (no visual change) ✅ 2026-07-19
- [x] Fix invalid markup: `dubai.html` `</div>`→`</article>`; `teacher.html` unclosed `.teacher-content`/`.crafts-content`; remove dubai's null-crashing hamburger script.
- [x] Delete dead code: lazyload observers (3 pages), art.html debug/polling scripts, commented-out collage section. (Unused CSS classes + `HelloKennedy`/`HelloAli` alias collapse land with the Phase 2/3 tokenized CSS rewrite.)
- [x] Normalize: `…` on about.html, footer credits → Netlify, `twitter.com`→`x.com`, flaticon CDN icons → inline SVGs (no new binaries), meta descriptions on all pages.
- [x] Verify pages render identically (screenshot diff) with a clean console. (Screenshots in `scripts/verify/before-*` / `after0-*`; dubai TypeError gone; teacher pixel-identical.)

### Phase 1 — Build system & shared chrome ✅ 2026-07-19 (Netlify wiring → handoff)
- [x] Create `src/` layout, partials, `scripts/build.mjs`, `package.json`, `netlify.toml`. (Netlify site creation/branch-deploy wiring is in the handoff checklist — needs Zaki's account.)
- [x] Acceptance: built `dist/` pages render identically to Phase-0 pages except the chrome region (unified footer w/ © 2012–year on all pages, 6-item nav dropping ART STUFF, `js/site.js` replaces inline scripts, about's logos sit above the footer). Local preview: `npm run build && cd dist && python3 -m http.server 8124`.

### Phase 2 — Tokens + new landing page ✅ 2026-07-19
- [x] `src/css/` tokenized rewrite (`tokens.css` + `site.css` + `gallery.css`; deduped; single 768px breakpoint; deprecated device-width tier removed; HelloKennedy/HelloAli → Poppins collapse; real alt text everywhere).
- [x] `content/art.json` seeded from the current 18 art images (current DOM order, art15 excluded); build injects w/h; `photos/art1–19` moved to `photos/art/*.jpg` (lowercase, chmod 644).
- [x] `src/js/gallery.js`: balanced masonry, borderless tiles, `loading="lazy"`, Image-CDN srcset with plain-file fallback (verified firing on localhost), vanilla lightbox (click, prev/next, Esc, swipe, focus restore).
- [x] New `index.html` (compact hero + grid); `/art.html` 301 in netlify.toml; retired files parked in `attic/` (gitignored — Zaki: `rm -rf attic/` after review).

### Phase 3 — Site-wide refresh ✅ 2026-07-19
- [x] Restyle about/teacher/contact/announcements/dubai on the token system (parity-first; dubai gains the shared header for the first time; `.homepage-link` hover purple-fill fixed; active-nav underline added).
- [x] Convert cakes.html to the shared renderer (`content/cakes.json`, 19 items, real alt text); all Masonry.js remnants deleted site-wide (`grep -rlni masonry src/ dist/` is clean).

### Phase 4 — Image retrofit 🔶 script ready; real run is Zaki's
- [x] `scripts/optimize-images.mjs` written; dry run verified (`optimize-dry.txt`: 70 images scanned, correctly flags art16–19 + oversized cakes for resize, skips the rest).
- [ ] Zaki: `node scripts/optimize-images.mjs` (real run), commit downsized originals; prune unreferenced images (collage set, art15) — see handoff.

### Phase 5 — Sveltia CMS 🔶 files ready; accounts/OAuth/iPad test are Zaki's
- [ ] GitHub account for Naz (collaborator, write); OAuth via Sveltia's authenticator (Cloudflare Worker free tier) — handoff. Collection shape decided: single-file JSON + list widget (`allow_reorder: true`); drag-reorder UI + per-file media_folder override carry `TODO(verify)` markers in config.yml for the hands-on test (docs inconclusive 2026-07-19; neither blocks shipping).
- [x] `admin/` with pinned self-hosted Sveltia v0.172.1 (no release assets exist — vendor the unpkg bundle to `admin/vendor/`, curl in handoff); collections art/cakes/posts; on-upload webp/q85/2048px transformations config. YAML validated.
- [x] `NAZ-GUIDE.md` written (batch-then-publish workflow, failure playbook, Zaki appendix). iPad end-to-end test → handoff.

### Phase 6 — What's New posts ✅ 2026-07-19
- [x] `content/posts.json` (seeded with the mentor announcement, migrated out of static HTML) + `src/js/posts.js` on announcements page; newest-first sort verified with a scratch post; textContent-only rendering (no innerHTML of content); optional image with the brand frame.

### Phase 7 — Launch 🔶 local half done; deploy half is Zaki's
- [x] In-session: full-page Playwright screenshots (1440 + 390) of every page across phases (`scripts/verify/`); link check on `dist/` (only `/admin/vendor/sveltia-cms-0.172.1.js` unresolved — expected until the curl); manifest fail-fast proven (bogus path → named error, exit 1, dist untouched).
- [ ] Zaki: Lighthouse on the deploy preview; merge to `main`; confirm production deploy + `/admin` login; record deploy-credit baseline. See Handoff below.

## Handoff — session of 2026-07-19

Everything file-writable through Phase 6 is implemented and verified locally on `upgrade` (nothing committed — the working tree is the full snapshot). Local preview: `npm run build && cd dist && python3 -m http.server 8124`.

1. **Review + commit.** The tree is one snapshot (phases weren't committed separately). Either one commit — `Revamp: art-portfolio landing, build system, tokens, shared gallery renderer, CMS scaffolding (phases 0–6)` — or split by path: first `git add photos && git commit -m "Relocate art originals to photos/art/ with normalized extensions"`, then everything else. Also stage the deletions (`art.html`, `styles.css`, `css/`, `js/` legacy files — parked in gitignored `attic/`, delete with `rm -rf attic/` after review) and `git rm --cached .DS_Store photos/.DS_Store`. Then `git push origin upgrade`.
2. **Netlify:** New site from Git → `Zaki-1052/Naz_Website`, branch `upgrade` (branch deploys are credit-free), build `npm run build` auto-detected, publish `dist`. Open the preview URL; `/art.html` should 301 to `/` (locally it 404s — redirect is Netlify-only). On the preview, grid images should arrive as WebP via `/.netlify/images` (no console 404s, unlike local).
3. **Sveltia bundle:** `curl -sI https://unpkg.com/@sveltia/cms@0.172.1/dist/sveltia-cms.js` (expect 200), then `curl -s https://unpkg.com/@sveltia/cms@0.172.1/dist/sveltia-cms.js -o admin/vendor/sveltia-cms-0.172.1.js`, commit, confirm `/admin` renders the CMS shell (login will fail until step 4 — expected).
4. **OAuth worker (~15 min):** deploy `github.com/sveltia/sveltia-cms-auth` to Cloudflare Workers; GitHub OAuth App callback = worker URL + `/callback`; set `GITHUB_CLIENT_ID`/`GITHUB_CLIENT_SECRET`; paste the worker URL into `admin/config.yml` `backend.base_url`; commit.
5. **Naz's GitHub account** + collaborator invite (write) on `Zaki-1052/Naz_Website`.
6. **Image retrofit:** review `optimize-dry.txt`, then `node scripts/optimize-images.mjs 2>&1 | tee optimize-run.txt`; commit downsized originals. Optionally prune `photos/collage1-9.jpg` (~3.4MB, unreferenced) and decide art15's fate.
7. **iPad end-to-end** (PLAN §7): `/admin` login → upload a multi-MB Procreate PNG → title/alt → publish → confirm grid within ~2 min and committed file is downsized. This also resolves the two `TODO(verify)` markers in `admin/config.yml` (drag-reorder UI; per-file media_folder override routing uploads to `photos/art/`).
8. **Launch:** Lighthouse ≥90 on the preview; merge `upgrade` → `main` (first production deploy, 15 credits); confirm live site + `/admin`; record the credit balance in NAZ-GUIDE.md.

Known gaps: no favicon exists (PLAN never specified one — needs a design decision); Sveltia is beta/solo-maintainer (config is Decap-compatible as the escape hatch, documented in NAZ-GUIDE.md's appendix).

## Edge cases

- **Missing/mismatched manifest image** → `build.mjs` exits non-zero with the offending path (fail fast; a broken grid never deploys). Netlify is case-sensitive — retrofit normalizes extensions, build validates exact paths.
- **No-JS visitor** → grid/posts mount empty: `<noscript>` notice + about/contact fully usable; nav is static HTML (JS only toggles mobile menu).
- **Sveltia beta breakage** → pinned self-hosted version; config is Decap-compatible (documented escape hatch); worst case Zaki uploads via git while pinned version holds.
- **iPad realities** → HEIC from the Photos picker, EXIF orientation, slow Safari WebP encode: Phase 5's device test explicitly exercises these; downsize-on-upload re-encodes (strips EXIF); JPEG output acceptable if WebP is slow.
- **Oversized upload despite config** → Sveltia size cap + GitHub Contents API limits documented in `NAZ-GUIDE.md` ("if it fails, it was too big — try again, it'll shrink first").
- **Deploy-credit ceiling (~20/mo)** → guide teaches batch-then-publish; Phase 7 records real credit cost per publish session.
- **Netlify Image CDN unavailable/limited** → srcset falls back to the stored file, which post-retrofit is ≤2048px — degraded, not broken.
- **dubai.html gains chrome for the first time** → check the multi-column newspaper layout under a sticky header at both breakpoints.
- **Concurrent edits** → single non-technical editor + git history; conflicts effectively impossible; every change is revertable via git.

## Verification

Run by Zaki (each phase gates on its own checks; full list before merge to `main`):

1. Build: `node scripts/build.mjs 2>&1 | tee build-log.txt` — expect a per-page "built" line, a manifest-validation line, exit 0; `echo $?` prints `0`.
2. Dead code gone: `grep -rn "console.log" src/js/ scripts/ 2>&1 | tee grep-console.txt` — expect no output; `grep -rln "GitHub Pages" src/ 2>&1 | tee grep-ghpages.txt` — expect no output; `grep -rln "masonry" src/ dist/ 2>&1 | tee grep-masonry.txt` — expect no output.
3. Local preview: `node scripts/build.mjs && npx serve dist 2>&1 | tee serve-log.txt` — then check landing (bio + 3-col grid + lightbox), every nav link, mobile width in devtools.
4. Visual record: `npx playwright screenshot --viewport-size=1440,900 --full-page http://localhost:3000 verify-landing-desktop.png` and `npx playwright screenshot --viewport-size=390,844 --full-page http://localhost:3000 verify-landing-mobile.png` — inspect both; grid balanced, nothing cropped.
5. Manifest fail-fast: temporarily add a bogus entry to `content/art.json`, run `node scripts/build.mjs; echo "exit: $?"` — expect a clear error naming the path and `exit: 1`; revert.
6. Deploy preview: push the branch; in the Netlify deploy log confirm the build command ran and `dist/` published; open the preview URL and repeat check 3 against it.
7. CMS end-to-end (the real acceptance test): from an iPad on the preview site, log into `/admin`, upload a multi-MB Procreate PNG, title it, publish; confirm it appears in the grid within ~2 minutes and the committed file is downsized (`git pull && ls -la photos/art/ | tail -3`).
8. Lighthouse: in Chrome devtools against the preview URL — expect Performance ≥ 90 with images served via srcset (vs. the current ~30MB payload).
