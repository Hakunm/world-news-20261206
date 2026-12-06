// Builds the unified 1024x1024 collector's archival editorial broadsheet HTML for Sunday, 6 December 2026.
import { EDITION, STORIES } from './stories.mjs';
import { getCanvasArtScript } from './canvasArt.mjs';

function esc(s) {
  return String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function storyCard(story, { cls, canvasW, canvasH, cssH }) {
  return `
    <article class="card ${cls}">
      <div class="meta">
        <span class="accent-bar" style="background:${story.accent}"></span>
        <span class="region" style="color:${story.accent}">${esc(story.region)}</span>
        <span class="beat">${esc(story.beat)}</span>
      </div>
      <div class="art-frame" style="height:${cssH}px">
        <canvas data-art="${story.slot}" width="${canvasW}" height="${canvasH}"></canvas>
      </div>
      <h2 class="headline">${esc(story.headline)}</h2>
      <p class="deck">${esc(story.deck)}</p>
    </article>`;
}

export function buildEditionHtml() {
  const hero = STORIES.find((s) => s.slot === 'hero');
  const gulf = STORIES.find((s) => s.slot === 'gulf');
  const mid = ['ukraine', 'boj', 'congo'].map((slot) => STORIES.find((s) => s.slot === slot));
  const bot = ['americas', 'bondi', 'sport'].map((slot) => STORIES.find((s) => s.slot === slot));

  const wireHtml = EDITION.wireItems
    .map(
      (item) =>
        `<span class="wire-item"><strong class="wire-tag">${esc(item.tag)}:</strong> ${esc(item.text)}</span>`
    )
    .join('<span class="wire-dot">•</span>');

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<title>${esc(EDITION.masthead)} — ${esc(EDITION.dateBanner)}</title>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  html, body {
    width: 1024px;
    height: 1024px;
    overflow: hidden;
    background: #F4EEE0;
    color: #141922;
    -webkit-font-smoothing: antialiased;
    text-rendering: geometricPrecision;
  }

  .sheet {
    position: relative;
    width: 1024px;
    height: 1024px;
    padding: 10px 14px 10px 14px;
    display: flex;
    flex-direction: column;
    background:
      radial-gradient(ellipse at 18% 8%, rgba(255,253,246,0.78), transparent 56%),
      linear-gradient(180deg, #F6F0E3 0%, #EFE8D8 100%);
  }

  /* Subtle woven rag-paper fiber patina (clean lossless PNG compression) */
  .paper-weave {
    pointer-events: none;
    position: absolute;
    inset: 0;
    opacity: 0.038;
    background-image:
      repeating-linear-gradient(0deg, rgba(24,20,16,0.28) 0px, rgba(24,20,16,0.28) 1px, transparent 1px, transparent 4px),
      repeating-linear-gradient(90deg, rgba(24,20,16,0.16) 0px, rgba(24,20,16,0.16) 1px, transparent 1px, transparent 5px);
    z-index: 40;
  }

  /* MASTHEAD */
  .masthead {
    border-top: 4px solid #131822;
    border-bottom: 2px solid #131822;
    padding: 4px 0 6px 0;
    margin-bottom: 8px;
  }
  .mast-top {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    margin-bottom: 4px;
  }
  .mast-kicker {
    font-family: "Bahnschrift", "Arial Narrow", Arial, sans-serif;
    font-size: 11.4px;
    font-weight: 700;
    letter-spacing: 1.15px;
    color: #363E4D;
    text-transform: uppercase;
  }
  .mast-title {
    font-family: "Sitka Banner", Georgia, "Bookman Old Style", serif;
    font-size: 38px;
    font-weight: 700;
    letter-spacing: 2.1px;
    line-height: 0.98;
    color: #111620;
    text-align: center;
  }
  .date-strip {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 14px;
    background: linear-gradient(90deg, #9C2019 0%, #BA2920 50%, #9C2019 100%);
    color: #FCF8EE;
    padding: 5px 14px;
    border-radius: 2px;
    box-shadow: inset 0 1px 0 rgba(255,244,224,0.22);
  }
  .date-text {
    font-family: "Bahnschrift", "Segoe UI", Arial, sans-serif;
    font-size: 25.5px;
    font-weight: 700;
    letter-spacing: 2.6px;
    line-height: 1.02;
  }
  .date-sub {
    font-family: "Bahnschrift", "Arial Narrow", Arial, sans-serif;
    font-size: 10.6px;
    font-weight: 600;
    letter-spacing: 1.05px;
    color: #F6E9D5;
    border-left: 1.5px solid rgba(252,248,238,0.45);
    padding-left: 12px;
    text-transform: uppercase;
  }

  /* UPPER HERO TIER: ASYMMETRIC TWO-COLUMN CENTERPIECE */
  .upper-grid {
    display: grid;
    grid-template-columns: 588px 1fr;
    gap: 14px;
    padding-bottom: 9px;
    border-bottom: 1.5px solid #262E3B;
    margin-bottom: 8px;
  }
  .upper-grid .card:first-child {
    border-right: 1px solid #C5B9A0;
    padding-right: 14px;
  }

  /* MIDDLE & BOTTOM TIERS: 3 BALANCED EDITORIAL COLUMNS */
  .mid-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 13px;
    padding-bottom: 9px;
    border-bottom: 1.5px solid #262E3B;
    margin-bottom: 8px;
  }
  .bot-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 13px;
    flex: 1;
  }
  .mid-grid .card:not(:last-child),
  .bot-grid .card:not(:last-child) {
    border-right: 1px solid #C5B9A0;
    padding-right: 12px;
  }

  /* CARD STRUCTURE & TYPOGRAPHY */
  .card {
    display: flex;
    flex-direction: column;
    gap: 4px;
    min-width: 0;
  }
  .meta {
    display: flex;
    align-items: center;
    gap: 6px;
    line-height: 1;
    height: 14px;
  }
  .accent-bar {
    width: 7px;
    height: 11px;
    border-radius: 1px;
    flex-shrink: 0;
  }
  .region {
    font-family: "Bahnschrift", "Arial Narrow", Arial, sans-serif;
    font-size: 11.8px;
    font-weight: 700;
    letter-spacing: 0.7px;
    text-transform: uppercase;
    white-space: nowrap;
  }
  .beat {
    font-family: "Bahnschrift", "Arial Narrow", Arial, sans-serif;
    font-size: 9.8px;
    font-weight: 600;
    color: #59616E;
    letter-spacing: 0.45px;
    text-transform: uppercase;
    margin-left: auto;
    white-space: nowrap;
  }

  .art-frame {
    width: 100%;
    border: 1.25px solid #1E2530;
    border-radius: 2px;
    overflow: hidden;
    background: #0E1522;
    box-shadow: 0 1px 2px rgba(14,18,26,0.16);
  }
  .art-frame canvas {
    display: block;
    width: 100%;
    height: 100%;
  }

  .hero-card .headline {
    font-family: "Sitka Display", Georgia, serif;
    font-size: 24.5px;
    font-weight: 700;
    line-height: 1.12;
    letter-spacing: -0.25px;
    color: #11151D;
    margin-top: 2px;
  }
  .hero-card .deck {
    font-family: "Segoe UI", Arial, sans-serif;
    font-size: 13.7px;
    line-height: 1.28;
    color: #262D38;
  }

  .gulf-card .headline {
    font-family: "Sitka Display", Georgia, serif;
    font-size: 21.6px;
    font-weight: 700;
    line-height: 1.13;
    letter-spacing: -0.15px;
    color: #11151D;
    margin-top: 2px;
  }
  .gulf-card .deck {
    font-family: "Segoe UI", Arial, sans-serif;
    font-size: 13.4px;
    line-height: 1.28;
    color: #262D38;
  }

  .std-card .headline {
    font-family: "Sitka Display", Georgia, serif;
    font-size: 19.2px;
    font-weight: 700;
    line-height: 1.13;
    letter-spacing: -0.2px;
    color: #11151D;
    margin-top: 2px;
  }
  .std-card .deck {
    font-family: "Segoe UI", Arial, sans-serif;
    font-size: 13px;
    line-height: 1.28;
    color: #262D38;
  }

  /* GLOBAL WIRE STRIP */
  .wire {
    margin-top: 6px;
    background: #131B28;
    color: #F4EFE2;
    padding: 7px 11px;
    border-radius: 2px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 6px;
    font-family: "Segoe UI", Arial, sans-serif;
    font-size: 11.6px;
    line-height: 1.15;
    white-space: nowrap;
    overflow: hidden;
  }
  .wire-prefix {
    font-family: "Bahnschrift", "Arial Narrow", Arial, sans-serif;
    font-size: 11.4px;
    font-weight: 700;
    letter-spacing: 0.9px;
    background: #D4922A;
    color: #111620;
    padding: 2px 7px;
    border-radius: 1.5px;
    flex-shrink: 0;
  }
  .wire-tag {
    color: #F5CF74;
    font-family: "Bahnschrift", "Arial Narrow", Arial, sans-serif;
    letter-spacing: 0.4px;
  }
  .wire-dot {
    color: #7D8C9E;
    margin: 0 2px;
  }
</style>
</head>
<body>
  <main class="sheet">
    <div class="paper-weave"></div>

    <header class="masthead">
      <div class="mast-top">
        <span class="mast-kicker">${esc(EDITION.kickerLeft)}</span>
        <h1 class="mast-title">${esc(EDITION.masthead)}</h1>
        <span class="mast-kicker">${esc(EDITION.kickerRight)}</span>
      </div>
      <div class="date-strip">
        <span class="date-text">${esc(EDITION.dateBanner)}</span>
        <span class="date-sub">${esc(EDITION.dateSub)}</span>
      </div>
    </header>

    <section class="upper-grid">
      ${storyCard(hero, { cls: 'hero-card', canvasW: 1148, canvasH: 432, cssH: 216 })}
      ${storyCard(gulf, { cls: 'gulf-card', canvasW: 788, canvasH: 432, cssH: 216 })}
    </section>

    <section class="mid-grid">
      ${mid.map((s) => storyCard(s, { cls: 'std-card', canvasW: 636, canvasH: 304, cssH: 152 })).join('')}
    </section>

    <section class="bot-grid">
      ${bot.map((s) => storyCard(s, { cls: 'std-card', canvasW: 636, canvasH: 304, cssH: 152 })).join('')}
    </section>

    <footer class="wire">
      <span class="wire-prefix">${esc(EDITION.wirePrefix)}</span>
      ${wireHtml}
    </footer>
  </main>

  <script>${getCanvasArtScript()}</script>
  <script>
    window.__artRendered = window.renderAllEditorialArt();
  </script>
</body>
</html>`;
}
