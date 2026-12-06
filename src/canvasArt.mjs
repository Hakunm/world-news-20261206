// Deterministic museum-grade HTML5 Canvas editorial illustration engine for 6 December 2026.
// Renders 8 richly layered gouache/lithograph-inspired scenes at 2x supersampling (SSAA)
// directly inside headless Chromium with zero external assets.

export function getCanvasArtScript() {
  return `
(function () {
  'use strict';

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
      const rx = 28 + rand() * 88;
      const ry = 7 + rand() * 18;
      const g = ctx.createRadialGradient(cx, cy, 1, cx, cy, rx);
      g.addColorStop(0, color);
      g.addColorStop(1, 'rgba(0,0,0,0)');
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

  function paintStars(ctx, x, y, w, h, count, seed) {
    const rand = mulberry32(seed);
    ctx.save();
    for (let i = 0; i < count; i++) {
      const sx = x + rand() * w;
      const sy = y + rand() * h;
      const r = 0.5 + rand() * 1.45;
      ctx.fillStyle = '#FFF5DC';
      ctx.globalAlpha = 0.35 + rand() * 0.65;
      ctx.beginPath();
      ctx.arc(sx, sy, r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function paintSmokeColumn(ctx, bx, by, topY, spread, driftX, seed) {
    const rand = mulberry32(seed);
    const steps = 46;
    ctx.save();
    for (let i = 0; i < steps; i++) {
      const t = i / (steps - 1);
      const cy = by - t * (by - topY) + (rand() - 0.5) * 14;
      const cx = bx + driftX * Math.pow(t, 1.35) + (rand() - 0.5) * spread * (0.35 + t * 0.95);
      const r = (14 + t * 34) * (0.72 + rand() * 0.55);

      // Dark turbulent body
      const shade = Math.round(28 + t * 52 + rand() * 18);
      const g = ctx.createRadialGradient(cx - r * 0.25, cy - r * 0.2, r * 0.1, cx, cy, r);
      g.addColorStop(0, \`rgba(\${shade + 22},\${shade + 14},\${shade + 18},\${0.82 - t * 0.28})\`);
      g.addColorStop(0.65, \`rgba(\${shade},\${shade - 4},\${shade},\${0.72 - t * 0.25})\`);
      g.addColorStop(1, 'rgba(20,16,18,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();

      // Warm backlit amber rim on lower / windward lobes
      if (t < 0.72 && rand() > 0.35) {
        const rg = ctx.createRadialGradient(cx - r * 0.35, cy + r * 0.25, 1, cx - r * 0.2, cy + r * 0.2, r * 0.85);
        rg.addColorStop(0, \`rgba(246,148,74,\${(0.55 * (1 - t)).toFixed(3)})\`);
        rg.addColorStop(1, 'rgba(220,78,34,0)');
        ctx.fillStyle = rg;
        ctx.beginPath();
        ctx.arc(cx, cy, r * 0.85, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.restore();
  }

  function paintFireCore(ctx, x, y, r, seed) {
    const rand = mulberry32(seed);
    ctx.save();
    radialGlow(ctx, x, y, 2, r * 2.5, [
      [0, 'rgba(255,220,120,0.72)'],
      [0.35, 'rgba(235,98,38,0.42)'],
      [1, 'rgba(200,45,20,0)'],
    ]);
    for (let i = 0; i < 18; i++) {
      const ang = rand() * Math.PI * 2;
      const dist = rand() * r * 0.65;
      const px = x + Math.cos(ang) * dist;
      const py = y + Math.sin(ang) * dist * 0.85 - rand() * r * 0.35;
      const pr = r * (0.28 + rand() * 0.45);
      radialGlow(ctx, px, py, 0, pr, [
        [0, 'rgba(255,250,210,0.95)'],
        [0.42, 'rgba(255,152,46,0.85)'],
        [0.82, 'rgba(204,46,24,0.45)'],
        [1, 'rgba(180,30,15,0)'],
      ]);
    }
    // Flying embers
    for (let i = 0; i < 22; i++) {
      const ex = x + (rand() - 0.45) * r * 3.4;
      const ey = y - rand() * r * 3.8;
      ctx.fillStyle = rand() > 0.4 ? '#FFE496' : '#FF863B';
      ctx.globalAlpha = 0.55 + rand() * 0.45;
      ctx.beginPath();
      ctx.arc(ex, ey, 0.9 + rand() * 1.8, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function paintPrintFinish(ctx, w, h, seed) {
    const rand = mulberry32(seed);
    ctx.save();
    // Subtle lithograph horizontal ink lines & micro-grain
    ctx.strokeStyle = 'rgba(12,16,24,0.045)';
    ctx.lineWidth = 1;
    for (let y = 2; y < h; y += 4) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }
    // Delicate edge vignette for gallery print depth
    const vg = ctx.createRadialGradient(w * 0.5, h * 0.48, Math.min(w, h) * 0.28, w * 0.5, h * 0.5, Math.max(w, h) * 0.72);
    vg.addColorStop(0, 'rgba(0,0,0,0)');
    vg.addColorStop(1, 'rgba(8,10,16,0.34)');
    ctx.fillStyle = vg;
    ctx.fillRect(0, 0, w, h);
    // Warm top-edge inner hairline bevel
    ctx.strokeStyle = 'rgba(255,248,232,0.18)';
    ctx.lineWidth = 2;
    ctx.strokeRect(1, 1, w - 2, h - 2);
    // Touch of organic warm highlights
    for (let i = 0; i < 12; i++) {
      ctx.fillStyle = 'rgba(255,245,220,0.03)';
      ctx.fillRect(rand() * w, rand() * h, 12 + rand() * 24, 1.5);
    }
    ctx.restore();
  }

  function drawWindowGrid(ctx, x, y, bw, bh, cols, rows, seed, color) {
    const rand = mulberry32(seed);
    const padX = Math.max(4, bw * 0.14);
    const padY = Math.max(5, bh * 0.14);
    const stepX = (bw - padX * 2) / Math.max(1, cols);
    const stepY = (bh - padY * 2) / Math.max(1, rows);
    ctx.save();
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        if (rand() < 0.42) continue;
        ctx.fillStyle = color;
        ctx.globalAlpha = 0.32 + rand() * 0.62;
        ctx.fillRect(x + padX + c * stepX, y + padY + r * stepY, Math.max(2, stepX * 0.48), Math.max(2.5, stepY * 0.48));
      }
    }
    ctx.restore();
  }

  // =========================================================================
  // 1. HERO: GAZA CITY DAWN AIRSTRIKE + JERUSALEM KNESSET MIDNIGHT DEADLINE
  // =========================================================================
  function paintHero(ctx, w, h) {
    const splitTop = w * 0.655;
    const splitBot = w * 0.59;

    // --- LEFT SCENE: GAZA CITY PRE-DAWN ---
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(splitTop, 0);
    ctx.lineTo(splitBot, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.clip();

    // Rich pre-dawn Mediterranean sky
    ctx.fillStyle = makeGrad(ctx, 0, 0, 0, h, [
      [0, '#0D1526'],
      [0.28, '#2F2036'],
      [0.58, '#8E372D'],
      [0.82, '#DF7F41'],
      [1, '#F6C276'],
    ]);
    ctx.fillRect(0, 0, splitTop + 20, h);

    // Rising Mediterranean dawn sun glow on left horizon
    radialGlow(ctx, w * 0.14, h * 0.74, 4, 170, [
      [0, 'rgba(255,232,164,0.85)'],
      [0.45, 'rgba(244,148,74,0.34)'],
      [1, 'rgba(244,148,74,0)'],
    ]);
    paintClouds(ctx, 0, 22, splitTop, h * 0.48, 18, 'rgba(130,52,54,0.6)', 0.42, 101);
    paintClouds(ctx, 20, h * 0.38, splitTop * 0.9, h * 0.25, 14, 'rgba(246,162,92,0.5)', 0.32, 102);

    // Towering volumetric backlit strike smoke plume
    const blastX = w * 0.375;
    const blastY = h * 0.76;
    paintSmokeColumn(ctx, blastX, blastY, h * 0.03, 98, -28, 103);
    paintFireCore(ctx, blastX, blastY - 6, 44, 104);

    // Distant hazy skyline layer
    ctx.fillStyle = '#3C2029';
    const farBlocks = [
      [0, 62, 118], [58, 74, 148], [126, 68, 134], [190, 82, 166], [268, 66, 128],
      [330, 88, 142], [412, 72, 122], [480, 92, 152], [568, 86, 138], [648, 110, 146],
    ];
    for (const [bx, bw, bh] of farBlocks) {
      ctx.fillRect(bx, h - bh - 34, bw, bh + 34);
    }

    // Midground architectural skyline with Gaza mosque dome + minaret + terraced towers
    ctx.fillStyle = '#17131D';
    const midBlocks = [
      [0, 82, 92], [76, 56, 116], [128, 66, 86], [250, 74, 108], [320, 62, 82],
      [512, 76, 118], [582, 68, 136], [644, 88, 104],
    ];
    for (const [bx, bw, bh] of midBlocks) {
      ctx.fillRect(bx, h - bh - 36, bw, bh + 36);
      drawWindowGrid(ctx, bx, h - bh - 36, bw, bh * 0.72, 4, 4, bx + 200, '#F6C272');
    }
    // Iconic Mosque dome & slender minaret prominently silhouetted against golden dawn sun
    const mx = 188, my = h - 134;
    ctx.fillStyle = '#13101A';
    ctx.fillRect(mx - 36, my, 72, 102);
    ctx.beginPath();
    ctx.arc(mx, my, 29, Math.PI, 0);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,212,138,0.55)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(mx, my, 29, Math.PI * 1.15, Math.PI * 1.85);
    ctx.stroke();
    // Minaret tower + balcony + spire
    ctx.fillStyle = '#13101A';
    ctx.fillRect(mx + 38, my - 72, 13, 174);
    ctx.fillRect(mx + 34, my - 52, 21, 6);
    ctx.beginPath();
    ctx.moveTo(mx + 37, my - 72);
    ctx.lineTo(mx + 44.5, my - 108);
    ctx.lineTo(mx + 52, my - 72);
    ctx.closePath();
    ctx.fill();
    // Ruined/shattered foreground roofs near blast zone
    ctx.fillStyle = '#0F0D15';
    ctx.beginPath();
    ctx.moveTo(356, h - 36);
    ctx.lineTo(356, h - 98);
    ctx.lineTo(384, h - 104);
    ctx.lineTo(398, h - 84);
    ctx.lineTo(426, h - 78);
    ctx.lineTo(466, h - 86);
    ctx.lineTo(492, h - 112);
    ctx.lineTo(526, h - 106);
    ctx.lineTo(526, h - 36);
    ctx.closePath();
    ctx.fill();
    // Orange blast rim-light hugging silhouette edges
    ctx.strokeStyle = 'rgba(255,172,88,0.62)';
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(384, h - 104);
    ctx.lineTo(398, h - 84);
    ctx.lineTo(426, h - 78);
    ctx.lineTo(466, h - 86);
    ctx.lineTo(492, h - 112);
    ctx.stroke();

    // Mediterranean coastal water with shimmering fiery blast reflection
    const seaY = h - 42;
    ctx.fillStyle = makeGrad(ctx, 0, seaY, 0, h, [
      [0, '#18344B'],
      [0.5, '#0F2234'],
      [1, '#091522'],
    ]);
    ctx.fillRect(0, seaY, splitTop, 44);
    const randW = mulberry32(109);
    for (let i = 0; i < 42; i++) {
      const ry = seaY + 3 + randW() * 36;
      const spreadX = 90 + (ry - seaY) * 2.8;
      const rx = blastX + (randW() - 0.5) * spreadX;
      const rw = 16 + randW() * 54;
      ctx.fillStyle = randW() > 0.35 ? '#F49D4C' : '#FFE090';
      ctx.globalAlpha = 0.2 + randW() * 0.45;
      ctx.fillRect(rx - rw / 2, ry, rw, 2.2);
    }
    ctx.globalAlpha = 1;
    // Cool silver shore ripples on left
    for (let i = 0; i < 18; i++) {
      const ry = seaY + 4 + randW() * 34;
      ctx.fillStyle = 'rgba(155,198,224,0.34)';
      ctx.fillRect(14 + randW() * 220, ry, 24 + randW() * 64, 1.5);
    }
    ctx.restore();

    // --- RIGHT SCENE: JERUSALEM KNESSET & 11:55 MIDNIGHT CLOCK ---
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(splitTop, 0);
    ctx.lineTo(w, 0);
    ctx.lineTo(w, h);
    ctx.lineTo(splitBot, h);
    ctx.closePath();
    ctx.clip();

    ctx.fillStyle = makeGrad(ctx, splitBot, 0, w, h, [
      [0, '#071121'],
      [0.55, '#122A4D'],
      [1, '#1E406B'],
    ]);
    ctx.fillRect(splitBot - 10, 0, w - splitBot + 20, h);
    paintStars(ctx, splitBot, 8, w - splitBot, h * 0.62, 34, 111);

    // Monumental architectural spotlight cones behind Knesset
    ctx.save();
    const beam1 = makeGrad(ctx, w * 0.72, h * 0.85, w * 0.76, h * 0.25, [
      [0, 'rgba(128,180,235,0.22)'],
      [1, 'rgba(128,180,235,0)'],
    ]);
    ctx.fillStyle = beam1;
    ctx.beginPath();
    ctx.moveTo(w * 0.68, h * 0.85);
    ctx.lineTo(w * 0.74, h * 0.16);
    ctx.lineTo(w * 0.81, h * 0.16);
    ctx.lineTo(w * 0.77, h * 0.85);
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(w * 0.87, h * 0.85);
    ctx.lineTo(w * 0.89, h * 0.16);
    ctx.lineTo(w * 0.96, h * 0.16);
    ctx.lineTo(w * 0.95, h * 0.85);
    ctx.fill();
    ctx.restore();

    // Monumental Antique-Brass Midnight Countdown Clock (11:55)
    const cx = w * 0.822;
    const cy = h * 0.375;
    const cr = 96;
    radialGlow(ctx, cx, cy, cr * 0.5, cr * 1.75, [
      [0, 'rgba(244,200,104,0.42)'],
      [0.55, 'rgba(220,148,58,0.16)'],
      [1, 'rgba(220,148,58,0)'],
    ]);
    // Outer brass bevel
    ctx.beginPath();
    ctx.arc(cx, cy, cr + 7, 0, Math.PI * 2);
    ctx.fillStyle = makeGrad(ctx, cx - cr, cy - cr, cx + cr, cy + cr, [
      [0, '#F8DC91'],
      [0.5, '#BA8832'],
      [1, '#704E18'],
    ]);
    ctx.fill();
    // Deep sapphire dial face
    ctx.beginPath();
    ctx.arc(cx, cy, cr, 0, Math.PI * 2);
    ctx.fillStyle = makeGrad(ctx, cx, cy - cr, cx, cy + cr, [
      [0, '#0C1A30'],
      [1, '#070F1E'],
    ]);
    ctx.fill();
    // Inner engraved chapter ring
    ctx.strokeStyle = 'rgba(238,200,114,0.45)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.arc(cx, cy, cr - 14, 0, Math.PI * 2);
    ctx.stroke();

    // Glowing crimson 5-minute countdown wedge (11:55 -> 12:00)
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, cr - 8, -Math.PI / 2 - Math.PI / 6, -Math.PI / 2);
    ctx.closePath();
    ctx.fillStyle = 'rgba(224,62,48,0.65)';
    ctx.fill();
    ctx.restore();

    // 12 hour markers + crisp engraved Roman cardinal numerals
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI) / 6 - Math.PI / 2;
      const major = i % 3 === 0;
      const rIn = major ? cr - 18 : cr - 13;
      const rOut = cr - 5;
      ctx.strokeStyle = major ? '#FAF2DE' : 'rgba(238,204,132,0.72)';
      ctx.lineWidth = major ? 4 : 2;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(cx + Math.cos(a) * rIn, cy + Math.sin(a) * rIn);
      ctx.lineTo(cx + Math.cos(a) * rOut, cy + Math.sin(a) * rOut);
      ctx.stroke();
    }
    ctx.fillStyle = '#F5DF9E';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = '700 18px Georgia, serif';
    ctx.fillText('XII', cx, cy - cr + 31);
    ctx.fillText('III', cx + cr - 30, cy + 1);
    ctx.fillText('VI', cx, cy + cr - 30);
    ctx.fillText('IX', cx - cr + 30, cy + 1);
    ctx.textBaseline = 'alphabetic';
    // Clock hands: Hour near 12, Minute at 11 (11:55)
    ctx.lineCap = 'round';
    ctx.strokeStyle = '#FAF4E4';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx - 5, cy - cr * 0.56);
    ctx.stroke();
    ctx.strokeStyle = '#EE4C3A';
    ctx.lineWidth = 5.2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx - Math.sin(Math.PI / 6) * cr * 0.78, cy - Math.cos(Math.PI / 6) * cr * 0.78);
    ctx.stroke();
    ctx.fillStyle = '#F2CA6E';
    ctx.beginPath();
    ctx.arc(cx, cy, 8, 0, Math.PI * 2);
    ctx.fill();

    // Illuminated Jerusalem Knesset Colonnade
    const ky = h * 0.69;
    // Roof slab with warm stone gradient
    ctx.fillStyle = makeGrad(ctx, w * 0.64, ky, w * 0.99, ky + 24, [
      [0, '#EFE4CA'],
      [0.6, '#D1C09E'],
      [1, '#9E8D6F'],
    ]);
    ctx.beginPath();
    ctx.moveTo(w * 0.65, ky);
    ctx.lineTo(w * 0.985, ky);
    ctx.lineTo(w * 0.995, ky + 24);
    ctx.lineTo(w * 0.635, ky + 24);
    ctx.closePath();
    ctx.fill();
    // Recessed chamber glow
    ctx.fillStyle = '#101D32';
    ctx.fillRect(w * 0.652, ky + 24, w * 0.33, h - ky - 24);
    ctx.fillStyle = makeGrad(ctx, w * 0.66, ky + 24, w * 0.66, h - 22, [
      [0, 'rgba(255,212,118,0.58)'],
      [0.7, 'rgba(232,166,70,0.28)'],
      [1, 'rgba(20,34,56,0.1)'],
    ]);
    ctx.fillRect(w * 0.668, ky + 32, w * 0.296, h - ky - 52);

    // Fluted travertine pillars
    const numCols = 10;
    const colStart = w * 0.664;
    const colSpan = w * 0.304;
    for (let i = 0; i < numCols; i++) {
      const px = colStart + (i / (numCols - 1)) * colSpan;
      ctx.fillStyle = makeGrad(ctx, px, ky + 24, px + 14, ky + 24, [
        [0, '#F5EBCE'],
        [0.55, '#CFC1A2'],
        [1, '#7D715C'],
      ]);
      ctx.fillRect(px - 6, ky + 24, 13, h - ky - 38);
    }
    // Stone plaza steps
    ctx.fillStyle = '#2A3A52';
    ctx.fillRect(splitBot, h - 22, w - splitBot, 22);
    ctx.fillStyle = '#4B5E78';
    ctx.fillRect(splitBot, h - 22, w - splitBot, 4);
    ctx.restore();

    // Crisp gilded-ivory editorial diagonal rule
    ctx.strokeStyle = '#F5EFE2';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(splitTop, -4);
    ctx.lineTo(splitBot, h + 4);
    ctx.stroke();
    ctx.strokeStyle = '#181E28';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(splitTop, -4);
    ctx.lineTo(splitBot, h + 4);
    ctx.stroke();

    paintPrintFinish(ctx, w, h, 199);
  }

  // =========================================================================
  // 2. GULF CO-LEAD: RIYADH FAISALIAH TOWER STRIKE + HORMUZ TANKER ABLAZE
  // =========================================================================
  function paintGulf(ctx, w, h) {
    // Dramatic Arabian desert twilight sky
    ctx.fillStyle = makeGrad(ctx, 0, 0, 0, h * 0.78, [
      [0, '#0E1C33'],
      [0.36, '#2D3152'],
      [0.68, '#9D503C'],
      [1, '#E6A763'],
    ]);
    ctx.fillRect(0, 0, w, h);
    paintStars(ctx, 10, 8, w - 20, h * 0.34, 24, 201);
    paintClouds(ctx, 0, h * 0.16, w, h * 0.42, 16, 'rgba(186,96,64,0.45)', 0.42, 202);

    // Distant Riyadh architectural skyline silhouettes
    ctx.fillStyle = '#1E2334';
    const riyadh = [
      [0, 56, 86], [52, 48, 128], [96, 62, 102], [156, 52, 146], [286, 54, 118], [336, 68, 92], [402, 58, 76],
    ];
    for (const [bx, bw, bh] of riyadh) {
      ctx.fillRect(bx, h * 0.72 - bh, bw, bh + 30);
      drawWindowGrid(ctx, bx, h * 0.72 - bh, bw, bh * 0.85, 3, 5, bx + 220, '#F5C97B');
    }

    // Smoke streaming from Riyadh Faisaliah Tower east facade
    const hitX = w * 0.365;
    const hitY = h * 0.43;
    paintSmokeColumn(ctx, hitX + 12, hitY + 6, h * 0.04, 72, 175, 205);

    // ICONIC AL FAISALIAH TOWER (Riyadh) — tapered triangular diagrid spire + golden glass globe!
    const tx = w * 0.31;
    const baseY = h * 0.76;
    const apexY = h * 0.055;
    const halfBase = 68;
    const spireH = baseY - apexY;

    // Main sunlit/shadowed stone-glass triangular pyramid tower
    ctx.fillStyle = makeGrad(ctx, tx - halfBase, apexY, tx + halfBase, baseY, [
      [0, '#2B3A52'],
      [0.45, '#192438'],
      [0.82, '#3B2828'],
      [1, '#753B28'],
    ]);
    ctx.beginPath();
    ctx.moveTo(tx, apexY);
    ctx.lineTo(tx + halfBase, baseY);
    ctx.lineTo(tx - halfBase, baseY);
    ctx.closePath();
    ctx.fill();

    // Crisp structural steel diagrid lattice inside tower
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(tx, apexY);
    ctx.lineTo(tx + halfBase, baseY);
    ctx.lineTo(tx - halfBase, baseY);
    ctx.closePath();
    ctx.clip();

    // Illuminated office bands
    for (let row = 0; row < 15; row++) {
      const t = 0.24 + (row / 15) * 0.74;
      const y = apexY + t * spireH;
      const hw = halfBase * t;
      ctx.fillStyle = row % 3 === 0 ? 'rgba(248,214,138,0.34)' : 'rgba(164,202,226,0.16)';
      ctx.fillRect(tx - hw + 6, y, hw * 2 - 12, 4);
    }
    // Diagrid cross-bracing lines
    ctx.strokeStyle = 'rgba(220,232,246,0.36)';
    ctx.lineWidth = 1.6;
    for (let i = 1; i <= 8; i++) {
      const t = i / 8;
      const y = apexY + t * spireH;
      const hw = halfBase * t;
      ctx.beginPath();
      ctx.moveTo(tx - hw, y);
      ctx.lineTo(tx + hw, y);
      ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(242,216,172,0.52)';
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(tx, apexY);
    ctx.lineTo(tx - halfBase, baseY);
    ctx.moveTo(tx, apexY);
    ctx.lineTo(tx + halfBase, baseY);
    ctx.stroke();
    ctx.restore();

    // Unmistakable glowing GOLDEN GEODESIC GLOBE near Faisaliah apex!
    const gx = tx;
    const gy = apexY + spireH * 0.22;
    const gr = 17;
    radialGlow(ctx, gx, gy, 3, gr * 2.4, [
      [0, 'rgba(255,232,146,0.85)'],
      [0.5, 'rgba(232,164,56,0.35)'],
      [1, 'rgba(232,164,56,0)'],
    ]);
    ctx.beginPath();
    ctx.arc(gx, gy, gr, 0, Math.PI * 2);
    ctx.fillStyle = makeGrad(ctx, gx - gr, gy - gr, gx + gr, gy + gr, [
      [0, '#FFF5C4'],
      [0.55, '#E4A83C'],
      [1, '#8D5817'],
    ]);
    ctx.fill();
    ctx.strokeStyle = '#38240E';
    ctx.lineWidth = 1.4;
    ctx.stroke();
    // Geodesic lattice arc on globe
    ctx.strokeStyle = 'rgba(65,38,14,0.45)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.ellipse(gx, gy, gr, gr * 0.42, 0, 0, Math.PI * 2);
    ctx.ellipse(gx, gy, gr * 0.42, gr, 0, 0, Math.PI * 2);
    ctx.stroke();
    // Top pinnacle needle
    ctx.strokeStyle = '#EFE3C8';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(tx, apexY - 22);
    ctx.lineTo(tx, apexY + 8);
    ctx.stroke();

    // Dramatic drone impact fireball & incoming streak on east facade of Faisaliah Tower!
    ctx.save();
    ctx.strokeStyle = 'rgba(255,214,132,0.75)';
    ctx.lineWidth = 3;
    ctx.setLineDash([10, 6]);
    ctx.beginPath();
    ctx.moveTo(hitX + 135, hitY - 58);
    ctx.lineTo(hitX + 18, hitY - 6);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.restore();
    paintFireCore(ctx, hitX, hitY, 38, 206);

    // Subtle dark sweeping Hormuz Gulf foreground sea band (bottom 30%)
    const seaY = h * 0.69;
    ctx.fillStyle = makeGrad(ctx, 0, seaY, 0, h, [
      [0, '#134254'],
      [0.45, '#0B2836'],
      [1, '#06141D'],
    ]);
    ctx.fillRect(0, seaY, w, h - seaY);
    ctx.strokeStyle = 'rgba(182,218,230,0.52)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(0, seaY);
    ctx.lineTo(w, seaY);
    ctx.stroke();

    // Oil tanker ablaze in the Strait of Hormuz (right foreground water)
    const shipX = w * 0.51;
    const shipY = seaY + 14;
    paintSmokeColumn(ctx, shipX + 104, shipY - 14, h * 0.30, 56, 74, 210);
    paintFireCore(ctx, shipX + 102, shipY - 12, 26, 211);
    // Tanker hull silhouette with deck manifold & crimson boot-top waterline
    ctx.fillStyle = '#0A1018';
    ctx.beginPath();
    ctx.moveTo(shipX, shipY - 16);
    ctx.lineTo(shipX + 230, shipY - 16);
    ctx.lineTo(shipX + 256, shipY - 3);
    ctx.lineTo(shipX + 236, shipY + 15);
    ctx.lineTo(shipX + 14, shipY + 15);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#9C2D22';
    ctx.fillRect(shipX + 14, shipY + 9, 224, 5);
    ctx.strokeStyle = 'rgba(148,176,196,0.55)';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(shipX + 54, shipY - 21);
    ctx.lineTo(shipX + 216, shipY - 21);
    ctx.stroke();
    // Bridge superstructure & crimson funnel
    ctx.fillStyle = '#182433';
    ctx.fillRect(shipX + 14, shipY - 42, 42, 26);
    ctx.fillStyle = '#C43422';
    ctx.fillRect(shipX + 22, shipY - 56, 18, 14);
    ctx.fillStyle = '#F9DE96';
    ctx.fillRect(shipX + 22, shipY - 35, 24, 6);
    // Glowing water reflections under burning tanker
    const randS = mulberry32(215);
    for (let i = 0; i < 32; i++) {
      const ry = shipY + 18 + randS() * (h - shipY - 24);
      const rx = shipX + 102 + (randS() - 0.5) * 110;
      ctx.fillStyle = randS() > 0.4 ? '#F28F3B' : '#FFD980';
      ctx.globalAlpha = 0.28 + randS() * 0.55;
      ctx.fillRect(rx - 20, ry, 24 + randS() * 38, 2.4);
    }
    ctx.globalAlpha = 1;
    // Naval mine + sonar warning ripples in deep foreground
    const mx = shipX + 178, my = h - 38;
    ctx.strokeStyle = 'rgba(244,102,68,0.72)';
    ctx.lineWidth = 1.8;
    ctx.setLineDash([5, 5]);
    ctx.beginPath();
    ctx.arc(mx, my, 26, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);
    ctx.strokeStyle = 'rgba(248,186,84,0.65)';
    ctx.beginPath();
    ctx.arc(mx, my, 15, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = '#152430';
    ctx.strokeStyle = '#92B8C6';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.arc(mx, my, 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    paintPrintFinish(ctx, w, h, 299);
  }

  // =========================================================================
  // 3. EUROPE / ECONOMY: IMF & UKRAINE $1.6B DEAL (KYIV WINTER DOMES)
  // =========================================================================
  function paintUkraine(ctx, w, h) {
    // Crisp winter cobalt-indigo Kyiv sky
    ctx.fillStyle = makeGrad(ctx, 0, 0, 0, h, [
      [0, '#0B1D3A'],
      [0.52, '#1A4478'],
      [0.84, '#4E7AA8'],
      [1, '#B4C7D8'],
    ]);
    ctx.fillRect(0, 0, w, h);

    // Warm golden horizon band (subtle echo of Ukrainian blue-and-gold)
    radialGlow(ctx, w * 0.34, h * 0.72, 10, 220, [
      [0, 'rgba(252,212,110,0.62)'],
      [0.55, 'rgba(234,174,64,0.22)'],
      [1, 'rgba(234,174,64,0)'],
    ]);
    paintClouds(ctx, 0, 14, w, h * 0.45, 14, 'rgba(130,174,218,0.34)', 0.4, 301);

    // Snow-dusted hills of Kyiv along Dnipro river
    ctx.fillStyle = '#142944';
    ctx.beginPath();
    ctx.moveTo(0, h);
    ctx.lineTo(0, h * 0.74);
    ctx.quadraticCurveTo(w * 0.28, h * 0.58, w * 0.56, h * 0.74);
    ctx.quadraticCurveTo(w * 0.8, h * 0.82, w, h * 0.72);
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fill();

    // Helper for gilded Kyiv St. Sophia / Pechersk Lavra onion domes
    function drawOnionDome(cx, baseY, rw, rh) {
      // White-plaster drum tower
      ctx.fillStyle = '#DCE6F0';
      ctx.fillRect(cx - rw * 0.82, baseY, rw * 1.64, rh * 1.45);
      ctx.fillStyle = '#243C5A';
      ctx.fillRect(cx - rw * 0.22, baseY + rh * 0.25, rw * 0.44, rh * 0.65);
      // Gilded onion dome
      ctx.fillStyle = makeGrad(ctx, cx - rw, baseY - rh, cx + rw, baseY, [
        [0, '#FFF2B2'],
        [0.45, '#E4AD3B'],
        [1, '#8C5B14'],
      ]);
      ctx.beginPath();
      ctx.moveTo(cx, baseY - rh * 1.32);
      ctx.bezierCurveTo(cx + rw * 0.3, baseY - rh * 0.9, cx + rw * 1.25, baseY - rh * 0.45, cx + rw * 0.85, baseY);
      ctx.lineTo(cx - rw * 0.85, baseY);
      ctx.bezierCurveTo(cx - rw * 1.25, baseY - rh * 0.45, cx - rw * 0.3, baseY - rh * 0.9, cx, baseY - rh * 1.32);
      ctx.closePath();
      ctx.fill();
      // Spire cross
      ctx.strokeStyle = '#FCE69B';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(cx, baseY - rh * 1.32);
      ctx.lineTo(cx, baseY - rh * 1.82);
      ctx.moveTo(cx - 5, baseY - rh * 1.62);
      ctx.lineTo(cx + 5, baseY - rh * 1.62);
      ctx.stroke();
    }

    // Main Kyiv Baroque Cathedral with warm sunset left-rim & cool twilight stone shading
    ctx.fillStyle = '#182C46';
    ctx.fillRect(54, h * 0.55, 232, h * 0.45);
    ctx.fillStyle = makeGrad(ctx, 68, h * 0.57, 272, h * 0.57, [
      [0, '#F0E9D8'],
      [0.52, '#CFDCE8'],
      [1, '#8FA5BE'],
    ]);
    ctx.fillRect(68, h * 0.57, 204, h * 0.43);
    // Classical pilasters & Baroque pediment eaves
    ctx.fillStyle = '#1C3554';
    ctx.fillRect(62, h * 0.56, 216, 7);
    for (let p = 0; p < 5; p++) {
      ctx.fillStyle = 'rgba(26,46,74,0.22)';
      ctx.fillRect(76 + p * 46, h * 0.59, 6, h * 0.41);
    }
    // Glowing golden arched cathedral doors & windows
    drawWindowGrid(ctx, 76, h * 0.62, 188, h * 0.28, 6, 2, 304, '#FAD274');
    ctx.fillStyle = '#E8B348';
    ctx.beginPath();
    ctx.arc(170, h * 0.87, 16, Math.PI, 0);
    ctx.lineTo(186, h);
    ctx.lineTo(154, h);
    ctx.closePath();
    ctx.fill();
    drawOnionDome(170, h * 0.41, 32, 40);
    drawOnionDome(102, h * 0.50, 21, 27);
    drawOnionDome(238, h * 0.50, 21, 27);

    // Luminous Engraved Neoclassical IMF Financial Medallion / Vault on Right
    const mx = w * 0.745;
    const my = h * 0.49;
    const mr = 86;
    radialGlow(ctx, mx, my, 12, mr * 1.55, [
      [0, 'rgba(250,214,120,0.44)'],
      [0.6, 'rgba(72,138,204,0.16)'],
      [1, 'rgba(0,0,0,0)'],
    ]);
    // Outer antique gold rim
    ctx.beginPath();
    ctx.arc(mx, my, mr + 5, 0, Math.PI * 2);
    ctx.fillStyle = makeGrad(ctx, mx - mr, my - mr, mx + mr, my + mr, [
      [0, '#FCE39C'],
      [0.5, '#C58E2E'],
      [1, '#754F14'],
    ]);
    ctx.fill();
    // Deep diplomatic navy core
    ctx.beginPath();
    ctx.arc(mx, my, mr, 0, Math.PI * 2);
    ctx.fillStyle = makeGrad(ctx, mx, my - mr, mx, my + mr, [
      [0, '#102A4C'],
      [1, '#08172C'],
    ]);
    ctx.fill();
    // Subtle engraved globe meridians inside medallion
    ctx.save();
    ctx.beginPath();
    ctx.arc(mx, my, mr - 6, 0, Math.PI * 2);
    ctx.clip();
    ctx.strokeStyle = 'rgba(232,196,112,0.22)';
    ctx.lineWidth = 1.4;
    for (let k = -2; k <= 2; k++) {
      ctx.beginPath();
      ctx.ellipse(mx, my, Math.abs(k) * 22 + 24, mr, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.beginPath();
    ctx.moveTo(mx - mr, my);
    ctx.lineTo(mx + mr, my);
    ctx.stroke();
    ctx.restore();
    // Inner gold ring
    ctx.strokeStyle = 'rgba(248,214,126,0.72)';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(mx, my, mr - 10, 0, Math.PI * 2);
    ctx.stroke();
    // Crisp high-legibility medallion typography
    ctx.textAlign = 'center';
    ctx.fillStyle = '#B8D4EE';
    ctx.font = '700 20px Bahnschrift, Arial Narrow, Arial, sans-serif';
    ctx.fillText('IMF · EFF', mx, my - 26);
    ctx.fillStyle = '#FFF0BC';
    ctx.font = '700 54px Georgia, serif';
    ctx.fillText('$1.6B', mx, my + 24);
    ctx.fillStyle = '#9BC2E6';
    ctx.font = '700 17px Bahnschrift, Arial Narrow, Arial, sans-serif';
    ctx.fillText('LOAN ACCORD', mx, my + 52);

    // Gentle falling winter snowflakes across entire Kyiv scene
    const randSnow = mulberry32(309);
    for (let i = 0; i < 48; i++) {
      ctx.fillStyle = '#FFFFFF';
      ctx.globalAlpha = 0.25 + randSnow() * 0.55;
      ctx.beginPath();
      ctx.arc(randSnow() * w, randSnow() * h, 1 + randSnow() * 2.2, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    paintPrintFinish(ctx, w, h, 399);
  }

  // =========================================================================
  // 4. ASIA / FINANCE: BANK OF JAPAN SIGNALS RATE HIKE TO 1.5%
  // =========================================================================
  function paintBoj(ctx, w, h) {
    // Shin-hanga / Hiroshige twilight sky over Tokyo
    ctx.fillStyle = makeGrad(ctx, 0, 0, 0, h, [
      [0, '#131D36'],
      [0.42, '#3D2B4C'],
      [0.74, '#B8544E'],
      [1, '#F1B374'],
    ]);
    ctx.fillRect(0, 0, w, h);

    // Luminous setting sun halo behind Mt. Fuji (shifted cleanly left of BOJ facade!)
    radialGlow(ctx, w * 0.19, h * 0.56, 6, 155, [
      [0, 'rgba(255,228,162,0.82)'],
      [0.5, 'rgba(232,118,86,0.30)'],
      [1, 'rgba(232,118,86,0)'],
    ]);
    paintClouds(ctx, 0, 14, w, h * 0.36, 12, 'rgba(246,160,120,0.34)', 0.36, 401);

    // Majestic Mount Fuji silhouetted clearly in upper-left Tokyo twilight sky
    ctx.fillStyle = '#29223B';
    ctx.beginPath();
    ctx.moveTo(-18, h * 0.72);
    ctx.quadraticCurveTo(w * 0.08, h * 0.58, w * 0.165, h * 0.24);
    ctx.lineTo(w * 0.23, h * 0.24);
    ctx.quadraticCurveTo(w * 0.315, h * 0.58, w * 0.46, h * 0.72);
    ctx.closePath();
    ctx.fill();
    // Iconic snow-capped Fuji crown
    ctx.fillStyle = '#FAF0E0';
    ctx.beginPath();
    ctx.moveTo(w * 0.165, h * 0.24);
    ctx.lineTo(w * 0.23, h * 0.24);
    ctx.lineTo(w * 0.268, h * 0.37);
    ctx.lineTo(w * 0.22, h * 0.34);
    ctx.lineTo(w * 0.198, h * 0.385);
    ctx.lineTo(w * 0.172, h * 0.34);
    ctx.lineTo(w * 0.128, h * 0.37);
    ctx.closePath();
    ctx.fill();

    // Bank of Japan Neo-Baroque Granite Facade (Nihonbashi, Tokyo)
    const bx = 26, by = h * 0.56, bw = 310, bh = h * 0.44;
    // Copper-verdigris central dome
    ctx.fillStyle = '#275E5B';
    ctx.beginPath();
    ctx.ellipse(bx + bw * 0.5, by + 2, 54, 34, 0, Math.PI, 0);
    ctx.fill();
    ctx.strokeStyle = '#75B8AE';
    ctx.lineWidth = 2;
    ctx.stroke();
    // Main granite masonry facade
    ctx.fillStyle = makeGrad(ctx, bx, by, bx, h, [
      [0, '#D9CEB8'],
      [0.5, '#B7A98E'],
      [1, '#786C58'],
    ]);
    ctx.fillRect(bx, by, bw, bh);
    // Classical cornice & pediment
    ctx.fillStyle = '#ECE2CE';
    ctx.fillRect(bx - 8, by - 4, bw + 16, 12);
    ctx.beginPath();
    ctx.moveTo(bx + bw * 0.28, by - 4);
    ctx.lineTo(bx + bw * 0.5, by - 32);
    ctx.lineTo(bx + bw * 0.72, by - 4);
    ctx.closePath();
    ctx.fill();
    // Recessed dark portico & illuminated Corinthian columns
    ctx.fillStyle = '#1D2230';
    ctx.fillRect(bx + 24, by + 22, bw - 48, bh - 26);
    for (let i = 0; i < 7; i++) {
      const colX = bx + 32 + i * 38;
      ctx.fillStyle = makeGrad(ctx, colX, by + 20, colX + 13, by + 20, [
        [0, '#EFE5CF'],
        [0.6, '#BBA98D'],
        [1, '#6D6250'],
      ]);
      ctx.fillRect(colX, by + 20, 13, bh - 24);
      // Warm arched windows between pillars
      if (i < 6) {
        ctx.fillStyle = 'rgba(255,216,128,0.68)';
        ctx.fillRect(colX + 18, by + 38, 14, 26);
        ctx.beginPath();
        ctx.arc(colX + 25, by + 38, 7, Math.PI, 0);
        ctx.fill();
      }
    }

    // Crisp Financial Yield Step-Chart & Gilded Crimson Rate Hike Beacon (Right Half)
    const chartLeft = w * 0.54;
    const chartRight = w * 0.94;
    // Translucent dark indigo financial backdrop card
    ctx.fillStyle = 'rgba(13,22,40,0.82)';
    ctx.beginPath();
    ctx.roundRect(chartLeft - 14, 18, chartRight - chartLeft + 26, h - 34, 8);
    ctx.fill();
    ctx.strokeStyle = 'rgba(236,192,102,0.55)';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Subtle chart grid lines
    ctx.strokeStyle = 'rgba(170,196,228,0.16)';
    ctx.lineWidth = 1.2;
    for (let g = 0; g < 4; g++) {
      const gy = 68 + g * 46;
      ctx.beginPath();
      ctx.moveTo(chartLeft, gy);
      ctx.lineTo(chartRight, gy);
      ctx.stroke();
    }

    // Ascending BOJ policy rate staircase: 0.75% -> 1.00% -> 1.25% -> 1.50%
    const pts = [
      [chartLeft + 10, h - 66],
      [chartLeft + 62, h - 66],
      [chartLeft + 62, h - 100],
      [chartLeft + 116, h - 100],
      [chartLeft + 116, h - 140],
      [chartLeft + 170, h - 140],
      [chartLeft + 170, h - 190],
      [chartRight - 8, h - 190],
    ];
    // Shaded area beneath step curve
    ctx.fillStyle = makeGrad(ctx, chartLeft, 80, chartLeft, h - 48, [
      [0, 'rgba(220,66,56,0.48)'],
      [1, 'rgba(220,66,56,0.03)'],
    ]);
    ctx.beginPath();
    ctx.moveTo(pts[0][0], h - 52);
    for (const [px, py] of pts) ctx.lineTo(px, py);
    ctx.lineTo(pts[pts.length - 1][0], h - 52);
    ctx.closePath();
    ctx.fill();

    // Luminous gold-crimson step line
    ctx.strokeStyle = '#FF7356';
    ctx.lineWidth = 5;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    pts.forEach(([px, py], idx) => (idx === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py)));
    ctx.stroke();

    // Glowing terminal beacon node
    const [endX, endY] = pts[pts.length - 1];
    radialGlow(ctx, endX - 18, endY, 2, 34, [
      [0, 'rgba(255,222,126,0.95)'],
      [0.45, 'rgba(228,72,56,0.55)'],
      [1, 'rgba(228,72,56,0)'],
    ]);
    ctx.fillStyle = '#FFF4CC';
    ctx.beginPath();
    ctx.arc(endX - 18, endY, 7.5, 0, Math.PI * 2);
    ctx.fill();

    // Clear 300px-readable rate typography
    ctx.textAlign = 'left';
    ctx.fillStyle = '#E8C06A';
    ctx.font = '700 20px Bahnschrift, Arial Narrow, Arial, sans-serif';
    ctx.fillText('BOJ POLICY RATE', chartLeft + 2, 46);
    ctx.fillStyle = '#FFF4D8';
    ctx.font = '700 58px Georgia, serif';
    ctx.fillText('1.5%', chartLeft + 2, 104);
    ctx.fillStyle = '#F7B284';
    ctx.font = '700 19px Bahnschrift, Arial Narrow, Arial, sans-serif';
    ctx.fillText('UP FROM 1.25% (YEN)', chartLeft + 2, h - 30);

    paintPrintFinish(ctx, w, h, 499);
  }

  // =========================================================================
  // 5. AFRICA / HEALTH: EASTERN DR CONGO EBOLA EFFORT UNDER FIRE
  // =========================================================================
  function paintCongo(ctx, w, h) {
    // Equatorial storm twilight over Virunga volcanoes
    ctx.fillStyle = makeGrad(ctx, 0, 0, 0, h, [
      [0, '#0E2422'],
      [0.44, '#1F4F44'],
      [0.78, '#4D7C67'],
      [1, '#2D3428'],
    ]);
    ctx.fillRect(0, 0, w, h);

    // Distant orange-crimson horizon conflict glow behind western Virunga peaks
    radialGlow(ctx, w * 0.78, h * 0.56, 8, 185, [
      [0, 'rgba(244,116,58,0.68)'],
      [0.48, 'rgba(196,52,38,0.34)'],
      [1, 'rgba(180,40,30,0)'],
    ]);
    paintClouds(ctx, 0, 12, w, h * 0.42, 16, 'rgba(170,206,190,0.28)', 0.45, 501);

    // Layered Virunga volcanic mountain ridges with equatorial mist
    ctx.fillStyle = '#183C33';
    ctx.beginPath();
    ctx.moveTo(0, h);
    ctx.lineTo(0, h * 0.54);
    ctx.lineTo(w * 0.14, h * 0.34);
    ctx.lineTo(w * 0.3, h * 0.48);
    ctx.lineTo(w * 0.48, h * 0.22);
    ctx.lineTo(w * 0.68, h * 0.46);
    ctx.lineTo(w * 0.85, h * 0.28);
    ctx.lineTo(w, h * 0.46);
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fill();

    // Drifting pale emerald mountain mist layer
    paintClouds(ctx, 0, h * 0.42, w, h * 0.26, 22, 'rgba(218,238,226,0.45)', 0.42, 502);

    // Foreground forested ridge
    ctx.fillStyle = '#0F2A22';
    ctx.beginPath();
    ctx.moveTo(0, h);
    ctx.lineTo(0, h * 0.68);
    ctx.quadraticCurveTo(w * 0.22, h * 0.56, w * 0.46, h * 0.67);
    ctx.quadraticCurveTo(w * 0.74, h * 0.55, w, h * 0.66);
    ctx.lineTo(w, h);
    ctx.closePath();
    ctx.fill();

    // Winding red-laterite humanitarian supply road
    ctx.fillStyle = makeGrad(ctx, 0, h * 0.72, 0, h, [
      [0, '#6B3D28'],
      [0.6, '#4E2B1C'],
      [1, '#2E1810'],
    ]);
    ctx.beginPath();
    ctx.moveTo(0, h * 0.86);
    ctx.quadraticCurveTo(w * 0.36, h * 0.7, w * 0.72, h * 0.77);
    ctx.lineTo(w, h * 0.73);
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fill();

    // Dramatic warm headlight cone cutting through Congo dusk mist!
    const truckX = w * 0.12;
    const truckY = h * 0.55;
    const beamGrad = makeGrad(ctx, truckX + 188, truckY + 64, truckX + 430, truckY + 52, [
      [0, 'rgba(255,232,146,0.68)'],
      [0.5, 'rgba(255,204,104,0.24)'],
      [1, 'rgba(255,190,90,0)'],
    ]);
    ctx.fillStyle = beamGrad;
    ctx.beginPath();
    ctx.moveTo(truckX + 182, truckY + 58);
    ctx.lineTo(truckX + 430, truckY + 14);
    ctx.lineTo(truckX + 430, truckY + 114);
    ctx.lineTo(truckX + 182, truckY + 76);
    ctx.closePath();
    ctx.fill();

    // Detailed White WHO Humanitarian Medical 4x4 Convoy Truck with roof gear & specular lighting
    ctx.save();
    // Lush equatorial tree canopy silhouettes along foreground road flanks
    ctx.fillStyle = '#0A1E18';
    for (const [tx, ty, tr] of [[18, h * 0.64, 34], [54, h * 0.62, 26], [w - 22, h * 0.58, 36], [w - 64, h * 0.62, 24]]) {
      ctx.beginPath();
      ctx.arc(tx, ty, tr, 0, Math.PI * 2);
      ctx.fill();
    }
    // Cast shadow on clay road
    ctx.fillStyle = 'rgba(10,8,6,0.56)';
    ctx.beginPath();
    ctx.ellipse(truckX + 94, truckY + 96, 102, 12, 0, 0, Math.PI * 2);
    ctx.fill();
    // Roof luggage rack & humanitarian aid crates
    ctx.fillStyle = '#36434A';
    ctx.fillRect(truckX + 10, truckY - 5, 104, 7);
    ctx.fillStyle = '#C8A56E';
    ctx.fillRect(truckX + 18, truckY - 14, 34, 11);
    ctx.fillStyle = '#2B6E9B';
    ctx.fillRect(truckX + 58, truckY - 12, 30, 9);
    // Cargo medical box with warm sunset top bevel & mud-splatter lower trim
    ctx.fillStyle = makeGrad(ctx, truckX, truckY, truckX, truckY + 78, [
      [0, '#FDF9F0'],
      [0.68, '#E6DFCE'],
      [0.88, '#BCB3A0'],
      [1, '#7D5C48'],
    ]);
    ctx.strokeStyle = '#182026';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.roundRect(truckX, truckY + 6, 126, 70, 5);
    ctx.fill();
    ctx.stroke();
    // Subtle cargo panel seams
    ctx.strokeStyle = 'rgba(40,48,56,0.28)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.moveTo(truckX + 8, truckY + 62);
    ctx.lineTo(truckX + 118, truckY + 62);
    ctx.stroke();
    // Cab
    ctx.fillStyle = makeGrad(ctx, truckX + 126, truckY + 24, truckX + 184, truckY + 76, [
      [0, '#F5EFE0'],
      [0.75, '#D9D0BE'],
      [1, '#7A5B47'],
    ]);
    ctx.strokeStyle = '#182026';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(truckX + 126, truckY + 24);
    ctx.lineTo(truckX + 164, truckY + 24);
    ctx.lineTo(truckX + 184, truckY + 50);
    ctx.lineTo(truckX + 184, truckY + 76);
    ctx.lineTo(truckX + 126, truckY + 76);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Windshield with sky glint
    ctx.fillStyle = makeGrad(ctx, truckX + 134, truckY + 31, truckX + 174, truckY + 50, [
      [0, '#4E8CA6'],
      [0.5, '#244A5E'],
      [1, '#122634'],
    ]);
    ctx.beginPath();
    ctx.moveTo(truckX + 134, truckY + 31);
    ctx.lineTo(truckX + 160, truckY + 31);
    ctx.lineTo(truckX + 174, truckY + 50);
    ctx.lineTo(truckX + 134, truckY + 50);
    ctx.closePath();
    ctx.fill();
    // Bright headlight lens + chrome bumper
    ctx.fillStyle = '#FFF8CC';
    ctx.fillRect(truckX + 178, truckY + 57, 8, 10);
    ctx.fillStyle = '#2B323A';
    ctx.fillRect(truckX - 5, truckY + 70, 194, 7);
    // Bold crimson medical cross on convoy box
    ctx.fillStyle = '#B82820';
    ctx.fillRect(truckX + 53, truckY + 17, 20, 42);
    ctx.fillRect(truckX + 42, truckY + 28, 42, 20);
    // Heavy mud-splattered tires
    for (const wx of [truckX + 36, truckX + 152]) {
      ctx.fillStyle = '#13161C';
      ctx.beginPath();
      ctx.arc(wx, truckY + 80, 19, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#9EA5AD';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(wx, truckY + 80, 8.5, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();

    // Red-and-white armed conflict checkpoint barrier & glowing warning flare ahead on road
    const barX = w * 0.72;
    const barY = h * 0.67;
    ctx.fillStyle = '#181C22';
    ctx.fillRect(barX, barY - 12, 12, 82);
    ctx.fillRect(barX + 136, barY, 10, 72);
    ctx.save();
    ctx.translate(barX + 4, barY + 12);
    ctx.fillStyle = '#FAF5E8';
    ctx.fillRect(0, 0, 138, 16);
    ctx.fillStyle = '#BE2A22';
    for (let s = 0; s < 5; s++) {
      ctx.beginPath();
      ctx.moveTo(s * 28 + 8, 0);
      ctx.lineTo(s * 28 + 22, 0);
      ctx.lineTo(s * 28 + 12, 16);
      ctx.lineTo(s * 28 - 2, 16);
      ctx.closePath();
      ctx.fill();
    }
    ctx.strokeStyle = '#181C22';
    ctx.lineWidth = 2;
    ctx.strokeRect(0, 0, 138, 16);
    ctx.restore();
    // Flashing crimson warning beacon
    radialGlow(ctx, barX + 6, barY - 16, 2, 28, [
      [0, 'rgba(255,98,74,0.95)'],
      [0.45, 'rgba(220,46,36,0.45)'],
      [1, 'rgba(220,46,36,0)'],
    ]);
    ctx.fillStyle = '#FF523D';
    ctx.beginPath();
    ctx.arc(barX + 6, barY - 16, 7, 0, Math.PI * 2);
    ctx.fill();

    // Subtle crisp WHO crisis badge upper-right
    ctx.fillStyle = 'rgba(12,32,26,0.82)';
    ctx.beginPath();
    ctx.roundRect(w - 194, 16, 178, 42, 4);
    ctx.fill();
    ctx.strokeStyle = 'rgba(232,102,78,0.68)';
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.textAlign = 'center';
    ctx.fillStyle = '#F7DFBE';
    ctx.font = '700 18px Bahnschrift, Arial Narrow, Arial, sans-serif';
    ctx.fillText('WHO · >12,500 CASES', w - 105, 43);

    paintPrintFinish(ctx, w, h, 599);
  }

  // =========================================================================
  // 6. AMERICAS: WASHINGTON CAPITOL (SCHUMER '28) + BRASÍLIA SUPREME COURT
  // =========================================================================
  function paintAmericas(ctx, w, h) {
    const midX = w * 0.5;

    // --- LEFT HALF: WASHINGTON CAPITOL DOME AT GOLDEN TWILIGHT ---
    ctx.save();
    ctx.beginPath();
    ctx.rect(0, 0, midX, h);
    ctx.clip();

    ctx.fillStyle = makeGrad(ctx, 0, 0, 0, h, [
      [0, '#0D1E3B'],
      [0.54, '#274C7B'],
      [0.85, '#B26F49'],
      [1, '#E6A76C'],
    ]);
    ctx.fillRect(0, 0, midX, h);
    radialGlow(ctx, midX * 0.5, h * 0.56, 8, 128, [
      [0, 'rgba(255,222,146,0.52)'],
      [0.6, 'rgba(220,140,74,0.18)'],
      [1, 'rgba(0,0,0,0)'],
    ]);
    paintClouds(ctx, 0, 20, midX, h * 0.4, 10, 'rgba(244,186,126,0.3)', 0.35, 601);

    // Sculpted U.S. Capitol Dome with warm-left / cool-right chiaroscuro
    const cx = midX * 0.5;
    // Tholos cupola & spire
    ctx.fillStyle = '#FAF2E1';
    ctx.fillRect(cx - 4, 24, 8, 22);
    ctx.fillStyle = makeGrad(ctx, cx - 18, 42, cx + 18, 42, [
      [0, '#FFF8E8'],
      [0.6, '#D6CCB6'],
      [1, '#848C9C'],
    ]);
    ctx.beginPath();
    ctx.ellipse(cx, 54, 18, 10, 0, Math.PI, 0);
    ctx.fill();
    ctx.fillRect(cx - 14, 54, 28, 22);
    // Main ribbed cast-iron dome
    ctx.fillStyle = makeGrad(ctx, cx - 72, 74, cx + 72, 168, [
      [0, '#FFF7E4'],
      [0.48, '#E0D6C2'],
      [0.82, '#8F9BAE'],
      [1, '#4A5B74'],
    ]);
    ctx.beginPath();
    ctx.moveTo(cx - 70, 158);
    ctx.bezierCurveTo(cx - 68, 92, cx - 32, 72, cx, 72);
    ctx.bezierCurveTo(cx + 32, 72, cx + 68, 92, cx + 70, 158);
    ctx.closePath();
    ctx.fill();
    // Dome ribs
    ctx.strokeStyle = 'rgba(54,68,90,0.38)';
    ctx.lineWidth = 2;
    for (const rx of [-44, -22, 0, 22, 44]) {
      ctx.beginPath();
      ctx.moveTo(cx + rx, 158);
      ctx.quadraticCurveTo(cx + rx * 0.68, 96, cx, 72);
      ctx.stroke();
    }
    // Peristyle drum & colonnade
    ctx.fillStyle = '#E8DEC8';
    ctx.fillRect(cx - 86, 158, 172, 20);
    ctx.fillStyle = '#15253E';
    ctx.fillRect(cx - 122, 178, 244, h - 178);
    for (let i = 0; i < 9; i++) {
      const px = cx - 104 + i * 25;
      ctx.fillStyle = i < 5 ? '#EAE0CB' : '#9AA4B4';
      ctx.fillRect(px, 186, 9, h - 186);
    }
    // Editorial crimson '28 badge
    ctx.fillStyle = '#B82820';
    ctx.beginPath();
    ctx.roundRect(16, 16, 96, 36, 4);
    ctx.fill();
    ctx.fillStyle = '#FAF5E8';
    ctx.textAlign = 'center';
    ctx.font = '700 22px Bahnschrift, Arial Narrow, Arial, sans-serif';
    ctx.fillText('SENATE ’28', 64, 42);
    ctx.restore();

    // --- RIGHT HALF: BRASÍLIA SUPREME COURT / NIEMEYER MODERNISM ---
    ctx.save();
    ctx.beginPath();
    ctx.rect(midX, 0, midX, h);
    ctx.clip();

    ctx.fillStyle = makeGrad(ctx, midX, 0, midX, h, [
      [0, '#092B21'],
      [0.48, '#14553E'],
      [0.82, '#C88D38'],
      [1, '#E8C05E'],
    ]);
    ctx.fillRect(midX, 0, midX, h);
    radialGlow(ctx, midX + midX * 0.5, h * 0.52, 8, 138, [
      [0, 'rgba(252,222,126,0.52)'],
      [0.55, 'rgba(42,146,96,0.22)'],
      [1, 'rgba(0,0,0,0)'],
    ]);

    // Iconic Oscar Niemeyer Twin Congress Towers silhouetted in midground
    const bx = midX + midX * 0.5;
    ctx.fillStyle = '#0D3326';
    ctx.fillRect(bx - 42, 64, 34, 152);
    ctx.fillRect(bx + 8, 64, 34, 152);
    ctx.fillStyle = 'rgba(255,226,138,0.45)';
    for (let r = 0; r < 8; r++) {
      ctx.fillRect(bx - 36, 76 + r * 15, 22, 4);
      ctx.fillRect(bx + 14, 76 + r * 15, 22, 4);
    }
    // Niemeyer Sweeping Curved White Concrete Colonnade of Brasília Supreme Court (STF)
    const stfY = 176;
    ctx.fillStyle = '#0A221A';
    ctx.fillRect(midX, stfY + 12, midX, h - stfY - 12);
    ctx.fillStyle = '#F3ECDC';
    ctx.fillRect(midX + 18, stfY, midX - 36, 16);
    // Iconic sculpted triangular/curved Niemeyer marble columns
    for (let i = 0; i < 6; i++) {
      const px = midX + 34 + i * 50;
      ctx.fillStyle = makeGrad(ctx, px - 14, stfY + 14, px + 14, h, [
        [0, '#FAF4E4'],
        [0.6, '#DDD3BC'],
        [1, '#9E9682'],
      ]);
      ctx.beginPath();
      ctx.moveTo(px - 18, stfY + 14);
      ctx.quadraticCurveTo(px - 2, stfY + 56, px - 4, h);
      ctx.lineTo(px + 4, h);
      ctx.quadraticCurveTo(px + 2, stfY + 56, px + 18, stfY + 14);
      ctx.closePath();
      ctx.fill();
    }

    // Engraved Antique-Gold Scales of Justice Emblem in Brazilian sky
    const sx = bx;
    const sy = 88;
    ctx.strokeStyle = '#FCE18A';
    ctx.lineWidth = 4.2;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(sx, sy - 38);
    ctx.lineTo(sx, sy + 52);
    ctx.moveTo(sx - 56, sy - 16);
    ctx.lineTo(sx + 56, sy - 16);
    ctx.moveTo(sx - 24, sy + 52);
    ctx.lineTo(sx + 24, sy + 52);
    ctx.stroke();
    // Hanging brass scale pans
    for (const dir of [-1, 1]) {
      const px = sx + dir * 56;
      const py = sy + 24;
      ctx.strokeStyle = 'rgba(252,225,138,0.85)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(px, sy - 16);
      ctx.lineTo(px - 20, py);
      ctx.moveTo(px, sy - 16);
      ctx.lineTo(px + 20, py);
      ctx.stroke();
      ctx.fillStyle = '#F7CD62';
      ctx.beginPath();
      ctx.arc(px, py, 20, 0, Math.PI);
      ctx.fill();
    }
    ctx.fillStyle = '#0B3526';
    ctx.beginPath();
    ctx.roundRect(w - 118, 16, 102, 34, 4);
    ctx.fill();
    ctx.strokeStyle = '#E8BE54';
    ctx.lineWidth = 1.6;
    ctx.stroke();
    ctx.fillStyle = '#FCE8A8';
    ctx.textAlign = 'center';
    ctx.font = '700 20px Bahnschrift, Arial Narrow, Arial, sans-serif';
    ctx.fillText('BRAZIL STF', w - 67, 40);
    ctx.restore();

    // Clean ivory divider
    ctx.strokeStyle = '#F5EFE2';
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.moveTo(midX, 0);
    ctx.lineTo(midX, h);
    ctx.stroke();

    paintPrintFinish(ctx, w, h, 699);
  }

  // =========================================================================
  // 7. OCEANIA / SOCIETY: 15,000 HOLD BONDI BEACH CANDLELIGHT VIGIL
  // =========================================================================
  function paintBondi(ctx, w, h) {
    // Luminous Australian summer-twilight sky
    ctx.fillStyle = makeGrad(ctx, 0, 0, 0, h * 0.56, [
      [0, '#071226'],
      [0.52, '#15345C'],
      [1, '#3B6488'],
    ]);
    ctx.fillRect(0, 0, w, h);
    paintStars(ctx, 10, 6, w - 20, h * 0.36, 32, 701);

    // Prominent Southern Cross constellation over Bondi Pacific sky
    const crux = [
      [w * 0.80, 30, 3.6], [w * 0.80, 74, 4.2], [w * 0.755, 50, 3.2],
      [w * 0.842, 46, 3.0], [w * 0.822, 60, 2.2],
    ];
    for (const [sx, sy, sr] of crux) {
      radialGlow(ctx, sx, sy, 0.5, sr * 4, [
        [0, 'rgba(255,248,214,0.95)'],
        [0.45, 'rgba(180,218,255,0.35)'],
        [1, 'rgba(180,218,255,0)'],
      ]);
      ctx.fillStyle = '#FFF9E2';
      ctx.beginPath();
      ctx.arc(sx, sy, sr, 0, Math.PI * 2);
      ctx.fill();
    }

    // North & South Bondi sandstone headlands
    ctx.fillStyle = '#0D182A';
    ctx.beginPath();
    ctx.moveTo(0, h * 0.52);
    ctx.lineTo(0, h * 0.28);
    ctx.lineTo(w * 0.14, h * 0.36);
    ctx.lineTo(w * 0.28, h * 0.5);
    ctx.closePath();
    ctx.fill();
    ctx.beginPath();
    ctx.moveTo(w, h * 0.52);
    ctx.lineTo(w, h * 0.26);
    ctx.lineTo(w * 0.82, h * 0.36);
    ctx.lineTo(w * 0.68, h * 0.5);
    ctx.closePath();
    ctx.fill();

    // Iconic illuminated Bondi Pavilion arches on North headland
    ctx.fillStyle = '#18263C';
    ctx.fillRect(14, h * 0.38, 92, 28);
    ctx.fillStyle = 'rgba(248,204,116,0.72)';
    for (let a = 0; a < 4; a++) {
      ctx.beginPath();
      ctx.arc(27 + a * 21, h * 0.47, 7.5, Math.PI, 0);
      ctx.fill();
    }

    // Pacific twilight bay & curling moonlit surf arc
    ctx.fillStyle = makeGrad(ctx, 0, h * 0.46, 0, h * 0.72, [
      [0, '#134B67'],
      [1, '#0B2D40'],
    ]);
    ctx.fillRect(0, h * 0.46, w, h * 0.26);
    // Crescent foamy whitewater surf
    ctx.strokeStyle = 'rgba(238,236,226,0.88)';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.moveTo(0, h * 0.65);
    ctx.quadraticCurveTo(w * 0.5, h * 0.48, w, h * 0.65);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(164,212,226,0.52)';
    ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(32, h * 0.58);
    ctx.quadraticCurveTo(w * 0.5, h * 0.45, w - 32, h * 0.58);
    ctx.stroke();

    // Sweeping twilight Bondi sand crescent + warm collective candlelight bounce
    ctx.fillStyle = '#1A1822';
    ctx.beginPath();
    ctx.moveTo(0, h * 0.67);
    ctx.quadraticCurveTo(w * 0.5, h * 0.51, w, h * 0.67);
    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.fill();

    // Warm sweeping sea of amber light reflected across the crowd
    radialGlow(ctx, w * 0.5, h * 0.84, 24, w * 0.52, [
      [0, 'rgba(252,190,74,0.55)'],
      [0.58, 'rgba(232,140,42,0.22)'],
      [1, 'rgba(232,140,42,0)'],
    ]);

    // Layered silhouettes of 15,000 mourners along the curved bay
    const randC = mulberry32(708);
    for (let row = 0; row < 3; row++) {
      const count = 34 - row * 4;
      for (let i = 0; i < count; i++) {
        const t = (i + 0.5) / count;
        const px = 14 + t * (w - 28) + (randC() - 0.5) * 10;
        const arcY = h * (0.71 + row * 0.1) - Math.sin(t * Math.PI) * (24 - row * 5);
        const s = 0.78 + row * 0.22;
        ctx.fillStyle = row === 2 ? '#0C0C12' : '#14131C';
        ctx.beginPath();
        ctx.arc(px, arcY - 14 * s, 5.2 * s, 0, Math.PI * 2);
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(px - 10 * s, arcY + 14 * s);
        ctx.quadraticCurveTo(px, arcY - 11 * s, px + 10 * s, arcY + 14 * s);
        ctx.closePath();
        ctx.fill();
      }
    }

    // Hundreds of glowing warm bokeh candles held aloft across Bondi Beach!
    for (let i = 0; i < 68; i++) {
      const t = (i + 0.5) / 68;
      const cx = 18 + t * (w - 36) + (randC() - 0.5) * 26;
      const depth = randC();
      const baseArc = h * (0.73 + depth * 0.22) - Math.sin(t * Math.PI) * 24;
      const glowR = 12 + depth * 18;
      radialGlow(ctx, cx, baseArc, 1, glowR, [
        [0, 'rgba(255,248,200,0.92)'],
        [0.35, 'rgba(255,194,76,0.52)'],
        [1, 'rgba(240,132,32,0)'],
      ]);
      // Crisp vertical candle flame teardrop
      ctx.fillStyle = '#FFF7C8';
      ctx.beginPath();
      ctx.ellipse(cx, baseArc, 2.2 + depth * 1.4, 4.5 + depth * 3.2, 0, 0, Math.PI * 2);
      ctx.fill();
    }

    paintPrintFinish(ctx, w, h, 799);
  }

  // =========================================================================
  // 8. GLOBAL SPORT: VERSTAPPEN WINS ABU DHABI F1 + DOUGLASS 22.57s SWIM WR
  // =========================================================================
  function paintSport(ctx, w, h) {
    const splitTop = w * 0.54;
    const splitBot = w * 0.46;

    // --- LEFT: YAS MARINA NIGHT F1 FINALE (VERSTAPPEN RED BULL P1 LAP 57) ---
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(splitTop, 0);
    ctx.lineTo(splitBot, h);
    ctx.lineTo(0, h);
    ctx.closePath();
    ctx.clip();

    ctx.fillStyle = makeGrad(ctx, 0, 0, 0, h, [
      [0, '#090E20'],
      [0.52, '#1A1C44'],
      [0.82, '#12182B'],
      [1, '#080C16'],
    ]);
    ctx.fillRect(0, 0, splitTop + 10, h);

    // Iconic illuminated Yas Marina W Hotel canopy glowing violet-cyan arches
    radialGlow(ctx, w * 0.25, h * 0.34, 6, 150, [
      [0, 'rgba(130,104,242,0.42)'],
      [0.55, 'rgba(64,174,228,0.18)'],
      [1, 'rgba(0,0,0,0)'],
    ]);
    for (let k = 0; k < 4; k++) {
      ctx.strokeStyle = k % 2 === 0 ? 'rgba(136,124,255,0.62)' : 'rgba(84,206,238,0.48)';
      ctx.lineWidth = 3 - k * 0.4;
      ctx.beginPath();
      ctx.moveTo(14 + k * 14, h * 0.56);
      ctx.quadraticCurveTo(w * 0.25, h * (0.14 + k * 0.06), splitTop - 16 - k * 10, h * 0.56);
      ctx.stroke();
    }

    // Floodlit Yas Marina asphalt & blue-white track kerbing
    ctx.fillStyle = '#141B29';
    ctx.fillRect(0, h * 0.64, splitTop, h * 0.36);
    for (let k = 0; k < 9; k++) {
      ctx.fillStyle = k % 2 === 0 ? '#2778C8' : '#EEF2F7';
      ctx.fillRect(k * 36, h * 0.64, 36, 7);
    }

    // High-speed motion light trails behind charging Red Bull car
    const streakColors = ['rgba(232,46,56,0.72)', 'rgba(252,202,52,0.68)', 'rgba(92,188,246,0.48)'];
    for (let i = 0; i < 6; i++) {
      ctx.strokeStyle = streakColors[i % 3];
      ctx.lineWidth = 3.5 - (i % 2);
      ctx.beginPath();
      ctx.moveTo(8, h * 0.68 + i * 8);
      ctx.lineTo(w * 0.42, h * 0.68 + i * 8);
      ctx.stroke();
    }

    // Sleek Red Bull F1 Car Silhouette (Midnight Navy + Crimson Accent + Yellow Nose + Red Soft Tires!)
    ctx.save();
    ctx.translate(22, h * 0.48);
    // Floor shadow
    ctx.fillStyle = 'rgba(0,0,0,0.65)';
    ctx.beginPath();
    ctx.ellipse(134, 72, 126, 12, 0, 0, Math.PI * 2);
    ctx.fill();
    // Rear wing
    ctx.fillStyle = '#121E3D';
    ctx.fillRect(8, 22, 26, 36);
    ctx.fillStyle = '#E02835';
    ctx.fillRect(10, 22, 22, 8);
    // Main aerodynamic monocoque chassis
    ctx.fillStyle = makeGrad(ctx, 20, 26, 250, 62, [
      [0, '#101D40'],
      [0.6, '#1A2D5C'],
      [1, '#0F1A38'],
    ]);
    ctx.beginPath();
    ctx.moveTo(22, 56);
    ctx.lineTo(68, 30);
    ctx.lineTo(132, 22);
    ctx.lineTo(176, 38);
    ctx.lineTo(252, 50);
    ctx.lineTo(262, 62);
    ctx.lineTo(22, 62);
    ctx.closePath();
    ctx.fill();
    // Signature Red Bull crimson airbox + sun-gold nose tip
    ctx.fillStyle = '#DF2636';
    ctx.beginPath();
    ctx.moveTo(106, 24);
    ctx.lineTo(136, 20);
    ctx.lineTo(156, 40);
    ctx.lineTo(100, 44);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#F7C927';
    ctx.beginPath();
    ctx.moveTo(224, 46);
    ctx.lineTo(256, 51);
    ctx.lineTo(262, 60);
    ctx.lineTo(228, 60);
    ctx.closePath();
    ctx.fill();
    // Driver halo + golden helmet glint
    ctx.strokeStyle = '#2B364C';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(126, 34);
    ctx.quadraticCurveTo(148, 16, 168, 36);
    ctx.stroke();
    ctx.fillStyle = '#F9D65C';
    ctx.beginPath();
    ctx.arc(138, 29, 7.5, 0, Math.PI * 2);
    ctx.fill();
    // Wide F1 slick tires with RED SOFT COMPOUND rings (Verstappen's winning soft-tire charge!)
    for (const [wx, wr] of [[60, 21], [212, 20]]) {
      ctx.fillStyle = '#0A0D12';
      ctx.beginPath();
      ctx.arc(wx, 60, wr, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#E82E3A';
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.arc(wx, 60, wr - 5.5, 0, Math.PI * 2);
      ctx.stroke();
      ctx.fillStyle = '#4B5568';
      ctx.beginPath();
      ctx.arc(wx, 60, 5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // Checkered finish flag + crisp timing badge upper-left
    for (let r = 0; r < 2; r++) {
      for (let c = 0; c < 4; c++) {
        ctx.fillStyle = (r + c) % 2 === 0 ? '#FAF5E8' : '#141926';
        ctx.fillRect(16 + c * 15, 16 + r * 15, 15, 15);
      }
    }
    ctx.fillStyle = '#DF2636';
    ctx.beginPath();
    ctx.roundRect(16, h - 42, 166, 28, 4);
    ctx.fill();
    ctx.fillStyle = '#FAF6EC';
    ctx.textAlign = 'center';
    ctx.font = '700 18px Bahnschrift, Arial Narrow, Arial, sans-serif';
    ctx.fillText('ABU DHABI · P1 LAP 57', 99, h - 22);
    ctx.restore();

    // --- RIGHT: BEIJING WATER CUBE 25m WORLD RECORD (KATE DOUGLASS 22.57s) ---
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(splitTop, 0);
    ctx.lineTo(w, 0);
    ctx.lineTo(w, h);
    ctx.lineTo(splitBot, h);
    ctx.closePath();
    ctx.clip();

    // Crystalline turquoise Water Cube pool & luminous facade
    ctx.fillStyle = makeGrad(ctx, splitBot, 0, w, h, [
      [0, '#09394E'],
      [0.45, '#0F6B88'],
      [0.85, '#198CAD'],
      [1, '#0C4F68'],
    ]);
    ctx.fillRect(splitBot - 10, 0, w - splitBot + 20, h);

    // Iconic Beijing Water Cube illuminated ETFE cellular bubble facets
    ctx.strokeStyle = 'rgba(156,238,255,0.44)';
    ctx.lineWidth = 2;
    const cells = [
      [[340, 8], [412, 4], [434, 52], [364, 68]],
      [[412, 4], [496, 10], [516, 62], [434, 52]],
      [[496, 10], [608, 4], [624, 60], [516, 62]],
      [[364, 68], [434, 52], [516, 62], [462, 110]],
      [[516, 62], [624, 60], [614, 118], [462, 110]],
    ];
    for (const poly of cells) {
      ctx.fillStyle = 'rgba(116,226,248,0.12)';
      ctx.beginPath();
      poly.forEach(([px, py], i) => (i === 0 ? ctx.moveTo(px, py) : ctx.lineTo(px, py)));
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    // Illuminated swimming lane dividers
    for (const [ly, col] of [[h * 0.56, '#F6D668'], [h * 0.77, '#EE5948']]) {
      ctx.strokeStyle = col;
      ctx.lineWidth = 5;
      ctx.setLineDash([12, 7]);
      ctx.beginPath();
      ctx.moveTo(splitBot, ly);
      ctx.lineTo(w, ly);
      ctx.stroke();
    }
    ctx.setLineDash([]);

    // Dynamic foaming whitewater wake & silhouetted freestyle swimmer
    const swimY = h * 0.665;
    radialGlow(ctx, w * 0.79, swimY, 4, 56, [
      [0, 'rgba(255,255,255,0.88)'],
      [0.5, 'rgba(148,238,255,0.38)'],
      [1, 'rgba(148,238,255,0)'],
    ]);
    ctx.strokeStyle = 'rgba(255,255,255,0.92)';
    ctx.lineWidth = 5.5;
    ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(splitBot + 16, swimY + 2);
    ctx.bezierCurveTo(w * 0.58, swimY - 14, w * 0.68, swimY + 14, w * 0.78, swimY - 2);
    ctx.stroke();
    // Swimmer silhouette (streamlined shoulder, raised freestyle recovery arm, cap)
    ctx.fillStyle = '#082534';
    ctx.beginPath();
    ctx.ellipse(w * 0.79, swimY - 1, 22, 8, -0.08, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(w * 0.845, swimY - 3, 9, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = '#082534';
    ctx.lineWidth = 6.5;
    ctx.beginPath();
    ctx.moveTo(w * 0.78, swimY - 4);
    ctx.quadraticCurveTo(w * 0.81, swimY - 28, w * 0.865, swimY - 12);
    ctx.stroke();

    // Electronic poolside World Record scoreboard (with clean breathing padding)
    ctx.fillStyle = 'rgba(7,30,44,0.90)';
    ctx.beginPath();
    ctx.roundRect(w - 198, 16, 182, 70, 6);
    ctx.fill();
    ctx.strokeStyle = '#86E9FC';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.textAlign = 'center';
    ctx.fillStyle = '#8BEAFC';
    ctx.font = '700 17px Bahnschrift, Arial Narrow, Arial, sans-serif';
    ctx.fillText('BEIJING 25M · WR', w - 107, 39);
    ctx.fillStyle = '#FFF5CC';
    ctx.font = '700 34px Georgia, serif';
    ctx.fillText('22.57s', w - 107, 74);

    ctx.fillStyle = '#083244';
    ctx.beginPath();
    ctx.roundRect(w - 182, h - 42, 166, 28, 4);
    ctx.fill();
    ctx.fillStyle = '#C4F4FF';
    ctx.font = '700 17px Bahnschrift, Arial Narrow, Arial, sans-serif';
    ctx.fillText('DOUGLASS · 8 GOLDS', w - 99, h - 22);
    ctx.restore();

    // Crisp diagonal ivory sports divider
    ctx.strokeStyle = '#F5EFE2';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(splitTop, -4);
    ctx.lineTo(splitBot, h + 4);
    ctx.stroke();

    paintPrintFinish(ctx, w, h, 899);
  }

  const PAINTERS = {
    hero: paintHero,
    gulf: paintGulf,
    ukraine: paintUkraine,
    boj: paintBoj,
    congo: paintCongo,
    americas: paintAmericas,
    bondi: paintBondi,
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
