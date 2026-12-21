# ditho.dev

Personal developer portfolio: plain HTML/CSS (visuals from Figma), served by Cloudflare Pages at https://ditho.dev.

```
public/        <- everything that gets deployed (Pages "build output directory")
README.md      <- this file (not deployed)
```

No build step. Each page is a `.html` file in `public/`. Cloudflare Pages serves `projects.html` at `/projects` automatically, and `public/404.html` for any unknown path, so no `_redirects` file is needed.

## Preview locally

Any static server works, for example:

```powershell
python -m http.server 8788 --directory public
```

Then open http://localhost:8788/projects.html (Python's server does not do clean URLs, so add `.html` locally; Cloudflare handles `/projects`).

## Deploy to Cloudflare Pages

Pick one of the two options. Option A is the quickest; Option B redeploys on every push.

### Option A: direct upload (no Git hosting needed)

1. Cloudflare dashboard → **Workers & Pages** → **Create** → **Pages** → **Upload assets**.
2. Project name: `ditho-dev` (this gives you `ditho-dev.pages.dev`).
3. Drag in the **`public` folder** (not the repo root) → **Deploy site**.
4. To update later: open the project → **Create deployment** → upload `public` again.

Alternatively, with the Wrangler CLI (`npm i -g wrangler`, then `wrangler login`):

```powershell
wrangler pages deploy public --project-name ditho-dev
```

### Option B: connect a GitHub repository

1. Push this repo to GitHub (e.g. `ditho-dev-site`).
2. Cloudflare dashboard → **Workers & Pages** → **Create** → **Pages** → **Connect to Git** → pick the repo.
3. Build settings: Framework preset **None**, Build command **empty**, Build output directory **`public`**. Production branch `main`.
4. **Save and Deploy**. Every push to `main` redeploys.

### Add the custom domain

1. In the Pages project → **Custom domains** → **Set up a custom domain** → `ditho.dev` → Continue → **Activate domain**. Because the domain's DNS is already on Cloudflare, the CNAME record and the HTTPS certificate are created for you (can take a few minutes).
2. Optional: also add `www.ditho.dev`, then add a Redirect Rule (zone → Rules → Redirect Rules) sending `www.ditho.dev/*` to `https://ditho.dev/${1}`.
3. Check https://ditho.dev, https://ditho.dev/projects and a made-up path (should show the 404 page).

### Retire the old Firebase site

Once ditho.dev works, either leave the old Firebase Hosting site as is, or disable it from the Firebase console (Hosting → the site → Disable hosting) / `firebase hosting:disable`. Nothing in this repo depends on Firebase.

## Notes

- Cloudflare Pages rejects single files over 25 MiB. The largest file here is about 7.5 MiB (`public/images/projects/mock-up.png`).
- `unused-assets/` holds files taken off the site for now (the About Me photo). It is outside `public/`, so it is never deployed, and it is git-ignored. To bring the photo back, move it to `public/images/about-me/` and restore the `<div class="visual">` block in `index.html`.
- `splitter.ditho.dev` (Budget Splitter) will be a separate deployment; link it from the projects page once it is live.
