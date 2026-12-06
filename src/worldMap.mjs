// Stylized high-legibility Natural-Earth editorial SVG World Map
// Projects geographic lon/lat onto a 404x148 editorial locator box with numbered story pins.

function project(lon, lat, w = 404, h = 148) {
  // Equirectangular cropped from lat -58..78, lon -168..178 for optimal visual fill
  const minLon = -165;
  const maxLon = 178;
  const minLat = -56;
  const maxLat = 76;
  const x = ((lon - minLon) / (maxLon - minLon)) * (w - 16) + 8;
  const y = ((maxLat - lat) / (maxLat - minLat)) * (h - 14) + 7;
  return [Number(x.toFixed(1)), Number(y.toFixed(1))];
}

function polyPath(coords) {
  return (
    coords
      .map(([lon, lat], i) => {
        const [x, y] = project(lon, lat);
        return `${i === 0 ? 'M' : 'L'}${x},${y}`;
      })
      .join(' ') + ' Z'
  );
}

// Clean simplified continental polygons [lon, lat]
const LANDMASSES = [
  // North America
  [
    [-163, 66], [-156, 71], [-140, 70], [-125, 70], [-110, 68], [-95, 68],
    [-82, 63], [-77, 62], [-64, 59], [-55, 52], [-61, 45], [-70, 42],
    [-75, 35], [-81, 30], [-81, 25], [-83, 29], [-90, 29], [-97, 26],
    [-96, 19], [-88, 21], [-83, 14], [-78, 8], [-82, 8], [-87, 13],
    [-93, 15], [-105, 19], [-110, 24], [-114, 31], [-121, 35], [-124, 42],
    [-125, 49], [-134, 56], [-145, 60], [-158, 57], [-164, 60],
  ],
  // Greenland
  [
    [-52, 60], [-42, 60], [-32, 68], [-20, 75], [-36, 76], [-56, 75], [-60, 68],
  ],
  // South America
  [
    [-78, 9], [-72, 11], [-62, 10], [-51, 2], [-35, -6], [-38, -14],
    [-41, -22], [-48, -28], [-54, -34], [-63, -41], [-68, -53], [-74, -52],
    [-74, -40], [-71, -30], [-70, -18], [-81, -5], [-79, 2],
  ],
  // Eurasia (refined Mediterranean, Arabian Peninsula & Persian Gulf coastline)
  [
    [-9, 37], [-9, 43], [-2, 43], [-4, 48], [2, 51], [8, 54], [10, 58],
    [5, 61], [14, 68], [28, 71], [44, 67], [60, 70], [82, 73], [105, 75],
    [135, 72], [168, 67], [174, 62], [160, 56], [142, 54], [135, 44],
    [129, 35], [122, 39], [120, 31], [122, 24], [110, 20], [108, 12],
    [103, 2], [99, 8], [97, 16], [89, 22], [80, 14], [77, 8], [72, 21],
    [66, 25], [58, 25.5], [55, 26.5], [50, 30], [52, 24], [59, 22], [53, 16],
    [44, 13], [35, 28], [34.5, 31.5], [36, 36.5], [27, 37], [23, 38],
    [18, 40], [13, 45], [8, 44], [3, 42], [-5, 36],
  ],
  // UK & Ireland
  [[-6, 50], [1.5, 51], [1, 55], [-3, 58.5], [-6, 57], [-5, 53]],
  // Japan
  [[130, 32], [136, 34], [141, 38], [144, 44], [140, 42], [135, 36]],
  // Africa
  [
    [-16, 15], [-13, 28], [-6, 35], [10, 37], [12, 33], [24, 32], [32, 31],
    [37, 22], [43, 12], [51, 12], [45, 2], [40, -10], [35, -24], [28, -33],
    [18, -34], [14, -22], [12, -6], [9, 4], [2, 6], [-8, 5], [-16, 11],
  ],
  // Madagascar
  [[44, -25], [47, -25], [50, -14], [47, -14]],
  // Sumatra & Java / Maritime SE Asia
  [[95, 5], [105, -6], [114, -8], [106, -4], [99, 2]],
  [[109, 1], [118, 6], [117, -3], [111, -3]],
  // Australia
  [
    [114, -22], [122, -17], [131, -12], [136, -12], [142, -11], [146, -18],
    [153, -27], [150, -37], [141, -38], [135, -34], [124, -34], [115, -34],
    [113, -26],
  ],
  // New Zealand
  [[167, -46], [174, -41], [177, -37], [173, -36], [170, -43]],
];

export function renderWorldMapSvg(stories) {
  const w = 404;
  const h = 148;

  // Subtle graticule lines
  const graticule = [];
  for (const lat of [-30, 0, 30, 60]) {
    const [, y] = project(0, lat, w, h);
    graticule.push(
      `<line x1="0" y1="${y}" x2="${w}" y2="${y}" stroke="#B8C8D2" stroke-width="${lat === 0 ? 0.9 : 0.6}" stroke-dasharray="${lat === 0 ? 'none' : '2 3'}" opacity="0.7"/>`
    );
  }
  for (const lon of [-120, -60, 0, 60, 120]) {
    const [x] = project(lon, 0, w, h);
    graticule.push(
      `<line x1="${x}" y1="0" x2="${x}" y2="${h}" stroke="#B8C8D2" stroke-width="0.6" stroke-dasharray="2 3" opacity="0.65"/>`
    );
  }

  const landPaths = LANDMASSES.map(
    (poly) =>
      `<path d="${polyPath(poly)}" fill="#E7DEC8" stroke="#A89C82" stroke-width="0.85" stroke-linejoin="round"/>`
  ).join('\n      ');

  // Collect pins with slight label collision nudging for nearby pins (1 Gaza & 2 Hormuz)
  const pins = [];
  for (const s of stories) {
    for (const p of s.mapPins) {
      let [x, y] = project(p.lon, p.lat, w, h);
      // Tidy nudge so adjacent pins (1 Gaza, 2 Hormuz, 3 Pakistan) never overlap
      if (p.num === '1') { x -= 5; y -= 1; }
      if (p.num === '2') { x += 1; y += 6; }
      if (p.num === '3') { x += 10; y -= 2; }
      pins.push({ ...p, x: Number(x.toFixed(1)), y: Number(y.toFixed(1)) });
    }
  }

  const pinMarkup = pins
    .map(
      (p) => `
      <g transform="translate(${p.x}, ${p.y})">
        <circle r="10.5" fill="${p.color}" opacity="0.18"/>
        <circle r="7.4" fill="${p.color}" stroke="#FAF6ED" stroke-width="1.5"/>
        <text x="0" y="3.3" text-anchor="middle" fill="#FAF6ED" font-family="Bahnschrift, Arial Narrow, Arial, sans-serif" font-size="9.5" font-weight="700">${p.num}</text>
      </g>`
    )
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" aria-label="Global story locator map">
    <defs>
      <linearGradient id="oceanGrad" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#DCE7EE"/>
        <stop offset="100%" stop-color="#CFDDE6"/>
      </linearGradient>
    </defs>
    <rect width="${w}" height="${h}" fill="url(#oceanGrad)"/>
    ${graticule.join('\n    ')}
    <g filter="drop-shadow(0px 0.8px 0.8px rgba(20,28,38,0.12))">
      ${landPaths}
    </g>
    <!-- Map title pill placed in open South Pacific so zero landmass is covered -->
    <rect x="7" y="126" width="126" height="16" rx="2" fill="#161E2B" opacity="0.88"/>
    <text x="70" y="137" text-anchor="middle" fill="#F5EFE2" font-family="Bahnschrift, Segoe UI, Arial, sans-serif" font-size="9.2" font-weight="700" letter-spacing="0.9">WORLD DISPATCHES · 1–8</text>
    ${pinMarkup}
  </svg>`;
}
