# -*- coding: utf-8 -*-
"""Build search.json for the navenxa.com help chat (assets/nx-bot.js).

Reads the site's own pages, so the chat always answers from what is on the site.
Run from the site folder after changing a page:  python3 scripts/build_search.py
OTT movies are not stored here; the chat reads /ott.json live.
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
    {"t": "హోమ్ పేజీ", "u": "/", "d": "హెల్త్, డబ్బు, టెక్, సైన్స్, రోజువారీ విషయాలు సింపుల్ తెలుగులో.", "k": "home navenxa హోమ్ వెబ్‌సైట్"},
    {"t": "తాజా వీడియోలు", "u": "/#videos", "d": "మా కొత్త Shorts, పూర్తి వీడియోలు.", "k": "videos youtube shorts వీడియో వీడియోలు యూట్యూబ్ షార్ట్స్"},
    {"t": "కాలిక్యులేటర్లు", "u": "/calculators/", "d": "లోన్ EMI, FD, RD, SIP, PPF, BMI, రోజుకు కేలరీలు.", "k": "calculator కాలిక్యులేటర్ లెక్క"},
    {"t": "ఆహారం న్యూట్రిషన్", "u": "/food/", "d": "వెజ్, నాన్ వెజ్ ఆహారాల్లో ప్రోటీన్, ఐరన్, కాల్షియం, GI, GL. పైన BMI, రోజుకు కేలరీల కాలిక్యులేటర్.", "k": "food nutrition ఆహారం న్యూట్రిషన్ ప్రోటీన్ gi gl షుగర్ diet డైట్"},
    {"t": "కస్టమ్ ఫుడ్ చార్ట్ & మీల్ ప్లానర్", "u": "/food/custom/", "d": "ఆహారాలు ఎంచుకుని కేలరీలు, పై చార్ట్ చూడండి లేదా 500 కేలరీలలాంటి టార్గెట్ ఇచ్చి వెజ్/నాన్ వెజ్ మీల్ ఐటమ్స్ పొందండి.", "k": "custom food chart meal plan calories 500 kcal pie chart కస్టమ్ ఫుడ్ చార్ట్ మీల్"},
    {"t": "Bangalore Travel Explorer", "u": "/travel/", "d": "Bengaluru city attractions and verified road-trip destinations within 200 km across Karnataka, Tamil Nadu & Andhra Pradesh.", "k": "bangalore bengaluru travel explorer road trip nandi hills mysuru lepakshi hogenakkal budget itinerary map"},
    {"t": "BMI, రోజుకు కేలరీలు (ఆహారం పేజీ)", "u": "/food/#health", "d": "మీ BMI, రోజుకు ఎన్ని కేలరీలు, ఎంత ప్రోటీన్ కావాలి. పక్కనే ఆహారాల లిస్ట్.", "k": "bmi calorie calories కేలరీలు బరువు weight diet డైట్ ప్రోటీన్"},
    {"t": "2027 క్యాలెండర్, సెలవులు", "u": "/calendar/", "d": "AP, తెలంగాణ, కేంద్ర ప్రభుత్వ హాలిడేస్, లాంగ్ వీకెండ్స్.", "k": "calendar holiday holidays క్యాలెండర్ సెలవు సెలవులు హాలిడే పండగ 2027"},
    {"t": "OTT లో కొత్త తెలుగు సినిమాలు", "u": "/ott/", "d": "ఈ వారం OTT లోకి వచ్చిన తెలుగు సినిమాలు, ఏ యాప్‌లో.", "k": "ott movie movies cinema సినిమా సినిమాలు ఓటీటీ netflix prime hotstar aha zee5"},
    {"t": "ఇల్లు కొనాలా? అద్దెకి ఉండాలా?", "u": "/#calc", "d": "అద్దె vs EMI కాలిక్యులేటర్, తులసి డాలీ వీడియో లెక్కలు.", "k": "rent buy house home అద్దె ఇల్లు ఫ్లాట్ కొనాలా sip"},
    {"t": "నిజమా? కాదా? చిన్న క్విజ్", "u": "/#facts", "d": "మనం రోజూ వినే మాటల వెనక అసలు సంగతి.", "k": "quiz myth fact క్విజ్ నిజమా"},
    {"t": "ఆన్‌లైన్ మోసాల నుంచి జాగ్రత్త", "u": "/#guard", "d": "ఫేక్ మెసేజ్‌లు, మోసపు లింక్‌లు గుర్తుపట్టే టిప్స్. సైబర్ క్రైమ్ 1930.", "k": "fraud scam fake otp cyber మోసం ఫేక్ సైబర్ లింక్"},
    {"t": "ఏ విషయం మీద వీడియో కావాలి?", "u": "/#send", "d": "మీ ప్రశ్న, టాపిక్ మాకు పంపండి.", "k": "contact request topic suggest పంపండి అడగండి కాంటాక్ట్"},
    {"t": "YouTube ఛానెల్", "u": "https://www.youtube.com/@navenxa?sub_confirmation=1", "d": "Subscribe చేసి రోజూ ఒక కొత్త విషయం నేర్చుకోండి.", "k": "youtube subscribe channel యూట్యూబ్ సబ్‌స్క్రైబ్"},
    {"t": "Instagram", "u": "https://www.instagram.com/navenxaofficial/", "d": "@navenxaofficial లో రీల్స్, మమ్మల్ని అడగండి.", "k": "instagram reels ఇన్‌స్టాగ్రామ్ insta"},
]

# Topics section
m = re.search(r'<section[^>]*id="topics".*?</section>', home, re.S)
for h3, p in re.findall(r"<h3[^>]*>(.*?)</h3>\s*<p[^>]*>(.*?)</p>", m.group(0), re.S):
    pages.append({"t": text(h3), "u": "/#topics", "d": text(p), "k": "topic టాపిక్"})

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
                  "u": "/" + link if link.startswith("#") else link})

# Safety tips
tips = []
gm = re.search(r'<section[^>]*id="guard".*?</section>', home, re.S).group(0)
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
