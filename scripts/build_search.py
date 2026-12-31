# -*- coding: utf-8 -*-
"""Build search.json for the navenxa.com help chat (assets/nx-bot.js).

Reads the site's own pages, so the chat always answers from what is on the site.
Run from the site folder after changing a page:  python3 scripts/build_search.py
"""
import html
import json
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))


def read(p):
    with open(os.path.join(ROOT, p), encoding="utf-8") as f:
        return f.read()


def text(s):
    s = re.sub(r"<script.*?</script>|<style.*?</style>", "", s, flags=re.S)
    s = html.unescape(re.sub(r"<[^>]+>", " ", s))
    return re.sub(r"\s+", " ", s).strip()


def js_field(obj, name):
    m = re.search(name + r'\s*:\s*"((?:[^"\\]|\\.)*)"', obj)
    return m.group(1) if m else ""


home = read("home/index.html")

pages = [
    {"t": "Nutrition & Food Guide", "u": "/", "d": "Daily Indian foods with protein, fiber, iron, calcium, GI & GL, plus BMI and calorie calculator.", "k": "home navenxa nutrition food హోమ్ వెబ్‌సైట్"},
    {"t": "Latest Educational Videos", "u": "/home/#videos", "d": "Our latest Shorts and full videos on YouTube.", "k": "videos youtube shorts వీడియో వీడియోలు యూట్యూబ్ షార్ట్స్"},
    {"t": "Calculators", "u": "/calculators/", "d": "Loan EMI, FD, RD, SIP, PPF, BMI, and Daily Calories.", "k": "calculator కాలిక్యులేటర్ లెక్క"},
    {"t": "Food Nutrition Table", "u": "/food/", "d": "Veg & non-veg nutrition table with protein, iron, calcium, GI, GL, BMI & calorie calculator.", "k": "food nutrition ఆహారం న్యూట్రిషన్ ప్రోటీన్ gi gl షుగర్ diet డైట్"},
    {"t": "Custom Food Chart & Weekly Meal Planner", "u": "/food/custom/", "d": "Custom calorie target, macro & meal splits, 7-day state-wise Indian meal plans, and grocery list.", "k": "custom food chart meal plan calories 500 kcal pie chart కస్టమ్ ఫుడ్ చార్ట్ మీల్"},
    {"t": "Bangalore Travel Explorer", "u": "/travel/", "d": "Bengaluru city attractions and verified road-trip destinations within 200 km across Karnataka, Tamil Nadu & Andhra Pradesh.", "k": "bangalore bengaluru travel explorer road trip nandi hills mysuru lepakshi hogenakkal budget itinerary map"},
    {"t": "BMI & Daily Calories", "u": "/#health", "d": "Calculate your BMI, daily calorie needs, and protein target.", "k": "bmi calorie calories కేలరీలు బరువు weight diet డైట్ ప్రోటీన్"},
    {"t": "2027 Calendar & Holidays", "u": "/calendar/", "d": "AP, Telangana, and Central Government holidays and long weekends.", "k": "calendar holiday holidays క్యాలెండర్ సెలవు సెలవులు హాలిడే పండగ 2027"},
    {"t": "DJ Music", "u": "/dj/", "d": "Free party player with a fresh random mix of Telugu, Tamil, Hindi and English hits every visit.", "k": "dj music songs party పాటలు మ్యూజిక్ డీజే సాంగ్స్"},
    {"t": "Myth vs Fact Quiz", "u": "/home/#facts", "d": "Quick myth-vs-fact quiz on everyday health and science topics.", "k": "quiz myth fact క్విజ్ నిజమా"},
    {"t": "Online Fraud & Safety Tips", "u": "/about/#guard", "d": "How to spot fake messages and scam links. Cyber Crime 1930.", "k": "fraud scam fake otp cyber మోసం ఫేక్ సైబర్ లింక్"},
    {"t": "About NAVENXA", "u": "/about/", "d": "About NAVENXA, CEO voice, official sources, YouTube channels, and online scam safety.", "k": "about navenxa ceo voice subscribe"},
    {"t": "Suggest a Video Topic", "u": "/home/#send", "d": "Send your question or video topic directly to us.", "k": "contact request topic suggest పంపండి అడగండి కాంటాక్ట్"},
    {"t": "YouTube Channel", "u": "https://www.youtube.com/@navenxa?sub_confirmation=1", "d": "Subscribe to learn something new every week.", "k": "youtube subscribe channel యూట్యూబ్ సబ్‌స్క్రైబ్"},
    {"t": "Instagram", "u": "https://www.instagram.com/navenxaofficial/", "d": "Reels and quick tips on @navenxaofficial.", "k": "instagram reels ఇన్‌స్టాగ్రామ్ insta"},
]

# Topics section
m = re.search(r'<section[^>]*id="topics".*?</section>', home, re.S)
for h3, p in re.findall(r"<h3[^>]*>(.*?)</h3>\s*<p[^>]*>(.*?)</p>", m.group(0), re.S):
    pages.append({"t": text(h3), "u": "/home/#topics", "d": text(p), "k": "topic టాపిక్"})

# Calculators
calc_page = read("calculators/index.html")
CALC_K = {
    "emi": "emi loan home personal car లోన్ ఈఎంఐ హోమ్ పర్సనల్ కార్ వడ్డీ interest",
    "fd": "fd fixed deposit ఫిక్స్‌డ్ డిపాజిట్ ఎఫ్‌డీ",
    "rd": "rd recurring deposit రికరింగ్ ఆర్‌డీ",
    "sip": "sip mutual fund మ్యూచువల్ ఫండ్ ఎస్ఐపీ పెట్టుబడి invest",
    "ppf": "ppf public provident fund పీపీఎఫ్ tax",
    "bmi": "bmi body mass index బీఎంఐ బరువు ఎత్తు weight height obese",
    "cal": "calorie calories కేలరీ కేలరీలు diet డైట్ బరువు తగ్గాలి పెరగాలి weight loss gain maintain",
}
calcs = []
for cid in ["emi", "fd", "rd", "sip", "ppf", "bmi", "cal"]:
    sec = re.search(r'<section class="calc" id="%s">(.*?)</section>' % cid, calc_page, re.S).group(1)
    h2 = text(re.search(r"<h2[^>]*>(.*?)</h2>", sec, re.S).group(1))
    lead = re.search(r'<p class="lead">(.*?)</p>', sec, re.S)
    calcs.append({"id": cid, "t": h2, "u": "/calculators/#" + cid, "d": text(lead.group(1)) if lead else "", "k": CALC_K[cid]})

# Quiz cards
facts = []
cm = re.search(r"var CARDS = \[(.*?)\];", home, re.S)
for obj in re.findall(r"\{(.*?)\}", cm.group(1), re.S):
    link = js_field(obj, "link")
    facts.append({"q": js_field(obj, "claim"), "v": js_field(obj, "verdict"), "a": js_field(obj, "fact"),
                  "u": "/home/" + link if link.startswith("#") else link})

# Safety tips
about_page = read("about/index.html")
tips = []
gm = re.search(r'<section[^>]*id="guard".*?</section>', about_page, re.S).group(0)
for h, p in re.findall(r"<li><strong>(.*?)</strong><span>(.*?)</span></li>", gm, re.S):
    tips.append({"t": text(h), "a": text(p)})
tips.append({"t": "మోసం జరిగితే వెంటనే 1930 కి కాల్ చేయండి",
             "a": "సైబర్ క్రైమ్ హెల్ప్‌లైన్ 1930. డబ్బు పోయిన వెంటనే కాల్ చేస్తే, అకౌంట్ ఆపే అవకాశం ఉంటుంది. కంప్లైంట్ ఆన్‌లైన్‌లో: cybercrime.gov.in"})
tips.append({"t": "ప్రభుత్వం గురించిన మెసేజ్ నిజమా?", "a": "PIB Fact Check కి వాట్సాప్ చేయండి: +91 87997 11259"})
assert len(tips) == 7, len(tips)

# Foods
food_page = read("food/index.html")
fm = re.search(r"var FOODS = (\[.*?\]);", food_page, re.S)
KEEP = ["te", "en", "cat", "grp", "kcal", "protein", "fat", "carbs", "fiber", "calcium", "iron", "vitc", "b12", "gi", "gl", "sv"]
foods = [{k: f.get(k) for k in KEEP if f.get(k) is not None} for f in json.loads(fm.group(1))]

# Holidays
cal_page = read("calendar/index.html")
dm = re.search(r"var D = \{(.*?)\n      \};", cal_page, re.S).group(1)
hol = {}
for reg, body in re.findall(r"(ap|tg|cg): \[(.*?)\n        \]", dm, re.S):
    hol[reg] = json.loads("[" + body + "]")
assert set(hol) == {"ap", "tg", "cg"}, hol.keys()

out = {"pages": pages, "calcs": calcs, "facts": facts, "tips": tips, "foods": foods, "hol": hol}
with open(os.path.join(ROOT, "search.json"), "w", encoding="utf-8") as f:
    json.dump(out, f, ensure_ascii=False, separators=(",", ":"))
print("pages", len(pages), "calcs", len(calcs), "facts", len(facts), "tips", len(tips), "foods", len(foods),
      "hol", {k: len(v) for k, v in hol.items()}, "bytes", os.path.getsize(os.path.join(ROOT, "search.json")))
