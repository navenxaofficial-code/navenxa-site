/* NAVENXA help chat. Answers only from this site's own content (search.json, ott.json).
   Runs fully in the browser: questions are not sent anywhere. */
(function () {
  if (window.__nxBot) return;
  window.__nxBot = true;

  var DATA = null, OTT = null, loading = null;
  var Y = 2027;
  var MON = ["జనవరి","ఫిబ్రవరి","మార్చి","ఏప్రిల్","మే","జూన్","జూలై","ఆగస్టు","సెప్టెంబర్","అక్టోబర్","నవంబర్","డిసెంబర్"];
  var MON_EN = ["jan","feb","mar","apr","may","jun","jul","aug","sep","oct","nov","dec"];
  var WDF = ["ఆదివారం","సోమవారం","మంగళవారం","బుధవారం","గురువారం","శుక్రవారం","శనివారం"];
  var REG = { ap: "ఆంధ్రప్రదేశ్", tg: "తెలంగాణ", cg: "కేంద్ర ప్రభుత్వం" };

  // English and spoken-Telugu words mapped to words that appear on the site
  var ALIAS = {
    "diwali": "దీపావళి", "deepavali": "దీపావళి", "sankranti": "సంక్రాంతి", "sankranthi": "సంక్రాంతి", "pongal": "సంక్రాంతి",
    "bhogi": "భోగి", "kanuma": "కనుమ", "dasara": "విజయదశమి", "dussehra": "విజయదశమి", "dasera": "విజయదశమి", "దసరా": "విజయదశమి",
    "vijayadasami": "విజయదశమి", "ugadi": "ఉగాది", "ramzan": "రంజాన్", "ramadan": "రంజాన్", "eid": "రంజాన్", "bakrid": "బక్రీద్",
    "christmas": "క్రిస్మస్", "xmas": "క్రిస్మస్", "holi": "హోలీ", "shivaratri": "శివరాత్రి", "sivaratri": "శివరాత్రి", "శివరాత్రి": "శివరాత్రి",
    "vinayaka": "వినాయక", "ganesh": "వినాయక", "chavithi": "వినాయక", "krishnashtami": "కృష్ణాష్టమి", "janmashtami": "కృష్ణాష్టమి", "జన్మాష్టమి": "కృష్ణాష్టమి",
    "independence": "స్వాతంత్ర్య", "republic": "గణతంత్ర", "gandhi": "గాంధీ", "good friday": "గుడ్ ఫ్రైడే", "bonalu": "బోనాలు",
    "bathukamma": "బతుకమ్మ", "rama navami": "నవమి", "ram navami": "నవమి", "sri rama navami": "నవమి", "muharram": "మొహర్రం", "moharram": "మొహర్రం",
    "ambedkar": "అంబేద్కర్", "new year": "కొత్త సంవత్సరం", "rakhi": "రాఖీ", "raksha bandhan": "రాఖీ", "durgashtami": "దుర్గాష్టమి",
    "guru nanak": "గురునానక్", "buddha": "బుద్ధ", "mahavir": "మహావీర్", "varalakshmi": "వరలక్ష్మి", "karthika": "కార్తీక",
    "రామనవమి": "నవమి", "శ్రీరామనవమి": "నవమి", "సంక్రాంతి": "సంక్రాంతి", "దీపావళి": "దీపావళి"
  };
  var FOOD_ALIAS = {
    "rice": "బియ్యం", "అన్నం": "బియ్యం", "రైస్": "బియ్యం", "brown rice": "దంపుడు", "atta": "గోధుమ", "wheat": "గోధుమ", "chapati": "గోధుమ", "roti": "గోధుమ", "చపాతీ": "గోధుమ",
    "ragi": "రాగులు", "jowar": "జొన్నలు", "millet": "మిల్లెట్", "oats": "ఓట్స్", "dal": "పప్పు", "toor": "కంది", "moong": "పెసలు",
    "chana": "శనగలు", "chickpea": "శనగలు", "urad": "మినుములు", "rajma": "రాజ్మా", "soya": "సోయా", "soy": "సోయా", "peanut": "వేరుశనగ", "groundnut": "వేరుశనగ",
    "potato": "ఆలుగడ్డ", "onion": "ఉల్లిపాయ", "tomato": "టమాటా", "brinjal": "వంకాయ", "okra": "బెండకాయ", "bhindi": "బెండకాయ", "cabbage": "క్యాబేజీ",
    "carrot": "క్యారెట్", "beetroot": "బీట్‌రూట్", "spinach": "పాలకూర", "palak": "పాలకూర", "drumstick": "మునగ", "banana": "అరటి", "mango": "మామిడి",
    "guava": "జామ", "papaya": "బొప్పాయి", "apple": "ఆపిల్", "orange": "కమలా", "pomegranate": "దానిమ్మ", "grapes": "ద్రాక్ష", "watermelon": "పుచ్చకాయ",
    "coconut": "కొబ్బరి", "almond": "బాదం", "badam": "బాదం", "cashew": "జీడిపప్పు", "sesame": "నువ్వులు", "flax": "అవిసె", "milk": "పాలు", "curd": "పెరుగు",
    "yogurt": "పెరుగు", "ghee": "నెయ్యి", "tofu": "టోఫు", "chicken": "చికెన్", "mutton": "మటన్", "goat": "మటన్", "fish": "చేప",
    "liver": "లివర్", "tuna": "ట్యూనా", "rohu": "బొచ్చె", "tilapia": "తిలాపియా", "mackerel": "మాకెరెల్", "bitter gourd": "కాకరకాయ", "sweet potato": "చిలగడదుంప"
  };
  var NUT = [
    { k: "protein", w: ["protein","ప్రోటీన్","ప్రొటీన్","ప్రోటిన్"], t: "ప్రోటీన్", u: "g" },
    { k: "iron", w: ["iron","ఐరన్","ఇనుము","రక్తం","hemoglobin","హిమోగ్లోబిన్"], t: "ఐరన్", u: "mg" },
    { k: "calcium", w: ["calcium","కాల్షియం","ఎముక","bone"], t: "కాల్షియం", u: "mg" },
    { k: "fiber", w: ["fiber","fibre","ఫైబర్","పీచు"], t: "ఫైబర్", u: "g" },
    { k: "vitc", w: ["vitamin c","విటమిన్ సి","vit c"], t: "విటమిన్ సి", u: "mg" },
    { k: "b12", w: ["b12","బి12","బీ12"], t: "బి12", u: "mcg" }
  ];

  function norm(s) { return (s || "").toLowerCase().replace(/(\d),(?=\d)/g, "$1").replace(/(\d)\.(?=\d)/g, "$1\u0001").replace(/[?？!.,;:()"'“”‘’‌‍]/g, " ").replace(/\s+/g, " ").replace(/\u0001/g, ".").trim(); }
  function esc(t) { var d = document.createElement("div"); d.textContent = t == null ? "" : String(t); return d.innerHTML; }
  function has(q, list) { for (var i = 0; i < list.length; i++) if (q.indexOf(list[i]) !== -1) return true; return false; }
  function inr(v) { return "₹" + Math.round(v).toLocaleString("en-IN"); }
  function n1(v) { return (Math.round(v * 10) / 10).toString(); }

  function expand(q) {
    var out = q;
    Object.keys(ALIAS).forEach(function (k) { if (/^[a-z ]+$/.test(k) ? new RegExp("(^|\\s)" + k + "($|\\s)").test(q) : q.indexOf(k) !== -1) out += " " + ALIAS[k]; });
    Object.keys(FOOD_ALIAS).forEach(function (k) { if (new RegExp("(^|\\s)" + k).test(q)) out += " " + FOOD_ALIAS[k]; });
    return out;
  }

  // Telugu words take endings (రాగుల్లో, సంక్రాంతికి), so match on a shared start.
  function wordMatch(a, b) {
    if (a.length < 2 || b.length < 2) return false;
    if (a === b) return true;
    var s = a.length < b.length ? a : b, l = a.length < b.length ? b : a;
    if (s.length >= 3 && l.indexOf(s) === 0) return true;
    var i = 0; while (i < s.length && s[i] === l[i]) i++;
    return i >= 4 && i >= s.length - 2;
  }
  var STOP = ["ఏమిటి","ఏంటి","ఎంత","ఎన్ని","ఎప్పుడు","ఎక్కడ","ఎలా","లో","కి","కు","ని","ను","ఉంది","ఉన్న","ఉంటుంది","చెప్పు","చెప్పండి","గురించి","what","when","how","is","the","a","in","of","for","me","show","tell","ఏది","ఏ","మీ","మా","ఈ","ఆ","కావాలి","అంటే","the","and","2027"];
  function tokens(q) { return norm(q).split(" ").filter(function (w) { return w && STOP.indexOf(w) === -1; }); }
  function score(qt, text) {
    var tt = tokens(text), s = 0;
    qt.forEach(function (w) { for (var i = 0; i < tt.length; i++) if (wordMatch(w, tt[i])) { s += (w.length > 3 || w === tt[i]) ? 2 : 1; break; } });
    return s;
  }

  // ---------- answers ----------
  function date(mmdd) { return new Date(Y, +mmdd.slice(0, 2) - 1, +mmdd.slice(2)); }
  function fmtD(mmdd) { var d = date(mmdd); return MON[d.getMonth()] + " " + d.getDate() + ", " + WDF[d.getDay()]; }
  function todayD() { var t = new Date(); t.setHours(0, 0, 0, 0); return t; }

  function holidayAnswer(q, qx) {
    var H = DATA.hol;
    var askNext = has(q, ["next holiday","తర్వాతి సెలవు","తరువాతి సెలవు","నెక్స్ట్ హాలిడే","next","తర్వాత సెలవు","దగ్గర్లో సెలవు"]);
    var holWord = has(q, ["holiday","సెలవు","హాలిడే","పండగ","పండుగ","festival","calendar","క్యాలెండర్","లీవ్","long weekend","లాంగ్ వీకెండ్"]);
    var reg = has(q, ["telangana","తెలంగాణ","hyderabad","హైదరాబాద్","tg"]) ? "tg" : has(q, ["central","కేంద్ర","సెంట్రల్"]) ? "cg" : has(q, ["andhra","ఆంధ్ర","ap ","ఏపీ"]) ? "ap" : null;

    // A named festival (generic words like "next", "day", "holiday" do not count)
    var HSTOP = ["తర్వాతి","తరువాతి","తర్వాత","రోజు","సెలవు","సెలవులు","హాలిడే","హాలిడేస్","holiday","holidays","పండగ","పండుగ","కొత్త","next","day","new","festival","జయంతి"];
    var qt = askNext ? [] : tokens(qx).filter(function (w) { return HSTOP.indexOf(w) === -1; }), best = {};
    ["ap","tg","cg"].forEach(function (r) {
      H[r].forEach(function (h) {
        var sc = score(qt, h[1]);
        if (sc >= 2 && (!best[h[1]] || best[h[1]].s < sc)) best[h[1]] = { s: sc };
      });
    });
    var names = Object.keys(best);
    if (names.length) {
      var top = Math.max.apply(null, names.map(function (n) { return best[n].s; }));
      names = names.filter(function (n) { return best[n].s >= Math.max(2, top - 2); });
      var rows = {};
      ["ap","tg","cg"].forEach(function (r) {
        if (reg && r !== reg) return;
        H[r].forEach(function (h) {
          if (names.indexOf(h[1]) === -1) return;
          var key = h[0] + "|" + h[1];
          rows[key] = rows[key] || { d: h[0], n: h[1], regs: [] };
          rows[key].regs.push(REG[r] + (h[2] === "o" ? " (ఆప్షనల్)" : ""));
        });
      });
      var list = Object.keys(rows).map(function (k) { return rows[k]; }).sort(function (a, b) { return a.d < b.d ? -1 : 1; });
      if (list.length) {
        return { html: "<p>2027 లో:</p><ul>" + list.map(function (r) {
          return "<li><b>" + esc(r.n) + "</b>: " + esc(fmtD(r.d)) + "<br><small>" + esc(r.regs.join(", ")) + "</small></li>";
        }).join("") + "</ul>", links: [["2027 క్యాలెండర్ చూడండి", "/calendar/" + (reg ? "#" + reg : "")]] };
      }
    }

    // Holidays in a month
    var mi = -1;
    MON.forEach(function (m, i) { if (q.indexOf(m) !== -1) mi = i; });
    if (mi === -1) MON_EN.forEach(function (m, i) { if (new RegExp("(^|\\s)" + m).test(q)) mi = i; });
    if ((holWord || askNext) && mi !== -1) {
      var r = reg || "ap";
      var g = H[r].filter(function (h) { return h[2] === "g" && date(h[0]).getMonth() === mi; });
      return { html: "<p>" + MON[mi] + " 2027 లో " + REG[r] + " పబ్లిక్ హాలిడేస్:</p>" + (g.length ? "<ul>" + g.map(function (h) {
        return "<li>" + esc(fmtD(h[0])) + ": <b>" + esc(h[1]) + "</b></li>"; }).join("") + "</ul>" : "<p>ఈ నెలలో పబ్లిక్ హాలిడే లేదు.</p>") +
        (reg ? "" : "<p><small>తెలంగాణ, కేంద్ర ప్రభుత్వం కోసం ఆ పేరు కూడా రాయండి.</small></p>"),
        links: [["2027 క్యాలెండర్ చూడండి", "/calendar/#" + r]] };
    }

    if (askNext || holWord) {
      var t = todayD(), regs = reg ? [reg] : ["ap","tg","cg"], items = [];
      regs.forEach(function (r) {
        var nx = H[r].filter(function (h) { return h[2] === "g" && date(h[0]) >= t; })[0];
        if (nx) {
          var days = Math.round((date(nx[0]) - t) / 864e5);
          items.push("<li>" + REG[r] + ": <b>" + esc(nx[1]) + "</b>, " + esc(fmtD(nx[0])) + (days ? " (ఇంకా " + days + " రోజులు)" : " (ఈ రోజే)") + "</li>");
        }
      });
      return { html: (items.length ? "<p>తర్వాతి పబ్లిక్ హాలిడే:</p><ul>" + items.join("") + "</ul>" : "<p>2027 సెలవులు అయిపోయాయి.</p>") +
        "<p><small>ఏ పండగ ఎప్పుడో కావాలంటే పేరు రాయండి. ఉదా: దీపావళి ఎప్పుడు?</small></p>",
        links: [["2027 క్యాలెండర్, లాంగ్ వీకెండ్స్", "/calendar/" + (reg ? "#" + reg : "")]] };
    }
    return null;
  }

  function findFoods(qx) {
    var qt = tokens(qx), out = [];
    DATA.foods.forEach(function (f) {
      var sc = Math.max(score(qt, f.te), score(qt, f.en.split(",")[0]));
      if (sc >= 2) out.push({ f: f, s: sc });
    });
    out.sort(function (a, b) { return b.s - a.s; });
    if (!out.length) return [];
    var top = out[0].s;
    return out.filter(function (o) { return o.s === top; }).slice(0, 3).map(function (o) { return o.f; });
  }
  function glWord(f) {
    var ac = Math.max(0, f.carbs - (f.fiber || 0)) * ((f.sv && f.sv[1]) || 100) / 100;
    if (ac < 1) return "కార్బ్స్ దాదాపు లేవు, షుగర్ పెంచదు";
    if (f.gl == null) return ac <= 10 ? "GL తక్కువ (" + Math.ceil(ac) + " లోపే)" : "GL తెలియదు (GI టెస్ట్ చేయలేదు)";
    return "GL " + n1(f.gl) + (f.gl <= 10 ? " (తక్కువ)" : f.gl < 20 ? " (మధ్యస్థం)" : " (ఎక్కువ)");
  }
  function foodCard(f) {
    return "<li><b>" + esc(f.te) + "</b> <small>(" + esc(f.en.split(",")[0]) + ", 100 g)</small><br>" +
      Math.round(f.kcal) + " కేలరీలు, ప్రోటీన్ " + n1(f.protein) + " g, కార్బ్స్ " + n1(f.carbs) + " g, ఫ్యాట్ " + n1(f.fat) + " g, ఫైబర్ " + n1(f.fiber || 0) + " g<br>" +
      "ఐరన్ " + n1(f.iron || 0) + " mg, కాల్షియం " + Math.round(f.calcium || 0) + " mg" + (f.b12 ? ", బి12 " + n1(f.b12) + " mcg" : "") +
      "<br><small>" + (f.gi ? "GI " + f.gi + ", " : "") + esc(glWord(f)) + "</small></li>";
  }
  function foodAnswer(q, qx) {
    var nut = null;
    NUT.forEach(function (n) { if (!nut && has(q, n.w)) nut = n; });
    var sugar = has(q, ["sugar","షుగర్","diabetes","డయాబెటిస్","gl","gi ","glycemic"]);
    var lowcal = has(q, ["low calorie","తక్కువ కేలరీ","weight loss","బరువు తగ్గ"]);
    var veg = has(q, ["veg","వెజ్","శాకాహార"]) && !has(q, ["non veg","nonveg","నాన్ వెజ్","నాన్‌వెజ్","మాంసాహార"]);
    var nonveg = has(q, ["non veg","nonveg","నాన్ వెజ్","నాన్‌వెజ్","మాంసాహార","meat","మాంసం"]);
    var foods = findFoods(qx);

    if (foods.length) {
      return { html: "<ul>" + foods.map(foodCard).join("") + "</ul><p><small>పచ్చిగా ఉన్నప్పుడు 100 గ్రాములకి. సోర్స్: USDA, IFCT.</small></p>",
        links: [["ఆహారం పేజీలో పోల్చండి", "/food/"]] };
    }
    if (nut || sugar || lowcal) {
      var list = DATA.foods.filter(function (f) { return veg ? f.cat === "veg" : nonveg ? f.cat === "nonveg" : true; });
      var title;
      if (nut) { list = list.slice().sort(function (a, b) { return (b[nut.k] || 0) - (a[nut.k] || 0); }); title = nut.t + " ఎక్కువ ఉన్నవి"; }
      else if (sugar) { list = list.filter(function (f) { return f.gi && f.cat === "veg"; }).sort(function (a, b) { return a.gl - b.gl; }); title = "షుగర్ నెమ్మదిగా పెంచేవి (GL తక్కువ, GI టెస్ట్ చేసినవి)"; }
      else { list = list.slice().sort(function (a, b) { return a.kcal - b.kcal; }); title = "కేలరీలు తక్కువ ఉన్నవి"; }
      list = list.slice(0, 6);
      return { html: "<p>" + esc(title) + (veg ? " (వెజ్)" : nonveg ? " (నాన్ వెజ్)" : "") + ", 100 g కి:</p><ol>" + list.map(function (f) {
        var v = nut ? n1(f[nut.k] || 0) + " " + nut.u : sugar ? glWord(f) : Math.round(f.kcal) + " కేలరీలు";
        return "<li><b>" + esc(f.te) + "</b>: " + esc(v) + "</li>"; }).join("") + "</ol>" +
        (sugar ? "<p><small>ఒక మామూలు సర్వింగ్‌కి GL. ఆకుకూరలు, కూరగాయలు, చికెన్, చేపలు కూడా షుగర్ పెద్దగా పెంచవు. షుగర్ ఉన్నవాళ్ళు డాక్టర్ సలహాతో డైట్ మార్చుకోండి.</small></p>" : ""),
        links: [["ఆహారం న్యూట్రిషన్ పేజీ", "/food/"]] };
    }
    return null;
  }

  function nums(q) {
    var out = [], re = /(\d+(?:[.,]\d+)*)\s*(lakhs?|lacs?|lac|l\b|లక్షలు|లక్షల|లక్ష|crores?|cr\b|కోట్లు|కోటి|k\b|వేలు|వేల|%|శాతం|years?|yrs?|yr|ఏళ్ళు|ఏళ్లు|ఏళ్ళ|సంవత్సరాలు|సంవత్సరాల|months?|నెలలు|kg|కిలోలు|కిలో|cm|సెం)?/gi, m;
    while ((m = re.exec(q))) {
      var v = parseFloat(m[1].replace(/,/g, "")), u = (m[2] || "").toLowerCase();
      if (/^(lakh|lac|l$|లక్ష)/.test(u)) out.push({ t: "amt", v: v * 1e5 });
      else if (/^(crore|cr$|కోట)/.test(u)) out.push({ t: "amt", v: v * 1e7 });
      else if (/^(k$|వేల|వేలు)/.test(u)) out.push({ t: "amt", v: v * 1e3 });
      else if (u === "%" || u === "శాతం") out.push({ t: "rate", v: v });
      else if (/^(year|yr|ఏళ|సంవత)/.test(u)) out.push({ t: "yrs", v: v });
      else if (/^(month|నెల)/.test(u)) out.push({ t: "yrs", v: v / 12 });
      else if (/^(kg|కిలో)/.test(u)) out.push({ t: "kg", v: v });
      else if (/^(cm|సెం)/.test(u)) out.push({ t: "cm", v: v });
      else out.push({ t: "n", v: v });
    }
    return out;
  }
  function pick(ns, t) { for (var i = 0; i < ns.length; i++) if (ns[i].t === t) return ns[i].v; return null; }

  function calcAnswer(q) {
    var isEmi = has(q, ["emi","ఈఎంఐ","ఇఎంఐ","loan","లోన్","అప్పు"]);
    var isBmi = has(q, ["bmi","బీఎంఐ","బిఎంఐ"]);
    var ns = nums(q);
    if (isEmi) {
      var P = pick(ns, "amt");
      if (P == null) { var big = ns.filter(function (n) { return n.t === "n" && n.v >= 10000; })[0]; if (big) P = big.v; }
      if (P) {
        var kind = has(q, ["personal","పర్సనల్"]) ? "p" : has(q, ["car","కార్","bike","బైక్"]) ? "c" : "h";
        var defs = { h: [8.5, 20, "హోమ్ లోన్"], p: [12, 5, "పర్సనల్ లోన్"], c: [9, 7, "కార్ లోన్"] }[kind];
        var R = pick(ns, "rate"), N = pick(ns, "yrs"), guessed = [];
        if (R == null) { R = defs[0]; guessed.push("వడ్డీ " + R + "%"); }
        if (N == null) { N = defs[1]; guessed.push(N + " ఏళ్ళు"); }
        var r = R / 1200, m = Math.round(N * 12), emi = r ? P * r * Math.pow(1 + r, m) / (Math.pow(1 + r, m) - 1) : P / m;
        return { html: "<p>" + inr(P) + " లోన్, " + R + "% వడ్డీ, " + n1(N) + " ఏళ్ళు:</p><ul><li>నెల EMI: <b>" + inr(emi) + "</b></li>" +
          "<li>మొత్తం వడ్డీ: <b>" + inr(emi * m - P) + "</b></li><li>మొత్తం కట్టేది: " + inr(emi * m) + "</li></ul>" +
          (guessed.length ? "<p><small>మీరు చెప్పనివి " + defs[2] + " సాధారణ అంచనాతో తీసుకున్నాం: " + guessed.join(", ") + ". మార్చాలంటే ఉదా: 30 లక్షలు 9% 15 ఏళ్ళు EMI</small></p>" : ""),
          links: [["EMI కాలిక్యులేటర్‌లో మార్చి చూడండి", "/calculators/#emi"]] };
      }
    }
    var kg = pick(ns, "kg"), cm = pick(ns, "cm");
    var isCal = has(q, ["calorie","కేలరీ","కాలరీ","క్యాలరీ","maintenance","మెయింటైన్"]) && ((kg && cm) || has(q, ["తినాలి","కావాలి","రోజుకు","per day","daily","need","బరువు","weight","తగ్గ","పెర","maintain","మెయింటైన్"]));
    if (isCal) {
      if (kg && cm) {
        var sex = has(q, ["ఆడ","female","woman","women","lady","స్త్రీ","అమ్మాయి","మహిళ"]) ? "f" : "m";
        var age = pick(ns, "yrs"); if (age == null) { var an = ns.filter(function (n) { return n.t === "n" && n.v >= 15 && n.v <= 90; })[0]; age = an ? an.v : null; }
        var guess = []; if (age == null) { age = 30; guess.push("వయసు 30"); }
        if (!has(q, ["ఆడ","female","woman","women","lady","స్త్రీ","అమ్మాయి","మహిళ","మగ","male","man","men","అబ్బాయి"])) guess.push("మగ");
        var c = NXHealth.calOf(sex, age, kg, cm, 1.375), r10 = function (v) { return Math.round(v / 10) * 10; };
        var low = function (v) { return v < c.floor ? r10(c.floor) + " (ఇంతకంటే తగ్గించకండి)" : r10(v); };
        return { html: "<p>" + (sex === "f" ? "ఆడ" : "మగ") + ", " + age + " ఏళ్ళు, " + kg + " కిలోలు, " + cm + " సెం.మీ., వారానికి 1 నుంచి 3 రోజులు నడక:</p><ul>" +
          "<li>బరువు ఇలాగే ఉండాలంటే: <b>" + r10(c.tdee) + "</b> కేలరీలు</li><li>తగ్గాలంటే (వారానికి ~0.5 కిలో): <b>" + low(c.tdee - 500) + "</b></li>" +
          "<li>పెరగాలంటే (వారానికి ~0.5 కిలో): <b>" + r10(c.tdee + 500) + "</b></li><li>ప్రోటీన్: " + Math.round(c.protLo) + " నుంచి " + Math.round(c.protHi) + " గ్రాములు</li></ul>" +
          (guess.length ? "<p><small>మీరు చెప్పనివి అంచనాగా తీసుకున్నాం: " + guess.join(", ") + ". ఉదా: 25 ఏళ్ళు ఆడ 60 kg 160 cm కేలరీలు</small></p>" : "") +
          "<p><small>షుగర్, BP, థైరాయిడ్ ఉంటే డాక్టర్ సలహా తీసుకోండి.</small></p>",
          links: [["మీ నంబర్లతో లెక్క (ఆహారం పేజీ)", "/food/#health"], ["ఎలా లెక్కిస్తాం", "/calculators/#cal"]] };
      }
      return { html: "<p>రోజుకు ఎన్ని కేలరీలు కావాలో వయసు, బరువు, ఎత్తు, ఎంత కదులుతారు అనేదాన్ని బట్టి ఉంటుంది. ఇక్కడే చెప్పాలంటే ఇలా రాయండి: <b>30 ఏళ్ళు మగ 70 kg 170 cm కేలరీలు</b></p>",
        links: [["కేలరీ కాలిక్యులేటర్ (ఆహారం పేజీ)", "/food/#health"], ["కాలిక్యులేటర్ల పేజీ", "/calculators/#cal"]] };
    }
    if (isBmi || (kg && cm)) {
      if (kg && cm) {
        var r = NXHealth.bmiOf(kg, cm);
        return { html: "<p>" + kg + " కిలోలు, " + cm + " సెం.మీ.:</p><ul><li>BMI: <b>" + n1(r.bmi) + "</b>, " + r.cls + "</li><li>మీ ఎత్తుకి ఆరోగ్యకరమైన బరువు: " + Math.round(r.lo) + " నుంచి " + Math.round(r.hi) + " కిలోలు</li></ul>",
          links: [["BMI కాలిక్యులేటర్", "/food/#bmi"], ["రోజుకు ఎన్ని కేలరీలు?", "/food/#health"]] };
      }
      return { html: "<p>బరువు, ఎత్తు రాయండి. ఉదా: <b>70 kg 170 cm BMI</b></p>", links: [["BMI కాలిక్యులేటర్", "/food/#bmi"]] };
    }
    return null;
  }
  function calcLink(q) {
    var qt = tokens(q), best = null, bs = 0;
    DATA.calcs.forEach(function (c) { var s = score(qt, c.k); if (s > bs) { bs = s; best = c; } });
    if (best && bs >= 2) return { html: "<p><b>" + esc(best.t) + "</b><br>" + esc(best.d) + "</p>", links: [["ఓపెన్ చేయండి", best.u]] };
    return null;
  }

  function factAnswer(qx) {
    var qt = tokens(qx), out = [];
    DATA.facts.forEach(function (f) { var s = score(qt, f.q); if (s >= 4) out.push({ f: f, s: s }); });
    out.sort(function (a, b) { return b.s - a.s; });
    if (!out.length) return null;
    var f = out[0].f;
    return { html: "<p>“" + esc(f.q) + "”<br><b>" + esc(f.v) + ".</b> " + esc(f.a) + "</p>",
      links: [[f.u.indexOf("youtube") !== -1 ? "వీడియో చూడండి" : "చూడండి", f.u]] };
  }

  function safetyAnswer(q) {
    if (!has(q, ["fraud","scam","fake","otp","cyber","hack","మోసం","మోసపో","ఫేక్","సైబర్","1930","లింక్","హ్యాక్","pib","డబ్బు పోయింది","ai video","ai వీడియో"])) return null;
    var lost = has(q, ["పోయింది","పోయాయి","lost","కట్ అయింది","మోసపోయా","complaint","కంప్లైంట్","1930"]);
    var t = DATA.tips;
    var qt = tokens(q);
    var show = lost ? t.slice(5) : t.slice().sort(function (a, b) { return score(qt, b.t + " " + b.a) - score(qt, a.t + " " + a.a); });
    return { html: (lost ? "<p><b>వెంటనే 1930 కి కాల్ చేయండి.</b> ఎంత త్వరగా చేస్తే, డబ్బు ఆగే అవకాశం అంత ఎక్కువ.</p>" : "") +
      "<ul>" + show.map(function (x) { return "<li><b>" + esc(x.t) + "</b> " + esc(x.a) + "</li>"; }).join("") + "</ul>",
      links: [["మోసాల నుంచి జాగ్రత్త", "/#guard"], ["cybercrime.gov.in", "https://cybercrime.gov.in"]] };
  }

  function loadOtt() {
    if (OTT) return Promise.resolve(OTT);
    return fetch("/ott.json", { cache: "no-cache" }).then(function (r) { return r.json(); }).then(function (d) { OTT = d; return d; }).catch(function () { return null; });
  }
  function ottAnswer(q, qx) {
    var ottWord = has(q, ["ott","సినిమా","movie","film","netflix","prime","hotstar","aha","zee5","sony","ఓటీటీ","సినిమాలు"]);
    return loadOtt().then(function (d) {
      if (!d || !d.items) return ottWord ? { html: "<p>OTT లిస్ట్ ఇప్పుడు లోడ్ అవ్వలేదు.</p>", links: [["OTT పేజీ", "/ott/"]] } : null;
      var qt = tokens(qx), hits = d.items.filter(function (it) { return score(qt, it.title) >= 2; });
      var prov = null;
      ["netflix","prime","hotstar","aha","zee5","sony","sun nxt","etv"].forEach(function (p) { if (q.indexOf(p) !== -1) prov = p; });
      if (!hits.length && prov) hits = d.items.filter(function (it) { return it.providers.join(" ").toLowerCase().indexOf(prov) !== -1; });
      if (!hits.length && !ottWord) return null;
      var list = (hits.length ? hits : d.items).slice(0, 8);
      return { html: "<p>" + (hits.length ? "దొరికినవి:" : "ఈ వారం OTT లో తెలుగు సినిమాలు:") + "</p><ul>" + list.map(function (it) {
        return "<li><b>" + esc(it.title) + "</b>: " + esc(it.providers.join(", ")) + "<br><small>" + esc(it.label || "") + "</small></li>"; }).join("") +
        "</ul><p><small>అప్‌డేట్: " + esc(d.updated) + "</small></p>", links: [["OTT పేజీ చూడండి", "/ott/"]] };
    });
  }

  function generalAnswer(qx) {
    var qt = tokens(qx), res = [];
    DATA.pages.concat(DATA.calcs).forEach(function (p) {
      var s = score(qt, p.t + " " + p.d + " " + (p.k || ""));
      if (s >= 2) res.push({ p: p, s: s });
    });
    res.sort(function (a, b) { return b.s - a.s; });
    if (!res.length) return null;
    var seen = {}, top = res.filter(function (r) { if (seen[r.p.u]) return false; seen[r.p.u] = 1; return true; }).slice(0, 3);
    return { html: "<p>సైట్‌లో ఇవి దొరికాయి:</p><ul>" + top.map(function (r) { return "<li><b>" + esc(r.p.t) + "</b><br><small>" + esc(r.p.d) + "</small></li>"; }).join("") + "</ul>",
      links: top.map(function (r) { return [r.p.t, r.p.u]; }) };
  }

  function greet(q) {
    if (/^(hi|hello|hey|హాయ్|హలో|నమస్తే|నమస్కారం)\b/.test(q)) return { html: "<p>నమస్తే! సెలవులు, ఆహారం, EMI, BMI, OTT సినిమాలు, ఆన్‌లైన్ మోసాలు, ఏదైనా అడగండి.</p>" };
    if (has(q, ["thank","థాంక్స్","ధన్యవాద"])) return { html: "<p>సంతోషం! రోజూ ఒక కొత్త విషయం కోసం YouTube లో Subscribe చేయండి.</p>", links: [["Subscribe", "https://www.youtube.com/@navenxa?sub_confirmation=1"]] };
    return null;
  }

  function answer(raw) {
    var q = " " + norm(raw) + " ", qx = expand(q);
    if (has(q, ["ott","సినిమా","movie","film","netflix","hotstar","zee5","ఓటీటీ"])) return ottAnswer(q, qx).then(function (o) { return o || generalAnswer(qx); });
    if (has(q, ["సజెషన్","suggest","feedback","ఫీడ్‌బ్యాక్","ఫీడ్ బ్యాక్","టాపిక్ పంప","contact","కాంటాక్ట్","మీకు మెసేజ్","complaint"]))
      return Promise.resolve({ html: "<p>మీ సజెషన్ లేదా వీడియో టాపిక్ ఇక్కడే రాసి పంపండి. నేరుగా మాకు ఈమెయిల్‌గా వస్తుంది.</p>", suggest: true });
    var a = greet(q.trim()) || safetyAnswer(q) || calcAnswer(q) || holidayAnswer(q, qx) || factAnswer(qx) || foodAnswer(q, qx) || calcLink(q);
    if (a) return Promise.resolve(a);
    return ottAnswer(q, qx).then(function (o) {
      return o || generalAnswer(qx) || { html: "<p>క్షమించండి, సైట్‌లో దీని గురించి దొరకలేదు. ఈ టాపిక్ మీద వీడియో కావాలంటే కింద రాసి పంపండి, మాకు నేరుగా చేరుతుంది.</p>",
        links: [["Instagram లో అడగండి", "https://www.instagram.com/navenxaofficial/"]], suggest: true };
    });
  }

  // ---------- UI ----------
  var css = "#nxb *,#nxb-btn{box-sizing:border-box;letter-spacing:normal;text-transform:none}" +
    "#nxb .nxb-head>div{flex:1 1 auto;min-width:0;text-align:left}#nxb .nxb-head button{flex:0 0 auto;width:auto;min-width:0;display:inline-block;box-shadow:none}#nxb .nxb-chips button,#nxb .nxb-links a{width:auto;box-shadow:none;text-transform:none}#nxb .nxb-head b{display:block;white-space:nowrap}" +
    "#nxb form{flex-direction:row;flex-wrap:nowrap;margin:0;max-width:none}#nxb form button{width:auto;margin:0;flex:0 0 auto}#nxb input{width:auto;margin:0}" +
    "#nxb-btn{position:fixed;right:18px;bottom:18px;left:auto;top:auto;width:auto;max-width:none;margin:0;letter-spacing:normal;z-index:9998;display:flex;align-items:center;gap:8px;padding:12px 18px;border:0;border-radius:999px;background:#FF8C00;color:#000;font:600 15px/1.2 'Noto Sans Telugu','Inter',Arial,sans-serif;cursor:pointer;box-shadow:0 8px 24px rgba(0,0,0,.45)}" +
    "#nxb-btn svg{width:20px;height:20px}#nxb-btn:focus-visible{outline:2px solid #fff;outline-offset:3px}" +
    "#nxb{position:fixed;right:18px;bottom:18px;z-index:9999;width:min(380px,calc(100vw - 24px));height:min(600px,calc(100vh - 36px));display:none;flex-direction:column;background:#1b1e25;color:#fff;border:1px solid rgba(255,255,255,.16);border-radius:20px;box-shadow:0 18px 50px rgba(0,0,0,.6);font:15px/1.55 'Noto Sans Telugu','Inter',Arial,sans-serif;overflow:hidden}" +
    "#nxb.on{display:flex}#nxb .nxb-head{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:14px 16px;border-bottom:1px solid rgba(255,255,255,.12);background:rgba(255,140,0,.1)}" +
    "#nxb .nxb-head b{font-size:16px}#nxb .nxb-head small{display:block;color:rgba(255,255,255,.6);font-size:12px;font-weight:400}" +
    "#nxb .nxb-head button{background:none;border:0;color:#fff;font-size:24px;line-height:1;cursor:pointer;padding:4px 8px;border-radius:8px}#nxb .nxb-head button:focus-visible{outline:2px solid #FF8C00}" +
    "#nxb-log{flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:10px}" +
    ".nxb-m{max-width:92%;padding:10px 13px;border-radius:14px;word-wrap:break-word}.nxb-m p{margin:0 0 6px}.nxb-m p:last-child{margin:0}" +
    ".nxb-m ul,.nxb-m ol{margin:4px 0 6px 18px;padding:0}.nxb-m li{margin:4px 0}.nxb-m small{color:rgba(255,255,255,.65)}.nxb-m b{color:#FFD23F}" +
    ".nxb-u{align-self:flex-end;background:#FF8C00;color:#000;border-bottom-right-radius:4px}.nxb-a{align-self:flex-start;background:rgba(255,255,255,.07);border-bottom-left-radius:4px}" +
    ".nxb-links{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}.nxb-links a{font-size:13px;font-weight:600;color:#FF8C00;text-decoration:none;border:1px solid rgba(255,140,0,.5);border-radius:999px;padding:4px 11px}" +
    ".nxb-links a:hover{background:rgba(255,140,0,.15)}" +
    ".nxb-chips{display:flex;flex-wrap:wrap;gap:6px}.nxb-chips button{font:inherit;font-size:13px;color:#fff;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.2);border-radius:999px;padding:5px 11px;cursor:pointer;text-align:left}" +
    ".nxb-chips button:hover{border-color:#FF8C00}" +
    "#nxb form{display:flex;gap:8px;padding:12px;border-top:1px solid rgba(255,255,255,.12)}#nxb input{flex:1;min-width:0;padding:11px 14px;border-radius:12px;border:1px solid rgba(255,255,255,.2);background:rgba(0,0,0,.35);color:#fff;font:inherit;font-size:16px}" +
    "#nxb input:focus{outline:none;border-color:#FF8C00}#nxb form button{border:0;border-radius:12px;background:#FF8C00;color:#000;font:inherit;font-weight:700;padding:0 16px;cursor:pointer}" +
    "#nxb .nxb-note{font-size:11px;color:rgba(255,255,255,.45);text-align:center;padding:0 12px 8px}" +
    "@media (max-width:520px){#nxb{right:0;bottom:0;width:100vw;height:85vh;border-radius:20px 20px 0 0}#nxb-btn{right:14px;bottom:14px}}" +
    "@media print{#nxb,#nxb-btn{display:none!important}}";
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);

  var CHIPS = ["తర్వాతి సెలవు ఎప్పుడు?", "దీపావళి ఎప్పుడు?", "ప్రోటీన్ ఎక్కువ ఉన్న వెజ్", "రాగుల్లో కాల్షియం ఎంత?", "50 లక్షలు 8.5% 20 ఏళ్ళు EMI", "30 ఏళ్ళు మగ 70 kg 170 cm కేలరీలు", "OTT లో కొత్త సినిమాలు", "OTP అడిగితే ఏం చేయాలి?", "సజెషన్ పంపండి"];

  var btn = document.createElement("button");
  btn.id = "nxb-btn"; btn.type = "button"; btn.setAttribute("aria-label", "NAVENXA సహాయం ఓపెన్ చేయండి"); btn.setAttribute("aria-expanded", "false");
  btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-11.8 7L4 20l1.1-4.6A8 8 0 1 1 21 12z"/></svg>అడగండి';
  var box = document.createElement("div");
  box.id = "nxb"; box.setAttribute("role", "dialog"); box.setAttribute("aria-label", "NAVENXA సహాయం");
  box.innerHTML = '<div class="nxb-head"><div><b>NAVENXA సహాయం</b><small>ఈ సైట్‌లో ఉన్నవే వెతికి చూపిస్తుంది</small></div><button type="button" aria-label="మూసేయండి">×</button></div>' +
    '<div id="nxb-log" aria-live="polite"></div>' +
    '<form><input type="text" autocomplete="off" placeholder="ఏదైనా అడగండి... ఉదా: సంక్రాంతి ఎప్పుడు?" aria-label="మీ ప్రశ్న"><button type="submit">పంపు</button></form>' +
    '<div class="nxb-note">మీ ప్రశ్నలు ఎక్కడికీ వెళ్ళవు, మీ ఫోన్‌లోనే వెతుకుతుంది.</div>';
  document.body.appendChild(btn); document.body.appendChild(box);
  var log = box.querySelector("#nxb-log"), input = box.querySelector("input"), started = false;

  function add(html, cls) { var d = document.createElement("div"); d.className = "nxb-m " + cls; d.innerHTML = html; log.appendChild(d); log.scrollTop = log.scrollHeight; return d; }
  function chips(list) {
    var d = document.createElement("div"); d.className = "nxb-chips";
    list.forEach(function (c) { var b = document.createElement("button"); b.type = "button"; b.textContent = c; b.onclick = function () { ask(c); }; d.appendChild(b); });
    log.appendChild(d); log.scrollTop = log.scrollHeight;
  }
  function load() {
    if (DATA) return Promise.resolve(DATA);
    if (!loading) loading = Promise.all([
      fetch("/search.json", { cache: "no-cache" }).then(function (r) { return r.json(); }),
      window.NXHealth ? null : new Promise(function (ok, bad) { var sc = document.createElement("script"); sc.src = "/assets/health.js"; sc.onload = ok; sc.onerror = bad; document.head.appendChild(sc); })
    ]).then(function (x) { DATA = x[0]; return DATA; });
    return loading;
  }
  function ask(text) {
    text = (text || "").trim(); if (!text) return;
    add(esc(text), "nxb-u"); input.value = "";
    var wait = add("<p>వెతుకుతున్నా...</p>", "nxb-a");
    load().then(function () { return answer(text); }).then(function (a) {
      var html = a.html;
      if (a.links && a.links.length) html += '<div class="nxb-links">' + a.links.map(function (l) {
        var ext = /^https?:/.test(l[1]);
        return '<a href="' + esc(l[1]) + '"' + (ext ? ' target="_blank" rel="noopener"' : "") + ">" + esc(l[0]) + "</a>"; }).join("") + "</div>";
      wait.innerHTML = html;
      wait.querySelectorAll(".nxb-links a").forEach(function (a2) {
        a2.addEventListener("click", function () {
          var h = a2.getAttribute("href");
          if (h.charAt(0) === "/" && h.indexOf("#") !== -1 && h.split("#")[0] === location.pathname) { setTimeout(function () { window.dispatchEvent(new HashChangeEvent("hashchange")); }, 0); if (window.innerWidth < 520) close(); }
        });
      });
      if (a.suggest) {
        var slot = document.createElement("div"); slot.style.marginTop = "10px"; wait.appendChild(slot);
        (window.NXSuggest ? Promise.resolve() : new Promise(function (ok, bad) { var sc = document.createElement("script"); sc.src = "/assets/suggest.js"; sc.onload = ok; sc.onerror = bad; document.head.appendChild(sc); }))
          .then(function () { window.NXSuggest.mount(slot, true); log.scrollTop = log.scrollHeight; })
          .catch(function () { slot.innerHTML = '<a href="https://www.instagram.com/navenxaofficial/" target="_blank" rel="noopener">Instagram లో DM చేయండి</a>'; });
      }
      if (a.chips) chips(CHIPS.slice(0, 4));
      log.scrollTop = log.scrollHeight;
    }).catch(function () { wait.innerHTML = "<p>లోడ్ అవ్వలేదు. ఇంటర్నెట్ చెక్ చేసి మళ్ళీ ప్రయత్నించండి.</p>"; });
  }
  function open() {
    box.classList.add("on"); btn.style.display = "none"; btn.setAttribute("aria-expanded", "true");
    if (!started) { started = true; add("<p>నమస్తే! ఈ సైట్‌లో ఉన్నది ఏదైనా అడగండి: పండగ సెలవులు, ఆహారంలో ప్రోటీన్, EMI, BMI, OTT సినిమాలు, ఆన్‌లైన్ మోసాలు.</p>", "nxb-a"); chips(CHIPS); load(); }
    setTimeout(function () { input.focus(); }, 50);
  }
  function close() { box.classList.remove("on"); btn.style.display = ""; btn.setAttribute("aria-expanded", "false"); btn.focus(); }
  btn.addEventListener("click", open);
  box.querySelector(".nxb-head button").addEventListener("click", close);
  box.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
  box.querySelector("form").addEventListener("submit", function (e) { e.preventDefault(); ask(input.value); });
  window.nxBotAsk = function (t) { open(); ask(t); };
})();
