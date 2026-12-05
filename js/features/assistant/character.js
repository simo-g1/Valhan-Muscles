/* VALHAN AI — Realistic Articulated SVG Robot Character & Mood Renderer */
(() => {
  'use strict';

  const SVG_NS = 'http://www.w3.org/2000/svg';
  const MOODS = new Set([
    'Idle', 'Happy', 'Thinking', 'Surprised', 'Talking',
    'Excited', 'Playful', 'Training', 'Flying', 'Resting',
    'Greeting', 'Error'
  ]);
  let instanceCounter = 0;

  function normalizeMood(mood) {
    if (mood === 'Sleeping') return 'Resting';
    if (mood === 'Walking' || mood === 'Exploring') return 'Idle';
    return MOODS.has(mood) ? mood : 'Idle';
  }

  function buildFullRobotSvg(uid) {
    return `
      <svg class="va-robot-svg" viewBox="0 0 160 198" width="160" height="198" aria-hidden="true" focusable="false">
        <defs>
          <!-- Brushed platinum / brushed steel helmet & armor -->
          <linearGradient id="${uid}-silver" x1="12%" y1="4%" x2="88%" y2="96%">
            <stop offset="0%" stop-color="#f8fafc"/>
            <stop offset="28%" stop-color="#dbe2ec"/>
            <stop offset="65%" stop-color="#94a3b8"/>
            <stop offset="100%" stop-color="#475569"/>
          </linearGradient>
          <linearGradient id="${uid}-silver-hi" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#ffffff" stop-opacity="0.9"/>
            <stop offset="45%" stop-color="#cbd5e1"/>
            <stop offset="100%" stop-color="#64748b"/>
          </linearGradient>
          <linearGradient id="${uid}-silver-dark" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#64748b"/>
            <stop offset="52%" stop-color="#334155"/>
            <stop offset="100%" stop-color="#1e293b"/>
          </linearGradient>
          <!-- Matte-black athletic compression fabric & joggers -->
          <linearGradient id="${uid}-suit" x1="15%" y1="0%" x2="85%" y2="100%">
            <stop offset="0%" stop-color="#2c313d"/>
            <stop offset="45%" stop-color="#171a22"/>
            <stop offset="100%" stop-color="#090b10"/>
          </linearGradient>
          <linearGradient id="${uid}-suit-shade" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#090b10" stop-opacity="0.7"/>
            <stop offset="50%" stop-color="#2a303d" stop-opacity="0.25"/>
            <stop offset="100%" stop-color="#090b10" stop-opacity="0.75"/>
          </linearGradient>
          <!-- Obsidian curved glass visor -->
          <radialGradient id="${uid}-visor" cx="38%" cy="28%" r="72%">
            <stop offset="0%" stop-color="#1c273b"/>
            <stop offset="52%" stop-color="#0a101d"/>
            <stop offset="100%" stop-color="#03050b"/>
          </radialGradient>
          <!-- Accent-adaptive robot cyan/energy glow (preserves cyan-blue robotic core) -->
          <linearGradient id="${uid}-energy" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="var(--va-robot-accent-hi, #a5f3fc)"/>
            <stop offset="52%" stop-color="var(--va-robot-accent, #38bdf8)"/>
            <stop offset="100%" stop-color="var(--va-robot-accent-deep, #0284c7)"/>
          </linearGradient>
          <linearGradient id="${uid}-flame" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stop-color="#f0f9ff"/>
            <stop offset="35%" stop-color="var(--va-robot-accent, #38bdf8)"/>
            <stop offset="100%" stop-color="var(--va-robot-accent-deep, #0284c7)" stop-opacity="0"/>
          </linearGradient>
          <linearGradient id="${uid}-v-face" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#ffffff"/>
            <stop offset="45%" stop-color="#cbd5e1"/>
            <stop offset="100%" stop-color="#64748b"/>
          </linearGradient>
          <filter id="${uid}-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="2.1" result="blur"/>
            <feMerge>
              <feMergeNode in="blur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>

        <!-- Realistic ambient occlusion ground shadow -->
        <ellipse class="va-ground-shadow" cx="80" cy="187" rx="34" ry="6.5" fill="rgba(2, 6, 23, 0.48)"/>

        <!-- Celebration sparkles (shown in Excited) -->
        <g class="va-prop va-prop-sparkles" filter="url(#${uid}-glow)">
          <path class="va-spark s1" d="M22 40 L25 32 L28 40 L36 43 L28 46 L25 54 L22 46 L14 43 Z" fill="var(--va-robot-accent, #38bdf8)"/>
          <path class="va-spark s2" d="M134 34 L136 28 L138 34 L144 36 L138 38 L136 44 L134 38 L128 36 Z" fill="var(--va-robot-accent-hi, #a5f3fc)"/>
          <circle class="va-spark s3" cx="20" cy="74" r="2.6" fill="var(--va-robot-accent-hi, #a5f3fc)"/>
          <circle class="va-spark s4" cx="141" cy="70" r="2.8" fill="var(--va-robot-accent, #38bdf8)"/>
        </g>

        <!-- Sleep Zzz prop (shown in Resting) -->
        <g class="va-prop va-prop-zzz" fill="var(--va-robot-accent-hi, #a5f3fc)" font-family="system-ui, sans-serif" font-weight="800">
          <text class="va-z z1" x="118" y="42" font-size="13">Z</text>
          <text class="va-z z2" x="130" y="29" font-size="16">z</text>
          <text class="va-z z3" x="142" y="18" font-size="11">z</text>
        </g>

        <!-- Jetpack flames (shown in Flying) -->
        <g class="va-prop va-prop-flames">
          <path class="va-flame f1" d="M55 176 Q63 197 71 176 Z" fill="url(#${uid}-flame)" filter="url(#${uid}-glow)"/>
          <path class="va-flame f2" d="M89 176 Q97 197 105 176 Z" fill="url(#${uid}-flame)" filter="url(#${uid}-glow)"/>
          <path class="va-flame f3" d="M44 114 Q36 135 49 131 Z" fill="url(#${uid}-flame)" filter="url(#${uid}-glow)"/>
          <path class="va-flame f4" d="M116 114 Q124 135 111 131 Z" fill="url(#${uid}-flame)" filter="url(#${uid}-glow)"/>
        </g>

        <!-- Facing Wrapper + Articulated Character Rig -->
        <g class="va-facing">
        <g class="va-rig">
          <!-- Subtle Rear Thruster Stabilizers -->
          <path d="M52 87 L40 99 L49 112 Z" fill="url(#${uid}-silver-dark)" stroke="#090d16" stroke-width="1.4" stroke-linejoin="round"/>
          <path d="M108 87 L120 99 L111 112 Z" fill="url(#${uid}-silver-dark)" stroke="#090d16" stroke-width="1.4" stroke-linejoin="round"/>

          <!-- Left Leg (Athletic Joggers + Sculpted Knee Guard + Tech Sneaker) -->
          <g class="va-leg-left">
            <path d="M56 124 L52 162 L72 162 L76 125 Z" fill="url(#${uid}-suit)" stroke="#090d16" stroke-width="1.5" stroke-linejoin="round"/>
            <path d="M56 124 L52 162 L72 162 L76 125 Z" fill="url(#${uid}-suit-shade)"/>
            <!-- Jogger cuff -->
            <rect x="52" y="157" width="20" height="5" rx="2" fill="#1e2430" stroke="#090d16" stroke-width="1.1"/>
            <!-- Outer knee joint hinge ring -->
            <circle cx="52.5" cy="144" r="4" fill="#1e293b" stroke="#090d16" stroke-width="1.2"/>
            <circle cx="52.5" cy="144" r="2.1" fill="var(--va-robot-accent, #38bdf8)" filter="url(#${uid}-glow)"/>
            <!-- Sculpted silver knee armor -->
            <path d="M55 137 L69 137 L71 144 L67 151 L57 151 L54 144 Z" fill="url(#${uid}-silver)" stroke="#0f172a" stroke-width="1.3" stroke-linejoin="round"/>
            <path d="M57 139 L67 139" stroke="rgba(255,255,255,0.65)" stroke-width="1.1" stroke-linecap="round"/>
            <!-- Athletic sneaker -->
            <path d="M47 163 Q46 172 51 175 L74 175 Q76 168 72 163 Z" fill="#1b2230" stroke="#090d16" stroke-width="1.5" stroke-linejoin="round"/>
            <path d="M53 163 L64 163 M55 166 L63 166" stroke="#64748b" stroke-width="1.2" stroke-linecap="round"/>
            <!-- Glowing side pod & sculpted sole -->
            <polygon points="56,166 64,166 63,170 55,170" fill="var(--va-robot-accent, #38bdf8)" filter="url(#${uid}-glow)"/>
            <path d="M47 173 L74 173 L73 177.5 L49 177.5 Z" fill="#dbe2ec" stroke="#090d16" stroke-width="1.1" stroke-linejoin="round"/>
            <rect x="53" y="174.3" width="6" height="2" rx="1" fill="var(--va-robot-accent, #38bdf8)"/>
            <rect x="63" y="174.3" width="5" height="2" rx="1" fill="var(--va-robot-accent, #38bdf8)"/>
          </g>

          <!-- Right Leg -->
          <g class="va-leg-right">
            <path d="M84 125 L88 162 L108 162 L104 124 Z" fill="url(#${uid}-suit)" stroke="#090d16" stroke-width="1.5" stroke-linejoin="round"/>
            <path d="M84 125 L88 162 L108 162 L104 124 Z" fill="url(#${uid}-suit-shade)"/>
            <!-- Jogger cuff -->
            <rect x="88" y="157" width="20" height="5" rx="2" fill="#1e2430" stroke="#090d16" stroke-width="1.1"/>
            <!-- Outer knee joint hinge ring -->
            <circle cx="107.5" cy="144" r="4" fill="#1e293b" stroke="#090d16" stroke-width="1.2"/>
            <circle cx="107.5" cy="144" r="2.1" fill="var(--va-robot-accent, #38bdf8)" filter="url(#${uid}-glow)"/>
            <!-- Sculpted silver knee armor -->
            <path d="M91 137 L105 137 L106 144 L103 151 L93 151 L89 144 Z" fill="url(#${uid}-silver)" stroke="#0f172a" stroke-width="1.3" stroke-linejoin="round"/>
            <path d="M93 139 L103 139" stroke="rgba(255,255,255,0.65)" stroke-width="1.1" stroke-linecap="round"/>
            <!-- Athletic sneaker -->
            <path d="M88 163 Q84 168 86 175 L109 175 Q114 172 113 163 Z" fill="#1b2230" stroke="#090d16" stroke-width="1.5" stroke-linejoin="round"/>
            <path d="M96 163 L107 163 M97 166 L105 166" stroke="#64748b" stroke-width="1.2" stroke-linecap="round"/>
            <!-- Glowing side pod & sculpted sole -->
            <polygon points="96,166 104,166 105,170 97,170" fill="var(--va-robot-accent, #38bdf8)" filter="url(#${uid}-glow)"/>
            <path d="M86 173 L113 173 L111 177.5 L87 177.5 Z" fill="#dbe2ec" stroke="#090d16" stroke-width="1.1" stroke-linejoin="round"/>
            <rect x="92" y="174.3" width="5" height="2" rx="1" fill="var(--va-robot-accent, #38bdf8)"/>
            <rect x="101" y="174.3" width="6" height="2" rx="1" fill="var(--va-robot-accent, #38bdf8)"/>
          </g>

          <!-- Left Arm (Articulated Shoulder Pauldron + Mechanical Elbow + Forearm Gauntlet + Fingered Hand) -->
          <g class="va-arm-left">
            <!-- Mechanical biceps cylinder -->
            <rect x="37" y="90" width="13" height="12" rx="5" fill="#1e2430" stroke="#090d16" stroke-width="1.3"/>
            <!-- Sculpted spherical silver shoulder pauldron -->
            <path d="M33 88 A12.5 12.5 0 1 1 56 89 Q45 93 33 88 Z" fill="url(#${uid}-silver)" stroke="#0f172a" stroke-width="1.5"/>
            <path d="M36 82 Q44 76 52 80" fill="none" stroke="rgba(255,255,255,0.75)" stroke-width="1.3" stroke-linecap="round"/>
            <circle cx="43.5" cy="85.5" r="4" fill="#172030" stroke="#0f172a" stroke-width="1"/>
            <circle cx="43.5" cy="85.5" r="2.7" fill="var(--va-robot-accent, #38bdf8)" filter="url(#${uid}-glow)"/>
            <!-- Elbow joint ring -->
            <circle cx="43" cy="102" r="4.5" fill="#1e293b" stroke="#090d16" stroke-width="1.2"/>
            <circle cx="43" cy="102" r="2" fill="var(--va-robot-accent, #38bdf8)"/>
            <!-- Forearm silver gauntlet -->
            <path d="M34 102 Q29 114 33 124 L46 124 Q49 114 48 102 Z" fill="url(#${uid}-silver)" stroke="#0f172a" stroke-width="1.4" stroke-linejoin="round"/>
            <path d="M35 108 L40 108 L39 118 L34 118 Z" fill="var(--va-robot-accent, #38bdf8)" filter="url(#${uid}-glow)"/>
            <!-- Articulated multi-finger hand -->
            <rect x="33" y="123" width="13" height="7.5" rx="3" fill="url(#${uid}-silver-hi)" stroke="#0f172a" stroke-width="1.2"/>
            <g fill="#64748b" stroke="#090d16" stroke-width="0.9">
              <rect x="32.5" y="129" width="3" height="7" rx="1.4"/>
              <rect x="36.2" y="129.5" width="3" height="7.5" rx="1.4"/>
              <rect x="40" y="129.5" width="3" height="7" rx="1.4"/>
              <rect x="44" y="126.5" width="3.2" height="5.5" rx="1.4" transform="rotate(-18 45 129)"/>
            </g>
          </g>

          <!-- Torso (Athletic V-Taper Matte Compression Shirt + Faceted Silver Double-V Emblem) -->
          <g class="va-torso">
            <path d="M50 74 Q80 67 110 74 L105 127 Q80 132 55 127 Z" fill="url(#${uid}-suit)" stroke="#090d16" stroke-width="1.7" stroke-linejoin="round"/>
            <path d="M50 74 Q80 67 110 74 L105 127 Q80 132 55 127 Z" fill="url(#${uid}-suit-shade)"/>
            <!-- Athletic chest & oblique contours -->
            <path d="M57 86 Q69 92 78 90 M103 86 Q91 92 82 90" fill="none" stroke="rgba(255,255,255,0.08)" stroke-width="1.4" stroke-linecap="round"/>
            <!-- Cyan athletic collar & side energy piping -->
            <path d="M56 75 Q66 79 69 83" fill="none" stroke="var(--va-robot-accent, #38bdf8)" stroke-width="1.9" stroke-linecap="round"/>
            <path d="M104 75 Q94 79 91 83" fill="none" stroke="var(--va-robot-accent, #38bdf8)" stroke-width="1.9" stroke-linecap="round"/>
            <path d="M56 113 Q65 111 67 104" fill="none" stroke="var(--va-robot-accent, #38bdf8)" stroke-width="2" stroke-linecap="round" filter="url(#${uid}-glow)"/>
            <path d="M104 113 Q95 111 93 104" fill="none" stroke="var(--va-robot-accent, #38bdf8)" stroke-width="2" stroke-linecap="round" filter="url(#${uid}-glow)"/>
            <!-- Compression waistband + subtle drawstring knot -->
            <path d="M55 122 Q80 126.5 105 122" fill="none" stroke="#334155" stroke-width="2.4"/>
            <path d="M78 125 L76 131 M82 125 L84 131" stroke="#475569" stroke-width="1.5" stroke-linecap="round"/>
            <!-- Iconic Faceted Double-Chevron Silver V Emblem -->
            <path d="M64 83 L73 83 L80 97 L87 83 L96 83 L80 113 Z" fill="url(#${uid}-v-face)" stroke="#090d16" stroke-width="1.4" stroke-linejoin="round"/>
            <path d="M69 84 L74.5 84 L80 94.5 L85.5 84 L91 84 L80 105.5 Z" fill="#0f172a" opacity="0.55"/>
            <path d="M72 85 L80 101 L88 85" fill="none" stroke="rgba(255,255,255,0.85)" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          </g>

          <!-- Right Arm -->
          <g class="va-arm-right">
            <!-- Mechanical biceps cylinder -->
            <rect x="110" y="90" width="13" height="12" rx="5" fill="#1e2430" stroke="#090d16" stroke-width="1.3"/>
            <!-- Sculpted spherical silver shoulder pauldron -->
            <path d="M104 89 A12.5 12.5 0 1 1 127 88 Q115 93 104 89 Z" fill="url(#${uid}-silver)" stroke="#0f172a" stroke-width="1.5"/>
            <path d="M108 80 Q116 76 124 82" fill="none" stroke="rgba(255,255,255,0.75)" stroke-width="1.3" stroke-linecap="round"/>
            <circle cx="116.5" cy="85.5" r="4" fill="#172030" stroke="#0f172a" stroke-width="1"/>
            <circle cx="116.5" cy="85.5" r="2.7" fill="var(--va-robot-accent, #38bdf8)" filter="url(#${uid}-glow)"/>
            <!-- Elbow joint ring -->
            <circle cx="117" cy="102" r="4.5" fill="#1e293b" stroke="#090d16" stroke-width="1.2"/>
            <circle cx="117" cy="102" r="2" fill="var(--va-robot-accent, #38bdf8)"/>
            <!-- Forearm silver gauntlet -->
            <path d="M112 102 Q111 114 114 124 L127 124 Q131 114 126 102 Z" fill="url(#${uid}-silver)" stroke="#0f172a" stroke-width="1.4" stroke-linejoin="round"/>
            <path d="M120 108 L125 108 L126 118 L121 118 Z" fill="var(--va-robot-accent, #38bdf8)" filter="url(#${uid}-glow)"/>
            <!-- Articulated multi-finger hand -->
            <rect x="114" y="123" width="13" height="7.5" rx="3" fill="url(#${uid}-silver-hi)" stroke="#0f172a" stroke-width="1.2"/>
            <g fill="#64748b" stroke="#090d16" stroke-width="0.9">
              <rect x="112.8" y="126.5" width="3.2" height="5.5" rx="1.4" transform="rotate(18 114 129)"/>
              <rect x="117" y="129.5" width="3" height="7" rx="1.4"/>
              <rect x="120.8" y="129.5" width="3" height="7.5" rx="1.4"/>
              <rect x="124.5" y="129" width="3" height="7" rx="1.4"/>
            </g>
            <!-- Precision Metallic Dumbbell prop attached to right hand for Training state -->
            <g class="va-prop va-prop-dumbbell">
              <rect x="108" y="121" width="26" height="4.5" rx="2" fill="url(#${uid}-silver)" stroke="#090d16" stroke-width="1"/>
              <rect x="103" y="114" width="6.5" height="18" rx="2.5" fill="#1e293b" stroke="var(--va-robot-accent, #38bdf8)" stroke-width="1.2"/>
              <rect x="132" y="114" width="6.5" height="18" rx="2.5" fill="#1e293b" stroke="var(--va-robot-accent, #38bdf8)" stroke-width="1.2"/>
            </g>
          </g>

          <!-- Segmented Mechanical Neck Collar -->
          <rect x="68" y="65" width="24" height="9" rx="4" fill="#171d28" stroke="#090d16" stroke-width="1.4"/>
          <line x1="70" y1="69.5" x2="90" y2="69.5" stroke="#475569" stroke-width="1.2"/>

          <!-- Sculpted Metallic Helmet Head -->
          <g class="va-head">
            <!-- Right-ear Antenna -->
            <line x1="122" y1="33" x2="124" y2="10" stroke="url(#${uid}-silver)" stroke-width="2.6" stroke-linecap="round"/>
            <circle class="va-antenna-tip" cx="124" cy="9.5" r="3" fill="var(--va-robot-accent, #38bdf8)" filter="url(#${uid}-glow)"/>

            <!-- Left & Right Cylindrical Ear Pods with Cyan Ring & Mesh Core -->
            <rect x="31" y="33" width="11" height="24" rx="5.5" fill="url(#${uid}-silver-dark)" stroke="#090d16" stroke-width="1.5"/>
            <ellipse cx="35.5" cy="45" rx="3.4" ry="7.5" fill="#0f172a" stroke="var(--va-robot-accent, #38bdf8)" stroke-width="1.6"/>
            <rect x="118" y="33" width="11" height="24" rx="5.5" fill="url(#${uid}-silver-dark)" stroke="#090d16" stroke-width="1.5"/>
            <ellipse cx="124.5" cy="45" rx="3.4" ry="7.5" fill="#0f172a" stroke="var(--va-robot-accent, #38bdf8)" stroke-width="1.6"/>

            <!-- Metallic Helmet Shell -->
            <rect x="38" y="15" width="84" height="57" rx="26" fill="url(#${uid}-silver)" stroke="#0f172a" stroke-width="1.9"/>
            <!-- Gunmetal Top Headband Arch (matches reference helmet crown) -->
            <path d="M40 34 C43 13, 117 13, 120 34 L114 34 C111 19, 49 19, 46 34 Z" fill="url(#${uid}-silver-dark)" stroke="#090d16" stroke-width="1.3"/>
            <path d="M56 17 Q80 12.5 104 17" fill="none" stroke="rgba(255,255,255,0.45)" stroke-width="1.5" stroke-linecap="round"/>

            <!-- Recessed Bezel & Dark Curved Glass Visor -->
            <rect x="44" y="22.5" width="72" height="44" rx="20" fill="#1e293b" stroke="#090d16" stroke-width="1.2"/>
            <rect x="47" y="25" width="66" height="39" rx="17.5" fill="url(#${uid}-visor)" stroke="#475569" stroke-width="1.3"/>
            <!-- Subtle Glass Specular Reflection Arc -->
            <path d="M54 31 Q66 26.5 84 28.5" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="2.1" stroke-linecap="round"/>
            <ellipse cx="56" cy="34" rx="4" ry="1.6" transform="rotate(-24 56 34)" fill="rgba(255,255,255,0.16)"/>

            <!-- Dynamic Face Expressions Layer -->
            <g class="va-face" filter="url(#${uid}-glow)">
              <!-- Default / Idle / Happy / Greeting Soft Glowing Half-Moon Eyes -->
              <g class="va-eyes va-eyes-normal">
                <path class="va-eye-l" d="M57 44 C59 35, 71 35, 73 44 C69 41.5, 61 41.5, 57 44 Z" fill="url(#${uid}-energy)"/>
                <path class="va-eye-r" d="M87 44 C89 35, 101 35, 103 44 C99 41.5, 91 41.5, 87 44 Z" fill="url(#${uid}-energy)"/>
              </g>
              <!-- Wide / Surprised / Excited / Flying Eyes -->
              <g class="va-eyes va-eyes-wide">
                <circle cx="65" cy="41.5" r="5.5" fill="url(#${uid}-energy)"/>
                <circle cx="66.8" cy="39.8" r="1.8" fill="#f0f9ff"/>
                <circle cx="95" cy="41.5" r="5.5" fill="url(#${uid}-energy)"/>
                <circle cx="96.8" cy="39.8" r="1.8" fill="#f0f9ff"/>
              </g>
              <!-- Playful Wink Eyes -->
              <g class="va-eyes va-eyes-wink">
                <path d="M57 44 C59 35, 71 35, 73 44 C69 41.5, 61 41.5, 57 44 Z" fill="url(#${uid}-energy)"/>
                <path d="M87 42 Q95 44 103 42" fill="none" stroke="var(--va-robot-accent, #38bdf8)" stroke-width="3.6" stroke-linecap="round"/>
              </g>
              <!-- Training / Focused Eyes -->
              <g class="va-eyes va-eyes-focused">
                <path d="M57 39 L72 44 L59 46 Z" fill="url(#${uid}-energy)"/>
                <path d="M103 39 L88 44 L101 46 Z" fill="url(#${uid}-energy)"/>
              </g>
              <!-- Resting / Sleeping Eyes -->
              <g class="va-eyes va-eyes-sleep">
                <path d="M58 43 Q65 47.5 72 43" fill="none" stroke="var(--va-robot-accent, #38bdf8)" stroke-width="3" stroke-linecap="round" opacity=".82"/>
                <path d="M88 43 Q95 47.5 102 43" fill="none" stroke="var(--va-robot-accent, #38bdf8)" stroke-width="3" stroke-linecap="round" opacity=".82"/>
              </g>
              <!-- Thinking Dots -->
              <g class="va-eyes va-eyes-think">
                <circle cx="65" cy="38.5" r="3.7" fill="var(--va-robot-accent, #38bdf8)"/>
                <circle cx="95" cy="38.5" r="3.7" fill="var(--va-robot-accent, #38bdf8)"/>
                <circle class="va-dot d1" cx="73" cy="53.5" r="2" fill="var(--va-robot-accent-hi, #a5f3fc)"/>
                <circle class="va-dot d2" cx="80" cy="53.5" r="2" fill="var(--va-robot-accent-hi, #a5f3fc)"/>
                <circle class="va-dot d3" cx="87" cy="53.5" r="2" fill="var(--va-robot-accent-hi, #a5f3fc)"/>
              </g>

              <!-- Mouth Variants -->
              <path class="va-mouth va-mouth-smile" d="M71 51.5 Q80 57.5 89 51.5" fill="none" stroke="var(--va-robot-accent, #38bdf8)" stroke-width="3.4" stroke-linecap="round"/>
              <path class="va-mouth va-mouth-grin" d="M69 50.5 Q80 60.5 91 50.5 Z" fill="url(#${uid}-energy)"/>
              <circle class="va-mouth va-mouth-o" cx="80" cy="53.5" r="3.5" fill="none" stroke="var(--va-robot-accent, #38bdf8)" stroke-width="3"/>
              <path class="va-mouth va-mouth-talk" d="M71 51.5 Q80 58.5 89 51.5 Q80 54.5 71 51.5 Z" fill="var(--va-robot-accent, #38bdf8)"/>
              <line class="va-mouth va-mouth-flat" x1="74" y1="53.5" x2="86" y2="53.5" stroke="var(--va-robot-accent, #38bdf8)" stroke-width="2.8" stroke-linecap="round" opacity=".85"/>
            </g>
          </g>
        </g>

        <!-- Playful Football Prop -->
        <g class="va-prop va-prop-ball">
          <circle cx="129" cy="168" r="10.5" fill="#f1f5f9" stroke="#0f172a" stroke-width="1.6"/>
          <polygon points="129,162 134,166 132,172 126,172 124,166" fill="#1e293b"/>
          <path d="M129 162 L129 157.5 M134 166 L138.5 164 M132 172 L134.5 176.5 M126 172 L123 176.5 M124 166 L119.5 164" stroke="#0f172a" stroke-width="1.2"/>
        </g>
        </g>
      </svg>
    `;
  }

  function buildCompactAvatarSvg(uid) {
    return `
      <svg class="va-avatar-svg" viewBox="0 0 80 80" width="80" height="80" aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="${uid}-silver" x1="10%" y1="0%" x2="90%" y2="100%">
            <stop offset="0%" stop-color="#f8fafc"/>
            <stop offset="45%" stop-color="#cbd5e1"/>
            <stop offset="100%" stop-color="#475569"/>
          </linearGradient>
          <linearGradient id="${uid}-silver-dark" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#64748b"/>
            <stop offset="100%" stop-color="#1e293b"/>
          </linearGradient>
          <radialGradient id="${uid}-visor" cx="38%" cy="30%" r="70%">
            <stop offset="0%" stop-color="#1c273b"/>
            <stop offset="60%" stop-color="#0a101d"/>
            <stop offset="100%" stop-color="#03050b"/>
          </radialGradient>
        </defs>
        <line x1="67" y1="24" x2="68.5" y2="8.5" stroke="#cbd5e1" stroke-width="2.3" stroke-linecap="round"/>
        <circle cx="68.5" cy="8" r="2.7" fill="var(--va-robot-accent, #38bdf8)"/>
        <rect x="5" y="29" width="8" height="19" rx="4" fill="url(#${uid}-silver-dark)" stroke="#0f172a" stroke-width="1.2"/>
        <rect x="67" y="29" width="8" height="19" rx="4" fill="url(#${uid}-silver-dark)" stroke="#0f172a" stroke-width="1.2"/>
        <rect x="10" y="14" width="60" height="47" rx="21" fill="url(#${uid}-silver)" stroke="#0f172a" stroke-width="1.8"/>
        <path d="M12 29 C15 13, 65 13, 68 29 L63 29 C60 18, 20 18, 17 29 Z" fill="url(#${uid}-silver-dark)"/>
        <rect x="16" y="21" width="48" height="33" rx="14.5" fill="url(#${uid}-visor)" stroke="#475569" stroke-width="1.1"/>
        <path d="M22 25.5 Q32 22.5 44 24" fill="none" stroke="rgba(255,255,255,0.24)" stroke-width="1.6" stroke-linecap="round"/>
        <g class="va-face">
          <g class="va-eyes va-eyes-normal">
            <path d="M24 37 C25.5 30.5, 34 30.5, 35.5 37 C32.5 35, 27 35, 24 37 Z" fill="var(--va-robot-accent, #38bdf8)"/>
            <path d="M44.5 37 C46 30.5, 54.5 30.5, 56 37 C53 35, 47.5 35, 44.5 37 Z" fill="var(--va-robot-accent, #38bdf8)"/>
          </g>
          <g class="va-eyes va-eyes-wide">
            <circle cx="30" cy="35.5" r="4.1" fill="var(--va-robot-accent, #38bdf8)"/>
            <circle cx="50" cy="35.5" r="4.1" fill="var(--va-robot-accent, #38bdf8)"/>
          </g>
          <g class="va-eyes va-eyes-wink">
            <path d="M24 37 C25.5 30.5, 34 30.5, 35.5 37 C32.5 35, 27 35, 24 37 Z" fill="var(--va-robot-accent, #38bdf8)"/>
            <line x1="45" y1="36" x2="55" y2="36" stroke="var(--va-robot-accent, #38bdf8)" stroke-width="3.2" stroke-linecap="round"/>
          </g>
          <g class="va-eyes va-eyes-focused">
            <path d="M25 34 L34 38 L26 39 Z" fill="var(--va-robot-accent, #38bdf8)"/>
            <path d="M55 34 L46 38 L54 39 Z" fill="var(--va-robot-accent, #38bdf8)"/>
          </g>
          <g class="va-eyes va-eyes-sleep">
            <path d="M25 37 Q30 40 35 37" fill="none" stroke="var(--va-robot-accent, #38bdf8)" stroke-width="2.6" stroke-linecap="round"/>
            <path d="M45 37 Q50 40 55 37" fill="none" stroke="var(--va-robot-accent, #38bdf8)" stroke-width="2.6" stroke-linecap="round"/>
          </g>
          <g class="va-eyes va-eyes-think">
            <circle cx="30" cy="34" r="3" fill="var(--va-robot-accent, #38bdf8)"/>
            <circle cx="50" cy="34" r="3" fill="var(--va-robot-accent, #38bdf8)"/>
          </g>
          <path class="va-mouth va-mouth-smile" d="M33 44 Q40 48.5 47 44" fill="none" stroke="var(--va-robot-accent, #38bdf8)" stroke-width="2.8" stroke-linecap="round"/>
          <path class="va-mouth va-mouth-grin" d="M31 43 Q40 51.5 49 43 Z" fill="var(--va-robot-accent, #38bdf8)"/>
          <circle class="va-mouth va-mouth-o" cx="40" cy="45" r="2.8" fill="none" stroke="var(--va-robot-accent, #38bdf8)" stroke-width="2.5"/>
          <path class="va-mouth va-mouth-talk" d="M32 44 Q40 49 48 44 Q40 46 32 44 Z" fill="var(--va-robot-accent, #38bdf8)"/>
          <line class="va-mouth va-mouth-flat" x1="35" y1="45" x2="45" y2="45" stroke="var(--va-robot-accent, #38bdf8)" stroke-width="2.5" stroke-linecap="round"/>
        </g>
        <!-- Crisp double-V emblem below helmet -->
        <path d="M31 63 L40 76 L49 63 L44.5 63 L40 70.5 L35.5 63 Z" fill="url(#${uid}-silver)" stroke="#0f172a" stroke-width="1"/>
      </svg>
    `;
  }

  function createCharacter({ compact = false } = {}) {
    instanceCounter += 1;
    const uid = `va-m${instanceCounter}`;
    const el = document.createElement('div');
    el.className = compact ? 'va-char va-char-compact' : 'va-char';
    el.dataset.mood = 'Idle';
    el.dataset.facing = 'right';
    el.innerHTML = compact ? buildCompactAvatarSvg(uid) : buildFullRobotSvg(uid);

    // Subtle natural blinking when idle/happy/greeting
    let blinkTimer = 0;
    let blinkResetTimer = 0;
    const scheduleBlink = () => {
      if (compact) return;
      clearTimeout(blinkTimer);
      blinkTimer = window.setTimeout(() => {
        if (!el.isConnected) return;
        const m = el.dataset.mood;
        if (m === 'Idle' || m === 'Happy' || m === 'Greeting') {
          el.classList.add('is-blinking');
          blinkResetTimer = window.setTimeout(() => el.classList.remove('is-blinking'), 140);
        }
        scheduleBlink();
      }, 2800 + Math.random() * 3200);
    };
    scheduleBlink();

    return {
      el,
      setMood(mood) {
        el.dataset.mood = normalizeMood(mood);
      },
      getMood() {
        return el.dataset.mood || 'Idle';
      },
      setFacing(dir) {
        el.dataset.facing = dir === 'left' ? 'left' : 'right';
      },
      setMoving(moving) {
        el.classList.toggle('is-moving', Boolean(moving));
      },
      setGrabbed(grabbed) {
        el.classList.toggle('is-grabbed', Boolean(grabbed));
      },
      destroy() {
        clearTimeout(blinkTimer);
        clearTimeout(blinkResetTimer);
      }
    };
  }

  window.ValhanAssistantModules = window.ValhanAssistantModules || {};
  window.ValhanAssistantModules.character = { createCharacter, normalizeMood, SVG_NS };
})();
