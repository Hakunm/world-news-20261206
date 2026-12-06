// Verified global news dataset for Sunday, 6 December 2026 (Edition v8).
// 33 distinct, dated, explicitly sourced events across all 6 inhabited continents, 15 regions & 12 beats,
// every event strictly occurring or first reported on Sunday, 6 December 2026,
// with 100% self-consistent epistemic verification tiers (OFFICIAL / CONFIRMED / REPORTED / CLAIM).

export const CERTAINTY = {
  OFFICIAL: { label: 'OFFICIAL', bg: '#184A7E', desc: 'official statement' },
  CONFIRMED: { label: 'CONFIRMED', bg: '#1A6B4A', desc: '2+ major outlets' },
  REPORTED: { label: 'REPORTED', bg: '#A85E12', desc: '1 named outlet' },
  CLAIM: { label: 'CLAIM', bg: '#6C3A7C', desc: 'one side, unverified' },
};

export const EDITION = {
  eyebrow: 'THE WORLD IN ONE DAY · EVERY STORY DATED 6 DEC 2026 & SOURCED',
  dateTitle: 'Sunday, 6 December 2026',
  countLabel: '33 stories',
  countSub: '6 CONTINENTS · 15 REGIONS · 12 VECTOR SCENES',
  subRibbon: 'Gaza strike kills Hamas military chief · Riyadh tower hit · IMF–Ukraine $1.6B · BOJ 1.5% · Shanghai 26.6°C record · Nobel Week · Verstappen wins F1',
  numbersLabel: '6 DEC IN NUMBERS',
  numbers: [
    { val: '4', label: 'Hamas commanders killed', pin: '1' },
    { val: '$1.6B', label: 'IMF–Ukraine loan accord', pin: '3' },
    { val: '1.5%', label: 'BOJ rate hike signal', pin: '4' },
    { val: '15,000', label: 'at Bondi Beach vigil', pin: '7' },
    { val: '26.6°C', label: 'Shanghai Dec heat record', pin: '8' },
    { val: '22.57s', label: 'Douglass 50m free WR', pin: '11' },
  ],
  dateAudit:
    'Excluded (earlier days): Nidal Hasan execution (5 Dec) · Fujian tunnel fire (4–5 Dec) · Barrick Reko Diq halt (5 Dec) · Sanaa fuel strikes (5 Dec) · Europa Clipper flyby (3 Dec) · UAE Sudan Quad exit (2 Dec).',
};

// 11 Illustrated Feature Stories (plus Robinson Vector World Atlas = 12 vector scenes)
export const STORIES = [
  // --- TOP 3 HERO STORIES ---
  {
    id: 1,
    tier: 'hero',
    slot: 'hero',
    region: 'GAZA CITY & JERUSALEM',
    beat: 'MIDDLE EAST · WAR & POLITICS',
    accent: '#B42820',
    certainty: 'CONFIRMED',
    headline: 'Israeli strike kills Hamas military chief as coalition deadline hits',
    deck: 'Pre-dawn Gaza City airstrike kills al-Qassam wing head Nafiz Sobaih & 3 senior figures. In Israel, six MKs join Gadi Eisenkot’s Yashar party before his midnight coalition deadline.',
    why: 'Escalates Gaza fighting on the exact day Israel’s opposition tries to unseat Netanyahu.',
    source: 'Sun 6 Dec · AP · IDF · Hamas · Xinhua',
    mapPins: [{ num: '1', lon: 34.8, lat: 31.5, color: '#B42820' }],
  },
  {
    id: 2,
    tier: 'hero',
    slot: 'gulf',
    region: 'RIYADH & HORMUZ',
    beat: 'GULF · SECURITY & ENERGY',
    accent: '#C45318',
    certainty: 'CONFIRMED',
    headline: 'Drone hits Riyadh’s Faisaliah Tower; Iran claims Hormuz mine hit',
    deck: 'A low-flying drone sparks a fireball on Riyadh’s landmark skyscraper after Houthi threats; no injuries reported. Separately, Iran’s IRGC claims an oil tanker hit a naval mine east of Hormuz.',
    why: 'Widens Gulf air and maritime threats just as the 24th Doha Forum wraps up.',
    source: 'Sun 6 Dec · Reuters · Saudi Gazette · ANI',
    mapPins: [{ num: '2', lon: 49.5, lat: 24.8, color: '#C45318' }],
  },
  {
    id: 3,
    tier: 'hero',
    slot: 'ukraine',
    region: 'KYIV · IMF',
    beat: 'EUROPE · WAR & ECONOMY',
    accent: '#1D4C7A',
    certainty: 'OFFICIAL',
    headline: 'IMF and Ukraine seal $1.6B wartime loan agreement',
    deck: 'IMF staff and Ukrainian officials reach a staff-level deal clearing the 2nd & 3rd reviews of the $8.1B Extended Fund Facility, pending board approval and donor assurances.',
    why: 'Anchors Kyiv’s wartime state budget amid Russian winter infrastructure strikes.',
    source: 'Sun 6 Dec · IMF · Kyiv Independent',
    mapPins: [{ num: '3', lon: 31.0, lat: 49.5, color: '#1D4C7A' }],
  },

  // --- 8 ILLUSTRATED SECONDARY STORIES (2 ROWS x 4 CARDS, 8 DISTINCT GLOBAL BEATS) ---
  {
    id: 4,
    tier: 'mid',
    slot: 'boj',
    region: 'TOKYO · BOJ',
    beat: 'CENTRAL BANKS',
    accent: '#8C2A3C',
    certainty: 'REPORTED',
    headline: 'Bank of Japan signals rate hike to 1.5%',
    deck: 'BOJ informs government of Dec 17–18 rise amid sticky inflation and weak yen.',
    source: 'Sun 6 Dec · Kyodo News',
    mapPins: [{ num: '4', lon: 139.7, lat: 35.7, color: '#8C2A3C' }],
  },
  {
    id: 5,
    tier: 'mid',
    slot: 'congo',
    region: 'EASTERN DR CONGO',
    beat: 'GLOBAL HEALTH',
    accent: '#166349',
    certainty: 'OFFICIAL',
    headline: 'Fighting imperils Congo Ebola containment',
    deck: 'WHO chief Tedros warns North Kivu & Ituri clashes block aid after 2 logistics staff die.',
    source: 'Sun 6 Dec · WHO · UN News',
    mapPins: [{ num: '5', lon: 29.2, lat: 0.5, color: '#166349' }],
  },
  {
    id: 6,
    tier: 'mid',
    slot: 'americas',
    region: 'WASHINGTON & BRASÍLIA',
    beat: 'AMERICAS · LAW',
    accent: '#23446E',
    certainty: 'CONFIRMED',
    headline: 'Schumer exits ’28; Brazil backs sentencing law',
    deck: 'Senate Democratic leader won’t run in 2028; Brazil STF majority allows shorter coup terms.',
    source: 'Sun 6 Dec · Guardian · Reuters',
    mapPins: [
      { num: '6', lon: -77.0, lat: 38.9, color: '#23446E' },
      { num: '6', lon: -47.9, lat: -15.8, color: '#23446E' },
    ],
  },
  {
    id: 7,
    tier: 'mid',
    slot: 'bondi',
    region: 'SYDNEY',
    beat: 'OCEANIA · SOCIETY',
    accent: '#9E5A14',
    certainty: 'CONFIRMED',
    headline: '15,000 gather at Bondi candlelight vigil',
    deck: 'Crowds & PM Albanese honor victims ahead of 1st anniversary of 2025 Hanukkah shooting.',
    source: 'Sun 6 Dec · Guardian · Times of Israel',
    mapPins: [{ num: '7', lon: 151.2, lat: -33.9, color: '#9E5A14' }],
  },
  {
    id: 8,
    tier: 'bot',
    slot: 'chinaClimate',
    region: 'SHANGHAI & BEIJING',
    beat: 'CLIMATE · WEATHER',
    accent: '#B84A1A',
    certainty: 'CONFIRMED',
    headline: 'Record 26.6°C in Shanghai; Beijing snows',
    deck: 'Shanghai smashes 1921 Dec heat high for a 2nd day while winter’s first snow hits Beijing.',
    source: 'Sun 6 Dec · China Daily · Global Times',
    mapPins: [{ num: '8', lon: 121.5, lat: 31.2, color: '#B84A1A' }],
  },
  {
    id: 9,
    tier: 'bot',
    slot: 'transnet',
    region: 'SOUTH AFRICA',
    beat: 'CYBER & TRADE',
    accent: '#B05B12',
    certainty: 'OFFICIAL',
    headline: 'Transnet declares cyber force majeure',
    deck: 'State operator isolates NAVIS across 5 container terminals after malware; core data safe.',
    source: 'Sun 6 Dec · Transnet · SABC',
    mapPins: [{ num: '9', lon: 28.0, lat: -29.8, color: '#B05B12' }],
  },
  {
    id: 10,
    tier: 'bot',
    slot: 'ai',
    region: 'LONDON · AI',
    beat: 'AI & TECH SAFETY',
    accent: '#363E7A',
    certainty: 'CONFIRMED',
    headline: 'Jaan Tallinn calls for AI training pause',
    deck: 'Skype co-founder & Anthropic backer warns BBC Sunday of frontier-AI existential risk.',
    source: 'Sun 6 Dec · BBC Sunday · ITV',
    mapPins: [{ num: '10', lon: -0.1, lat: 51.5, color: '#363E7A' }],
  },
  {
    id: 11,
    tier: 'bot',
    slot: 'sport',
    region: 'ABU DHABI & BEIJING',
    beat: 'GLOBAL SPORT',
    accent: '#7D224E',
    certainty: 'OFFICIAL',
    headline: 'Verstappen wins F1; 22.57s WR for Douglass',
    deck: 'Red Bull star passes Piastri on Lap 57; Douglass swims 22.57s 50m free WR (8 golds).',
    source: 'Sun 6 Dec · Formula 1 · World Aquatics',
    mapPins: [{ num: '11', lon: 116.4, lat: 39.9, color: '#7D224E' }],
  },
];

// Subtle secondary Atlas dots for dispatches #12..#33 (true 6-continent density!)
export const SECONDARY_DOTS = [
  { dot: true, lon: 127.0, lat: 37.6, color: '#184A7E' },  // Seoul
  { dot: true, lon: 67.0, lat: 29.0, color: '#6C3A7C' },   // Pakistan–India
  { dot: true, lon: 25.3, lat: 54.7, color: '#184A7E' },   // Lithuania
  { dot: true, lon: -94.5, lat: 36.2, color: '#184A7E' },  // Arkansas
  { dot: true, lon: -99.1, lat: 19.4, color: '#A85E12' },  // Mexico City
  { dot: true, lon: 108.0, lat: 53.5, color: '#184A7E' },  // Lake Baikal
  { dot: true, lon: 18.1, lat: 59.3, color: '#184A7E' },   // Stockholm Nobel
  { dot: true, lon: 24.9, lat: 60.2, color: '#184A7E' },   // Helsinki
  { dot: true, lon: 24.9, lat: 12.0, color: '#6C3A7C' },   // Sudan Nyala
  { dot: true, lon: -16.6, lat: 13.4, color: '#184A7E' },  // The Gambia
  { dot: true, lon: 77.6, lat: 34.2, color: '#184A7E' },   // India Ladakh
  { dot: true, lon: 78.5, lat: 17.4, color: '#184A7E' },   // India Telangana
  { dot: true, lon: 31.2, lat: 30.0, color: '#184A7E' },   // Egypt
  { dot: true, lon: 112.6, lat: -7.9, color: '#1A6B4A' },  // Indonesia East Java
  { dot: true, lon: 103.8, lat: 1.3, color: '#184A7E' },   // Singapore
  { dot: true, lon: 58.4, lat: 23.6, color: '#184A7E' },   // Oman
  { dot: true, lon: -73.6, lat: 45.5, color: '#184A7E' },  // Canada Montreal
  { dot: true, lon: -58.4, lat: -34.6, color: '#184A7E' }, // Argentina
];

// 22 Spacious, Crisp Single-Line Sourced Dispatches (#12..#33) -> 33 Total Distinct Verified Dec 6 Stories!
export const INDEX_LEFT = [
  { num: 12, cert: 'OFFICIAL', loc: 'Seoul', text: 'Pres. Lee returns home to Blue House after 1,672 days', src: 'Pres. Office' },
  { num: 13, cert: 'CLAIM', loc: 'Pakistan–India', text: 'Islamabad blames India on Reko Diq; Delhi denies', src: 'The Hindu' },
  { num: 14, cert: 'OFFICIAL', loc: 'Lithuania', text: 'French FM rejects Kremlin Kaliningrad claim', src: 'FM Barrot' },
  { num: 15, cert: 'OFFICIAL', loc: 'UK Channel', text: '823 arrivals in 13 boats hit 2026 daily high', src: 'Home Office' },
  { num: 16, cert: 'CONFIRMED', loc: 'Kyiv · UK', text: 'Zelenskyy visits RAF pilots; Zaporizhzhia hit', src: 'ITV · Kyiv Ind.' },
  { num: 17, cert: 'OFFICIAL', loc: 'Arkansas', text: 'Overnight Siloam Springs tornado sparks emergency', src: 'Gov. Sanders' },
  { num: 18, cert: 'REPORTED', loc: 'Mexico City', text: 'Marea Mexicana marches defend INE autonomy', src: 'La Jornada' },
  { num: 19, cert: 'OFFICIAL', loc: 'Washington', text: 'AG Blanche: no Nvidia crime; smugglers probed', src: 'DOJ · ABC' },
  { num: 20, cert: 'OFFICIAL', loc: 'Siberia', text: 'M6.0 quake hits Lake Baikal 06:43 UTC; safe', src: 'EMSC · AA' },
  { num: 21, cert: 'OFFICIAL', loc: 'Stockholm', text: 'Nobel Week opens; 2026 laureates sign chairs', src: 'Nobel Museum' },
  { num: 22, cert: 'OFFICIAL', loc: 'Helsinki', text: 'Finland marks 109th Independence Day gala', src: 'President.fi' },
];

export const INDEX_RIGHT = [
  { num: 23, cert: 'CLAIM', loc: 'Sudan', text: 'Army says drone hit RSF Il-76 jet at Nyala', src: 'Defence Blog' },
  { num: 24, cert: 'OFFICIAL', loc: 'The Gambia', text: 'Pres. Barrow leads early IEC election count', src: 'IEC · Al Jazeera' },
  { num: 25, cert: 'OFFICIAL', loc: 'India · Ladakh', text: 'Congress wins 50 of 97 hill seats, ending BJP', src: 'LAHDC · Hindu' },
  { num: 26, cert: 'OFFICIAL', loc: 'India · Health', text: 'Telangana issues Nipah alert; ICMR team sent', src: 'State · ANI' },
  { num: 27, cert: 'OFFICIAL', loc: 'Saudi–Yemen', text: 'Coalition intercepts Houthi drones over Riyadh', src: 'Coalition · Gaz.' },
  { num: 28, cert: 'REPORTED', loc: 'Doha Forum', text: 'Iran FM Araghchi warns regional crisis may grow', src: 'Doha News' },
  { num: 29, cert: 'OFFICIAL', loc: 'Egypt', text: 'Sisi eyes 69.5% debt goal; Cairo hosts GCTF', src: 'SIS · EU' },
  { num: 30, cert: 'CONFIRMED', loc: 'Indonesia', text: 'East Java Singosari Market collapse kills 2', src: 'Straits · Kompas' },
  { num: 31, cert: 'OFFICIAL', loc: 'Singapore–Oman', text: 'Pres. Tharman starts Oman visit; 7 pacts signed', src: 'MFA Singapore' },
  { num: 32, cert: 'OFFICIAL', loc: 'Canada', text: 'Carney & GG Arbour mark 37th Polytechnique', src: 'PMO Canada' },
  { num: 33, cert: 'OFFICIAL', loc: 'Cape Town', text: 'Argentina beats S. Africa 24–17 in SVNS final', src: 'SVNS · Rugby' },
];
