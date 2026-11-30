# Maria Soares

Meu nome é Maria Soares.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/c0573cc7-557c-4e50-8a19-4b6e4c41bc3a).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

The project uses **Vite 8**, **TanStack Start / React 19**, and **Bun 1.4.4** with `bun.lock`. Node.js 22 is used for deployment scripts.

```sh
git clone https://github.com/dudasoarer/maria-soares.git
cd maria-soares
bun install --frozen-lockfile
bun run dev
```

## GitHub Pages deployment

Target: **https://dudasoarer.github.io/maria-soares/**.

GitHub Pages serves only static files. The contact form keeps saving messages privately in Lovable Cloud through a separately published Lovable server. The website's design, animations, videos, filters, and hash-anchor navigation are unchanged. Email notifications still require a verified sender domain and activation; Pages deployment does not enable email.

### One-time setup

1. Publish the latest version in Lovable. This makes `/api/public/contact` and the portfolio photos publicly available. Keep that deployment running.
2. In `dudasoarer/maria-soares`, open **Settings → Secrets and variables → Actions → Variables**. Add `LOVABLE_SITE_URL` with the published Lovable HTTPS origin (no path, query, or credentials). This is a public website address, not a secret.
3. Open **Settings → Pages → Build and deployment** and select **GitHub Actions** as the source.
4. Push to `main`, or run **Actions → Deploy portfolio to GitHub Pages → Run workflow**.

### Retrying after a Pages permission error

The workflow grants `contents: read`, `pages: write`, and `id-token: write` at workflow level so `actions/configure-pages@v5` can access Pages in the build job. The deployment job also explicitly grants `pages: write` and `id-token: write`, and uses the `github-pages` environment. Compatible action versions are checkout v4, configure-pages v5, upload-pages-artifact v3, and deploy-pages v4.

1. Confirm the corrected workflow is present on GitHub's `main` branch.
2. In **Settings → Pages → Build and deployment**, select **GitHub Actions** as the source (an administrator may need to enable Pages).
3. In **Settings → Secrets and variables → Actions → Variables**, confirm `LOVABLE_SITE_URL` is the actual published Lovable HTTPS origin, and publish the latest Lovable version if needed.
4. Open **Actions → Deploy portfolio to GitHub Pages → Run workflow**, select **main**, and click **Run workflow**. Run a new workflow rather than re-running the old failed run, which uses its original workflow revision. A push of the corrected workflow to `main` also starts a new run automatically.
5. Wait for both **build** and **deploy** to finish successfully before checking **https://dudasoarer.github.io/maria-soares/**. If the `github-pages` environment requests approval, approve it under **Review deployments** (or ask a configured reviewer).

If the same access error remains, a repository administrator should check **Settings → Actions → General** and any organization restrictions allow these official GitHub actions and Pages deployments. Changing workflow permissions cannot override an organization policy or enable Pages without the necessary repository access. A successful local test is not confirmation that GitHub deployed the site.

For local Pages builds, add `.pages-build/` and private `.env.*` files to the repository's ignore rules using GitHub or your local editor; Lovable manages the existing `.gitignore`, so deployment changes leave it untouched. Do not ignore or delete the integration-managed public `.env` needed by Lovable.

The workflow installs the locked Bun dependencies, checks that the public contact server rejects invalid input correctly, runs focused tests, builds with the `/maria-soares/` base path, downloads the portfolio photos into the static artifact, and deploys **dist**. It deliberately stops instead of publishing a broken form or missing photos when the Lovable server is not ready.

Validation completed: contact/schema tests, packaging safety tests, base-path configuration, photo URL transformation, and a browser contact submission through a local HTTPS proxy. The first GitHub Actions build and the actual GitHub Pages URL still need to be verified after the one-time setup; no GitHub deployment has been run from Lovable.

The static build prerenders the single page to `index.html`. Section links such as `#about` stay within `/maria-soares/`; no replacement router, gh-pages branch, or history rewrite is used. Vite prefixes bundled scripts and styles; Google Fonts remain HTTPS stylesheet links. Photo pointers are unchanged in source, but the Pages build maps them to `/maria-soares/portfolio-media/` and downloads the originals during packaging.

Normal `bun run build` and Lovable preview/publishing are unchanged. Repository sync is not disconnected or reconfigured. Publishing new server changes in Lovable is separate from pushing to GitHub; push-only updates do not deploy the server.

### Local Pages build

```sh
export LOVABLE_SITE_URL=https://your-actual-published-site.lovable.app
export VITE_LOVABLE_SITE_URL="$LOVABLE_SITE_URL"
node scripts/prepare-pages.mjs
bun run build:pages
```

Use your actual published address, not the example. Only `dist` is uploaded. The intermediate `.pages-build/server` folder is never deployed to Pages. Private server keys stay in Lovable; no service-role key, database password, or email key is needed in GitHub Actions. The integration-managed `.env` contains only browser-public connection values, not server credentials; do not add private values to it. Do not commit secrets or put them in `VITE_*` variables. Keep intermediate build output and local/private environment files out of Git.

Messages are available in Lovable under **More → Database → contact_submissions**. Visitors cannot read, change, or delete them. CORS restricts browser origins to `https://dudasoarer.github.io`; the form intentionally accepts anonymous contacts, so CORS is not bot authentication.
