// Deterministic Pulitzer-grade HTML5 Canvas editorial & cartographic engine for Sunday, 6 December 2026 (Edition v11).
// Renders a National-Geographic-inspired Sunlit Robinson Global Dispatch Atlas + 11 richly layered editorial
// gouache/woodblock plates at 2.4x–3.2x supersampling (SSAA) with zero external assets and 0% distortion.

export function getCanvasArtScript(allPinsJson) {
  return `
(function () {
  'use strict';

  const MAP_PINS = ${allPinsJson};

  function mulberry32(seed) {
    let a = seed >>> 0;
    return function () {
      a |= 0;
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  function makeGrad(ctx, x0, y0, x1, y1, stops) {
    const g = ctx.createLinearGradient(x0, y0, x1, y1);
    for (const [pos, col] of stops) g.addColorStop(pos, col);
    return g;
  }

  function radialGlow(ctx, x, y, r0, r1, stops) {
    const g = ctx.createRadialGradient(x, y, r0, x, y, r1);
    for (const [pos, col] of stops) g.addColorStop(pos, col);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r1, 0, Math.PI * 2);
    ctx.fill();
  }

  // Soft sunlit gouache cloud banks (warm lit underside + cool shadowed crown)
  function paintClouds(ctx, x, y, w, h, count, lightCol, shadowCol, alpha, seed) {
    const rand = mulberry32(seed);
    ctx.save();
    for (let i = 0; i < count; i++) {
      const cx = x + rand() * w;
      const cy = y + rand() * h;
      const rx = 28 + rand() * 78;
      const ry = 7 + rand() * 16;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(1, ry / rx);
      // Soft top/shadow puff
      if (shadowCol) {
        const sg = ctx.createRadialGradient(0, -rx * 0.14, 1, 0, -rx * 0.14, rx);
        sg.addColorStop(0, shadowCol);
        sg.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.globalAlpha = alpha * (0.35 + rand() * 0.35);
        ctx.fillStyle = sg;
        ctx.beginPath();
        ctx.arc(0, -rx * 0.14, rx, 0, Math.PI * 2);
        ctx.fill();
      }
      // Sunlit rim puff
      const lg = ctx.createRadialGradient(0, rx * 0.08, 1, 0, rx * 0.08, rx * 0.92);
      lg.addColorStop(0, lightCol);
      lg.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.globalAlpha = alpha * (0.48 + rand() * 0.52);
      ctx.fillStyle = lg;
      ctx.beginPath();
      ctx.arc(0, rx * 0.08, rx * 0.92, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  }

  // Volumetric layered smoke plume with directional rim light & ember under-glow
  function paintSmokeColumn(ctx, bx, by, topY, spread, driftX, seed) {
    const rand = mulberry32(seed);
    const steps = 48;
    ctx.save();
    for (let i = 0; i < steps; i++) {
      const t = i / (steps - 1);
      const cy = by - t * (by - topY) + (rand() - 0.5) * 10;
      const cx = bx + driftX * Math.pow(t, 1.25) + (rand() - 0.5) * spread * (0.28 + t * 0.92);
      const r = (12 + t * 32) * (0.72 + rand() * 0.52);
      const shade = Math.round(30 + t * 66 + rand() * 16);
      const g = ctx.createRadialGradient(cx - r * 0.28, cy - r * 0.22, r * 0.08, cx, cy, r);
      g.addColorStop(0, \`rgba(\${shade + 32},\${shade + 22},\${shade + 20},\${(0.86 - t * 0.30).toFixed(3)})\`);
      g.addColorStop(0.58, \`rgba(\${shade},\${shade - 2},\${shade + 2},\${(0.72 - t * 0.26).toFixed(3)})\`);
      g.addColorStop(1, 'rgba(26,20,22,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
      if (t < 0.72 && rand() > 0.28) {
        const rg = ctx.createRadialGradient(cx - r * 0.25, cy + r * 0.22, 1, cx - r * 0.18, cy + r * 0.2, r * 0.85);
        rg.addColorStop(0, \`rgba(255,176,84,\${(0.62 * (1 - t)).toFixed(3)})\`);
        rg.addColorStop(0.6, \`rgba(228,84,36,\${(0.30 * (1 - t)).toFixed(3)})\`);
        rg.addColorStop(1, 'rgba(180,38,18,0)');
        ctx.fillStyle = rg;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.85, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    // Delicate rising incandescent embers near blast base
    for (let e = 0; e < 14; e++) {
      const et = rand() * 0.55;
      const ex = bx + driftX * Math.pow(et, 1.2) + (rand() - 0.5) * spread * 0.9;
      const ey = by - et * (by - topY);
      ctx.fillStyle = rand() > 0.4 ? 'rgba(255,224,132,0.88)' : 'rgba(255,142,58,0.82)';
      ctx.beginPath();
      ctx.arc(ex, ey, 1.3 + rand() * 1.8, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function paintFireCore(ctx, x, y, r, seed) {
    const rand = mulberry32(seed);
    ctx.save();
    radialGlow(ctx, x, y, 2, r * 2.8, [
      [0, 'rgba(255,244,178,0.88)'],
      [0.36, 'rgba(248,124,44,0.52)'],
      [0.72, 'rgba(196,46,22,0.18)'],
      [1, 'rgba(180,32,16,0)'],
    ]);
    for (let i = 0; i < 18; i++) {
      const ang = rand() * Math.PI * 2;
      const dist = rand() * r * 0.58;
      const px = x + Math.cos(ang) * dist;
      const py = y + Math.sin(ang) * dist * 0.82 - rand() * r * 0.36;
      const pr = r * (0.26 + rand() * 0.44);
      radialGlow(ctx, px, py, 0, pr, [
        [0, 'rgba(255,254,230,0.98)'],
        [0.42, 'rgba(255,168,54,0.88)'],
        [0.80, 'rgba(210,48,24,0.48)'],
        [1, 'rgba(180,30,15,0)'],
      ]);
    }
    ctx.restore();
  }

  function paintEditorialFinish(ctx, w, h) {
    ctx.save();
    // Subtle gallery vignette + warm newsprint-matte hairline bevel (preserves crisp daylight brilliance)
    const vg = ctx.createRadialGradient(w * 0.5, h * 0.48, Math.min(w, h) * 0.38, w * 0.5, h * 0.5, Math.max(w, h) * 0.78);
    vg.addColorStop(0, 'rgba(0,0,0,0)');
    vg.addColorStop(1, 'rgba(16,22,34,0.15)');
    ctx.fillStyle = vg;
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(255,252,244,0.42)';
    ctx.lineWidth = 2.2;
    ctx.strokeRect(1.1, 1.1, w - 2.2, h - 2.2);
    ctx.restore();
  }

  // =========================================================================
  // 0. CARTOGRAPHIC WORLD DISPATCH ATLAS (National-Geographic Sunlit Robinson)
  // =========================================================================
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

  function paintWorldMap(ctx, w, h) {
    function proj(lon, lat) {
      const latRad = (lat * Math.PI) / 180;
      const shrink = 0.84 + 0.16 * Math.cos(latRad * 1.15);
      const nx = ((lon - 8) / 180) * shrink;
      const x = w * 0.5 + nx * (w * 0.478);
      const ny = (75 - lat) / 131;
      const y = 13 + ny * (h - 26);
      return [x, y];
    }

    // Sunlit bathymetric cerulean ocean
    const oceanGrad = ctx.createRadialGradient(w * 0.48, h * 0.45, 36, w * 0.5, h * 0.5, w * 0.64);
    oceanGrad.addColorStop(0, '#E7F4FA');
    oceanGrad.addColorStop(0.58, '#C5E1F0');
    oceanGrad.addColorStop(1, '#9EC3D9');
    ctx.fillStyle = oceanGrad;
    ctx.fillRect(0, 0, w, h);

    // Subtle Robinson graticule
    ctx.save();
    for (const lat of [-30, 0, 30, 60]) {
      ctx.strokeStyle = lat === 0 ? 'rgba(72,116,146,0.48)' : 'rgba(104,144,172,0.30)';
      ctx.lineWidth = lat === 0 ? 1.8 : 1.0;
      ctx.setLineDash(lat === 0 ? [] : [5, 6]);
      ctx.beginPath();
      for (let lon = -180; lon <= 180; lon += 10) {
        const [px, py] = proj(lon, lat);
        if (lon === -180) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
    }
    ctx.setLineDash([4, 6]);
    ctx.strokeStyle = 'rgba(104,144,172,0.26)';
    ctx.lineWidth = 1.0;
    for (const lon of [-120, -60, 0, 60, 120]) {
      ctx.beginPath();
      for (let lat = -56; lat <= 75; lat += 6) {
        const [px, py] = proj(lon, lat);
        if (lat === -56) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
    }
    ctx.restore();

    // Shallow bathymetric coastal shelf halos
    ctx.save();
    ctx.lineJoin = 'round';
    for (const poly of LANDMASSES) {
      ctx.beginPath();
      poly.forEach(([lon, lat], i) => {
        const [px, py] = proj(lon, lat);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.closePath();
      ctx.strokeStyle = 'rgba(240,250,255,0.82)';
      ctx.lineWidth = 8;
      ctx.stroke();
    }
    ctx.restore();

    // Warm sunlit archival parchment continents with relief tint
    ctx.save();
    ctx.shadowColor = 'rgba(22,48,72,0.22)';
    ctx.shadowBlur = 5;
    ctx.shadowOffsetY = 2;
    const landGrad = makeGrad(ctx, 0, 0, 0, h, [
      [0, '#EFE6CE'],
      [0.38, '#F6EED9'],
      [0.72, '#EAE0C4'],
      [1, '#E0D1AF'],
    ]);
    for (const poly of LANDMASSES) {
      ctx.beginPath();
      poly.forEach(([lon, lat], i) => {
        const [px, py] = proj(lon, lat);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.closePath();
      ctx.fillStyle = landGrad;
      ctx.fill();
    }
    ctx.restore();

    // Subtle biome/mountain relief tint inside landmass clip
    ctx.save();
    ctx.beginPath();
    for (const poly of LANDMASSES) {
      poly.forEach(([lon, lat], i) => {
        const [px, py] = proj(lon, lat);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.closePath();
    }
    ctx.clip();
    const reliefs = [
      [85, 34, 48, 'rgba(182,158,118,0.34)'],   // Tibetan plateau / Himalayas
      [-108, 42, 42, 'rgba(182,158,118,0.28)'], // Rockies
      [-68, -20, 34, 'rgba(182,158,118,0.32)'], // Andes
      [15, 22, 44, 'rgba(218,188,136,0.30)'],   // Sahara warmth
      [-60, -4, 42, 'rgba(162,190,148,0.26)'],  // Amazon basin
      [22, 0, 36, 'rgba(162,190,148,0.26)'],    // Congo basin
      [95, 62, 52, 'rgba(176,192,162,0.24)'],   // Siberia taiga
    ];
    for (const [lon, lat, rad, col] of reliefs) {
      const [rx, ry] = proj(lon, lat);
      radialGlow(ctx, rx, ry, 2, rad, [[0, col], [1, 'rgba(0,0,0,0)']]);
    }
    ctx.restore();

    // Crisp sepia cartographic coastlines
    ctx.save();
    ctx.strokeStyle = '#7D6E52';
    ctx.lineWidth = 1.5;
    ctx.lineJoin = 'round';
    for (const poly of LANDMASSES) {
      ctx.beginPath();
      poly.forEach(([lon, lat], i) => {
        const [px, py] = proj(lon, lat);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.closePath();
      ctx.stroke();
    }
    ctx.restore();

    // Crisp vintage compass rose in open South Pacific
    const crx = w * 0.105, cry = h * 0.80;
    ctx.save();
    ctx.strokeStyle = 'rgba(56,94,122,0.52)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(crx, cry, 18, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = 'rgba(46,80,106,0.62)';
    for (const [dx, dy] of [[0,-24],[24,0],[0,24],[-24,0]]) {
      ctx.beginPath();
      ctx.moveTo(crx, cry);
      ctx.lineTo(crx + dx, cry + dy);
      ctx.lineTo(crx + dy * 0.22, cry - dx * 0.22);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    // Secondary dispatch dots (#12..#33) across all 6 continents
    for (const d of MAP_PINS.filter((p) => p.dot)) {
      const [dx, dy] = proj(d.lon, d.lat);
      ctx.fillStyle = d.color;
      ctx.strokeStyle = '#FFFDF7';
      ctx.lineWidth = 2.0;
      ctx.beginPath();
      ctx.arc(dx, dy, 5.4, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    // Hand-tuned pin offsets + pairwise repulsion for crystal-clear non-overlapping pins 1..11
    const nudges = {
      '1': [-14, 10],   // Gaza/Jerusalem
      '2': [18, 22],    // Riyadh/Hormuz
      '3': [10, -14],   // Kyiv
      '4': [28, 12],    // Tokyo
      '8': [6, -24],    // Seoul
      '10': [-16, -12], // London
      '11': [-36, 6],   // Beijing
    };
    const numbered = MAP_PINS.filter((p) => !p.dot).map((p) => {
      const [ox, oy] = proj(p.lon, p.lat);
      let px = ox, py = oy;
      const n = nudges[p.num];
      if (n) { px += n[0]; py += n[1]; }
      return { ...p, ox, oy, px, py };
    });
    const minD = 50;
    for (let iter = 0; iter < 22; iter++) {
      for (let i = 0; i < numbered.length; i++) {
        for (let j = i + 1; j < numbered.length; j++) {
          const dx = numbered[j].px - numbered[i].px;
          const dy = numbered[j].py - numbered[i].py;
          const dist = Math.hypot(dx, dy) || 0.01;
          if (dist < minD) {
            const push = (minD - dist) * 0.52;
            const ux = dx / dist, uy = dy / dist;
            numbered[i].px -= ux * push; numbered[i].py -= uy * push;
            numbered[j].px += ux * push; numbered[j].py += uy * push;
          }
        }
        // Keep pins strictly inside atlas frame
        numbered[i].px = Math.max(24, Math.min(w - 24, numbered[i].px));
        numbered[i].py = Math.max(24, Math.min(h - 24, numbered[i].py));
      }
    }

    // Draw subtle leader hairlines for pins nudged > 16px from true city location
    for (const p of numbered) {
      if (Math.hypot(p.px - p.ox, p.py - p.oy) > 16) {
        ctx.strokeStyle = 'rgba(30,44,62,0.55)';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(p.ox, p.oy);
        ctx.lineTo(p.px, p.py);
        ctx.stroke();
        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.ox, p.oy, 3.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Draw crisp high-contrast numbered pins (r=20, 23px bold numerals!)
    for (const p of numbered.sort((a, b) => Number(b.num) - Number(a.num))) {
      const { px, py } = p;
      const r = 20;
      ctx.save();
      ctx.shadowColor = 'rgba(12,24,42,0.30)';
      ctx.shadowBlur = 5;
      ctx.shadowOffsetY = 2;
      ctx.fillStyle = p.color;
      ctx.strokeStyle = '#FFFDF7';
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.arc(px, py, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();

      ctx.fillStyle = '#FFFDF7';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = '700 23px Bahnschrift, Arial Narrow, Arial, sans-serif';
      ctx.fillText(String(p.num), px, py + 1.2);
      ctx.textBaseline = 'alphabetic';
    }

    paintEditorialFinish(ctx, w, h);
  }

  // =========================================================================
  // 1. HERO CENTERPIECE: GAZA DAWN AIRSTRIKE + JERUSALEM KNESSET 11:55 CLOCK
  // =========================================================================
  function paintHero(ctx, w, h) {
    const splitTop = w * 0.615;
    const splitBot = w * 0.555;

    // LEFT: DRAMATIC MEDITERRANEAN PRE-DAWN OVER GAZA CITY
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(0, 0); ctx.lineTo(splitTop, 0); ctx.lineTo(splitBot, h); ctx.lineTo(0, h);
    ctx.closePath(); ctx.clip();

    // Rich painterly dawn sky (Prussian indigo -> dusky rose -> luminous apricot-gold horizon)
    ctx.fillStyle = makeGrad(ctx, 0, 0, 0, h, [
      [0, '#1D3358'],
      [0.26, '#5D4463'],
      [0.54, '#C4684B'],
      [0.78, '#F2B463'],
      [1, '#FDE3A7'],
    ]);
    ctx.fillRect(0, 0, splitTop + 20, h);

    // Sunlit eastern dawn radiance behind horizon
    radialGlow(ctx, w * 0.14, h * 0.72, 10, 210, [
      [0, 'rgba(255,248,212,0.94)'],
      [0.42, 'rgba(252,188,102,0.44)'],
      [1, 'rgba(248,162,78,0)'],
    ]);
    paintClouds(ctx, 0, 12, splitTop, h * 0.44, 16, 'rgba(255,216,162,0.62)', 'rgba(64,44,68,0.42)', 0.56, 101);

    // Distant coastal dune/city ridge in warm mauve atmospheric haze
    ctx.fillStyle = 'rgba(116,66,64,0.62)';
    ctx.beginPath();
    ctx.moveTo(0, h); ctx.lineTo(0, h * 0.64);
    ctx.quadraticCurveTo(w * 0.16, h * 0.55, w * 0.34, h * 0.62);
    ctx.quadraticCurveTo(w * 0.48, h * 0.58, splitTop, h * 0.66);
    ctx.lineTo(splitTop, h); ctx.closePath(); ctx.fill();

    // Towering volumetric airstrike smoke plume & glowing blast core
    const blastX = w * 0.37;
    const blastY = h * 0.74;
    paintSmokeColumn(ctx, blastX, blastY, h * 0.02, 86, -42, 103);
    paintFireCore(ctx, blastX, blastY - 6, 40, 104);

    // Midground sunlit-terracotta layered Levantine cityscape with rooftop water tanks & lit windows
    const midBlocks = [
      [0, 68, 114], [64, 74, 142], [134, 62, 124], [192, 80, 152], [268, 66, 120],
      [330, 86, 134], [412, 74, 118], [482, 92, 144], [570, 78, 124], [644, 88, 136], [728, 92, 118],
    ];
    for (const [bx, bw, bh] of midBlocks) {
      const by = h - bh - 40;
      ctx.fillStyle = makeGrad(ctx, bx, by, bx + bw, by, [[0, '#724448'], [0.7, '#58333A'], [1, '#442630']]);
      ctx.fillRect(bx, by, bw, bh + 40);
      // Warm dawn rim highlight on left/top cornice
      ctx.fillStyle = 'rgba(252,196,126,0.28)';
      ctx.fillRect(bx, by, bw, 3.5);
      // Rooftop water-tank silhouettes
      if (bw > 70) {
        ctx.fillStyle = '#4B2B34';
        ctx.fillRect(bx + 12, by - 9, 10, 9);
        ctx.fillRect(bx + bw - 24, by - 7, 12, 7);
      }
    }

    // Atmospheric orange smoke-haze glow washing across midground buildings near blast
    radialGlow(ctx, blastX, blastY - 12, 16, 165, [
      [0, 'rgba(255,152,66,0.42)'],
      [0.55, 'rgba(232,96,46,0.16)'],
      [1, 'rgba(0,0,0,0)'],
    ]);

    // Deep foreground architectural silhouette with iconic Mosque dome, crescent finial, minaret & subtle warm windows
    const fgBlocks = [
      [0, 78, 94], [74, 58, 116], [244, 74, 104], [314, 66, 84],
      [446, 84, 120], [526, 78, 100], [620, 84, 110], [700, 104, 92],
    ];
    const randWin = mulberry32(118);
    for (const [bx, bw, bh] of fgBlocks) {
      const by = h - bh - 38;
      ctx.fillStyle = '#201824';
      ctx.fillRect(bx, by, bw, bh + 38);
      // Subtle top rim light
      ctx.fillStyle = 'rgba(246,162,92,0.24)';
      ctx.fillRect(bx, by, bw, 2.5);
      // Warm sparse lit apartment windows
      for (let wy = by + 12; wy < h - 54; wy += 16) {
        for (let wx = bx + 9; wx < bx + bw - 12; wx += 14) {
          if (randWin() > 0.62) {
            ctx.fillStyle = randWin() > 0.4 ? 'rgba(255,212,126,0.52)' : 'rgba(248,158,84,0.36)';
            ctx.fillRect(wx, wy, 6, 8);
          }
        }
      }
    }

    // Iconic Gaza Mosque dome, crescent finial & slender terraced minaret backlit by golden dawn
    const mx = 168, my = h - 128;
    ctx.fillStyle = '#1B1420';
    ctx.fillRect(mx - 34, my, 68, 94);
    ctx.beginPath(); ctx.arc(mx, my, 28, Math.PI, 0); ctx.fill();
    // Finial spire
    ctx.strokeStyle = '#1B1420'; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(mx, my - 28); ctx.lineTo(mx, my - 42); ctx.stroke();
    // Golden arched mosque windows
    ctx.fillStyle = 'rgba(255,214,132,0.68)';
    for (const wx of [mx - 18, mx, mx + 18]) {
      ctx.fillRect(wx - 4, my + 16, 8, 14);
      ctx.beginPath(); ctx.arc(wx, my + 16, 4, Math.PI, 0); ctx.fill();
    }
    // Minaret with balcony & spire
    ctx.fillStyle = '#1B1420';
    ctx.fillRect(mx + 38, my - 68, 12, 162);
    ctx.fillRect(mx + 34, my - 42, 20, 5);
    ctx.beginPath(); ctx.moveTo(mx + 37, my - 68); ctx.lineTo(mx + 44, my - 102); ctx.lineTo(mx + 51, my - 68); ctx.closePath(); ctx.fill();

    // Shimmering Dawn Mediterranean Sea with golden & fiery reflections
    const seaY = h - 42;
    ctx.fillStyle = makeGrad(ctx, 0, seaY, 0, h, [[0, '#2B6282'], [0.45, '#1D4966'], [1, '#112E44']]);
    ctx.fillRect(0, seaY, splitTop, 44);
    ctx.strokeStyle = 'rgba(255,222,162,0.52)'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(0, seaY); ctx.lineTo(splitTop, seaY); ctx.stroke();
    const rw = mulberry32(109);
    for (let i = 0; i < 42; i++) {
      const rx = i < 24 ? blastX + (rw() - 0.5) * 165 : w * 0.14 + (rw() - 0.5) * 140;
      ctx.fillStyle = i < 24 ? (rw() > 0.45 ? '#F7A44E' : '#FFE49C') : '#FFEBB4';
      ctx.globalAlpha = 0.28 + rw() * 0.54;
      ctx.fillRect(rx - 14, seaY + 3 + rw() * 35, 16 + rw() * 48, 2.3);
    }
    ctx.globalAlpha = 1;
    ctx.restore();

    // RIGHT: ROYAL COBALT JERUSALEM NIGHT + SCULPTED KNESSET + ANTIQUE-BRASS 11:55 DEADLINE CLOCK
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(splitTop, 0); ctx.lineTo(w, 0); ctx.lineTo(w, h); ctx.lineTo(splitBot, h);
    ctx.closePath(); ctx.clip();

    ctx.fillStyle = makeGrad(ctx, splitBot, 0, w, h, [
      [0, '#0D2140'],
      [0.48, '#1B3F70'],
      [0.82, '#34669E'],
      [1, '#5889B8'],
    ]);
    ctx.fillRect(splitBot - 10, 0, w - splitBot + 20, h);

    // Subtle twilight stars & warm Jerusalem limestone city glow behind Knesset
    const st = mulberry32(142);
    for (let i = 0; i < 18; i++) {
      ctx.fillStyle = 'rgba(245,248,255,0.55)';
      ctx.beginPath();
      ctx.arc(splitTop + st() * (w - splitTop), 10 + st() * h * 0.42, 1.0 + st() * 1.4, 0, Math.PI * 2);
      ctx.fill();
    }
    radialGlow(ctx, w * 0.80, h * 0.70, 20, 240, [
      [0, 'rgba(255,214,126,0.34)'],
      [0.6, 'rgba(130,178,224,0.12)'],
      [1, 'rgba(0,0,0,0)'],
    ]);

    // Commanding Antique-Brass & Ivory 11:55 Coalition Deadline Clock
    const cx = w * 0.798, cy = h * 0.345, cr = 90;
    radialGlow(ctx, cx, cy, cr * 0.45, cr * 1.72, [
      [0, 'rgba(255,226,138,0.56)'],
      [0.52, 'rgba(232,168,72,0.20)'],
      [1, 'rgba(0,0,0,0)'],
    ]);
    // Outer double brass bezel with specular gradient
    ctx.save();
    ctx.shadowColor = 'rgba(8,16,32,0.42)'; ctx.shadowBlur = 16; ctx.shadowOffsetY = 5;
    ctx.beginPath(); ctx.arc(cx, cy, cr + 9, 0, Math.PI * 2);
    ctx.fillStyle = makeGrad(ctx, cx - cr, cy - cr, cx + cr, cy + cr, [
      [0, '#FFF1B8'], [0.35, '#D8A23E'], [0.7, '#8E5E16'], [1, '#E6BA5E'],
    ]);
    ctx.fill();
    ctx.restore();
    // Cream parchment dial with subtle concave inner shading
    ctx.beginPath(); ctx.arc(cx, cy, cr, 0, Math.PI * 2);
    const dialG = ctx.createRadialGradient(cx - cr * 0.18, cy - cr * 0.18, cr * 0.1, cx, cy, cr);
    dialG.addColorStop(0, '#FFFDF6');
    dialG.addColorStop(0.78, '#F6ECD4');
    dialG.addColorStop(1, '#DFD0AE');
    ctx.fillStyle = dialG;
    ctx.fill();
    ctx.strokeStyle = 'rgba(116,84,32,0.45)'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(cx, cy, cr - 6, 0, Math.PI * 2); ctx.stroke();

    // Vivid crimson 5-minute countdown wedge (11:55 -> 12:00)
    ctx.beginPath(); ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, cr - 7, -Math.PI / 2 - Math.PI / 6, -Math.PI / 2);
    ctx.closePath();
    ctx.fillStyle = 'rgba(208,38,30,0.82)'; ctx.fill();

    // Fine 60-minute tick marks + bold 12-hour batons
    for (let m = 0; m < 60; m++) {
      const a = (m * Math.PI) / 30 - Math.PI / 2;
      const isHour = m % 5 === 0;
      const isQuarter = m % 15 === 0;
      ctx.strokeStyle = isQuarter ? '#111E32' : isHour ? '#22344E' : 'rgba(34,52,78,0.34)';
      ctx.lineWidth = isQuarter ? 5.2 : isHour ? 3.0 : 1.3;
      ctx.lineCap = 'round';
      const innerR = isQuarter ? cr - 22 : isHour ? cr - 15 : cr - 10;
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * innerR, cy + Math.sin(a) * innerR);
      ctx.lineTo(cx + Math.cos(a) * (cr - 6), cy + Math.sin(a) * (cr - 6));
      ctx.stroke();
    }
    // Crisp cardinal numerals (12, 3, 6, 9) spaced cleanly inside ticks
    ctx.fillStyle = '#142238';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '700 20px Georgia, serif';
    ctx.fillText('12', cx, cy - cr + 31);
    ctx.fillText('6', cx, cy + cr - 30);
    ctx.fillText('3', cx + cr - 30, cy + 1);
    ctx.fillText('9', cx - cr + 30, cy + 1);
    ctx.textBaseline = 'alphabetic';

    // Tapered serif-style hour hand (near 12, clear of numeral) & crimson minute hand (at 11:55)
    ctx.strokeStyle = '#0F1A2C'; ctx.lineWidth = 7.2; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx - 4, cy - cr * 0.44); ctx.stroke();
    ctx.strokeStyle = '#C6241C'; ctx.lineWidth = 5.2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx - Math.sin(Math.PI / 6) * cr * 0.74, cy - Math.cos(Math.PI / 6) * cr * 0.74);
    ctx.stroke();
    ctx.fillStyle = '#B87B1A'; ctx.beginPath(); ctx.arc(cx, cy, 8.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#FFF2C0'; ctx.beginPath(); ctx.arc(cx - 1.5, cy - 1.5, 3.2, 0, Math.PI * 2); ctx.fill();

    // Architecturally sculpted Jerusalem Limestone Knesset Facade
    const ky = h * 0.635;
    const kx0 = w * 0.595, kx1 = w * 0.992;
    // Chamfered roof overhang with sunlit top + deep soffit shadow
    ctx.fillStyle = makeGrad(ctx, kx0, ky, kx1, ky + 22, [[0, '#FCF6E8'], [0.65, '#DED0B2'], [1, '#B3A07E']]);
    ctx.beginPath();
    ctx.moveTo(kx0 + 12, ky); ctx.lineTo(kx1 - 8, ky); ctx.lineTo(kx1 + 4, ky + 20); ctx.lineTo(kx0, ky + 20);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#7A6C52'; ctx.fillRect(kx0 + 8, ky + 20, kx1 - kx0 - 16, 6);
    // Warm glowing legislative chamber behind colonnade
    ctx.fillStyle = '#142540'; ctx.fillRect(kx0 + 14, ky + 26, kx1 - kx0 - 28, h - ky - 44);
    ctx.fillStyle = makeGrad(ctx, kx0, ky + 32, kx0, h - 22, [
      [0, 'rgba(255,214,122,0.68)'],
      [0.65, 'rgba(244,174,76,0.42)'],
      [1, 'rgba(210,128,48,0.22)'],
    ]);
    ctx.fillRect(kx0 + 26, ky + 32, kx1 - kx0 - 52, h - ky - 56);
    // Subtle dark window mullions inside chamber
    ctx.strokeStyle = 'rgba(22,38,64,0.48)'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(kx0 + 26, ky + 56); ctx.lineTo(kx1 - 26, ky + 56); ctx.stroke();
    // Nine sculpted fluted Jerusalem-stone columns with sunlit left edge & cool shadow edge
    for (let i = 0; i < 9; i++) {
      const px = kx0 + 28 + (i / 8) * (kx1 - kx0 - 56);
      ctx.fillStyle = makeGrad(ctx, px - 7, ky + 24, px + 7, ky + 24, [[0, '#FFF8E8'], [0.55, '#DFD2B6'], [1, '#8D7D62']]);
      ctx.fillRect(px - 7, ky + 24, 14, h - ky - 42);
      ctx.fillStyle = '#F7EFE0'; ctx.fillRect(px - 9, ky + 24, 18, 5);
    }
    // Ceremonial limestone terrace steps
    ctx.fillStyle = '#C9BBA0'; ctx.fillRect(splitBot, h - 22, w - splitBot, 6);
    ctx.fillStyle = '#334966'; ctx.fillRect(splitBot, h - 16, w - splitBot, 16);
    ctx.restore();

    // Crisp diagonal editorial divider rule with delicate shadow
    ctx.save();
    ctx.shadowColor = 'rgba(10,16,28,0.38)'; ctx.shadowBlur = 6;
    ctx.strokeStyle = '#FAF5E8'; ctx.lineWidth = 7.5;
    ctx.beginPath(); ctx.moveTo(splitTop, -4); ctx.lineTo(splitBot, h + 4); ctx.stroke();
    ctx.restore();
    paintEditorialFinish(ctx, w, h);
  }

  // =========================================================================
  // 2. GULF CO-LEAD: RIYADH AL FAISALIAH TOWER + STRAIT OF HORMUZ TANKER
  // =========================================================================
  function paintGulf(ctx, w, h) {
    const splitTop = w * 0.515;
    const splitBot = w * 0.445;

    // LEFT: SUNLIT LANDLOCKED RIYADH DESERT METROPOLIS + AL FAISALIAH TOWER
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(0, 0); ctx.lineTo(splitTop, 0); ctx.lineTo(splitBot, h); ctx.lineTo(0, h);
    ctx.closePath(); ctx.clip();

    ctx.fillStyle = makeGrad(ctx, 0, 0, 0, h, [
      [0, '#224E74'],
      [0.40, '#6B7E96'],
      [0.72, '#E29E5E'],
      [1, '#D19352'],
    ]);
    ctx.fillRect(0, 0, splitTop + 14, h);
    paintClouds(ctx, 0, 10, splitTop, h * 0.36, 10, 'rgba(255,232,196,0.56)', 'rgba(62,76,98,0.34)', 0.54, 202);

    // Distant Riyadh skyline silhouette (including curved Kingdom Centre notch on far left!)
    ctx.fillStyle = 'rgba(54,68,90,0.72)';
    for (const [bx, bw, bh] of [[6, 30, 86], [176, 34, 96], [216, 40, 74]]) {
      ctx.fillRect(bx, h * 0.80 - bh, bw, bh + 32);
    }
    // Iconic Kingdom Centre parabolic skybridge tower on left background
    ctx.fillStyle = '#425670';
    ctx.beginPath();
    ctx.moveTo(46, h * 0.80); ctx.lineTo(54, h * 0.28); ctx.lineTo(76, h * 0.28); ctx.lineTo(84, h * 0.80);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#B89D88';
    ctx.beginPath(); ctx.ellipse(65, h * 0.38, 6.5, 16, 0, 0, Math.PI * 2); ctx.fill();

    // Landlocked desert sandstone base (ZERO water under Riyadh!)
    ctx.fillStyle = makeGrad(ctx, 0, h * 0.80, 0, h, [[0, '#C99056'], [0.6, '#9B683A'], [1, '#6E4624']]);
    ctx.fillRect(0, h * 0.80, splitTop + 14, h * 0.20);
    ctx.fillStyle = 'rgba(255,222,166,0.35)';
    ctx.fillRect(0, h * 0.80, splitTop + 14, 2.5);

    // Hero Al Faisaliah Tower (tapered 4-corner ribs, floor bands, geodesic golden globe)
    const tx = w * 0.245, baseY = h * 0.86, apexY = h * 0.08, halfBase = 50, spireH = baseY - apexY;
    const hitX = tx + 34, hitY = h * 0.45;
    paintSmokeColumn(ctx, hitX + 8, hitY + 2, h * 0.03, 46, 82, 205);

    // Sunlit left facade vs cool shaded right facade
    ctx.fillStyle = makeGrad(ctx, tx - halfBase, apexY, tx + halfBase, baseY, [
      [0, '#85A6C6'], [0.46, '#466484'], [1, '#26384E'],
    ]);
    ctx.beginPath(); ctx.moveTo(tx, apexY); ctx.lineTo(tx + halfBase, baseY); ctx.lineTo(tx - halfBase, baseY); ctx.closePath(); ctx.fill();
    // Sunlit structural horizontal floor bands
    ctx.strokeStyle = 'rgba(232,240,248,0.40)'; ctx.lineWidth = 1.6;
    for (let f = 1; f <= 8; f++) {
      const ft = f / 9;
      const fy = apexY + ft * spireH;
      const hw = ft * halfBase;
      ctx.beginPath(); ctx.moveTo(tx - hw, fy); ctx.lineTo(tx + hw, fy); ctx.stroke();
    }
    // Iconic tapered exterior concrete/silver ribs
    ctx.strokeStyle = '#F2F6FA'; ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(tx, apexY); ctx.lineTo(tx - halfBase, baseY);
    ctx.moveTo(tx, apexY); ctx.lineTo(tx + halfBase, baseY);
    ctx.moveTo(tx, apexY); ctx.lineTo(tx - halfBase * 0.36, baseY);
    ctx.moveTo(tx, apexY); ctx.lineTo(tx + halfBase * 0.36, baseY);
    ctx.stroke();

    // Geodesic Golden Glass Globe & Spire
    const gx = tx, gy = apexY + spireH * 0.22, gr = 16;
    radialGlow(ctx, gx, gy, 2, gr * 2.4, [[0, 'rgba(255,244,174,0.92)'], [1, 'rgba(232,164,56,0)']]);
    ctx.beginPath(); ctx.arc(gx, gy, gr, 0, Math.PI * 2);
    ctx.fillStyle = makeGrad(ctx, gx - gr, gy - gr, gx + gr, gy + gr, [[0, '#FFFAD4'], [0.5, '#E4A638'], [1, '#844F12']]);
    ctx.fill();
    ctx.strokeStyle = 'rgba(72,46,14,0.55)'; ctx.lineWidth = 1.3; ctx.stroke();
    ctx.strokeStyle = '#FFF2D6'; ctx.lineWidth = 2.8;
    ctx.beginPath(); ctx.moveTo(tx, apexY - 15); ctx.lineTo(tx, apexY + 6); ctx.stroke();

    // Drone trajectory & fiery impact core
    ctx.strokeStyle = 'rgba(255,236,178,0.88)'; ctx.lineWidth = 2.6; ctx.setLineDash([7, 5]);
    ctx.beginPath(); ctx.moveTo(hitX + 86, hitY - 38); ctx.lineTo(hitX + 14, hitY - 4); ctx.stroke();
    ctx.setLineDash([]);
    paintFireCore(ctx, hitX, hitY, 28, 206);
    ctx.restore();

    // RIGHT: STRAIT OF HORMUZ COASTAL MOUNTAINS + DETAILED OIL TANKER + MINE BLAST
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(splitTop, 0); ctx.lineTo(w, 0); ctx.lineTo(w, h); ctx.lineTo(splitBot, h);
    ctx.closePath(); ctx.clip();

    ctx.fillStyle = makeGrad(ctx, 0, 0, 0, h * 0.60, [
      [0, '#1D527C'],
      [0.52, '#6696B8'],
      [1, '#F2CCA0'],
    ]);
    ctx.fillRect(splitBot - 10, 0, w - splitBot + 20, h * 0.60);
    paintClouds(ctx, splitBot, 10, w - splitBot, h * 0.34, 9, 'rgba(255,244,224,0.58)', 'rgba(54,84,112,0.30)', 0.52, 209);

    // Distant jagged Hormuz / Musandam rocky coastal headlands
    ctx.fillStyle = 'rgba(94,108,126,0.58)';
    ctx.beginPath();
    ctx.moveTo(splitBot, h * 0.59); ctx.lineTo(w * 0.60, h * 0.45); ctx.lineTo(w * 0.72, h * 0.53);
    ctx.lineTo(w * 0.86, h * 0.42); ctx.lineTo(w, h * 0.50); ctx.lineTo(w, h * 0.59);
    ctx.closePath(); ctx.fill();

    // Deep turquoise Gulf sea with sunlit horizon line
    const seaY = h * 0.58;
    ctx.fillStyle = makeGrad(ctx, 0, seaY, 0, h, [[0, '#227690'], [0.48, '#145168'], [1, '#0B3042']]);
    ctx.fillRect(splitBot - 10, seaY, w - splitBot + 20, h - seaY);
    ctx.strokeStyle = 'rgba(224,245,250,0.75)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(splitBot - 10, seaY); ctx.lineTo(w, seaY); ctx.stroke();

    // Detailed VLCC oil tanker with white tiered bridge, deck piping, blast plume & fiery water shimmer
    const shipX = w * 0.515, shipY = seaY + 26;
    paintSmokeColumn(ctx, shipX + 104, shipY - 12, h * 0.10, 44, 62, 210);
    paintFireCore(ctx, shipX + 102, shipY - 10, 23, 211);

    // Sculpted hull + crimson Plimsoll waterline + bow flare
    ctx.fillStyle = '#121C28';
    ctx.beginPath();
    ctx.moveTo(shipX + 6, shipY - 14); ctx.lineTo(shipX + 210, shipY - 14); ctx.lineTo(shipX + 236, shipY - 18);
    ctx.lineTo(shipX + 224, shipY + 16); ctx.lineTo(shipX + 14, shipY + 16); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#C43622'; ctx.fillRect(shipX + 14, shipY + 9, 210, 6.5);
    // Deck pipeline & gantry masts
    ctx.fillStyle = '#4B6076'; ctx.fillRect(shipX + 56, shipY - 21, 128, 7);
    ctx.strokeStyle = '#9BB0C4'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(shipX + 150, shipY - 21); ctx.lineTo(shipX + 150, shipY - 40); ctx.stroke();
    // White tiered stern superstructure & crimson funnel
    ctx.fillStyle = '#EFECE2'; ctx.fillRect(shipX + 14, shipY - 40, 38, 26);
    ctx.fillStyle = '#1F344C'; ctx.fillRect(shipX + 18, shipY - 36, 30, 6);
    ctx.fillStyle = '#C93822'; ctx.fillRect(shipX + 20, shipY - 54, 15, 14);
    ctx.fillStyle = '#141B24'; ctx.fillRect(shipX + 20, shipY - 54, 15, 4);

    // White foaming waterline wake + fiery amber water reflection
    ctx.strokeStyle = 'rgba(232,248,252,0.72)'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(shipX + 4, shipY + 17); ctx.lineTo(shipX + 232, shipY + 17); ctx.stroke();
    const rs = mulberry32(215);
    for (let i = 0; i < 28; i++) {
      ctx.fillStyle = rs() > 0.42 ? '#F69D42' : '#FFE28E';
      ctx.globalAlpha = 0.36 + rs() * 0.50;
      ctx.fillRect(shipX + 102 + (rs() - 0.5) * 92 - 16, shipY + 20 + rs() * (h - shipY - 26), 14 + rs() * 34, 2.3);
    }
    ctx.globalAlpha = 1;
    ctx.restore();

    ctx.save();
    ctx.shadowColor = 'rgba(10,16,28,0.35)'; ctx.shadowBlur = 5;
    ctx.strokeStyle = '#FAF5E8'; ctx.lineWidth = 7;
    ctx.beginPath(); ctx.moveTo(splitTop, -4); ctx.lineTo(splitBot, h + 4); ctx.stroke();
    ctx.restore();
    paintEditorialFinish(ctx, w, h);
  }

  // =========================================================================
  // 3. KYIV · IMF CO-LEAD: SUNLIT ST. SOPHIA CATHEDRAL + ENGRAVED $1.6B SEAL
  // =========================================================================
  function paintUkraine(ctx, w, h) {
    // Crisp winter Ukrainian cerulean sky fading into warm frost gold
    ctx.fillStyle = makeGrad(ctx, 0, 0, 0, h, [
      [0, '#225A96'],
      [0.46, '#67A4D4'],
      [0.80, '#CFE4F2'],
      [1, '#F6E5BA'],
    ]);
    ctx.fillRect(0, 0, w, h);
    paintClouds(ctx, 0, 8, w, h * 0.40, 12, 'rgba(255,255,255,0.76)', 'rgba(128,166,204,0.32)', 0.58, 301);

    // Snow-blanketed Kyiv Dnipro hills with subtle cool blue snow shadows
    ctx.fillStyle = '#E5F0F7';
    ctx.beginPath();
    ctx.moveTo(0, h); ctx.lineTo(0, h * 0.72);
    ctx.quadraticCurveTo(w * 0.30, h * 0.58, w * 0.62, h * 0.74);
    ctx.quadraticCurveTo(w * 0.84, h * 0.80, w, h * 0.70);
    ctx.lineTo(w, h); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#89A9C4'; ctx.lineWidth = 2; ctx.stroke();

    // Subtle dark winter spruce silhouettes along hillside
    for (const [sx, sy, sh] of [[14, h * 0.73, 28], [262, h * 0.72, 24], [282, h * 0.74, 20], [520, h * 0.75, 26]]) {
      ctx.fillStyle = '#2B4C58';
      ctx.beginPath(); ctx.moveTo(sx, sy - sh); ctx.lineTo(sx - 9, sy); ctx.lineTo(sx + 9, sy); ctx.closePath(); ctx.fill();
    }

    function drawByzantineDome(cx, baseY, rw, rh) {
      // Whitewashed cylindrical drum with arched clerestory windows
      ctx.fillStyle = makeGrad(ctx, cx - rw, baseY, cx + rw, baseY, [[0, '#FFFFFF'], [0.65, '#E4ECF4'], [1, '#B3C6D8']]);
      ctx.fillRect(cx - rw * 0.78, baseY, rw * 1.56, rh * 1.38);
      ctx.strokeStyle = '#6B88A6'; ctx.lineWidth = 1.4; ctx.strokeRect(cx - rw * 0.78, baseY, rw * 1.56, rh * 1.38);
      ctx.fillStyle = '#2C4E74';
      ctx.fillRect(cx - rw * 0.18, baseY + rh * 0.24, rw * 0.36, rh * 0.56);
      // Gilded pear-dome with bright specular highlight & ribs
      ctx.fillStyle = makeGrad(ctx, cx - rw, baseY - rh, cx + rw, baseY, [
        [0, '#FFF8C8'], [0.35, '#F2BE3E'], [0.75, '#C48418'], [1, '#84520C'],
      ]);
      ctx.beginPath();
      ctx.moveTo(cx, baseY - rh * 1.32);
      ctx.bezierCurveTo(cx + rw * 0.34, baseY - rh * 0.90, cx + rw * 1.24, baseY - rh * 0.44, cx + rw * 0.84, baseY);
      ctx.lineTo(cx - rw * 0.84, baseY);
      ctx.bezierCurveTo(cx - rw * 1.24, baseY - rh * 0.44, cx - rw * 0.34, baseY - rh * 0.90, cx, baseY - rh * 1.32);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#8A5810'; ctx.lineWidth = 1.6; ctx.stroke();
      // Orthodox cross finial
      ctx.strokeStyle = '#E6A826'; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(cx, baseY - rh * 1.32); ctx.lineTo(cx, baseY - rh * 1.82);
      ctx.moveTo(cx - 5.5, baseY - rh * 1.62); ctx.lineTo(cx + 5.5, baseY - rh * 1.62); ctx.stroke();
    }

    // Baroque White-Stucco St. Sophia Cathedral with tiered gables & warm lit arches
    const catX = 28, catW = 224, catTop = h * 0.51;
    ctx.fillStyle = makeGrad(ctx, catX, catTop, catX + catW, catTop, [[0, '#FFFFFF'], [0.62, '#EBF1F6'], [1, '#BACDE0']]);
    ctx.fillRect(catX, catTop, catW, h - catTop);
    ctx.strokeStyle = '#6B88A6'; ctx.lineWidth = 2; ctx.strokeRect(catX, catTop, catW, h - catTop);
    // Emerald-teal Baroque roof cornice + scalloped pediment
    ctx.fillStyle = '#1E5B5A'; ctx.fillRect(catX - 7, catTop - 6, catW + 14, 10);
    ctx.fillStyle = '#F7FAFC';
    ctx.beginPath();
    ctx.moveTo(catX + catW * 0.28, catTop - 6);
    ctx.quadraticCurveTo(catX + catW * 0.5, catTop - 32, catX + catW * 0.72, catTop - 6);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#6B88A6'; ctx.lineWidth = 1.6; ctx.stroke();
    // Warm sunlit sanctuary windows
    for (let i = 0; i < 5; i++) {
      const wx = catX + 18 + i * 41;
      ctx.fillStyle = makeGrad(ctx, wx, catTop + 26, wx, catTop + 62, [[0, '#FFE48E'], [1, '#DC9626']]);
      ctx.fillRect(wx, catTop + 30, 16, 30);
      ctx.beginPath(); ctx.arc(wx + 8, catTop + 30, 8, Math.PI, 0); ctx.fill();
      ctx.strokeStyle = '#7A6848'; ctx.lineWidth = 1.2; ctx.strokeRect(wx, catTop + 30, 16, 30);
    }
    drawByzantineDome(catX + catW * 0.5, h * 0.34, 33, 41);
    drawByzantineDome(catX + catW * 0.18, h * 0.43, 21, 27);
    drawByzantineDome(catX + catW * 0.82, h * 0.43, 21, 27);

    // Museum-Engraved Gold & Navy Diplomatic IMF $1.6B Medallion
    const mx = w * 0.745, my = h * 0.49, mr = 94;
    ctx.save();
    ctx.shadowColor = 'rgba(12,32,62,0.34)'; ctx.shadowBlur = 16; ctx.shadowOffsetY = 6;
    ctx.beginPath(); ctx.arc(mx, my, mr + 7, 0, Math.PI * 2);
    ctx.fillStyle = makeGrad(ctx, mx - mr, my - mr, mx + mr, my + mr, [
      [0, '#FFF0B4'], [0.42, '#D0942E'], [0.75, '#7A4F10'], [1, '#E6B652'],
    ]);
    ctx.fill();
    ctx.restore();
    ctx.beginPath(); ctx.arc(mx, my, mr, 0, Math.PI * 2);
    ctx.fillStyle = makeGrad(ctx, mx, my - mr, mx, my + mr, [[0, '#163E70'], [1, '#0A1E3C']]);
    ctx.fill();
    // Subtle diplomatic globe latitude/longitude wireframe inside medallion
    ctx.save();
    ctx.beginPath(); ctx.arc(mx, my, mr - 9, 0, Math.PI * 2); ctx.clip();
    ctx.strokeStyle = 'rgba(176,214,248,0.16)'; ctx.lineWidth = 1.6;
    for (const rx of [mr * 0.34, mr * 0.66]) {
      ctx.beginPath(); ctx.ellipse(mx, my, rx, mr, 0, 0, Math.PI * 2); ctx.stroke();
    }
    for (const dy of [-34, 0, 34]) {
      ctx.beginPath(); ctx.moveTo(mx - mr, my + dy); ctx.lineTo(mx + mr, my + dy); ctx.stroke();
    }
    ctx.restore();
    ctx.strokeStyle = 'rgba(248,216,132,0.82)'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.arc(mx, my, mr - 9, 0, Math.PI * 2); ctx.stroke();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#B8DCFA';
    ctx.font = '700 26px Bahnschrift, Arial Narrow, Arial, sans-serif';
    ctx.fillText('IMF', mx, my - 26);
    ctx.fillStyle = '#FFF4C8';
    ctx.font = '700 62px Georgia, serif';
    ctx.fillText('$1.6B', mx, my + 34);

    paintEditorialFinish(ctx, w, h);
  }

  // =========================================================================
  // 4. TOKYO · BOJ: HOKUSAI WOODBLOCK MT. FUJI + BANK OF JAPAN + 1.5% CHART
  // =========================================================================
  function paintBoj(ctx, w, h) {
    ctx.fillStyle = makeGrad(ctx, 0, 0, 0, h, [
      [0, '#326BA2'],
      [0.42, '#7FB2D8'],
      [0.76, '#EED6B6'],
      [1, '#F6C296'],
    ]);
    ctx.fillRect(0, 0, w, h);
    radialGlow(ctx, w * 0.23, h * 0.44, 6, 125, [[0, 'rgba(255,248,216,0.88)'], [1, 'rgba(255,220,160,0)']]);
    paintClouds(ctx, 0, 8, w, h * 0.34, 10, 'rgba(255,252,244,0.72)', 'rgba(114,152,188,0.28)', 0.56, 401);

    // Majestic Hokusai indigo Mount Fuji with sunlit right ridge & crisp serrated snowcap
    ctx.fillStyle = makeGrad(ctx, w * 0.04, h * 0.18, w * 0.42, h * 0.72, [[0, '#2E4668'], [0.65, '#4A688C'], [1, '#6C84A2']]);
    ctx.beginPath();
    ctx.moveTo(-20, h * 0.76);
    ctx.quadraticCurveTo(w * 0.09, h * 0.56, w * 0.185, h * 0.16);
    ctx.lineTo(w * 0.245, h * 0.16);
    ctx.quadraticCurveTo(w * 0.34, h * 0.56, w * 0.50, h * 0.76);
    ctx.closePath(); ctx.fill();
    // Sunlit snowcap with alpenglow highlight
    ctx.fillStyle = makeGrad(ctx, w * 0.15, h * 0.16, w * 0.27, h * 0.36, [[0, '#FFFDF8'], [1, '#F8E4C8']]);
    ctx.beginPath();
    ctx.moveTo(w * 0.185, h * 0.16); ctx.lineTo(w * 0.245, h * 0.16);
    ctx.lineTo(w * 0.285, h * 0.34); ctx.lineTo(w * 0.232, h * 0.30);
    ctx.lineTo(w * 0.214, h * 0.36); ctx.lineTo(w * 0.188, h * 0.30);
    ctx.lineTo(w * 0.140, h * 0.34); ctx.closePath(); ctx.fill();
    // Woodblock morning mist band across Fuji foothills
    paintClouds(ctx, 0, h * 0.46, w * 0.52, h * 0.16, 8, 'rgba(255,244,224,0.68)', null, 0.55, 404);

    // Bank of Japan Neo-Baroque Granite Facade (left 50%)
    const bx = 20, by = h * 0.49, bw = w * 0.455, bh = h * 0.51;
    // Verdigris ribbed copper dome
    ctx.fillStyle = makeGrad(ctx, bx + bw * 0.32, by - 36, bx + bw * 0.68, by, [[0, '#46968E'], [1, '#235E5A']]);
    ctx.beginPath(); ctx.ellipse(bx + bw * 0.5, by + 2, 54, 30, 0, Math.PI, 0); ctx.fill();
    ctx.strokeStyle = '#9CDAD2'; ctx.lineWidth = 1.8; ctx.stroke();
    // Granite body + classical triangular pediment
    ctx.fillStyle = makeGrad(ctx, bx, by, bx, h, [[0, '#F7F1E2'], [0.6, '#DDD2BA'], [1, '#AA9D82']]);
    ctx.fillRect(bx, by, bw, bh);
    ctx.strokeStyle = '#5C5344'; ctx.lineWidth = 1.6; ctx.strokeRect(bx, by, bw, bh);
    ctx.fillStyle = '#FCF6EA'; ctx.fillRect(bx - 5, by - 4, bw + 10, 10);
    ctx.beginPath(); ctx.moveTo(bx + bw * 0.25, by - 4); ctx.lineTo(bx + bw * 0.5, by - 28); ctx.lineTo(bx + bw * 0.75, by - 4); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#7A6E5A'; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.fillStyle = '#202E44'; ctx.fillRect(bx + 18, by + 16, bw - 36, bh - 20);
    for (let i = 0; i < 9; i++) {
      const colX = bx + 22 + i * ((bw - 56) / 8);
      ctx.fillStyle = makeGrad(ctx, colX, by + 14, colX + 11, by + 14, [[0, '#FAF3E0'], [1, '#BEB094']]);
      ctx.fillRect(colX, by + 14, 11, bh - 18);
      if (i < 8) {
        ctx.fillStyle = '#F6CE72';
        ctx.fillRect(colX + 16, by + 28, 12, 22);
      }
    }

    // Crisp Editorial Financial Step-Chart Panel on Right
    const cl = w * 0.525, cr = w * 0.968, cTop = 14, cBot = h - 14;
    ctx.save();
    ctx.shadowColor = 'rgba(18,30,48,0.24)'; ctx.shadowBlur = 12; ctx.shadowOffsetY = 4;
    ctx.fillStyle = 'rgba(253,250,242,0.96)';
    ctx.beginPath(); ctx.roundRect(cl, cTop, cr - cl, cBot - cTop, 8); ctx.fill();
    ctx.restore();
    ctx.strokeStyle = '#8C2A3C'; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.roundRect(cl, cTop, cr - cl, cBot - cTop, 8); ctx.stroke();

    // Subtle financial gridlines
    ctx.strokeStyle = 'rgba(140,42,60,0.14)'; ctx.lineWidth = 1.2;
    for (let gy = cBot - 22; gy > cTop + 96; gy -= 28) {
      ctx.beginPath(); ctx.moveTo(cl + 12, gy); ctx.lineTo(cr - 14, gy); ctx.stroke();
    }

    // Bold ascending vermilion rate staircase
    const sx0 = cl + 14, sx1 = cr - 20, span = sx1 - sx0;
    const pts = [
      [sx0, cBot - 16], [sx0 + span * 0.28, cBot - 16],
      [sx0 + span * 0.28, cBot - 44], [sx0 + span * 0.54, cBot - 44],
      [sx0 + span * 0.54, cBot - 76], [sx0 + span * 0.78, cBot - 76],
      [sx0 + span * 0.78, cBot - 114], [sx1, cBot - 114],
    ];
    ctx.fillStyle = makeGrad(ctx, sx0, cBot - 120, sx0, cBot - 8, [[0, 'rgba(186,44,44,0.34)'], [1, 'rgba(186,44,44,0.03)']]);
    ctx.beginPath(); ctx.moveTo(pts[0][0], cBot - 8);
    for (const [px, py] of pts) ctx.lineTo(px, py);
    ctx.lineTo(pts[pts.length - 1][0], cBot - 8); ctx.closePath(); ctx.fill();

    ctx.strokeStyle = '#B82622'; ctx.lineWidth = 6; ctx.lineJoin = 'round';
    ctx.beginPath(); pts.forEach(([px, py], i) => (i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py))); ctx.stroke();
    // Pulsing endpoint ring
    radialGlow(ctx, sx1, cBot - 114, 4, 18, [[0, 'rgba(184,38,34,0.45)'], [1, 'rgba(184,38,34,0)']]);
    ctx.fillStyle = '#B82622'; ctx.beginPath(); ctx.arc(sx1, cBot - 114, 8.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#FFF9EA'; ctx.beginPath(); ctx.arc(sx1, cBot - 114, 3.8, 0, Math.PI * 2); ctx.fill();

    // Giant 300px-readable rate display
    ctx.textAlign = 'left';
    ctx.fillStyle = '#7A2030';
    ctx.font = '700 20px Bahnschrift, Arial Narrow, Arial, sans-serif';
    ctx.fillText('BOJ POLICY RATE', cl + 16, cTop + 26);
    ctx.fillStyle = '#121822';
    ctx.font = '700 58px Georgia, serif';
    ctx.fillText('1.5%', cl + 14, cTop + 80);

    paintEditorialFinish(ctx, w, h);
  }

  // =========================================================================
  // 5. EASTERN DR CONGO: MISTY VIRUNGA VOLCANOES + WHO 4x4 AID CONVOY + BARRIER
  // =========================================================================
  function paintCongo(ctx, w, h) {
    ctx.fillStyle = makeGrad(ctx, 0, 0, 0, h, [
      [0, '#3C8576'],
      [0.42, '#86BEA9'],
      [0.72, '#DDECE4'],
      [1, '#8A4E30'],
    ]);
    ctx.fillRect(0, 0, w, h);
    paintClouds(ctx, 0, 6, w, h * 0.34, 11, 'rgba(255,255,255,0.74)', 'rgba(84,128,116,0.28)', 0.56, 501);

    // Distant volcanic twin peaks (Nyiragongo & Nyamuragira) in atmospheric jade-slate
    ctx.fillStyle = '#3A7B67';
    ctx.beginPath();
    ctx.moveTo(0, h); ctx.lineTo(0, h * 0.52); ctx.lineTo(w * 0.16, h * 0.28);
    ctx.lineTo(w * 0.34, h * 0.46); ctx.lineTo(w * 0.53, h * 0.18);
    ctx.lineTo(w * 0.60, h * 0.19); ctx.lineTo(w * 0.74, h * 0.44);
    ctx.lineTo(w * 0.90, h * 0.25); ctx.lineTo(w, h * 0.40); ctx.lineTo(w, h);
    ctx.closePath(); ctx.fill();
    // Soft sunlit valley mist drifting across montane rainforest
    paintClouds(ctx, 0, h * 0.42, w, h * 0.20, 14, 'rgba(244,252,248,0.72)', null, 0.56, 502);

    // Lush deep-emerald rainforest canopy ridge
    ctx.fillStyle = '#194F3C';
    ctx.beginPath();
    ctx.moveTo(0, h); ctx.lineTo(0, h * 0.64);
    ctx.quadraticCurveTo(w * 0.28, h * 0.54, w * 0.58, h * 0.64);
    ctx.quadraticCurveTo(w * 0.82, h * 0.56, w, h * 0.62);
    ctx.lineTo(w, h); ctx.closePath(); ctx.fill();
    // Tropical canopy crown scallops along treeline
    const rt = mulberry32(512);
    ctx.fillStyle = '#123E2E';
    for (let x = 8; x < w; x += 28) {
      ctx.beginPath(); ctx.arc(x, h * 0.64 + (rt() - 0.5) * 10, 14 + rt() * 10, Math.PI, 0); ctx.fill();
    }

    // Textured red-laterite humanitarian supply road with wheel tracks
    ctx.fillStyle = makeGrad(ctx, 0, h * 0.68, 0, h, [[0, '#B0663E'], [0.6, '#894B2B'], [1, '#63331B']]);
    ctx.beginPath();
    ctx.moveTo(0, h * 0.82); ctx.quadraticCurveTo(w * 0.42, h * 0.66, w, h * 0.72);
    ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(232,174,126,0.34)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(0, h * 0.90); ctx.quadraticCurveTo(w * 0.42, h * 0.76, w, h * 0.81); ctx.stroke();

    // Detailed White WHO Humanitarian 4x4 Medical Land Cruiser
    const tx = w * 0.09, ty = h * 0.42;
    // Dust cloud behind rear tires
    paintClouds(ctx, tx - 46, ty + 62, 68, 34, 6, 'rgba(218,166,126,0.52)', null, 0.55, 515);
    ctx.fillStyle = 'rgba(30,16,8,0.38)';
    ctx.beginPath(); ctx.ellipse(tx + 106, ty + 104, 114, 12, 0, 0, Math.PI * 2); ctx.fill();
    // Roof rack + strapped medical supply crates
    ctx.fillStyle = '#2F3D46'; ctx.fillRect(tx + 8, ty - 5, 124, 7);
    ctx.fillStyle = '#D8AE68'; ctx.fillRect(tx + 16, ty - 16, 40, 12);
    ctx.fillStyle = '#2878A8'; ctx.fillRect(tx + 64, ty - 14, 38, 10);
    // White box cabin
    ctx.fillStyle = makeGrad(ctx, tx, ty, tx, ty + 84, [[0, '#FFFFFF'], [0.72, '#ECE6D8'], [1, '#C4B69E']]);
    ctx.strokeStyle = '#18222A'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.roundRect(tx, ty + 6, 142, 76, 5); ctx.fill(); ctx.stroke();
    // Cab & blue sky-tinted windshield
    ctx.fillStyle = '#F7F3E8';
    ctx.beginPath();
    ctx.moveTo(tx + 142, ty + 22); ctx.lineTo(tx + 182, ty + 22); ctx.lineTo(tx + 206, ty + 52);
    ctx.lineTo(tx + 206, ty + 82); ctx.lineTo(tx + 142, ty + 82); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#367494';
    ctx.beginPath();
    ctx.moveTo(tx + 150, ty + 30); ctx.lineTo(tx + 178, ty + 30); ctx.lineTo(tx + 194, ty + 52);
    ctx.lineTo(tx + 150, ty + 52); ctx.closePath(); ctx.fill();
    // Headlight glow & bull-bar
    radialGlow(ctx, tx + 214, ty + 64, 2, 26, [[0, 'rgba(255,244,186,0.75)'], [1, 'rgba(255,232,140,0)']]);
    ctx.fillStyle = '#263038'; ctx.fillRect(tx + 204, ty + 56, 7, 26);
    // Bold crimson medical cross
    ctx.fillStyle = '#C2261E';
    ctx.fillRect(tx + 60, ty + 18, 22, 50);
    ctx.fillRect(tx + 46, ty + 32, 50, 22);
    // Heavy off-road tires
    for (const wx of [tx + 38, tx + 170]) {
      ctx.fillStyle = '#15191F'; ctx.beginPath(); ctx.arc(wx, ty + 85, 22, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#CFD5DC'; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.arc(wx, ty + 85, 10, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = '#4B5560'; ctx.beginPath(); ctx.arc(wx, ty + 85, 4, 0, Math.PI * 2); ctx.fill();
    }

    // Dramatic red/white striped checkpoint barrier & flashing warning beacon
    const bx = w * 0.66, by = h * 0.52;
    ctx.fillStyle = '#191E26'; ctx.fillRect(bx, by - 14, 13, 98); ctx.fillRect(bx + 132, by, 11, 86);
    ctx.save(); ctx.translate(bx + 4, by + 12);
    ctx.fillStyle = '#FFFDF7'; ctx.fillRect(0, 0, 134, 19);
    ctx.fillStyle = '#C62820';
    for (let s = 0; s < 5; s++) {
      ctx.beginPath();
      ctx.moveTo(s * 27 + 8, 0); ctx.lineTo(s * 27 + 22, 0);
      ctx.lineTo(s * 27 + 12, 19); ctx.lineTo(s * 27 - 2, 19);
      ctx.closePath(); ctx.fill();
    }
    ctx.strokeStyle = '#191E26'; ctx.lineWidth = 2.2; ctx.strokeRect(0, 0, 134, 19);
    ctx.restore();
    radialGlow(ctx, bx + 6.5, by - 18, 2, 32, [[0, 'rgba(255,96,68,0.95)'], [0.5, 'rgba(232,48,34,0.35)'], [1, 'rgba(220,40,30,0)']]);
    ctx.fillStyle = '#EC3A2C'; ctx.beginPath(); ctx.arc(bx + 6.5, by - 18, 8.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#FFF0D6'; ctx.beginPath(); ctx.arc(bx + 4.5, by - 20, 2.5, 0, Math.PI * 2); ctx.fill();

    paintEditorialFinish(ctx, w, h);
  }

  // =========================================================================
  // 6. WASHINGTON & BRASÍLIA: SCULPTED U.S. CAPITOL '28 + NIEMEYER STF SCALES
  // =========================================================================
  function paintAmericas(ctx, w, h) {
    const midX = w * 0.5;

    // LEFT: BRIGHT WASHINGTON MORNING + SCULPTED U.S. CAPITOL DOME + '28 BADGE
    ctx.save();
    ctx.beginPath(); ctx.rect(0, 0, midX, h); ctx.clip();
    ctx.fillStyle = makeGrad(ctx, 0, 0, 0, h, [[0, '#235B96'], [0.56, '#79B0DC'], [1, '#F3DFBE']]);
    ctx.fillRect(0, 0, midX, h);
    paintClouds(ctx, 0, 10, midX, h * 0.38, 9, 'rgba(255,255,255,0.72)', 'rgba(110,148,188,0.28)', 0.56, 601);

    const cx = midX * 0.51;
    // Lantern cupola & Statue of Freedom finial
    ctx.fillStyle = '#FFF9EC';
    ctx.fillRect(cx - 3.5, 24, 7, 18);
    ctx.beginPath(); ctx.ellipse(cx, 50, 17, 9, 0, Math.PI, 0); ctx.fill();
    ctx.fillRect(cx - 13, 50, 26, 20);
    ctx.fillStyle = '#2B4A6E';
    for (const dx of [-8, -2, 4]) ctx.fillRect(cx + dx, 54, 4, 12);
    // Ribbed white-iron dome with sunlit left & shadowed right curvature
    ctx.fillStyle = makeGrad(ctx, cx - 64, 68, cx + 64, 152, [[0, '#FFFFFF'], [0.48, '#EFE8D8'], [1, '#ACB8C8']]);
    ctx.beginPath();
    ctx.moveTo(cx - 64, 152); ctx.bezierCurveTo(cx - 62, 92, cx - 30, 70, cx, 70);
    ctx.bezierCurveTo(cx + 30, 70, cx + 62, 92, cx + 64, 152); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(48,68,94,0.36)'; ctx.lineWidth = 1.8;
    for (const rx of [-42, -21, 0, 21, 42]) {
      ctx.beginPath(); ctx.moveTo(cx + rx, 152); ctx.quadraticCurveTo(cx + rx * 0.68, 92, cx, 70); ctx.stroke();
    }
    // Peristyle drum & Senate wing colonnade
    ctx.fillStyle = '#F2EAD8'; ctx.fillRect(cx - 84, 152, 168, 16);
    ctx.fillStyle = '#1A3050'; ctx.fillRect(cx - 122, 168, 244, h - 168);
    for (let i = 0; i < 10; i++) {
      ctx.fillStyle = makeGrad(ctx, 0, 174, 0, h, [[0, '#FAF4E6'], [1, '#C4B89E']]);
      ctx.fillRect(cx - 108 + i * 23, 174, 9, h - 174);
    }
    // Crisp editorial crimson '28 exit stamp in unobstructed upper-left sky
    ctx.save();
    ctx.shadowColor = 'rgba(18,28,44,0.28)'; ctx.shadowBlur = 8; ctx.shadowOffsetY = 3;
    ctx.fillStyle = '#B8261E';
    ctx.beginPath(); ctx.roundRect(16, 16, 74, 40, 5); ctx.fill();
    ctx.restore();
    ctx.strokeStyle = 'rgba(255,244,218,0.65)'; ctx.lineWidth = 1.5;
    ctx.beginPath(); ctx.roundRect(16, 16, 74, 40, 5); ctx.stroke();
    ctx.fillStyle = '#FFF9EE'; ctx.textAlign = 'center';
    ctx.font = '700 28px Bahnschrift, Arial Narrow, Arial, sans-serif';
    ctx.fillText('’28', 53, 46);
    ctx.restore();

    // RIGHT: BRASÍLIA TROPICAL SKY + NIEMEYER MARBLE STF ARCHES + SCULPTED GOLD SCALES
    ctx.save();
    ctx.beginPath(); ctx.rect(midX, 0, midX, h); ctx.clip();
    ctx.fillStyle = makeGrad(ctx, midX, 0, midX, h, [
      [0, '#0E6648'],
      [0.48, '#369C76'],
      [0.82, '#DFC476'],
      [1, '#F6E0A2'],
    ]);
    ctx.fillRect(midX, 0, midX, h);

    const bx = midX + midX * 0.5;
    // Niemeyer white marble Supreme Federal Court colonnade + reflecting pool mirror
    const stfY = 166;
    ctx.fillStyle = '#11382A'; ctx.fillRect(midX, stfY + 12, midX, h - stfY - 28);
    ctx.fillStyle = '#FAF5E8'; ctx.fillRect(midX + 14, stfY, midX - 28, 13);
    for (let i = 0; i < 6; i++) {
      const px = midX + 38 + i * 62;
      ctx.fillStyle = makeGrad(ctx, px - 16, stfY, px + 16, stfY, [[0, '#FFFFFF'], [0.7, '#EAE3D0'], [1, '#B8B09C']]);
      ctx.beginPath();
      ctx.moveTo(px - 17, stfY + 13); ctx.quadraticCurveTo(px - 2, stfY + 42, px - 4, h - 18);
      ctx.lineTo(px + 4, h - 18); ctx.quadraticCurveTo(px + 2, stfY + 42, px + 17, stfY + 13);
      ctx.closePath(); ctx.fill();
    }
    // Turquoise Brasília reflecting pool at base
    ctx.fillStyle = makeGrad(ctx, midX, h - 18, midX, h, [[0, '#1D7484'], [1, '#124D5C']]);
    ctx.fillRect(midX, h - 18, midX, 18);

    // Sculpted Metallic Gold Scales of Justice
    const sx = bx, sy = 84;
    radialGlow(ctx, sx, sy, 4, 92, [[0, 'rgba(255,244,174,0.56)'], [1, 'rgba(255,240,164,0)']]);
    ctx.strokeStyle = '#FFF4B8'; ctx.lineWidth = 5.2; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(sx, sy - 44); ctx.lineTo(sx, sy + 54);
    ctx.moveTo(sx - 60, sy - 16); ctx.lineTo(sx + 60, sy - 16);
    ctx.moveTo(sx - 28, sy + 54); ctx.lineTo(sx + 28, sy + 54); ctx.stroke();
    for (const dir of [-1, 1]) {
      const px = sx + dir * 60, py = sy + 26;
      ctx.strokeStyle = '#FFF4B8'; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(px, sy - 16); ctx.lineTo(px - 23, py); ctx.moveTo(px, sy - 16); ctx.lineTo(px + 23, py); ctx.stroke();
      ctx.fillStyle = makeGrad(ctx, px - 23, py, px + 23, py + 23, [[0, '#FFF2A6'], [0.6, '#F2C044'], [1, '#A47214']]);
      ctx.beginPath(); ctx.arc(px, py, 23, 0, Math.PI); ctx.fill();
    }
    ctx.restore();

    ctx.strokeStyle = '#FAF5E8'; ctx.lineWidth = 6.5;
    ctx.beginPath(); ctx.moveTo(midX, 0); ctx.lineTo(midX, h); ctx.stroke();
    paintEditorialFinish(ctx, w, h);
  }

  // =========================================================================
  // 7. SYDNEY: LUMINOUS BONDI BEACH CANDLELIGHT VIGIL
  // =========================================================================
  function paintBondi(ctx, w, h) {
    // Rich coastal sapphire-to-dusty-amber twilight
    ctx.fillStyle = makeGrad(ctx, 0, 0, 0, h * 0.56, [
      [0, '#0D2246'],
      [0.52, '#214D7E'],
      [0.85, '#6C92B2'],
      [1, '#CFA692'],
    ]);
    ctx.fillRect(0, 0, w, h);

    // Radiant Southern Cross stars
    for (const [sx, sy, sr] of [[w*0.79,28,3.6],[w*0.79,74,4.2],[w*0.74,50,3.2],[w*0.84,45,3.0],[w*0.818,60,2.2]]) {
      radialGlow(ctx, sx, sy, 0.5, sr * 4.4, [[0, 'rgba(255,250,220,0.96)'], [1, 'rgba(180,218,255,0)']]);
      ctx.fillStyle = '#FFFDE8'; ctx.beginPath(); ctx.arc(sx, sy, sr, 0, Math.PI * 2); ctx.fill();
    }

    // North & South Bondi sandstone headlands + glowing arched Bondi Pavilion
    ctx.fillStyle = '#14243A';
    ctx.beginPath(); ctx.moveTo(0, h*0.52); ctx.lineTo(0, h*0.26); ctx.lineTo(w*0.18, h*0.35); ctx.lineTo(w*0.32, h*0.50); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(w, h*0.52); ctx.lineTo(w, h*0.24); ctx.lineTo(w*0.80, h*0.35); ctx.lineTo(w*0.66, h*0.50); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#243A56'; ctx.fillRect(10, h*0.37, 94, 28);
    ctx.fillStyle = 'rgba(255,216,128,0.88)';
    for (let a = 0; a < 4; a++) { ctx.beginPath(); ctx.arc(24 + a * 22, h*0.47, 7.5, Math.PI, 0); ctx.fill(); }

    // Luminous Pacific bay & double crescent moonlit surf curls
    ctx.fillStyle = makeGrad(ctx, 0, h*0.42, 0, h*0.64, [[0, '#1B688A'], [1, '#10425A']]);
    ctx.fillRect(0, h*0.42, w, h*0.24);
    ctx.strokeStyle = 'rgba(248,248,240,0.52)'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(0, h*0.53); ctx.quadraticCurveTo(w*0.5, h*0.41, w, h*0.53); ctx.stroke();
    ctx.strokeStyle = 'rgba(252,250,242,0.92)'; ctx.lineWidth = 4.6;
    ctx.beginPath(); ctx.moveTo(0, h*0.58); ctx.quadraticCurveTo(w*0.5, h*0.45, w, h*0.58); ctx.stroke();

    // Sweeping twilight crescent beach bathed in collective golden candlelight!
    ctx.fillStyle = '#201D28';
    ctx.beginPath(); ctx.moveTo(0, h*0.60); ctx.quadraticCurveTo(w*0.5, h*0.47, w, h*0.60);
    ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.closePath(); ctx.fill();
    radialGlow(ctx, w*0.5, h*0.74, 24, w*0.56, [
      [0, 'rgba(255,208,92,0.78)'],
      [0.58, 'rgba(238,148,46,0.32)'],
      [1, 'rgba(236,148,46,0)'],
    ]);

    const randC = mulberry32(708);
    for (let row = 0; row < 3; row++) {
      const cnt = 36 - row * 5;
      for (let i = 0; i < cnt; i++) {
        const t = (i + 0.5) / cnt;
        const px = 12 + t * (w - 24) + (randC() - 0.5) * 8;
        const ay = h * (0.63 + row * 0.088) - Math.sin(t * Math.PI) * (22 - row * 4);
        const s = 0.80 + row * 0.22;
        ctx.fillStyle = row === 2 ? '#0F0E16' : '#181622';
        ctx.beginPath(); ctx.arc(px, ay - 12 * s, 4.8 * s, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.moveTo(px - 8.5 * s, ay + 13 * s); ctx.quadraticCurveTo(px, ay - 9 * s, px + 8.5 * s, ay + 13 * s); ctx.closePath(); ctx.fill();
      }
    }
    for (let i = 0; i < 76; i++) {
      const t = (i + 0.5) / 76;
      const cx = 14 + t * (w - 28) + (randC() - 0.5) * 18;
      const d = randC();
      const by = h * (0.64 + d * 0.19) - Math.sin(t * Math.PI) * 20;
      radialGlow(ctx, cx, by, 1, 14 + d * 18, [[0, 'rgba(255,252,210,0.96)'], [0.40, 'rgba(255,198,78,0.62)'], [1, 'rgba(240,132,32,0)']]);
      ctx.fillStyle = '#FFFAD4';
      ctx.beginPath(); ctx.ellipse(cx, by, 2.2 + d * 1.4, 4.6 + d * 3.2, 0, 0, Math.PI * 2); ctx.fill();
    }
    paintEditorialFinish(ctx, w, h);
  }

  // =========================================================================
  // 8. SEOUL: CHEONG WA DAE (BLUE HOUSE) COBALT TILED ROOFS + MT. BUGAKSAN
  // =========================================================================
  function paintSeoul(ctx, w, h) {
    ctx.fillStyle = makeGrad(ctx, 0, 0, 0, h, [[0, '#2F6DA6'], [0.50, '#8CC0E4'], [1, '#F2E7D2']]);
    ctx.fillRect(0, 0, w, h);
    paintClouds(ctx, 0, 8, w, h * 0.34, 9, 'rgba(255,255,255,0.74)', 'rgba(114,154,192,0.28)', 0.56, 901);

    // Sculpted granite crags of Mount Bugaksan behind Cheong Wa Dae
    ctx.fillStyle = makeGrad(ctx, w * 0.2, h * 0.14, w * 0.8, h * 0.68, [[0, '#5A7592'], [0.55, '#425D7A'], [1, '#314760']]);
    ctx.beginPath();
    ctx.moveTo(0, h); ctx.lineTo(0, h * 0.54);
    ctx.lineTo(w * 0.18, h * 0.36); ctx.lineTo(w * 0.36, h * 0.24); ctx.lineTo(w * 0.50, h * 0.13);
    ctx.lineTo(w * 0.66, h * 0.26); ctx.lineTo(w * 0.84, h * 0.36); ctx.lineTo(w, h * 0.50);
    ctx.lineTo(w, h); ctx.closePath(); ctx.fill();
    // Sunlit left granite ridge facet
    ctx.fillStyle = 'rgba(218,232,244,0.26)';
    ctx.beginPath();
    ctx.moveTo(w * 0.50, h * 0.13); ctx.lineTo(w * 0.36, h * 0.24); ctx.lineTo(w * 0.44, h * 0.46); ctx.lineTo(w * 0.52, h * 0.42);
    ctx.closePath(); ctx.fill();

    // Evergreen pine foothills + flanking Korean red pines
    ctx.fillStyle = '#224A3A';
    ctx.beginPath();
    ctx.moveTo(0, h); ctx.lineTo(0, h * 0.66); ctx.quadraticCurveTo(w * 0.5, h * 0.53, w, h * 0.64);
    ctx.lineTo(w, h); ctx.closePath(); ctx.fill();

    // Sunlit emerald courtyard lawn + ceremonial granite walkway & steps
    ctx.fillStyle = makeGrad(ctx, 0, h * 0.72, 0, h, [[0, '#54844F'], [1, '#3C663A']]);
    ctx.fillRect(0, h * 0.72, w, h * 0.28);
    ctx.fillStyle = '#EAE1CC';
    ctx.beginPath(); ctx.moveTo(w * 0.39, h * 0.72); ctx.lineTo(w * 0.61, h * 0.72); ctx.lineTo(w * 0.74, h); ctx.lineTo(w * 0.26, h); ctx.closePath(); ctx.fill();
    // Ceremonial steps
    ctx.strokeStyle = 'rgba(130,118,96,0.45)'; ctx.lineWidth = 1.6;
    for (let s = 0; s < 4; s++) {
      const sy = h * 0.74 + s * 6;
      ctx.beginPath(); ctx.moveTo(w * 0.38 - s * 5, sy); ctx.lineTo(w * 0.62 + s * 5, sy); ctx.stroke();
    }

    // Iconic Cheong Wa Dae Main Hall + Double-Tiered Cobalt-Blue Giwa Roofs
    const bx = w * 0.16, bw = w * 0.68, wallY = h * 0.48, wallH = h * 0.26;
    ctx.fillStyle = '#F5EFE2'; ctx.fillRect(bx + 22, wallY, bw - 44, wallH);
    ctx.fillStyle = '#1B2A3A'; ctx.fillRect(bx + 34, wallY + 12, bw - 68, wallH - 16);
    // Warm crimson/jade Dancheong timber frieze below eaves
    ctx.fillStyle = '#9E3228'; ctx.fillRect(bx + 22, wallY + 5, bw - 44, 6);
    ctx.fillStyle = '#2B7D66'; ctx.fillRect(bx + 22, wallY + 11, bw - 44, 3);
    // Colonnade pillars + warm interior glow
    ctx.fillStyle = 'rgba(255,220,136,0.34)'; ctx.fillRect(bx + 44, wallY + 18, bw - 88, wallH - 24);
    for (let i = 0; i < 7; i++) {
      ctx.fillStyle = '#EFE3C8';
      ctx.fillRect(bx + 42 + i * ((bw - 94) / 6), wallY + 12, 9.5, wallH - 14);
    }

    function drawBlueRoof(cx, y, rw, rh) {
      ctx.fillStyle = makeGrad(ctx, cx, y - rh, cx, y + 6, [[0, '#10447C'], [0.48, '#1E70BE'], [1, '#0E3868']]);
      ctx.beginPath();
      ctx.moveTo(cx - rw * 0.56, y + 4);
      ctx.quadraticCurveTo(cx - rw * 0.34, y - rh * 0.36, cx - rw * 0.25, y - rh);
      ctx.lineTo(cx + rw * 0.25, y - rh);
      ctx.quadraticCurveTo(cx + rw * 0.34, y - rh * 0.36, cx + rw * 0.56, y + 4);
      ctx.quadraticCurveTo(cx, y - 6, cx - rw * 0.56, y + 4);
      ctx.closePath(); ctx.fill();
      // Delicate giwa tile vertical ribs
      ctx.strokeStyle = 'rgba(156,214,250,0.28)'; ctx.lineWidth = 1.4;
      for (let t = -4; t <= 4; t++) {
        ctx.beginPath(); ctx.moveTo(cx + t * (rw * 0.052), y - rh + 2); ctx.lineTo(cx + t * (rw * 0.105), y - 2); ctx.stroke();
      }
      // Crisp white ridge beam (yongmaru) & sunlit eave highlight
      ctx.strokeStyle = '#E8F4FC'; ctx.lineWidth = 2.8;
      ctx.beginPath(); ctx.moveTo(cx - rw * 0.25, y - rh); ctx.lineTo(cx + rw * 0.25, y - rh); ctx.stroke();
      ctx.strokeStyle = '#9ED4F8'; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.moveTo(cx - rw * 0.56, y + 4); ctx.quadraticCurveTo(cx, y - 6, cx + rw * 0.56, y + 4); ctx.stroke();
    }
    drawBlueRoof(w * 0.5, wallY + 6, bw * 1.06, 38);
    drawBlueRoof(w * 0.5, wallY - 24, bw * 0.74, 36);

    // Flanking manicured Korean pine silhouettes
    for (const px of [w * 0.08, w * 0.92]) {
      ctx.fillStyle = '#183C2C';
      ctx.beginPath(); ctx.arc(px, h * 0.67, 26, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.arc(px + (px < w * 0.5 ? 20 : -20), h * 0.71, 20, 0, Math.PI * 2); ctx.fill();
    }
    paintEditorialFinish(ctx, w, h);
  }

  // =========================================================================
  // 9. SOUTH AFRICA: TRANSNET HARBOR CRANES + CYBER FORCE MAJEURE LOCK
  // =========================================================================
  function paintTransnet(ctx, w, h) {
    ctx.fillStyle = makeGrad(ctx, 0, 0, 0, h * 0.74, [[0, '#2C6CA0'], [0.56, '#84BADB'], [1, '#F4D8AE']]);
    ctx.fillRect(0, 0, w, h);
    paintClouds(ctx, 0, 8, w, h * 0.30, 8, 'rgba(255,255,255,0.72)', 'rgba(98,138,172,0.28)', 0.54, 910);

    // Iconic flat-topped Table Mountain / coastal harbor ridge in atmospheric haze
    ctx.fillStyle = 'rgba(72,96,122,0.44)';
    ctx.beginPath();
    ctx.moveTo(w * 0.22, h * 0.60); ctx.lineTo(w * 0.34, h * 0.38); ctx.lineTo(w * 0.66, h * 0.38);
    ctx.lineTo(w * 0.78, h * 0.60); ctx.closePath(); ctx.fill();

    // Coastal harbor water + sunlit concrete terminal quay
    ctx.fillStyle = makeGrad(ctx, 0, h * 0.58, 0, h * 0.68, [[0, '#1B5E7A'], [1, '#124258']]);
    ctx.fillRect(0, h * 0.58, w, h * 0.14);
    ctx.fillStyle = makeGrad(ctx, 0, h * 0.68, 0, h, [[0, '#7E8690'], [1, '#555C66']]);
    ctx.fillRect(0, h * 0.68, w, h * 0.32);

    // Towering red-and-white lattice port gantry cranes with booms & spreader cables
    for (const cx of [w * 0.17, w * 0.83]) {
      ctx.strokeStyle = '#BE2C22'; ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.moveTo(cx - 26, h * 0.68); ctx.lineTo(cx - 10, h * 0.15); ctx.lineTo(cx + 10, h * 0.15); ctx.lineTo(cx + 26, h * 0.68);
      ctx.moveTo(cx - 52, h * 0.26); ctx.lineTo(cx + 62, h * 0.14);
      ctx.stroke();
      // Cross-bracing & hoist cables
      ctx.strokeStyle = '#F7F3EA'; ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(cx - 19, h * 0.45); ctx.lineTo(cx + 19, h * 0.45);
      ctx.moveTo(cx - 14, h * 0.28); ctx.lineTo(cx + 14, h * 0.28);
      ctx.stroke();
      ctx.strokeStyle = '#222C38'; ctx.lineWidth = 1.6;
      const hx = cx < w * 0.5 ? cx + 38 : cx - 38;
      ctx.beginPath(); ctx.moveTo(hx, h * 0.20); ctx.lineTo(hx, h * 0.46); ctx.stroke();
    }

    // Corrugated stacked shipping containers with sunlit roofs & rib lines
    const boxes = [
      [14, 130, 74, 28, '#C63A2B'], [92, 130, 74, 28, '#1E5A8E'], [218, 130, 74, 28, '#D88E26'], [296, 130, 74, 28, '#1A6E52'],
      [34, 100, 74, 28, '#246898'], [266, 100, 74, 28, '#BA3228'],
    ];
    for (const [bx, by, bw, bh, col] of boxes) {
      const sy = h * (by / 200), sh = h * (bh / 200), sx = w * (bx / 384), sw = w * (bw / 384);
      ctx.fillStyle = col; ctx.fillRect(sx, sy, sw, sh);
      ctx.fillStyle = 'rgba(255,255,255,0.22)'; ctx.fillRect(sx, sy, sw, 4);
      ctx.strokeStyle = 'rgba(18,26,36,0.28)'; ctx.lineWidth = 1.4;
      for (let rx = sx + 10; rx < sx + sw - 6; rx += 10) {
        ctx.beginPath(); ctx.moveTo(rx, sy + 4); ctx.lineTo(rx, sy + sh); ctx.stroke();
      }
      ctx.strokeStyle = '#18202A'; ctx.lineWidth = 1.8; ctx.strokeRect(sx, sy, sw, sh);
    }

    // Subtle amber cyber-circuit pulse lines radiating from center shield
    const sx = w * 0.50, sy = h * 0.49;
    ctx.strokeStyle = 'rgba(248,200,84,0.65)'; ctx.lineWidth = 2.2;
    for (const [x1, y1, x2, y2] of [
      [sx - 48, sy - 10, sx - 96, sy - 10], [sx - 96, sy - 10, sx - 114, sy - 28],
      [sx + 48, sy - 10, sx + 96, sy - 10], [sx + 96, sy - 10, sx + 114, sy - 28],
    ]) {
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(x2, y2); ctx.stroke();
    }

    // Commanding Navy, Gold & Crimson Cyber-Lock Shield
    ctx.save();
    ctx.shadowColor = 'rgba(10,18,32,0.42)'; ctx.shadowBlur = 14; ctx.shadowOffsetY = 5;
    ctx.fillStyle = makeGrad(ctx, sx, sy - 60, sx, sy + 64, [[0, '#1B3252'], [1, '#0D1A2E']]);
    ctx.strokeStyle = '#F8CA56'; ctx.lineWidth = 4.2;
    ctx.beginPath();
    ctx.moveTo(sx, sy - 60); ctx.lineTo(sx + 50, sy - 40); ctx.lineTo(sx + 50, sy + 6);
    ctx.quadraticCurveTo(sx + 48, sy + 46, sx, sy + 64);
    ctx.quadraticCurveTo(sx - 48, sy + 46, sx - 50, sy + 6);
    ctx.lineTo(sx - 50, sy - 40); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();
    // Crisp metallic padlock inside shield
    ctx.strokeStyle = '#FBE082'; ctx.lineWidth = 6.2;
    ctx.beginPath(); ctx.arc(sx, sy - 10, 16, Math.PI, 0); ctx.stroke();
    ctx.fillStyle = '#E64634';
    ctx.beginPath(); ctx.roundRect(sx - 23, sy - 8, 46, 36, 4.5); ctx.fill();
    ctx.fillStyle = '#FFF6DC'; ctx.beginPath(); ctx.arc(sx, sy + 9, 5.8, 0, Math.PI * 2); ctx.fill();

    paintEditorialFinish(ctx, w, h);
  }

  // =========================================================================
  // 10. LONDON · AI: WESTMINSTER BIG BEN + NEURAL CONSTELLATION + PAUSE
  // =========================================================================
  function paintAi(ctx, w, h) {
    ctx.fillStyle = makeGrad(ctx, 0, 0, 0, h, [[0, '#132B52'], [0.56, '#27578E'], [1, '#4C84B8']]);
    ctx.fillRect(0, 0, w, h);
    radialGlow(ctx, w * 0.5, h * 0.48, 10, w * 0.46, [[0, 'rgba(154,238,255,0.46)'], [1, 'rgba(0,0,0,0)']]);

    // Atmospheric London Westminster Palace & Elizabeth Tower (Big Ben) on left + Thames sheen
    ctx.fillStyle = 'rgba(11,22,42,0.56)';
    const bx = w * 0.145;
    ctx.fillRect(0, h * 0.64, w * 0.36, h * 0.36);
    // Gothic Parliament spires
    for (const spx of [w * 0.04, w * 0.25, w * 0.31]) {
      ctx.beginPath(); ctx.moveTo(spx - 6, h * 0.64); ctx.lineTo(spx, h * 0.44); ctx.lineTo(spx + 6, h * 0.64); ctx.closePath(); ctx.fill();
    }
    // Elizabeth Tower & belfry spire
    ctx.fillRect(bx - 16, h * 0.26, 32, h * 0.74);
    ctx.beginPath(); ctx.moveTo(bx - 19, h * 0.26); ctx.lineTo(bx, h * 0.08); ctx.lineTo(bx + 19, h * 0.26); ctx.closePath(); ctx.fill();
    // Glowing golden Big Ben clock face
    radialGlow(ctx, bx, h * 0.38, 2, 22, [[0, 'rgba(255,236,164,0.85)'], [1, 'rgba(255,212,116,0)']]);
    ctx.fillStyle = '#FFF0B4';
    ctx.beginPath(); ctx.arc(bx, h * 0.38, 10, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#142238'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.moveTo(bx, h * 0.38); ctx.lineTo(bx, h * 0.32); ctx.moveTo(bx, h * 0.38); ctx.lineTo(bx + 5, h * 0.38); ctx.stroke();

    // Right London financial towers silhouette balancing skyline
    ctx.fillStyle = 'rgba(11,22,42,0.42)';
    ctx.fillRect(w * 0.72, h * 0.66, w * 0.28, h * 0.34);
    ctx.beginPath(); ctx.moveTo(w * 0.85, h * 0.66); ctx.lineTo(w * 0.88, h * 0.28); ctx.lineTo(w * 0.91, h * 0.66); ctx.closePath(); ctx.fill();

    // Luminous multi-depth neural network constellation
    const nodes = [
      [w*0.10, h*0.20], [w*0.16, h*0.74], [w*0.29, h*0.42], [w*0.28, h*0.80],
      [w*0.50, h*0.15], [w*0.50, h*0.85], [w*0.71, h*0.42], [w*0.72, h*0.80],
      [w*0.88, h*0.22], [w*0.86, h*0.72], [w*0.39, h*0.26], [w*0.61, h*0.26],
    ];
    ctx.strokeStyle = 'rgba(176,244,255,0.56)'; ctx.lineWidth = 2.0;
    const edges = [[0,2],[1,2],[1,3],[2,4],[2,5],[3,5],[4,6],[5,6],[5,7],[6,8],[6,9],[7,9],[2,10],[4,10],[4,11],[6,11]];
    for (const [a, b] of edges) {
      ctx.beginPath(); ctx.moveTo(nodes[a][0], nodes[a][1]); ctx.lineTo(nodes[b][0], nodes[b][1]); ctx.stroke();
    }
    for (const [nx, ny] of nodes) {
      radialGlow(ctx, nx, ny, 1, 12, [[0, 'rgba(216,250,255,0.85)'], [1, 'rgba(120,224,255,0)']]);
      ctx.fillStyle = '#E2FCFF'; ctx.beginPath(); ctx.arc(nx, ny, 5.2, 0, Math.PI * 2); ctx.fill();
    }

    // Commanding Sculpted Crimson & Ivory PAUSE Emblem + Concentric Stop Ring
    const cx = w * 0.5, cy = h * 0.50, r = 58;
    ctx.strokeStyle = 'rgba(255,214,198,0.42)'; ctx.lineWidth = 2.4; ctx.setLineDash([8, 6]);
    ctx.beginPath(); ctx.arc(cx, cy, r + 13, 0, Math.PI * 2); ctx.stroke();
    ctx.setLineDash([]);
    ctx.save();
    ctx.shadowColor = 'rgba(8,16,30,0.48)'; ctx.shadowBlur = 14; ctx.shadowOffsetY = 5;
    ctx.fillStyle = makeGrad(ctx, cx, cy - r, cx, cy + r, [[0, '#D43026'], [1, '#981D16']]);
    ctx.strokeStyle = '#FFFDF7'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();
    ctx.fillStyle = '#FFFDF7';
    ctx.beginPath(); ctx.roundRect(cx - 22, cy - 27, 15, 54, 3); ctx.fill();
    ctx.beginPath(); ctx.roundRect(cx + 7, cy - 27, 15, 54, 3); ctx.fill();

    paintEditorialFinish(ctx, w, h);
  }

  // =========================================================================
  // 11. ABU DHABI & BEIJING: YAS MARINA F1 FINALE + WATER CUBE 22.57s WR
  // =========================================================================
  function paintSport(ctx, w, h) {
    const splitTop = w * 0.535, splitBot = w * 0.455;

    // LEFT: FLOODLIT YAS MARINA W-HOTEL CANOPY + RED BULL F1 FINALE
    ctx.save();
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(splitTop, 0); ctx.lineTo(splitBot, h); ctx.lineTo(0, h); ctx.closePath(); ctx.clip();
    ctx.fillStyle = makeGrad(ctx, 0, 0, 0, h, [[0, '#121D46'], [0.54, '#2A3378'], [1, '#192234']]);
    ctx.fillRect(0, 0, splitTop + 12, h);

    // Iconic illuminated Yas Marina glowing lattice canopy arches
    for (let k = 0; k < 5; k++) {
      ctx.strokeStyle = k % 2 === 0 ? 'rgba(156,144,255,0.76)' : 'rgba(88,224,252,0.62)';
      ctx.lineWidth = 3.2 - k * 0.35;
      ctx.beginPath();
      ctx.moveTo(8 + k * 12, h * 0.58);
      ctx.quadraticCurveTo(w * 0.24, h * (0.10 + k * 0.065), splitTop - 8 - k * 8, h * 0.58);
      ctx.stroke();
    }
    // Track asphalt + iconic Yas Marina blue/white kerbs + motion streaks
    ctx.fillStyle = '#1E283A'; ctx.fillRect(0, h * 0.58, splitTop, h * 0.42);
    for (let k = 0; k < 12; k++) {
      ctx.fillStyle = k % 2 === 0 ? '#2B8EE2' : '#F4F7FA';
      ctx.fillRect(k * 34, h * 0.58, 34, 8.5);
    }
    ctx.strokeStyle = 'rgba(255,214,126,0.34)'; ctx.lineWidth = 2.2;
    for (const sy of [h * 0.72, h * 0.80, h * 0.88]) {
      ctx.beginPath(); ctx.moveTo(10, sy); ctx.lineTo(140, sy); ctx.stroke();
    }
    // Crisp checkered flag badge top-left
    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < 4; c++) {
        ctx.fillStyle = (r + c) % 2 === 0 ? '#FCF8EE' : '#161C28';
        ctx.fillRect(16 + c * 14, 14 + r * 14, 14, 14);
      }
    }
    // Sleek Detailed Red Bull F1 Car (aero wings, halo, livery, glowing sparks)
    ctx.save();
    ctx.translate(42, h * 0.45);
    ctx.fillStyle = 'rgba(0,0,0,0.48)'; ctx.beginPath(); ctx.ellipse(118, 74, 114, 11, 0, 0, Math.PI * 2); ctx.fill();
    // Rear aero wing & red endplate
    ctx.fillStyle = '#102046'; ctx.fillRect(6, 20, 26, 36);
    ctx.fillStyle = '#E82B36'; ctx.fillRect(8, 20, 22, 9);
    // Floor sparks trailing behind diffuser
    for (const [sx, sy] of [[-12, 66], [-24, 62], [-6, 70], [-34, 65]]) {
      ctx.fillStyle = '#FFE278'; ctx.fillRect(sx, sy, 10, 2.2);
    }
    // Sculpted monocoque chassis
    ctx.fillStyle = '#132654';
    ctx.beginPath();
    ctx.moveTo(20, 56); ctx.lineTo(62, 30); ctx.lineTo(118, 22); ctx.lineTo(156, 38);
    ctx.lineTo(226, 50); ctx.lineTo(238, 62); ctx.lineTo(20, 62); ctx.closePath(); ctx.fill();
    // Red Bull red engine cover & yellow nose cone
    ctx.fillStyle = '#E82B36';
    ctx.beginPath(); ctx.moveTo(92, 24); ctx.lineTo(122, 20); ctx.lineTo(140, 40); ctx.lineTo(86, 44); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#FCD026';
    ctx.beginPath(); ctx.moveTo(196, 46); ctx.lineTo(228, 51); ctx.lineTo(238, 61); ctx.lineTo(200, 61); ctx.closePath(); ctx.fill();
    // Titanium halo + driver helmet
    ctx.strokeStyle = '#DCE4EE'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(114, 34); ctx.quadraticCurveTo(132, 18, 148, 34); ctx.stroke();
    ctx.fillStyle = '#FCE062'; ctx.beginPath(); ctx.arc(124, 29, 7, 0, Math.PI * 2); ctx.fill();
    // Pirelli soft red-walled racing slicks
    for (const [wx, wr] of [[52, 21], [188, 20]]) {
      ctx.fillStyle = '#0A0D12'; ctx.beginPath(); ctx.arc(wx, 60, wr, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#F0323E'; ctx.lineWidth = 3.8; ctx.beginPath(); ctx.arc(wx, 60, wr - 5, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = '#586474'; ctx.beginPath(); ctx.arc(wx, 60, 6, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
    ctx.restore();

    // RIGHT: SPARKLING BEIJING WATER CUBE + 22.57s SWIMMING WORLD RECORD
    ctx.save();
    ctx.beginPath(); ctx.moveTo(splitTop, 0); ctx.lineTo(w, 0); ctx.lineTo(w, h); ctx.lineTo(splitBot, h); ctx.closePath(); ctx.clip();
    ctx.fillStyle = makeGrad(ctx, splitBot, 0, w, h, [[0, '#127A9B'], [0.48, '#26AACC'], [1, '#106B88']]);
    ctx.fillRect(splitBot - 10, 0, w - splitBot + 20, h);

    // Translucent ETFE Water Cube Voronoi bubble ceiling
    ctx.strokeStyle = 'rgba(210,250,255,0.62)'; ctx.lineWidth = 2;
    for (const poly of [
      [[w*0.50,8],[w*0.64,4],[w*0.67,56],[w*0.55,68]],
      [[w*0.64,4],[w*0.80,10],[w*0.83,62],[w*0.67,56]],
      [[w*0.80,10],[w*0.97,4],[w*0.98,64],[w*0.83,62]],
    ]) {
      ctx.fillStyle = 'rgba(186,246,255,0.18)';
      ctx.beginPath(); poly.forEach(([px, py], i) => (i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py))); ctx.closePath(); ctx.fill(); ctx.stroke();
    }
    // Underwater black lane guide T-line & pool caustics
    ctx.fillStyle = 'rgba(8,46,64,0.34)';
    ctx.fillRect(splitBot + 16, h * 0.57, w * 0.36, 7);
    ctx.fillRect(w * 0.86, h * 0.50, 7, h * 0.21);
    // Floating yellow/crimson racing lane ropes
    for (const [ly, col] of [[h*0.46, '#FBE274'], [h*0.72, '#F05B4A']]) {
      ctx.strokeStyle = col; ctx.lineWidth = 5.5; ctx.setLineDash([12, 7]);
      ctx.beginPath(); ctx.moveTo(splitBot, ly); ctx.lineTo(w, ly); ctx.stroke();
    }
    ctx.setLineDash([]);
    // Dynamic freestyle swimmer + explosive sunlit white splash wake
    const sy = h * 0.59;
    ctx.strokeStyle = 'rgba(255,255,255,0.95)'; ctx.lineWidth = 6; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(splitBot + 8, sy + 2); ctx.bezierCurveTo(w*0.58, sy - 16, w*0.68, sy + 15, w*0.78, sy - 2); ctx.stroke();
    ctx.strokeStyle = 'rgba(210,250,255,0.72)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(splitBot + 18, sy - 7); ctx.bezierCurveTo(w*0.60, sy + 6, w*0.70, sy - 10, w*0.80, sy + 3); ctx.stroke();
    ctx.fillStyle = '#072A3A';
    ctx.beginPath(); ctx.ellipse(w*0.79, sy - 1, 21, 8.5, -0.08, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(w*0.848, sy - 3, 8.8, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#072A3A'; ctx.lineWidth = 6.2;
    ctx.beginPath(); ctx.moveTo(w*0.78, sy - 4); ctx.quadraticCurveTo(w*0.81, sy - 28, w*0.868, sy - 10); ctx.stroke();

    // Ultra-crisp 300px-readable World Record scoreboard badge
    ctx.save();
    ctx.shadowColor = 'rgba(6,24,36,0.36)'; ctx.shadowBlur = 10; ctx.shadowOffsetY = 3;
    ctx.fillStyle = 'rgba(6,34,50,0.92)';
    ctx.beginPath(); ctx.roundRect(w - 180, 14, 166, 56, 6); ctx.fill();
    ctx.restore();
    ctx.strokeStyle = '#A8F4FF'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.roundRect(w - 180, 14, 166, 56, 6); ctx.stroke();
    ctx.textAlign = 'center';
    ctx.fillStyle = '#FFF6C8';
    ctx.font = '700 39px Georgia, serif';
    ctx.fillText('22.57s', w - 97, 55);
    ctx.restore();

    ctx.save();
    ctx.shadowColor = 'rgba(10,16,28,0.35)'; ctx.shadowBlur = 5;
    ctx.strokeStyle = '#FAF5E8'; ctx.lineWidth = 7;
    ctx.beginPath(); ctx.moveTo(splitTop, -4); ctx.lineTo(splitBot, h + 4); ctx.stroke();
    ctx.restore();
    paintEditorialFinish(ctx, w, h);
  }

  const PAINTERS = {
    map: paintWorldMap,
    hero: paintHero,
    gulf: paintGulf,
    ukraine: paintUkraine,
    boj: paintBoj,
    seoul: paintSeoul,
    congo: paintCongo,
    transnet: paintTransnet,
    americas: paintAmericas,
    bondi: paintBondi,
    ai: paintAi,
    sport: paintSport,
  };

  window.renderAllEditorialArt = function () {
    const nodes = document.querySelectorAll('canvas[data-art]');
    for (const canvas of nodes) {
      const slot = canvas.getAttribute('data-art');
      const painter = PAINTERS[slot];
      if (!painter) continue;
      const ctx = canvas.getContext('2d');
      painter(ctx, canvas.width, canvas.height);
    }
    return nodes.length;
  };
})();
`;
}
