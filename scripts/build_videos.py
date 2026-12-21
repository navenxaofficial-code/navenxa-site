#!/usr/bin/env python3
"""Fetch latest YouTube videos for @navenxa and @NavenxaStories into videos.json.

Uses YouTube's public Atom RSS feeds and Python's standard library only.
"""
import datetime as dt
import json
import os
import re
import urllib.error
import urllib.request
import xml.etree.ElementTree as ET

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]

CHANNELS = [
    ("navenxa", "@navenxa", "UCTNHMGxOIB8P5uA3OqU7CjQ", "https://www.youtube.com/@navenxa"),
    ("stories", "@NavenxaStories", "UC852TTw6Pofy-htCqo8Xf5Q", "https://www.youtube.com/@NavenxaStories"),
]

NS = {
    "atom": "http://www.w3.org/2005/Atom",
    "yt": "http://www.youtube.com/xml/schemas/2015",
    "media": "http://search.yahoo.com/mrss/",
}


def fetch_feed(channel_id):
    url = f"https://www.youtube.com/feeds/videos.xml?channel_id={channel_id}"
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0 (compatible; NavenxaSiteBot/1.0)"})
    with urllib.request.urlopen(req, timeout=20) as r:
        return r.read()


def parse_entries(xml_bytes):
    root = ET.fromstring(xml_bytes)
    items = []
    for entry in root.findall("atom:entry", NS):
        title_el = entry.find("atom:title", NS)
        link_el = entry.find("atom:link", NS)
        pub_el = entry.find("atom:published", NS)
        vid_el = entry.find("yt:videoId", NS)
        thumb_el = entry.find("media:group/media:thumbnail", NS)
        star_el = entry.find("media:group/media:community/media:starRating", NS)
        stat_el = entry.find("media:group/media:community/media:statistics", NS)

        title = (title_el.text or "").strip() if title_el is not None else ""
        link = link_el.attrib.get("href", "") if link_el is not None else ""
        pub = (pub_el.text or "").strip() if pub_el is not None else ""
        vid = (vid_el.text or "").strip() if vid_el is not None else ""
        thumb = thumb_el.attrib.get("url", "") if thumb_el is not None else ""
        likes = int(star_el.attrib.get("count", 0) or 0) if star_el is not None else 0
        views = int(stat_el.attrib.get("views", 0) or 0) if stat_el is not None else 0
        if not thumb and vid:
            thumb = f"https://i.ytimg.com/vi/{vid}/hqdefault.jpg"
        is_short = "/shorts/" in link or bool(re.search(r"#shorts\b", title, re.I))
        items.append({
            "id": vid,
            "title": title,
            "link": link,
            "pubDate": pub,
            "thumbnail": thumb,
            "short": is_short,
            "likes": likes,
            "views": views,
        })
    return items


def main():
    today = dt.datetime.now(dt.timezone(dt.timedelta(hours=5, minutes=30))).date()
    out_path = os.path.join(ROOT, "videos.json")
    existing = {}
    if os.path.exists(out_path):
        try:
            existing = json.load(open(out_path, encoding="utf-8")).get("channels", {})
        except Exception:
            existing = {}

    channels = {}
    for key, label, cid, url in CHANNELS:
        try:
            items = parse_entries(fetch_feed(cid))
            longs = [x for x in items if not x["short"]][:3]
            shorts = [x for x in items if x["short"]][:3]
            channels[key] = {"name": label, "url": url, "items": longs + shorts}
            print(f"{label}: {len(longs)} longs, {len(shorts)} shorts")
        except (urllib.error.URLError, TimeoutError, ET.ParseError) as e:
            print(f"WARN {label}: {e}")
            channels[key] = existing.get(key, {"name": label, "url": url, "items": []})

    payload = {
        "updated": f"{today.day} {MONTHS[today.month - 1]} {today.year}",
        "channels": channels,
    }
    with open(out_path, "w", encoding="utf-8") as f:
        json.dump(payload, f, ensure_ascii=False, indent=1)


if __name__ == "__main__":
    main()
