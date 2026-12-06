// Verified world news dataset for Sunday, 6 December 2026.
// Every item reflects events that occurred or were first reported on 6 Dec 2026.

export const EDITION = {
  masthead: 'THE WORLD IN ONE DAY',
  dateBanner: 'SUNDAY · 6 DECEMBER 2026',
  kickerLeft: 'GLOBAL EDITION · 6 CONTINENTS',
  kickerRight: 'VOL. 2026 · NO. 340',
  tickerPrefix: 'MORE · 6 DEC',
  tickerItems: [
    {
      region: 'LAKE BAIKAL',
      text: 'M6.0 quake strikes Siberia (no injuries)',
    },
    {
      region: 'SUDAN',
      text: 'Army claims RSF Il-76 jet hit at Nyala',
    },
    {
      region: 'THE GAMBIA',
      text: 'Early count: Pres. Barrow leads 9 of 12 seats',
    },
  ],
};

export const STORIES = [
  {
    id: 1,
    slot: 'lead',
    region: 'GAZA & ISRAEL',
    beat: 'MIDDLE EAST · CONFLICT & POLITICS',
    accent: '#B82E25',
    headline: 'Israeli Strike Kills Hamas Military Chief; Coalition Deadline Hits Midnight',
    deck: 'Israel & Hamas confirm an overnight Gaza City airstrike killed commander Nafiz Sobaih. Opposition leader Gadi Eisenkot faces a midnight mandate deadline to form a coalition and unseat Netanyahu.',
    mapPins: [{ num: '1', lon: 34.8, lat: 31.5, color: '#B82E25' }],
  },
  {
    id: 2,
    slot: 'gulf',
    region: 'HORMUZ & DOHA',
    beat: 'ENERGY & DIPLOMACY',
    accent: '#1A535C',
    headline: 'Iran Claims Hormuz Tanker Mine; Doha Forum Closes',
    deck: 'Tehran reports an oil tanker ablaze east of the strait (unverified). At Doha Forum Day 2, Russia’s Lavrov rules out Ukraine NATO entry as Gulf–Iran talks meet.',
    mapPins: [{ num: '2', lon: 56.2, lat: 26.2, color: '#1A535C' }],
  },
  {
    id: 3,
    slot: 'mid1',
    region: 'PAKISTAN',
    beat: 'SOUTH ASIA · ECONOMY',
    accent: '#B86A1B',
    headline: 'Barrick Halts Reko Diq Mine',
    deck: 'Canadian miner suspends Balochistan copper-gold project after militant camp attack kills 8 staff & contractors.',
    mapPins: [{ num: '3', lon: 62.1, lat: 29.1, color: '#B86A1B' }],
  },
  {
    id: 4,
    slot: 'mid2',
    region: 'LONDON · BBC',
    beat: 'EUROPE · AI & TECH',
    accent: '#1C3557',
    headline: 'Jaan Tallinn Urges AI Halt',
    deck: 'Skype co-founder & Anthropic investor warns on BBC Sunday of existential risks, calling for a global training moratorium.',
    mapPins: [{ num: '4', lon: -0.1, lat: 51.5, color: '#1C3557' }],
  },
  {
    id: 5,
    slot: 'mid3',
    region: 'EASTERN DR CONGO',
    beat: 'AFRICA · GLOBAL HEALTH',
    accent: '#1E6B4B',
    headline: 'Fighting Imperils Ebola Effort',
    deck: 'WHO chief Tedros warns North Kivu & Ituri conflict threatens Bundibugyo containment after 2 aid workers are killed.',
    mapPins: [{ num: '5', lon: 29.2, lat: 0.5, color: '#1E6B4B' }],
  },
  {
    id: 6,
    slot: 'bot1',
    region: 'USA & BRAZIL',
    beat: 'AMERICAS · POLITICS',
    accent: '#2B4C7E',
    headline: 'Schumer Exits ’28; Lula Surgery',
    deck: 'U.S. Senate Democrat leader won’t run in 2028. In São Paulo, Brazil’s Pres. Lula (81) completes skin-lesion surgery.',
    mapPins: [
      { num: '6', lon: -77.0, lat: 38.9, color: '#2B4C7E' },
      { num: '6', lon: -46.6, lat: -23.5, color: '#2B4C7E' },
    ],
  },
  {
    id: 7,
    slot: 'bot2',
    region: 'SYDNEY',
    beat: 'OCEANIA · SOCIETY',
    accent: '#9C5A16',
    headline: '15,000 Hold Bondi Beach Vigil',
    deck: 'Crowds & PM Albanese honor victims ahead of 1st anniversary of the 2025 Hanukkah mass shooting.',
    mapPins: [{ num: '7', lon: 151.2, lat: -33.9, color: '#9C5A16' }],
  },
  {
    id: 8,
    slot: 'bot3',
    region: 'ABU DHABI & BEIJING',
    beat: 'GLOBAL SPORT',
    accent: '#8E2A54',
    headline: 'Piastri Wins F1; Swim WRs Fall',
    deck: 'McLaren 1–2 caps Abu Dhabi GP (champ Antonelli P5). Douglass (22.57s) & U.S. medley relay set Beijing 25m records.',
    mapPins: [
      { num: '8', lon: 116.4, lat: 39.9, color: '#8E2A54' },
    ],
  },
];
