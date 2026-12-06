// Eight richly layered editorial printmaking illustrations for Sunday, 6 December 2026.
// Crafted with atmospheric skies, chiaroscuro lighting, water reflections, architectural silhouettes,
// and unmistakable visual storytelling legible at both 1024px and 300px scale.

export function renderIllustration(slot) {
  switch (slot) {
    case 'lead':
      return artGazaIsrael();
    case 'gulf':
      return artHormuzDoha();
    case 'mid1':
      return artRekoDiq();
    case 'mid2':
      return artAiMoratorium();
    case 'mid3':
      return artCongoEbola();
    case 'bot1':
      return artAmericasPolitics();
    case 'bot2':
      return artBondiVigil();
    case 'bot3':
      return artSportFinale();
    default:
      return '';
  }
}

// 1. HERO LEAD (548x188): Gaza City dawn airstrike plume + Knesset illuminated colonnade & 11:55 deadline clock
function artGazaIsrael() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 548 188" width="548" height="188" preserveAspectRatio="xMidYMid slice">
    <defs>
      <linearGradient id="gazaSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#192233"/>
        <stop offset="36%" stop-color="#4E2A31"/>
        <stop offset="72%" stop-color="#B04B34"/>
        <stop offset="100%" stop-color="#EBA35D"/>
      </linearGradient>
      <radialGradient id="blastGlow" cx="50%" cy="80%" r="55%">
        <stop offset="0%" stop-color="#FFE49E" stop-opacity="0.95"/>
        <stop offset="45%" stop-color="#E8622C" stop-opacity="0.72"/>
        <stop offset="100%" stop-color="#E8622C" stop-opacity="0"/>
      </radialGradient>
      <linearGradient id="smokeMain" x1="0" y1="1" x2="0.2" y2="0">
        <stop offset="0%" stop-color="#E04E27"/>
        <stop offset="22%" stop-color="#2C2225"/>
        <stop offset="68%" stop-color="#464147"/>
        <stop offset="100%" stop-color="#878086" stop-opacity="0.7"/>
      </linearGradient>
      <linearGradient id="knessetSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#0A1424"/>
        <stop offset="58%" stop-color="#173052"/>
        <stop offset="100%" stop-color="#2B527A"/>
      </linearGradient>
      <radialGradient id="clockHalo" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#F7D585" stop-opacity="0.58"/>
        <stop offset="55%" stop-color="#E2A445" stop-opacity="0.18"/>
        <stop offset="100%" stop-color="#E2A445" stop-opacity="0"/>
      </radialGradient>
      <clipPath id="leadLeft">
        <polygon points="0,0 356,0 322,188 0,188"/>
      </clipPath>
      <clipPath id="leadRight">
        <polygon points="360,0 548,0 548,188 326,188"/>
      </clipPath>
    </defs>

    <!-- LEFT: GAZA CITY DAWN & AIRSTRIKE PLUME -->
    <g clip-path="url(#leadLeft)">
      <rect width="360" height="188" fill="url(#gazaSky)"/>
      <!-- Atmospheric dawn cloud bands & warm horizon sun -->
      <ellipse cx="80" cy="134" rx="52" ry="38" fill="#F6C87B" opacity="0.48"/>
      <path d="M0,56 Q80,44 166,54 T340,48 L340,66 Q240,58 148,68 T0,66 Z" fill="#6F373B" opacity="0.34"/>
      <path d="M0,92 Q96,82 192,90 T352,86 L352,102 Q230,96 130,104 T0,100 Z" fill="#D57445" opacity="0.22"/>

      <!-- Volumetric blast halo & billowing rim-lit smoke plume -->
      <ellipse cx="204" cy="150" rx="64" ry="36" fill="url(#blastGlow)"/>
      <path d="M186,154 C174,132 164,114 173,94 C156,78 160,52 181,38 C174,20 198,4 222,10 C244,4 268,18 265,38 C282,48 278,74 256,86 C264,102 252,120 232,130 L218,154 Z" fill="url(#smokeMain)"/>
      <!-- Warm orange backlit rim along lower smoke lobes -->
      <path d="M188,148 C180,130 176,112 184,96 C174,84 180,68 194,64 C188,78 192,96 202,110 C216,114 228,104 234,90 C246,98 242,118 224,128 L214,148 Z" fill="#211A1E" opacity="0.72"/>
      <path d="M188,148 Q204,136 220,148" fill="none" stroke="#F8AF5C" stroke-width="2.5" opacity="0.8"/>

      <!-- Distant misty Mediterranean skyline silhouette -->
      <path d="M0,134 L22,134 L22,112 L46,112 L46,124 L68,124 L68,104 L96,104 L96,120 L124,120 L124,94 L150,94 L150,128 L178,128 L178,118 L226,118 L226,106 L256,106 L256,96 L286,96 L286,120 L316,120 L316,104 L350,104 L350,188 L0,188 Z" fill="#47282D"/>
      <!-- Mid-ground ruined & intact terraced blocks + mosque dome & minaret -->
      <path d="M0,148 L30,148 L30,128 L58,128 L58,140 L74,140 C74,126 92,126 92,140 L98,140 L98,104 L102,84 L106,104 L106,140 L118,140 L118,126 L146,126 L146,138 L170,138 L176,149 L190,154 L218,154 L232,142 L240,132 L272,132 L272,120 L300,120 L300,140 L344,140 L344,188 L0,188 Z" fill="#18161E"/>
      <!-- Warm window glints -->
      <g fill="#F0B96B" opacity="0.72">
        <rect x="37" y="135" width="3.5" height="4.5"/><rect x="46" y="135" width="3.5" height="4.5"/>
        <rect x="124" y="132" width="3.5" height="4.5"/><rect x="134" y="132" width="3.5" height="4.5"/>
        <rect x="248" y="138" width="3.5" height="4.5"/><rect x="258" y="138" width="3.5" height="4.5"/>
        <rect x="278" y="128" width="3.5" height="4.5"/><rect x="288" y="128" width="3.5" height="4.5"/>
        <rect x="10" y="154" width="3.5" height="4.5"/><rect x="20" y="154" width="3.5" height="4.5"/>
      </g>
      <!-- Mediterranean coastal water with orange blast reflection -->
      <rect x="0" y="168" width="352" height="20" fill="#173245"/>
      <ellipse cx="204" cy="176" rx="34" ry="5" fill="#E67A3C" opacity="0.45"/>
      <line x1="14" y1="175" x2="112" y2="175" stroke="#85AEC4" stroke-width="1.2" opacity="0.55"/>
      <line x1="176" y1="179" x2="238" y2="179" stroke="#F4B261" stroke-width="1.4" opacity="0.65"/>
      <line x1="264" y1="174" x2="328" y2="174" stroke="#7BA4BA" stroke-width="1" opacity="0.45"/>
    </g>

    <!-- RIGHT: JERUSALEM KNESSET & FIVE-TO-MIDNIGHT CLOCK (11:55) -->
    <g clip-path="url(#leadRight)">
      <rect x="324" y="0" width="224" height="188" fill="url(#knessetSky)"/>
      <!-- Subtle architectural uplight beams behind Knesset -->
      <polygon points="364,142 396,86 414,86 392,142" fill="#4676A6" opacity="0.16"/>
      <polygon points="484,142 468,86 490,86 516,142" fill="#4676A6" opacity="0.16"/>
      <!-- Stars -->
      <g fill="#EFE6CE" opacity="0.78">
        <circle cx="378" cy="22" r="1.4"/><circle cx="524" cy="24" r="1.6"/><circle cx="504" cy="52" r="1.1"/>
        <circle cx="364" cy="60" r="1.2"/><circle cx="532" cy="76" r="1.3"/><circle cx="394" cy="40" r="1"/>
      </g>
      <!-- Monumental Midnight Clock striking 11:55 -->
      <circle cx="448" cy="70" r="68" fill="url(#clockHalo)"/>
      <circle cx="448" cy="70" r="44" fill="#0D1829" stroke="#ECC66E" stroke-width="3.2"/>
      <circle cx="448" cy="70" r="37.5" fill="none" stroke="#ECC66E" stroke-width="0.9" stroke-dasharray="2 5.4"/>
      <!-- 12, 3, 6, 9 bold Roman ticks -->
      <g stroke="#FAF4E4" stroke-width="2.6" stroke-linecap="round">
        <line x1="448" y1="30" x2="448" y2="39"/><line x1="488" y1="70" x2="479" y2="70"/>
        <line x1="448" y1="110" x2="448" y2="101"/><line x1="408" y1="70" x2="417" y2="70"/>
      </g>
      <!-- Red 5-minute countdown wedge 11:55 -> 12:00 -->
      <path d="M448,70 L430,39 A36,36 0 0,1 448,34 Z" fill="#DC4436" opacity="0.52"/>
      <line x1="448" y1="70" x2="448" y2="44" stroke="#FAF4E4" stroke-width="3.5" stroke-linecap="round"/>
      <line x1="448" y1="70" x2="431" y2="41" stroke="#E84B3C" stroke-width="2.8" stroke-linecap="round"/>
      <circle cx="448" cy="70" r="4.2" fill="#ECC66E"/>

      <!-- Knesset modernist colonnade with warm golden inner chamber light -->
      <polygon points="344,132 540,132 548,143 336,143" fill="#E0D5BD"/>
      <rect x="348" y="143" width="188" height="45" fill="#132136"/>
      <rect x="360" y="148" width="164" height="28" fill="#F0C66B" opacity="0.32"/>
      <g fill="#DDD1B8">
        <rect x="356" y="143" width="7.5" height="45"/><rect x="374" y="143" width="7.5" height="45"/>
        <rect x="392" y="143" width="7.5" height="45"/><rect x="410" y="143" width="7.5" height="45"/>
        <rect x="428" y="143" width="7.5" height="45"/><rect x="446" y="143" width="7.5" height="45"/>
        <rect x="464" y="143" width="7.5" height="45"/><rect x="482" y="143" width="7.5" height="45"/>
        <rect x="500" y="143" width="7.5" height="45"/><rect x="518" y="143" width="7.5" height="45"/>
      </g>
      <!-- Stone plaza foreground -->
      <rect x="330" y="178" width="218" height="10" fill="#2A3A4F"/>
    </g>

    <!-- Crisp diagonal ivory editorial rule -->
    <line x1="358" y1="-2" x2="324" y2="190" stroke="#F6F1E6" stroke-width="4.5"/>
    <line x1="358" y1="-2" x2="324" y2="190" stroke="#151921" stroke-width="1"/>
  </svg>`;
}

// 2. PERSIAN GULF (146x136): Burning VLCC oil tanker in Strait of Hormuz dusk + flame reflections + sea mine
function artHormuzDoha() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 146 136" width="146" height="136">
    <defs>
      <linearGradient id="hormuzSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#183542"/>
        <stop offset="56%" stop-color="#B0623B"/>
        <stop offset="100%" stop-color="#ECC07C"/>
      </linearGradient>
      <linearGradient id="hormuzSea" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#195261"/>
        <stop offset="52%" stop-color="#0E3240"/>
        <stop offset="100%" stop-color="#071B24"/>
      </linearGradient>
    </defs>
    <rect width="146" height="76" fill="url(#hormuzSky)"/>
    <!-- Rugged Musandam & Iranian Strait cliffs -->
    <path d="M0,76 L0,56 L22,47 L46,58 L64,54 L80,76 Z" fill="#46353A" opacity="0.72"/>
    <path d="M96,76 L116,58 L146,48 L146,76 Z" fill="#352B32" opacity="0.7"/>

    <!-- Billowing oil smoke & radiant flame -->
    <path d="M62,57 C54,44 52,26 67,16 C76,6 98,3 118,9 C132,12 142,20 146,28 L146,44 C128,38 112,38 96,44 C86,48 78,55 74,59 Z" fill="#1E1B20" opacity="0.92"/>
    <ellipse cx="69" cy="54" rx="18" ry="12" fill="#E8652B" opacity="0.45"/>
    <path d="M59,60 C56,47 64,37 70,31 C73,41 80,43 77,54 C75,58 68,61 59,60 Z" fill="#DE4524"/>
    <path d="M64,60 C63,52 67,46 70,42 C72,48 75,52 71,60 Z" fill="#F9CC5E"/>

    <!-- Detailed VLCC tanker hull -->
    <path d="M16,60 L114,60 L126,67 L116,76 L22,76 L14,67 Z" fill="#10161F"/>
    <rect x="22" y="48" width="20" height="12" fill="#1D2836"/>
    <rect x="26" y="42" width="10" height="6" fill="#C93D26"/>
    <rect x="27" y="51" width="10" height="3" fill="#F5DC9C"/>
    <line x1="42" y1="57" x2="110" y2="57" stroke="#6E8294" stroke-width="1.8"/>

    <!-- Deep sea cross-section with warm flame reflections -->
    <rect x="0" y="76" width="146" height="60" fill="url(#hormuzSea)"/>
    <line x1="0" y1="76" x2="146" y2="76" stroke="#A6D0DA" stroke-width="1.4"/>
    <ellipse cx="70" cy="81" rx="22" ry="3.5" fill="#EA7B34" opacity="0.52"/>
    <ellipse cx="70" cy="87" rx="13" ry="2.2" fill="#F4B254" opacity="0.38"/>
    <path d="M8,85 Q32,82 54,85 M94,85 Q116,82 140,85" fill="none" stroke="#5396A8" stroke-width="1" opacity="0.5"/>

    <!-- Tethered naval mine + sonar warning ripples -->
    <g transform="translate(92, 108)">
      <circle r="22" fill="none" stroke="#E5623C" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.78"/>
      <circle r="14.5" fill="none" stroke="#F4A84E" stroke-width="1.1" opacity="0.62"/>
      <line x1="0" y1="10" x2="0" y2="30" stroke="#061217" stroke-width="2.2" stroke-dasharray="3 2"/>
      <g stroke="#0B141C" stroke-width="2.3" stroke-linecap="round">
        <line x1="0" y1="-13.5" x2="0" y2="13.5"/><line x1="-13.5" y1="0" x2="13.5" y2="0"/>
        <line x1="-9.5" y1="-9.5" x2="9.5" y2="9.5"/><line x1="-9.5" y1="9.5" x2="9.5" y2="-9.5"/>
      </g>
      <circle r="8.8" fill="#17232E" stroke="#7BA1AD" stroke-width="1"/>
      <circle cx="-2.5" cy="-2.5" r="2.2" fill="#9AC2CE" opacity="0.6"/>
    </g>
  </svg>`;
}

// 3. PAKISTAN REKO DIQ (304x132): Painterly Balochistan copper-gold terraced canyon + halted haul truck + checkpoint gate
function artRekoDiq() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 304 132" width="304" height="132">
    <defs>
      <linearGradient id="balochSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#1E3C54"/>
        <stop offset="52%" stop-color="#B8723E"/>
        <stop offset="100%" stop-color="#EECA8E"/>
      </linearGradient>
    </defs>
    <rect width="304" height="132" fill="url(#balochSky)"/>
    <!-- Harsh arid desert sun & dusty light haze -->
    <circle cx="246" cy="30" r="18" fill="#FBE1A8" opacity="0.68"/>
    <path d="M0,58 L36,34 L76,49 L126,24 L174,47 L222,28 L272,46 L304,34 L304,80 L0,80 Z" fill="#824E32"/>
    <path d="M0,70 L54,50 L114,65 L168,46 L236,62 L304,48 L304,92 L0,92 Z" fill="#5D3724"/>

    <!-- Layered open-pit copper-gold terraces with shadow & sunlit ochre rims -->
    <path d="M0,76 Q152,100 304,76 L304,132 L0,132 Z" fill="#CC8B3E"/>
    <path d="M0,76 Q152,100 304,76" fill="none" stroke="#F0C77A" stroke-width="1.2" opacity="0.65"/>
    <path d="M18,90 Q152,112 286,90 L286,132 L18,132 Z" fill="#A26429"/>
    <path d="M46,104 Q152,122 258,104 L258,132 L46,132 Z" fill="#77451B"/>
    <path d="M84,116 Q152,130 220,116 L220,132 L84,132 Z" fill="#462812"/>
    <!-- Malachite copper ore vein shimmering at pit floor -->
    <path d="M96,119 Q152,128 208,119" fill="none" stroke="#39A895" stroke-width="3" opacity="0.88"/>

    <!-- Detailed heavy mining haul truck halted on upper bench -->
    <g transform="translate(36, 60)">
      <ellipse cx="36" cy="36" rx="34" ry="4" fill="#2A190C" opacity="0.45"/>
      <polygon points="4,10 48,2 58,22 7,22" fill="#1B222C"/>
      <line x1="12" y1="11" x2="46" y2="6" stroke="#4D5B6E" stroke-width="1.4"/>
      <rect x="52" y="12" width="17" height="14" fill="#2B3544"/>
      <rect x="57" y="14" width="8" height="6" fill="#F2D49B"/>
      <rect x="2" y="22" width="67" height="7" fill="#13171F"/>
      <circle cx="17" cy="30" r="7.5" fill="#0D1117" stroke="#D4B37E" stroke-width="2"/>
      <circle cx="54" cy="30" r="7.5" fill="#0D1117" stroke="#D4B37E" stroke-width="2"/>
      <circle cx="17" cy="30" r="2.6" fill="#7D6B52"/><circle cx="54" cy="30" r="2.6" fill="#7D6B52"/>
    </g>

    <!-- Concrete security blocks + crimson/ivory striped barrier gate (realistic editorial scene) -->
    <polygon points="130,116 144,100 156,100 162,116" fill="#7A766D" stroke="#23221F" stroke-width="1"/>
    <polygon points="274,118 284,102 296,102 302,118" fill="#7A766D" stroke="#23221F" stroke-width="1"/>
    <rect x="143" y="68" width="7.5" height="64" fill="#161B24"/>
    <rect x="284" y="76" width="6.5" height="56" fill="#161B24"/>
    <g transform="translate(146, 82)" filter="drop-shadow(0px 3px 4px rgba(0,0,0,0.35))">
      <rect x="0" y="0" width="142" height="14" fill="#FAF5E8" stroke="#161B24" stroke-width="1.4"/>
      <polygon points="10,0 26,0 16,14 0,14" fill="#B82E25"/>
      <polygon points="40,0 56,0 46,14 30,14" fill="#B82E25"/>
      <polygon points="70,0 86,0 76,14 60,14" fill="#B82E25"/>
      <polygon points="100,0 116,0 106,14 90,14" fill="#B82E25"/>
      <polygon points="130,0 142,0 136,14 120,14" fill="#B82E25"/>
    </g>
    <!-- Red warning beacon atop gatepost -->
    <circle cx="147" cy="65" r="9" fill="#E34B3B" opacity="0.35"/>
    <circle cx="147" cy="65" r="4.2" fill="#E34B3B" stroke="#FAF6ED" stroke-width="1.2"/>
  </svg>`;
}

// 4. EUROPE AI & TECH (304x132): Iconic Economist-style architectural PAUSE monument interrupting glowing neural web
function artAiMoratorium() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 304 132" width="304" height="132">
    <defs>
      <linearGradient id="aiSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#0B1628"/>
        <stop offset="68%" stop-color="#193458"/>
        <stop offset="100%" stop-color="#22456E"/>
      </linearGradient>
      <radialGradient id="aiAura" cx="50%" cy="46%" r="54%">
        <stop offset="0%" stop-color="#76E2EE" stop-opacity="0.48"/>
        <stop offset="55%" stop-color="#2E8FA8" stop-opacity="0.14"/>
        <stop offset="100%" stop-color="#2E8FA8" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="304" height="132" fill="url(#aiSky)"/>
    <!-- Perspective grid floor (editorial print depth) -->
    <polygon points="0,104 304,104 304,132 0,132" fill="#0D192B"/>
    <g stroke="#2F547C" stroke-width="0.9" opacity="0.55">
      <line x1="0" y1="112" x2="304" y2="112"/><line x1="0" y1="122" x2="304" y2="122"/>
      <line x1="152" y1="104" x2="152" y2="132"/><line x1="110" y1="104" x2="72" y2="132"/>
      <line x1="194" y1="104" x2="232" y2="132"/><line x1="68" y1="104" x2="0" y2="126"/>
      <line x1="236" y1="104" x2="304" y2="126"/>
    </g>
    <circle cx="152" cy="58" r="96" fill="url(#aiAura)"/>

    <!-- Recursive luminous neural constellation -->
    <g stroke="#64C8D9" stroke-width="1.25" opacity="0.62">
      <line x1="24" y1="24" x2="82" y2="48"/><line x1="24" y1="24" x2="68" y2="88"/>
      <line x1="18" y1="74" x2="82" y2="48"/><line x1="18" y1="74" x2="68" y2="88"/>
      <line x1="82" y1="48" x2="152" y2="20"/><line x1="82" y1="48" x2="152" y2="96"/>
      <line x1="68" y1="88" x2="152" y2="96"/><line x1="68" y1="88" x2="152" y2="20"/>
      <line x1="152" y1="20" x2="222" y2="48"/><line x1="152" y1="96" x2="222" y2="48"/>
      <line x1="152" y1="20" x2="236" y2="88"/><line x1="152" y1="96" x2="236" y2="88"/>
      <line x1="222" y1="48" x2="280" y2="24"/><line x1="222" y1="48" x2="284" y2="76"/>
      <line x1="236" y1="88" x2="284" y2="76"/><line x1="236" y1="88" x2="280" y2="24"/>
    </g>
    <g fill="#B6F4F9">
      <circle cx="24" cy="24" r="3.8"/><circle cx="18" cy="74" r="3.2"/>
      <circle cx="82" cy="48" r="4.8"/><circle cx="68" cy="88" r="4.2"/>
      <circle cx="152" cy="20" r="4.2"/><circle cx="152" cy="96" r="4.2"/>
      <circle cx="222" cy="48" r="4.8"/><circle cx="236" cy="88" r="4.2"/>
      <circle cx="280" cy="24" r="3.8"/><circle cx="284" cy="76" r="3.2"/>
    </g>
    <!-- Concentric golden governance ring -->
    <circle cx="152" cy="60" r="48" fill="none" stroke="#ECC66E" stroke-width="1.3" stroke-dasharray="4 4" opacity="0.82"/>

    <!-- Cast shadow on floor + Monolithic Architectural Vermilion PAUSE -->
    <ellipse cx="152" cy="112" rx="42" ry="6" fill="#050B14" opacity="0.72"/>
    <g filter="drop-shadow(0px 5px 10px rgba(0,0,0,0.48))">
      <circle cx="152" cy="60" r="36" fill="#B82E25" stroke="#FAF6ED" stroke-width="2.8"/>
      <rect x="137.5" y="42" width="10.5" height="36" rx="1.5" fill="#FAF6ED"/>
      <rect x="156" y="42" width="10.5" height="36" rx="1.5" fill="#FAF6ED"/>
    </g>
  </svg>`;
}

// 5. EASTERN DR CONGO (304x132): Misty Virunga volcanic ridges + illuminated WHO clinic shield + halted aid convoy
function artCongoEbola() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 304 132" width="304" height="132">
    <defs>
      <linearGradient id="congoSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#173E35"/>
        <stop offset="56%" stop-color="#37735B"/>
        <stop offset="100%" stop-color="#92BDA3"/>
      </linearGradient>
    </defs>
    <rect width="304" height="132" fill="url(#congoSky)"/>
    <!-- Atmospheric mist band over Virunga mountains -->
    <path d="M0,78 L42,42 L94,64 L152,28 L210,60 L262,38 L304,64 L304,132 L0,132 Z" fill="#1B523E"/>
    <ellipse cx="152" cy="76" rx="165" ry="14" fill="#CBE3D3" opacity="0.2"/>
    <path d="M0,96 L64,70 L132,88 L196,68 L266,86 L304,76 L304,132 L0,132 Z" fill="#11382A"/>
    <!-- Red-clay humanitarian supply road -->
    <path d="M0,122 Q74,102 152,114 T304,108 L304,132 L0,132 Z" fill="#73452E"/>

    <!-- Crimson conflict fracture arcs -->
    <g fill="none" stroke="#E24034" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
      <polyline points="18,24 48,45 36,62 72,80"/>
      <polyline points="286,22 256,44 268,62 232,80"/>
    </g>

    <!-- Glowing white humanitarian containment shield -->
    <g transform="translate(152, 57)" filter="drop-shadow(0px 4px 8px rgba(0,0,0,0.38))">
      <path d="M0,-37 L30,-24 L30,4 C30,24 15,36 0,42 C-15,36 -30,24 -30,4 L-30,-24 Z" fill="#FAF6ED" stroke="#113325" stroke-width="2.6"/>
      <rect x="-6" y="-18" width="12" height="35" rx="1.5" fill="#B82E25"/>
      <rect x="-17.5" y="-6.5" width="35" height="12" rx="1.5" fill="#B82E25"/>
    </g>

    <!-- Aid supply truck with headlight beam halted before red roadblock -->
    <polygon points="82,110 112,100 112,120" fill="#FBE59B" opacity="0.32"/>
    <g transform="translate(22, 92)">
      <rect x="0" y="2" width="42" height="22" rx="1.5" fill="#FAF6ED" stroke="#161E24" stroke-width="1.3"/>
      <path d="M42,8 L56,8 L61,16 L61,24 L42,24 Z" fill="#E6DFCE" stroke="#161E24" stroke-width="1.3"/>
      <rect x="45" y="11" width="9" height="6" fill="#2A4E60"/>
      <rect x="18" y="6.5" width="4.5" height="12" fill="#B82E25"/>
      <rect x="14.2" y="10.2" width="12" height="4.5" fill="#B82E25"/>
      <circle cx="12" cy="25" r="5" fill="#161E24"/><circle cx="49" cy="25" r="5" fill="#161E24"/>
    </g>
    <polygon points="99,117 107,99 115,117" fill="#E24034"/>
    <rect x="102.5" y="108" width="9" height="3" fill="#FAF6ED"/>
  </svg>`;
}

// 6. AMERICAS (304x124): U.S. Capitol dome bathed in twilight amber + São Paulo horizon & Brazilian emblem
function artAmericasPolitics() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 304 124" width="304" height="124">
    <defs>
      <linearGradient id="usDusk" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#102038"/>
        <stop offset="68%" stop-color="#2D5280"/>
        <stop offset="100%" stop-color="#C88753"/>
      </linearGradient>
      <linearGradient id="brDusk" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#0E4A31"/>
        <stop offset="65%" stop-color="#21724D"/>
        <stop offset="100%" stop-color="#369265"/>
      </linearGradient>
    </defs>

    <!-- LEFT: WASHINGTON CAPITOL DOME AT TWILIGHT -->
    <rect x="0" y="0" width="168" height="124" fill="url(#usDusk)"/>
    <circle cx="84" cy="64" r="46" fill="#F4CE78" opacity="0.28"/>
    <g fill="#F6EFE2">
      <rect x="82" y="16" width="4" height="10"/>
      <ellipse cx="84" cy="29" rx="8" ry="4.5"/>
      <!-- Dome ribs -->
      <path d="M54,66 C54,41 67,29 84,29 C101,29 114,41 114,66 Z"/>
      <path d="M68,66 C68,44 75,32 84,30 M100,66 C100,44 93,32 84,30" fill="none" stroke="#C7BEAA" stroke-width="1"/>
      <rect x="45" y="66" width="78" height="11"/>
      <rect x="12" y="77" width="144" height="47" fill="#15253D"/>
      <rect x="24" y="82" width="6" height="42" fill="#E0D8C4"/><rect x="40" y="82" width="6" height="42" fill="#E0D8C4"/>
      <rect x="56" y="82" width="6" height="42" fill="#E0D8C4"/><rect x="72" y="82" width="6" height="42" fill="#E0D8C4"/>
      <rect x="90" y="82" width="6" height="42" fill="#E0D8C4"/><rect x="106" y="82" width="6" height="42" fill="#E0D8C4"/>
      <rect x="122" y="82" width="6" height="42" fill="#E0D8C4"/><rect x="138" y="82" width="6" height="42" fill="#E0D8C4"/>
    </g>
    <rect x="10" y="9" width="48" height="20" rx="2" fill="#B82E25"/>
    <text x="34" y="23" text-anchor="middle" fill="#FAF6ED" font-family="Bahnschrift, Arial Narrow, Arial, sans-serif" font-size="12.5" font-weight="700" letter-spacing="0.6">2028</text>

    <!-- RIGHT: BRAZIL / SÃO PAULO SKYLINE & MEDICAL EMBLEM -->
    <rect x="170" y="0" width="134" height="124" fill="url(#brDusk)"/>
    <!-- Subtle São Paulo high-rise silhouette along base -->
    <path d="M170,104 L182,104 L182,88 L194,88 L194,98 L208,98 L208,92 L222,92 L222,102 L254,102 L254,90 L268,90 L268,80 L282,80 L282,96 L296,96 L296,104 L304,104 L304,124 L170,124 Z" fill="#0B3322" opacity="0.72"/>
    <polygon points="237,14 292,56 237,98 182,56" fill="#ECC349" opacity="0.95"/>
    <circle cx="237" cy="56" r="24" fill="#143761"/>
    <rect x="232" y="42.5" width="10" height="27" rx="1.4" fill="#FAF6ED"/>
    <rect x="223.5" y="51" width="27" height="10" rx="1.4" fill="#FAF6ED"/>

    <line x1="169" y1="0" x2="169" y2="124" stroke="#F6F1E6" stroke-width="3.5"/>
  </svg>`;
}

// 7. SYDNEY BONDI BEACH VIGIL (304x124): Twilight crescent cove + Pavilion arches + silhouetted mourners + glowing candles
function artBondiVigil() {
  const candles = [
    [20, 104], [36, 98], [52, 105], [68, 96], [84, 102], [102, 94], [118, 103],
    [134, 95], [152, 101], [168, 94], [186, 103], [202, 96], [218, 102], [234, 97],
    [250, 104], [266, 98], [282, 105], [44, 113], [76, 112], [110, 113], [146, 111],
    [178, 114], [212, 112], [244, 114], [272, 113],
  ];
  const candleSvg = candles
    .map(
      ([cx, cy], i) => `
      <circle cx="${cx}" cy="${cy - 6}" r="${i % 3 === 0 ? 9.5 : 6.8}" fill="#F6C453" opacity="0.34"/>
      <ellipse cx="${cx}" cy="${cy - 6}" rx="2.1" ry="3.8" fill="#FFED9E"/>
      <rect x="${cx - 1.5}" y="${cy - 2}" width="3" height="7" fill="#F4EAD5" opacity="0.88"/>`
    )
    .join('');

  const crowdXs = [16, 28, 40, 54, 66, 80, 94, 108, 122, 136, 150, 164, 178, 192, 206, 220, 234, 248, 262, 276, 288];
  const crowdSvg = crowdXs
    .map((x, idx) => {
      const baseY = 86 - Math.sin((x / 304) * Math.PI) * 9;
      const h = 11 + (idx % 3) * 1.6;
      return `<circle cx="${x}" cy="${(baseY - h).toFixed(1)}" r="2.6" fill="#121520"/><path d="M${x - 4},${baseY.toFixed(1)} Q${x},${(baseY - h + 2).toFixed(1)} ${x + 4},${baseY.toFixed(1)} Z" fill="#121520"/>`;
    })
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 304 124" width="304" height="124">
    <defs>
      <linearGradient id="bondiSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#0B162C"/>
        <stop offset="56%" stop-color="#1E3D62"/>
        <stop offset="100%" stop-color="#4D708E"/>
      </linearGradient>
      <linearGradient id="bondiSea" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#195670"/>
        <stop offset="100%" stop-color="#103A4F"/>
      </linearGradient>
    </defs>
    <rect width="304" height="66" fill="url(#bondiSky)"/>
    <!-- Southern Cross stars -->
    <g fill="#FAF0D2">
      <circle cx="248" cy="15" r="2"/><circle cx="248" cy="39" r="2.4"/>
      <circle cx="234" cy="26" r="1.8"/><circle cx="261" cy="24" r="1.7"/>
      <circle cx="255" cy="32" r="1.2"/>
      <circle cx="44" cy="18" r="1.4"/><circle cx="108" cy="13" r="1.2"/><circle cx="176" cy="21" r="1.5"/>
    </g>
    <!-- North & South Bondi headlands + subtle Pavilion roofline -->
    <path d="M0,62 L0,36 L44,46 L82,62 Z" fill="#101B2C"/>
    <path d="M210,62 L250,42 L304,34 L304,62 Z" fill="#101B2C"/>
    <rect x="8" y="47" width="34" height="11" fill="#1A273B"/>
    <g fill="#F0C878" opacity="0.45">
      <path d="M12,58 A4,4 0 0,1 20,58 Z"/><path d="M22,58 A4,4 0 0,1 30,58 Z"/><path d="M32,58 A4,4 0 0,1 40,58 Z"/>
    </g>
    <!-- Pacific water & luminous white surf arc -->
    <rect x="0" y="58" width="304" height="28" fill="url(#bondiSea)"/>
    <path d="M0,77 Q152,60 304,77" fill="none" stroke="#ECE8DC" stroke-width="2.6" opacity="0.82"/>
    <path d="M18,70 Q152,57 286,70" fill="none" stroke="#A0CCD9" stroke-width="1.1" opacity="0.52"/>

    <!-- Curved Bondi Beach dark twilight sand + golden candle reflections -->
    <path d="M0,81 Q152,65 304,81 L304,124 L0,124 Z" fill="#201F27"/>
    <ellipse cx="152" cy="103" rx="140" ry="22" fill="#F4B642" opacity="0.32"/>
    ${crowdSvg}
    ${candleSvg}
  </svg>`;
}

// 8. GLOBAL SPORT (304x124): Yas Marina night-race F1 finale (left) + Beijing Water Cube 25m WRs (right)
function artSportFinale() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 304 124" width="304" height="124">
    <!-- LEFT (151px): Yas Marina Floodlit Night Finale — Piastri McLaren P1 -->
    <defs>
      <linearGradient id="yasSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#101528"/>
        <stop offset="62%" stop-color="#222346"/>
        <stop offset="100%" stop-color="#141C2B"/>
      </linearGradient>
    </defs>
    <rect x="0" y="0" width="151" height="124" fill="url(#yasSky)"/>
    <!-- Iconic Yas Marina glowing purple-blue illuminated canopy curve -->
    <path d="M12,56 Q75,26 140,56" fill="none" stroke="#6E7CE0" stroke-width="2.5" opacity="0.5"/>
    <path d="M22,56 Q75,34 128,56" fill="none" stroke="#4DB8D9" stroke-width="1.4" opacity="0.4"/>
    <!-- Checkered finish flag -->
    <g fill="#FAF5E8" opacity="0.92">
      <rect x="9" y="9" width="10" height="10"/><rect x="29" y="9" width="10" height="10"/><rect x="49" y="9" width="10" height="10"/>
      <rect x="19" y="19" width="10" height="10"/><rect x="39" y="19" width="10" height="10"/>
    </g>
    <rect x="108" y="9" width="33" height="21" rx="2" fill="#F27E22"/>
    <text x="124.5" y="24.5" text-anchor="middle" fill="#121826" font-family="Bahnschrift, Arial Narrow, Arial, sans-serif" font-size="14.5" font-weight="700">P1</text>

    <!-- Motion blur streaks + Papaya-Orange McLaren F1 car -->
    <line x1="6" y1="68" x2="130" y2="68" stroke="#F27E22" stroke-width="2.2" opacity="0.48"/>
    <line x1="18" y1="77" x2="142" y2="77" stroke="#F8B962" stroke-width="1.3" opacity="0.38"/>
    <g transform="translate(14, 58)">
      <path d="M6,29 L28,19 L58,15 L76,20 L114,26 L122,32 L6,32 Z" fill="#F27E22"/>
      <rect x="6" y="16" width="11" height="13" fill="#F27E22"/>
      <polygon points="44,16 62,9 70,18" fill="#1E293B"/>
      <circle cx="28" cy="32" r="9" fill="#0B0E14" stroke="#E2E6EC" stroke-width="2"/>
      <circle cx="96" cy="32" r="9" fill="#0B0E14" stroke="#E2E6EC" stroke-width="2"/>
    </g>
    <rect x="0" y="99" width="151" height="25" fill="#0C121D"/>
    <text x="75" y="116" text-anchor="middle" fill="#F6B25E" font-family="Bahnschrift, Arial Narrow, Arial, sans-serif" font-size="11.5" font-weight="700" letter-spacing="0.9">ABU DHABI F1</text>

    <!-- RIGHT (151px): Beijing Water Cube 25m Swimming World Records -->
    <rect x="153" y="0" width="151" height="124" fill="#0F5C75"/>
    <g fill="none" stroke="#80E4F5" stroke-width="1.15" opacity="0.44">
      <polygon points="158,8 194,4 206,29 172,38"/>
      <polygon points="206,29 246,10 294,24 272,49"/>
      <polygon points="172,38 206,29 272,49 224,58"/>
    </g>
    <circle cx="228" cy="36" r="21" fill="#FAF6ED" stroke="#0C3F50" stroke-width="2"/>
    <text x="228" y="42.5" text-anchor="middle" fill="#0F5C75" font-family="Bahnschrift, Arial Narrow, Arial, sans-serif" font-size="18" font-weight="700">WR</text>
    <!-- Pool lanes + illuminated wake -->
    <line x1="153" y1="68" x2="304" y2="68" stroke="#F4D36A" stroke-width="2.4" stroke-dasharray="7 4"/>
    <line x1="153" y1="88" x2="304" y2="88" stroke="#E25447" stroke-width="2.4" stroke-dasharray="7 4"/>
    <path d="M160,78 Q182,71 204,78 T248,78 T292,78" fill="none" stroke="#FAF6ED" stroke-width="3.2" stroke-linecap="round"/>

    <rect x="153" y="99" width="151" height="25" fill="#0A3A4B"/>
    <text x="228" y="116" text-anchor="middle" fill="#B6F2FC" font-family="Bahnschrift, Arial Narrow, Arial, sans-serif" font-size="11.5" font-weight="700" letter-spacing="0.9">BEIJING 25M</text>

    <line x1="152" y1="0" x2="152" y2="124" stroke="#F6F1E6" stroke-width="3.5"/>
  </svg>`;
}
