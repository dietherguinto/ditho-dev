# ditho.dev

Personal developer portfolio: hand-written HTML/CSS with no framework or JavaScript, served by Cloudflare Workers (static assets) at https://ditho.dev.

```
public/         <- everything that gets deployed
wrangler.jsonc  <- Cloudflare config: serve public/ as a static site
README.md       <- this file (not deployed)
```

No build step and no server code. Each page is a `.html` file in `public/` and they all share `public/style.css`. `wrangler.jsonc` tells Cloudflare to serve `mobile.html` at `/mobile` (and redirect `/mobile.html` there) and to answer any unknown path with `public/404.html` and a 404 status.

- `index.html`: the whole home page (About, Experience, Skills, Projects, Contact).
- `mobile.html`, `websites.html`, `mockup.html`: project write-ups.
- `public/_redirects`: the old `/projects` and `/contact-me` pages now point to `/#projects` and `/#contact`.
- `images/logos/`: tech and company logos from [Simple Icons](https://simpleicons.org) (CC0). Other logos come from Font Awesome in `fonts/fa/`.

## Preview locally

Exactly as Cloudflare serves it (needs Node.js):

```powershell
npx wrangler dev
```

Then open http://localhost:8787. Any static server also works, e.g. `python -m http.server 8788 --directory public`, but it needs the `.html` on page links (`/mobile.html`) and ignores `_redirects`.

## Deploy (Cloudflare Workers, connected to GitHub)

1. Cloudflare dashboard → **Workers & Pages** → **Create application** → **Import a repository** → pick `dietherguinto/ditho-dev`. If GitHub asks, sign in as **dietherguinto** and allow only this repository.
2. Settings:
   - Project name: **`ditho-dev`** (must match `"name"` in `wrangler.jsonc`)
   - Build command: **empty**
   - Deploy command: `npx wrangler deploy` (the default)
3. **Deploy**. Every push to `main` redeploys.

Manual deploy from this folder instead: `npx wrangler login`, then `npx wrangler deploy`.

### Add the custom domain

1. Open the Worker → **Settings** → **Domains & Routes** → **Add** → **Custom domain** → `ditho.dev`. The domain's DNS is already on Cloudflare, so the DNS record and HTTPS certificate are created for you (can take a few minutes).
2. Do the same for `www.ditho.dev`, or add a Redirect Rule (zone → Rules → Redirect Rules) sending `www.ditho.dev/*` to `https://ditho.dev/${1}`.
3. Check https://ditho.dev, https://ditho.dev/mobile and a made-up path (should show the 404 page).

### Retire the old Firebase site

Once ditho.dev works, leave the old Firebase Hosting site as is or disable it (Firebase console → Hosting → Disable hosting). Nothing in this repo depends on Firebase.

## Notes

- Cloudflare rejects single files over 25 MiB. Images here are WebP and the largest file is about 120 KB.
- `unused-assets/` holds files taken off the site for now (the About Me photo). It is outside `public/`, so it is never deployed, and it is git-ignored. To bring the photo back, move it to `public/images/`, convert it to WebP like the other images, and add it to the hero in `index.html`.
- `splitter.ditho.dev` (Budget Splitter) will be a separate deployment; add it to the Projects section of `index.html` once it is live.
