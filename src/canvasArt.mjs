// Deterministic museum-grade HTML5 Canvas editorial & cartographic engine for Sunday, 6 December 2026 (Edition v4).
// Renders a luminous Robinson-inspired Global Dispatch Atlas + 8 distinct daylight/jewel-tone editorial plates
// at 2x supersampling (SSAA) with zero external assets.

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

  function paintClouds(ctx, x, y, w, h, count, color, alpha, seed) {
    const rand = mulberry32(seed);
    ctx.save();
    for (let i = 0; i < count; i++) {
      const cx = x + rand() * w;
      const cy = y + rand() * h;
      const rx = 28 + rand() * 82;
      const ry = 7 + rand() * 17;
      const g = ctx.createRadialGradient(cx, cy, 1, cx, cy, rx);
      g.addColorStop(0, color);
      g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.save();
      ctx.translate(cx, cy);
      ctx.scale(1, ry / rx);
      ctx.globalAlpha = alpha * (0.45 + rand() * 0.55);
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, 0, rx, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    ctx.restore();
  }

  function paintSmokeColumn(ctx, bx, by, topY, spread, driftX, seed) {
    const rand = mulberry32(seed);
    const steps = 42;
    ctx.save();
    for (let i = 0; i < steps; i++) {
      const t = i / (steps - 1);
      const cy = by - t * (by - topY) + (rand() - 0.5) * 12;
      const cx = bx + driftX * Math.pow(t, 1.3) + (rand() - 0.5) * spread * (0.35 + t * 0.9);
      const r = (13 + t * 30) * (0.72 + rand() * 0.52);
      const shade = Math.round(34 + t * 62 + rand() * 18);
      const g = ctx.createRadialGradient(cx - r * 0.25, cy - r * 0.2, r * 0.1, cx, cy, r);
      g.addColorStop(0, \`rgba(\${shade + 24},\${shade + 16},\${shade + 18},\${0.82 - t * 0.28})\`);
      g.addColorStop(0.65, \`rgba(\${shade},\${shade - 2},\${shade},\${0.70 - t * 0.25})\`);
      g.addColorStop(1, 'rgba(30,24,24,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
      if (t < 0.72 && rand() > 0.35) {
        const rg = ctx.createRadialGradient(cx - r * 0.3, cy + r * 0.2, 1, cx - r * 0.2, cy + r * 0.2, r * 0.8);
        rg.addColorStop(0, \`rgba(252,164,86,\${(0.56 * (1 - t)).toFixed(3)})\`);
        rg.addColorStop(1, 'rgba(220,78,34,0)');
        ctx.fillStyle = rg;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.8, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  }

  function paintFireCore(ctx, x, y, r, seed) {
    const rand = mulberry32(seed);
    ctx.save();
    radialGlow(ctx, x, y, 2, r * 2.4, [
      [0, 'rgba(255,232,140,0.78)'],
      [0.4, 'rgba(240,108,42,0.44)'],
      [1, 'rgba(200,45,20,0)'],
    ]);
    for (let i = 0; i < 16; i++) {
      const ang = rand() * Math.PI * 2;
      const dist = rand() * r * 0.62;
      const px = x + Math.cos(ang) * dist;
      const py = y + Math.sin(ang) * dist * 0.85 - rand() * r * 0.32;
      const pr = r * (0.28 + rand() * 0.42);
      radialGlow(ctx, px, py, 0, pr, [
        [0, 'rgba(255,252,216,0.96)'],
        [0.45, 'rgba(255,156,48,0.86)'],
        [0.82, 'rgba(206,48,24,0.45)'],
        [1, 'rgba(180,30,15,0)'],
      ]);
    }
    ctx.restore();
  }

  function paintLightFinish(ctx, w, h) {
    ctx.save();
    // Delicate gallery frame bevel + gentle edge depth (preserves airy daylight brightness)
    const vg = ctx.createRadialGradient(w * 0.5, h * 0.48, Math.min(w, h) * 0.36, w * 0.5, h * 0.5, Math.max(w, h) * 0.78);
    vg.addColorStop(0, 'rgba(0,0,0,0)');
    vg.addColorStop(1, 'rgba(18,22,30,0.16)');
    ctx.fillStyle = vg;
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(255,252,244,0.34)';
    ctx.lineWidth = 2;
    ctx.strokeRect(1, 1, w - 2, h - 2);
    ctx.restore();
  }

  // =========================================================================
  // 0. CARTOGRAPHIC WORLD DISPATCH ATLAS (Robinson-inspired sunlit ocean + relief)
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
    // Robinson-inspired pseudo-cylindrical projection with soft curved meridians
    function proj(lon, lat) {
      const latRad = (lat * Math.PI) / 180;
      const shrink = 0.84 + 0.16 * Math.cos(latRad * 1.15);
      const nx = ((lon - 6) / 180) * shrink; // slight center shift toward Afro-Eurasia/Atlantic balance
      const x = w * 0.5 + nx * (w * 0.475);
      const ny = (75 - lat) / 131; // lat 75 to -56
      const y = 14 + ny * (h - 28);
      return [x, y];
    }

    // Sunlit vintage cerulean ocean background
    const oceanGrad = ctx.createRadialGradient(w * 0.48, h * 0.46, 40, w * 0.5, h * 0.5, w * 0.62);
    oceanGrad.addColorStop(0, '#E4F1F8');
    oceanGrad.addColorStop(0.65, '#C4DFEE');
    oceanGrad.addColorStop(1, '#A4C8DC');
    ctx.fillStyle = oceanGrad;
    ctx.fillRect(0, 0, w, h);

    // Subtle Robinson graticule
    ctx.save();
    for (const lat of [-30, 0, 30, 60]) {
      ctx.strokeStyle = lat === 0 ? 'rgba(92,132,160,0.46)' : 'rgba(116,154,180,0.34)';
      ctx.lineWidth = lat === 0 ? 1.8 : 1.1;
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
    ctx.strokeStyle = 'rgba(116,154,180,0.30)';
    ctx.lineWidth = 1.1;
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
      ctx.strokeStyle = 'rgba(235,247,252,0.75)';
      ctx.lineWidth = 7;
      ctx.stroke();
    }
    ctx.restore();

    // Sunlit warm parchment continents with gentle relief gradient & sepia coastlines
    ctx.save();
    ctx.shadowColor = 'rgba(28,54,76,0.20)';
    ctx.shadowBlur = 4;
    ctx.shadowOffsetY = 2;
    const landGrad = makeGrad(ctx, 0, 0, 0, h, [
      [0, '#EFE6CE'],
      [0.45, '#F5ECD6'],
      [0.75, '#EAE0C4'],
      [1, '#E2D4B4'],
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

    // Crisp cartographic ink coastlines
    ctx.save();
    ctx.strokeStyle = '#85775B';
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

    // Subtle vintage compass rose in open South Pacific
    const crx = w * 0.11, cry = h * 0.80;
    ctx.save();
    ctx.strokeStyle = 'rgba(66,102,128,0.48)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(crx, cry, 20, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = 'rgba(54,88,112,0.58)';
    for (const [dx, dy] of [[0,-26],[26,0],[0,26],[-26,0]]) {
      ctx.beginPath();
      ctx.moveTo(crx, cry);
      ctx.lineTo(crx + dx, cry + dy);
      ctx.lineTo(crx + dy * 0.22, cry - dx * 0.22);
      ctx.closePath();
      ctx.fill();
    }
    ctx.restore();

    // Render subtle secondary dispatch dots (#12..#39) FIRST so global 6-continent coverage pops cleanly under pins 1..11
    for (const d of MAP_PINS.filter(p => p.dot)) {
      const [dx, dy] = proj(d.lon, d.lat);
      ctx.fillStyle = d.color;
      ctx.strokeStyle = '#FCF8EE';
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.arc(dx, dy, 5.2, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    // Compute positions with clean pairwise separation so ZERO numbered pins ever touch or overlap!
    const nudges = {
      '1': [-10, 6],    // Gaza/Israel
      '2': [14, 22],    // Riyadh/Gulf
      '3': [12, -8],    // Kyiv
      '4': [24, 10],    // Tokyo
      '8': [-2, -26],   // Seoul
      '10': [-14, -10], // London
      '11': [-32, 8],   // Beijing
    };
    const numbered = MAP_PINS.filter(p => !p.dot).map(p => {
      let [px, py] = proj(p.lon, p.lat);
      const n = nudges[p.num];
      if (n) { px += n[0]; py += n[1]; }
      return { ...p, px, py };
    });
    // Guarantee minimum 46px center-to-center distance between all numbered pins (r=18 => 10px clear gap!)
    for (let iter = 0; iter < 16; iter++) {
      for (let i = 0; i < numbered.length; i++) {
        for (let j = i + 1; j < numbered.length; j++) {
          const dx = numbered[j].px - numbered[i].px;
          const dy = numbered[j].py - numbered[i].py;
          const dist = Math.hypot(dx, dy) || 0.01;
          const minD = 46;
          if (dist < minD) {
            const push = (minD - dist) * 0.52;
            const ux = dx / dist, uy = dy / dist;
            numbered[i].px -= ux * push; numbered[i].py -= uy * push;
            numbered[j].px += ux * push; numbered[j].py += uy * push;
          }
        }
      }
    }

    for (const p of numbered.sort((a, b) => Number(b.num) - Number(a.num))) {
      const { px, py } = p;
      const r = 18;

      ctx.fillStyle = p.color;
      ctx.globalAlpha = 0.24;
      ctx.beginPath();
      ctx.arc(px, py, r + 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.globalAlpha = 1;

      ctx.fillStyle = p.color;
      ctx.strokeStyle = '#FCF8EE';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(px, py, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();

      ctx.fillStyle = '#FCF8EE';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.font = '700 21px Bahnschrift, Arial Narrow, Arial, sans-serif';
      ctx.fillText(String(p.num), px, py + 1);
      ctx.textBaseline = 'alphabetic';
    }

    paintLightFinish(ctx, w, h);
  }

  // =========================================================================
  // 1. HERO: GAZA SUNRISE STRIKE + JERUSALEM KNESSET 11:55 DEADLINE CLOCK
  // =========================================================================
  function paintHero(ctx, w, h) {
    const splitTop = w * 0.62;
    const splitBot = w * 0.56;

    // LEFT: BRIGHT GOLDEN-APRICOT MEDITERRANEAN SUNRISE OVER GAZA
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(0, 0); ctx.lineTo(splitTop, 0); ctx.lineTo(splitBot, h); ctx.lineTo(0, h);
    ctx.closePath(); ctx.clip();

    ctx.fillStyle = makeGrad(ctx, 0, 0, 0, h, [
      [0, '#324B74'],
      [0.34, '#8A545E'],
      [0.64, '#DE844A'],
      [0.86, '#F8C97E'],
      [1, '#FDE2A8'],
    ]);
    ctx.fillRect(0, 0, splitTop + 16, h);
    radialGlow(ctx, w * 0.14, h * 0.70, 6, 150, [
      [0, 'rgba(255,244,198,0.92)'],
      [0.5, 'rgba(248,176,92,0.38)'],
      [1, 'rgba(248,176,92,0)'],
    ]);
    paintClouds(ctx, 0, 16, splitTop, h * 0.44, 14, 'rgba(255,214,162,0.55)', 0.45, 101);

    const blastX = w * 0.36;
    const blastY = h * 0.74;
    paintSmokeColumn(ctx, blastX, blastY, h * 0.04, 82, -24, 103);
    paintFireCore(ctx, blastX, blastY - 6, 36, 104);

    // Layered warm terracotta & plum Mediterranean cityscape spanning full left half
    ctx.fillStyle = '#5E383C';
    for (const [bx, bw, bh] of [[0,62,102],[58,72,130],[126,66,114],[188,76,142],[260,66,112],[322,84,126],[402,76,108],[474,92,132],[562,78,116],[636,86,128],[718,96,112]]) {
      ctx.fillRect(bx, h - bh - 34, bw, bh + 34);
    }
    ctx.fillStyle = '#241B26';
    for (const [bx, bw, bh] of [[0,76,84],[72,56,106],[244,72,96],[312,62,76],[448,80,110],[524,78,94],[622,82,102],[700,98,86]]) {
      ctx.fillRect(bx, h - bh - 34, bw, bh + 34);
    }
    // Iconic Mosque dome & minaret backlit by golden sun
    const mx = 166, my = h - 118;
    ctx.fillStyle = '#211924';
    ctx.fillRect(mx - 30, my, 60, 88);
    ctx.beginPath(); ctx.arc(mx, my, 25, Math.PI, 0); ctx.fill();
    ctx.fillRect(mx + 34, my - 62, 11, 150);
    ctx.beginPath(); ctx.moveTo(mx + 33, my - 62); ctx.lineTo(mx + 39.5, my - 92); ctx.lineTo(mx + 46, my - 62); ctx.closePath(); ctx.fill();

    // Sunlit Mediterranean water with golden-orange shimmer
    const seaY = h - 38;
    ctx.fillStyle = makeGrad(ctx, 0, seaY, 0, h, [[0, '#2B6280'], [1, '#173A52']]);
    ctx.fillRect(0, seaY, splitTop, 40);
    const rw = mulberry32(109);
    for (let i = 0; i < 32; i++) {
      ctx.fillStyle = rw() > 0.4 ? '#F8B962' : '#FFE8A6';
      ctx.globalAlpha = 0.32 + rw() * 0.48;
      ctx.fillRect(blastX + (rw() - 0.5) * 140 - 18, seaY + 3 + rw() * 32, 18 + rw() * 44, 2.2);
    }
    ctx.globalAlpha = 1;
    ctx.restore();

    // RIGHT: ROYAL COBALT JERUSALEM TWILIGHT + KNESSET + ANTIQUE-GOLD 11:55 CLOCK
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(splitTop, 0); ctx.lineTo(w, 0); ctx.lineTo(w, h); ctx.lineTo(splitBot, h);
    ctx.closePath(); ctx.clip();

    ctx.fillStyle = makeGrad(ctx, splitBot, 0, w, h, [
      [0, '#13284A'],
      [0.58, '#234C80'],
      [1, '#4C7FB0'],
    ]);
    ctx.fillRect(splitBot - 10, 0, w - splitBot + 20, h);

    const cx = w * 0.805, cy = h * 0.34, cr = 82;
    radialGlow(ctx, cx, cy, cr * 0.4, cr * 1.65, [
      [0, 'rgba(255,222,132,0.52)'],
      [0.55, 'rgba(232,168,72,0.18)'],
      [1, 'rgba(0,0,0,0)'],
    ]);
    ctx.beginPath(); ctx.arc(cx, cy, cr + 7, 0, Math.PI * 2);
    ctx.fillStyle = makeGrad(ctx, cx - cr, cy - cr, cx + cr, cy + cr, [[0, '#FCE39C'], [0.5, '#C48D32'], [1, '#785216']]);
    ctx.fill();
    ctx.beginPath(); ctx.arc(cx, cy, cr, 0, Math.PI * 2);
    ctx.fillStyle = '#FCF6E6'; ctx.fill();

    // Bold crimson 5-minute countdown wedge (11:55 -> 12:00)
    ctx.beginPath(); ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, cr - 6, -Math.PI / 2 - Math.PI / 6, -Math.PI / 2);
    ctx.closePath(); ctx.fillStyle = 'rgba(210,44,34,0.78)'; ctx.fill();

    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI) / 6 - Math.PI / 2;
      const major = i % 3 === 0;
      ctx.strokeStyle = major ? '#142238' : 'rgba(26,44,72,0.58)';
      ctx.lineWidth = major ? 5.2 : 2.4;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * (major ? cr - 22 : cr - 13), cy + Math.sin(a) * (major ? cr - 22 : cr - 13));
      ctx.lineTo(cx + Math.cos(a) * (cr - 5), cy + Math.sin(a) * (cr - 5));
      ctx.stroke();
    }
    ctx.strokeStyle = '#111E32'; ctx.lineWidth = 7;
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx - 4, cy - cr * 0.56); ctx.stroke();
    ctx.strokeStyle = '#C8281E'; ctx.lineWidth = 5.4;
    ctx.beginPath(); ctx.moveTo(cx, cy); ctx.lineTo(cx - Math.sin(Math.PI / 6) * cr * 0.78, cy - Math.cos(Math.PI / 6) * cr * 0.78); ctx.stroke();
    ctx.fillStyle = '#B87C1E'; ctx.beginPath(); ctx.arc(cx, cy, 8, 0, Math.PI * 2); ctx.fill();

    // Sunlit Jerusalem limestone Knesset colonnade
    const ky = h * 0.63;
    ctx.fillStyle = makeGrad(ctx, w * 0.60, ky, w * 0.99, ky + 22, [[0, '#F7EFE0'], [1, '#C5B492']]);
    ctx.beginPath();
    ctx.moveTo(w * 0.61, ky); ctx.lineTo(w * 0.985, ky); ctx.lineTo(w * 0.995, ky + 20); ctx.lineTo(w * 0.60, ky + 20);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#182C4A'; ctx.fillRect(w * 0.615, ky + 20, w * 0.365, h - ky - 20);
    ctx.fillStyle = 'rgba(255,216,128,0.48)'; ctx.fillRect(w * 0.63, ky + 28, w * 0.335, h - ky - 46);
    for (let i = 0; i < 9; i++) {
      const px = w * 0.63 + (i / 8) * (w * 0.33);
      ctx.fillStyle = makeGrad(ctx, px, ky + 20, px + 13, ky + 20, [[0, '#FAF2DF'], [1, '#9E8E72']]);
      ctx.fillRect(px - 6, ky + 20, 12, h - ky - 34);
    }
    ctx.fillStyle = '#334866'; ctx.fillRect(splitBot, h - 18, w - splitBot, 18);
    ctx.restore();

    ctx.strokeStyle = '#F6F0E3'; ctx.lineWidth = 7;
    ctx.beginPath(); ctx.moveTo(splitTop, -4); ctx.lineTo(splitBot, h + 4); ctx.stroke();
    paintLightFinish(ctx, w, h);
  }

  // =========================================================================
  // 2. GULF: DIAGONAL SPLIT — LANDLOCKED RIYADH FAISALIAH TOWER + HORMUZ SEA TANKER
  // =========================================================================
  function paintGulf(ctx, w, h) {
    const splitTop = w * 0.51;
    const splitBot = w * 0.45;

    // LEFT: SUNLIT LANDLOCKED RIYADH DESERT SKYLINE + AL FAISALIAH TOWER
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(0, 0); ctx.lineTo(splitTop, 0); ctx.lineTo(splitBot, h); ctx.lineTo(0, h);
    ctx.closePath(); ctx.clip();

    ctx.fillStyle = makeGrad(ctx, 0, 0, 0, h, [
      [0, '#2B5B7E'],
      [0.44, '#8A8B94'],
      [0.74, '#E2A264'],
      [1, '#D8A262'],
    ]);
    ctx.fillRect(0, 0, splitTop + 12, h);
    paintClouds(ctx, 0, 12, splitTop, h * 0.36, 9, 'rgba(255,228,188,0.48)', 0.48, 202);

    // Distant warm desert Riyadh skyline + sandstone city base (NO ocean under Riyadh!)
    ctx.fillStyle = '#3B485E';
    for (const [bx, bw, bh] of [[0,42,74],[38,38,108],[74,42,84],[198,42,92],[236,48,72]]) {
      ctx.fillRect(bx, h * 0.80 - bh, bw, bh + 34);
    }
    ctx.fillStyle = makeGrad(ctx, 0, h * 0.80, 0, h, [[0, '#C8925A'], [1, '#7D512C']]);
    ctx.fillRect(0, h * 0.80, splitTop + 12, h * 0.20);

    const tx = w * 0.23, baseY = h * 0.84, apexY = h * 0.08, halfBase = 52, spireH = baseY - apexY;
    const hitX = tx + 38, hitY = h * 0.44;
    paintSmokeColumn(ctx, hitX + 8, hitY + 4, h * 0.04, 48, 86, 205);

    ctx.fillStyle = makeGrad(ctx, tx - halfBase, apexY, tx + halfBase, baseY, [
      [0, '#6B88A8'],
      [0.48, '#38516E'],
      [1, '#7A4232'],
    ]);
    ctx.beginPath(); ctx.moveTo(tx, apexY); ctx.lineTo(tx + halfBase, baseY); ctx.lineTo(tx - halfBase, baseY); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#E8EEF5'; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(tx, apexY); ctx.lineTo(tx - halfBase, baseY); ctx.moveTo(tx, apexY); ctx.lineTo(tx + halfBase, baseY); ctx.stroke();

    const gx = tx, gy = apexY + spireH * 0.22, gr = 15;
    radialGlow(ctx, gx, gy, 2, gr * 2.2, [[0, 'rgba(255,240,164,0.92)'], [1, 'rgba(232,164,56,0)']]);
    ctx.beginPath(); ctx.arc(gx, gy, gr, 0, Math.PI * 2);
    ctx.fillStyle = makeGrad(ctx, gx - gr, gy - gr, gx + gr, gy + gr, [[0, '#FFF8CE'], [0.55, '#E4A83C'], [1, '#8D5817']]);
    ctx.fill();
    ctx.strokeStyle = '#4B3212'; ctx.lineWidth = 1.4; ctx.stroke();
    ctx.strokeStyle = '#F5EBDA'; ctx.lineWidth = 2.8;
    ctx.beginPath(); ctx.moveTo(tx, apexY - 14); ctx.lineTo(tx, apexY + 6); ctx.stroke();

    ctx.strokeStyle = 'rgba(255,232,168,0.85)'; ctx.lineWidth = 2.6; ctx.setLineDash([8, 5]);
    ctx.beginPath(); ctx.moveTo(hitX + 95, hitY - 40); ctx.lineTo(hitX + 16, hitY - 4); ctx.stroke();
    ctx.setLineDash([]);
    paintFireCore(ctx, hitX, hitY, 30, 206);
    ctx.restore();

    // RIGHT: TURQUOISE PERSIAN GULF / STRAIT OF HORMUZ + BURNING OIL TANKER
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(splitTop, 0); ctx.lineTo(w, 0); ctx.lineTo(w, h); ctx.lineTo(splitBot, h);
    ctx.closePath(); ctx.clip();

    ctx.fillStyle = makeGrad(ctx, 0, 0, 0, h * 0.62, [
      [0, '#225982'],
      [0.54, '#6B99B8'],
      [1, '#F2CFA0'],
    ]);
    ctx.fillRect(splitBot - 10, 0, w - splitBot + 20, h * 0.62);
    paintClouds(ctx, splitBot, 10, w - splitBot, h * 0.34, 8, 'rgba(255,242,220,0.52)', 0.50, 209);

    const seaY = h * 0.59;
    ctx.fillStyle = makeGrad(ctx, 0, seaY, 0, h, [[0, '#22748E'], [0.5, '#155066'], [1, '#0C3142']]);
    ctx.fillRect(splitBot - 10, seaY, w - splitBot + 20, h - seaY);
    ctx.strokeStyle = 'rgba(218,242,248,0.72)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(splitBot - 10, seaY); ctx.lineTo(w, seaY); ctx.stroke();

    const shipX = w * 0.52, shipY = seaY + 24;
    paintSmokeColumn(ctx, shipX + 94, shipY - 14, h * 0.14, 46, 68, 210);
    paintFireCore(ctx, shipX + 92, shipY - 12, 22, 211);
    ctx.fillStyle = '#141D28';
    ctx.beginPath();
    ctx.moveTo(shipX, shipY - 14); ctx.lineTo(shipX + 212, shipY - 14); ctx.lineTo(shipX + 236, shipY - 2);
    ctx.lineTo(shipX + 216, shipY + 16); ctx.lineTo(shipX + 12, shipY + 16); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#BD3522'; ctx.fillRect(shipX + 12, shipY + 9, 204, 5.5);
    ctx.fillStyle = '#243448'; ctx.fillRect(shipX + 14, shipY - 38, 38, 24);
    ctx.fillStyle = '#C93A24'; ctx.fillRect(shipX + 20, shipY - 50, 15, 12);
    const rs = mulberry32(215);
    for (let i = 0; i < 24; i++) {
      ctx.fillStyle = rs() > 0.4 ? '#F59B42' : '#FFE08A';
      ctx.globalAlpha = 0.38 + rs() * 0.48;
      ctx.fillRect(shipX + 92 + (rs() - 0.5) * 86 - 16, shipY + 18 + rs() * (h - shipY - 24), 16 + rs() * 32, 2.4);
    }
    ctx.globalAlpha = 1;
    ctx.restore();

    ctx.strokeStyle = '#F6F0E3'; ctx.lineWidth = 7;
    ctx.beginPath(); ctx.moveTo(splitTop, -4); ctx.lineTo(splitBot, h + 4); ctx.stroke();
    paintLightFinish(ctx, w, h);
  }

  // =========================================================================
  // 3. EUROPE / ECONOMY: SUNLIT WINTER KYIV GOLDEN DOMES + CLEAN BOLD $1.6B SEAL
  // =========================================================================
  function paintUkraine(ctx, w, h) {
    // Luminous bright Ukrainian winter sky (cerulean blue fading into soft frost gold!)
    ctx.fillStyle = makeGrad(ctx, 0, 0, 0, h, [
      [0, '#2A639E'],
      [0.48, '#6DA8D6'],
      [0.82, '#CFE4F2'],
      [1, '#F5E4B8'],
    ]);
    ctx.fillRect(0, 0, w, h);
    paintClouds(ctx, 0, 10, w, h * 0.42, 12, 'rgba(255,255,255,0.72)', 0.55, 301);

    // Snow-blanketed Kyiv hills
    ctx.fillStyle = '#DFECF4';
    ctx.beginPath();
    ctx.moveTo(0, h); ctx.lineTo(0, h * 0.72);
    ctx.quadraticCurveTo(w * 0.32, h * 0.58, w * 0.62, h * 0.74);
    ctx.quadraticCurveTo(w * 0.84, h * 0.80, w, h * 0.70);
    ctx.lineTo(w, h); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#8BAAC4'; ctx.lineWidth = 2; ctx.stroke();

    function drawOnionDome(cx, baseY, rw, rh) {
      ctx.fillStyle = makeGrad(ctx, cx - rw, baseY, cx + rw, baseY, [[0, '#FFFFFF'], [0.65, '#E4ECF2'], [1, '#B8C9DA']]);
      ctx.fillRect(cx - rw * 0.82, baseY, rw * 1.64, rh * 1.45);
      ctx.fillStyle = '#36587C'; ctx.fillRect(cx - rw * 0.2, baseY + rh * 0.25, rw * 0.4, rh * 0.62);
      ctx.fillStyle = makeGrad(ctx, cx - rw, baseY - rh, cx + rw, baseY, [[0, '#FFF5BC'], [0.45, '#EAB238'], [1, '#9E6A16']]);
      ctx.beginPath();
      ctx.moveTo(cx, baseY - rh * 1.34);
      ctx.bezierCurveTo(cx + rw * 0.3, baseY - rh * 0.9, cx + rw * 1.25, baseY - rh * 0.45, cx + rw * 0.85, baseY);
      ctx.lineTo(cx - rw * 0.85, baseY);
      ctx.bezierCurveTo(cx - rw * 1.25, baseY - rh * 0.45, cx - rw * 0.3, baseY - rh * 0.9, cx, baseY - rh * 1.34);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#8F5E12'; ctx.lineWidth = 1.6; ctx.stroke();
      ctx.strokeStyle = '#D99B24'; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(cx, baseY - rh * 1.34); ctx.lineTo(cx, baseY - rh * 1.82);
      ctx.moveTo(cx - 5, baseY - rh * 1.62); ctx.lineTo(cx + 5, baseY - rh * 1.62); ctx.stroke();
    }

    // Sunlit white-limestone Kyiv St. Sophia Cathedral
    const catX = 28;
    ctx.fillStyle = makeGrad(ctx, catX - 6, h * 0.52, catX + 204, h * 0.52, [[0, '#FFFFFF'], [0.6, '#E8EFF5'], [1, '#BDD0E0']]);
    ctx.fillRect(catX, h * 0.52, 204, h * 0.48);
    ctx.strokeStyle = '#6B88A6'; ctx.lineWidth = 2; ctx.strokeRect(catX, h * 0.52, 204, h * 0.48);
    ctx.fillStyle = '#2B517A'; ctx.fillRect(catX - 6, h * 0.51, 216, 8);
    // Warm sunlit arched windows
    for (let i = 0; i < 5; i++) {
      ctx.fillStyle = '#E8AE38';
      ctx.fillRect(catX + 16 + i * 37, h * 0.62, 15, 28);
      ctx.beginPath(); ctx.arc(catX + 23.5 + i * 37, h * 0.62, 7.5, Math.PI, 0); ctx.fill();
    }
    drawOnionDome(catX + 102, h * 0.36, 31, 39);
    drawOnionDome(catX + 36, h * 0.45, 20, 26);
    drawOnionDome(catX + 168, h * 0.45, 20, 26);

    // Bold, Clean, 300px-Legible Diplomatic Gold & Navy IMF Emblem (100% Perfect Circle!)
    const mx = w * 0.74, my = h * 0.48, mr = 86;
    ctx.save();
    ctx.shadowColor = 'rgba(16,38,68,0.28)'; ctx.shadowBlur = 14; ctx.shadowOffsetY = 5;
    ctx.beginPath(); ctx.arc(mx, my, mr + 6, 0, Math.PI * 2);
    ctx.fillStyle = makeGrad(ctx, mx - mr, my - mr, mx + mr, my + mr, [[0, '#FCE6A2'], [0.5, '#C9902E'], [1, '#7D5414']]);
    ctx.fill();
    ctx.restore();
    ctx.beginPath(); ctx.arc(mx, my, mr, 0, Math.PI * 2);
    ctx.fillStyle = makeGrad(ctx, mx, my - mr, mx, my + mr, [[0, '#143866'], [1, '#0C2344']]);
    ctx.fill();
    ctx.strokeStyle = 'rgba(248,216,132,0.78)'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.arc(mx, my, mr - 10, 0, Math.PI * 2); ctx.stroke();

    ctx.textAlign = 'center';
    ctx.fillStyle = '#B8D8F5';
    ctx.font = '700 24px Bahnschrift, Arial Narrow, Arial, sans-serif';
    ctx.fillText('IMF', mx, my - 24);
    ctx.fillStyle = '#FFF3C4';
    ctx.font = '700 58px Georgia, serif';
    ctx.fillText('$1.6B', mx, my + 32);

    paintLightFinish(ctx, w, h);
  }

  // =========================================================================
  // 4. ASIA / FINANCE: HOKUSAI MORNING SKY — MT. FUJI, BANK OF JAPAN & 1.5% HIKE
  // =========================================================================
  function paintBoj(ctx, w, h) {
    // Luminous Hokusai morning woodblock sky (NO gloomy dark overlay!)
    ctx.fillStyle = makeGrad(ctx, 0, 0, 0, h, [
      [0, '#3C74A8'],
      [0.45, '#89B8DC'],
      [0.80, '#EED9BC'],
      [1, '#F6C99E'],
    ]);
    ctx.fillRect(0, 0, w, h);
    radialGlow(ctx, w * 0.22, h * 0.44, 6, 130, [[0, 'rgba(255,244,210,0.85)'], [1, 'rgba(255,220,160,0)']]);
    paintClouds(ctx, 0, 12, w, h * 0.34, 10, 'rgba(255,252,244,0.65)', 0.52, 401);

    // Majestic indigo & snow-capped Mount Fuji
    ctx.fillStyle = '#3B5478';
    ctx.beginPath();
    ctx.moveTo(-24, h * 0.74);
    ctx.quadraticCurveTo(w * 0.08, h * 0.56, w * 0.17, h * 0.20);
    ctx.lineTo(w * 0.235, h * 0.20);
    ctx.quadraticCurveTo(w * 0.325, h * 0.56, w * 0.48, h * 0.74);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#FCF7EE';
    ctx.beginPath();
    ctx.moveTo(w * 0.17, h * 0.20); ctx.lineTo(w * 0.235, h * 0.20);
    ctx.lineTo(w * 0.275, h * 0.35); ctx.lineTo(w * 0.222, h * 0.315);
    ctx.lineTo(w * 0.202, h * 0.365); ctx.lineTo(w * 0.176, h * 0.315);
    ctx.lineTo(w * 0.130, h * 0.35); ctx.closePath(); ctx.fill();

    // Sunlit Bank of Japan Neo-Baroque Granite Facade (left 50%)
    const bx = 26, by = h * 0.48, bw = 412, bh = h * 0.52;
    ctx.fillStyle = '#2F7A74';
    ctx.beginPath(); ctx.ellipse(bx + bw * 0.5, by + 2, 64, 32, 0, Math.PI, 0); ctx.fill();
    ctx.strokeStyle = '#88CFC5'; ctx.lineWidth = 2; ctx.stroke();

    ctx.fillStyle = makeGrad(ctx, bx, by, bx, h, [[0, '#F5EFE0'], [0.6, '#DBD0B8'], [1, '#A99C82']]);
    ctx.fillRect(bx, by, bw, bh);
    ctx.strokeStyle = '#5C5344'; ctx.lineWidth = 1.6; ctx.strokeRect(bx, by, bw, bh);
    ctx.fillStyle = '#FAF4E8'; ctx.fillRect(bx - 6, by - 4, bw + 12, 11);
    ctx.beginPath(); ctx.moveTo(bx + bw * 0.28, by - 4); ctx.lineTo(bx + bw * 0.5, by - 30); ctx.lineTo(bx + bw * 0.72, by - 4); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#243248'; ctx.fillRect(bx + 22, by + 18, bw - 44, bh - 22);
    for (let i = 0; i < 9; i++) {
      const colX = bx + 28 + i * 42;
      ctx.fillStyle = '#F5EDD8'; ctx.fillRect(colX, by + 16, 13, bh - 20);
      if (i < 8) {
        ctx.fillStyle = '#F6CE74';
        ctx.fillRect(colX + 18, by + 32, 15, 24);
      }
    }

    // Bold, Clean, Sunlit Financial Step-Chart Panel on Right (full unobstructed card!)
    const cl = w * 0.54, cr = w * 0.96, cBot = h - 18;
    ctx.save();
    ctx.shadowColor = 'rgba(20,34,54,0.22)'; ctx.shadowBlur = 12; ctx.shadowOffsetY = 4;
    ctx.fillStyle = 'rgba(252,248,238,0.95)';
    ctx.beginPath(); ctx.roundRect(cl - 12, 14, cr - cl + 22, cBot - 14, 8); ctx.fill();
    ctx.restore();
    ctx.strokeStyle = '#8C2A3C'; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.roundRect(cl - 12, 14, cr - cl + 22, cBot - 14, 8); ctx.stroke();

    // Bold ascending vermilion rate step-chart
    const span = cr - cl - 20;
    const pts = [
      [cl + 4, cBot - 16], [cl + 4 + span * 0.28, cBot - 16],
      [cl + 4 + span * 0.28, cBot - 44], [cl + 4 + span * 0.54, cBot - 44],
      [cl + 4 + span * 0.54, cBot - 78], [cl + 4 + span * 0.78, cBot - 78],
      [cl + 4 + span * 0.78, cBot - 118], [cr - 10, cBot - 118],
    ];
    ctx.fillStyle = makeGrad(ctx, cl, 96, cl, cBot - 8, [[0, 'rgba(186,44,44,0.34)'], [1, 'rgba(186,44,44,0.04)']]);
    ctx.beginPath(); ctx.moveTo(pts[0][0], cBot - 8);
    for (const [px, py] of pts) ctx.lineTo(px, py);
    ctx.lineTo(pts[pts.length - 1][0], cBot - 8); ctx.closePath(); ctx.fill();

    ctx.strokeStyle = '#B82824'; ctx.lineWidth = 6.5; ctx.lineJoin = 'round';
    ctx.beginPath(); pts.forEach(([px, py], i) => (i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py))); ctx.stroke();
    ctx.fillStyle = '#B82824'; ctx.beginPath(); ctx.arc(cr - 12, cBot - 118, 9, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#FFF8E8'; ctx.beginPath(); ctx.arc(cr - 12, cBot - 118, 4, 0, Math.PI * 2); ctx.fill();

    // Giant 300px-readable rate figure (100% undistorted!)
    ctx.textAlign = 'left';
    ctx.fillStyle = '#6E2232';
    ctx.font = '700 22px Bahnschrift, Arial Narrow, Arial, sans-serif';
    ctx.fillText('BOJ RATE', cl + 4, 44);
    ctx.fillStyle = '#151B26';
    ctx.font = '700 62px Georgia, serif';
    ctx.fillText('1.5%', cl + 4, 102);

    paintLightFinish(ctx, w, h);
  }

  // =========================================================================
  // 5. AFRICA / HEALTH: BRIGHT EMERALD DAYLIGHT VIRUNGA + WHO MEDICAL CONVOY
  // =========================================================================
  function paintCongo(ctx, w, h) {
    // Lush sunlit equatorial daylight sky over Virunga peaks
    ctx.fillStyle = makeGrad(ctx, 0, 0, 0, h, [
      [0, '#4E9484'],
      [0.44, '#8FC4B4'],
      [0.74, '#DDECE4'],
      [1, '#8C5234'],
    ]);
    ctx.fillRect(0, 0, w, h);
    paintClouds(ctx, 0, 8, w, h * 0.34, 10, 'rgba(255,255,255,0.68)', 0.56, 501);

    // Layered Virunga volcanic mountains in vibrant rainforest greens
    ctx.fillStyle = '#2B6E57';
    ctx.beginPath();
    ctx.moveTo(0, h); ctx.lineTo(0, h * 0.52); ctx.lineTo(w * 0.18, h * 0.30);
    ctx.lineTo(w * 0.36, h * 0.48); ctx.lineTo(w * 0.54, h * 0.22);
    ctx.lineTo(w * 0.74, h * 0.46); ctx.lineTo(w * 0.90, h * 0.28);
    ctx.lineTo(w, h * 0.42); ctx.lineTo(w, h); ctx.closePath(); ctx.fill();

    // Soft valley mist band
    paintClouds(ctx, 0, h * 0.44, w, h * 0.20, 14, 'rgba(244,252,248,0.68)', 0.52, 502);

    ctx.fillStyle = '#194F3D';
    ctx.beginPath();
    ctx.moveTo(0, h); ctx.lineTo(0, h * 0.66);
    ctx.quadraticCurveTo(w * 0.3, h * 0.56, w * 0.62, h * 0.66);
    ctx.quadraticCurveTo(w * 0.84, h * 0.58, w, h * 0.64);
    ctx.lineTo(w, h); ctx.closePath(); ctx.fill();

    // Sunlit red-laterite humanitarian supply road
    ctx.fillStyle = makeGrad(ctx, 0, h * 0.70, 0, h, [[0, '#A8623E'], [1, '#6E3B22']]);
    ctx.beginPath();
    ctx.moveTo(0, h * 0.84); ctx.quadraticCurveTo(w * 0.42, h * 0.68, w, h * 0.74);
    ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.closePath(); ctx.fill();

    // Crisp sunlit White WHO Humanitarian Medical 4x4 Ambulance
    const tx = w * 0.11, ty = h * 0.43;
    ctx.fillStyle = 'rgba(32,18,10,0.34)';
    ctx.beginPath(); ctx.ellipse(tx + 104, ty + 102, 108, 12, 0, 0, Math.PI * 2); ctx.fill();
    // Roof rack + crates
    ctx.fillStyle = '#36444E'; ctx.fillRect(tx + 10, ty - 5, 114, 7);
    ctx.fillStyle = '#D4AC6A'; ctx.fillRect(tx + 18, ty - 14, 38, 11);
    ctx.fillStyle = '#2A78A8'; ctx.fillRect(tx + 64, ty - 12, 34, 9);
    // White medical box
    ctx.fillStyle = makeGrad(ctx, tx, ty, tx, ty + 82, [[0, '#FFFFFF'], [0.75, '#EAE4D4'], [1, '#C2B49E']]);
    ctx.strokeStyle = '#1B252C'; ctx.lineWidth = 3.2;
    ctx.beginPath(); ctx.roundRect(tx, ty + 6, 138, 74, 5); ctx.fill(); ctx.stroke();
    // Cab
    ctx.fillStyle = '#F7F3E8';
    ctx.beginPath();
    ctx.moveTo(tx + 138, ty + 24); ctx.lineTo(tx + 178, ty + 24); ctx.lineTo(tx + 200, ty + 52);
    ctx.lineTo(tx + 200, ty + 80); ctx.lineTo(tx + 138, ty + 80); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#387694';
    ctx.beginPath();
    ctx.moveTo(tx + 146, ty + 32); ctx.lineTo(tx + 174, ty + 32); ctx.lineTo(tx + 188, ty + 52);
    ctx.lineTo(tx + 146, ty + 52); ctx.closePath(); ctx.fill();
    // Large bold crimson medical cross
    ctx.fillStyle = '#BE2620';
    ctx.fillRect(tx + 58, ty + 18, 22, 48);
    ctx.fillRect(tx + 45, ty + 31, 48, 22);
    for (const wx of [tx + 38, tx + 166]) {
      ctx.fillStyle = '#181C22'; ctx.beginPath(); ctx.arc(wx, ty + 84, 21, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#C8CED4'; ctx.lineWidth = 3.5; ctx.beginPath(); ctx.arc(wx, ty + 84, 9, 0, Math.PI * 2); ctx.stroke();
    }

    // Crisp crimson/white checkpoint roadblock ahead
    const bx = w * 0.67, by = h * 0.54;
    ctx.fillStyle = '#1B2028'; ctx.fillRect(bx, by - 12, 12, 92); ctx.fillRect(bx + 126, by, 10, 82);
    ctx.save(); ctx.translate(bx + 4, by + 12);
    ctx.fillStyle = '#FFFDF7'; ctx.fillRect(0, 0, 128, 18);
    ctx.fillStyle = '#C42820';
    for (let s = 0; s < 5; s++) {
      ctx.beginPath(); ctx.moveTo(s * 26 + 8, 0); ctx.lineTo(s * 26 + 21, 0); ctx.lineTo(s * 26 + 11, 18); ctx.lineTo(s * 26 - 2, 18); ctx.closePath(); ctx.fill();
    }
    ctx.strokeStyle = '#1B2028'; ctx.lineWidth = 2.2; ctx.strokeRect(0, 0, 128, 18);
    ctx.restore();
    // Flashing beacon
    radialGlow(ctx, bx + 6, by - 16, 2, 26, [[0, 'rgba(255,86,62,0.92)'], [1, 'rgba(220,40,30,0)']]);
    ctx.fillStyle = '#E6382C'; ctx.beginPath(); ctx.arc(bx + 6, by - 16, 8, 0, Math.PI * 2); ctx.fill();

    paintLightFinish(ctx, w, h);
  }

  // =========================================================================
  // 6. AMERICAS: SUNLIT DAYLIGHT CAPITOL DOME + BRASÍLIA NIEMEYER SCALES
  // =========================================================================
  function paintAmericas(ctx, w, h) {
    const midX = w * 0.5;

    // LEFT: BRIGHT WASHINGTON MORNING SKY + SUNLIT WHITE U.S. CAPITOL DOME
    ctx.save();
    ctx.beginPath(); ctx.rect(0, 0, midX, h); ctx.clip();
    ctx.fillStyle = makeGrad(ctx, 0, 0, 0, h, [[0, '#2B64A0'], [0.58, '#7EB4DE'], [1, '#F2DFC0']]);
    ctx.fillRect(0, 0, midX, h);
    paintClouds(ctx, 0, 14, midX, h * 0.4, 8, 'rgba(255,255,255,0.68)', 0.52, 601);

    const cx = midX * 0.46;
    ctx.fillStyle = '#FFF9EC';
    ctx.fillRect(cx - 3.5, 34, 7, 18);
    ctx.beginPath(); ctx.ellipse(cx, 60, 17, 9, 0, Math.PI, 0); ctx.fill();
    ctx.fillRect(cx - 13, 60, 26, 18);
    ctx.fillStyle = makeGrad(ctx, cx - 64, 76, cx + 64, 152, [[0, '#FFFFFF'], [0.52, '#ECE5D6'], [1, '#B4C0D0']]);
    ctx.beginPath();
    ctx.moveTo(cx - 64, 150); ctx.bezierCurveTo(cx - 62, 94, cx - 30, 76, cx, 76);
    ctx.bezierCurveTo(cx + 30, 76, cx + 62, 94, cx + 64, 150); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(54,72,96,0.35)'; ctx.lineWidth = 1.8;
    for (const rx of [-40, -20, 0, 20, 40]) {
      ctx.beginPath(); ctx.moveTo(cx + rx, 150); ctx.quadraticCurveTo(cx + rx * 0.68, 96, cx, 76); ctx.stroke();
    }
    ctx.fillStyle = '#F0E8D6'; ctx.fillRect(cx - 82, 150, 164, 15);
    ctx.fillStyle = '#1D3354'; ctx.fillRect(cx - 116, 165, 232, h - 165);
    for (let i = 0; i < 9; i++) {
      ctx.fillStyle = '#F5EFE0'; ctx.fillRect(cx - 102 + i * 24, 172, 9, h - 172);
    }
    // Crisp bold '28 stamp in clear unobstructed top-left of Washington sky
    ctx.fillStyle = '#B82820';
    ctx.beginPath(); ctx.roundRect(18, 18, 72, 38, 5); ctx.fill();
    ctx.fillStyle = '#FFF9EE'; ctx.textAlign = 'center';
    ctx.font = '700 28px Bahnschrift, Arial Narrow, Arial, sans-serif';
    ctx.fillText('’28', 54, 47);
    ctx.restore();

    // RIGHT: RADIANT BRAZILIAN EMERALD-GOLD DAYLIGHT + NIEMEYER STF ARCHES & SCALES
    ctx.save();
    ctx.beginPath(); ctx.rect(midX, 0, midX, h); ctx.clip();
    ctx.fillStyle = makeGrad(ctx, midX, 0, midX, h, [[0, '#126E4D'], [0.52, '#3DA37C'], [0.85, '#DFC476'], [1, '#F6DF9E']]);
    ctx.fillRect(midX, 0, midX, h);

    const bx = midX + midX * 0.5;
    // Niemeyer white marble colonnade spanning full right half
    const stfY = 158;
    ctx.fillStyle = '#123A2B'; ctx.fillRect(midX, stfY + 12, midX, h - stfY - 12);
    ctx.fillStyle = '#FAF5E8'; ctx.fillRect(midX + 16, stfY, midX - 32, 14);
    for (let i = 0; i < 6; i++) {
      const px = midX + 42 + i * 52;
      ctx.fillStyle = '#FBF6EA';
      ctx.beginPath();
      ctx.moveTo(px - 16, stfY + 13); ctx.quadraticCurveTo(px - 2, stfY + 46, px - 4, h);
      ctx.lineTo(px + 4, h); ctx.quadraticCurveTo(px + 2, stfY + 46, px + 16, stfY + 13); ctx.closePath(); ctx.fill();
    }
    // Bold Luminous Gold Scales of Justice
    const sx = bx, sy = 78;
    radialGlow(ctx, sx, sy, 4, 88, [[0, 'rgba(255,240,164,0.52)'], [1, 'rgba(255,240,164,0)']]);
    ctx.strokeStyle = '#FFF2B2'; ctx.lineWidth = 5; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(sx, sy - 42); ctx.lineTo(sx, sy + 52);
    ctx.moveTo(sx - 56, sy - 16); ctx.lineTo(sx + 56, sy - 16);
    ctx.moveTo(sx - 26, sy + 52); ctx.lineTo(sx + 26, sy + 52); ctx.stroke();
    for (const dir of [-1, 1]) {
      const px = sx + dir * 56, py = sy + 24;
      ctx.strokeStyle = '#FFF2B2'; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.moveTo(px, sy - 16); ctx.lineTo(px - 22, py); ctx.moveTo(px, sy - 16); ctx.lineTo(px + 22, py); ctx.stroke();
      ctx.fillStyle = '#FBD462'; ctx.beginPath(); ctx.arc(px, py, 22, 0, Math.PI); ctx.fill();
    }
    ctx.restore();

    ctx.strokeStyle = '#F6F0E3'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(midX, 0); ctx.lineTo(midX, h); ctx.stroke();
    paintLightFinish(ctx, w, h);
  }

  // =========================================================================
  // 7. OCEANIA / SOCIETY: LUMINOUS BONDI BEACH CANDLELIGHT VIGIL
  // =========================================================================
  function paintBondi(ctx, w, h) {
    // Rich coastal sapphire-to-golden-horizon twilight (luminous accent scene!)
    ctx.fillStyle = makeGrad(ctx, 0, 0, 0, h * 0.56, [
      [0, '#10274B'],
      [0.54, '#245282'],
      [1, '#79A2BD'],
    ]);
    ctx.fillRect(0, 0, w, h);

    // Prominent Southern Cross stars
    for (const [sx, sy, sr] of [[w*0.79,28,3.6],[w*0.79,72,4.2],[w*0.74,48,3.2],[w*0.84,44,3.0],[w*0.818,58,2.2]]) {
      radialGlow(ctx, sx, sy, 0.5, sr * 4, [[0, 'rgba(255,248,216,0.95)'], [1, 'rgba(180,218,255,0)']]);
      ctx.fillStyle = '#FFFCE6'; ctx.beginPath(); ctx.arc(sx, sy, sr, 0, Math.PI * 2); ctx.fill();
    }

    // North & South Bondi headlands + illuminated Pavilion arches
    ctx.fillStyle = '#15253B';
    ctx.beginPath(); ctx.moveTo(0, h*0.52); ctx.lineTo(0, h*0.28); ctx.lineTo(w*0.16, h*0.36); ctx.lineTo(w*0.30, h*0.50); ctx.closePath(); ctx.fill();
    ctx.beginPath(); ctx.moveTo(w, h*0.52); ctx.lineTo(w, h*0.26); ctx.lineTo(w*0.80, h*0.36); ctx.lineTo(w*0.66, h*0.50); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#223652'; ctx.fillRect(10, h*0.38, 86, 26);
    ctx.fillStyle = 'rgba(255,214,126,0.82)';
    for (let a = 0; a < 4; a++) { ctx.beginPath(); ctx.arc(22 + a * 20, h*0.47, 7, Math.PI, 0); ctx.fill(); }

    // Turquoise-cobalt Pacific bay & moonlit crescent surf (lifted above bottom bar!)
    ctx.fillStyle = makeGrad(ctx, 0, h*0.42, 0, h*0.64, [[0, '#1D6B8C'], [1, '#12465E']]);
    ctx.fillRect(0, h*0.42, w, h*0.24);
    ctx.strokeStyle = 'rgba(248,246,238,0.92)'; ctx.lineWidth = 4.5;
    ctx.beginPath(); ctx.moveTo(0, h*0.58); ctx.quadraticCurveTo(w*0.5, h*0.44, w, h*0.58); ctx.stroke();

    // Dark crescent sand bathed in radiant collective candlelight glow!
    ctx.fillStyle = '#23202B';
    ctx.beginPath(); ctx.moveTo(0, h*0.60); ctx.quadraticCurveTo(w*0.5, h*0.46, w, h*0.60);
    ctx.lineTo(w, h); ctx.lineTo(0, h); ctx.closePath(); ctx.fill();
    radialGlow(ctx, w*0.5, h*0.72, 24, w*0.54, [[0, 'rgba(255,204,88,0.72)'], [0.6, 'rgba(236,148,46,0.28)'], [1, 'rgba(236,148,46,0)']]);

    const randC = mulberry32(708);
    for (let row = 0; row < 3; row++) {
      const cnt = 34 - row * 5;
      for (let i = 0; i < cnt; i++) {
        const t = (i + 0.5) / cnt;
        const px = 12 + t * (w - 24) + (randC() - 0.5) * 8;
        const ay = h * (0.63 + row * 0.085) - Math.sin(t * Math.PI) * (20 - row * 4);
        const s = 0.78 + row * 0.2;
        ctx.fillStyle = row === 2 ? '#111018' : '#191722';
        ctx.beginPath(); ctx.arc(px, ay - 12 * s, 4.8 * s, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.moveTo(px - 8.5 * s, ay + 12 * s); ctx.quadraticCurveTo(px, ay - 9 * s, px + 8.5 * s, ay + 12 * s); ctx.closePath(); ctx.fill();
      }
    }
    for (let i = 0; i < 68; i++) {
      const t = (i + 0.5) / 68;
      const cx = 14 + t * (w - 28) + (randC() - 0.5) * 20;
      const d = randC();
      const by = h * (0.64 + d * 0.18) - Math.sin(t * Math.PI) * 18;
      radialGlow(ctx, cx, by, 1, 13 + d * 17, [[0, 'rgba(255,250,206,0.96)'], [0.38, 'rgba(255,198,78,0.58)'], [1, 'rgba(240,132,32,0)']]);
      ctx.fillStyle = '#FFF9D0';
      ctx.beginPath(); ctx.ellipse(cx, by, 2.2 + d * 1.4, 4.5 + d * 3, 0, 0, Math.PI * 2); ctx.fill();
    }
    paintLightFinish(ctx, w, h);
  }

  // =========================================================================
  // 8. GLOBAL SPORT: VIBRANT COBALT YAS MARINA F1 + SUNLIT TURQUOISE BEIJING 25m
  // =========================================================================
  function paintSport(ctx, w, h) {
    const splitTop = w * 0.54, splitBot = w * 0.46;

    // LEFT: VIBRANT FLOODLIT YAS MARINA NIGHT FINALE (ZERO tiny blurred bottom labels!)
    ctx.save();
    ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(splitTop, 0); ctx.lineTo(splitBot, h); ctx.lineTo(0, h); ctx.closePath(); ctx.clip();
    ctx.fillStyle = makeGrad(ctx, 0, 0, 0, h, [[0, '#182452'], [0.55, '#2E3578'], [1, '#1B2438']]);
    ctx.fillRect(0, 0, splitTop + 10, h);
    for (let k = 0; k < 4; k++) {
      ctx.strokeStyle = k % 2 === 0 ? 'rgba(154,142,255,0.72)' : 'rgba(92,220,248,0.58)';
      ctx.lineWidth = 3.2 - k * 0.4;
      ctx.beginPath(); ctx.moveTo(10 + k * 12, h * 0.58); ctx.quadraticCurveTo(w * 0.24, h * (0.12 + k * 0.06), splitTop - 10 - k * 8, h * 0.58); ctx.stroke();
    }
    ctx.fillStyle = '#202B3E'; ctx.fillRect(0, h * 0.58, splitTop, h * 0.42);
    for (let k = 0; k < 12; k++) {
      ctx.fillStyle = k % 2 === 0 ? '#2D8CE0' : '#F4F7FA';
      ctx.fillRect(k * 34, h * 0.58, 34, 8);
    }
    // Checkered flag crisp top-left (unobstructed!)
    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < 4; c++) {
        ctx.fillStyle = (r + c) % 2 === 0 ? '#FCF8EE' : '#181E2C';
        ctx.fillRect(18 + c * 14, 16 + r * 14, 14, 14);
      }
    }
    // High-speed streaks + Red Bull F1 Car
    ctx.save();
    ctx.translate(48, h * 0.44);
    ctx.fillStyle = 'rgba(0,0,0,0.45)'; ctx.beginPath(); ctx.ellipse(115, 72, 108, 11, 0, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#122248'; ctx.fillRect(8, 22, 24, 34);
    ctx.fillStyle = '#E62A36'; ctx.fillRect(10, 22, 20, 8);
    ctx.fillStyle = '#142652';
    ctx.beginPath(); ctx.moveTo(20, 56); ctx.lineTo(62, 30); ctx.lineTo(118, 22); ctx.lineTo(156, 38); ctx.lineTo(222, 50); ctx.lineTo(232, 62); ctx.lineTo(20, 62); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#E62A36';
    ctx.beginPath(); ctx.moveTo(92, 24); ctx.lineTo(120, 20); ctx.lineTo(138, 40); ctx.lineTo(86, 44); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#FBD028';
    ctx.beginPath(); ctx.moveTo(194, 46); ctx.lineTo(224, 51); ctx.lineTo(232, 60); ctx.lineTo(198, 60); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#FCE062'; ctx.beginPath(); ctx.arc(122, 29, 7, 0, Math.PI * 2); ctx.fill();
    for (const [wx, wr] of [[52, 20], [186, 19]]) {
      ctx.fillStyle = '#0B0E14'; ctx.beginPath(); ctx.arc(wx, 60, wr, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#EE323E'; ctx.lineWidth = 3.8; ctx.beginPath(); ctx.arc(wx, 60, wr - 5, 0, Math.PI * 2); ctx.stroke();
    }
    ctx.restore();
    ctx.restore();

    // RIGHT: SPARKLING SUNLIT TURQUOISE BEIJING WATER CUBE + 22.57s SWIM WR
    ctx.save();
    ctx.beginPath(); ctx.moveTo(splitTop, 0); ctx.lineTo(w, 0); ctx.lineTo(w, h); ctx.lineTo(splitBot, h); ctx.closePath(); ctx.clip();
    ctx.fillStyle = makeGrad(ctx, splitBot, 0, w, h, [[0, '#147E9E'], [0.5, '#25A8CA'], [1, '#126D88']]);
    ctx.fillRect(splitBot - 10, 0, w - splitBot + 20, h);
    ctx.strokeStyle = 'rgba(202,248,255,0.58)'; ctx.lineWidth = 2;
    for (const poly of [
      [[w*0.50,8],[w*0.64,4],[w*0.67,52],[w*0.55,66]],
      [[w*0.64,4],[w*0.80,10],[w*0.83,58],[w*0.67,52]],
      [[w*0.80,10],[w*0.97,4],[w*0.98,60],[w*0.83,58]]
    ]) {
      ctx.fillStyle = 'rgba(180,244,255,0.16)';
      ctx.beginPath(); poly.forEach(([px, py], i) => (i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py))); ctx.closePath(); ctx.fill(); ctx.stroke();
    }
    for (const [ly, col] of [[h*0.48, '#FBE072'], [h*0.68, '#F05B4A']]) {
      ctx.strokeStyle = col; ctx.lineWidth = 5; ctx.setLineDash([12, 7]);
      ctx.beginPath(); ctx.moveTo(splitBot, ly); ctx.lineTo(w, ly); ctx.stroke();
    }
    ctx.setLineDash([]);
    const sy = h * 0.58;
    ctx.strokeStyle = 'rgba(255,255,255,0.94)'; ctx.lineWidth = 5.5; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(splitBot + 10, sy + 2); ctx.bezierCurveTo(w*0.58, sy - 14, w*0.68, sy + 14, w*0.78, sy - 2); ctx.stroke();
    ctx.fillStyle = '#082E3E';
    ctx.beginPath(); ctx.ellipse(w*0.79, sy - 1, 20, 8, -0.08, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(w*0.845, sy - 3, 8.5, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#082E3E'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.moveTo(w*0.78, sy - 4); ctx.quadraticCurveTo(w*0.81, sy - 26, w*0.865, sy - 10); ctx.stroke();

    // Big bold 300px-readable World Record time (100% undistorted!)
    ctx.fillStyle = 'rgba(7,36,52,0.88)';
    ctx.beginPath(); ctx.roundRect(w - 178, 14, 164, 54, 6); ctx.fill();
    ctx.strokeStyle = '#A6F2FF'; ctx.lineWidth = 2.2; ctx.stroke();
    ctx.textAlign = 'center';
    ctx.fillStyle = '#FFF5C4';
    ctx.font = '700 38px Georgia, serif';
    ctx.fillText('22.57s', w - 96, 53);
    ctx.restore();

    ctx.strokeStyle = '#F6F0E3'; ctx.lineWidth = 7;
    ctx.beginPath(); ctx.moveTo(splitTop, -4); ctx.lineTo(splitBot, h + 4); ctx.stroke();
    paintLightFinish(ctx, w, h);
  }

  // =========================================================================
  // 9. SEOUL: CHEONG WA DAE (BLUE HOUSE) COBALT TILED ROOF + MT. BUGAKSAN
  // =========================================================================
  function paintSeoul(ctx, w, h) {
    ctx.fillStyle = makeGrad(ctx, 0, 0, 0, h, [[0, '#3876AE'], [0.52, '#92C2E4'], [1, '#EFE6D2']]);
    ctx.fillRect(0, 0, w, h);
    paintClouds(ctx, 0, 10, w, h * 0.35, 8, 'rgba(255,255,255,0.72)', 0.55, 901);

    // Granite Mount Bugaksan backdrop behind Blue House
    ctx.fillStyle = '#4B6682';
    ctx.beginPath();
    ctx.moveTo(0, h); ctx.lineTo(0, h * 0.56); ctx.quadraticCurveTo(w * 0.26, h * 0.28, w * 0.50, h * 0.16);
    ctx.quadraticCurveTo(w * 0.76, h * 0.28, w, h * 0.52); ctx.lineTo(w, h); ctx.closePath(); ctx.fill();
    // Pine foothills
    ctx.fillStyle = '#254C3C';
    ctx.beginPath();
    ctx.moveTo(0, h); ctx.lineTo(0, h * 0.68); ctx.quadraticCurveTo(w * 0.5, h * 0.54, w, h * 0.66);
    ctx.lineTo(w, h); ctx.closePath(); ctx.fill();

    // Sunlit stone lawn foreground
    ctx.fillStyle = '#4F7C4D';
    ctx.fillRect(0, h * 0.72, w, h * 0.28);
    ctx.fillStyle = '#E6DDC6';
    ctx.beginPath(); ctx.moveTo(w * 0.38, h * 0.72); ctx.lineTo(w * 0.62, h * 0.72); ctx.lineTo(w * 0.74, h); ctx.lineTo(w * 0.26, h); ctx.closePath(); ctx.fill();

    // Iconic Cheong Wa Dae Main Hall + Sweeping Cobalt-Blue Giwa Roof (lifted cleanly above bottom bar!)
    const bx = w * 0.16, bw = w * 0.68, wallY = h * 0.48, wallH = h * 0.26;
    ctx.fillStyle = '#F2ECE0';
    ctx.fillRect(bx + 24, wallY, bw - 48, wallH);
    ctx.fillStyle = '#1E2D3D';
    ctx.fillRect(bx + 36, wallY + 12, bw - 72, wallH - 18);
    // Warm traditional colonnade pillars
    for (let i = 0; i < 7; i++) {
      ctx.fillStyle = '#E6D8BA';
      ctx.fillRect(bx + 44 + i * ((bw - 98) / 6), wallY + 10, 9, wallH - 14);
    }
    // Sweeping lower & upper cobalt-blue tiled Korean roofs
    function drawBlueRoof(cx, y, rw, rh) {
      ctx.fillStyle = makeGrad(ctx, cx, y - rh, cx, y + 6, [[0, '#134982'], [0.55, '#1D6CB8'], [1, '#103D6E']]);
      ctx.beginPath();
      ctx.moveTo(cx - rw * 0.56, y + 4);
      ctx.quadraticCurveTo(cx - rw * 0.35, y - rh * 0.35, cx - rw * 0.26, y - rh);
      ctx.lineTo(cx + rw * 0.26, y - rh);
      ctx.quadraticCurveTo(cx + rw * 0.35, y - rh * 0.35, cx + rw * 0.56, y + 4);
      ctx.quadraticCurveTo(cx, y - 6, cx - rw * 0.56, y + 4);
      ctx.closePath(); ctx.fill();
      ctx.strokeStyle = '#9ED4F7'; ctx.lineWidth = 2.2; ctx.stroke();
    }
    drawBlueRoof(w * 0.5, wallY + 6, bw * 1.06, 36);
    drawBlueRoof(w * 0.5, wallY - 22, bw * 0.74, 34);
    paintLightFinish(ctx, w, h);
  }

  // =========================================================================
  // 10. SOUTH AFRICA: TRANSNET PORT CRANES + CYBER FORCE MAJEURE LOCK
  // =========================================================================
  function paintTransnet(ctx, w, h) {
    ctx.fillStyle = makeGrad(ctx, 0, 0, 0, h * 0.74, [[0, '#3675A8'], [0.58, '#8CC0DF'], [1, '#F2D8B0']]);
    ctx.fillRect(0, 0, w, h);
    paintClouds(ctx, 0, 8, w, h * 0.32, 8, 'rgba(255,255,255,0.68)', 0.52, 910);

    // Coastal harbor sea & concrete quay (lifted cleanly above bottom bar!)
    ctx.fillStyle = '#1D5E78'; ctx.fillRect(0, h * 0.60, w, h * 0.40);
    ctx.fillStyle = '#737A82'; ctx.fillRect(0, h * 0.66, w, h * 0.34);

    // Towering red-and-white container port gantry cranes
    ctx.strokeStyle = '#B82E25'; ctx.lineWidth = 5;
    for (const cx of [w * 0.18, w * 0.82]) {
      ctx.beginPath();
      ctx.moveTo(cx - 24, h * 0.66); ctx.lineTo(cx - 10, h * 0.18); ctx.lineTo(cx + 10, h * 0.18); ctx.lineTo(cx + 24, h * 0.66);
      ctx.moveTo(cx - 46, h * 0.28); ctx.lineTo(cx + 58, h * 0.16);
      ctx.stroke();
    }

    // Colorful stacked shipping containers along quay
    const boxes = [
      [18, 128, 72, 26, '#C23A2B'], [94, 128, 72, 26, '#1E588A'], [220, 128, 72, 26, '#D48C28'], [296, 128, 72, 26, '#1B6E52'],
      [38, 100, 72, 26, '#246696'], [268, 100, 72, 26, '#B8342A'],
    ];
    for (const [bx, by, bw, bh, col] of boxes) {
      const sy = h * (by / 200), sh = h * (bh / 200), sx = w * (bx / 384), sw = w * (bw / 384);
      ctx.fillStyle = col; ctx.fillRect(sx, sy, sw, sh);
      ctx.strokeStyle = '#18202A'; ctx.lineWidth = 1.8; ctx.strokeRect(sx, sy, sw, sh);
    }

    // Crisp Navy & Amber Cyber Lock Shield in Center (unobstructed!)
    const sx = w * 0.50, sy = h * 0.49;
    ctx.save();
    ctx.shadowColor = 'rgba(14,22,36,0.35)'; ctx.shadowBlur = 12; ctx.shadowOffsetY = 4;
    ctx.fillStyle = '#132238';
    ctx.strokeStyle = '#F6C654'; ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(sx, sy - 58); ctx.lineTo(sx + 48, sy - 38); ctx.lineTo(sx + 48, sy + 6);
    ctx.quadraticCurveTo(sx + 46, sy + 44, sx, sy + 62);
    ctx.quadraticCurveTo(sx - 46, sy + 44, sx - 48, sy + 6);
    ctx.lineTo(sx - 48, sy - 38); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.restore();
    // Padlock icon inside shield
    ctx.strokeStyle = '#F8D470'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.arc(sx, sy - 10, 16, Math.PI, 0); ctx.stroke();
    ctx.fillStyle = '#E84A38';
    ctx.beginPath(); ctx.roundRect(sx - 22, sy - 8, 44, 34, 4); ctx.fill();
    ctx.fillStyle = '#FFF5D8'; ctx.beginPath(); ctx.arc(sx, sy + 8, 5.5, 0, Math.PI * 2); ctx.fill();

    paintLightFinish(ctx, w, h);
  }

  // =========================================================================
  // 11. AMERICAS WEATHER & CIVIC: ARKANSAS TORNADO OVER OZARK PLAINS
  // =========================================================================
  function paintWeather(ctx, w, h) {
    ctx.fillStyle = makeGrad(ctx, 0, 0, 0, h, [[0, '#2C3D52'], [0.46, '#627B8E'], [0.76, '#D8A66E'], [1, '#7A5434']]);
    ctx.fillRect(0, 0, w, h);
    // Dramatic brooding supercell storm cloud wall
    paintClouds(ctx, 0, 0, w, h * 0.40, 20, 'rgba(34,46,62,0.78)', 0.65, 920);
    // Golden plains horizon
    ctx.fillStyle = '#4B5B38';
    ctx.beginPath(); ctx.moveTo(0, h); ctx.lineTo(0, h * 0.72); ctx.quadraticCurveTo(w * 0.5, h * 0.66, w, h * 0.72); ctx.lineTo(w, h); ctx.closePath(); ctx.fill();
    // Sculpted swirling tornado funnel touching horizon
    ctx.fillStyle = makeGrad(ctx, w * 0.34, h * 0.22, w * 0.66, h * 0.74, [[0, '#222C3A'], [0.55, '#546476'], [1, '#A68868']]);
    ctx.beginPath();
    ctx.moveTo(w * 0.26, h * 0.22);
    ctx.bezierCurveTo(w * 0.38, h * 0.44, w * 0.46, h * 0.58, w * 0.47, h * 0.74);
    ctx.lineTo(w * 0.54, h * 0.74);
    ctx.bezierCurveTo(w * 0.56, h * 0.56, w * 0.66, h * 0.40, w * 0.78, h * 0.22);
    ctx.closePath(); ctx.fill();
    // Swirling funnel wind bands
    ctx.strokeStyle = 'rgba(240,224,196,0.52)'; ctx.lineWidth = 2.6;
    for (let k = 0; k < 5; k++) {
      const y = h * (0.34 + k * 0.085);
      const rw = (58 - k * 9);
      ctx.beginPath(); ctx.ellipse(w * 0.51, y, rw, 7, -0.1, 0.1, Math.PI - 0.1); ctx.stroke();
    }
    // Swirling ground debris cloud
    paintClouds(ctx, w * 0.36, h * 0.64, w * 0.30, h * 0.16, 12, 'rgba(92,70,50,0.72)', 0.62, 921);
    // Small silhouetted prairie homes on left
    ctx.fillStyle = '#1B222A';
    ctx.fillRect(w * 0.10, h * 0.68, 34, 24);
    ctx.beginPath(); ctx.moveTo(w * 0.08, h * 0.68); ctx.lineTo(w * 0.145, h * 0.58); ctx.lineTo(w * 0.21, h * 0.68); ctx.closePath(); ctx.fill();
    paintLightFinish(ctx, w, h);
  }

  // =========================================================================
  // 12. LONDON & D.C. AI: BRIGHT NEURAL CONSTELLATION + ARCHITECTURAL PAUSE
  // =========================================================================
  function paintAi(ctx, w, h) {
    ctx.fillStyle = makeGrad(ctx, 0, 0, 0, h, [[0, '#1B3A66'], [0.60, '#2F649C'], [1, '#4C87BA']]);
    ctx.fillRect(0, 0, w, h);
    radialGlow(ctx, w * 0.5, h * 0.45, 8, w * 0.45, [[0, 'rgba(156,238,255,0.45)'], [1, 'rgba(0,0,0,0)']]);

    // Subtle London Westminster / Elizabeth Tower (Big Ben) silhouette on left horizon grounding London · AI
    ctx.fillStyle = 'rgba(12,26,48,0.42)';
    const bx = w * 0.14;
    ctx.fillRect(0, h * 0.66, w * 0.34, h * 0.34);
    ctx.fillRect(bx - 16, h * 0.28, 32, h * 0.72);
    ctx.beginPath(); ctx.moveTo(bx - 18, h * 0.28); ctx.lineTo(bx, h * 0.10); ctx.lineTo(bx + 18, h * 0.28); ctx.closePath(); ctx.fill();
    ctx.fillStyle = 'rgba(255,232,164,0.85)';
    ctx.beginPath(); ctx.arc(bx, h * 0.39, 9.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(12,26,48,0.34)';
    ctx.fillRect(w * 0.70, h * 0.68, w * 0.30, h * 0.32);

    // Luminous neural nodes & links
    const nodes = [
      [w*0.10, h*0.22], [w*0.14, h*0.72], [w*0.28, h*0.44], [w*0.26, h*0.80],
      [w*0.50, h*0.16], [w*0.50, h*0.84], [w*0.72, h*0.44], [w*0.74, h*0.80],
      [w*0.90, h*0.24], [w*0.86, h*0.72],
    ];
    ctx.strokeStyle = 'rgba(176,242,255,0.58)'; ctx.lineWidth = 2;
    const edges = [[0,2],[1,2],[1,3],[2,4],[2,5],[3,5],[4,6],[5,6],[5,7],[6,8],[6,9],[7,9]];
    for (const [a, b] of edges) {
      ctx.beginPath(); ctx.moveTo(nodes[a][0], nodes[a][1]); ctx.lineTo(nodes[b][0], nodes[b][1]); ctx.stroke();
    }
    ctx.fillStyle = '#D8FAFF';
    for (const [nx, ny] of nodes) { ctx.beginPath(); ctx.arc(nx, ny, 5.5, 0, Math.PI * 2); ctx.fill(); }

    // Bold Crimson & Ivory PAUSE Emblem (100% centered & unobstructed!)
    const cx = w * 0.5, cy = h * 0.50, r = 56;
    ctx.save();
    ctx.shadowColor = 'rgba(10,18,32,0.42)'; ctx.shadowBlur = 12; ctx.shadowOffsetY = 4;
    ctx.fillStyle = '#B82820'; ctx.strokeStyle = '#FCF8EE'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(cx, cy, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();
    ctx.fillStyle = '#FCF8EE';
    ctx.fillRect(cx - 22, cy - 26, 15, 52);
    ctx.fillRect(cx + 7, cy - 26, 15, 52);

    paintLightFinish(ctx, w, h);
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
    weather: paintWeather,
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
