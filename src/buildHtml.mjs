// Builds the unified 1024x1024 archival broadsheet edition HTML document.
import { EDITION, STORIES } from './stories.mjs';
import { renderWorldMapSvg } from './worldMap.mjs';
import { renderIllustration } from './illustrations.mjs';

function esc(s) {
  return String(s)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function pinBadge(story) {
  return `<span class="pin" style="background:${story.accent}">${story.id}</span>`;
}

function storyCard(story, extraClass = '') {
  return `
    <article class="card ${extraClass}">
      <div class="meta">
        ${pinBadge(story)}
        <span class="region" style="color:${story.accent}">${esc(story.region)}</span>
        <span class="beat">${esc(story.beat)}</span>
      </div>
      <div class="art-frame">
        ${renderIllustration(story.slot)}
      </div>
      <h2 class="headline">${esc(story.headline)}</h2>
      <p class="deck">${esc(story.deck)}</p>
    </article>`;
}

export function buildEditionHtml() {
  const lead = STORIES.find((s) => s.slot === 'lead');
  const gulf = STORIES.find((s) => s.slot === 'gulf');
  const mid = STORIES.filter((s) => s.slot.startsWith('mid'));
  const bot = STORIES.filter((s) => s.slot.startsWith('bot'));
  const mapSvg = renderWorldMapSvg(STORIES);

  const tickerHtml = EDITION.tickerItems
    .map(
      (item) =>
        `<span class="ticker-item"><strong class="ticker-region">${esc(item.region)}:</strong> ${esc(item.text)}</span>`
    )
    .join('<span class="ticker-sep">•</span>');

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
    background: #F6F1E6;
    color: #151921;
    -webkit-font-smoothing: antialiased;
    text-rendering: geometricPrecision;
  }

  .sheet {
    position: relative;
    width: 1024px;
    height: 1024px;
    padding: 12px 16px 10px 16px;
    display: flex;
    flex-direction: column;
    background:
      radial-gradient(circle at 20% 10%, rgba(255,252,244,0.7), transparent 55%),
      linear-gradient(180deg, #F7F2E7 0%, #F2ECDE 100%);
  }

  /* Subtle archival print texture overlay */
  .grain {
    pointer-events: none;
    position: absolute;
    inset: 0;
    opacity: 0.045;
    background-image:
      repeating-linear-gradient(0deg, rgba(20,25,33,0.22) 0px, rgba(20,25,33,0.22) 1px, transparent 1px, transparent 3px),
      repeating-linear-gradient(90deg, rgba(20,25,33,0.12) 0px, rgba(20,25,33,0.12) 1px, transparent 1px, transparent 4px);
    z-index: 50;
  }

  /* MASTHEAD */
  .masthead {
    border-top: 4px solid #151921;
    border-bottom: 2px solid #151921;
    padding: 5px 0 6px 0;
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
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 1.1px;
    color: #4A5260;
    text-transform: uppercase;
  }
  .mast-title {
    font-family: Georgia, "Bookman Old Style", "Times New Roman", serif;
    font-size: 36px;
    font-weight: 700;
    letter-spacing: 1.8px;
    line-height: 1;
    color: #131822;
    text-align: center;
  }
  .date-strip {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 14px;
    background: #B82E25;
    color: #FAF6ED;
    padding: 5px 12px;
    border-radius: 2px;
  }
  .date-text {
    font-family: "Bahnschrift", "Segoe UI", Arial, sans-serif;
    font-size: 25px;
    font-weight: 700;
    letter-spacing: 2.8px;
    line-height: 1.02;
  }
  .date-sub {
    font-family: "Bahnschrift", "Arial Narrow", Arial, sans-serif;
    font-size: 11px;
    font-weight: 600;
    letter-spacing: 1.1px;
    opacity: 0.9;
    border-left: 1.5px solid rgba(250,246,237,0.45);
    padding-left: 12px;
    text-transform: uppercase;
  }

  /* UPPER TIER: LEAD + RIGHT STACK (MAP + GULF) */
  .upper-grid {
    display: grid;
    grid-template-columns: 560px 1fr;
    gap: 14px;
    padding-bottom: 8px;
    border-bottom: 1.5px solid #2A313E;
    margin-bottom: 8px;
  }
  .lead-col {
    border-right: 1px solid #C8BFA9;
    padding-right: 14px;
  }
  .right-stack {
    display: flex;
    flex-direction: column;
    gap: 7px;
  }

  .map-box {
    border: 1px solid #8F8774;
    background: #D6E3EB;
    line-height: 0;
    border-radius: 2px;
    overflow: hidden;
  }
  .map-box svg {
    display: block;
    width: 100%;
    height: 162px;
  }

  /* GULF HORIZONTAL CARD */
  .gulf-card {
    display: grid;
    grid-template-columns: 146px 1fr;
    gap: 10px;
    align-items: start;
    padding-top: 2px;
  }
  .gulf-art {
    border: 1px solid #252C38;
    border-radius: 2px;
    overflow: hidden;
    line-height: 0;
  }
  .gulf-art svg { display: block; width: 146px; height: 136px; }
  .gulf-body {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }

  /* MIDDLE TIER: 3 COLUMNS */
  .mid-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 14px;
    padding-bottom: 9px;
    border-bottom: 1.5px solid #2A313E;
    margin-bottom: 8px;
  }

  /* BOTTOM TIER: 3 COLUMNS */
  .bot-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 14px;
    flex: 1;
  }

  .mid-grid .card:not(:last-child),
  .bot-grid .card:not(:last-child) {
    border-right: 1px solid #C8BFA9;
    padding-right: 13px;
  }

  /* SHARED CARD TYPOGRAPHY */
  .card {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
  .meta {
    display: flex;
    align-items: center;
    gap: 5px;
    line-height: 1;
  }
  .pin {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 17px;
    height: 17px;
    border-radius: 50%;
    color: #FAF6ED;
    font-family: "Bahnschrift", Arial, sans-serif;
    font-size: 11px;
    font-weight: 700;
    flex-shrink: 0;
  }
  .region {
    font-family: "Bahnschrift", "Arial Narrow", Arial, sans-serif;
    font-size: 11.5px;
    font-weight: 700;
    letter-spacing: 0.7px;
    text-transform: uppercase;
  }
  .beat {
    font-family: "Bahnschrift", "Arial Narrow", Arial, sans-serif;
    font-size: 10px;
    font-weight: 600;
    color: #5E6570;
    letter-spacing: 0.5px;
    text-transform: uppercase;
    margin-left: auto;
  }

  .art-frame {
    border: 1px solid #252C38;
    border-radius: 2px;
    overflow: hidden;
    line-height: 0;
    background: #1B2432;
  }
  .art-frame svg {
    display: block;
    width: 100%;
    height: auto;
  }

  .lead-card .headline {
    font-family: Georgia, "Bookman Old Style", serif;
    font-size: 23.5px;
    font-weight: 700;
    line-height: 1.14;
    letter-spacing: -0.25px;
    color: #12161E;
    margin-top: 3px;
  }
  .lead-card .deck {
    font-family: "Segoe UI", Arial, sans-serif;
    font-size: 13.6px;
    line-height: 1.3;
    color: #262C36;
  }

  .gulf-body .headline {
    font-family: Georgia, "Bookman Old Style", serif;
    font-size: 16.8px;
    font-weight: 700;
    line-height: 1.13;
    color: #12161E;
  }
  .gulf-body .deck {
    font-family: "Segoe UI", Arial, sans-serif;
    font-size: 12.2px;
    line-height: 1.25;
    color: #262C36;
  }

  .mid-card .headline {
    font-family: Georgia, "Bookman Old Style", serif;
    font-size: 18.8px;
    font-weight: 700;
    line-height: 1.14;
    color: #12161E;
    margin-top: 2px;
  }
  .mid-card .deck {
    font-family: "Segoe UI", Arial, sans-serif;
    font-size: 13px;
    line-height: 1.28;
    color: #262C36;
  }

  .bot-card .headline {
    font-family: Georgia, "Bookman Old Style", serif;
    font-size: 18.2px;
    font-weight: 700;
    line-height: 1.14;
    color: #12161E;
    margin-top: 2px;
  }
  .bot-card .deck {
    font-family: "Segoe UI", Arial, sans-serif;
    font-size: 12.8px;
    line-height: 1.28;
    color: #262C36;
  }

  /* BOTTOM GLOBAL WIRE STRIP */
  .ticker {
    margin-top: 6px;
    background: #151D2A;
    color: #F4EFE3;
    padding: 8px 11px;
    border-radius: 2px;
    display: flex;
    align-items: center;
    gap: 8px;
    font-family: "Segoe UI", Arial, sans-serif;
    font-size: 11.4px;
    line-height: 1.15;
    white-space: nowrap;
    overflow: hidden;
  }
  .ticker-prefix {
    font-family: "Bahnschrift", "Arial Narrow", Arial, sans-serif;
    font-size: 11.5px;
    font-weight: 700;
    letter-spacing: 0.9px;
    background: #C58320;
    color: #131822;
    padding: 2px 6px;
    border-radius: 1.5px;
    flex-shrink: 0;
  }
  .ticker-region {
    color: #F2C96B;
    font-family: "Bahnschrift", "Arial Narrow", Arial, sans-serif;
    letter-spacing: 0.4px;
  }
  .ticker-sep {
    color: #8290A3;
    margin: 0 2px;
  }
</style>
</head>
<body>
  <main class="sheet">
    <div class="grain"></div>

    <header class="masthead">
      <div class="mast-top">
        <span class="mast-kicker">${esc(EDITION.kickerLeft)}</span>
        <h1 class="mast-title">${esc(EDITION.masthead)}</h1>
        <span class="mast-kicker">${esc(EDITION.kickerRight)}</span>
      </div>
      <div class="date-strip">
        <span class="date-text">${esc(EDITION.dateBanner)}</span>
        <span class="date-sub">Geopolitics · Economy · AI · Health · Sport · Earth</span>
      </div>
    </header>

    <section class="upper-grid">
      <div class="lead-col">
        ${storyCard(lead, 'lead-card')}
      </div>
      <div class="right-stack">
        <div class="map-box">${mapSvg}</div>
        <article class="gulf-card">
          <div class="gulf-art">${renderIllustration(gulf.slot)}</div>
          <div class="gulf-body">
            <div class="meta">
              ${pinBadge(gulf)}
              <span class="region" style="color:${gulf.accent}">${esc(gulf.region)}</span>
            </div>
            <h2 class="headline">${esc(gulf.headline)}</h2>
            <p class="deck">${esc(gulf.deck)}</p>
          </div>
        </article>
      </div>
    </section>

    <section class="mid-grid">
      ${mid.map((s) => storyCard(s, 'mid-card')).join('')}
    </section>

    <section class="bot-grid">
      ${bot.map((s) => storyCard(s, 'bot-card')).join('')}
    </section>

    <footer class="ticker">
      <span class="ticker-prefix">${esc(EDITION.tickerPrefix)}</span>
      ${tickerHtml}
    </footer>
  </main>
</body>
</html>`;
}
