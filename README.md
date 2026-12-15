# standards-loop-demo

A tiny Cloudflare Worker site with deliberate, harmless problems for
[standards-loop](https://github.com/threepointone/standards-loop) to catch and fix.

## What is planted

| Standard in `STANDARDS.md` | Planted problem | Where |
|---|---|---|
| Pages load fast (LCP under 600 ms) | `/slow` waits 900 ms on a pretend upstream before sending a byte | `src/index.js`, `SLOW_DELAY_MS` in `src/pages.js` |
| Pages stay accessible (no serious or critical axe violations) | `/bad` has an image with no alt text, an input with no label, and low-contrast text | `public/bad.html`, `.fine-print` in `public/style.css` |
| Dependencies stay patched (OSV, high and up) | `lodash` pinned to `4.17.15`, which has known high-severity advisories | `package.json`, `package-lock.json` |

`/` and `/pricing` are clean, so each check has passing pages next to the failing one.

The old `lodash` is safe to run here: the only function used is `capitalize`, on a
short string, and the advisories for that version are in `template`, `zipObjectDeep`
and friends, and in a few regex-heavy string functions. Do not copy the pin anywhere real.

## Layout

- `public/`: static pages, served by Workers static assets
- `src/index.js`: Worker code for `/slow` and `/api/hello`
- `STANDARDS.md`: the standards the app holds this repo to
- `.github/workflows/deploy.yml`: tests, production deploy on push to `main`, preview upload on PRs

## Run it

```sh
npm install
npm test
npm run dev        # http://localhost:8787
```

## Set up (once)

1. **Deploy secret.** Create a Cloudflare API token with the "Edit Cloudflare Workers"
   template (dash.cloudflare.com → My Profile → API Tokens → Create Token), then in this
   repo: Settings → Secrets and variables → Actions → New repository secret, name
   `CLOUDFLARE_API_TOKEN`. If your login has more than one account, also add a repository
   *variable* `CLOUDFLARE_ACCOUNT_ID`.
2. **Site URL.** `STANDARDS.md` has a placeholder: replace `YOUR-SUBDOMAIN` in the `site:`
   line with your workers.dev subdomain (the first deploy prints the full URL, or see
   dash.cloudflare.com → Workers & Pages → the subdomain on the right). Hostnames in
   `public/sitemap.xml` do not matter: the app re-roots sitemap paths on `site:`.
3. **Install the standards-loop GitHub App** on this repo. It opens a PR adding
   `.standards/compiled.json` (its reading of `STANDARDS.md`). Merge it and the checks start.

Pushing to `main` deploys. Pull requests from branches in this repo get a preview
version (`wrangler versions upload`) and the accessibility standard runs against it.
