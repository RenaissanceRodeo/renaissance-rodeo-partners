// What must hold before public/ goes to Cloudflare (README, "Tests"): every file fits the Workers
// static-asset limits, the pages load nothing from another site and run no inline script (the CSP
// in public/_headers forbids both), every link and asset they name exists where Cloudflare serves
// it, nothing points back at claw.francismars.com or says "Confidential", each personalised
// ?for= version opens a package that exists, and wrangler.jsonc can only ever claim the two
// partners hostnames, never the live event site's.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { unstable_readConfig } from 'wrangler';

const ROOT = path.resolve(import.meta.dirname, '..');
const PUBLIC = path.join(ROOT, 'public');
const SITE = 'https://partners.renaissance.rodeo';
const MAX_BYTES = 25 * 1024 * 1024; // per file
const MAX_FILES = 20000; // per Worker version
// Other sites a page may LINK to. Nothing is ever LOADED from another site.
const LINK_HOSTS = new Set(['renaissance.rodeo', 'x.com', 'instagram.com', 'creativecommons.org']);

const walk = (dir) =>
  fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const full = path.join(dir, e.name);
    return e.isDirectory() ? walk(full) : [path.relative(PUBLIC, full).split(path.sep).join('/')];
  });
const FILES = walk(PUBLIC);
const PAGES = FILES.filter((f) => f.endsWith('.html'));
const read = (f) => fs.readFileSync(path.join(PUBLIC, f), 'utf8');
const exists = (f) => FILES.includes(f);

// The URL Cloudflare's auto-trailing-slash serves a page at: a/index.html -> /a/, a/b.html -> /a/b.
const servedAt = (f) => '/' + f.replace(/(^|\/)index\.html$/, '$1').replace(/\.html$/, '');
// The file a same-site URL path reaches, or null.
function fileFor(urlPath) {
  const p = decodeURIComponent(urlPath).replace(/^\//, '');
  if (p === '' || p.endsWith('/')) return exists(p + 'index.html') ? p + 'index.html' : null;
  if (exists(p)) return p;
  return exists(p + '.html') ? p + '.html' : null;
}
const attrs = (html, name) => [...html.matchAll(new RegExp(`\\s${name}="([^"]*)"`, 'g'))].map((m) => m[1]);

test('every file fits the Workers static-asset limits', () => {
  assert.ok(FILES.length > 0 && FILES.length <= MAX_FILES, `${FILES.length} files`);
  for (const f of FILES) {
    const size = fs.statSync(path.join(PUBLIC, f)).size;
    assert.ok(size <= MAX_BYTES, `${f} is ${size} bytes, over 25 MiB`);
  }
});

test('the pages run no inline script and load nothing from another site', () => {
  assert.ok(PAGES.length >= 3, PAGES.join(' '));
  for (const f of PAGES) {
    const html = read(f);
    for (const tag of html.match(/<script\b[^>]*>/g) ?? []) {
      assert.match(tag, /^<script src="[^":]+"( defer)?>$/, `${f}: ${tag}`);
    }
    assert.doesNotMatch(html, /\son[a-z]+\s*=/i, `${f}: inline event handler`);
    assert.doesNotMatch(html, /javascript:/i, `${f}: javascript: URL`);
    assert.doesNotMatch(html, /fonts\.googleapis|fonts\.gstatic/, `${f}: Google Fonts`);
    for (const src of attrs(html, 'src')) assert.doesNotMatch(src, /^(https?:)?\/\//, `${f}: loads ${src}`);
    for (const tag of html.match(/<link\b[^>]*>/g) ?? []) {
      if (/rel="(stylesheet|preconnect|preload|icon|apple-touch-icon|manifest)"/.test(tag)) {
        assert.doesNotMatch(tag, /href="(https?:)?\/\//, `${f}: ${tag}`);
      }
    }
    assert.doesNotMatch(html, /url\(\s*['"]?(https?:)?\/\//, `${f}: CSS url() to another site`);
  }
});

test('every link and asset on a page exists where Cloudflare serves it', () => {
  for (const f of PAGES) {
    const html = read(f);
    const base = SITE + servedAt(f);
    for (const ref of [...attrs(html, 'src'), ...attrs(html, 'href'), ...attrs(html, 'poster')]) {
      if (ref.startsWith('#') || ref.startsWith('mailto:')) continue;
      const url = new URL(ref, base);
      if (url.origin !== SITE) {
        assert.ok(LINK_HOSTS.has(url.hostname), `${f}: link to ${url.hostname} is not on the list`);
        continue;
      }
      assert.ok(fileFor(url.pathname), `${f}: ${ref} -> ${url.pathname} does not exist`);
      if (url.hash) {
        const target = read(fileFor(url.pathname));
        assert.match(target, new RegExp(`id="${url.hash.slice(1)}"`), `${f}: ${ref} has no such anchor`);
      }
    }
    for (const m of html.matchAll(/<meta property="og:image" content="([^"]+)">/g)) {
      const url = new URL(m[1]);
      assert.equal(url.origin, SITE, `${f}: og:image must be on this site`);
      assert.ok(fileFor(url.pathname), `${f}: og:image ${url.pathname} does not exist`);
    }
  }
});

test('nothing points back at claw.francismars.com or says Confidential', () => {
  for (const f of FILES) {
    if (/\.(html|js|css|svg|txt|xml|json)$/.test(f) || f.startsWith('_')) {
      const text = read(f);
      assert.doesNotMatch(text, /francismars|claw\./i, `${f}: claw reference`);
      assert.doesNotMatch(text, /confiden/i, `${f}: Confidential marker`);
    } else if (f.endsWith('.pdf')) {
      const bytes = fs.readFileSync(path.join(PUBLIC, f));
      assert.equal(bytes.subarray(0, 5).toString('latin1'), '%PDF-', `${f}: not a PDF`);
      assert.ok(!bytes.includes('francismars'), `${f}: claw link inside the PDF`);
    }
  }
});

test('each page has its print QR code and its PDF', () => {
  for (const f of PAGES) {
    const html = read(f);
    const dir = path.posix.dirname(f);
    const qr = html.match(/class="print-qr[^"]*"><img src="([^"]+\.svg)"/);
    const pdf = html.match(/href="([^"]+\.pdf)" download/);
    assert.ok(qr && exists(path.posix.join(dir, qr[1])), `${f}: print QR missing`);
    assert.ok(pdf && exists(path.posix.join(dir, pdf[1])), `${f}: PDF missing`);
  }
});

test('the SVG images are pictures only', () => {
  for (const f of FILES.filter((x) => x.endsWith('.svg'))) {
    const svg = read(f);
    assert.doesNotMatch(svg, /<script|<foreignObject|\son[a-z]+\s*=|href=|<image|@import/i, f);
  }
});

test('every ?for= version of the sponsors page opens a package that exists, in both languages', () => {
  const keysOf = (js) => [...js.matchAll(/^\s+(\w+):\s*\{ name: '[^']*', pick: '([a-z]+)'/gm)].map((m) => [m[1], m[2]]);
  const en = keysOf(read('sponsors/sponsors.js'));
  const es = keysOf(read('sponsors/sponsors-es.js'));
  assert.ok(en.length >= 8, `only ${en.length} personal versions found`);
  assert.deepEqual(es, en, 'the Spanish page must offer the same keys and picks as the English one');
  for (const [page, list] of [['sponsors/index.html', en], ['sponsors/es.html', es]]) {
    const html = read(page);
    for (const [key, pick] of list) assert.match(html, new RegExp(`id="pkg-${pick}"`), `${page}: ?for=${key} picks ${pick}`);
  }
});

test('fonts.css names only files that exist', () => {
  const css = read('fonts/fonts.css');
  const urls = [...css.matchAll(/url\(([^)]+)\)/g)].map((m) => m[1]);
  assert.ok(urls.length >= 8, `${urls.length} font files`);
  for (const u of urls) assert.ok(u.startsWith('/fonts/') && exists(u.slice(1)), u);
  for (const family of ['Alfa Slab One', 'Barlow', 'Barlow Condensed']) assert.match(css, new RegExp(`'${family}'`));
});

test('_headers sends a CSP that allows nothing from another site and no inline script', () => {
  const headers = read('_headers');
  const csp = headers.match(/^\s+Content-Security-Policy: (.+)$/m)[1];
  const directives = Object.fromEntries(csp.split(';').map((d) => d.trim().split(/\s+/)).map(([k, ...v]) => [k, v]));
  assert.deepEqual(directives['default-src'], ["'none'"]);
  assert.deepEqual(directives['script-src'], ["'self'"]);
  assert.deepEqual(directives['frame-ancestors'], ["'none'"]);
  assert.doesNotMatch(csp, /https?:|\*/, 'no other origin anywhere in the CSP');
  assert.match(headers, /^\s+X-Frame-Options: DENY$/m);
  // The staging rule is scoped to the staging hostname only.
  assert.match(headers, /^https:\/\/partners-staging\.renaissance\.rodeo\/\*\n\s+X-Robots-Tag: noindex, nofollow$/m);
});

test('wrangler.jsonc serves the files, runs code for .mp4 alone, on the partners hostnames only', () => {
  const configPath = path.join(ROOT, 'wrangler.jsonc');
  const hosts = (c) => [...(c.routes ?? []), ...(c.route ? [c.route] : [])];
  const prod = unstable_readConfig({ config: configPath });
  const staging = unstable_readConfig({ config: configPath, env: 'staging' });
  for (const [c, name, host] of [
    [prod, 'renaissance-rodeo-partners', 'partners.renaissance.rodeo'],
    [staging, 'renaissance-rodeo-partners-staging', 'partners-staging.renaissance.rodeo'],
  ]) {
    assert.equal(c.name, name);
    assert.equal(path.resolve(c.main), path.join(ROOT, 'src', 'index.js'), `${name}: the video-range Worker`);
    assert.equal(path.resolve(c.assets.directory), PUBLIC);
    assert.equal(c.assets.binding, 'ASSETS');
    // The Worker runs before the static layer for videos only; every page, picture and PDF is
    // answered by the static layer without running any code.
    assert.deepEqual(c.assets.run_worker_first, ['/*.mp4'], `${name}: run_worker_first`);
    assert.equal(c.assets.html_handling, 'auto-trailing-slash');
    assert.deepEqual(hosts(c), [{ pattern: host, custom_domain: true }], `${name}: hostnames`);
    assert.equal(c.workers_dev, false);
    assert.equal(c.preview_urls, false);
  }
});
