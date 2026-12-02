#!/usr/bin/env python3
"""The partner pages' print copies, and the one-time import from claw.francismars.com.

    python3 -I scripts/pages.py print [planb sponsors ...]   # after editing a page: QR codes + PDFs
    python3 -I scripts/pages.py fetch <new empty dir>         # claw only: download the old copies
    python3 -I scripts/pages.py import <that dir>             # claw only: OVERWRITES public/planb, sponsors

`print` redraws each page's print QR code for the URL it is served at and prints its PDF again
from the page as it is in public/ (every page that has a `.print-qr` image and a `download` PDF
link, or only the folders named). Run it after any change to a page that has a PDF.

`fetch` downloads each claw page and every file it references, from that page's own folder only.
`import` turns that copy into what Cloudflare serves here (README, "What changed from claw"). This
repository is the source now; claw is the old copy, so import only when Cameron asks for it:

  - the Google Fonts links become /fonts/fonts.css: the CSP allows fonts from this host only
  - the inline <script> moves to a file beside the page: the CSP allows no inline script
  - claw URLs become partners.renaissance.rodeo ones; links to es.html/index.html become es and ./
  - the "Confidential" footer marker is dropped (Cameron, 2026-12-01)
  - the print QR codes are redrawn for the new URLs and the PDFs printed again from the new pages

Every rewrite must match exactly as often as expected, or the build stops and writes nothing: a
page that changed shape upstream gets looked at by a person, never half-converted.
"""
import argparse
import functools
import http.server
import os
import pathlib
import re
import shutil
import subprocess
import sys
import tempfile
import threading
import urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
PUBLIC = ROOT / 'public'
CLAW = 'https://claw.francismars.com'
SITE = 'https://partners.renaissance.rodeo'

# claw folder -> (our folder, {page file: the path it is served at here}).
# Cloudflare's auto-trailing-slash serves /x/index.html at /x/ and /x/es.html at /x/es.
PAGES = {
    'rodeo-planb': ('planb', {'index.html': '/planb/'}),
    'rodeo-sponsors': ('sponsors', {'index.html': '/sponsors/', 'es.html': '/sponsors/es'}),
}

# The exact Google Fonts request the pages make. public/fonts/fonts.css carries these families,
# weights and styles; a page asking for anything else stops the build until fonts.css has it.
GOOGLE_FONTS = ('family=Alfa+Slab+One&family=Barlow:ital,wght@0,400;0,500;0,600;1,400'
                '&family=Barlow+Condensed:wght@500;600;700&display=swap')
FONTS_BLOCK = re.compile(
    r'<link rel="preconnect" href="https://fonts\.googleapis\.com">\n'
    r'<link rel="preconnect" href="https://fonts\.gstatic\.com" crossorigin>\n'
    r'<link rel="stylesheet" href="https://fonts\.googleapis\.com/css2\?([^"]*)">')

# A relative reference we are willing to fetch and write: plain names in plain folders, no '..',
# no hidden files, nothing absolute. Anything else stops the fetch.
SAFE_REF = re.compile(r'[A-Za-z0-9][A-Za-z0-9._-]*(?:/[A-Za-z0-9][A-Za-z0-9._-]*)*')
MAX_BYTES = 25 * 1024 * 1024  # Cloudflare Workers static assets: 25 MiB per file
QR_IMG = re.compile(r'class="print-qr[^"]*"><img src="([^"]+\.svg)"')
PDF_LINK = re.compile(r'href="([^"]+\.pdf)" download')


def find_chrome():
    """$CHROME, else Playwright's headless shell (Cameron's laptop), else a Chromium/Chrome on PATH."""
    if os.environ.get('CHROME'):
        return os.environ['CHROME']
    shell = pathlib.Path.home() / ('.cache/ms-playwright/chromium_headless_shell-1243/'
                                   'chrome-headless-shell-linux64/chrome-headless-shell')
    if shell.is_file():
        return str(shell)
    for name in ('chrome-headless-shell', 'chromium', 'chromium-browser', 'google-chrome', 'google-chrome-stable'):
        if shutil.which(name):
            return shutil.which(name)
    return None


def served_path(rel):
    """Where Cloudflare's auto-trailing-slash serves a page: planb/index.html -> /planb/, sponsors/es.html -> /sponsors/es."""
    path = '/' + rel
    if path.endswith('/index.html'):
        return path[:-len('index.html')]
    return path[:-len('.html')]


def die(msg):
    sys.exit(f'pages.py: {msg}')


def page_refs(html, folder):
    """The files a page references in its own folder: relative src/href values, plus any
    absolute claw URL into the folder (og:image, hreflang)."""
    found = set()
    for value in re.findall(r'\s(?:src|href)="([^"]*)"', html):
        if re.match(r'(?:[a-z][a-z0-9+.-]*:|#|/)', value, re.I):
            continue  # another site, mailto:, a fragment or a root path: not a file of this page
        found.add(value.split('#', 1)[0].split('?', 1)[0])
    for value in re.findall(re.escape(f'{CLAW}/{folder}/') + r'([^"\s?#]*)', html):
        if value:
            found.add(value)
    for ref in found:
        if not SAFE_REF.fullmatch(ref) or '..' in ref:
            die(f'{folder}: refusing the reference {ref!r}')
    return found


def fetch(dest):
    dest = pathlib.Path(dest)
    if dest.exists() and any(dest.iterdir()):
        die(f'{dest} is not empty: fetch into a new folder')
    for folder in PAGES:
        todo, done = ['index.html'], set()
        while todo:
            ref = todo.pop()
            if ref in done:
                continue
            done.add(ref)
            url = f'{CLAW}/{folder}/{ref}'
            with urllib.request.urlopen(url, timeout=120) as r:
                if r.status != 200:
                    die(f'{url}: HTTP {r.status}')
                body = r.read(MAX_BYTES + 1)
            if len(body) > MAX_BYTES:
                die(f'{url} is over 25 MiB, too big for Workers static assets')
            out = dest / folder / ref
            out.parent.mkdir(parents=True, exist_ok=True)
            out.write_bytes(body)
            if ref.endswith('.html'):
                todo.extend(page_refs(body.decode('utf-8'), folder) - done)
        print(f'{folder}: {len(done)} files')


def sub_exact(pattern, repl, text, expected, what):
    text, n = re.subn(pattern, repl, text)
    if n != expected:
        die(f'{what}: matched {n} times, expected {expected}')
    return text


def convert(html, folder, slug, name, pages):
    """One claw page -> (the page as served here, the script moved out of it, its file name)."""
    where = f'{folder}/{name}'
    fonts = FONTS_BLOCK.findall(html)
    if fonts != [GOOGLE_FONTS]:
        die(f'{where}: the Google Fonts request changed ({fonts}); update public/fonts first')
    html = FONTS_BLOCK.sub('<link rel="stylesheet" href="/fonts/fonts.css">', html)

    if re.findall(r'<script\b[^>]*>', html) != ['<script>']:
        die(f'{where}: expected exactly one plain inline <script>')
    script = re.search(r'<script>\n(.*?)</script>', html, re.S)
    js_name = f'{slug}.js' if name == 'index.html' else f'{slug}-{name[:-5]}.js'
    html = html.replace(script.group(0), f'<script src="{js_name}"></script>')
    js = script.group(1)
    if re.search(r'\son[a-z]+\s*=', html, re.I) or 'javascript:' in html.lower():
        die(f'{where}: inline event handlers or javascript: URLs are not allowed by the CSP')

    # Claw URLs -> this site. Pages other than index.html first, then the folders.
    for other_folder, (other_slug, other_pages) in PAGES.items():
        for other_name, path in other_pages.items():
            if other_name != 'index.html':
                html = html.replace(f'{CLAW}/{other_folder}/{other_name}', SITE + path)
        html = html.replace(f'{CLAW}/{other_folder}/', f'{SITE}/{other_slug}/')
    for page_name, path in pages.items():
        here = './' if page_name == 'index.html' else path.rsplit('/', 1)[1]
        html = html.replace(f'href="{page_name}"', f'href="{here}"')
    for text in (html, js):
        if re.search(r'francismars|claw\.', text, re.I):
            die(f'{where}: a claw reference is left after the rewrite')

    html = sub_exact(r' · Confiden(?:tial|cial)(?=</p>)', '', html, 1, f'{where}: the Confidential marker')
    if re.search(r'confiden', html + js, re.I):
        die(f'{where}: "confidential" still appears somewhere else')
    return html, js, js_name


def qr_svg(url):
    import qrcode  # the generator the claw copies were drawn with (same path-of-squares SVG)
    q = qrcode.QRCode(border=1, error_correction=qrcode.constants.ERROR_CORRECT_M)
    q.add_data(url)
    q.make(fit=True)
    m = q.get_matrix()
    n = len(m)
    d = ''.join(f'M{x},{y}H{x + 1}V{y + 1}H{x}z' for y, row in enumerate(m) for x, v in enumerate(row) if v)
    return (f"<?xml version='1.0' encoding='UTF-8'?>\n<svg width=\"{n}mm\" height=\"{n}mm\" version=\"1.1\" "
            f"viewBox=\"0 0 {n} {n}\" xmlns=\"http://www.w3.org/2000/svg\"><path d=\"{d}\" fill=\"#000000\"/></svg>\n")


def print_pdfs(out_dir, jobs, chrome):
    """Print each page to its PDF with headless Chromium, served over local HTTP so that the
    root-relative /fonts/ URLs load. jobs: [(path under out_dir, pdf path)]."""
    handler = functools.partial(QuietHandler, directory=str(out_dir))
    server = http.server.ThreadingHTTPServer(('127.0.0.1', 0), handler)
    threading.Thread(target=server.serve_forever, daemon=True).start()
    try:
        for page, pdf in jobs:
            with tempfile.TemporaryDirectory() as profile:
                subprocess.run([str(chrome), '--headless', '--no-sandbox', '--disable-gpu', '--hide-scrollbars',
                                f'--user-data-dir={profile}', '--no-pdf-header-footer',
                                '--virtual-time-budget=15000', f'--print-to-pdf={pdf}',
                                f'http://127.0.0.1:{server.server_port}/{page}'],
                               check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=180)
            data = pathlib.Path(pdf).read_bytes()
            if not data.startswith(b'%PDF-') or len(data) > MAX_BYTES:
                die(f'{pdf}: not a usable PDF')
            if shutil.which('pdftotext'):
                text = subprocess.run(['pdftotext', pdf, '-'], capture_output=True, text=True, check=True).stdout
                if re.search(r'confiden|francismars', text, re.I):
                    die(f'{pdf}: the printed text still carries a claw or Confidential marker')
    finally:
        server.shutdown()


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def reprint(base, chrome, folders=None):
    """Redraw the print QR code and print the PDF again for every page under base that has both
    (or only the pages in the named top folders)."""
    if not chrome or not pathlib.Path(chrome).is_file():
        die('no Chromium found: set CHROME=/path/to/chrome (any Chromium or Chrome build)')
    jobs = []
    for f in sorted(base.rglob('*.html')):
        rel = f.relative_to(base).as_posix()
        if folders and rel.split('/', 1)[0] not in folders:
            continue
        html = f.read_text(encoding='utf-8')
        qrs, pdfs = QR_IMG.findall(html), PDF_LINK.findall(html)
        if not qrs and not pdfs:
            continue
        if len(qrs) != 1 or len(pdfs) != 1:
            die(f'{rel}: expected one print QR and one PDF link, found {qrs} {pdfs}')
        for ref in (qrs[0], pdfs[0]):
            if not SAFE_REF.fullmatch(ref) or '..' in ref:
                die(f'{rel}: refusing the reference {ref!r}')
        (f.parent / qrs[0]).parent.mkdir(parents=True, exist_ok=True)
        (f.parent / qrs[0]).write_text(qr_svg(SITE + served_path(rel)), encoding='utf-8')
        jobs.append((rel, f.parent / pdfs[0]))
    if not jobs:
        die('no page with a print QR code and a PDF link found')
    print_pdfs(base, jobs, chrome)
    for rel, pdf in jobs:
        print(f'{rel}: QR -> {SITE}{served_path(rel)}, printed {pdf.relative_to(base)}')


def import_claw(mirror, chrome):
    mirror = pathlib.Path(mirror)
    stage = pathlib.Path(tempfile.mkdtemp(prefix='partners-import-'))
    try:
        shutil.copytree(PUBLIC / 'fonts', stage / 'fonts')  # the PDFs print with the real fonts
        for folder, (slug, pages) in PAGES.items():
            src, dst = mirror / folder, stage / slug
            redrawn = set()
            for name in pages:
                if (src / name).is_symlink() or src.is_symlink():
                    die(f'{folder}/{name} is a symlink: import only from a folder `fetch` filled')
                html, js, js_name = convert((src / name).read_text(encoding='utf-8'), folder, slug, name, pages)
                qrs, pdfs = QR_IMG.findall(html), PDF_LINK.findall(html)
                if len(qrs) != 1 or len(pdfs) != 1:
                    die(f'{folder}/{name}: expected one print QR and one PDF link, found {qrs} {pdfs}')
                dst.mkdir(parents=True, exist_ok=True)
                (dst / name).write_text(html, encoding='utf-8')
                (dst / js_name).write_text(js, encoding='utf-8')
                redrawn |= {qrs[0], pdfs[0]}  # drawn and printed again below, never copied from claw
            for f in sorted(src.rglob('*')):
                rel = f.relative_to(src).as_posix()
                if f.is_symlink():  # fetch never makes one; a planted link could publish a local file
                    die(f'{folder}/{rel} is a symlink: import only from a folder `fetch` filled')
                if f.is_dir() or rel in pages or rel in redrawn:
                    continue
                if f.stat().st_size > MAX_BYTES:
                    die(f'{folder}/{rel} is over 25 MiB')
                (dst / rel).parent.mkdir(parents=True, exist_ok=True)
                shutil.copy2(f, dst / rel)
        reprint(stage, chrome)
        # Only now touch public/: each page folder is replaced whole, so files dropped upstream go too.
        for slug, _ in PAGES.values():
            shutil.rmtree(PUBLIC / slug, ignore_errors=True)
            shutil.copytree(stage / slug, PUBLIC / slug)
            print(f'public/{slug}: {sum(1 for p in (PUBLIC / slug).rglob("*") if p.is_file())} files')
    finally:
        shutil.rmtree(stage, ignore_errors=True)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest='cmd', required=True)
    pr = sub.add_parser('print', help='redraw QR codes and print the PDFs again from public/')
    pr.add_argument('folders', nargs='*', help='top folders under public/ (default: all)')
    sub.add_parser('fetch', help='claw only: download the old copies').add_argument('dir')
    sub.add_parser('import', help='claw only: overwrite public/planb + public/sponsors').add_argument('dir')
    args = ap.parse_args()
    if args.cmd == 'print':
        reprint(PUBLIC, find_chrome(), set(args.folders) or None)
    elif args.cmd == 'fetch':
        fetch(args.dir)
    else:
        import_claw(args.dir, find_chrome())


if __name__ == '__main__':
    main()
