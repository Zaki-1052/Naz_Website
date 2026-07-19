<!-- docs/cms-research.md -->
# CMS / Admin-Dashboard Research — "All Things Snazzy…"

> Research date: **2026-07-17**. Every load-bearing platform fact below was verified against
> live documentation on that date (URLs + quotes inline). Product status, pricing, and
> deprecations move fast — re-verify anything cited here before acting on it months later.
> Where sources conflicted or a fact could not be confirmed, it is flagged **⚠ UNVERIFIED**
> rather than guessed.

---

## 1. Requirements recap

**The site (verified in-repo, see `docs/design/design.md`):** hand-written static HTML/CSS/JS,
**no build step, no bundler, no `package.json`**, ~8 pages. Deployed on **Netlify** from the
GitHub repo `Zaki-1052/Naz_Website` (zero Netlify config files exist today; footers still say
"GitHub Pages" — stale). Contact form is **Formspree** (`/f/xeoopoaw`), not Netlify Forms.
The art gallery is Masonry 4.2.2 + imagesLoaded loaded via CDN `<script>` tags; grid items are
**hard-coded** `<div class="cake"><img src="photos/artN.jpg"></div>` blocks that the revamp will
replace with **data-driven rendering from a JSON manifest**.

**The image problem is real and measured.** `photos/` holds **70 files, ~30 MB, unoptimized**.
The single largest, `photos/art18.JPG`, is **4000×5000 px / 6.03 MB, displayed at ~220 px wide**.
Procreate exports from an iPad routinely land in the 2–6 MB, multi-thousand-pixel range. The
`.git` directory is already ~31 MB.

**The feature:** a `/admin` dashboard so **Naz (completely non-technical)** can, from **iPad
Safari**, (1) upload artwork, (2) optionally title/caption/reorder/delete, (3) maybe write simple
"What's New" posts. Target UX: go to `/admin`, log in simply, drag/pick pictures, done. **Zaki
(strong programmer)** does setup and can build custom code.

**Hard constraints:**
- Public site stays plain HTML/CSS/JS, **no bundler forced into the site**. A standalone prebuilt
  admin page (e.g. `/admin/index.html` pulling a CMS script from a CDN) is fine. A CMS that forces
  React/a build system into the *site* is disqualified.
- A **Netlify build command** running an image-optimization script is a *separate* scope question,
  explicitly flagged as a decision below — not assumed allowed.
- Hosted on Netlify, **strongly prefer free tier**; report concrete pricing for anything paid.
- **Uploads must survive deploys** — content lives in git or in durable storage, never ephemeral.

---

## 2. Netlify platform facts (verified 2026-07-17)

### 2.1 Netlify Identity — STAYING (a 2026 reversal; overturns the deprecation premise)
Netlify **reversed** the planned Identity deprecation on **2026-02-19**.
- https://www.netlify.com/blog/auth0-extension-identity-changes/ — *"Update, February 19, 2026:
  Netlify Identity will continue as a supported authentication option on Netlify."* Commitments:
  *"No required migrations • Continued availability and support within the Netlify platform •
  Compatibility with existing implementations • Ongoing updates for reliability and security."*
  Auth0 is offered as an *option* for advanced/enterprise needs, not a forced replacement.
- https://docs.netlify.com/manage/security/secure-access-to-sites/identity/overview/ — current
  docs show **no deprecation banner** and invite adding Identity to new projects; *"Identity is
  available on all credit-based plans at no additional cost."* All plans get email+password
  signup, OAuth (Google/GitHub/GitLab/Bitbucket), server-side JWT verification in Functions/Edge
  Functions, and RBAC. **Available for new sites today.**

**Critical nuance — Git Gateway is a *separate* component and is still deprecated.** Git Gateway
is what lets a git-based CMS (Decap) authenticate editors *without a GitHub account*. It is not
sunset, but it is bug-frozen:
- https://docs.netlify.com/manage/security/secure-access-to-sites/git-gateway/ — *"Git Gateway is
  deprecated. While Git Gateway continues to function for sites that currently have it enabled,
  new Git Gateway configurations are not recommended. While we will keep fixing any major security
  issues that arise, we will no longer fix bugs in the functionality of Git Gateway."* Requires
  Identity; supports only GitHub.com and GitLab.com.
- https://docs.netlify.com/release-phases/ — "deprecated" means *"still available, but we don't
  recommend its continued use or adoption for new use cases"*; the terminal phase "End of Service"
  (*"no longer available or supported"*) is distinct. **Git Gateway is at "deprecated," not "End
  of Service"; no sunset date announced.**
- The **open-source `netlify/git-gateway` codebase is effectively unmaintained** — last push
  2024-05-14 (>2 years stale); Decap co-maintainer, github.com/decaporg/decap-cms/discussions/7419
  (2025-02-28): *"git gateway seems abandoned. I believe Decap is the largest user, so it would
  make sense for us to fork it…"* There is a documented history of Git-Gateway silently failing
  uploads over ~900 KB (github.com/decaporg/decap-cms/issues/3533) — directly relevant to
  multi-MB Procreate files.

**Bottom line:** Identity is safe to build on. Git-Gateway works today but is a bug-frozen dead end
with a large-upload flakiness history — treat it as *avoid-for-new-builds*.

### 2.2 Netlify Image CDN (`/.netlify/images`) — works on Free, no build step
https://docs.netlify.com/build/image-cdn/overview/
- **Params:** `url` (required), `w`, `h`, `fit` (`contain`|`cover`|`fill`), `position`, `fm`
  (format), `q` (quality 1–100, default 75).
- **Output formats:** `avif`, `jpg`, `png`, `webp` (static/animated), `gif`, plus `blurhash`
  placeholder strings.
- **Transforms repo-stored images with zero config:** *"No configuration is required for relative
  paths to source images"* — e.g. `https://site.netlify.app/.netlify/images?url=/photos/art18.jpg&w=800&fm=webp`.
  Remote URLs require an allowlist (`[images] remote_images = [...]` in `netlify.toml`).
- **Plan gating:** available on all plans incl. Free; not a separate meter — an Image-CDN response
  bills as ordinary **bandwidth (20 credits/GB) + web requests (2 credits/10k)** under the credit
  model (§2.6). Limitations documented: no Split Testing, not on HIPAA hosting.
- **⚠ UNVERIFIED:** no documented maximum source-image file size or pixel dimension anywhere on
  docs.netlify.com. A Dec-2024 staff forum post referenced a separate "Image CDN transformation
  count" meter that does **not** appear in the current credit-based docs — treat that concept as
  superseded. Do not assert a hard source-size cap.

**This is the key finding for the display-weight problem: a 6 MB repo original can be served to the
browser as a ~30–80 KB WebP at grid size, on the free tier, with no build step.**

### 2.3 Netlify Blobs — durable object storage, suitable for uploaded originals
https://docs.netlify.com/build/data-and-storage/netlify-blobs/
- **Explicitly endorsed for this exact use:** *"Processing user uploads. If your application takes
  user submissions, like reviews on a product page or image files for a gallery, Netlify Blobs can
  store that data. When paired with Functions or Edge Functions, you can create an endpoint to
  receive an upload, validate the contents, and persist the validated data."* Accepts `ArrayBuffer`,
  `Blob`, raw binary.
- **Limits:** *"An individual object's total size cannot exceed 5 GB"*; metadata ≤ 2 KB; key ≤ 600
  bytes; store name ≤ 64 bytes. A multi-MB image is trivially within limits. Available on Free plan
  (pricing page bullet: *"Store files & images with Blob storage"*).
- **⚠ UNVERIFIED:** no explicit "GA" label found (no beta warning either) and **no published
  per-GB storage price** broken out — it draws from the shared credit pool but the exact
  storage rate isn't documented. Treat as "stable/supported, cost-per-GB-stored unconfirmed."

### 2.4 Netlify Functions — free-tier limits (the binding upload constraint)
https://docs.netlify.com/build/functions/configuration/ and `/optional-configuration/` (values
pulled from the live docs table; the widely-repeated "10 s timeout / 125k invocations" figures are
**stale legacy-plan numbers** — ignore them):
- **Synchronous execution: 60 s** (non-configurable). Scheduled: 30 s. **Background: 15 min**
  (Background Functions run on Free too).
- **Memory: 1024 MB** default (configurable to 4096 MB only on Pro/Enterprise).
- **Buffered request/response payload: 6 MB.** *"Requests with binary payloads such as image
  uploads are Base64-encoded, which adds approximately 30% overhead — effectively reducing the
  binary request payload size limit to 4.5 MB."* Streamed response: 20 MB. Background req/resp: 256 KB.
- **No separate "free invocations" quota** under the credit model:
  https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/billing-faq-for-credit-based-plans/
  — *"Function usage will consume credits based on compute costs (GB-hours)… There is no longer a
  free tier."* Functions draw from the shared 300-credit pool at **10 credits/GB-hour**.

**⇒ A custom upload Function receiving a base64 image caps at ~4.5 MB raw image.** `art18.JPG`
(6.03 MB) exceeds this. **Client-side downscaling before upload is therefore mandatory** for a
custom dashboard, not optional. (Background Functions don't help — their payload cap is 256 KB.)

### 2.5 Build minutes → replaced by per-deploy credits; a build command runs in bash
- "Build minutes" as a standalone free-tier metric is **gone** on current (credit-based) plans;
  each production deploy is a flat credit charge regardless of build duration (§2.6).
- https://docs.netlify.com/build/configure-builds/overview/ — *"The build command runs in the Bash
  shell…"* and *"The base directory is directory where Netlify checks for dependency management
  files such as `package.json` or `.nvmrc`, installs dependencies, and runs your build command."*
  The site has **no `package.json` today**, so adding an image-optimization build step (sharp,
  eleventy-img, etc.) means *introducing* dependency management + a build command where none exists.
  That is the flagged **"is a build step acceptable?" decision** (§3, image pipeline) — technically
  allowed and does not put a bundler in the *site*, but it does add a build system to the *project*.

### 2.6 Credit-based pricing — the single most decision-relevant platform fact
**Verified directly** at https://docs.netlify.com/manage/accounts-and-billing/billing/billing-for-credit-based-plans/how-credits-work/
and https://www.netlify.com/pricing/ (both live 2026-07-17):

| Meter | Cost |
|---|---|
| **Free plan allotment** | **300 credits / month** (hard cap, no overage, no auto-recharge) |
| **Production deploy** | **15 credits each** (deploy previews / branch deploys are free) |
| Bandwidth | 20 credits / GB |
| Web requests | 2 credits / 10,000 |
| Compute (Functions/Edge/Blobs-serving) | 10 credits / GB-hour |
| Form submissions | Free |

Exhaustion behavior: *"Once your credit balance is completely used up, all of your web projects
(sites/apps) are paused and visitors… will find a `Site not available` page…"* Resets on the 1st.
Paid tiers: **Personal $9/mo → 1,000 credits**, **Pro $20/mo → 3,000 credits** (Pro has selectable
higher tiers per the 2026-07-14 changelog).

**Why this matters — the "every CMS commit triggers a rebuild" question, answered concretely:**
- 300 credits ÷ 15 credits/deploy = **~20 production deploys/month is the absolute free ceiling** —
  and that's *before* any bandwidth/requests from real visitors. A low-traffic portfolio serving,
  say, ~1 GB/month (20 credits) + requests leaves headroom for **~18 production deploys/month**.
- Any **git-based CMS commits to `main` → triggers a production deploy → 15 credits.** So does a
  custom Function that commits via the GitHub API. **Uploading one image at a time = one deploy
  each**; ~20 solo uploads could exhaust the month.
- **Mitigations:** (a) **batch** — Decap/Sveltia stage multiple files and *publish once* = one
  deploy for many images; (b) **decouple content from deploys entirely** — store images + manifest
  in **Netlify Blobs** and render client-side, so uploads cost **0 deploy credits** (they cost
  compute+bandwidth instead). This is the strongest architectural reason to consider Blobs.
- Context: the old model gave ~300 build-minutes (~hundreds of trivial rebuilds); the credit model
  effectively allows ~20 rebuilds/month free — a ~30× reduction in free rebuild headroom. Not a
  blocker at batched, ~monthly-cadence usage, but a real constraint if uploads are frequent and
  unbatched.

### 2.7 Password-protecting `/admin` on the free tier
- **Netlify's built-in password protection is Pro-only:**
  https://docs.netlify.com/manage/security/secure-access-to-sites/password-protection/ — *"Basic
  password protection for your entire site is available on all Pro plans."*
- **⚠ SOURCE CONFLICT** on the `_headers` `Basic-Auth:` directive
  (https://docs.netlify.com/manage/security/secure-access-to-sites/basic-authentication-with-custom-http-headers/):
  one verbatim fetch read *"This feature is available on all Pro and Enterprise plans"* (Pro+); a
  second summarizing fetch read it as available on all plans. **Treat the built-in `_headers`
  directive as Pro+/uncertain and do not rely on it for free.**
- **Free-tier auth paths that ARE confirmed:** (a) **Netlify Identity + JWT/role-based redirects**
  (Identity is free on all plans, §2.1); (b) a **hand-written Edge Function** that inspects the
  `Authorization: Basic` header (Edge Functions run on Free; working examples:
  github.com/acestojanoski/netlify-basic-auth-edge-function); (c) a **login Function that checks a
  shared password (env var) and issues an HttpOnly, Secure JWT cookie** (via `jose`) — most code,
  best UX, free. Env vars read at runtime via `Netlify.env.get()`
  (https://docs.netlify.com/build/edge-functions/environment-variables/).

---

## 3. The image-pipeline question (cross-cutting)

Procreate exports are huge (up to ~6 MB / 4000×5000 px measured in-repo); the grid displays them at
~220–400 px. Four levers, with honest tradeoffs:

**(a) Netlify Image CDN, on-the-fly from repo-stored originals** (§2.2). *Pros:* zero build step,
free, one URL param change; solves *display weight* completely; keeps a full-res original.
*Cons:* the 6 MB **original still lives in git forever → repo bloat accrues** (§2.4/§5 bloat);
doesn't reduce what the CMS commits.

**(b) Client-side downscale at upload time** (canvas/`createImageBitmap` → resized blob before
upload). *Pros:* what lands in storage is already web-sized (~150–300 KB) → fixes display weight
*and* repo bloat *and* the 4.5 MB Function ceiling at once. *Cons on iPad Safari specifically:*
- **Safari cannot encode WebP from canvas** — `toBlob('image/webp')` is unsupported on Safari at
  every version (caniuse.com/mdn-api_htmlcanvaselement_toblob_type_parameter_webp); it silently
  falls back to PNG. **Encode JPEG** (`'image/jpeg'`, quality param) client-side on iPad.
- **Canvas pixel-area cap:** historically 16.7 M px (4096²); raised to **67 M px (8192²) only in
  iOS 18** (lionpuro.com/posts/canvas-is-finally-usable-on-safari/, pqina.nl/blog/canvas-area-exceeds-the-maximum-limit/
  — unofficial but corroborated). iPad photos can exceed the *old* cap. **Don't assume iOS ≥ 18;
  cap source dimensions / draw defensively.**
- **EXIF orientation:** use `createImageBitmap(file, {imageOrientation:'from-image'})` (auto-rotates
  per EXIF; supported iOS Safari 15+, caniuse) rather than `<img>`+`drawImage` (historically
  inconsistent in WebKit). `OffscreenCanvas` is fully supported Safari 17+.

**(c) A build-step script (sharp / eleventy-img) generating variants.** *Pros:* best-quality
multi-format/multi-size output (WebP+AVIF+srcset) server-side. *Cons:* **this is the flagged
decision** — it introduces `package.json` + a Netlify build command (§2.5) into a project that has
none; and because the credit model charges a flat 15/deploy regardless of build time, it buys
little over (a)+(b). Recommend **against** unless a static-site-generator migration happens anyway.

**(d) CMS-native optimization (Sveltia).** Sveltia downsizes + converts to WebP + strips EXIF
**client-side on upload** (§4). Best of both worlds for a git CMS — small files committed, no build
step. Slower on Safari (WASM `jSquash` fallback, no native WebP encoder) but functional.

**Recommended combination:** **downsize at ingest** (Sveltia native, or custom-dashboard canvas-JPEG)
so storage holds already-small files, **plus Netlify Image CDN** as a zero-build responsive layer on
top (per-viewport `srcset` from the stored file). Avoid shipping 6 MB originals as the primary
display asset; avoid a sharp build step unless you're adopting a generator for other reasons.

---

## 4. Option-by-option analysis (the full field)

### Viable / shortlist-worthy

**Sveltia CMS** — github.com/sveltia/sveltia-cms · sveltiacms.app
- **Status:** latest **v0.172.0, released 2026-07-17 (today)**; extremely active (multiple releases/
  week). **Still beta — *"version 1.0 (GA) scheduled for release in late 2026"*** and *"a personal
  project maintained by a single developer"* (Kohei Yoshino) — **solo-maintainer bus-factor risk**,
  not yet accepting outside code contributions. 2,589 stars, only 72 open issues; npm ~24k/mo.
- **No bundler in the site:** its README calls it *"a small, maintenance-free, single-page web
  application served from a CDN"* — same drop-in `/admin/index.html` + `config.yml` model as Decap.
- **Auth:** **the editor always needs her own GitHub (or GitLab) account.** Best UX is the
  **Sveltia CMS Authenticator on Cloudflare Workers** (github.com/sveltia/sveltia-cms-auth, free;
  one-time ~15-min setup by Zaki) → day-to-day login is a single "Login with GitHub" button. It
  deliberately dropped Git-Gateway/Netlify-Identity, so there is **no GitHub-hiding path**.
- **Image handling — the standout:** built-in `media_libraries.transformations` (docs
  sveltiacms.app/en/docs/media) converts raster → **WebP**, downsizes to a **max width/height**
  (*"If an image is larger than the specified dimension, it will be scaled down"*), sets quality
  (default 85), and **strips EXIF** — all client-side on upload. Directly solves the Procreate
  problem. Caveat, verbatim: *"File processing is a bit slow on Safari because native WebP encoding
  is not supported and the jSquash library is used instead."*
- **iPad:** markets *"full mobile and tablet support"* + QR-code login; **zero iPad-specific GitHub
  issues found** (vs Decap's several). Vendor claim + absence-of-complaints, not independently
  hands-on-verified.
- **Config compat:** mostly drop-in for Decap configs, **but no editorial workflow**, no custom
  widgets, no nested collections yet.

**Decap CMS** (ex-Netlify CMS) — github.com/decaporg/decap-cms · decapcms.org
- **Status:** **v3.14.1, 2026-06-15**; actively maintained (~monthly releases, commits through
  today) but a large backlog (**582 open issues**, ~2 core maintainers). 19.2k stars.
- **No bundler in the site:** *"a single HTML file and a configuration file"* from a CDN
  (decapcms.org/docs/intro). ✔
- **Auth — this is where Decap uniquely can hide GitHub from Naz:**
  - Netlify Identity + Git-Gateway → **no GitHub account for Naz**, but on the deprecated/bug-frozen
    Git-Gateway with a >900 KB upload-failure history (§2.1). Risky for a new build.
  - **DecapBridge** (decapbridge.com, third-party SaaS) → Naz logs in with **Google / Microsoft /
    email+password, no GitHub account**; owner invites collaborators by email. **Free tier: 3 sites,
    10 collaborators/site**; Pro $9/mo unlimited; Lifetime $199. This is the clean GitHub-hiding path.
  - Self-run OAuth proxy (decapcms.org/docs/external-oauth-clients) → editor **does** need a GitHub
    account.
- **Image handling — the weakness:** **no client-side optimization.** Confirmed by three still-open
  feature requests (#5419 Squoosh, #6442 max resolution, #7107 Compressor.js). It commits raw
  multi-MB originals → repo bloat; you must lean on Netlify Image CDN for display sizing.
- **iPad — the other weakness:** mobile-UI tracking issue #441 open since 2017; **#7241 "Unable to
  Add New Images from Mobile" still open** (*"when you click 'Media' you cannot scroll over to the
  'Upload' button"*) — this is *exactly* Naz's core action. Encouragingly, responsive-UI PRs
  (#7820 media library, #7825 header, #7827 collections, #7828 dropdowns) **merged May–June 2026**,
  so it's under active repair, but the upload-from-touch bug was not confirmed closed at check time.
- **Editorial workflow:** supported and does **not** require Identity (decapcms.org/docs/editorial-workflows).

**Pages CMS** — pagescms.org · github.com/pages-cms/pages-cms
- **Status:** **v2.1.8, 2026-06-08**, actively maintained, MIT, 3.8k stars.
- **No bundler in the site:** it's an *editing layer* on the repo — *"Pages CMS does not replace
  your site generator, deployment platform, or repository workflow."* The admin is the **hosted app
  at app.pagescms.org** (free) — nothing is added to the site repo at all. ✔
- **Auth — hides GitHub from Naz without a third-party auth SaaS:** uses a **GitHub App** (owner
  installs once) and, since v1.0 (2024-12-06, discussion #128), supports inviting collaborators
  **by email — no GitHub account required** for the editor. *"You can now add colleagues to projects
  without requiring them to create a GitHub account."* **⚠ UNVERIFIED:** could not confirm from a
  2026-dated page whether email-invite is still free/unrestricted; no pricing page exists (project
  presents as fully free/MIT).
- **Image handling:** configurable media block; **no documented client-side optimization** → like
  Decap, commits originals → lean on Image CDN.
- **iPad usability:** **not documented** either way (no confirmation, no complaints found).
- **Media size:** bound by GitHub API limits (§5), not a Pages-CMS-specific cap.

**Custom dashboard** (Zaki builds `/admin` = plain HTML/JS + Netlify Functions) — see §6, Architecture C.
- **No bundler in the site** by construction. ✔ **Auth:** Identity or shared-password→JWT (both free,
  §2.7), so **Naz never needs a GitHub account**. **Image:** client-side canvas→JPEG downscale
  (mandatory for the 4.5 MB Function cap, §2.4). **Storage:** GitHub Contents API commit *(→ deploy
  per upload)* **or** Netlify Blobs *(→ zero deploys, decoupled from the credit ceiling)*. Most
  control, most build/maintenance effort.

### Disqualified (one-line reasons, verified)
- **Tina CMS** — requires an npm/CLI build toolchain and installs **React + React-DOM as project
  dependencies even for non-React sites** (tina.io/docs/frameworks/other); visual editing is
  React-only. **Forces a build system → disqualified.** (Free tier exists: Team $24/mo etc.)
- **Keystatic** — free/OSS, but GitHub mode *"cannot work on a plain static site—you need server
  infrastructure capable of executing Node.js"* (keystatic.com/docs/github-mode), i.e. a separate
  Next.js/Astro/Remix admin deployment, **and every editor needs their own GitHub account with
  write access.** Poor fit → disqualified.
- **CloudCannon** — no permanent free tier; Standard **$49–$55/mo** (cloudcannon.com/pricing).
  Technically fine (headless mode works with a Netlify-hosted repo, no bundler forced) but fails
  "prefer free" → disqualified on cost.
- **Static CMS** — **archived 2024-09-09**, read-only (github.com/StaticJsCMS/static-cms); maintainer
  redirects users to Decap. **Dead → do not use.**
- **Prose.io** — stale/low-activity, long reputed buggy for non-technical users → not recommended.
- **Netlify CMS** — no longer exists; rebranded to **Decap CMS** in Feb 2023.

---

## 5. Storing art in-repo vs. Blobs/external + manifest

**GitHub side is not the bottleneck for a few-MB image.** Contents API `PUT` limit was raised to
**100 MB** in 2022 (github.blog/changelog/2022-05-03-…); per-file GitHub recommends <1 MB, **warns
at 50 MiB, hard-blocks at 100 MiB**, browser-upload cap 25 MiB
(docs.github.com/en/repositories/working-with-files/managing-large-files/about-large-files-on-github).
(A community report notes practical 422s on 50–100 MB files — irrelevant for artwork.) **The real
ceiling for a *Function* upload is Netlify's 4.5 MB base64 payload (§2.4), not GitHub.**

**Git bloat, quantified honestly.** Git stores binaries with little delta benefit; every version
stays in `.git` forever. GitHub: *"We recommend repositories remain small, ideally less than 1 GB,
and less than 5 GB is strongly recommended… you might receive an email from GitHub Support asking
you to take corrective action"* (no hard block; human intervention risk). On-disk cap 10 GB, push
cap 2 GB. **At Naz's scale** — dozens-to-low-hundreds of images — even at full 6 MB each you're in
the **tens-to-low-hundreds of MB** range, far from 1 GB. **The problem only bites** if (i) large
originals are committed *repeatedly* (re-uploads/replacements over years), or (ii) art scales into
many hundreds of files. **Downsizing at ingest (§3b/§3d) largely neutralizes this**, because you
commit ~200 KB files, not 6 MB ones.

**In-repo (git) vs Blobs — the real tradeoff is the credit model, not storage limits:**
- **In-repo:** simplest to render (static `<img src>` / Image CDN), content is versioned and
  portable. **But every upload = a production deploy = 15 credits (§2.6).**
- **Blobs + client-fetched JSON manifest:** upload writes to Blobs via a Function, **no deploy** →
  **0 deploy credits per upload**, sidestepping the ~20-deploys/month ceiling. Cost shifts to
  compute+bandwidth (serving images through a Function draws both). Downside: content is no longer
  in git (need your own backup), and the grid renders after a client-side fetch.

---

## 6. Posts ("What's New") on a no-templating site

The site has **no templating/SSG**, so the pragmatic pattern for *all* options is the same:
**store posts as structured data (markdown-with-frontmatter or JSON), and render them client-side**
with a small (~30-line) script into the existing `announcements.html` — **not** have the CMS write
full HTML pages.
- Sveltia / Decap / Pages CMS all natively manage markdown/JSON **collections** (title + body +
  optional image); point one collection at `content/posts/` and render it.
- The custom dashboard writes the same `posts.json` via its Function.
- **Honest downside:** client-side JSON rendering means post content isn't in the initial HTML
  (minor SEO / no-JS cost) — acceptable for a personal portfolio, and the same manifest already
  drives the art grid, so it's one rendering pattern for both. If SEO ever matters, that's the point
  to reconsider a build step.

---

## 7. Comparison matrix (viable options)

| | **Sveltia CMS** | **Decap + DecapBridge** | **Pages CMS** | **Custom /admin** |
|---|---|---|---|---|
| **Auth complexity for Naz** | Needs a GitHub account; login = one "Login with GitHub" tap (OAuth via CF Worker) | **None visible** — Google/email+password, no GitHub account | **None visible** — email invite, no GitHub account | **None visible** — Identity or email+password login |
| **iPad upload UX** | Claims full tablet support; no iPad bugs filed (unverified hands-on) | ⚠ Open bug #7241 "can't add images from mobile"; repair in progress | Undocumented (no confirmation either way) | Fully bespoke — tunable to "drag/pick, done"; but you own the resize edge-cases |
| **Image-size handling** | **Best** — native WebP + downsize + EXIF-strip on upload | **Worst of the CMSs** — no optimization; commit originals + Image CDN | No optimization; commit originals + Image CDN | Client-side JPEG downsize (mandatory ≤4.5 MB); + Image CDN |
| **Posts support** | Collection → md/JSON, client-rendered (no editorial workflow) | Collection → md, client-rendered; **editorial workflow available** | Collection → md/JSON, client-rendered | Function writes `posts.json`; fully custom |
| **Setup effort for Zaki** | Low — CDN admin + config.yml + one CF Worker | Low-med — CDN admin + DecapBridge account wiring | **Lowest** — hosted app, GitHub App install, config | **Highest** — build auth + upload + resize + manifest + (optional) Blobs |
| **Ongoing cost** | Free (deploys draw credits; batch to stay <20/mo) | Free (DecapBridge free tier ≤3 sites/10 users); deploys draw credits | Free (hosted); deploys draw credits | Free; **can be 0 deploys via Blobs**, else deploy-per-upload |
| **Failure modes / lock-in** | Beta bus-factor; **low config lock-in** (Decap-compatible → easy migration) | Third-party auth SaaS dependency (DecapBridge) + bug-frozen Git-Gateway if that path used | Depends on app.pagescms.org hosted service + GitHub App | You maintain it all; no vendor lock-in; Blobs = content outside git (backup needed) |
| **Maintenance risk** | Solo maintainer, pre-1.0 (GA late 2026) | 2 maintainers, large backlog, mature | Small team, actively maintained | Yours to own indefinitely |

*Disqualified (not in matrix): Tina & Keystatic (force a build system / Node server), CloudCannon
(no free tier, $49+/mo), Static CMS (archived).*

---

## 8. Shortlist — three end-to-end architectures to choose from

### Architecture A — **Sveltia CMS** (git-based, optimization built in)
**Auth:** Naz gets a GitHub account (collaborator, repo write access); Zaki deploys the free Sveltia
CMS Authenticator on Cloudflare Workers once → Naz's daily login is one "Login with GitHub" tap.
**Upload:** iPad Safari → `/admin` (prebuilt Sveltia app from CDN + `config.yml`) → pick images →
Sveltia downsizes to WebP at capped dimensions, strips EXIF, client-side, then commits.
**Storage:** small WebP files + a data entry committed to the git repo (minimal bloat).
**Transform:** already web-sized; optionally add Image CDN `srcset` for per-viewport sizes.
**Render:** art page JS reads the collection/manifest → existing Masonry grid + a lightbox.
**Deploy:** commit → Netlify production deploy (15 credits); batch a session's uploads into one publish.
**Posts:** a "What's New" collection (md/JSON) → client-rendered on `announcements.html`.
- **Pros:** (1) solves the Procreate-size problem natively with **no build step**; (2) best
  mobile/iPad story of the CMS field + newest, most active codebase; (3) free, prebuilt admin,
  Decap-compatible config → **low lock-in / easy exit to Decap**.
- **Cons:** (1) Naz **must have a GitHub account** (one-time, then trivial); (2) **solo-maintainer
  pre-1.0 beta** (GA late 2026) — real bus-factor risk; (3) **no editorial workflow**, and WebP
  encoding is slower on Safari (jSquash).

### Architecture B — **Pages CMS** (or Decap + DecapBridge) — GitHub hidden from Naz
**Auth:** Naz is invited **by email** — **no GitHub account.** (Pages CMS via its GitHub App;
Decap variant via DecapBridge's Google/email login, free tier ≤3 sites/10 users.)
**Upload:** iPad Safari → hosted admin (app.pagescms.org) / prebuilt Decap admin → pick images.
**No client-side optimization → full-size originals are committed.**
**Storage:** originals in the git repo (accept gradual bloat; downsize periodically if needed).
**Transform:** **Netlify Image CDN** does the display sizing on the fly (`?url=/photos/x.jpg&w=800&fm=webp`),
free, no build step — this is what makes committing big originals tolerable.
**Render:** same manifest-driven grid + lightbox. **Deploy:** commit → production deploy (15 credits).
**Posts:** collection (md/JSON) → client-rendered.
- **Pros:** (1) **Naz never touches GitHub** — email login, lowest cognitive load; (2) Pages CMS is
  the **lowest setup effort** (hosted app, nothing added to the site); (3) Decap variant adds a real
  **editorial workflow** and a large mature ecosystem.
- **Cons:** (1) **no image optimization** — relies entirely on Image CDN for display and lets git
  bloat with 6 MB originals; (2) **iPad upload UX is the weak spot** (Decap has an open mobile-upload
  bug; Pages CMS's tablet UX is undocumented); (3) adds a **hosted third-party dependency**
  (app.pagescms.org, or the DecapBridge SaaS) to the stack.

### Architecture C — **Custom `/admin`** (plain HTML/JS + Netlify Functions)
**Auth:** Netlify Identity (free) *or* a shared-password login Function issuing an HttpOnly JWT
cookie (free) → Naz logs in with email+password, **no GitHub account.**
**Upload:** iPad Safari `/admin` (plain HTML/JS, no bundler) → pick images → **client-side downscale**
via `createImageBitmap(file,{imageOrientation:'from-image'})` → canvas → **JPEG** (Safari can't do
WebP) at capped dimensions → POST to a Function (comfortably under 4.5 MB after downscale).
**Storage — pick one:** **C1** Function commits to the repo via GitHub Contents API (→ one deploy per
upload); **C2** Function writes image + updates a JSON manifest in **Netlify Blobs** (→ **zero
deploys**, decoupled from the credit ceiling; grid fetches the manifest at runtime).
**Transform:** client downscale + optional Image CDN. **Render:** manifest → grid + lightbox.
**Posts:** same Function writes `posts.json`.
- **Pros:** (1) **UX tuned exactly** to "go to /admin, log in, drag, done" on iPad, with a real
  styled login (no GitHub, no third-party CMS); (2) **no vendor lock-in** — Zaki owns every line;
  (3) the **Blobs variant is the only design that fully sidesteps the ~20-deploys/month credit
  ceiling** (§2.6) — best fit for frequent, one-at-a-time uploads.
- **Cons:** (1) **Zaki builds and maintains everything** (auth, upload, resize, manifest, errors);
  (2) **client-side resize on iPad Safari has real pitfalls** — JPEG-only output, pixel-area caps on
  iOS <18, EXIF handling — that must be coded carefully; (3) Blobs variant puts **content outside
  git** (you own backup) and adds moving parts (Functions, runtime fetch).

---

## 9. Recommendation

**Primary: Architecture A (Sveltia CMS).** It is the highest fit-per-effort option and the only
one that solves the project's #1 concrete technical problem — 6 MB Procreate exports — *natively and
with no build step*, while satisfying every hard constraint (prebuilt CDN admin so **no bundler in
the site**, free, uploads committed durably to git). It also has the best mobile/tablet story in the
CMS field and, being Decap-config-compatible, carries **low lock-in** — if the solo-maintainer beta
risk materializes, migrating to Decap is a config port, not a rebuild. The two real watch-items are
manageable: Naz needing a GitHub account collapses to a single "Login with GitHub" tap after Zaki's
one-time Cloudflare Worker setup, and the per-deploy credit cost is handled by **batching** a
session's uploads into one publish (keeping well under ~18–20 production deploys/month).

**Choose Architecture B instead if** the *hard* requirement is "Naz must never see GitHub at all" —
then **Pages CMS** (email invite, no GitHub account, lowest setup) is the pick, explicitly paired
with **Netlify Image CDN** to compensate for its lack of upload optimization, and accepting gradual
git bloat from committed originals. (Prefer Pages CMS over Decap+DecapBridge here because Naz's
entire workflow is iPad image upload, and that is precisely where Decap has an open, unresolved
mobile bug.)

**Choose Architecture C (custom + Blobs) if** maximum control and **decoupling uploads from the
deploy-credit ceiling** are worth Zaki owning the maintenance — it's the most robust answer to the
credit model and gives the most tailored iPad experience, at the cost of building and carrying the
resize/auth/manifest code himself.

**Net:** start with **Sveltia (A)** for the fastest path to a low-maintenance, image-optimizing,
constraint-satisfying dashboard; treat **custom + Blobs (C)** as the natural phase-2 escape hatch,
since the revamp is already moving the gallery to a data-driven manifest that a custom `/admin`
would write to anyway.

---

## 10. Open items / could-not-verify (flagged, not guessed)
- **Netlify `_headers` Basic-Auth plan gating** — sources conflicted (Pro+ vs all-plans, §2.7). The
  free auth paths that ARE confirmed are Identity+JWT and a hand-written Edge/Function auth.
- **Netlify Blobs** — no explicit "GA" label and **no published per-GB storage price** (§2.3).
- **Netlify Image CDN** — no documented max source-image size/dimension; the old "transformation
  count" meter appears superseded but isn't explicitly repriced (§2.2).
- **Pages CMS email-invite** — the free/unrestricted status of email invites couldn't be reconfirmed
  from a 2026-dated page (feature originates Dec 2024); no pricing page exists (§4).
- **DecapBridge** pricing verified (Free/Pro $9/Lifetime $199) but its long-term viability as a
  small third-party SaaS is an inherent risk.
- **iOS Safari canvas pixel-area limits** (16.7M→67M in iOS 18) come from credible but **unofficial**
  community testing — Apple/WebKit don't document them; verify against Naz's actual device.
- Git clone-time-vs-repo-size benchmarks were deliberately **excluded** — candidate figures did not
  verify against their cited sources. Only GitHub's own <1 GB/<5 GB guidance is asserted (§5).
