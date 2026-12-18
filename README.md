# Poppers Exchange — Website

Official website of **Poppers Exchange**, a Singapore-based popping dance initiative
hosting battles, workshops, cyphers and jams with renowned overseas guests.

👉 **To change anything on the site, read [EDITING-GUIDE.md](EDITING-GUIDE.md).**
All content lives in [`content/site.yml`](content/site.yml).

---

## Putting the site online with GitHub Pages (one-time setup)

1. Sign in at https://github.com and click **New repository** (the green button / ➕ menu).
   - Name it e.g. `poppers-exchange` (or `YOUR-USERNAME.github.io` to get the shortest address).
   - Set it to **Public**, then click **Create repository**.
2. On the new empty repository page, click **uploading an existing file**.
3. Open this website folder on your computer, select **everything inside it**
   (`index.html`, `content`, `css`, `images`, `js`, `.pages.yml`, `.nojekyll`, the guides)
   and drag it all into the browser. Click **Commit changes**.
4. Go to **Settings → Pages**. Under *Build and deployment*:
   - Source: **Deploy from a branch**
   - Branch: **main** and **/ (root)** → **Save**.
5. Wait 1–2 minutes and refresh. Your site address appears at the top of that page, e.g.
   `https://your-username.github.io/poppers-exchange/`

### Using your own domain (optional)
Buy a domain (e.g. `poppersexchange.com`), then in **Settings → Pages → Custom domain**
type it in and follow GitHub's instructions for the DNS settings at your domain provider.

---

## What's inside

| File / folder | What it is |
|---|---|
| `content/site.yml` | **All the words, events, guests, photos & videos** — the only file you edit |
| `images/` | Logo and all your photos (`events/`, `guests/`, `gallery/`) |
| `index.html` | Page layout (no need to edit) |
| `css/style.css` | Design & colours (colours are at the top if you want to tweak) |
| `js/main.js` | Animations and interactivity (no need to edit) |
| `.pages.yml` | Settings for the point-and-click editor Pages CMS |
