// Eight bespoke editorial printmaking SVG illustrations for Sunday, 6 December 2026.
// Unified archival screenprint palette, bold focal silhouettes, zero micro-clutter,
// engineered to read unmistakably at both 1024px full resolution and 300px thumbnail scale.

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
      return artSportAndEarth();
    default:
      return '';
  }
}

// 1. HERO LEAD (548x178): Gaza City dawn airstrike plume + Knesset midnight coalition clock (11:55)
function artGazaIsrael() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 548 178" width="548" height="178" preserveAspectRatio="xMidYMid slice">
    <defs>
      <linearGradient id="gazaSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#1E2838"/>
        <stop offset="50%" stop-color="#7D342A"/>
        <stop offset="100%" stop-color="#E39252"/>
      </linearGradient>
      <linearGradient id="smokeCol" x1="0" y1="1" x2="0" y2="0">
        <stop offset="0%" stop-color="#E24E2A"/>
        <stop offset="26%" stop-color="#2D2427"/>
        <stop offset="72%" stop-color="#4A4549"/>
        <stop offset="100%" stop-color="#7F7A7F" stop-opacity="0.72"/>
      </linearGradient>
      <linearGradient id="knessetSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#0C182A"/>
        <stop offset="65%" stop-color="#1A3354"/>
        <stop offset="100%" stop-color="#2D547C"/>
      </linearGradient>
      <radialGradient id="clockGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#F6D07C" stop-opacity="0.5"/>
        <stop offset="100%" stop-color="#F6D07C" stop-opacity="0"/>
      </radialGradient>
      <clipPath id="leftClip">
        <polygon points="0,0 358,0 326,178 0,178"/>
      </clipPath>
      <clipPath id="rightClip">
        <polygon points="362,0 548,0 548,178 330,178"/>
      </clipPath>
    </defs>

    <!-- LEFT: GAZA CITY DAWN & AIRSTRIKE SMOKE PLUME -->
    <g clip-path="url(#leftClip)">
      <rect width="362" height="178" fill="url(#gazaSky)"/>
      <!-- Low dawn sun disc & subtle atmospheric haze band -->
      <circle cx="86" cy="128" r="40" fill="#F5BF72" opacity="0.58"/>
      <rect x="0" y="96" width="360" height="32" fill="#E89D5A" opacity="0.14"/>

      <!-- Dramatic rising smoke plume -->
      <path d="M188,148 C178,128 168,112 175,94 C160,80 162,56 182,42 C176,24 198,8 220,12 C240,6 262,20 260,38 C276,48 274,72 254,84 C260,98 250,116 232,124 L220,148 Z" fill="url(#smokeCol)"/>
      <path d="M196,148 C190,128 188,104 202,88 C196,72 206,54 224,50 C238,54 244,72 236,88 C242,104 228,128 214,148 Z" fill="#1D191C" opacity="0.58"/>
      <!-- Blast glow at base -->
      <ellipse cx="204" cy="146" rx="30" ry="12" fill="#F48A3B" opacity="0.86"/>
      <ellipse cx="204" cy="148" rx="15" ry="6.5" fill="#FFE6A8" opacity="0.94"/>

      <!-- Midground Gaza skyline -->
      <path d="M0,134 L26,134 L26,112 L52,112 L52,126 L74,126 L74,104 L108,104 L108,124 L128,124 L128,94 L152,94 L152,130 L176,130 L176,120 L192,120 L192,144 L222,144 L222,116 L254,116 L254,104 L284,104 L284,126 L314,126 L314,108 L352,108 L352,178 L0,178 Z" fill="#3C2327"/>
      <!-- Foreground darker silhouette + minaret + damaged roof edges -->
      <path d="M0,148 L34,148 L34,128 L66,128 L66,140 L92,140 L92,120 L100,120 L100,96 L104,80 L108,96 L108,120 L116,120 L116,142 L144,142 L144,126 L172,126 L172,138 L184,150 L224,150 L234,134 L268,134 L268,124 L298,124 L298,144 L346,144 L346,178 L0,178 Z" fill="#16151C"/>
      <!-- Subtle lit windows -->
      <g fill="#E9AE66" opacity="0.7">
        <rect x="42" y="135" width="4" height="5"/><rect x="52" y="135" width="4" height="5"/>
        <rect x="149" y="133" width="4" height="5"/><rect x="159" y="133" width="4" height="5"/>
        <rect x="274" y="131" width="4" height="5"/><rect x="284" y="131" width="4" height="5"/>
        <rect x="12" y="154" width="4" height="5"/><rect x="22" y="154" width="4" height="5"/>
      </g>
      <!-- Mediterranean coastal water strip -->
      <rect x="0" y="164" width="352" height="14" fill="#1B394D"/>
      <line x1="12" y1="170" x2="112" y2="170" stroke="#78A2BA" stroke-width="1.4" opacity="0.6"/>
      <line x1="156" y1="168" x2="262" y2="168" stroke="#EBA861" stroke-width="1.4" opacity="0.55"/>
    </g>

    <!-- RIGHT: KNESSET & FIVE-TO-MIDNIGHT COALITION CLOCK (11:55) -->
    <g clip-path="url(#rightClip)">
      <rect x="328" y="0" width="220" height="178" fill="url(#knessetSky)"/>
      <!-- Stars -->
      <g fill="#E8DFC8" opacity="0.72">
        <circle cx="380" cy="24" r="1.4"/><circle cx="520" cy="22" r="1.5"/><circle cx="502" cy="48" r="1.1"/>
        <circle cx="366" cy="58" r="1.1"/><circle cx="530" cy="70" r="1.3"/>
      </g>
      <!-- Midnight clock halo & bold readable dial at 11:55 -->
      <circle cx="448" cy="68" r="64" fill="url(#clockGlow)"/>
      <circle cx="448" cy="68" r="42" fill="#0F1B2D" stroke="#E8C168" stroke-width="3"/>
      <circle cx="448" cy="68" r="35.5" fill="none" stroke="#E8C168" stroke-width="0.9" stroke-dasharray="2 5.2"/>
      <!-- 12, 3, 6, 9 bold ticks -->
      <g stroke="#FAF4E4" stroke-width="2.4" stroke-linecap="round">
        <line x1="448" y1="30" x2="448" y2="39"/>
        <line x1="486" y1="68" x2="477" y2="68"/>
        <line x1="448" y1="106" x2="448" y2="97"/>
        <line x1="410" y1="68" x2="419" y2="68"/>
      </g>
      <!-- Red danger wedge 11:55 -> 12:00 -->
      <path d="M448,68 L431,38 A35,35 0 0,1 448,33 Z" fill="#D94537" opacity="0.45"/>
      <!-- Hour hand near 12, crimson minute hand at 11 (five minutes to midnight) -->
      <line x1="448" y1="68" x2="448" y2="43" stroke="#FAF4E4" stroke-width="3.4" stroke-linecap="round"/>
      <line x1="448" y1="68" x2="432" y2="41" stroke="#E2493B" stroke-width="2.8" stroke-linecap="round"/>
      <circle cx="448" cy="68" r="4" fill="#E8C168"/>

      <!-- Knesset modernist colonnade facade silhouette -->
      <polygon points="346,128 538,128 546,138 338,138" fill="#DBD0B8"/>
      <rect x="350" y="138" width="184" height="40" fill="#16253A"/>
      <g fill="#DBD0B8">
        <rect x="358" y="138" width="7.5" height="40"/><rect x="376" y="138" width="7.5" height="40"/>
        <rect x="394" y="138" width="7.5" height="40"/><rect x="412" y="138" width="7.5" height="40"/>
        <rect x="430" y="138" width="7.5" height="40"/><rect x="448" y="138" width="7.5" height="40"/>
        <rect x="466" y="138" width="7.5" height="40"/><rect x="484" y="138" width="7.5" height="40"/>
        <rect x="502" y="138" width="7.5" height="40"/><rect x="520" y="138" width="7.5" height="40"/>
      </g>
      <rect x="366" y="144" width="156" height="24" fill="#E8C168" opacity="0.26"/>
    </g>

    <!-- Crisp diagonal ivory editorial divider -->
    <line x1="360" y1="-2" x2="328" y2="180" stroke="#F6F1E6" stroke-width="4.5"/>
    <line x1="360" y1="-2" x2="328" y2="180" stroke="#181D26" stroke-width="1"/>
  </svg>`;
}

// 2. PERSIAN GULF (142x128): Burning oil tanker in Strait of Hormuz + underwater spiked naval mine
function artHormuzDoha() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 142 128" width="142" height="128">
    <defs>
      <linearGradient id="hormuzSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#1E3F4B"/>
        <stop offset="65%" stop-color="#C27D4A"/>
        <stop offset="100%" stop-color="#E7B778"/>
      </linearGradient>
      <linearGradient id="hormuzSea" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#1B5563"/>
        <stop offset="55%" stop-color="#113845"/>
        <stop offset="100%" stop-color="#0A212B"/>
      </linearGradient>
    </defs>
    <!-- Sky & distant Musandam headland -->
    <rect width="142" height="72" fill="url(#hormuzSky)"/>
    <path d="M0,72 L0,56 L22,49 L44,58 L62,55 L78,72 Z" fill="#46373B" opacity="0.65"/>
    <path d="M98,72 L116,58 L142,50 L142,72 Z" fill="#3B3136" opacity="0.6"/>

    <!-- Plume of dark oil smoke & bright fire -->
    <path d="M62,54 C54,42 52,26 66,18 C74,8 96,4 114,10 C128,12 138,20 142,28 L142,42 C126,38 112,36 96,42 C86,46 78,52 74,56 Z" fill="#232024" opacity="0.88"/>
    <path d="M60,57 C57,46 64,37 70,32 C72,40 78,42 76,52 C74,56 68,58 60,57 Z" fill="#D94526"/>
    <path d="M64,57 C63,50 67,45 70,42 C72,47 74,50 71,57 Z" fill="#F6C152"/>

    <!-- Oil tanker hull silhouette -->
    <path d="M18,58 L112,58 L122,64 L114,72 L24,72 L16,64 Z" fill="#121821"/>
    <rect x="24" y="47" width="18" height="11" fill="#1D2735"/>
    <rect x="28" y="41" width="9" height="6" fill="#D94526"/>
    <rect x="30" y="50" width="8" height="3" fill="#F2D79B"/>
    <!-- Deck pipes -->
    <line x1="42" y1="55" x2="108" y2="55" stroke="#5A6C7D" stroke-width="1.8"/>

    <!-- Deep sea cross-section -->
    <rect x="0" y="72" width="142" height="56" fill="url(#hormuzSea)"/>
    <!-- Waterline glints -->
    <line x1="0" y1="72" x2="142" y2="72" stroke="#9AC7D1" stroke-width="1.3"/>
    <path d="M10,80 Q32,77 54,80 T98,80 T136,80" fill="none" stroke="#5393A3" stroke-width="1" opacity="0.5"/>

    <!-- Underwater spiked naval mine + shock rings -->
    <g transform="translate(88, 102)">
      <circle r="21" fill="none" stroke="#E0603C" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.7"/>
      <circle r="14" fill="none" stroke="#F0A14A" stroke-width="1.1" opacity="0.55"/>
      <!-- Anchor chain -->
      <line x1="0" y1="10" x2="0" y2="28" stroke="#08161C" stroke-width="2" stroke-dasharray="3 2"/>
      <!-- Spikes -->
      <g stroke="#0D161E" stroke-width="2.2" stroke-linecap="round">
        <line x1="0" y1="-13" x2="0" y2="13"/>
        <line x1="-13" y1="0" x2="13" y2="0"/>
        <line x1="-9.5" y1="-9.5" x2="9.5" y2="9.5"/>
        <line x1="-9.5" y1="9.5" x2="9.5" y2="-9.5"/>
      </g>
      <circle r="8.5" fill="#18242E" stroke="#6F94A0" stroke-width="1"/>
      <circle cx="-2.5" cy="-2.5" r="2.2" fill="#89B2BE" opacity="0.55"/>
    </g>
  </svg>`;
}

// 3. PAKISTAN REKO DIQ (304x136): Balochistan copper-gold terraced mine + halted haul truck + red/ivory gate
function artRekoDiq() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 304 136" width="304" height="136">
    <defs>
      <linearGradient id="balochSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#224158"/>
        <stop offset="58%" stop-color="#BF7C46"/>
        <stop offset="100%" stop-color="#EAC689"/>
      </linearGradient>
    </defs>
    <rect width="304" height="136" fill="url(#balochSky)"/>
    <!-- Arid Chagai mountain range -->
    <path d="M0,62 L38,36 L76,52 L128,28 L176,50 L224,30 L272,48 L304,36 L304,84 L0,84 Z" fill="#7E4C31"/>
    <path d="M0,74 L54,52 L112,68 L166,48 L236,64 L304,50 L304,96 L0,96 Z" fill="#5B3624"/>

    <!-- Terraced open-pit copper-gold mine amphitheater -->
    <path d="M0,80 Q152,104 304,80 L304,136 L0,136 Z" fill="#C7863A"/>
    <path d="M16,94 Q152,116 288,94 L288,136 L16,136 Z" fill="#A06328"/>
    <path d="M44,108 Q152,126 260,108 L260,136 L44,136 Z" fill="#77451B"/>
    <path d="M84,120 Q152,134 220,120 L220,136 L84,136 Z" fill="#472812"/>
    <!-- Copper-teal mineral glint vein -->
    <path d="M96,123 Q152,132 208,123" fill="none" stroke="#3FA391" stroke-width="2.8" opacity="0.82"/>

    <!-- Silhouetted giant mining haul truck halted on terrace -->
    <g transform="translate(42, 66)">
      <polygon points="4,9 46,2 55,21 7,21" fill="#1A2029"/>
      <rect x="50" y="11" width="16" height="14" fill="#2A3341"/>
      <rect x="55" y="13" width="8" height="6" fill="#E8C78B"/>
      <rect x="2" y="21" width="64" height="7" fill="#13171E"/>
      <circle cx="16" cy="29" r="7.5" fill="#0E1218" stroke="#D2B17E" stroke-width="1.8"/>
      <circle cx="52" cy="29" r="7.5" fill="#0E1218" stroke="#D2B17E" stroke-width="1.8"/>
    </g>

    <!-- Foreground bold crimson/ivory halted security barrier gate -->
    <rect x="142" y="72" width="8" height="64" fill="#161B24"/>
    <rect x="284" y="80" width="7" height="56" fill="#161B24"/>
    <g transform="translate(146, 86)">
      <rect x="0" y="0" width="142" height="14" fill="#FAF5E8" stroke="#161B24" stroke-width="1.5"/>
      <polygon points="10,0 26,0 16,14 0,14" fill="#B82E25"/>
      <polygon points="40,0 56,0 46,14 30,14" fill="#B82E25"/>
      <polygon points="70,0 86,0 76,14 60,14" fill="#B82E25"/>
      <polygon points="100,0 116,0 106,14 90,14" fill="#B82E25"/>
      <polygon points="130,0 142,0 136,14 120,14" fill="#B82E25"/>
    </g>
    <!-- Clean iconic STOP octagon above barrier -->
    <g transform="translate(218, 60)" filter="drop-shadow(0px 2px 4px rgba(0,0,0,0.35))">
      <polygon points="-9,-18 9,-18 18,-9 18,9 9,18 -9,18 -18,9 -18,-9" fill="#B82E25" stroke="#FAF6ED" stroke-width="2"/>
      <rect x="-10" y="-3" width="20" height="6" rx="1" fill="#FAF6ED"/>
    </g>
  </svg>`;
}

// 4. LONDON / BBC AI MORATORIUM (304x136): Glowing neural lattice bisected by monolithic crimson PAUSE
function artAiMoratorium() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 304 136" width="304" height="136">
    <defs>
      <linearGradient id="aiBg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#0C182B"/>
        <stop offset="55%" stop-color="#1A3557"/>
        <stop offset="100%" stop-color="#102238"/>
      </linearGradient>
      <radialGradient id="aiCore" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#6DD7E3" stop-opacity="0.46"/>
        <stop offset="100%" stop-color="#6DD7E3" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="304" height="136" fill="url(#aiBg)"/>
    <circle cx="152" cy="68" r="96" fill="url(#aiCore)"/>

    <!-- Editorial geometric neural mesh -->
    <g stroke="#5FC0D2" stroke-width="1.3" opacity="0.62">
      <line x1="26" y1="26" x2="84" y2="50"/><line x1="26" y1="26" x2="70" y2="96"/>
      <line x1="22" y1="82" x2="84" y2="50"/><line x1="22" y1="82" x2="70" y2="96"/>
      <line x1="84" y1="50" x2="152" y2="24"/><line x1="84" y1="50" x2="152" y2="112"/>
      <line x1="70" y1="96" x2="152" y2="112"/><line x1="70" y1="96" x2="152" y2="24"/>
      <line x1="152" y1="24" x2="220" y2="50"/><line x1="152" y1="112" x2="220" y2="50"/>
      <line x1="152" y1="24" x2="234" y2="96"/><line x1="152" y1="112" x2="234" y2="96"/>
      <line x1="220" y1="50" x2="278" y2="28"/><line x1="220" y1="50" x2="280" y2="86"/>
      <line x1="234" y1="96" x2="280" y2="86"/><line x1="234" y1="96" x2="278" y2="28"/>
      <line x1="44" y1="118" x2="70" y2="96"/><line x1="260" y1="118" x2="234" y2="96"/>
    </g>
    <!-- Luminous nodes -->
    <g fill="#B0F0F5">
      <circle cx="26" cy="26" r="4"/><circle cx="22" cy="82" r="3.5"/>
      <circle cx="84" cy="50" r="5"/><circle cx="70" cy="96" r="4.5"/>
      <circle cx="152" cy="24" r="4.5"/><circle cx="152" cy="112" r="4.5"/>
      <circle cx="220" cy="50" r="5"/><circle cx="234" cy="96" r="4.5"/>
      <circle cx="278" cy="28" r="4"/><circle cx="280" cy="86" r="3.5"/>
      <circle cx="44" cy="118" r="3.2"/><circle cx="260" cy="118" r="3.2"/>
    </g>
    <!-- Concentric radar ring -->
    <circle cx="152" cy="68" r="52" fill="none" stroke="#E8C168" stroke-width="1.4" stroke-dasharray="4 4" opacity="0.78"/>

    <!-- Monolithic Vermilion PAUSE emblem -->
    <g filter="drop-shadow(0px 4px 8px rgba(0,0,0,0.45))">
      <circle cx="152" cy="68" r="38" fill="#B82E25" stroke="#F6F1E6" stroke-width="2.8"/>
      <rect x="137.5" y="49" width="10.5" height="38" rx="1.5" fill="#F6F1E6"/>
      <rect x="156" y="49" width="10.5" height="38" rx="1.5" fill="#F6F1E6"/>
    </g>
  </svg>`;
}

// 5. EASTERN DR CONGO (304x136): Emerald Virunga hills + WHO medical shield + crimson conflict cracks + aid truck
function artCongoEbola() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 304 136" width="304" height="136">
    <defs>
      <linearGradient id="congoSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#1B483D"/>
        <stop offset="62%" stop-color="#3D7C63"/>
        <stop offset="100%" stop-color="#8BB79D"/>
      </linearGradient>
    </defs>
    <rect width="304" height="136" fill="url(#congoSky)"/>
    <!-- Layered Virunga & Kivu mountain silhouettes -->
    <path d="M0,84 L44,48 L96,70 L152,36 L212,66 L264,44 L304,70 L304,136 L0,136 Z" fill="#1B523E"/>
    <path d="M0,102 L62,74 L132,94 L196,72 L268,92 L304,80 L304,136 L0,136 Z" fill="#123A2B"/>
    <!-- Winding red-clay supply road -->
    <path d="M0,128 Q74,106 148,118 T304,112 L304,136 L0,136 Z" fill="#70442D"/>

    <!-- Crimson conflict fracture arcs encroaching on medical zone -->
    <g fill="none" stroke="#E04034" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
      <polyline points="20,28 50,48 38,64 74,82"/>
      <polyline points="284,26 254,46 266,64 230,82"/>
    </g>

    <!-- Central glowing Medical containment shield -->
    <g transform="translate(152, 60)" filter="drop-shadow(0px 3px 6px rgba(0,0,0,0.35))">
      <path d="M0,-38 L31,-25 L31,4 C31,24 15,37 0,43 C-15,37 -31,24 -31,4 L-31,-25 Z" fill="#FAF6ED" stroke="#133829" stroke-width="2.6"/>
      <rect x="-6" y="-19" width="12" height="36" rx="1.5" fill="#B82E25"/>
      <rect x="-18" y="-7" width="36" height="12" rx="1.5" fill="#B82E25"/>
    </g>

    <!-- White humanitarian medical supply truck halted on clay road -->
    <g transform="translate(22, 95)">
      <rect x="0" y="2" width="42" height="22" rx="1.5" fill="#FAF6ED" stroke="#182026" stroke-width="1.3"/>
      <path d="M42,8 L56,8 L61,16 L61,24 L42,24 Z" fill="#E8E1D0" stroke="#182026" stroke-width="1.3"/>
      <rect x="45" y="11" width="9" height="6" fill="#2A4D5E"/>
      <rect x="18" y="6.5" width="4.5" height="12" fill="#B82E25"/>
      <rect x="14.2" y="10.2" width="12" height="4.5" fill="#B82E25"/>
      <circle cx="12" cy="25" r="5" fill="#182026"/><circle cx="49" cy="25" r="5" fill="#182026"/>
    </g>
    <!-- Red warning roadblock cone -->
    <polygon points="98,120 106,102 114,120" fill="#E04034"/>
    <rect x="101.5" y="111" width="9" height="3" fill="#FAF6ED"/>
  </svg>`;
}

// 6. AMERICAS (304x128): Diptych — U.S. Capitol dome & 2028 gold emblem (left) + Brazil diamond & medical cross (right)
function artAmericasPolitics() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 304 128" width="304" height="128">
    <defs>
      <linearGradient id="usSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#11223B"/>
        <stop offset="100%" stop-color="#355C8C"/>
      </linearGradient>
      <linearGradient id="brSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#125538"/>
        <stop offset="100%" stop-color="#298459"/>
      </linearGradient>
    </defs>

    <!-- LEFT: WASHINGTON CAPITOL DOME & 2028 EXIT -->
    <rect x="0" y="0" width="170" height="128" fill="url(#usSky)"/>
    <circle cx="85" cy="64" r="46" fill="#ECC56E" opacity="0.24"/>
    <!-- Capitol Dome silhouette -->
    <g fill="#F6EFE2">
      <rect x="83" y="18" width="4" height="10"/>
      <ellipse cx="85" cy="31" rx="8" ry="4.5"/>
      <path d="M55,68 C55,43 68,31 85,31 C102,31 115,43 115,68 Z"/>
      <rect x="46" y="68" width="78" height="12"/>
      <rect x="14" y="80" width="142" height="48" fill="#172840"/>
      <!-- Colonnade ribs -->
      <rect x="26" y="85" width="6" height="43" fill="#DDD4C0"/><rect x="42" y="85" width="6" height="43" fill="#DDD4C0"/>
      <rect x="58" y="85" width="6" height="43" fill="#DDD4C0"/><rect x="74" y="85" width="6" height="43" fill="#DDD4C0"/>
      <rect x="92" y="85" width="6" height="43" fill="#DDD4C0"/><rect x="108" y="85" width="6" height="43" fill="#DDD4C0"/>
      <rect x="124" y="85" width="6" height="43" fill="#DDD4C0"/><rect x="140" y="85" width="6" height="43" fill="#DDD4C0"/>
    </g>
    <!-- Bold 2028 badge -->
    <rect x="10" y="10" width="48" height="20" rx="2" fill="#B82E25"/>
    <text x="34" y="24" text-anchor="middle" fill="#FAF6ED" font-family="Bahnschrift, Arial Narrow, Arial, sans-serif" font-size="12.5" font-weight="700" letter-spacing="0.6">2028</text>

    <!-- RIGHT: BRAZIL / SÃO PAULO LULA SURGERY -->
    <rect x="172" y="0" width="132" height="128" fill="url(#brSky)"/>
    <!-- Golden diamond geometric motif -->
    <polygon points="238,16 294,64 238,112 182,64" fill="#E8C048" opacity="0.95"/>
    <circle cx="238" cy="64" r="27" fill="#153862"/>
    <!-- Clean medical cross inside globe emblem -->
    <rect x="232.5" y="49" width="11" height="30" rx="1.5" fill="#FAF6ED"/>
    <rect x="223" y="58.5" width="30" height="11" rx="1.5" fill="#FAF6ED"/>

    <!-- Crisp ivory diptych rule -->
    <line x1="171" y1="0" x2="171" y2="128" stroke="#F6F1E6" stroke-width="3.5"/>
  </svg>`;
}

// 7. SYDNEY BONDI BEACH VIGIL (304x128): Twilight Pacific crescent + silhouetted mourners + glowing golden candles
function artBondiVigil() {
  const candles = [
    [22, 108], [38, 102], [54, 109], [70, 100], [86, 106], [104, 98], [120, 107],
    [136, 99], [154, 105], [170, 98], [188, 107], [204, 100], [220, 106], [236, 101],
    [252, 108], [268, 102], [284, 109], [46, 117], [78, 116], [112, 117], [148, 115],
    [180, 118], [214, 116], [246, 118], [274, 117],
  ];
  const candleSvg = candles
    .map(
      ([cx, cy], i) => `
      <circle cx="${cx}" cy="${cy - 6}" r="${i % 3 === 0 ? 9 : 6.5}" fill="#F6C453" opacity="0.32"/>
      <ellipse cx="${cx}" cy="${cy - 6}" rx="2.1" ry="3.8" fill="#FFEB9E"/>
      <rect x="${cx - 1.5}" y="${cy - 2}" width="3" height="7" fill="#F4EAD5" opacity="0.88"/>`
    )
    .join('');

  // Silhouetted vigil crowd line standing behind the candles
  const crowdXs = [18, 30, 42, 56, 68, 82, 96, 110, 124, 138, 152, 166, 180, 194, 208, 222, 236, 250, 264, 278, 290];
  const crowdSvg = crowdXs
    .map((x, idx) => {
      const baseY = 89 - Math.sin((x / 304) * Math.PI) * 9;
      const h = 11 + (idx % 3) * 1.6;
      return `<circle cx="${x}" cy="${(baseY - h).toFixed(1)}" r="2.6" fill="#131620"/><path d="M${x - 4},${baseY.toFixed(1)} Q${x},${(baseY - h + 2).toFixed(1)} ${x + 4},${baseY.toFixed(1)} Z" fill="#131620"/>`;
    })
    .join('');

  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 304 128" width="304" height="128">
    <defs>
      <linearGradient id="bondiSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#0D1930"/>
        <stop offset="58%" stop-color="#1E3C60"/>
        <stop offset="100%" stop-color="#4A6B88"/>
      </linearGradient>
      <linearGradient id="bondiSea" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stop-color="#1A546E"/>
        <stop offset="100%" stop-color="#113B50"/>
      </linearGradient>
    </defs>
    <rect width="304" height="68" fill="url(#bondiSky)"/>
    <!-- Southern Cross stars -->
    <g fill="#FAF0D2">
      <circle cx="246" cy="16" r="2"/><circle cx="246" cy="40" r="2.4"/>
      <circle cx="232" cy="27" r="1.8"/><circle cx="259" cy="25" r="1.7"/>
      <circle cx="253" cy="33" r="1.2"/>
      <circle cx="44" cy="20" r="1.4"/><circle cx="108" cy="14" r="1.2"/><circle cx="174" cy="22" r="1.5"/>
    </g>
    <!-- Headlands -->
    <path d="M0,64 L0,38 L46,48 L84,64 Z" fill="#111C2D"/>
    <path d="M210,64 L250,44 L304,36 L304,64 Z" fill="#111C2D"/>
    <!-- Pacific water & sweeping surf arc -->
    <rect x="0" y="60" width="304" height="30" fill="url(#bondiSea)"/>
    <path d="M0,80 Q152,63 304,80" fill="none" stroke="#EAE6D9" stroke-width="2.5" opacity="0.78"/>
    <path d="M18,73 Q152,60 286,73" fill="none" stroke="#9AC5D4" stroke-width="1.1" opacity="0.48"/>

    <!-- Curved Bondi Beach dark sand -->
    <path d="M0,84 Q152,68 304,84 L304,128 L0,128 Z" fill="#212028"/>
    <!-- Warm amber glow cast up from candles -->
    <ellipse cx="152" cy="106" rx="138" ry="22" fill="#F2B441" opacity="0.28"/>
    ${crowdSvg}
    ${candleSvg}
  </svg>`;
}

// 8. GLOBAL SPORT (304x128): Clean bold diptych — F1 Abu Dhabi McLaren P1 (left) + Beijing Water Cube WR (right)
function artSportAndEarth() {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 304 128" width="304" height="128">
    <!-- LEFT (151px): F1 Yas Marina Season Finale — Piastri McLaren P1 -->
    <rect x="0" y="0" width="151" height="128" fill="#141C2B"/>
    <!-- Bold checkered finish flag corner -->
    <g fill="#FAF5E8" opacity="0.92">
      <rect x="10" y="10" width="11" height="11"/><rect x="32" y="10" width="11" height="11"/><rect x="54" y="10" width="11" height="11"/>
      <rect x="21" y="21" width="11" height="11"/><rect x="43" y="21" width="11" height="11"/>
    </g>
    <!-- P1 crest -->
    <rect x="106" y="10" width="34" height="22" rx="2" fill="#F07D22"/>
    <text x="123" y="26" text-anchor="middle" fill="#141C2B" font-family="Bahnschrift, Arial Narrow, Arial, sans-serif" font-size="15" font-weight="700">P1</text>

    <!-- Speed lines -->
    <line x1="8" y1="68" x2="132" y2="68" stroke="#F07D22" stroke-width="2.2" opacity="0.45"/>
    <line x1="20" y1="78" x2="142" y2="78" stroke="#F07D22" stroke-width="1.4" opacity="0.35"/>
    <!-- Sleek Papaya-Orange McLaren F1 silhouette -->
    <g transform="translate(14, 62)">
      <path d="M6,29 L28,19 L58,15 L76,20 L114,26 L122,32 L6,32 Z" fill="#F27E22"/>
      <rect x="6" y="16" width="11" height="13" fill="#F27E22"/>
      <polygon points="44,16 62,9 70,18" fill="#1E293B"/>
      <circle cx="28" cy="32" r="9" fill="#0B0E14" stroke="#E2E6EC" stroke-width="2"/>
      <circle cx="96" cy="32" r="9" fill="#0B0E14" stroke="#E2E6EC" stroke-width="2"/>
    </g>
    <rect x="0" y="103" width="151" height="25" fill="#0D131E"/>
    <text x="75" y="120" text-anchor="middle" fill="#F6B25E" font-family="Bahnschrift, Arial Narrow, Arial, sans-serif" font-size="11.5" font-weight="700" letter-spacing="0.9">ABU DHABI F1</text>

    <!-- RIGHT (151px): Beijing Water Cube 25m Swimming World Records -->
    <rect x="153" y="0" width="151" height="128" fill="#115D75"/>
    <!-- Iconic Water Cube ETFE bubble geometry -->
    <g fill="none" stroke="#7AE0F0" stroke-width="1.1" opacity="0.4">
      <polygon points="160,8 196,4 208,30 174,40"/>
      <polygon points="208,30 246,10 292,24 272,50"/>
      <polygon points="174,40 208,30 272,50 226,60"/>
    </g>
    <!-- Bold WR medallion -->
    <circle cx="228" cy="38" r="22" fill="#FAF6ED" stroke="#0D4152" stroke-width="2"/>
    <text x="228" y="44.5" text-anchor="middle" fill="#115D75" font-family="Bahnschrift, Arial Narrow, Arial, sans-serif" font-size="18.5" font-weight="700">WR</text>
    <!-- Pool lane lines & crisp swimmer wake -->
    <line x1="153" y1="70" x2="304" y2="70" stroke="#F4D36A" stroke-width="2.4" stroke-dasharray="7 4"/>
    <line x1="153" y1="92" x2="304" y2="92" stroke="#E25447" stroke-width="2.4" stroke-dasharray="7 4"/>
    <path d="M162,81 Q184,74 206,81 T250,81 T292,81" fill="none" stroke="#FAF6ED" stroke-width="3" stroke-linecap="round"/>

    <rect x="153" y="103" width="151" height="25" fill="#0B3B4B"/>
    <text x="228" y="120" text-anchor="middle" fill="#B2F1FA" font-family="Bahnschrift, Arial Narrow, Arial, sans-serif" font-size="11.5" font-weight="700" letter-spacing="0.9">BEIJING 25M</text>

    <!-- Crisp ivory diptych divider -->
    <line x1="152" y1="0" x2="152" y2="128" stroke="#F6F1E6" stroke-width="3.5"/>
  </svg>`;
}
