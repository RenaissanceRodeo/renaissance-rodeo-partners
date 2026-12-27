# Instructions for coding agents

This repository is **https://partners.renaissance.rodeo**: Renaissance Rodeo's partner and sponsor
pages for edition 2 (Sunday 31 January 2027). It is served by a Cloudflare Worker and is built so that
editing it is just editing files. README.md has the full story; this is what you need to change things
safely.

**This repository is the source.** The pages used to be written on Francis's server (claw) and imported here;
since 2026-12-04 they are edited here, and the old claw repositories are archived. Change a page in `public/`,
never in a copy somewhere else.

## Pushing to `main` puts it live

- Every push to `main` is deployed by **Cloudflare Workers Builds**: Cloudflare runs `npm test`, and if
  it passes, `npx wrangler deploy`. The site changes about a minute later. There is no other step, no
  server to restart, nothing to upload by hand.
- **A failing test stops the deploy.** Run `npm ci && npm test` before every push (Node 22).
- **Try it on staging first.** Pushing to the `staging` branch deploys the same way to
  https://partners-staging.renaissance.rodeo (same pages, hidden from search engines). When it looks
  right, merge `staging` into `main` and push: that goes live. Merge `main` into `staging` before
  starting new work so the two do not drift. No other branch is deployed.
- After pushing, check the commit's "Workers Builds" check on GitHub (`renaissance-rodeo-partners` for
  `main`, `renaissance-rodeo-partners-staging` for `staging`), then load the page. To undo a bad
  change: `git revert` it and push.
- You need no Cloudflare account or token. Never add one to this repository.

## Where things are

| Path | What it is | URL |
|---|---|---|
| `public/planb/index.html` + `planb.js` | Partnership proposal for Plan ₿ | `/planb/` |
| `public/sponsors/index.html` + `sponsors.js` | Sponsorship menu, English | `/sponsors/` |
| `public/sponsors/es.html` + `sponsors-es.js` | Sponsorship menu, Spanish | `/sponsors/es` |
| `public/sponsors/ru.html` + `sponsors-ru.js` | Sponsorship menu, Russian (for Fulgur). **Generated**: after any change to the English page run `python3 scripts/make-ru.py`, then `scripts/pages.py print sponsors` | `/sponsors/ru` |
| `public/*/img/` | each page's pictures and videos | |
| `public/fonts/` | Alfa Slab One 400; Barlow 400, 400 italic, 500, 600; Barlow Condensed 500, 600, 700 | `/fonts/fonts.css` |
| `public/_headers` | security headers and the Content-Security-Policy | |
| `public/_redirects` | `/` redirects to https://renaissance.rodeo/ | |
| `src/index.js` | answers video byte ranges (Safari needs them); nothing else | |
| `scripts/pages.py` | redraws print QR codes and reprints the PDFs | |
| `scripts/make-ru.py` | makes the Russian sponsor menu from the English one; stops if an English string it translates has changed | |
| `test/` | `site.test.mjs` (the rules below), `range.test.mjs` (src/index.js) | |

Cloudflare serves `folder/index.html` at `/folder/` and `folder/other.html` at `/folder/other`. A new
page is a new folder in `public/` with an `index.html`.

## The rules (the tests enforce them)

The site sends a strict Content-Security-Policy (`public/_headers`). The browser blocks anything that
breaks it, so a page that looks fine in a local file can break live. Therefore:

1. **No inline JavaScript.** No `<script>…</script>` with code in it, no `onclick=` or other `on…=`
   attributes, no `javascript:` links. Put the code in a `.js` file beside the page and load it with
   `<script src="name.js"></script>`. Inline `<style>` blocks and `style="…"` attributes are fine.
2. **Nothing loaded from another site.** No Google Fonts, CDNs, analytics, embedded YouTube, maps,
   iframes or remote images. Put the file in `public/` and use a relative path. Fonts: use the families
   above; for another one, add its woff2 files to `public/fonts/` and an `@font-face` to `fonts.css`.
3. **Links to other sites are fine**, but only to the hosts listed in `LINK_HOSTS` at the top of
   `test/site.test.mjs` (renaissance.rodeo, x.com, instagram.com, creativecommons.org). To link somewhere
   new, add the host there in the same commit.
4. **Every `src`, `href` and `poster` must point at a file that exists**, and `og:image` must be an
   absolute `https://partners.renaissance.rodeo/…` URL to a file in the repository.
5. **Files up to 25 MiB each** (Cloudflare's limit). Compress pictures (JPEG or WebP, about 2000 px wide
   at most). Videos: H.264 + AAC MP4 with the index at the front, so they start at once and stream:
   `ffmpeg -i in.mov -c:v libx264 -crf 23 -preset slow -c:a aac -b:a 128k -movflags +faststart out.mp4`.
6. **English and Spanish together.** A change to `sponsors/index.html` or `sponsors.js` needs the same
   change in `es.html` or `sponsors-es.js`.
7. **Personal versions** (`/sponsors/?for=tether`): each key in `sponsors.js` has a `pick` that must be
   the id of a package on the page (`pick: 'drinks'` → `id="pkg-drinks"`). Add or remove a key in both
   languages. Every note ships in the one `.js` file, so **anyone with any `?for=` link can read all of
   them**: write nothing there you would not show every prospect.
8. **No "Confidential" marker** on any page or PDF (Cameron's decision, 2026-12-01), and no links to
   `claw.francismars.com`; that was the old copy.
9. **Reprint the PDF after changing a page that has one** (`planb/`, `sponsors/`), so the download
   matches the page: `python3 -I scripts/pages.py print` (needs Python's `qrcode` module and a Chromium
   or Chrome; set `CHROME=/path/to/chrome` if it is not found). Commit the new PDFs with the page.

## Local tools and `npm audit`

The public pages are files on Cloudflare. Visitors do not get Wrangler, Miniflare or `ws`.

Wrangler is pinned at `4.177.0` (from 27 December 2026, with Cameron's OK). That pulls in `ws`
`8.23.1`, which fixes [GHSA-37g9-w4hg-h9qr](https://github.com/advisories/GHSA-37g9-w4hg-h9qr).
After `npm ci`, `npm audit` should report 0 vulnerabilities and the tests should pass.

- Do not change `package.json` or `package-lock.json` without asking Cameron.
- Do not run `npm audit fix --force`.
- Do not leave `npm run dev` running. It listens on every network address, port 8789.
- If `npm audit` reports a warning again, stop and tell Francis. Do not force a fix.

## Do not change without asking Cameron

- `wrangler.jsonc`, above all `name`, `routes` and `account_id`. A deploy takes over any hostname it
  names without asking, including the live event site's. The tests refuse any hostname but
  `partners.renaissance.rodeo` and `partners-staging.renaissance.rodeo`.
- The Content-Security-Policy in `public/_headers` (loosening it is a security decision).
- `src/index.js`, `.github/`, `package.json`'s dependencies, and the tests' rules (fixing a test to match
  a deliberate content change is fine; weakening a rule is not).
- `python3 -I scripts/pages.py import` and `fetch`: they are retired. `import` overwrites `public/planb/` and
  `public/sponsors/` with the old copy from claw, which is no longer updated, and so would erase every edit made here.
  (`print` is the one you need, after changing a page that has a PDF.)

The live event site, https://renaissance.rodeo, is a different repository
(`RenaissanceRodeo/renaissance-rodeo`) with its own `AGENTS.md`.
