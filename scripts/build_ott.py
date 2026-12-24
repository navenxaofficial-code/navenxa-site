#!/usr/bin/env python3
"""Daily list of Telugu movies now streaming on OTT in India, for navenxa.com.

Runs in GitHub Actions once a day. Reads the TMDB token from the TMDB_TOKEN
environment variable (a GitHub secret, never stored in a file) and writes:
  ott.json            small list for the right-side box on the home page
  ott/index.html      full page that search engines can read
  data/ott_seen.json  first day each movie was seen on OTT
  sitemap.xml         with today's date
Only the Python standard library is used.
"""
import datetime as dt
import html
import json
import os
import sys
import time
import urllib.error
import urllib.parse
import urllib.request

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
API = "https://api.themoviedb.org/3"
IMG = "https://image.tmdb.org/t/p/"
SITE = "https://navenxa.com"
REGION = "IN"
LOOKBACK_DAYS = 365
PAGES = 6
RAIL_COUNT = 8
PAGE_COUNT = 40
MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]


def get(path, **params):
    token = os.environ["TMDB_TOKEN"].strip()
    url = API + path + ("?" + urllib.parse.urlencode(params) if params else "")
    req = urllib.request.Request(url, headers={"Authorization": "Bearer " + token, "accept": "application/json"})
    for attempt in range(8):
        try:
            with urllib.request.urlopen(req, timeout=30) as r:
                return json.load(r)
        except urllib.error.HTTPError as e:
            if e.code == 429 or e.code >= 500:
                time.sleep(1 + attempt * 2)
                continue
            raise
        except (urllib.error.URLError, ConnectionError, TimeoutError):
            time.sleep(1 + attempt)
    raise RuntimeError("TMDB request failed: " + path)


def nice_date(iso):
    if not iso:
        return ""
    d = dt.date.fromisoformat(iso[:10])
    return f"{d.day} {MONTHS[d.month - 1]} {d.year}"


def digital_date_in(release_dates):
    """Earliest India digital (type 4) release date, if TMDB has one."""
    best = None
    for country in release_dates.get("results", []):
        if country.get("iso_3166_1") != REGION:
            continue
        for rd in country.get("release_dates", []):
            if rd.get("type") == 4 and rd.get("release_date"):
                day = rd["release_date"][:10]
                best = day if best is None or day < best else best
    return best


def fetch(today):
    start = (today - dt.timedelta(days=LOOKBACK_DAYS)).isoformat()
    ids = []
    for page in range(1, PAGES + 1):
        res = get("/discover/movie", with_original_language="te", region=REGION, watch_region=REGION,
                  include_adult="false", sort_by="primary_release_date.desc",
                  **{"primary_release_date.gte": start, "primary_release_date.lte": today.isoformat()},
                  page=page)
        ids += [m["id"] for m in res.get("results", [])]
        if page >= res.get("total_pages", 1):
            break
    movies = []
    for mid in dict.fromkeys(ids):
        m = get(f"/movie/{mid}", language="en-IN", append_to_response="watch/providers,release_dates")
        prov = m.get("watch/providers", {}).get("results", {}).get(REGION, {})
        names = []
        for kind in ("flatrate", "free", "ads"):
            for p in sorted(prov.get(kind, []), key=lambda p: p.get("display_priority", 99)):
                name = p["provider_name"]
                if " with Ads" in name or "Channel" in name:
                    continue  # duplicates like "Amazon Prime Video with Ads"
                if name not in names:
                    names.append(name)
        if not names:
            continue
        movies.append({
            "id": m["id"],
            "title": m.get("title") or m.get("original_title"),
            "original_title": m.get("original_title"),
            "theatrical": (m.get("release_date") or "")[:10],
            "digital": digital_date_in(m.get("release_dates", {})),
            "providers": names[:3],
            "poster": (IMG + "w154" + m["poster_path"]) if m.get("poster_path") else "",
            "overview": (m.get("overview") or "").strip(),
            "runtime": m.get("runtime") or 0,
            "genres": [g["name"] for g in m.get("genres", [])][:3],
        })
    return movies


def rank(movies, seen, today):
    first_run = not seen
    tday = today.isoformat()
    for m in movies:
        key = str(m["id"])
        if key not in seen:
            seen[key] = "initial" if first_run else tday
        on_ott = None
        if m["digital"] and m["digital"] <= tday:
            on_ott = m["digital"]
        elif seen[key] != "initial":
            on_ott = seen[key]
        m["ott_date"] = on_ott
        m["sort"] = on_ott or m["theatrical"] or ""
    movies.sort(key=lambda m: (m["sort"], m["theatrical"]), reverse=True)
    return movies


def label(m):
    if m.get("ott_date"):
        return "OTT లో: " + nice_date(m["ott_date"])
    if m.get("theatrical"):
        return "థియేటర్ రిలీజ్: " + nice_date(m["theatrical"])
    return ""


def write_page(movies, today):
    e = html.escape
    items = []
    ld = []
    for i, m in enumerate(movies, 1):
        alt = f" ({e(m['original_title'])})" if m.get("original_title") and m["original_title"] != m["title"] else ""
        poster = (f'<img src="{e(m["poster"])}" alt="{e(m["title"])} పోస్టర్" width="92" height="138" loading="lazy">'
                  if m["poster"] else '<div class="noposter" aria-hidden="true"></div>')
        extra = " · ".join(x for x in [", ".join(m["genres"]), f"{m['runtime']} ని." if m["runtime"] else ""] if x)
        over = e(m["overview"][:260] + ("..." if len(m["overview"]) > 260 else ""))
        items.append(f"""      <li class="mv">
        {poster}
        <div>
          <h2>{e(m['title'])}<span class="orig">{alt}</span></h2>
          <p class="where">{''.join(f'<span class="chip">{e(p)}</span>' for p in m['providers'])}</p>
          <p class="when">{e(label(m))}</p>
          {f'<p class="extra">{e(extra)}</p>' if extra else ''}
          {f'<p class="over">{over}</p>' if over else ''}
        </div>
      </li>""")
        ld.append({"@type": "ListItem", "position": i, "item": {
            "@type": "Movie", "name": m["title"], "inLanguage": "te",
            **({"image": m["poster"]} if m["poster"] else {}),
            **({"datePublished": m["theatrical"]} if m["theatrical"] else {})}})
    if not items:
        items.append('      <li class="empty">లిస్ట్ త్వరలో వస్తుంది. రేపు మళ్ళీ చూడండి.</li>')
    schema = {"@context": "https://schema.org", "@type": "ItemList",
              "name": "OTT లో కొత్త తెలుగు సినిమాలు", "itemListElement": ld}
    updated = nice_date(today.isoformat())
    page = f"""<!DOCTYPE html>
<html lang="te">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>OTT లో కొత్త తెలుగు సినిమాలు ({updated}) | Telugu OTT Releases | NAVENXA</title>
  <meta name="description" content="ఈ వారం OTT లోకి వచ్చిన కొత్త తెలుగు సినిమాలు: Netflix, Prime Video, aha, JioHotstar, ZEE5, ETV Win. ఏ సినిమా ఏ OTT లో ఉందో రోజూ అప్‌డేట్. Latest Telugu movies on OTT, updated daily.">
  <link rel="canonical" href="{SITE}/ott/">
  <meta property="og:title" content="OTT లో కొత్త తెలుగు సినిమాలు | NAVENXA">
  <meta property="og:description" content="ఏ తెలుగు సినిమా ఏ OTT లో ఉందో, రోజూ అప్‌డేట్ అయ్యే లిస్ట్.">
  <meta property="og:url" content="{SITE}/ott/">
  <meta property="og:image" content="{SITE}/navenxa-banner.png">
  <link rel="icon" href="data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAxMDgwIDEwODAiPjxyZWN0IHdpZHRoPSIxMDgwIiBoZWlnaHQ9IjEwODAiIGZpbGw9IiMwMDAiLz48cGF0aCBkPSJNMzMwIDc2MCBMMzMwIDMyMCBMNzUwIDc2MCBMNzUwIDMyMCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSIjZmZmIiBzdHJva2Utd2lkdGg9Ijg2IiBzdHJva2UtbGluZWNhcD0icm91bmQiIHN0cm9rZS1saW5lam9pbj0icm91bmQiLz48Y2lyY2xlIGN4PSI3NTAiIGN5PSIyNTAiIHI9IjU4IiBmaWxsPSIjRkY4QzAwIi8+PC9zdmc+">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Oswald:wght@700&family=Noto+Sans+Telugu:wght@400;500;700&family=Inter:wght@400;600&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="/assets/logo.css">
  <link rel="stylesheet" href="/assets/glass.css">
  <script src="/assets/glass.js"></script>
  <script type="application/ld+json">{json.dumps(schema, ensure_ascii=False)}</script>
  <style>
    :root {{ --bg:#14161B; --text:#fff; --muted:rgba(255,255,255,.68); --edge:rgba(255,255,255,.14); --accent:#FF8C00; --yellow:#FFD23F; }}
    * {{ box-sizing:border-box; margin:0; padding:0; }}
    body {{ background:var(--bg) radial-gradient(ellipse 80% 50% at 50% -10%, rgba(255,122,0,.22), transparent 70%) no-repeat; color:var(--text); font-family:"Inter","Noto Sans Telugu",Arial,sans-serif; line-height:1.6; }}
    a {{ color:inherit; }}
    .wrap {{ max-width:860px; margin:0 auto; padding:0 20px; }}
    header {{ padding:22px 0; border-bottom:1px solid var(--edge); }}
    header .wrap {{ display:flex; justify-content:space-between; align-items:center; gap:16px; }}
    .brand {{ display:flex; align-items:center; gap:10px; font-weight:700; letter-spacing:.2em; text-decoration:none; }}
    .brand svg {{ width:34px; height:34px; }}
    header nav a {{ text-decoration:none; color:var(--muted); margin-left:18px; font-size:15px; }}
    header nav a:hover {{ color:var(--text); }}
    h1 {{ font-size:clamp(32px,6vw,52px); line-height:1.2; margin:48px 0 10px; }}
    h1 span {{ color:var(--yellow); }}
    .sub {{ color:var(--muted); font-size:17px; max-width:640px; }}
    .updated {{ display:inline-block; margin-top:14px; font-size:14px; color:var(--accent); font-weight:600; }}
    ol {{ list-style:none; margin:34px 0 20px; }}
    .mv {{ display:grid; grid-template-columns:92px 1fr; gap:18px; padding:20px 0; border-top:1px solid var(--edge); }}
    .mv img, .noposter {{ width:92px; height:138px; border-radius:10px; object-fit:cover; background:#22252c; display:block; }}
    .mv h2 {{ font-size:21px; line-height:1.35; }}
    .orig {{ font-weight:500; color:var(--muted); font-size:17px; }}
    .where {{ margin:8px 0 4px; display:flex; flex-wrap:wrap; gap:6px; }}
    .chip {{ font-size:13px; font-weight:600; padding:2px 10px; border-radius:999px; background:rgba(255,140,0,.14); color:var(--accent); border:1px solid rgba(255,140,0,.4); }}
    .when {{ font-size:15px; }}
    .extra {{ font-size:14px; color:var(--muted); }}
    .over {{ font-size:15px; color:var(--muted); margin-top:6px; max-width:62ch; }}
    .empty {{ padding:30px 0; color:var(--muted); }}
    .cta {{ margin:30px 0; padding:26px; border:1px solid var(--edge); border-radius:18px; background:rgba(255,255,255,.04); }}
    .cta p {{ color:var(--muted); margin:6px 0 14px; }}
    .btn {{ display:inline-block; padding:12px 22px; border-radius:999px; background:var(--accent); color:#000; font-weight:700; text-decoration:none; }}
    footer {{ border-top:1px solid var(--edge); padding:26px 0 40px; font-size:13px; color:var(--muted); }}
    footer p + p {{ margin-top:6px; }}
    a:focus-visible {{ outline:2px solid var(--accent); outline-offset:3px; }}
    @media (max-width:560px) {{ header nav a.hide-s {{ display:none; }} .mv {{ grid-template-columns:72px 1fr; gap:14px; }} .mv img, .noposter {{ width:72px; height:108px; }} .mv h2 {{ font-size:18px; }} }}
  </style>
</head>
<body>
  <header>
    <div class="wrap">
      <a class="nx-logo notranslate" translate="no" href="/" aria-label="Navenxa home"><svg viewBox="0 0 1080 1080" aria-hidden="true"><path d="M330 760 L330 320 L750 760 L750 320" fill="none" stroke="#FFFFFF" stroke-width="86" stroke-linecap="round" stroke-linejoin="round"/><circle cx="750" cy="250" r="58" fill="#FF8C00"/></svg><span>NAVENXA</span></a>
      <nav><a href="/">హోమ్</a><a class="hide-s" href="/#videos">వీడియోలు</a><a href="https://www.youtube.com/@navenxa?sub_confirmation=1" target="_blank" rel="noopener">Subscribe</a></nav>
    </div>
  </header>
  <main class="wrap">
    <h1>OTT లో కొత్త <span>తెలుగు సినిమాలు</span></h1>
    <p class="sub">ఏ తెలుగు సినిమా ఏ OTT లో వచ్చిందో ఒకే చోట. Netflix, Prime Video, aha, JioHotstar, ZEE5, ETV Win, Sun NXT. కొత్తగా వచ్చినవి పైన ఉంటాయి.</p>
    <span class="updated">చివరి అప్‌డేట్: {updated}</span>
    <ol>
{chr(10).join(items)}
    </ol>
    <div class="cta">
      <strong>సినిమాలతో పాటు నిజాలు కూడా</strong>
      <p>వాట్సాప్ మెసేజ్‌లు, హెల్త్ నమ్మకాలు, డబ్బు లెక్కలు. ఏది నిజమో సింపుల్ తెలుగులో చెప్పే వీడియోలు.</p>
      <a class="btn" href="https://www.youtube.com/@navenxa?sub_confirmation=1" target="_blank" rel="noopener">YouTube లో Subscribe</a>
    </div>
  </main>
  <footer>
    <div class="wrap">
      <p>OTT లో ఉన్నాయా లేదా అనేది ఎప్పటికప్పుడు మారొచ్చు. చూసే ముందు ఆ OTT యాప్‌లో ఒకసారి చెక్ చేయండి.</p>
      <p>Movie data from <a href="https://www.themoviedb.org/" target="_blank" rel="noopener">TMDB</a>. Streaming data by <a href="https://www.justwatch.com/" target="_blank" rel="noopener">JustWatch</a>. This website uses TMDB and the TMDB APIs but is not endorsed, certified, or otherwise approved by TMDB.</p>
      <p>© {today.year} Navenxa</p>
    </div>
  </footer>
  <script src="/assets/nx-bot.js" defer></script>
</body>
</html>
"""
    os.makedirs(os.path.join(ROOT, "ott"), exist_ok=True)
    with open(os.path.join(ROOT, "ott", "index.html"), "w", encoding="utf-8") as f:
        f.write(page)


def write_sitemap(today):
    d = today.isoformat()
    xml = f"""<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>{SITE}/</loc><lastmod>{d}</lastmod></url>
  <url><loc>{SITE}/home/</loc><lastmod>{d}</lastmod></url>
  <url><loc>{SITE}/ott/</loc><lastmod>{d}</lastmod><changefreq>daily</changefreq></url>
  <url><loc>{SITE}/calculators/</loc><lastmod>{d}</lastmod></url>
  <url><loc>{SITE}/food/</loc><lastmod>{d}</lastmod></url>
  <url><loc>{SITE}/food/custom/</loc><lastmod>{d}</lastmod></url>
  <url><loc>{SITE}/travel/</loc><lastmod>{d}</lastmod></url>
  <url><loc>{SITE}/calendar/</loc><lastmod>{d}</lastmod></url>
</urlset>
"""
    with open(os.path.join(ROOT, "sitemap.xml"), "w", encoding="utf-8") as f:
        f.write(xml)


def main():
    today = dt.datetime.now(dt.timezone(dt.timedelta(hours=5, minutes=30))).date()
    sample = "--sample" in sys.argv
    seen_path = os.path.join(ROOT, "data", "ott_seen.json")
    if sample:
        with open(sys.argv[sys.argv.index("--sample") + 1], encoding="utf-8") as f:
            movies = json.load(f)
        seen = {}
    else:
        if not os.environ.get("TMDB_TOKEN"):
            sys.exit("TMDB_TOKEN is not set")
        seen = json.load(open(seen_path, encoding="utf-8")) if os.path.exists(seen_path) else {}
        movies = fetch(today)
    movies = rank(movies, seen, today)[:PAGE_COUNT]
    rail = [{"title": m["title"], "providers": m["providers"], "label": label(m),
             "poster": m["poster"].replace("/w154/", "/w92/")} for m in movies[:RAIL_COUNT]]
    with open(os.path.join(ROOT, "ott.json"), "w", encoding="utf-8") as f:
        json.dump({"updated": nice_date(today.isoformat()), "items": rail}, f, ensure_ascii=False, indent=1)
    write_page(movies, today)
    write_sitemap(today)
    if not sample:
        os.makedirs(os.path.dirname(seen_path), exist_ok=True)
        with open(seen_path, "w", encoding="utf-8") as f:
            json.dump(seen, f, indent=1, sort_keys=True)
    print(f"{len(movies)} Telugu movies on OTT, {len(rail)} in the box")


if __name__ == "__main__":
    main()
