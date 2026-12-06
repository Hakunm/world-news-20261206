// High-precision editorial cartographic SVG World Map for 6 December 2026.
// Smooth multi-point continental coastlines, subtle bathymetric halo, clean graticule,
// and numbered vermilion/accent dispatch pins (1-8) covering all six inhabited continents.

function project(lon, lat, w = 416, h = 166) {
  const minLon = -168;
  const maxLon = 180;
  const minLat = -56;
  const maxLat = 76;
  const x = ((lon - minLon) / (maxLon - minLon)) * (w - 14) + 7;
  const y = ((maxLat - lat) / (maxLat - minLat)) * (h - 14) + 7;
  return [Number(x.toFixed(1)), Number(y.toFixed(1))];
}

function smoothPoly(coords) {
  const pts = coords.map(([lon, lat]) => project(lon, lat));
  return pts.map(([x, y], i) => `${i === 0 ? 'M' : 'L'}${x},${y}`).join(' ') + ' Z';
}

// Detailed multi-vertex continental polygons [lon, lat]
const LANDMASSES = [
  // North & Central America
  [
    [-166, 65], [-161, 70], [-152, 71], [-138, 69], [-126, 70], [-112, 68], [-96, 69],
    [-86, 66], [-80, 63], [-75, 62], [-66, 59], [-56, 52], [-60, 46], [-65, 44],
    [-70, 42], [-74, 39], [-76, 35], [-81, 31], [-80, 25], [-82, 26], [-84, 30],
    [-89, 29], [-95, 29], [-97, 26], [-96, 20], [-91, 19], [-88, 21], [-87, 17],
    [-83, 15], [-83, 10], [-78, 8], [-80, 8], [-85, 11], [-88, 13], [-93, 15],
    [-101, 17], [-105, 20], [-108, 24], [-112, 29], [-114, 31], [-110, 23], [-112, 26],
    [-117, 32], [-121, 35], [-124, 41], [-124, 48], [-129, 53], [-136, 58], [-147, 61],
    [-156, 57], [-163, 55], [-166, 60],
  ],
  // Baffin & Arctic islands (simplified)
  [[-80, 72], [-68, 70], [-64, 64], [-74, 65], [-82, 69]],
  // Cuba & Hispaniola
  [[-84, 22], [-75, 20], [-76, 22], [-82, 23]],
  // Greenland
  [[-50, 60], [-42, 61], [-35, 66], [-21, 71], [-18, 76], [-36, 76], [-54, 75], [-59, 71], [-53, 64]],
  // South America
  [
    [-78, 9], [-75, 11], [-71, 12], [-64, 10], [-58, 7], [-50, 1], [-42, -3],
    [-35, -6], [-35, -10], [-39, -15], [-40, -22], [-46, -24], [-49, -28], [-53, -34],
    [-58, -38], [-64, -41], [-66, -46], [-69, -53], [-73, -54], [-75, -47], [-73, -39],
    [-71, -30], [-70, -18], [-77, -12], [-81, -5], [-80, 1], [-77, 5],
  ],
  // Continental Europe + Asia (accurate Iberia, Italy, Balkans, Anatolia, Arabia, India, SE Asia, Korea, Kamchatka)
  [
    [-9, 37], [-9, 43], [-2, 43], [-4, 48], [2, 51], [7, 53], [9, 57], [11, 56],
    [14, 54], [20, 55], [24, 59], [28, 60], [21, 63], [16, 60], [11, 59], [5, 61],
    [10, 64], [18, 69], [28, 71], [41, 67], [52, 68], [64, 70], [74, 72], [88, 73],
    [104, 76], [122, 73], [142, 72], [162, 69], [178, 66], [170, 60], [160, 56], [156, 51],
    [142, 54], [136, 45], [130, 40], [129, 35], [126, 35], [125, 39], [121, 40], [119, 35],
    [122, 31], [120, 25], [114, 22], [108, 20], [109, 13], [105, 9], [101, 13], [103, 2],
    [99, 8], [97, 16], [92, 21], [87, 22], [82, 16], [78, 8], [74, 15], [72, 22],
    [68, 24], [62, 25], [57, 25.5], [56, 26.8], [52, 29.5], [48, 30], [50, 26], [56, 24],
    [59, 22], [54, 17], [45, 13], [43, 13], [39, 21], [35, 28], [34.5, 31.3], [35.8, 36.2],
    [30, 36.5], [26, 38], [26, 41], [23, 37.5], [20, 40], [15, 45], [13, 45], [16, 41],
    [18, 40], [15, 38], [13, 41], [9, 44], [5, 43], [1, 41], [-2, 37], [-6, 36],
  ],
  // Great Britain & Ireland
  [[-5.5, 50], [1.5, 51], [1.6, 53], [-1, 55.5], [-2, 58.2], [-5.5, 58], [-5, 54.5], [-4, 51.5]],
  [[-10, 51.8], [-6, 52.2], [-6, 55.2], [-9.5, 54.5]],
  // Iceland
  [[-23, 64], [-14, 64.5], [-15, 66.2], [-23, 66]],
  // Japan (Honshu + Hokkaido + Kyushu)
  [[130, 31.5], [132, 33.5], [136, 34.5], [140.5, 36], [141.5, 41], [144.5, 43.5], [141, 44.8], [139.5, 38.5], [135, 35.8], [131, 34]],
  // Taiwan & Philippines
  [[120.5, 22], [122, 25], [121, 25], [120, 23]],
  [[120, 18], [123, 14], [126, 8], [123, 7], [120, 13]],
  // Africa
  [
    [-17, 15], [-16, 21], [-12, 28], [-6, 35.5], [3, 36.8], [10.5, 37], [11.5, 33],
    [16, 31], [20, 32.5], [26, 31.5], [32.5, 31.2], [34, 27], [38, 21], [43, 12],
    [51, 11.5], [48, 5], [41, -2], [40, -11], [35, -20], [33, -26], [28, -33],
    [20, -34.8], [18, -33], [15, -26], [12, -16], [12, -6], [9, 3], [5, 4.5],
    [0, 5.5], [-8, 4.5], [-14, 9], [-17, 13],
  ],
  // Madagascar
  [[44, -25.2], [47, -25], [49.8, -15], [49, -12.5], [46, -16]],
  // Sri Lanka
  [[80, 9.5], [81.8, 7.5], [80.5, 6], [79.8, 7.5]],
  // Sumatra, Java, Borneo, Sulawesi, New Guinea
  [[95.5, 5.5], [100, 1], [105.5, -5.8], [104, -5.5], [98, 1.5]],
  [[106, -6.5], [114.5, -8.3], [114, -7.2], [106.5, -5.9]],
  [[109, 1.5], [116, 6.8], [118.5, 4.5], [116.5, -3.5], [111, -3]],
  [[132, -2], [141, -3], [150, -10], [147, -9.5], [139, -6], [133, -4]],
  // Australia & Tasmania
  [
    [114, -22], [122, -17.5], [129, -14], [132, -11.5], [136.5, -12.5], [136, -15.5],
    [141, -16.5], [142.5, -11], [146, -18], [151, -24], [153.5, -28], [150.5, -36.5],
    [145, -38.5], [139, -36], [135, -34.5], [129, -31.8], [122, -34], [115, -34.3],
    [113.5, -26],
  ],
  [[145, -41], [148, -41], [147, -43.5], [145.5, -43]],
  // New Zealand
  [[173, -35], [178, -37.5], [175, -41.2], [173.5, -39]],
  [[173, -41.5], [171, -45], [167, -46.2], [168, -44], [171.5, -41.5]],
];

export function renderWorldMapSvg(stories) {
  const w = 416;
  const h = 166;

  // Delicate cartographic graticule
  const graticule = [];
  for (const lat of [-30, 0, 30, 60]) {
    const [, y] = project(0, lat, w, h);
    graticule.push(
      `<line x1="0" y1="${y}" x2="${w}" y2="${y}" stroke="#ADC0CE" stroke-width="${lat === 0 ? 0.95 : 0.6}" stroke-dasharray="${lat === 0 ? 'none' : '2 3'}" opacity="0.72"/>`
    );
  }
  for (const lon of [-120, -60, 0, 60, 120]) {
    const [x] = project(lon, 0, w, h);
    graticule.push(
      `<line x1="${x}" y1="0" x2="${x}" y2="${h}" stroke="#ADC0CE" stroke-width="0.6" stroke-dasharray="2 3" opacity="0.62"/>`
    );
  }

  // Bathymetry shallow coastal shelf glow + crisp archival parchment land
  const shelfPaths = LANDMASSES.map(
    (poly) =>
      `<path d="${smoothPoly(poly)}" fill="none" stroke="#C0D5E2" stroke-width="3.2" stroke-linejoin="round"/>`
  ).join('\n      ');

  const landPaths = LANDMASSES.map(
    (poly) =>
      `<path d="${smoothPoly(poly)}" fill="#EBE2CC" stroke="#9B8F74" stroke-width="0.75" stroke-linejoin="round"/>`
  ).join('\n      ');

  // Collect pins with slight tidy nudge for tightly clustered Middle East / South Asia points
  const pins = [];
  for (const s of stories) {
    for (const p of s.mapPins) {
      let [x, y] = project(p.lon, p.lat, w, h);
      if (p.num === '1') { x -= 5; y -= 2; }
      if (p.num === '2') { x += 0; y += 5; }
      if (p.num === '3') { x += 10; y -= 2; }
      pins.push({ ...p, x: Number(x.toFixed(1)), y: Number(y.toFixed(1)) });
    }
  }

  const pinMarkup = pins
    .map(
      (p) => `
      <g transform="translate(${p.x}, ${p.y})">
        <circle r="11" fill="${p.color}" opacity="0.22"/>
        <circle r="7.8" fill="${p.color}" stroke="#FAF6ED" stroke-width="1.6"/>
        <text x="0" y="3.4" text-anchor="middle" fill="#FAF6ED" font-family="Bahnschrift, Arial Narrow, Arial, sans-serif" font-size="9.8" font-weight="700">${p.num}</text>
      </g>`
    )
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-label="Global dispatch locator map">
    <defs>
      <radialGradient id="oceanGlow" cx="52%" cy="46%" r="65%">
        <stop offset="0%" stop-color="#E1ECF3"/>
        <stop offset="100%" stop-color="#C6D7E3"/>
      </radialGradient>
    </defs>
    <rect width="${w}" height="${h}" fill="url(#oceanGlow)"/>
    ${graticule.join('\n    ')}
    <g opacity="0.75">${shelfPaths}</g>
    <g filter="drop-shadow(0px 0.8px 0.8px rgba(18,26,38,0.16))">
      ${landPaths}
    </g>
    <!-- Subtle ocean legend in open South Pacific -->
    <rect x="7" y="143" width="144" height="17" rx="2" fill="#141C2A" opacity="0.9"/>
    <text x="79" y="154.5" text-anchor="middle" fill="#F5EFE2" font-family="Bahnschrift, Segoe UI, Arial, sans-serif" font-size="9.3" font-weight="700" letter-spacing="0.9">DISPATCH MAP · 6 DEC 2026</text>
    ${pinMarkup}
  </svg>`;
}
