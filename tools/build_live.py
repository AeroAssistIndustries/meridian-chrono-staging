"""Build the live (meridianchrono.com) copy of index.html from the staging one.
usage: build_live.py <staging index.html> <out index.html>
Live differs from staging in: no noindex, canonical + og:url, absolute asset paths, clean URLs for page links."""
import re, sys
VIEWS = ["shop", "sell", "source", "authentication", "about", "journal", "faq", "contact", "tools", "terms", "privacy", "club", "cardstudio", "delivery", "rewards"]
BASE_S = "https://aeroassistindustries.github.io/meridian-chrono-staging/"
BASE_L = "https://meridianchrono.com/"


def slug(b):
    return re.sub(r"[^a-z0-9]+", "-", b.lower().replace("&amp;", "and").replace("&", "and")).strip("-")


def build(s):
    s = s.replace('<html lang="en" data-theme="dark">', '<html lang="en" data-theme="dark">')
    s = s.replace('<meta name="robots" content="noindex">\n', '<link rel="canonical" href="https://meridianchrono.com/">\n<meta property="og:url" content="https://meridianchrono.com/">\n', 1)
    s = s.replace(BASE_S, BASE_L)
    m = re.search(r'<meta property="og:image" content="([^"]+)">', s)
    s = s.replace('<meta name="twitter:card" content="summary_large_image">\n', '<meta name="twitter:card" content="summary_large_image">\n<meta name="twitter:image" content="%s">\n' % m.group(1), 1)
    s = s.replace('href="manifest.webmanifest"', 'href="/manifest.webmanifest"')
    s = s.replace('href="brand/', 'href="/brand/').replace('"brand/logos/"', '"/brand/logos/"').replace(' to brand/logos,', ' to /brand/logos,')
    s = s.replace('href="#home"', 'href="/"')
    s = re.sub(r'href="#shop" data-brand="([^"]+)"', lambda m: 'href="/%s/" data-brand="%s"' % (slug(m.group(1)), m.group(1)), s)
    for v in VIEWS:
        s = s.replace('href="#%s"' % v, 'href="/%s/"' % v)
    s = re.sub(r'href="#shop\?b=([^"]+)"', lambda m: 'href="/%s/"' % slug(m.group(1)), s)
    # static photo paths must be absolute: clean URLs like /about/ serve this same file
    s = s.replace('src="photos/', 'src="/photos/').replace('href="photos/', 'href="/photos/').replace('url(photos/', 'url(/photos/').replace('srcset="photos/', 'srcset="/photos/').replace(', photos/', ', /photos/')
    return s


if __name__ == "__main__":
    out = build(open(sys.argv[1]).read())
    open(sys.argv[2], "w").write(out)
    print("written", len(out))
