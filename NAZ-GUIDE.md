<!-- NAZ-GUIDE.md — plain-language guide for updating allthingssnazzy from an iPad. -->
# Naz's Guide to Updating Your Website

Hi Naz! This is how you add art, cakes, and news to your website yourself — no
coding, right from your iPad. It takes about five minutes once you've done it twice.

## The one big rule

**Upload everything for the day first, then publish once at the end.** Every
"publish" rebuilds the whole website, and the free hosting plan gives us about
18–20 publishes per month. Uploading a batch of ten drawings and publishing once
uses one; publishing after each drawing would use ten.

## Step by step

1. Open Safari and go to **allthingssnazzy… your website address**/admin
   (Zaki will send you the exact link — save it to your home screen).
2. Tap **Login with GitHub** and sign in with the account Zaki set up for you.
   Safari remembers you, so most days this is one tap.
3. Pick a section on the left:
   - **Art Gallery** — the drawings on your home page
   - **Cake Gallery** — the CAKE STUFF page
   - **What's New Posts** — the WHAT'S NEW page
4. To add a drawing: tap **Add Artwork piece**, tap the image box, and pick a
   photo from your Photos. Big Procreate exports are fine — the uploader
   automatically shrinks them for the web before anything is saved.
5. Fill in **Alt text**: one short sentence saying what the picture shows
   (for example, "Watercolor fox curled up in autumn leaves"). This is what
   people who can't see the image hear, and it helps Google find you.
6. Repeat for everything you want to add today. You can also drag pieces
   up and down to change the order they appear on the site.
7. When you're done with the whole batch, tap **Save**, then **Publish**.
8. Wait a couple of minutes, then check the website — your new art should be in
   the grid. If it isn't after five minutes, text Zaki.

## If something goes wrong

- **An upload fails or hangs** — the photo was probably too big even for the
  shrinker. Try again; if it still fails, text the file to Zaki instead.
- **Upload feels slow** — that's normal on the iPad; it's shrinking the image in
  the browser before sending. Give it a moment.
- **You deleted or changed something by accident** — don't worry. Every change
  is saved in history and Zaki can restore any earlier version.
- **Anything else** — text Zaki. Nothing you can do in this screen can
  permanently break the website.

---

## Appendix for Zaki (not needed by Naz)

- Admin shell: `admin/index.html` + pinned self-hosted bundle
  `admin/vendor/sveltia-cms-0.172.1.js` (fetch per the comment in that file).
- Auth: deploy `github.com/sveltia/sveltia-cms-auth` on Cloudflare Workers
  (free): create a GitHub OAuth App (callback = worker URL + `/callback`), set
  `GITHUB_CLIENT_ID`/`GITHUB_CLIENT_SECRET`, `wrangler deploy`, then put the
  worker URL in `admin/config.yml` → `backend.base_url`.
- Naz's GitHub account needs write access to `Zaki-1052/Naz_Website`.
- Two `TODO(verify)` markers in `admin/config.yml` get confirmed hands-on during
  the iPad test: list-widget drag-reorder, and the per-file `media_folder`
  override that routes art uploads into `photos/art/`.
- Escape hatch: the config is Decap-compatible — if Sveltia (beta, solo
  maintainer) breaks, point `admin/index.html` at a Decap build and keep the
  same `config.yml`; worst case, edit `content/*.json` directly in git while
  the pinned Sveltia version holds.
