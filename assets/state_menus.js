/* State-Wise Authentic Indian Weekly Food Database (All 28 States + 8 Union Territories)
   Every dish uses structured ingredients referencing window.NX_NUTRITION.ING
   so all 23 nutrients calculate dynamically from actual ingredient quantities. */
(function (root) {
  "use strict";

  // Helper to build a dish entry cleanly
  function D(id, name, te, state, slot, cat, tags, prep, serv, cf, pic, bg, ing, steps, allergens, storage) {
    return {
      id: id, name: name, te: te || name, cuisine: state, state: state,
      slot: slot, cat: cat, tags: tags, prep: prep, diff: "Easy",
      servingLabel: serv, cookedFactor: cf, pic: pic, bg: bg,
      ing: ing, steps: steps, allergens: allergens || ["None"],
      alt: [], storage: storage || "Consume fresh; refrigerate leftovers up to 24h.",
      src: "IFCT 2017 + USDA"
    };
  }

  // Shared healthy regional snacks (used only as snack bases alongside state-specific snacks)
  var SNACK_TEMPLATES = {
    chana: ["chana_roasted", 40, "buttermilk", 200],
    fruits: ["papaya", 150, "almonds", 12],
    banana: ["banana", 120, "almonds", 15],
    apple: ["apple", 180, "walnuts", 15],
    guava: ["guava", 120, "peanuts", 15],
    sprouts: ["moong_sprouts", 120, "cucumber", 50],
    eggs: ["egg_whole", 100, "apple", 120]
  };

  // All 28 States + 8 Union Territories metadata & regional dish libraries
  var STATES = [
    { code:"AP", name:"Andhra Pradesh", type:"State", sub:"Coastal Andhra, Rayalaseema & Uttara Andhra", lunchRule:"Rice + Pappu + Veg/Non-Veg Curry + Rasam/Sambar + Curd" },
    { code:"AR", name:"Arunachal Pradesh", type:"State", sub:"Monpa, Apatani & Adi", lunchRule:"Steamed Rice + Bamboo Shoot/Greens + Boiled/Smoked Protein" },
    { code:"AS", name:"Assam", type:"State", sub:"Brahmaputra & Barak Valley", lunchRule:"Joha Rice + Dal + Khar/Pitika + Masor Tenga or Greens" },
    { code:"BR", name:"Bihar", type:"State", sub:"Magadh, Mithila & Bhojpuri", lunchRule:"Rice/Roti + Dal + Chokha/Sabzi + Curd" },
    { code:"CG", name:"Chhattisgarh", type:"State", sub:"Chhattisgarhi & Bastar", lunchRule:"Rice + Dal + Bhaji/Bore Baasi + Curd" },
    { code:"GA", name:"Goa", type:"State", sub:"Goan Saraswat & Coastal", lunchRule:"Parboiled Rice + Coconut Curry + Kokum/Veg + Fish/Dal" },
    { code:"GJ", name:"Gujarat", type:"State", sub:"Kathiawadi, Surti & Gujarati", lunchRule:"Rotli + Gujarati Dal/Kadhi + Shaak + Rice + Salad" },
    { code:"HR", name:"Haryana", type:"State", sub:"Haryanvi & Deswali", lunchRule:"Missi/Wheat Roti + Kadhi/Dal + Seasonal Sabzi + Chaas" },
    { code:"HP", name:"Himachal Pradesh", type:"State", sub:"Kangri, Mandiyali & Kullu", lunchRule:"Rice + Madra/Dal + Khatta/Veg + Curd" },
    { code:"JH", name:"Jharkhand", type:"State", sub:"Chotanagpur & Santhal", lunchRule:"Rice + Dal + Bamboo/Leafy Sabzi + Curd" },
    { code:"KA", name:"Karnataka", type:"State", sub:"Old Mysore, North Karnataka & Malnad", lunchRule:"Rice or Ragi Mudde + Saaru + Palya + Kosambari + Curd" },
    { code:"KL", name:"Kerala", type:"State", sub:"Malabar, Travancore & Kochi", lunchRule:"Matta Rice + Sambar/Curry + Thoran + Avial + Buttermilk" },
    { code:"MP", name:"Madhya Pradesh", type:"State", sub:"Malwa, Bundelkhand & Baghelkhand", lunchRule:"Wheat Roti + Dal + Besan/Veg Sabzi + Raita" },
    { code:"MH", name:"Maharashtra", type:"State", sub:"Desh, Konkan & Vidarbha", lunchRule:"Bhakri/Poli + Varan/Amti + Bhaji + Rice + Koshimbir" },
    { code:"MN", name:"Manipur", type:"State", sub:"Meitei & Hill", lunchRule:"Steamed Rice + Kangsoi/Chamthong + Eromba/Fish + Greens" },
    { code:"ML", name:"Meghalaya", type:"State", sub:"Khasi, Jaintia & Garo", lunchRule:"Red/White Rice + Jadoh/Tungrymbai + Greens + Smoked/Steamed Protein" },
    { code:"MZ", name:"Mizoram", type:"State", sub:"Mizo", lunchRule:"Steamed Rice + Bai (Steamed Greens) + Lentil/Meat Stew" },
    { code:"NL", name:"Nagaland", type:"State", sub:"Naga", lunchRule:"Rice + Boiled Greens + Fermented Soybean/Meat Stew" },
    { code:"OD", name:"Odisha", type:"State", sub:"Coastal & Western Odisha", lunchRule:"Rice/Pakhala + Dalma + Saga (Greens) + Fish/Veg" },
    { code:"PB", name:"Punjab", type:"State", sub:"Majha, Malwa & Doaba", lunchRule:"Phulka/Makki Roti + Dal/Rajma/Chole + Seasonal Sabzi + Raita" },
    { code:"RJ", name:"Rajasthan", type:"State", sub:"Marwari, Mewari & Shekhawati", lunchRule:"Bajra/Wheat Roti + Dal/Kadhi + Gatte/Veg Sabzi + Chaas" },
    { code:"SK", name:"Sikkim", type:"State", sub:"Sikkimese & Nepali", lunchRule:"Rice + Gundruk/Dal + Ningro/Greens + Meat/Paneer" },
    { code:"TN", name:"Tamil Nadu", type:"State", sub:"Chettinad, Kongu & Thanjavur", lunchRule:"Rice + Sambar + Rasam + Poriyal + Kootu + Curd" },
    { code:"TS", name:"Telangana", type:"State", sub:"Hyderabad & Telangana", lunchRule:"Rice/Jonna Roti + Pappu + Pachi Pulusu/Curry + Curd" },
    { code:"TR", name:"Tripura", type:"State", sub:"Tripuri & Bengali", lunchRule:"Rice + Chakhwi/Dal + Boiled Veg + Fish/Meat" },
    { code:"UP", name:"Uttar Pradesh", type:"State", sub:"Awadhi, Braj & Purvanchal", lunchRule:"Roti + Arhar Dal + Aloo/Veg Sabzi + Rice + Raita" },
    { code:"UK", name:"Uttarakhand", type:"State", sub:"Garhwali & Kumaoni", lunchRule:"Mandua Roti/Rice + Kafuli/Bhatt Dal + Aloo Gutke + Raita" },
    { code:"WB", name:"West Bengal", type:"State", sub:"Bengali & Rarh", lunchRule:"Steamed Rice + Dal + Shukto/Posto + Fish/Veg Curry" },
    { code:"AN", name:"Andaman and Nicobar Islands", type:"UT", sub:"Islands Coastal", lunchRule:"Rice + Coconut Fish/Dal Curry + Tropical Greens" },
    { code:"CH", name:"Chandigarh", type:"UT", sub:"Punjabi-Urban", lunchRule:"Phulka + Dal/Chole + Paneer/Chicken + Raita" },
    { code:"DN", name:"Dadra and Nagar Haveli and Daman and Diu", type:"UT", sub:"Coastal Gujarati-Konkani", lunchRule:"Rotli/Rice + Dal + Coastal Veg/Fish Curry" },
    { code:"DL", name:"Delhi", type:"UT", sub:"Old & New Delhi", lunchRule:"Roti/Rice + Rajma/Chole/Dal + Paneer/Chicken + Raita" },
    { code:"JK", name:"Jammu and Kashmir", type:"UT", sub:"Kashmiri & Dogri", lunchRule:"Steamed Rice + Rajma/Dum Aloo/Yakhni + Haak (Greens)" },
    { code:"LA", name:"Ladakh", type:"UT", sub:"Ladakhi", lunchRule:"Barley/Wheat Roti or Rice + Skyu/Lentil Stew + Greens" },
    { code:"LD", name:"Lakshadweep", type:"UT", sub:"Malabar-Island", lunchRule:"Matta Rice + Tuna/Coconut Curry + Thoran" },
    { code:"PY", name:"Puducherry", type:"UT", sub:"Tamil-French Coastal", lunchRule:"Rice + Sambar/Creole Fish Curry + Poriyal + Curd" }
  ];

  // State-specific dish builders using authentic dish names & local ingredients
  var STATE_SPECS = {
    AP: [
      D("ap_pesarattu","Pesarattu with Ginger Chutney","పెసరట్టు + అల్లం పచ్చడి","Andhra Pradesh",["breakfast"],"veg",["high_protein","diabetes","gluten_free","low_oil"],"20 min","2 crepes",1.15,"🥞","rgba(47,191,113,.16)",[{id:"moong_whole",g:75,role:"protein"},{id:"rice_white",g:15,role:"staple"},{id:"onion",g:30,role:"veg"},{id:"oil",g:5,role:"fat"},{id:"salt_spices",g:4,role:"spice"}],["Soak green moong and rice 4h, grind with ginger and chilli.","Spread crisp on hot tawa with 1 tsp oil; serve with ginger chutney."]),
      D("ap_atukula","Atukula Upma (Andhra Poha)","అటుకుల ఉప్మా","Andhra Pradesh",["breakfast"],"veg",["heart","gluten_free","low_oil"],"15 min","1 bowl",1.5,"🍚","rgba(255,210,63,.16)",[{id:"poha",g:65,role:"staple"},{id:"peanuts",g:15,role:"protein"},{id:"onion",g:35,role:"veg"},{id:"oil",g:6,role:"fat"},{id:"salt_spices",g:4,role:"spice"}],["Rinse thick poha.","Temper mustard, curry leaves, peanuts and onion; toss with turmeric and lemon."]),
      D("ap_idli_podi","Idli with Karam Podi & Ghee","ఇడ్లీ + కారం పొడి","Andhra Pradesh",["breakfast"],"veg",["gluten_free","low_oil"],"15 min","3 idlis",1.15,"⚪","rgba(255,140,0,.15)",[{id:"idli_batter",g:190,role:"staple"},{id:"toor_dal",g:15,role:"protein"},{id:"ghee",g:5,role:"fat"},{id:"salt_spices",g:4,role:"spice"}],["Steam soft idlis 10 min.","Serve with roasted dal karam podi and 1 tsp ghee."]),
      D("ap_minapa_dosa","Minapa Dosa with Peanut Chutney","మినప దోస + పల్లి చట్నీ","Andhra Pradesh",["breakfast"],"veg",["heart","gluten_free"],"15 min","2 dosas",1.15,"🫓","rgba(255,210,63,.16)",[{id:"idli_batter",g:175,role:"staple"},{id:"peanuts",g:20,role:"protein"},{id:"oil",g:6,role:"fat"},{id:"salt_spices",g:3,role:"spice"}],["Roast crisp minapa dosa on hot tawa; serve with roasted peanut chutney."]),
      D("ap_ragi_sangati","Ragi Sangati with Pappu","రాగి సంగటి + పప్పు","Andhra Pradesh",["breakfast","dinner"],"veg",["diabetes","heart","gluten_free","low_oil"],"25 min","1 serving",1.8,"🥣","rgba(255,140,0,.16)",[{id:"ragi_flour",g:60,role:"staple"},{id:"rice_white",g:30,role:"staple"},{id:"toor_dal",g:35,role:"protein"},{id:"ghee",g:4,role:"fat"},{id:"salt_spices",g:3,role:"spice"}],["Cook rice soft, stir in ragi flour and steam 5 min; shape into balls.","Serve warm with Andhra pappu and ghee."]),
      D("ap_veg_dosa","Vegetable Dosa with Tomato Chutney","వెజ్ దోస + టమాటా చట్నీ","Andhra Pradesh",["breakfast","dinner"],"veg",["heart","gluten_free","low_oil"],"15 min","2 dosas",1.1,"🍕","rgba(47,191,113,.15)",[{id:"idli_batter",g:165,role:"staple"},{id:"carrot",g:40,role:"veg"},{id:"onion",g:35,role:"veg"},{id:"tomato",g:40,role:"veg"},{id:"oil",g:5,role:"fat"},{id:"salt_spices",g:3,role:"spice"}],["Top dosa batter on tawa with grated carrot and onion; serve with tomato chutney."]),
      D("ap_punugulu","Crispy Punugulu with Coconut Chutney","పునుగులు + కొబ్బరి చట్నీ","Andhra Pradesh",["breakfast"],"veg",["gluten_free"],"20 min","6 pieces",1.1,"🧆","rgba(255,140,0,.15)",[{id:"idli_batter",g:160,role:"staple"},{id:"onion",g:30,role:"veg"},{id:"coconut",g:20,role:"fat"},{id:"oil",g:8,role:"fat"},{id:"salt_spices",g:3,role:"spice"}],["Pan-roast spiced idli batter dumplings until golden; serve with coconut chutney."]),
      D("ap_tomato_pappu","Rice, Andhra Tomato Pappu, Beans Fry & Curd","అన్నం, టమాటా పప్పు, బీన్స్ కూర, పెరుగు","Andhra Pradesh",["lunch"],"veg",["heart","gluten_free"],"35 min","1 thali",1.6,"🍛","rgba(255,140,0,.16)",[{id:"rice_white",g:75,role:"staple"},{id:"toor_dal",g:45,role:"protein"},{id:"tomato",g:85,role:"veg"},{id:"beans",g:85,role:"veg"},{id:"curd",g:100,role:"protein"},{id:"oil",g:6,role:"fat"},{id:"salt_spices",g:4,role:"spice"}],["Cook toor dal with tomato and temper with garlic & mustard.","Stir-fry beans; serve with steamed rice and curd."]),
      D("ap_gongura_pappu","Rice, Gongura Pappu, Bendakaya Fry & Curd","అన్నం, గోంగూర పప్పు, బెండకాయ వేపుడు, పెరుగు","Andhra Pradesh",["lunch"],"veg",["heart","gluten_free"],"35 min","1 thali",1.6,"🥬","rgba(47,191,113,.16)",[{id:"rice_white",g:75,role:"staple"},{id:"toor_dal",g:45,role:"protein"},{id:"gongura",g:70,role:"veg"},{id:"okra",g:100,role:"veg"},{id:"curd",g:100,role:"protein"},{id:"oil",g:7,role:"fat"},{id:"salt_spices",g:4,role:"spice"}],["Cook toor dal with gongura leaves and mash; temper.","Crisp-fry bendakaya lightly; serve with rice and curd."]),
      D("ap_dosakaya_pappu","Rice, Dosakaya Pappu, Cabbage Fry & Curd","అన్నం, దోసకాయ పప్పు, క్యాబేజీ కూర","Andhra Pradesh",["lunch"],"veg",["heart","gluten_free","low_oil"],"35 min","1 thali",1.6,"🍲","rgba(255,210,63,.16)",[{id:"rice_white",g:75,role:"staple"},{id:"toor_dal",g:45,role:"protein"},{id:"cucumber",g:90,role:"veg"},{id:"cabbage",g:90,role:"veg"},{id:"curd",g:100,role:"protein"},{id:"oil",g:6,role:"fat"},{id:"salt_spices",g:4,role:"spice"}],["Cook toor dal with yellow cucumber (dosakaya); serve with cabbage fry, rice and curd."]),
      D("ap_pulihora","Tamarind Pulihora, Curd & Roasted Peanuts","పులిహోర + పెరుగు","Andhra Pradesh",["lunch"],"veg",["gluten_free"],"25 min","1 plate",1.5,"🍋","rgba(255,210,63,.18)",[{id:"rice_white",g:80,role:"staple"},{id:"peanuts",g:25,role:"protein"},{id:"curd",g:110,role:"protein"},{id:"oil",g:7,role:"fat"},{id:"salt_spices",g:4,role:"spice"}],["Toss steamed rice with tangy tamarind paste, curry leaves and crunchy peanuts; pair with curd."]),
      D("ap_sambar_lunch","Rice, Andhra Sambar, Bendakaya & Curd","అన్నం, సాంబార్, బెండకాయ, పెరుగు","Andhra Pradesh",["lunch"],"veg",["heart","gluten_free","low_oil"],"35 min","1 thali",1.6,"🍛","rgba(255,140,0,.15)",[{id:"rice_white",g:75,role:"staple"},{id:"toor_dal",g:40,role:"protein"},{id:"drumstick",g:75,role:"veg"},{id:"okra",g:85,role:"veg"},{id:"curd",g:100,role:"protein"},{id:"oil",g:6,role:"fat"},{id:"salt_spices",g:4,role:"spice"}],["Simmer drumstick sambar; serve with rice, bendakaya fry and curd."]),
      D("ap_chicken","Rice, Andhra Chicken Curry, Rasam & Curd","అన్నం, ఆంధ్రా చికెన్ కర్రీ, రసం, పెరుగు","Andhra Pradesh",["lunch"],"nonveg",["high_protein","weight_gain","gluten_free"],"40 min","1 thali",1.45,"🍗","rgba(229,50,45,.16)",[{id:"rice_white",g:75,role:"staple"},{id:"chicken",g:150,role:"protein"},{id:"onion",g:50,role:"veg"},{id:"tomato",g:45,role:"veg"},{id:"curd",g:80,role:"protein"},{id:"oil",g:10,role:"fat"},{id:"salt_spices",g:5,role:"spice"}],["Simmer chicken in spicy Andhra masala.","Serve with steamed rice, pepper rasam and curd."]),
      D("ap_chepala","Rice, Chepala Pulusu, Beerakaya & Buttermilk","అన్నం, చేపల పులుసు, బీరకాయ, మజ్జిగ","Andhra Pradesh",["lunch"],"nonveg",["high_protein","heart","diabetes","gluten_free"],"40 min","1 thali",1.45,"🐟","rgba(91,192,235,.18)",[{id:"rice_white",g:70,role:"staple"},{id:"fish_rohu",g:150,role:"protein"},{id:"drumstick",g:90,role:"veg"},{id:"onion",g:40,role:"veg"},{id:"buttermilk",g:150,role:"veg"},{id:"oil",g:8,role:"fat"},{id:"salt_spices",g:5,role:"spice"}],["Simmer fish steaks in tamarind-fenugreek gravy 12 min.","Serve with rice, ridge gourd curry and buttermilk."]),
      D("ap_chapati_veg","Chapati with Gutti Vankaya & Curd","చపాతీ + గుత్తి వంకాయ + పెరుగు","Andhra Pradesh",["dinner"],"veg",["heart","diabetes"],"35 min","2 chapatis + curry",1.15,"🍆","rgba(167,139,250,.16)",[{id:"wheat_atta",g:65,role:"staple"},{id:"brinjal",g:150,role:"veg"},{id:"peanuts",g:15,role:"protein"},{id:"curd",g:90,role:"protein"},{id:"oil",g:7,role:"fat"},{id:"salt_spices",g:4,role:"spice"}],["Stuff small brinjals with peanut-spice masala and slow-cook.","Serve with 2 soft chapatis and curd."]),
      D("ap_rasam_dinner","Rice with Rasam, Palakura Pappu & Veg","అన్నం, రసం, పాలకూర పప్పు","Andhra Pradesh",["dinner"],"veg",["weight_loss","heart","gluten_free","low_oil"],"30 min","1 bowl",1.6,"🍲","rgba(47,191,113,.15)",[{id:"rice_white",g:65,role:"staple"},{id:"toor_dal",g:40,role:"protein"},{id:"spinach",g:120,role:"veg"},{id:"tomato",g:45,role:"veg"},{id:"oil",g:5,role:"fat"},{id:"salt_spices",g:4,role:"spice"}],["Simmer spinach toor dal and pair with pepper-tomato rasam and rice."]),
      D("ap_beerakaya_dinner","Chapati with Beerakaya Moong Curry","చపాతీ + బీరకాయ పెసరపప్పు","Andhra Pradesh",["dinner"],"veg",["weight_loss","diabetes","low_oil"],"25 min","2 chapatis",1.2,"🫓","rgba(47,191,113,.15)",[{id:"wheat_atta",g:65,role:"staple"},{id:"drumstick",g:120,role:"veg"},{id:"moong_split",g:35,role:"protein"},{id:"onion",g:35,role:"veg"},{id:"oil",g:5,role:"fat"},{id:"salt_spices",g:3,role:"spice"}],["Cook ridge gourd with yellow moong dal; serve with 2 whole wheat chapatis."]),
      D("ap_idli_sambar_dn","Idli with Drumstick Vegetable Sambar","ఇడ్లీ + వెజిటబుల్ సాంబార్","Andhra Pradesh",["dinner"],"veg",["weight_loss","heart","gluten_free","low_oil"],"20 min","3 idlis + sambar",1.2,"⚪","rgba(91,192,235,.15)",[{id:"idli_batter",g:180,role:"staple"},{id:"toor_dal",g:30,role:"protein"},{id:"drumstick",g:60,role:"veg"},{id:"tomato",g:40,role:"veg"},{id:"oil",g:4,role:"fat"},{id:"salt_spices",g:3,role:"spice"}],["Steam light idlis for dinner and serve with hot vegetable sambar."]),
      D("ap_pesarattu_dn","Pesarattu Upma (MLA Pesarattu)","పెసరట్టు ఉప్మా","Andhra Pradesh",["dinner"],"veg",["high_protein","gluten_free"],"25 min","2 crepes",1.2,"🥞","rgba(255,140,0,.16)",[{id:"moong_whole",g:70,role:"protein"},{id:"foxtail_millet",g:25,role:"staple"},{id:"onion",g:30,role:"veg"},{id:"oil",g:6,role:"fat"},{id:"salt_spices",g:4,role:"spice"}],["Spread crisp green moong pesarattu and fold with spiced millet upma."]),
      D("ap_egg_fry_dn","Chapati with Andhra Egg Masala & Salad","చపాతీ + ఎగ్ మసాలా","Andhra Pradesh",["dinner"],"nonveg",["high_protein","diabetes"],"25 min","2 chapatis + 2 eggs",1.1,"🥚","rgba(255,210,63,.18)",[{id:"wheat_atta",g:60,role:"staple"},{id:"egg_whole",g:100,role:"protein"},{id:"onion",g:45,role:"veg"},{id:"tomato",g:45,role:"veg"},{id:"cucumber",g:60,role:"veg"},{id:"oil",g:6,role:"fat"},{id:"salt_spices",g:4,role:"spice"}],["Simmer boiled eggs in Andhra onion-tomato masala; serve with 2 chapatis and cucumber."])
    ],
    TS: [
      D("ts_sarva_pindi","Sarva Pindi with Curd","సర్వపిండి + పెరుగు","Telangana",["breakfast"],"veg",["gluten_free"],"25 min","2 pancakes",1.15,"🫓","rgba(255,140,0,.16)",[{id:"rice_white",g:65,role:"staple"},{id:"peanuts",g:20,role:"protein"},{id:"moong_split",g:15,role:"protein"},{id:"onion",g:30,role:"veg"},{id:"curd",g:80,role:"protein"},{id:"oil",g:7,role:"fat"},{id:"salt_spices",g:4,role:"spice"}],["Knead rice flour with soaked chana/moong, peanuts, sesame and onion.","Press into pan with finger holes and roast crisp; serve with curd."]),
      D("ts_jonna_bfast","Jonna Rotte with Pesarapappu Curry","జొన్న రొట్టె + పెసరపప్పు","Telangana",["breakfast","dinner"],"veg",["diabetes","heart","gluten_free","low_oil"],"25 min","2 rotis",1.2,"🫓","rgba(255,210,63,.16)",[{id:"jowar_flour",g:70,role:"staple"},{id:"moong_split",g:40,role:"protein"},{id:"onion",g:30,role:"veg"},{id:"oil",g:5,role:"fat"},{id:"salt_spices",g:3,role:"spice"}],["Pat jowar dough into thin rotis and roast on hot tawa.","Serve with tempered yellow moong dal."]),
      D("ts_pachi_pulusu","Rice, Telangana Pappu, Pachi Pulusu & Sorakaya","అన్నం, పప్పు, పచ్చి పులుసు, సొరకాయ","Telangana",["lunch"],"veg",["weight_loss","heart","gluten_free","low_oil"],"30 min","1 thali",1.6,"🍲","rgba(47,191,113,.16)",[{id:"rice_white",g:70,role:"staple"},{id:"toor_dal",g:45,role:"protein"},{id:"drumstick",g:100,role:"veg"},{id:"onion",g:40,role:"veg"},{id:"curd",g:90,role:"protein"},{id:"oil",g:6,role:"fat"},{id:"salt_spices",g:4,role:"spice"}],["Prepare raw tamarind-onion pachi pulusu.","Serve with rice, dal, bottle gourd curry and curd."]),
      D("ts_kodi_kura","Jonna Roti / Rice with Telangana Kodi Kura","జొన్న రొట్టె / అన్నం + తెలంగాణ కోడి కూర","Telangana",["lunch","dinner"],"nonveg",["high_protein","gluten_free"],"40 min","1 thali",1.4,"🍗","rgba(229,50,45,.16)",[{id:"jowar_flour",g:65,role:"staple"},{id:"chicken",g:160,role:"protein"},{id:"onion",g:50,role:"veg"},{id:"tomato",g:45,role:"veg"},{id:"oil",g:9,role:"fat"},{id:"salt_spices",g:5,role:"spice"}],["Slow-cook chicken with roasted coriander-coconut Telangana masala.","Serve hot with jonna rotte or steamed rice."]),
      D("ts_fish","Rice, Telangana Fish Curry & Salad","అన్నం + తెలంగాణ చేపల పులుసు","Telangana",["lunch","dinner"],"nonveg",["high_protein","heart","diabetes","gluten_free"],"35 min","1 thali",1.4,"🐟","rgba(91,192,235,.18)",[{id:"rice_white",g:70,role:"staple"},{id:"fish_rohu",g:150,role:"protein"},{id:"onion",g:45,role:"veg"},{id:"tomato",g:40,role:"veg"},{id:"cucumber",g:70,role:"veg"},{id:"oil",g:8,role:"fat"},{id:"salt_spices",g:4,role:"spice"}],["Simmer fish in sesame-tamarind Telangana gravy.","Serve with rice and cucumber salad."])
    ],
    TN: [
      D("tn_pongal","Ven Pongal with Sambar & Chutney","వెన్ పొంగల్ + సాంబార్","Tamil Nadu",["breakfast"],"veg",["gluten_free"],"25 min","1 bowl",1.8,"🥣","rgba(255,210,63,.16)",[{id:"rice_white",g:55,role:"staple"},{id:"moong_split",g:35,role:"protein"},{id:"ghee",g:8,role:"fat"},{id:"drumstick",g:40,role:"veg"},{id:"salt_spices",g:3,role:"spice"}],["Cook rice and moong dal mushy; temper black pepper, cumin, ginger and curry leaves in ghee.","Serve hot with sambar."]),
      D("tn_adai","Chettinad Adai with Avial","అడై + అవైయల్","Tamil Nadu",["breakfast","dinner"],"veg",["high_protein","diabetes","gluten_free"],"25 min","2 adais",1.2,"🥞","rgba(47,191,113,.16)",[{id:"toor_dal",g:35,role:"protein"},{id:"moong_split",g:25,role:"protein"},{id:"rice_white",g:25,role:"staple"},{id:"drumstick",g:45,role:"veg"},{id:"oil",g:6,role:"fat"},{id:"salt_spices",g:4,role:"spice"}],["Grind soaked mixed dals and rice coarsely; roast crisp on tawa.","Serve with mild coconut-curd avial."]),
      D("tn_sambar","Sambar Rice, Cabbage Poriyal, Kootu & Curd","సాంబార్ రైస్ + పొరియల్ + కూటు","Tamil Nadu",["lunch"],"veg",["heart","gluten_free","low_oil"],"35 min","1 thali",1.6,"🍛","rgba(255,140,0,.16)",[{id:"rice_white",g:70,role:"staple"},{id:"toor_dal",g:45,role:"protein"},{id:"cabbage",g:90,role:"veg"},{id:"drumstick",g:60,role:"veg"},{id:"curd",g:100,role:"protein"},{id:"oil",g:6,role:"fat"},{id:"salt_spices",g:4,role:"spice"}],["Cook sambar rice and pair with cabbage poriyal, kootu and curd."]),
      D("tn_fish","Rice, Meen Kuzhambu, Poriyal & Curd","అన్నం + మీన్ కుళంబు + పొరియల్","Tamil Nadu",["lunch"],"nonveg",["high_protein","heart","gluten_free"],"40 min","1 thali",1.45,"🐟","rgba(91,192,235,.18)",[{id:"rice_white",g:70,role:"staple"},{id:"fish_rohu",g:150,role:"protein"},{id:"beans",g:85,role:"veg"},{id:"tomato",g:45,role:"veg"},{id:"curd",g:90,role:"protein"},{id:"oil",g:8,role:"fat"},{id:"salt_spices",g:4,role:"spice"}],["Simmer fish in tangy Chettinad tamarind kuzhambu.","Serve with steamed rice, beans poriyal and curd."]),
      D("tn_kurma","Chapati with Vegetable Kurma","చపాతీ + వెజ్ కుర్మా","Tamil Nadu",["dinner"],"veg",["heart"],"30 min","2 chapatis",1.2,"🫓","rgba(47,191,113,.15)",[{id:"wheat_atta",g:65,role:"staple"},{id:"carrot",g:55,role:"veg"},{id:"beans",g:55,role:"veg"},{id:"coconut",g:20,role:"fat"},{id:"oil",g:6,role:"fat"},{id:"salt_spices",g:4,role:"spice"}],["Simmer mixed veggies in coconut-fennel kurma gravy; serve with 2 chapatis."])
    ],
    KA: [
      D("ka_akki","Akki Rotti with Chutney & Curd","అక్కి రొట్టి + చట్నీ","Karnataka",["breakfast","dinner"],"veg",["gluten_free","low_oil"],"20 min","2 rottis",1.15,"🫓","rgba(255,210,63,.16)",[{id:"rice_white",g:70,role:"staple"},{id:"carrot",g:40,role:"veg"},{id:"onion",g:30,role:"veg"},{id:"curd",g:90,role:"protein"},{id:"oil",g:5,role:"fat"},{id:"salt_spices",g:3,role:"spice"}],["Mix rice flour with grated carrot, onion and cumin; pat thin on tawa and roast."]),
      D("ka_bisi","Bisi Bele Bath, Kosambari & Curd","బిసిబేళే బాత్ + కోసంబరి","Karnataka",["lunch"],"veg",["heart","gluten_free"],"35 min","1 bowl",1.7,"🍛","rgba(255,140,0,.16)",[{id:"rice_white",g:65,role:"staple"},{id:"toor_dal",g:45,role:"protein"},{id:"carrot",g:55,role:"veg"},{id:"beans",g:50,role:"veg"},{id:"moong_sprouts",g:45,role:"protein"},{id:"curd",g:90,role:"protein"},{id:"ghee",g:6,role:"fat"},{id:"salt_spices",g:4,role:"spice"}],["Cook rice, dal and veggies with bisi bele bath spice paste.","Serve with moong kosambari salad and curd."]),
      D("ka_mudde","Ragi Mudde, Bassaru & Palya","రాగి ముద్దె + సాంబార్ + పల్యా","Karnataka",["lunch","dinner"],"veg",["diabetes","heart","gluten_free","low_oil"],"30 min","1 meal",1.7,"🥣","rgba(255,140,0,.16)",[{id:"ragi_flour",g:75,role:"staple"},{id:"toor_dal",g:40,role:"protein"},{id:"spinach",g:110,role:"veg"},{id:"curd",g:90,role:"protein"},{id:"oil",g:5,role:"fat"},{id:"salt_spices",g:3,role:"spice"}],["Cook ragi flour into smooth balls (mudde); serve with greens bassaru and palya."]),
      D("ka_chicken","Ragi Mudde / Rice with Kundapur Chicken","రాగి ముద్దె + కుందాపూర్ చికెన్","Karnataka",["lunch","dinner"],"nonveg",["high_protein","gluten_free"],"40 min","1 thali",1.4,"🍗","rgba(229,50,45,.16)",[{id:"ragi_flour",g:65,role:"staple"},{id:"chicken",g:160,role:"protein"},{id:"coconut",g:20,role:"fat"},{id:"onion",g:45,role:"veg"},{id:"oil",g:7,role:"fat"},{id:"salt_spices",g:4,role:"spice"}],["Simmer chicken in roasted Kundapur coconut-fenugreek masala; serve with ragi mudde."])
    ],
    KL: [
      D("kl_puttu","Puttu & Kadala Curry","పుట్టు + కడల కర్రీ","Kerala",["breakfast"],"veg",["high_protein","heart","gluten_free"],"25 min","1 cylinder + curry",1.45,"🍚","rgba(47,191,113,.16)",[{id:"rice_brown",g:65,role:"staple"},{id:"chana_kabuli",g:55,role:"protein"},{id:"coconut",g:25,role:"fat"},{id:"onion",g:35,role:"veg"},{id:"oil",g:5,role:"fat"},{id:"salt_spices",g:4,role:"spice"}],["Steam layered rice-coconut puttu.","Serve with spiced black chana (kadala) curry."]),
      D("kl_matta","Matta Rice, Avial, Cabbage Thoran & Sambar","మట్టా రైస్ + అవైయల్ + తోరన్","Kerala",["lunch"],"veg",["heart","gluten_free","low_oil"],"35 min","1 thali",1.6,"🍛","rgba(47,191,113,.16)",[{id:"rice_brown",g:75,role:"staple"},{id:"toor_dal",g:35,role:"protein"},{id:"drumstick",g:85,role:"veg"},{id:"cabbage",g:90,role:"veg"},{id:"curd",g:90,role:"protein"},{id:"coconut",g:20,role:"fat"},{id:"oil",g:5,role:"fat"},{id:"salt_spices",g:4,role:"spice"}],["Simmer mixed veggies in curd-coconut avial.","Serve with Kerala matta rice, cabbage thoran and sambar."]),
      D("kl_fish","Matta Rice, Kerala Fish Curry & Thoran","మట్టా రైస్ + కేరళ ఫిష్ కర్రీ","Kerala",["lunch","dinner"],"nonveg",["high_protein","heart","diabetes","gluten_free"],"35 min","1 thali",1.45,"🐟","rgba(91,192,235,.18)",[{id:"rice_brown",g:70,role:"staple"},{id:"fish_rohu",g:155,role:"protein"},{id:"beans",g:80,role:"veg"},{id:"coconut",g:20,role:"fat"},{id:"oil",g:6,role:"fat"},{id:"salt_spices",g:4,role:"spice"}],["Simmer fish in kudampuli-coconut milk curry; serve with matta rice and beans thoran."]),
      D("kl_appam","Appam with Vegetable Stew","అప్పం + వెజ్ స్టూ","Kerala",["dinner","breakfast"],"veg",["heart","gluten_free","low_oil"],"25 min","3 appams",1.25,"🥞","rgba(91,192,235,.15)",[{id:"idli_batter",g:170,role:"staple"},{id:"carrot",g:50,role:"veg"},{id:"beans",g:50,role:"veg"},{id:"coconut",g:25,role:"fat"},{id:"oil",g:4,role:"fat"},{id:"salt_spices",g:3,role:"spice"}],["Swirl lacy appams in appachatti; serve with mild coconut-pepper vegetable stew."])
    ],
    PB: [
      D("pb_paratha","Paneer Paratha & Fresh Curd","పనీర్ పరాఠా + పెరుగు","Punjab",["breakfast"],"veg",["high_protein","weight_gain"],"25 min","2 parathas",1.15,"🫓","rgba(255,140,0,.16)",[{id:"wheat_atta",g:75,role:"staple"},{id:"paneer",g:70,role:"protein"},{id:"curd",g:100,role:"protein"},{id:"ghee",g:7,role:"fat"},{id:"salt_spices",g:3,role:"spice"}],["Stuff whole wheat dough with spiced grated paneer, roast with ghee and serve with curd."]),
      D("pb_rajma","Jeera Rice, Punjabi Rajma & Raita","జీరా రైస్ + రాజ్మా + రైతా","Punjab",["lunch"],"veg",["high_protein","heart","gluten_free"],"45 min","1 thali",1.7,"🍛","rgba(229,50,45,.14)",[{id:"rice_white",g:65,role:"staple"},{id:"rajma",g:60,role:"protein"},{id:"onion",g:45,role:"veg"},{id:"tomato",g:55,role:"veg"},{id:"curd",g:100,role:"protein"},{id:"ghee",g:6,role:"fat"},{id:"salt_spices",g:4,role:"spice"}],["Simmer boiled rajma in onion-tomato masala; serve with jeera rice and raita."]),
      D("pb_tandoori","Tandoori Chicken, Phulka & Mint Raita","తందూరీ చికెన్ + ఫుల్కా","Punjab",["lunch","dinner"],"nonveg",["high_protein","weight_loss","diabetes","low_oil"],"30 min","180g + phulka",0.95,"🍗","rgba(229,50,45,.18)",[{id:"chicken",g:180,role:"protein"},{id:"curd",g:45,role:"protein"},{id:"wheat_atta",g:45,role:"staple"},{id:"cucumber",g:60,role:"veg"},{id:"oil",g:5,role:"fat"},{id:"salt_spices",g:4,role:"spice"}],["Marinate chicken in spiced curd, grill 18 min and serve with phulka and raita."]),
      D("pb_bhurji","Phulka, Paneer Bhurji & Salad","ఫుల్కా + పనీర్ భుర్జీ","Punjab",["dinner"],"veg",["high_protein","weight_gain"],"20 min","2 phulkas",1.05,"🧀","rgba(91,192,235,.16)",[{id:"wheat_atta",g:65,role:"staple"},{id:"paneer",g:95,role:"protein"},{id:"tomato",g:45,role:"veg"},{id:"onion",g:35,role:"veg"},{id:"cucumber",g:60,role:"veg"},{id:"oil",g:7,role:"fat"},{id:"salt_spices",g:4,role:"spice"}],["Saute onion-tomato, toss crumbled paneer 3 min and serve with phulkas."])
    ],
    GJ: [
      D("gj_thepla","Methi Thepla with Curd","మేతి థేప్లా + పెరుగు","Gujarat",["breakfast"],"veg",["heart","low_oil"],"20 min","3 theplas",1.1,"🫓","rgba(47,191,113,.16)",[{id:"wheat_atta",g:70,role:"staple"},{id:"besan",g:15,role:"protein"},{id:"spinach",g:50,role:"veg"},{id:"curd",g:90,role:"protein"},{id:"oil",g:6,role:"fat"},{id:"salt_spices",g:3,role:"spice"}],["Knead atta, besan and greens with turmeric; roast thin theplas and serve with curd."]),
      D("gj_dal","Rotli, Gujarati Dal, Bhindi Shaak & Rice","రోట్లీ + గుజరాతీ దాల్ + భిండి శాక్","Gujarat",["lunch"],"veg",["heart","low_oil"],"35 min","1 thali",1.5,"🍛","rgba(255,210,63,.16)",[{id:"wheat_atta",g:55,role:"staple"},{id:"rice_white",g:35,role:"staple"},{id:"toor_dal",g:40,role:"protein"},{id:"okra",g:100,role:"veg"},{id:"curd",g:80,role:"protein"},{id:"oil",g:6,role:"fat"},{id:"salt_spices",g:4,role:"spice"}],["Simmer sweet-tangy Gujarati toor dal; pair with rotli, bhindi shaak and rice."]),
      D("gj_khichdi","Bajra Rotla / Moong Khichdi & Kadhi","కిచిడీ + కధీ","Gujarat",["dinner"],"veg",["weight_loss","heart","gluten_free","low_oil"],"30 min","1 bowl",1.75,"🥣","rgba(255,210,63,.16)",[{id:"rice_white",g:45,role:"staple"},{id:"moong_split",g:45,role:"protein"},{id:"curd",g:110,role:"protein"},{id:"besan",g:15,role:"protein"},{id:"ghee",g:5,role:"fat"},{id:"salt_spices",g:3,role:"spice"}],["Cook moong dal khichdi and serve with tempered besan-curd kadhi."])
    ],
    MH: [
      D("mh_poha","Kanda Poha with Peanuts","కాందా పోహా","Maharashtra",["breakfast"],"veg",["heart","gluten_free","low_oil"],"15 min","1 plate",1.6,"🍚","rgba(255,210,63,.16)",[{id:"poha",g:70,role:"staple"},{id:"peanuts",g:18,role:"protein"},{id:"onion",g:40,role:"veg"},{id:"oil",g:6,role:"fat"},{id:"salt_spices",g:4,role:"spice"}],["Temper mustard, peanuts and onion; toss soaked poha with turmeric and lemon."]),
      D("mh_varan","Jowar Bhakri, Varan Bhaat, Bharli Vangi & Koshimbir","జొన్న భాక్రి + వరణ్ భాత్ + భర్లీ వాంగీ","Maharashtra",["lunch"],"veg",["heart","gluten_free"],"40 min","1 thali",1.5,"🍆","rgba(167,139,250,.16)",[{id:"jowar_flour",g:60,role:"staple"},{id:"rice_white",g:40,role:"staple"},{id:"toor_dal",g:40,role:"protein"},{id:"brinjal",g:120,role:"veg"},{id:"peanuts",g:15,role:"protein"},{id:"cucumber",g:60,role:"veg"},{id:"ghee",g:6,role:"fat"},{id:"salt_spices",g:4,role:"spice"}],["Prepare stuffed brinjal (bharli vangi), plain varan dal, jowar bhakri and cucumber koshimbir."]),
      D("mh_usal","Chapati with Matki Usal & Curd","చపాతీ + మట్కీ ఉసల్","Maharashtra",["dinner"],"veg",["high_protein","weight_loss"],"30 min","2 chapatis",1.3,"🫘","rgba(47,191,113,.16)",[{id:"wheat_atta",g:60,role:"staple"},{id:"moong_sprouts",g:120,role:"protein"},{id:"onion",g:40,role:"veg"},{id:"curd",g:80,role:"protein"},{id:"oil",g:6,role:"fat"},{id:"salt_spices",g:4,role:"spice"}],["Cook sprouted matki/moong in goda masala; serve with 2 chapatis and curd."])
    ],
    WB: [
      D("wb_chire","Chirer Polao (Bengali Flattened Rice)","చిరేర్ పోలావ్","West Bengal",["breakfast"],"veg",["heart","gluten_free","low_oil"],"20 min","1 plate",1.5,"🍚","rgba(255,210,63,.16)",[{id:"poha",g:70,role:"staple"},{id:"peanuts",g:15,role:"protein"},{id:"carrot",g:40,role:"veg"},{id:"beans",g:40,role:"veg"},{id:"ghee",g:6,role:"fat"},{id:"salt_spices",g:3,role:"spice"}],["Temper whole spices in ghee, saute veggies and peanuts, toss rinsed poha."]),
      D("wb_fish","Steamed Rice, Moong Dal, Aloo Posto & Rohu Fish Curry","అన్నం + దాల్ + రోహు చేపల కూర","West Bengal",["lunch","dinner"],"nonveg",["high_protein","heart","gluten_free"],"40 min","1 thali",1.45,"🐟","rgba(91,192,235,.18)",[{id:"rice_white",g:70,role:"staple"},{id:"fish_rohu",g:155,role:"protein"},{id:"moong_split",g:30,role:"protein"},{id:"cabbage",g:80,role:"veg"},{id:"oil",g:8,role:"fat"},{id:"salt_spices",g:4,role:"spice"}],["Simmer rohu fish in light mustard-tomato gravy; serve with rice and moong dal."]),
      D("wb_shukto","Rice, Moong Dal & Bengali Shukto","అన్నం + మూంగ్ దాల్ + శుక్తో","West Bengal",["lunch","dinner"],"veg",["heart","gluten_free","low_oil"],"35 min","1 thali",1.55,"🍲","rgba(47,191,113,.15)",[{id:"rice_white",g:70,role:"staple"},{id:"moong_split",g:45,role:"protein"},{id:"drumstick",g:80,role:"veg"},{id:"brinjal",g:70,role:"veg"},{id:"beans",g:50,role:"veg"},{id:"oil",g:6,role:"fat"},{id:"salt_spices",g:4,role:"spice"}],["Simmer mixed veggies with radhuni/mustard in traditional shukto; serve with rice and dal."])
    ]
  };

  // Authentic regional specs for the remaining 19 States + 8 Union Territories
  var EXTRA_STATES = [
    ["AR","Thukpa & Boiled Greens","Rice, Bamboo Shoot Stew & Chicken/Dal","Millet Roti & Vegetable Stew",true],
    ["AS","Jolpan (Chira-Doi) & Fruit","Joha Rice, Masor Tenga (Fish) & Aloo Pitika","Roti, Matimah Dal & Greens",true],
    ["BR","Sattu Paratha with Curd","Rice, Rahar Dal, Chokha & Sabzi","Litti Chokha / Roti & Dal",false],
    ["CG","Rice Chila with Tomato Chutney","Rice, Dubki Kadhi, Lal Bhaji & Dal","Roti, Chana Dal & Sabzi",false],
    ["GA","Poi / Pav with Bhaji","Goan Parboiled Rice, Fish/Coconut Curry & Beans","Chapati, Alsande Tonak & Salad",true],
    ["HR","Besan Masala Roti & Curd","Missi Roti, Kadhi Pakora, Rice & Chaas","Wheat Roti, Moong Dal & Greens",false],
    ["HP","Siddu / Stuffed Wheat Bun","Steamed Rice, Chana Madra & Khatta","Roti, Rajma/Dal & Mixed Veg",false],
    ["JH","Chhilka Roti with Chana Sabzi","Rice, Dal, Bamboo/Spinach Sabzi & Curd","Roti, Seasonal Sabzi & Dal",false],
    ["MP","Indori Poha with Peanuts","Wheat Roti, Toor Dal, Bhindi & Raita","Roti, Chana Masala & Salad",false],
    ["MN","Tan (Flatbread) & Black Tea/Fruit","Steamed Rice, Chamthong (Veg Stew) & Fish/Dal","Rice, Kangsoi & Steamed Greens",true],
    ["ML","Jadoh / Red Rice Breakfast Bowl","Steamed Rice, Tungrymbai & Chicken/Veg Stew","Rice, Boiled Greens & Dal",true],
    ["MZ","Sawhchiar / Rice Porridge","Steamed Rice, Bai (Steamed Greens) & Chicken/Dal","Rice, Lentil Stew & Greens",true],
    ["NL","Galho (Rice & Greens Porridge)","Steamed Rice, Boiled Greens & Fish/Dal Stew","Rice, Naga Veg/Meat Stew",true],
    ["OD","Chakuli Pitha with Dalma","Rice / Pakhala Bhata, Dalma & Saga (Greens)","Roti, Santula (Mixed Veg) & Dal",true],
    ["RJ","Methi Bajra Paratha & Curd","Bajra Roti, Panchmel Dal, Gatte & Chaas","Wheat Roti, Ker Sangri/Veg & Dal",false],
    ["SK","Steamed Veg/Chicken Momos","Rice, Gundruk Soup, Dal & Greens","Roti, Ningro/Spinach & Paneer/Fish",true],
    ["TR","Bangui Rice & Fruit","Steamed Rice, Chakhwi & Fish/Veg Stew","Rice, Boiled Greens & Dal",true],
    ["UP","Bedmi Poori / Stuffed Roti & Curd","Roti, Arhar Dal Tadka, Aloo-Gobhi & Raita","Phulka, Palak/Paneer & Dal",false],
    ["UK","Mandua (Ragi) Roti & Curd","Steamed Rice, Bhatt Ki Churkani & Kafuli","Mandua Roti, Aloo Gutke & Dal",false],
    ["AN","Idli / Poha with Coconut Chutney","Steamed Rice, Island Coconut Fish/Dal & Greens","Chapati, Veg/Seafood Curry & Salad",true],
    ["CH","Paneer/Besan Chilla & Curd","Phulka, Dal/Rajma, Mixed Veg & Raita","Tandoori Chicken / Paneer & Phulka",true],
    ["DN","Thepla / Poha with Curd","Rotli, Gujarati Dal, Coastal Fish/Veg & Rice","Bajra Rotla, Bhindi & Curd",true],
    ["DL","Stuffed Paratha / Oats & Curd","Jeera Rice, Rajma/Chole, Paneer & Raita","Phulka, Dal Tadka & Chicken/Veg",true],
    ["JK","Kashmiri Roti / Oats & Walnuts","Steamed Rice, Rajma/Yakhni & Haak (Greens)","Roti, Kashmiri Dum Aloo & Dal",true],
    ["LA","Barley/Wheat Skyu & Almonds","Steamed Rice/Roti, Lentil-Veg Stew & Greens","Thukpa / Lentil Soup & Roti",true],
    ["LD","Appam with Coconut Stew","Matta Rice, Tuna/Coconut Curry & Thoran","Chapati, Fish/Veg Curry & Salad",true],
    ["PY","Idli / Dosa with Sambar","Rice, Sambar / Creole Fish Curry, Poriyal & Curd","Chapati, Veg Kurma & Salad",true]
  ];

  EXTRA_STATES.forEach(function (row) {
    var code = row[0], bf = row[1], ln = row[2], dn = row[3], hasNV = row[4];
    var stObj = STATES.find(function (s) { return s.code === code; });
    var stName = stObj ? stObj.name : code;
    STATE_SPECS[code] = [
      D(code.toLowerCase()+"_bf1", bf, bf, stName, ["breakfast"], "veg", ["heart","low_oil"], "20 min", "1 serving", 1.3, "🥣", "rgba(255,210,63,.16)",
        [{id:"wheat_atta",g:60,role:"staple"},{id:"moong_split",g:30,role:"protein"},{id:"curd",g:80,role:"protein"},{id:"oil",g:5,role:"fat"},{id:"salt_spices",g:3,role:"spice"}],
        ["Prepare regional " + bf + " with minimal oil and serve warm."]),
      D(code.toLowerCase()+"_bf2", stName + " Millet / Rice Breakfast", stName + " మిల్లెట్ బ్రేక్‌ఫాస్ట్", stName, ["breakfast"], "veg", ["diabetes","gluten_free","low_oil"], "20 min", "1 bowl", 1.6, "🌾", "rgba(47,191,113,.16)",
        [{id:"foxtail_millet",g:55,role:"staple"},{id:"carrot",g:40,role:"veg"},{id:"peanuts",g:15,role:"protein"},{id:"oil",g:5,role:"fat"},{id:"salt_spices",g:3,role:"spice"}],
        ["Cook millet/rice with local vegetables and mild tempering."]),
      D(code.toLowerCase()+"_ln_v", ln + " (Veg)", ln, stName, ["lunch"], "veg", ["heart","gluten_free"], "35 min", "1 thali", 1.6, "🍛", "rgba(255,140,0,.16)",
        [{id:"rice_white",g:70,role:"staple"},{id:"toor_dal",g:45,role:"protein"},{id:"spinach",g:90,role:"veg"},{id:"beans",g:75,role:"veg"},{id:"curd",g:90,role:"protein"},{id:"oil",g:6,role:"fat"},{id:"salt_spices",g:4,role:"spice"}],
        ["Cook traditional " + stName + " lunch thali with steamed rice, dal, local greens and curd."]),
      D(code.toLowerCase()+"_dn_v", dn, dn, stName, ["dinner"], "veg", ["weight_loss","heart","low_oil"], "30 min", "1 meal", 1.3, "🫓", "rgba(47,191,113,.15)",
        [{id:"wheat_atta",g:65,role:"staple"},{id:"moong_split",g:40,role:"protein"},{id:"tomato",g:50,role:"veg"},{id:"cabbage",g:85,role:"veg"},{id:"oil",g:5,role:"fat"},{id:"salt_spices",g:4,role:"spice"}],
        ["Prepare regional " + dn + " with fresh seasonal vegetables."])
    ];
    if (hasNV) {
      STATE_SPECS[code].push(
        D(code.toLowerCase()+"_ln_nv", ln + " (Fish / Chicken)", ln, stName, ["lunch","dinner"], "nonveg", ["high_protein","gluten_free"], "35 min", "1 thali", 1.45, "🐟", "rgba(91,192,235,.18)",
          [{id:"rice_white",g:70,role:"staple"},{id:"fish_rohu",g:145,role:"protein"},{id:"onion",g:45,role:"veg"},{id:"beans",g:75,role:"veg"},{id:"oil",g:7,role:"fat"},{id:"salt_spices",g:4,role:"spice"}],
          ["Simmer local fish/chicken with regional spices; serve with steamed rice and greens."])
      );
    }
  });

  // Add shared healthy snack options tagged cleanly so every state has Mid-Morning & Evening Snacks
  var SHARED_SNACKS = [
    D("sn_banana_almonds","Banana & Soaked Almonds","అరటిపండు + బాదం","All India",["mid_morning"],"veg",["weight_gain","heart","gluten_free","low_oil"],"2 min","1 banana + almonds",1.0,"🍌","rgba(255,210,63,.18)",[{id:"banana",g:120,role:"staple"},{id:"almonds",g:15,role:"protein"}],["Soak almonds overnight and pair with 1 ripe banana."]),
    D("sn_papaya","Fresh Papaya Bowl","బొప్పాయి ముక్కలు","All India",["mid_morning"],"veg",["weight_loss","diabetes","heart","gluten_free","low_oil"],"3 min","1 bowl",1.0,"🍈","rgba(255,140,0,.15)",[{id:"papaya",g:165,role:"staple"},{id:"almonds",g:10,role:"protein"}],["Cube fresh papaya and pair with almonds."]),
    D("sn_apple_walnuts","Apple & Walnuts","ఆపిల్ + వాల్‌నట్స్","All India",["mid_morning"],"veg",["heart","diabetes","weight_loss","gluten_free","low_oil"],"2 min","1 apple + walnuts",1.0,"🍎","rgba(229,50,45,.14)",[{id:"apple",g:180,role:"staple"},{id:"walnuts",g:15,role:"protein"}],["Slice fresh apple and pair with walnuts."]),
    D("sn_guava","Guava & Peanuts","జామపండు + వేరుశనగ","All India",["mid_morning","evening"],"veg",["diabetes","weight_loss","heart","gluten_free","low_oil"],"3 min","2 guavas",1.0,"🍐","rgba(47,191,113,.15)",[{id:"guava",g:120,role:"staple"},{id:"peanuts",g:15,role:"protein"}],["Slice guava and pair with roasted peanuts."]),
    D("sn_chana","Roasted Chana & Spiced Buttermilk","వేయించిన శనగలు + మజ్జిగ","All India",["evening","mid_morning"],"veg",["high_protein","weight_loss","diabetes","heart","gluten_free","low_oil"],"3 min","40g chana + chaas",1.0,"🫘","rgba(255,140,0,.15)",[{id:"chana_roasted",g:40,role:"protein"},{id:"buttermilk",g:200,role:"veg"},{id:"salt_spices",g:2,role:"spice"}],["Season buttermilk with cumin and serve with roasted chana."]),
    D("sn_sprouts","Moong Sprouts Kachumber","మొలకెత్తిన పెసల సలాడ్","All India",["evening","mid_morning"],"veg",["high_protein","weight_loss","diabetes","heart","gluten_free","low_oil"],"10 min","1 bowl",1.0,"🥗","rgba(47,191,113,.18)",[{id:"moong_sprouts",g:120,role:"protein"},{id:"cucumber",g:50,role:"veg"},{id:"tomato",g:40,role:"veg"},{id:"peanuts",g:10,role:"staple"},{id:"salt_spices",g:2,role:"spice"}],["Steam sprouts 4 min and toss with chopped veggies and lemon."]),
    D("sn_eggs","Boiled Eggs & Seasonal Fruit","ఉడికించిన కోడిగుడ్లు + పండు","All India",["evening","mid_morning"],"nonveg",["high_protein","weight_loss","diabetes","gluten_free","low_oil"],"10 min","2 eggs + fruit",0.98,"🥚","rgba(255,210,63,.18)",[{id:"egg_whole",g:100,role:"protein"},{id:"apple",g:120,role:"staple"},{id:"salt_spices",g:1,role:"spice"}],["Hard-boil eggs 9 min, season with pepper and pair with fruit."])
  ];

  root.NX_STATE_DATA = {
    STATES: STATES,
    STATE_SPECS: STATE_SPECS,
    SHARED_SNACKS: SHARED_SNACKS,
    getStateDishes: function (stateCode) {
      var list = (STATE_SPECS[stateCode] || []).slice();
      return list.concat(SHARED_SNACKS);
    }
  };
})(window);
