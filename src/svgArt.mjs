// Bespoke editorial print vector SVG illustration engine for Sunday, 6 December 2026 (Edition v8).
// Renders 11 razor-sharp architectural/editorial vector scenes + sunlit Robinson Vector World Atlas
// with exact 1:1 CSS aspect ratios, zero blur, zero external assets, and high 300px legibility.

const LANDMASSES = [
  // North & Central America
  [[-166,65],[-161,70],[-150,71],[-136,69],[-124,70],[-110,68],[-95,69],[-84,65],[-76,62],[-65,59],[-56,52],[-60,46],[-65,44],[-70,42],[-74,39],[-76,35],[-81,31],[-80,25],[-82,26],[-84,30],[-89,29],[-95,29],[-97,26],[-96,20],[-91,19],[-88,21],[-87,17],[-83,15],[-83,10],[-78,8],[-80,8],[-85,11],[-88,13],[-93,15],[-101,17],[-105,20],[-108,24],[-112,29],[-114,31],[-110,23],[-112,26],[-117,32],[-121,35],[-124,41],[-124,48],[-129,53],[-136,58],[-147,61],[-156,57],[-163,55],[-166,60]],
  [[-80,72],[-68,70],[-64,64],[-74,65],[-82,69]],
  [[-84,22],[-75,20],[-76,22],[-82,23]],
  [[-50,60],[-42,61],[-35,66],[-21,71],[-18,76],[-36,76],[-54,75],[-59,71],[-53,64]],
  // South America
  [[-78,9],[-75,11],[-71,12],[-64,10],[-58,7],[-50,1],[-42,-3],[-35,-6],[-35,-10],[-39,-15],[-40,-22],[-46,-24],[-49,-28],[-53,-34],[-58,-38],[-64,-41],[-66,-46],[-69,-53],[-73,-54],[-75,-47],[-73,-39],[-71,-30],[-70,-18],[-77,-12],[-81,-5],[-80,1],[-77,5]],
  // Europe + Asia
  [[-9,37],[-9,43],[-2,43],[-4,48],[2,51],[7,53],[9,57],[11,56],[14,54],[20,55],[24,59],[28,60],[21,63],[16,60],[11,59],[5,61],[10,64],[18,69],[28,71],[41,67],[52,68],[64,70],[74,72],[88,73],[104,76],[122,73],[142,72],[162,69],[178,66],[170,60],[160,56],[156,51],[142,54],[136,45],[130,40],[129,35],[126,35],[125,39],[121,40],[119,35],[122,31],[120,25],[114,22],[108,20],[109,13],[105,9],[101,13],[103,2],[99,8],[97,16],[92,21],[87,22],[82,16],[78,8],[74,15],[72,22],[68,24],[62,25],[57,25.5],[56,26.8],[52,29.5],[48,30],[50,26],[56,24],[59,22],[54,17],[45,13],[43,13],[39,21],[35,28],[34.5,31.3],[35.8,36.2],[30,36.5],[26,38],[26,41],[23,37.5],[20,40],[15,45],[13,45],[16,41],[18,40],[15,38],[13,41],[9,44],[5,43],[1,41],[-2,37],[-6,36]],
  [[-5.5,50],[1.5,51],[1.6,53],[-1,55.5],[-2,58.2],[-5.5,58],[-5,54.5],[-4,51.5]],
  [[-10,51.8],[-6,52.2],[-6,55.2],[-9.5,54.5]],
  [[-23,64],[-14,64.5],[-15,66.2],[-23,66]],
  [[130,31.5],[132,33.5],[136,34.5],[140.5,36],[141.5,41],[144.5,43.5],[141,44.8],[139.5,38.5],[135,35.8],[131,34]],
  [[120.5,22],[122,25],[121,25],[120,23]],
  [[120,18],[123,14],[126,8],[123,7],[120,13]],
  // Africa
  [[-17,15],[-16,21],[-12,28],[-6,35.5],[3,36.8],[10.5,37],[11.5,33],[16,31],[20,32.5],[26,31.5],[32.5,31.2],[34,27],[38,21],[43,12],[51,11.5],[48,5],[41,-2],[40,-11],[35,-20],[33,-26],[28,-33],[20,-34.8],[18,-33],[15,-26],[12,-16],[12,-6],[9,3],[5,4.5],[0,5.5],[-8,4.5],[-14,9],[-17,13]],
  [[44,-25.2],[47,-25],[49.8,-15],[49,-12.5],[46,-16]],
  [[80,9.5],[81.8,7.5],[80.5,6],[79.8,7.5]],
  [[95.5,5.5],[100,1],[105.5,-5.8],[104,-5.5],[98,1.5]],
  [[106,-6.5],[114.5,-8.3],[114,-7.2],[106.5,-5.9]],
  [[109,1.5],[116,6.8],[118.5,4.5],[116.5,-3.5],[111,-3]],
  [[132,-2],[141,-3],[150,-10],[147,-9.5],[139,-6],[133,-4]],
  // Australia & New Zealand
  [[114,-22],[122,-17.5],[129,-14],[132,-11.5],[136.5,-12.5],[136,-15.5],[141,-16.5],[142.5,-11],[146,-18],[151,-24],[153.5,-28],[150.5,-36.5],[145,-38.5],[139,-36],[135,-34.5],[129,-31.8],[122,-34],[115,-34.3],[113.5,-26]],
  [[145,-41],[148,-41],[147,-43.5],[145.5,-43]],
  [[173,-35],[178,-37.5],[175,-41.2],[173.5,-39]],
  [[173,-41.5],[171,-45],[167,-46.2],[168,-44],[171.5,-41.5]],
];

function f(n) {
  return Number(n.toFixed(1));
}

export function renderWorldMapSvg(allPins) {
  const w = 640;
  const h = 390;
  function proj(lon, lat) {
    const latRad = (lat * Math.PI) / 180;
    const shrink = 0.84 + 0.16 * Math.cos(latRad * 1.15);
    const nx = ((lon - 6) / 180) * shrink;
    const x = w * 0.5 + nx * (w * 0.475);
    const ny = (75 - lat) / 131;
    const y = 14 + ny * (h - 28);
    return [x, y];
  }

  // Graticule paths
  const latLines = [-30, 0, 30, 60].map((lat) => {
    const pts = [];
    for (let lon = -180; lon <= 180; lon += 12) {
      const [x, y] = proj(lon, lat);
      pts.push(`${f(x)},${f(y)}`);
    }
    return `<polyline fill="none" stroke="${lat === 0 ? '#5C84A0' : '#7CA2BC'}" stroke-opacity="${lat === 0 ? '0.42' : '0.28'}" stroke-width="${lat === 0 ? '1.6' : '1.0'}" ${lat === 0 ? '' : 'stroke-dasharray="5 6"'} points="${pts.join(' ')}"/>`;
  });
  const lonLines = [-120, -60, 0, 60, 120].map((lon) => {
    const pts = [];
    for (let lat = -56; lat <= 75; lat += 8) {
      const [x, y] = proj(lon, lat);
      pts.push(`${f(x)},${f(y)}`);
    }
    return `<polyline fill="none" stroke="#7CA2BC" stroke-opacity="0.26" stroke-width="1.0" stroke-dasharray="4 6" points="${pts.join(' ')}"/>`;
  });

  const landPaths = LANDMASSES.map((poly) => {
    const d = poly
      .map(([lon, lat], i) => {
        const [x, y] = proj(lon, lat);
        return `${i === 0 ? 'M' : 'L'}${f(x)},${f(y)}`;
      })
      .join(' ') + ' Z';
    return d;
  });

  // Secondary dispatch dots (#12..#33)
  const dotsSvg = allPins
    .filter((p) => p.dot)
    .map((d) => {
      const [dx, dy] = proj(d.lon, d.lat);
      return `<circle cx="${f(dx)}" cy="${f(dy)}" r="5.5" fill="${d.color}" stroke="#FCF8EE" stroke-width="1.8"/>`;
    })
    .join('');

  // Numbered pins 1..11 with guaranteed zero-overlap pairwise separation
  const nudges = {
    '1': [-10, 6],
    '2': [14, 22],
    '3': [12, -8],
    '4': [24, 6],
    '8': [-6, 18],
    '10': [-14, -10],
    '11': [-24, -16],
  };
  const numbered = allPins
    .filter((p) => !p.dot)
    .map((p) => {
      let [px, py] = proj(p.lon, p.lat);
      const n = nudges[p.num];
      if (n) {
        px += n[0];
        py += n[1];
      }
      return { ...p, px, py };
    });

  for (let iter = 0; iter < 18; iter++) {
    for (let i = 0; i < numbered.length; i++) {
      for (let j = i + 1; j < numbered.length; j++) {
        const dx = numbered[j].px - numbered[i].px;
        const dy = numbered[j].py - numbered[i].py;
        const dist = Math.hypot(dx, dy) || 0.01;
        const minD = 46;
        if (dist < minD) {
          const push = (minD - dist) * 0.52;
          const ux = dx / dist;
          const uy = dy / dist;
          numbered[i].px -= ux * push;
          numbered[i].py -= uy * push;
          numbered[j].px += ux * push;
          numbered[j].py += uy * push;
        }
      }
    }
  }

  const pinsSvg = numbered
    .sort((a, b) => Number(b.num) - Number(a.num))
    .map(
      (p) => `
      <g>
        <circle cx="${f(p.px)}" cy="${f(p.py)}" r="22" fill="${p.color}" fill-opacity="0.22"/>
        <circle cx="${f(p.px)}" cy="${f(p.py)}" r="17.5" fill="${p.color}" stroke="#FCF8EE" stroke-width="3"/>
        <text x="${f(p.px)}" y="${f(p.py + 7)}" text-anchor="middle" fill="#FCF8EE" font-family="Bahnschrift, Arial Narrow, Arial, sans-serif" font-size="20.5" font-weight="700">${p.num}</text>
      </g>`
    )
    .join('');

  return `<svg data-art="map" viewBox="0 0 ${w} ${h}" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="oceanG" cx="48%" cy="46%" r="64%">
        <stop offset="0%" stop-color="#E6F2F9"/>
        <stop offset="65%" stop-color="#C5E0EE"/>
        <stop offset="100%" stop-color="#A3C7DC"/>
      </radialGradient>
      <linearGradient id="landG" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#F2E9D4"/>
        <stop offset="50%" stop-color="#F6EEDB"/>
        <stop offset="100%" stop-color="#E4D7B9"/>
      </linearGradient>
    </defs>
    <rect width="${w}" height="${h}" fill="url(#oceanG)"/>
    ${latLines.join('')}
    ${lonLines.join('')}
    <g fill="none" stroke="#ECF7FC" stroke-width="6.5" stroke-linejoin="round" stroke-opacity="0.72">
      ${landPaths.map((d) => `<path d="${d}"/>`).join('')}
    </g>
    <g fill="url(#landG)" stroke="#85775B" stroke-width="1.5" stroke-linejoin="round">
      ${landPaths.map((d) => `<path d="${d}"/>`).join('')}
    </g>
    <!-- Vintage compass rose -->
    <g transform="translate(68,312)" opacity="0.52">
      <circle r="19" fill="none" stroke="#426680" stroke-width="1.5"/>
      <polygon points="0,-25 4,0 0,-4 -4,0" fill="#2E5470"/>
      <polygon points="0,25 4,0 0,4 -4,0" fill="#4C7490"/>
      <polygon points="25,0 0,4 4,0 0,-4" fill="#4C7490"/>
      <polygon points="-25,0 0,4 -4,0 0,-4" fill="#2E5470"/>
    </g>
    ${dotsSvg}
    ${pinsSvg}
  </svg>`;
}

// =========================================================================
// 11 BESPOKE EDITORIAL VECTOR SCENES (EXACT 1:1 ASPECT, ZERO BAR OCCLUSION)
// =========================================================================

const SCENES = {
  // 1. GAZA SUNRISE STRIKE + JERUSALEM KNESSET 11:55 DEADLINE CLOCK (328x112)
  hero: () => `<svg data-art="hero" viewBox="0 0 328 112" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="hSkyL" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#284166"/>
        <stop offset="38%" stop-color="#9A534E"/>
        <stop offset="72%" stop-color="#E68F4A"/>
        <stop offset="100%" stop-color="#FCE09E"/>
      </linearGradient>
      <linearGradient id="hSkyR" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#112748"/>
        <stop offset="60%" stop-color="#1F4A7E"/>
        <stop offset="100%" stop-color="#487DAE"/>
      </linearGradient>
      <linearGradient id="hGold" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#FDE5A0"/>
        <stop offset="50%" stop-color="#C89130"/>
        <stop offset="100%" stop-color="#7B5314"/>
      </linearGradient>
      <radialGradient id="hBlast" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#FFF7D0"/>
        <stop offset="45%" stop-color="#FF9C3A" stop-opacity="0.9"/>
        <stop offset="100%" stop-color="#C4301C" stop-opacity="0"/>
      </radialGradient>
      <clipPath id="hClipL"><polygon points="0,0 202,0 184,112 0,112"/></clipPath>
      <clipPath id="hClipR"><polygon points="202,0 328,0 328,112 184,112"/></clipPath>
    </defs>
    <!-- LEFT: Gaza sunrise & strike -->
    <g clip-path="url(#hClipL)">
      <rect width="206" height="112" fill="url(#hSkyL)"/>
      <circle cx="44" cy="78" r="34" fill="#FFF1BD" fill-opacity="0.32"/>
      <!-- Sculpted organic woodblock editorial smoke plume -->
      <path d="M112,82 C104,74 102,64 104,55 C94,48 92,35 96,24 C86,16 84,5 88,-2 H122 C126,9 124,20 119,30 C128,39 130,52 124,63 C129,70 127,78 122,82 Z" fill="#3B2E36" fill-opacity="0.78"/>
      <path d="M116,80 C112,70 112,60 116,52 C110,43 110,31 114,22 C110,13 111,4 114,-2 H120 C123,8 121,19 117,29 C125,38 126,50 121,61 C125,68 123,76 119,80 Z" fill="#C9744E" fill-opacity="0.34"/>
      <circle cx="117" cy="78" r="20" fill="url(#hBlast)"/>
      <!-- Terraced Mediterranean skyline -->
      <path d="M0,100 V66 H20 V56 H42 V70 H64 V52 H88 V68 H114 V60 H138 V72 H164 V58 H192 V100 Z" fill="#5B373D"/>
      <!-- Foreground dark cityscape + mosque dome & minaret -->
      <path d="M0,100 V74 H24 V68 H44 V78 H74 V72 H98 V80 H136 V70 H162 V78 H192 V100 Z" fill="#231926"/>
      <rect x="46" y="70" width="22" height="30" fill="#1D1520"/>
      <path d="M48,70 A9,9 0 0 1 66,70 Z" fill="#1D1520"/>
      <rect x="70" y="46" width="4.5" height="54" fill="#1D1520"/>
      <polygon points="69.5,46 72.25,35 75,46" fill="#1D1520"/>
      <!-- Mediterranean sea + golden reflection -->
      <rect x="0" y="98" width="206" height="14" fill="#1D4E6B"/>
      <rect x="88" y="101" width="54" height="2" rx="1" fill="#F9BE62" fill-opacity="0.85"/>
      <rect x="98" y="105" width="36" height="2" rx="1" fill="#FFE69A" fill-opacity="0.75"/>
      <rect x="106" y="108.5" width="22" height="1.5" rx="0.7" fill="#F7A048" fill-opacity="0.7"/>
    </g>
    <!-- RIGHT: Jerusalem twilight + crisp cream 11:55 deadline clock + Knesset -->
    <g clip-path="url(#hClipR)">
      <rect x="180" y="0" width="148" height="112" fill="url(#hSkyR)"/>
      <!-- Iconic 11:55 countdown clock -->
      <circle cx="262" cy="40" r="30.5" fill="url(#hGold)"/>
      <circle cx="262" cy="40" r="27.2" fill="#FCF6E6" stroke="#8F631D" stroke-width="0.9"/>
      <!-- Crimson 11:55 -> 12:00 5-minute wedge -->
      <path d="M262,40 L249.2,17.8 A25.6,25.6 0 0 1 262,14.4 Z" fill="#D43025" fill-opacity="0.84"/>
      <!-- Hour ticks -->
      ${Array.from({ length: 12 }, (_, i) => {
        const a = (i * Math.PI) / 6 - Math.PI / 2;
        const r1 = i % 3 === 0 ? 20.5 : 23;
        const r2 = 25.4;
        return `<line x1="${f(262 + Math.cos(a) * r1)}" y1="${f(40 + Math.sin(a) * r1)}" x2="${f(262 + Math.cos(a) * r2)}" y2="${f(40 + Math.sin(a) * r2)}" stroke="#16253C" stroke-width="${i % 3 === 0 ? 2.1 : 1.0}" stroke-linecap="round"/>`;
      }).join('')}
      <!-- Clock hands at 11:55 -->
      <line x1="262" y1="40" x2="260.5" y2="23.5" stroke="#111E32" stroke-width="2.7" stroke-linecap="round"/>
      <line x1="262" y1="40" x2="251.5" y2="21.5" stroke="#C8281E" stroke-width="2.1" stroke-linecap="round"/>
      <circle cx="262" cy="40" r="3" fill="#B87C1E"/>
      <!-- Sunlit Jerusalem limestone Knesset colonnade -->
      <polygon points="198,76 322,76 325,83 195,83" fill="#F5ECD8" stroke="#A69678" stroke-width="0.8"/>
      <rect x="200" y="83" width="120" height="23" fill="#172A46"/>
      <rect x="204" y="86" width="112" height="17" fill="#F6CE7A" fill-opacity="0.45"/>
      ${Array.from({ length: 9 }, (_, i) => `<rect x="${f(204 + i * 13.5)}" y="83" width="4.2" height="23" fill="#FAF2DF"/>`).join('')}
      <rect x="180" y="106" width="148" height="6" fill="#2E4463"/>
    </g>
    <line x1="202" y1="-2" x2="184" y2="114" stroke="#F8F3E8" stroke-width="2.8"/>
  </svg>`,

  // 2. RIYADH AL FAISALIAH TOWER + HORMUZ TANKER (328x112)
  gulf: () => `<svg data-art="gulf" viewBox="0 0 328 112" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="gSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#27567B"/>
        <stop offset="48%" stop-color="#8A8E98"/>
        <stop offset="78%" stop-color="#E5A462"/>
        <stop offset="100%" stop-color="#FAD9A2"/>
      </linearGradient>
      <linearGradient id="gSea" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#20728A"/>
        <stop offset="100%" stop-color="#0D3548"/>
      </linearGradient>
      <linearGradient id="gTower" x1="0" y1="0" x2="1" y2="0.4">
        <stop offset="0%" stop-color="#7695B8"/>
        <stop offset="55%" stop-color="#354F6E"/>
        <stop offset="100%" stop-color="#7C4432"/>
      </linearGradient>
      <radialGradient id="gOrb" cx="35%" cy="35%" r="65%">
        <stop offset="0%" stop-color="#FFFBE0"/>
        <stop offset="55%" stop-color="#E5A838"/>
        <stop offset="100%" stop-color="#8A5414"/>
      </radialGradient>
      <radialGradient id="gFire" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#FFF8D2"/>
        <stop offset="45%" stop-color="#FF9634" stop-opacity="0.92"/>
        <stop offset="100%" stop-color="#C02E18" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="328" height="78" fill="url(#gSky)"/>
    <!-- Distant Riyadh desert skyline -->
    <path d="M0,78 V56 H16 V44 H30 V52 H46 V38 H62 V78 Z M118,78 V48 H134 V56 H152 V46 H166 V78 Z" fill="#3B4960" fill-opacity="0.78"/>
    <!-- Organic wind-swept smoke plumes -->
    <path d="M107,46 C113,34 125,26 140,21 C152,11 170,5 198,3 C206,3 212,9 208,15 C195,22 178,24 162,29 C146,35 130,40 114,49 Z" fill="#3F373D" fill-opacity="0.68"/>
    <path d="M218,76 C217,64 225,53 235,45 C244,34 257,26 274,23 C280,23 284,29 280,35 C269,43 257,48 247,56 C237,63 231,71 224,78 Z" fill="#3A353C" fill-opacity="0.68"/>
    <!-- Iconic Al Faisaliah Tower -->
    <polygon points="88,10 110,82 66,82" fill="url(#gTower)" stroke="#EBF2F8" stroke-width="1.2"/>
    <line x1="88" y1="10" x2="88" y2="82" stroke="#D5E3F0" stroke-width="0.7" stroke-opacity="0.5"/>
    <line x1="78" y1="44" x2="98" y2="44" stroke="#D5E3F0" stroke-width="0.7" stroke-opacity="0.45"/>
    <line x1="72" y1="62" x2="104" y2="62" stroke="#D5E3F0" stroke-width="0.7" stroke-opacity="0.45"/>
    <line x1="88" y1="2" x2="88" y2="12" stroke="#F8EFE0" stroke-width="1.4"/>
    <circle cx="88" cy="25" r="6" fill="url(#gOrb)" stroke="#4C3312" stroke-width="0.7"/>
    <!-- Drone trajectory & impact fireball -->
    <line x1="152" y1="27" x2="112" y2="44" stroke="#FFE8A8" stroke-width="1.2" stroke-dasharray="4 3"/>
    <circle cx="107" cy="46" r="15" fill="url(#gFire)"/>
    <!-- Persian Gulf water & burning tanker -->
    <rect x="0" y="76" width="328" height="36" fill="url(#gSea)"/>
    <line x1="0" y1="76" x2="328" y2="76" stroke="#DAF2F8" stroke-width="1" stroke-opacity="0.75"/>
    <!-- Oil tanker hull -->
    <polygon points="172,79 258,79 268,84 260,91 176,91" fill="#151E2A"/>
    <rect x="176" y="88" width="84" height="2.6" fill="#C43522"/>
    <rect x="178" y="69" width="16" height="10" fill="#27394F"/>
    <rect x="181" y="64" width="6" height="5" fill="#CE3C26"/>
    <circle cx="220" cy="76" r="12" fill="url(#gFire)"/>
    <!-- Shimmer reflections -->
    <rect x="204" y="95" width="32" height="2" rx="1" fill="#F9AE4E" fill-opacity="0.78"/>
    <rect x="210" y="100" width="22" height="1.8" rx="0.9" fill="#FFE088" fill-opacity="0.65"/>
    <rect x="214" y="104.5" width="14" height="1.5" rx="0.7" fill="#F2943C" fill-opacity="0.55"/>
  </svg>`,

  // 3. KYIV ST. SOPHIA GOLDEN DOMES + IMF $1.6B MEDALLION (328x112)
  ukraine: () => `<svg data-art="ukraine" viewBox="0 0 328 112" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="uSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#27609B"/>
        <stop offset="52%" stop-color="#70ACDA"/>
        <stop offset="86%" stop-color="#D5E8F5"/>
        <stop offset="100%" stop-color="#F6E5BA"/>
      </linearGradient>
      <linearGradient id="uGold" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#FFF5BE"/>
        <stop offset="48%" stop-color="#E5AA30"/>
        <stop offset="100%" stop-color="#966112"/>
      </linearGradient>
      <linearGradient id="uNavy" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#153B6C"/>
        <stop offset="100%" stop-color="#0B2040"/>
      </linearGradient>
    </defs>
    <rect width="328" height="112" fill="url(#uSky)"/>
    <!-- Snow-covered Kyiv hills -->
    <path d="M0,112 V82 Q104,66 208,84 Q276,92 328,78 V112 Z" fill="#E3EFF7" stroke="#8FAEC7" stroke-width="1"/>
    <!-- St. Sophia Cathedral ivory facade -->
    <rect x="44" y="62" width="88" height="50" fill="#F9FBFC" stroke="#6B88A6" stroke-width="1.1"/>
    <rect x="41" y="60" width="94" height="4" fill="#2A517B"/>
    ${[0, 1, 2, 3, 4].map((i) => `<path d="M${52 + i * 16},88 V76 A3.5,3.5 0 0 1 ${59 + i * 16},76 V88 Z" fill="#E8AE36"/>`).join('')}
    <!-- 3 golden onion domes -->
    ${[
      [88, 46, 13, 16],
      [60, 56, 9, 11],
      [116, 56, 9, 11],
    ]
      .map(
        ([cx, by, rw, rh]) => `
      <rect x="${f(cx - rw * 0.78)}" y="${by}" width="${f(rw * 1.56)}" height="${f(62 - by)}" fill="#EEF4F8" stroke="#88A3BC" stroke-width="0.8"/>
      <rect x="${f(cx - 2)}" y="${f(by + 3)}" width="4" height="8" fill="#35587B"/>
      <path d="M${cx},${f(by - rh * 1.32)} C${f(cx + rw * 0.3)},${f(by - rh * 0.85)} ${f(cx + rw * 1.2)},${f(by - rh * 0.4)} ${f(cx + rw * 0.82)},${by} H${f(cx - rw * 0.82)} C${f(cx - rw * 1.2)},${f(by - rh * 0.4)} ${f(cx - rw * 0.3)},${f(by - rh * 0.85)} ${cx},${f(by - rh * 1.32)} Z" fill="url(#uGold)" stroke="#8B5A10" stroke-width="0.9"/>
      <line x1="${cx}" y1="${f(by - rh * 1.32)}" x2="${cx}" y2="${f(by - rh * 1.78)}" stroke="#D69820" stroke-width="1.3"/>
      <line x1="${cx - 3}" y1="${f(by - rh * 1.58)}" x2="${cx + 3}" y2="${f(by - rh * 1.58)}" stroke="#D69820" stroke-width="1.1"/>`
      )
      .join('')}
    <!-- Crisp Circular IMF $1.6B Medallion -->
    <g transform="translate(242,56)">
      <circle r="39" fill="url(#uGold)"/>
      <circle r="36" fill="url(#uNavy)"/>
      <circle r="31.5" fill="none" stroke="#F8D884" stroke-opacity="0.72" stroke-width="1.1"/>
      <text y="-10" text-anchor="middle" fill="#B8D8F5" font-family="Bahnschrift, Arial Narrow, Arial, sans-serif" font-size="11.5" font-weight="700" letter-spacing="1.2">IMF</text>
      <text y="14" text-anchor="middle" fill="#FFF3C4" font-family="Georgia, serif" font-size="24" font-weight="700">$1.6B</text>
    </g>
  </svg>`,

  // 4. TOKYO MT. FUJI + BANK OF JAPAN + 1.5% RATE STEP CHART (244x78)
  boj: () => `<svg data-art="boj" viewBox="0 0 244 78" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="bSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#366EA4"/>
        <stop offset="52%" stop-color="#8BBAD9"/>
        <stop offset="100%" stop-color="#F5D7B2"/>
      </linearGradient>
    </defs>
    <rect width="244" height="78" fill="url(#bSky)"/>
    <!-- Hokusai Mount Fuji -->
    <path d="M-8,62 Q22,46 44,14 H58 Q80,46 116,62 Z" fill="#364E72"/>
    <path d="M44,14 H58 L67,27 L55,23 L51,28 L46,23 L35,27 Z" fill="#FDF8EE"/>
    <!-- Bank of Japan granite facade -->
    <path d="M48,43 A16,10 0 0 1 80,43 Z" fill="#2D7872" stroke="#8AD0C6" stroke-width="0.9"/>
    <rect x="8" y="43" width="112" height="35" fill="#F2EAD9" stroke="#5E5546" stroke-width="0.9"/>
    <polygon points="40,42 64,31 88,42" fill="#FAF5EA" stroke="#6E6454" stroke-width="0.7"/>
    <rect x="14" y="49" width="100" height="29" fill="#223046"/>
    ${Array.from({ length: 8 }, (_, i) => `<rect x="${17 + i * 12.6}" y="48" width="4" height="30" fill="#F4ECDA"/>`).join('')}
    ${Array.from({ length: 7 }, (_, i) => `<rect x="${23 + i * 12.6}" y="55" width="4.5" height="9" fill="#F6CE72"/>`).join('')}
    <!-- Crisp Financial Step-Chart Card -->
    <rect x="130" y="6" width="107" height="66" rx="4" fill="#FCF8EE" stroke="#8C2A3C" stroke-width="1.4"/>
    <text x="137" y="17.5" fill="#742334" font-family="Bahnschrift, Arial Narrow, Arial, sans-serif" font-size="8.2" font-weight="700" letter-spacing="0.4">BOJ RATE · 1.25%→</text>
    <text x="137" y="35.5" fill="#131924" font-family="Georgia, serif" font-size="20.5" font-weight="700">1.5%</text>
    <path d="M137,67 L137,62 H161 V56 H184 V49 H206 V39 H230 V67 Z" fill="#B82824" fill-opacity="0.18"/>
    <polyline fill="none" stroke="#B82824" stroke-width="2.6" stroke-linejoin="round" points="137,62 161,62 161,56 184,56 184,49 206,49 206,39 230,39"/>
    <circle cx="230" cy="39" r="3.4" fill="#B82824"/>
    <circle cx="230" cy="39" r="1.4" fill="#FFF8E8"/>
  </svg>`,

  // 5. EASTERN DR CONGO VIRUNGA + WHO MEDICAL 4x4 + CHECKPOINT (244x78)
  congo: () => `<svg data-art="congo" viewBox="0 0 244 78" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="cSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#4B9182"/>
        <stop offset="55%" stop-color="#96C8B8"/>
        <stop offset="100%" stop-color="#E2EFE8"/>
      </linearGradient>
    </defs>
    <rect width="244" height="78" fill="url(#cSky)"/>
    <!-- Virunga peaks -->
    <polygon points="0,78 0,44 44,22 86,40 132,16 180,38 220,22 244,34 244,78" fill="#2A6D56"/>
    <path d="M0,78 V52 Q74,44 152,52 Q204,46 244,50 V78 Z" fill="#184C3A"/>
    <!-- Red laterite supply road -->
    <path d="M0,66 Q104,54 244,60 V78 H0 Z" fill="#9E5B39"/>
    <!-- Sunlit White WHO Medical 4x4 Ambulance -->
    <g transform="translate(22,29)">
      <ellipse cx="38" cy="37" rx="40" ry="4" fill="#2A160B" fill-opacity="0.34"/>
      <rect x="4" y="0" width="44" height="3" fill="#35444E"/>
      <rect x="0" y="3" width="52" height="28" rx="2.5" fill="#FBF8F0" stroke="#1B252C" stroke-width="1.3"/>
      <polygon points="52,10 68,10 76,20 76,31 52,31" fill="#F3EEE2" stroke="#1B252C" stroke-width="1.3"/>
      <polygon points="55,13 66,13 71,20 55,20" fill="#3A7898"/>
      <rect x="22" y="8" width="8" height="18" fill="#BE2620"/>
      <rect x="17" y="13" width="18" height="8" fill="#BE2620"/>
      <circle cx="15" cy="32" r="7.5" fill="#161A20"/><circle cx="15" cy="32" r="3.2" fill="none" stroke="#CED4DA" stroke-width="1.5"/>
      <circle cx="62" cy="32" r="7.5" fill="#161A20"/><circle cx="62" cy="32" r="3.2" fill="none" stroke="#CED4DA" stroke-width="1.5"/>
    </g>
    <!-- Red-and-white roadblock barrier + warning beacon -->
    <g transform="translate(158,36)">
      <rect x="0" y="0" width="4.5" height="34" fill="#1B222A"/>
      <rect x="54" y="6" width="4" height="28" fill="#1B222A"/>
      <rect x="3" y="9" width="53" height="8" fill="#FFFDF7" stroke="#1B222A" stroke-width="1"/>
      ${[0, 1, 2, 3, 4].map((k) => `<polygon points="${7 + k * 10},9 ${12 + k * 10},9 ${8 + k * 10},17 ${3 + k * 10},17" fill="#C42820"/>`).join('')}
      <circle cx="2.2" cy="-2" r="7" fill="#FF5840" fill-opacity="0.35"/>
      <circle cx="2.2" cy="-2" r="3.2" fill="#E6362A"/>
    </g>
  </svg>`,

  // 6. WASHINGTON CAPITOL DOME + BRASÍLIA NIEMEYER STF SCALES (244x78)
  americas: () => `<svg data-art="americas" viewBox="0 0 244 78" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="aSkyL" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#28609C"/>
        <stop offset="62%" stop-color="#80B6E0"/>
        <stop offset="100%" stop-color="#F2DFC0"/>
      </linearGradient>
      <linearGradient id="aSkyR" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#116C4B"/>
        <stop offset="56%" stop-color="#3CA27B"/>
        <stop offset="100%" stop-color="#F5DD98"/>
      </linearGradient>
    </defs>
    <!-- LEFT: Washington Capitol -->
    <rect x="0" y="0" width="122" height="78" fill="url(#aSkyL)"/>
    <g transform="translate(62,0)">
      <rect x="-1.5" y="6" width="3" height="8" fill="#FFF9EC"/>
      <path d="M-7,17 A7,4 0 0 1 7,17 Z" fill="#FFF9EC"/>
      <rect x="-5.5" y="17" width="11" height="8" fill="#F2EBD9"/>
      <path d="M-26,53 C-25,31 -12,24 0,24 C12,24 25,31 26,53 Z" fill="#FAF6EC" stroke="#7A8CA2" stroke-width="0.9"/>
      <line x1="-14" y1="53" x2="0" y2="24" stroke="#8C9DB2" stroke-width="0.6"/>
      <line x1="0" y1="53" x2="0" y2="24" stroke="#8C9DB2" stroke-width="0.6"/>
      <line x1="14" y1="53" x2="0" y2="24" stroke="#8C9DB2" stroke-width="0.6"/>
      <rect x="-32" y="53" width="64" height="6" fill="#EFE7D5"/>
      <rect x="-46" y="59" width="92" height="19" fill="#1D3354"/>
      ${Array.from({ length: 9 }, (_, i) => `<rect x="${-40 + i * 9.5}" y="61" width="3.5" height="17" fill="#F6F0E0"/>`).join('')}
    </g>
    <rect x="7" y="8" width="27" height="14" rx="2.5" fill="#B82820"/>
    <text x="20.5" y="18.5" text-anchor="middle" fill="#FFF9EE" font-family="Bahnschrift, Arial Narrow, Arial, sans-serif" font-size="10.2" font-weight="700">’28</text>
    <!-- RIGHT: Brasília STF & Scales -->
    <rect x="122" y="0" width="122" height="78" fill="url(#aSkyR)"/>
    <rect x="122" y="58" width="122" height="20" fill="#123A2B"/>
    <rect x="128" y="53" width="110" height="5" fill="#FAF5E8"/>
    ${Array.from({ length: 6 }, (_, i) => {
      const px = 136 + i * 18.5;
      return `<path d="M${px - 6},58 Q${px - 1},68 ${px - 1.5},78 H${px + 1.5} Q${px + 1},68 ${px + 6},58 Z" fill="#FBF6EA"/>`;
    }).join('')}
    <!-- Scales of Justice -->
    <g transform="translate(183,29)" stroke="#FFF2B4" stroke-linecap="round">
      <line x1="0" y1="-16" x2="0" y2="19" stroke-width="2.2"/>
      <line x1="-22" y1="-6" x2="22" y2="-6" stroke-width="2.2"/>
      <line x1="-11" y1="19" x2="11" y2="19" stroke-width="2.2"/>
      <line x1="-22" y1="-6" x2="-30" y2="9" stroke-width="1.1"/><line x1="-22" y1="-6" x2="-14" y2="9" stroke-width="1.1"/>
      <path d="M-30,9 A8,8 0 0 0 -14,9 Z" fill="#FBD462" stroke="none"/>
      <line x1="22" y1="-6" x2="14" y2="9" stroke-width="1.1"/><line x1="22" y1="-6" x2="30" y2="9" stroke-width="1.1"/>
      <path d="M14,9 A8,8 0 0 0 30,9 Z" fill="#FBD462" stroke="none"/>
    </g>
    <line x1="122" y1="0" x2="122" y2="78" stroke="#F8F3E8" stroke-width="2.4"/>
  </svg>`,

  // 7. SYDNEY BONDI BEACH 15,000 CANDLELIGHT VIGIL (244x78)
  bondi: () => `<svg data-art="bondi" viewBox="0 0 244 78" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="boSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#0E2548"/>
        <stop offset="56%" stop-color="#235080"/>
        <stop offset="100%" stop-color="#769FBB"/>
      </linearGradient>
      <radialGradient id="boGlow" cx="50%" cy="80%" r="55%">
        <stop offset="0%" stop-color="#FFD066" stop-opacity="0.72"/>
        <stop offset="60%" stop-color="#EB942E" stop-opacity="0.25"/>
        <stop offset="100%" stop-color="#EB942E" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="244" height="44" fill="url(#boSky)"/>
    <!-- Southern Cross stars -->
    ${[
      [196, 10, 1.8],
      [196, 26, 2.1],
      [186, 17, 1.6],
      [206, 16, 1.5],
      [201, 21, 1.1],
    ]
      .map(
        ([x, y, r]) =>
          `<circle cx="${x}" cy="${y}" r="${r * 3}" fill="#FFF5CC" fill-opacity="0.28"/><circle cx="${x}" cy="${y}" r="${r}" fill="#FFFCE6"/>`
      )
      .join('')}
    <!-- Bondi headlands & pavilion -->
    <polygon points="0,42 0,24 38,30 72,40" fill="#15253B"/>
    <polygon points="244,42 244,22 196,30 164,40" fill="#15253B"/>
    <rect x="6" y="30" width="32" height="10" fill="#213552"/>
    ${[0, 1, 2, 3].map((i) => `<path d="M${10 + i * 7},37 A2.4,2.4 0 0 1 ${14.8 + i * 7},37 Z" fill="#FFD984"/>`).join('')}
    <!-- Pacific crescent bay & surf -->
    <rect x="0" y="36" width="244" height="18" fill="#1A6584"/>
    <path d="M0,51 Q122,38 244,51" fill="none" stroke="#F8F6EE" stroke-width="2.4" stroke-opacity="0.9"/>
    <!-- Crescent beach with glowing sea of candles -->
    <path d="M0,53 Q122,40 244,53 V78 H0 Z" fill="#211E2A"/>
    <rect x="0" y="40" width="244" height="38" fill="url(#boGlow)"/>
    ${Array.from({ length: 42 }, (_, i) => {
      const t = (i + 0.5) / 42;
      const cx = 6 + t * 232;
      const row = i % 3;
      const cy = 58 + row * 6.5 - Math.sin(t * Math.PI) * 8;
      const s = 0.8 + row * 0.2;
      return `<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(4.6 * s)}" fill="#FFC952" fill-opacity="0.34"/><ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(1.2 * s)}" ry="${f(2.4 * s)}" fill="#FFF8CC"/>`;
    }).join('')}
  </svg>`,

  // 8. SHANGHAI 26.6°C HEAT RECORD vs BEIJING FIRST SNOWSTORM (244x78) — SHOWSTOPPER CLIMATE CARD!
  chinaClimate: () => `<svg data-art="chinaClimate" viewBox="0 0 244 78" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="ccHot" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#C8461E"/>
        <stop offset="55%" stop-color="#F09442"/>
        <stop offset="100%" stop-color="#FDE096"/>
      </linearGradient>
      <linearGradient id="ccCold" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#173862"/>
        <stop offset="60%" stop-color="#3B72A8"/>
        <stop offset="100%" stop-color="#CFE6F7"/>
      </linearGradient>
      <clipPath id="ccClipL"><polygon points="0,0 132,0 112,78 0,78"/></clipPath>
      <clipPath id="ccClipR"><polygon points="132,0 244,0 244,78 112,78"/></clipPath>
    </defs>
    <!-- LEFT: Blazing Shanghai 26.6°C + Oriental Pearl Tower -->
    <g clip-path="url(#ccClipL)">
      <rect width="136" height="78" fill="url(#ccHot)"/>
      <circle cx="28" cy="24" r="14" fill="#FFF6C4" fill-opacity="0.92"/>
      <circle cx="28" cy="24" r="21" fill="#FFE082" fill-opacity="0.34"/>
      <!-- Pudong skyline + iconic Oriental Pearl Tower -->
      <path d="M0,78 V52 H14 V44 H28 V56 H42 V36 H54 V78 Z M94,78 V46 H112 V38 H130 V78 Z" fill="#6E291C" fill-opacity="0.82"/>
      <!-- Oriental Pearl Tower -->
      <line x1="74" y1="10" x2="74" y2="74" stroke="#3A1816" stroke-width="2.4"/>
      <line x1="74" y1="62" x2="62" y2="78" stroke="#3A1816" stroke-width="2"/>
      <line x1="74" y1="62" x2="86" y2="78" stroke="#3A1816" stroke-width="2"/>
      <circle cx="74" cy="28" r="4.5" fill="#FBE5B8" stroke="#3A1816" stroke-width="1.2"/>
      <circle cx="74" cy="52" r="7" fill="#FBE5B8" stroke="#3A1816" stroke-width="1.3"/>
      <rect x="6" y="54" width="46" height="17" rx="3" fill="#8C1D14"/>
      <text x="29" y="66" text-anchor="middle" fill="#FFF8E2" font-family="Bahnschrift, Arial Narrow, Arial, sans-serif" font-size="11.5" font-weight="700">26.6°C</text>
    </g>
    <!-- RIGHT: Snowy Beijing Forbidden City -->
    <g clip-path="url(#ccClipR)">
      <rect x="110" y="0" width="134" height="78" fill="url(#ccCold)"/>
      <!-- Snow ground -->
      <rect x="110" y="66" width="134" height="12" fill="#EEF6FC"/>
      <!-- Forbidden City Hall with snow-dusted sweeping imperial roof -->
      <rect x="148" y="48" width="66" height="20" fill="#8E2620" stroke="#4E1412" stroke-width="0.8"/>
      ${Array.from({ length: 6 }, (_, i) => `<rect x="${154 + i * 10.5}" y="50" width="3" height="18" fill="#D89840" fill-opacity="0.65"/>`).join('')}
      <!-- Sweeping snow-blanketed double roof -->
      <path d="M138,49 Q154,43 160,36 H202 Q208,43 224,49 Z" fill="#E8B848" stroke="#FFFFFF" stroke-width="1.6"/>
      <path d="M148,36 Q160,30 165,24 H197 Q202,30 214,36 Z" fill="#F2CA5E" stroke="#FFFFFF" stroke-width="1.8"/>
      <!-- Falling snowstorm flakes -->
      ${[
        [134, 14, 1.8], [150, 10, 1.4], [166, 18, 1.6], [184, 11, 2.0], [204, 16, 1.5], [222, 12, 1.9],
        [140, 29, 1.5], [228, 28, 1.7], [130, 46, 1.4], [234, 44, 1.6], [192, 42, 1.3], [218, 56, 1.5],
      ]
        .map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#FFFFFF" fill-opacity="0.92"/>`)
        .join('')}
      <rect x="196" y="54" width="42" height="17" rx="3" fill="#10294A"/>
      <text x="217" y="66" text-anchor="middle" fill="#DDF2FF" font-family="Bahnschrift, Arial Narrow, Arial, sans-serif" font-size="10.2" font-weight="700">SNOW</text>
    </g>
    <line x1="132" y1="-2" x2="112" y2="80" stroke="#F8F3E8" stroke-width="2.6"/>
  </svg>`,

  // 9. SOUTH AFRICA TRANSNET PORT CRANES + CYBER FORCE MAJEURE SHIELD (244x78)
  transnet: () => `<svg data-art="transnet" viewBox="0 0 244 78" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="tSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#3272A6"/>
        <stop offset="60%" stop-color="#8EC2E0"/>
        <stop offset="100%" stop-color="#F2D8B2"/>
      </linearGradient>
    </defs>
    <rect width="244" height="54" fill="url(#tSky)"/>
    <rect x="0" y="50" width="244" height="28" fill="#1B5C76"/>
    <rect x="0" y="56" width="244" height="22" fill="#6F7780"/>
    <!-- Towering gantry cranes -->
    <g stroke="#B82E25" stroke-width="2.2" fill="none">
      <polyline points="32,56 39,14 48,14 55,56"/>
      <line x1="22" y1="22" x2="72" y2="12"/>
      <polyline points="189,56 196,14 205,14 212,56"/>
      <line x1="172" y1="12" x2="222" y2="22"/>
    </g>
    <!-- Stacked shipping containers -->
    <g stroke="#18202A" stroke-width="0.9">
      <rect x="10" y="56" width="42" height="13" fill="#C23A2B"/>
      <rect x="54" y="56" width="42" height="13" fill="#1E588A"/>
      <rect x="148" y="56" width="42" height="13" fill="#D48C28"/>
      <rect x="192" y="56" width="42" height="13" fill="#1B6E52"/>
      <rect x="22" y="43" width="42" height="13" fill="#246696"/>
      <rect x="176" y="43" width="42" height="13" fill="#B8342A"/>
    </g>
    <!-- Cyber Lock Shield -->
    <g transform="translate(122,38)">
      <path d="M0,-26 L21,-17 V4 Q20,20 0,28 Q-20,20 -21,4 V-17 Z" fill="#132238" stroke="#F6C654" stroke-width="2"/>
      <path d="M-7,-3 A7,7 0 0 1 7,-3" fill="none" stroke="#F8D470" stroke-width="2.6"/>
      <rect x="-10" y="-2" width="20" height="15" rx="2" fill="#E64636"/>
      <circle cx="0" cy="5.5" r="2.4" fill="#FFF6D8"/>
    </g>
  </svg>`,

  // 10. LONDON BIG BEN + NEURAL CONSTELLATION + CRIMSON AI PAUSE (244x78)
  ai: () => `<svg data-art="ai" viewBox="0 0 244 78" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="aiBg" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#18355E"/>
        <stop offset="60%" stop-color="#2B5E94"/>
        <stop offset="100%" stop-color="#4882B6"/>
      </linearGradient>
    </defs>
    <rect width="244" height="78" fill="url(#aiBg)"/>
    <!-- London Westminster & Elizabeth Tower (Big Ben) silhouette -->
    <g fill="#0E203C" fill-opacity="0.55">
      <rect x="0" y="54" width="76" height="24"/>
      <rect x="24" y="22" width="14" height="56"/>
      <polygon points="23,22 31,7 39,22"/>
      <rect x="178" y="56" width="66" height="22"/>
    </g>
    <circle cx="31" cy="31" r="4.2" fill="#FFE69E"/>
    <!-- Luminous neural web -->
    <g stroke="#B4F2FF" stroke-opacity="0.52" stroke-width="1">
      <line x1="48" y1="18" x2="80" y2="36"/><line x1="48" y1="60" x2="80" y2="36"/>
      <line x1="80" y1="36" x2="122" y2="14"/><line x1="80" y1="36" x2="122" y2="64"/>
      <line x1="122" y1="14" x2="164" y2="36"/><line x1="122" y1="64" x2="164" y2="36"/>
      <line x1="164" y1="36" x2="212" y2="18"/><line x1="164" y1="36" x2="212" y2="60"/>
    </g>
    ${[
      [48, 18], [48, 60], [80, 36], [122, 14], [122, 64], [164, 36], [212, 18], [212, 60],
    ]
      .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6" fill="#DDFBFF"/>`)
      .join('')}
    <!-- Crisp Circular Crimson PAUSE Moratorium Emblem -->
    <g transform="translate(122,39)">
      <circle r="21" fill="#B82820" stroke="#FCF8EE" stroke-width="2.4"/>
      <rect x="-8" y="-9.5" width="5.6" height="19" rx="1" fill="#FCF8EE"/>
      <rect x="2.4" y="-9.5" width="5.6" height="19" rx="1" fill="#FCF8EE"/>
    </g>
  </svg>`,

  // 11. YAS MARINA F1 FINALE + BEIJING WATER CUBE 22.57s WR (244x78)
  sport: () => `<svg data-art="sport" viewBox="0 0 244 78" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="spL" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#172350"/>
        <stop offset="60%" stop-color="#2D3476"/>
        <stop offset="100%" stop-color="#1B2438"/>
      </linearGradient>
      <linearGradient id="spR" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#137C9C"/>
        <stop offset="55%" stop-color="#26AACB"/>
        <stop offset="100%" stop-color="#116B86"/>
      </linearGradient>
      <clipPath id="spClipL"><polygon points="0,0 132,0 112,78 0,78"/></clipPath>
      <clipPath id="spClipR"><polygon points="132,0 244,0 244,78 112,78"/></clipPath>
    </defs>
    <!-- LEFT: Yas Marina F1 -->
    <g clip-path="url(#spClipL)">
      <rect width="136" height="78" fill="url(#spL)"/>
      <path d="M6,46 Q62,10 124,46" fill="none" stroke="#9A8EFF" stroke-width="1.4" stroke-opacity="0.7"/>
      <path d="M12,46 Q62,16 118,46" fill="none" stroke="#5CDCF8" stroke-width="1.1" stroke-opacity="0.58"/>
      <!-- Track & blue/white Abu Dhabi curbs -->
      <rect x="0" y="50" width="136" height="28" fill="#202B3E"/>
      ${Array.from({ length: 10 }, (_, k) => `<rect x="${k * 14}" y="50" width="14" height="3.2" fill="${k % 2 === 0 ? '#2D8CE0' : '#F4F7FA'}"/>`).join('')}
      <!-- Checkered flag -->
      ${[0, 1].flatMap((r) => [0, 1, 2, 3].map((c) => `<rect x="${8 + c * 5.5}" y="${8 + r * 5.5}" width="5.5" height="5.5" fill="${(r + c) % 2 === 0 ? '#FCF8EE' : '#181E2C'}"/>`)).join('')}
      <!-- Sleek Red Bull F1 Car -->
      <g transform="translate(14,34)">
        <ellipse cx="46" cy="31" rx="44" ry="4" fill="#000000" fill-opacity="0.4"/>
        <rect x="4" y="10" width="9" height="14" fill="#122248"/>
        <rect x="5" y="10" width="7" height="3.5" fill="#E62A36"/>
        <polygon points="8,24 26,13 48,10 64,16 90,21 94,26 8,26" fill="#142652"/>
        <polygon points="36,11 49,9 56,17 34,19" fill="#E62A36"/>
        <polygon points="78,19 91,21 94,25 80,25" fill="#FBD028"/>
        <circle cx="49" cy="12" r="2.8" fill="#FCE062"/>
        <circle cx="21" cy="25" r="8" fill="#0B0E14"/><circle cx="21" cy="25" r="5.5" fill="none" stroke="#EE323E" stroke-width="1.8"/>
        <circle cx="75" cy="25" r="7.5" fill="#0B0E14"/><circle cx="75" cy="25" r="5.1" fill="none" stroke="#EE323E" stroke-width="1.8"/>
      </g>
    </g>
    <!-- RIGHT: Beijing Water Cube & 22.57s WR -->
    <g clip-path="url(#spClipR)">
      <rect x="110" y="0" width="134" height="78" fill="url(#spR)"/>
      <g fill="#B8F6FF" fill-opacity="0.16" stroke="#CCF8FF" stroke-opacity="0.55" stroke-width="0.9">
        <polygon points="122,4 156,2 164,22 132,27"/>
        <polygon points="156,2 196,5 202,24 164,22"/>
        <polygon points="196,5 238,2 240,25 202,24"/>
      </g>
      <line x1="112" y1="42" x2="244" y2="42" stroke="#FBE072" stroke-width="2.2" stroke-dasharray="6 4"/>
      <line x1="112" y1="62" x2="244" y2="62" stroke="#F05B4A" stroke-width="2.2" stroke-dasharray="6 4"/>
      <!-- Swimmer + white wake -->
      <path d="M116,53 C142,46 162,59 190,51" fill="none" stroke="#FFFFFF" stroke-width="2.6" stroke-linecap="round"/>
      <ellipse cx="195" cy="51.5" rx="8.5" ry="3.4" fill="#082E3E"/>
      <circle cx="206" cy="50.5" r="3.4" fill="#082E3E"/>
      <path d="M192,50 Q200,39 211,47" fill="none" stroke="#082E3E" stroke-width="2.5" stroke-linecap="round"/>
      <!-- Crisp 22.57s digital scoreboard -->
      <rect x="172" y="7" width="65" height="22" rx="3" fill="#072434" fill-opacity="0.9" stroke="#A6F2FF" stroke-width="1"/>
      <text x="204.5" y="22.5" text-anchor="middle" fill="#FFF5C4" font-family="Georgia, serif" font-size="14.5" font-weight="700">22.57s</text>
    </g>
    <line x1="132" y1="-2" x2="112" y2="80" stroke="#F8F3E8" stroke-width="2.6"/>
  </svg>`,
};

export function renderSceneSvg(slot) {
  const fn = SCENES[slot];
  if (!fn) throw new Error(`Unknown SVG scene slot: ${slot}`);
  return fn();
}
