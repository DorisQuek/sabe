/* Studio sites: SITES (id → name, town code, lat/lng), PIN0 (2603-ar studio → its map dot), PINLOC (site → map label), TOWNS (town codes). */
const SITES={
 "ucsi-bridge":{n:"UCSI campus, Block A–B bridge and slope",t:"KL",town:"Kuala Lumpur (Cheras)",ll:[3.0795,101.7331]},
 "klang-river-okr":{n:"Klang River riverside, Old Klang Road",t:"KL",town:"Kuala Lumpur",ll:[3.0799,101.6639]},
 "titiwangsa":{n:"Tasik Titiwangsa, near the Astaka",t:"KL",town:"Kuala Lumpur",ll:[3.1790,101.7065]},
 "kristang":{n:"Kristang Settlement context area",t:"MLK",town:"Melaka",ll:[2.1833,102.2660],tbc:1},
 "pasar-batu":{n:"Pasar Batu 4½ (Old Klang Road Market)",t:"KL",town:"Kuala Lumpur",ll:[3.0924,101.6753]},
 "ipoh-market":{n:"Ipoh Central Market (field trip)",t:"IPH",town:"Ipoh",ll:[4.5960,101.0820]},
 "kota-laksamana":{n:"Site A · Kota Laksamana car park",t:"MLK",town:"Melaka",ll:[2.1985,102.2480]},
 "banda-kaba":{n:"Site B · Banda Kaba–Bendahara parking lot",t:"MLK",town:"Melaka",ll:[2.1955,102.2525]},
 "poh-san-teng":{n:"Site C · Poh San Teng Temple, Bukit Cina",t:"MLK",town:"Melaka",ll:[2.1990,102.2555]},
 "zoo-negara":{n:"KL Zoo (Week 1 visit)",t:"KL",town:"Kuala Lumpur (Ulu Klang)",ll:[3.2101,101.7583]},
 "taiping-zoo":{n:"Zone 2 · Taiping Zoo & Night Safari",t:"TPG",town:"Taiping",ll:[4.8570,100.7530]},
 "maxwell":{n:"Zone 1 · Maxwell base camp",t:"TPG",town:"Taiping",ll:[4.8615,100.7660]},
 "sepetang":{n:"Zone 3 · Sepetang mangrove forest reserve",t:"TPG",town:"Kuala Sepetang",ll:[4.8350,100.6290]},
 "penang-hill":{n:"Penang Hill (Bukit Bendera)",t:"PNG",town:"Penang",ll:[5.4247,100.2689]},
 "ksp-village":{n:"Site A · Kuala Sepetang fishing village",t:"TPG",town:"Kuala Sepetang",ll:[4.8381,100.6286]},
 "ksp-charcoal":{n:"Site B · Kuala Sepetang charcoal kilns",t:"TPG",town:"Kuala Sepetang",ll:[4.8391,100.6370]},
 "kampung-laut":{n:"Kampung Laut, across the Kelantan River from Kota Bharu",t:"KB",town:"Kota Bharu",ll:[6.1544,102.2310]},
 "hcmc-cau-bong":{n:"Site 01 · Gia Dinh Ward, Cau Bong canal",t:"HCM",town:"Ho Chi Minh City",ll:[10.7979,106.7003]},
 "hcmc-an-nhon":{n:"Site 02 · An Nhon Ward, Go Vap",t:"HCM",town:"Ho Chi Minh City",ll:[10.8371,106.6829]},
 "ksp-warehouse":{n:"Koperasi Nelayan, former railway warehouse",t:"TPG",town:"Kuala Sepetang",ll:[4.83717,100.63488],tbc:1},
 "minang-shophouse":{n:"Shophouse, Pinggiran Minang 1, Taman Minang",t:"KL",town:"Cheras",ll:[3.0570,101.7500],tbc:1},
 "ucsi-block-c":{n:"UCSI Block C Annexe (Container Building)",t:"KL",town:"Kuala Lumpur (Cheras)",ll:[3.0801,101.7338],tbc:1},
 "gopeng-himalaya":{n:"Himalaya Glamping Park, Gopeng",t:"GPG",town:"Gopeng, Perak",ll:[4.4466,101.1991],tbc:1},
 "trx-exchange":{n:"The Exchange TRX (MUJI store)",t:"KL",town:"Kuala Lumpur",ll:[3.1424,101.7187],tbc:1},
 "ampang":{n:"Ampang, buildings chosen by students",t:"KL",town:"Ampang",ll:[3.1497,101.7617],tbc:1},
 "kampung-baru":{n:"Kampung Baru, sites chosen by students",t:"KL",town:"Kuala Lumpur",ll:[3.1613,101.7066],tbc:1},
 "kampung-kuantan":{n:"Kampung Kuantan firefly park, Sungai Selangor riverside",t:"KSL",town:"Kuala Selangor",ll:[3.3612,101.3016],tbc:1},
 "gertak-sanggul":{n:"Gertak Sanggul fishing village coast",t:"PNG",town:"Penang",ll:[5.2832,100.1947],tbc:1},
 "taiping-corridor":{n:"Greater Taiping Corridor, from Bukit Larut to Kuala Sepetang",t:"TPG",town:"Taiping",ll:[4.8547,100.7439],tbc:1},
 "plaza-rakyat":{n:"Plaza Rakyat, the unfinished megastructure on Jalan Pudu",t:"KL",town:"Kuala Lumpur",ll:[3.1445,101.7018],tbc:1},
 "taman-connaught":{n:"Taman Connaught, an industrial building near UCSI",t:"KL",town:"Kuala Lumpur (Cheras)",ll:[3.0792,101.7451],tbc:1},
 "miri":{n:"Central Miri, beside Kampong Wireless",t:"MRI",town:"Miri",ll:[4.4018,113.9884],tbc:1},
 "bakar-batu":{n:"Kampung Bakar Batu, by Mid Valley Southkey",t:"JB",town:"Johor Bahru",ll:[1.4990,103.7843],tbc:1},
 "xiao-en-nilai":{n:"Xiao En Nilai Memorial Park, behind the Di Zang Temple",t:"NLI",town:"Nilai",ll:[2.8529,101.7917],tbc:1}
};

const PIN0={"sem-1":"ucsi-bridge","sem-2":"klang-river-okr","sem-3":"kristang","sem-4":"pasar-batu","unit-a":"poh-san-teng","unit-b":"taiping-zoo"};
const PINLOC={"ucsi-bridge":"Kuala Lumpur / UCSI University campus","klang-river-okr":"Kuala Lumpur / Klang River, Old Klang Road","kristang":"Melaka / Kristang Settlement","poh-san-teng":"Melaka / Jonker Street to Bukit Cina","pasar-batu":"Kuala Lumpur / Pasar Batu 4½, Old Klang Road","taiping-zoo":"Taiping / Taiping Zoo","penang-hill":"Penang / Penang Hill","ksp-village":"Kuala Sepetang / fishing village","ksp-charcoal":"Kuala Sepetang / charcoal kilns","kampung-laut":"Kota Bharu / Kampung Laut","hcmc-cau-bong":"Ho Chi Minh City / Cau Bong canal, Gia Dinh Ward","hcmc-an-nhon":"Ho Chi Minh City / An Nhon Ward, Go Vap","ksp-warehouse":"Kuala Sepetang / Koperasi Nelayan warehouse","minang-shophouse":"Cheras / Pinggiran Minang 1 shophouse","ucsi-block-c":"Kuala Lumpur / UCSI Block C Annexe","trx-exchange":"Kuala Lumpur / The Exchange TRX","ampang":"Ampang / Kosas, Bandar Baru Ampang, Ampang Jaya","kampung-baru":"Kuala Lumpur / Kampung Baru","kampung-kuantan":"Kuala Selangor / Kampung Kuantan","gertak-sanggul":"Penang / Gertak Sanggul","taiping-corridor":"Taiping / Greater Taiping Corridor","plaza-rakyat":"Kuala Lumpur / Plaza Rakyat","taman-connaught":"Cheras / Taman Connaught","miri":"Miri / Kampong Wireless","bakar-batu":"Johor Bahru / Kampung Bakar Batu","xiao-en-nilai":"Nilai / Xiao En Memorial Park","gopeng-himalaya":"Gopeng / Himalaya Glamping Park"};
const TOWNS={KL:"Kuala Lumpur",MLK:"Melaka",TPG:"Taiping",PNG:"Penang",KB:"Kota Bharu",HCM:"Ho Chi Minh City",KSL:"Kuala Selangor",JB:"Johor Bahru",MRI:"Miri",GPG:"Gopeng",NLI:"Nilai"};
