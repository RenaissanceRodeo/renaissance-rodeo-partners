# Renaissance Rodeo partner pages

Pages for partners and sponsors of Renaissance Rodeo's second edition (Sunday 31 January 2027,
Lago de Ilopango, the day after Plan ₿ Forum), served at **<https://partners.renaissance.rodeo>**.
Francis Mars wrote them; they first ran on his server (`claw.francismars.com/rodeo-*`). This
repository is their home now, adapted to Cloudflare: **every push to `main` goes live** (see
*Deploying*). Coding agents: read `AGENTS.md` first.

| Page | URL | Was on claw |
|---|---|---|
| Partnership proposal for Plan ₿ | `/planb/` | `/rodeo-planb/` |
| Sponsorship menu (EN) | `/sponsors/` | `/rodeo-sponsors/` |
| Sponsorship menu (ES) | `/sponsors/es` | `/rodeo-sponsors/es.html` |
| Personal versions | `/sponsors/?for=tether` (also `/sponsors/es?for=…`) | same `?for=` keys |

The `?for=` keys are in `public/sponsors/sponsors.js` and `sponsors-es.js` (`tether`, `bitfinex`,
`fulgur`, `clubcocal`, `bitdriver`, `bitcoinlife`, `pepsi`, `mitsubishi`, `cassa`, `lasalud`,
`lactolac`, `campestre`, `aliansa`, `fertica`, `agrosania`). The root of the host redirects to
<https://renaissance.rodeo/>. Not here yet: claw's `rodeo-stats` and `rodeo-media`, which sit behind
a password there (2026-12-01: skipped for now; media will be public when it comes).

The live event site, <https://renaissance.rodeo>, is a different Worker in a different repository
(`RenaissanceRodeo/renaissance-rodeo`); nothing here can change it.

## How it is served

One Cloudflare Worker, **`renaissance-rodeo-partners`**, account RenaissanceRodeo. `public/` is the
whole site, served by Cloudflare's static-asset layer:

- `public/planb/`, `public/sponsors/`: the pages, each folder as it was on claw, plus the script
  that was inline (`planb.js`, `sponsors.js`, `sponsors-es.js`).
- `public/fonts/`: the three Google Fonts families the pages use, self-hosted (see *Fonts*).
- `public/_headers`: security headers and the CSP for every file; `public/_redirects`: the root.

`html_handling` is `auto-trailing-slash`: `planb/index.html` is served at `/planb/` and
`sponsors/es.html` at `/sponsors/es`, and the other spellings (`/planb`, `/sponsors/es.html`)
redirect there, keeping any `?for=`. A path with no file answers 404.

The only code is `src/index.js`, and it runs for `.mp4` requests alone (`run_worker_first:
["/*.mp4"]`); every page, picture and PDF is answered without running it. See *Video ranges*.

## Video ranges

Cloudflare's static-asset layer ignores `Range` headers: asked for `bytes=0-99` of `reel.mp4`, it
sends 200 and all 11,715,658 bytes (measured on staging, 2026-12-01). claw's nginx answered ranges,
and Safari on iPhone and iPad needs them to play a `<video>`: without them the hero loops and the
35-second reel show only their posters there. So `.mp4` requests reach `src/index.js` first. It
fetches the file from the static layer (`env.ASSETS`) and answers one plain range (`bytes=a-b`,
`a-`, `-n`) with 206, `Content-Range` and the exact bytes, streamed without buffering when the
static layer gives a `Content-Length` (it does on Cloudflare; local `wrangler dev` does not, and then
the file is read into memory and cut there). A range past the end gets 416; several ranges, a
malformed one or a stale `If-Range` get the whole file, which RFC 9110 allows. No range, or a
`HEAD`, goes to the static layer as it came. The videos are "faststart" (index before the media
data), so a browser can start playing from the first range.

## What changed from claw, and why

Cloudflare serves the files as they are, but this host sends a strict Content-Security-Policy
(`public/_headers`), so three things the claw pages did had to move. `scripts/pages.py import`
made every change on 2026-12-01, and the rules below hold for every edit since:

1. **Fonts**: the `fonts.googleapis.com` links became `/fonts/fonts.css`. The CSP loads fonts from
   this host only, and visitors' browsers no longer call Google.
2. **Scripts**: the inline `<script>` at the end of each page moved to a file beside it, unchanged.
   The CSP allows no inline script (`script-src 'self'`).
3. **URLs**: `claw.francismars.com/rodeo-…` became `partners.renaissance.rodeo/…` (`og:image`,
   `hreflang`), the language links point at `es` and `./`, and the **QR codes** on the printed
   pages were redrawn for the new URLs.

Also by Cameron's decision (2026-12-01): **the "Confidential" marker is gone** from the footers
(EN `· Confidential`, ES `· Confidencial`), and so the **PDFs were printed again** from the new
pages (same 4 pages at 1280×1810 px, same fonts, new QR, no marker). "Draft prices" stays: it is
part of the offer, not a marker. The pages keep their own `noindex, nofollow` robots tag.

## Changing a page

Edit the files in `public/` and push to `main`; *Deploying* takes it from there. The rules that keep a
page working on this host are in `AGENTS.md` (no inline script, nothing loaded from another site,
English and Spanish together). If the page has a PDF (`planb/`, `sponsors/`), print it again so the
download matches the page:

```sh
python3 -I scripts/pages.py print            # every page with a PDF; or: print sponsors
npm test
```

`print` redraws each page's print QR code for the URL it is served at and prints the PDF from the page
as it is in `public/`, over a local HTTP server so `/fonts/` loads. It needs Python's `qrcode` module
and a Chromium or Chrome (`$CHROME`, else Playwright's headless shell, else one on `PATH`). Chromium
stamps each PDF with the time it printed it, so a reprint changes the PDF bytes even when nothing on the
page changed: if `git diff --stat` shows only PDFs, `git checkout` them back.

### The one-time import from claw

`scripts/pages.py fetch` and `import` brought the pages over from claw on 2026-12-01. `import`
**overwrites `public/planb/` and `public/sponsors/` whole** with claw's copies, so run it only if Cameron
asks to take claw's version again:

```sh
python3 -I scripts/pages.py fetch "$(mktemp -d)/claw"   # downloads into that folder
python3 -I scripts/pages.py import <that folder>
```

`fetch` downloads each page and the files it names, from that page's own folder only, and refuses odd
paths (`..`, hidden files) and files over 25 MiB. `import` makes the changes listed above; every rewrite
has to match exactly as often as expected, or it stops with the reason and writes nothing to `public/`.
It refuses symlinks in the folder it reads, so it never publishes a local file.

## Fonts

| Font | Weights | Licence |
|---|---|---|
| Alfa Slab One | 400 | OFL 1.1, `public/fonts/LICENSE-alfa-slab-one.txt` |
| Barlow | 400, 400 italic, 500, 600 | OFL 1.1, `public/fonts/LICENSE-barlow.txt` |
| Barlow Condensed | 500, 600, 700 | OFL 1.1, `public/fonts/LICENSE-barlow-condensed.txt` |

The same families, weights and styles as the pages' Google Fonts request, from fontsource 5.3.0,
latin subset, woff2 only. The latin subset covers every character on the pages except ₿ and ✓,
which none of these fonts has on Google either, so the browser draws those two from a system font
just as before. The import script refuses a page whose font request differs from this set.

The Russian sponsor menu (`/sponsors/ru`) loads `/fonts/fonts-ru.css` instead, because Alfa Slab One and Barlow
have no Cyrillic. It uses the families the original Russian page used, fontsource 5.3.1, latin + cyrillic subsets:

| Font | Weights | Licence |
|---|---|---|
| Roboto Slab | 700, 800 | OFL 1.1, `public/fonts/LICENSE-roboto-slab.txt` |
| Fira Sans | 400, 400 italic, 500, 600 | OFL 1.1, `public/fonts/LICENSE-fira-sans.txt` |
| Fira Sans Condensed | 500, 600, 700 | OFL 1.1, `public/fonts/LICENSE-fira-sans-condensed.txt` |

## Headers

`public/_headers` sends HSTS, `nosniff`, `X-Frame-Options: DENY`, a referrer policy and this CSP:
`default-src 'none'`, with `img-src`, `media-src`, `font-src`, `script-src` and `manifest-src`
`'self'`, and `style-src 'self' 'unsafe-inline'` (the pages keep their CSS in `<style>` blocks and
`style=""` attributes). Nothing from another site is allowed. Fonts are cached for a week; the
pages, pictures and videos are revalidated on each visit, so a change shows at once.
`partners-staging.renaissance.rodeo` adds `X-Robots-Tag: noindex, nofollow`.

Cloudflare adds two scripts of its own to every HTML page on the zone: an inline bot-detection
snippet (`/cdn-cgi/challenge-platform/…`) and the Web Analytics beacon
(`static.cloudflareinsights.com`). The CSP blocks both, here as on renaissance.rodeo, so the
browser console shows two CSP warnings per page; the pages do not need either.

## Deploying

**Pushing to `main` deploys** to <https://partners.renaissance.rodeo>, through Cloudflare **Workers
Builds**, as on the event site: Cloudflare runs the build command (`npm test`), then the deploy command
(`npx wrangler deploy`), with an API token it creates for the purpose. No Cloudflare credential lives in
this repository or in GitHub. A failing test stops the deploy. The commit gets a "Workers Builds:
renaissance-rodeo-partners" check on GitHub; if a push has not shown up after about three minutes,
look at that check, and at <https://www.cloudflarestatus.com> if it never appeared.

The connection is made once in the dashboard (Cameron): *Workers & Pages → `renaissance-rodeo-partners`
→ Settings → Builds → Connect*, granting the Cloudflare GitHub App this repository.

| Field | Value |
|---|---|
| Git repository | `RenaissanceRodeo/renaissance-rodeo-partners` |
| Branch | `main` |
| Build command | `npm test` |
| Deploy command | `npx wrangler deploy` |
| Root directory | empty |
| Preview builds (Builds for non-production branches) | off |

**Pushing to the `staging` branch deploys <https://partners-staging.renaissance.rodeo>** (Cameron,
2026-12-01), the second Worker `renaissance-rodeo-partners-staging` (`env.staging`), connected to the same
repository in its own settings (*Workers & Pages → `renaissance-rodeo-partners-staging` → Settings →
Builds*): branch `staging` (Branch control), build command `npm test`, deploy command
`npx wrangler deploy --env staging`, preview builds off. It sends `X-Robots-Tag: noindex`.

The way a change goes live: put it on `staging`, look at the staging host, then merge `staging` into
`main` and push. Before starting new work, merge `main` into `staging` so the two do not drift.

**A push to `main` decides what the deploy does**: `wrangler.jsonc`, `package.json` and the tests are
all in this repository, and the build runs them with Cloudflare's deploy token for the RenaissanceRodeo
account. A changed `wrangler.jsonc` could, for example, claim renaissance.rodeo's own hostnames for this
Worker. `test/site.test.mjs` refuses any hostname but the two partners ones, which catches mistakes, but a
push can change the test too: give write access only to people trusted with the live event site as well.

By hand (Cameron's wrangler login), for example while Workers Builds is down:

```sh
npm ci && npm test
npx wrangler deploy --env staging   # https://partners-staging.renaissance.rodeo, from any branch
npx wrangler deploy                 # production, only from a clean, up-to-date main
```

The first deploy of each environment attached its custom domain, which created the DNS record and the
certificate. **A non-interactive deploy takes a hostname over from any Worker that holds it without
asking.** Roll back by reverting the commit and pushing, or with `npx wrangler rollback`.

## Tests

`npm test` (Node's own test runner, no browser) checks that:

- every file is under the Workers limits (25 MiB each, 20,000 in all);
- no page runs inline script or an `on…=` handler, and none loads anything from another site;
- every `src`, `href` and `poster` reaches a file where Cloudflare serves it, and links to other
  sites go only to renaissance.rodeo, x.com, instagram.com and creativecommons.org;
- nothing mentions claw.francismars.com or "Confidential", PDFs included;
- each page has its print QR code and PDF, and the SVGs are plain pictures;
- every `?for=` key picks a package that exists, with the same keys in English and Spanish;
- `fonts.css` names only files that exist;
- `_headers` keeps the CSP closed, and `wrangler.jsonc` runs code for `.mp4` alone, on the two
  partners hostnames only;
- `src/index.js` answers ranges with the right bytes, on both of its paths (`test/range.test.mjs`).

GitHub Actions runs the same on every pull request and on pushes to `main` and `staging`
(`.github/workflows/test.yml`).
