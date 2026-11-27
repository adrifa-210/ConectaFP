// SVG Icons and Corporate Illustrations for ConectaFP Prototype
// Brand Palette: Corporate Blue (#1F5FA8), Deep Navy (#14365F), Python Yellow (#FFD43B)

const RAW_ICONS = {
  search: `<svg class="ui-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="7.5"/><path d="m20 20-3.8-3.8"/></svg>`,
  clock: `<svg class="ui-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3.2 2"/></svg>`,
  building: `<svg class="ui-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 21h18"/><path d="M5 21V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v16"/><path d="M15 9h4a2 2 0 0 1 2 2v10"/><path d="M8.5 7.5h1M8.5 11.5h1M8.5 15.5h1M11.5 7.5h1M11.5 11.5h1M11.5 15.5h1"/></svg>`,
  graduation: `<svg class="ui-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10 12 5 2 10l10 5 10-5Z"/><path d="M6 12.5V17c0 1.7 2.7 3 6 3s6-1.3 6-3v-4.5"/><path d="M22 10v5"/></svg>`,
  calendar: `<svg class="ui-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="17" rx="2.5"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>`,
  mapPin: `<svg class="ui-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-6.5-5.7-6.5-11a6.5 6.5 0 1 1 13 0c0 5.3-6.5 11-6.5 11Z"/><circle cx="12" cy="10" r="2.3"/></svg>`,
  check: `<svg class="ui-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>`,
  checkCircle: `<svg class="ui-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9.5"/><path d="m8.5 12.3 2.3 2.3 4.8-4.8"/></svg>`,
  fileCheck: `<svg class="ui-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H7a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7Z"/><path d="M14 2v5h5"/><path d="m9.5 14.5 2 2 3.5-3.5"/></svg>`,
  briefcase: `<svg class="ui-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="7" width="18" height="13" rx="2.2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M3 12.5h18"/></svg>`,
  users: `<svg class="ui-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="3.5"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a3.5 3.5 0 0 1 0 6.75"/></svg>`,
  shield: `<svg class="ui-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"/><path d="m9 12 2 2 4-4"/></svg>`,
  plus: `<svg class="ui-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14M5 12h14"/></svg>`,
  award: `<svg class="ui-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8.5" r="5.5"/><path d="M8.5 13.5 7 22l5-2.5L17 22l-1.5-8.5"/></svg>`,
  download: `<svg class="ui-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M7 10l5 5 5-5"/><path d="M12 15V3"/></svg>`,
  user: `<svg class="ui-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 20a8 8 0 0 1 16 0"/></svg>`,
  chevronDown: `<svg class="ui-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m6 9 6 6 6-6"/></svg>`,
  sparkles: `<svg class="ui-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m12 3 1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3Z"/></svg>`,
  eye: `<svg class="ui-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.8-7 10-7 10 7 10 7-3.8 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>`,
  clipboard: `<svg class="ui-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M9 12h6M9 16h4"/></svg>`,
  close: `<svg class="ui-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6 6 18M6 6l12 12"/></svg>`,
  info: `<svg class="ui-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9.5"/><path d="M12 16v-4.5M12 8.2h.01"/></svg>`,
  help: `<svg class="ui-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9.5"/><path d="M9.4 9.5a2.6 2.6 0 0 1 5.1.8c0 1.8-2.5 2.2-2.5 3.7"/><path d="M12 17.2h.01"/></svg>`,
  arrowRight: `<svg class="ui-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`
};
const ICONS = RAW_ICONS;

const SVG_GRAPHICS = {
  heroNetwork: () => `
    <svg class="hero-svg-graphic" viewBox="0 0 280 155" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <rect x="8" y="8" width="264" height="139" rx="18" fill="rgba(255,255,255,0.08)" stroke="rgba(255,255,255,0.18)" stroke-width="1.2"/>
      <!-- Connection Arcs -->
      <path d="M68 54 C112 22, 168 22, 212 54" stroke="#FFD43B" stroke-width="2.4" stroke-dasharray="5 5" stroke-linecap="round"/>
      <path d="M68 54 C96 105, 118 118, 140 118" stroke="rgba(255,255,255,0.65)" stroke-width="2" stroke-linecap="round"/>
      <path d="M212 54 C184 105, 162 118, 140 118" stroke="rgba(255,255,255,0.65)" stroke-width="2" stroke-linecap="round"/>
      <!-- Center Interlocking Chain Badge -->
      <circle cx="140" cy="60" r="21" fill="#14365F" stroke="#FFD43B" stroke-width="2.5"/>
      <g transform="translate(122, 42) scale(0.32)">
        <g transform="rotate(-45 60 60)">
          <rect x="8" y="40" width="64" height="40" rx="20" stroke="#7CC0FF" stroke-width="11" fill="none"/>
          <rect x="48" y="40" width="64" height="40" rx="20" stroke="#FFD43B" stroke-width="11" fill="none"/>
        </g>
      </g>
      <!-- Node 1: Alumno -->
      <g transform="translate(26, 30)">
        <rect width="74" height="48" rx="12" fill="#FFFFFF" opacity="0.97"/>
        <circle cx="20" cy="24" r="10" fill="#EAF2FB"/>
        <path d="M20 19a3 3 0 1 1 0 6 3 3 0 0 1 0-6Zm-5 10a5 5 0 0 1 10 0" stroke="#1F5FA8" stroke-width="1.7" stroke-linecap="round"/>
        <text x="35" y="22" fill="#14365F" font-size="8.5" font-weight="800">Alumno</text>
        <text x="35" y="33" fill="#64748B" font-size="7" font-weight="600">Talento FP</text>
      </g>
      <!-- Node 2: Empresa -->
      <g transform="translate(180, 30)">
        <rect width="74" height="48" rx="12" fill="#FFFFFF" opacity="0.97"/>
        <circle cx="20" cy="24" r="10" fill="#FFF8D8"/>
        <rect x="15" y="19" width="10" height="10" rx="2" stroke="#14365F" stroke-width="1.6"/>
        <text x="35" y="22" fill="#14365F" font-size="8.5" font-weight="800">Empresa</text>
        <text x="35" y="33" fill="#64748B" font-size="7" font-weight="600">Prácticas</text>
      </g>
      <!-- Node 3: Instituto -->
      <g transform="translate(88, 96)">
        <rect width="104" height="40" rx="11" fill="#FFD43B"/>
        <circle cx="20" cy="20" r="10" fill="#14365F"/>
        <path d="m16 20 2.5 2.5 5-5" stroke="#FFD43B" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        <text x="36" y="18" fill="#14365F" font-size="8.5" font-weight="800">Centro FP</text>
        <text x="36" y="29" fill="#14365F" font-size="7" font-weight="700">FFEOE Verificada</text>
      </g>
    </svg>
  `,

  ffeoeSeal: (complete = true) => `
    <svg width="64" height="64" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg" style="flex-shrink:0;">
      <circle cx="32" cy="30" r="24" fill="${complete ? "#EAF2FB" : "#FFFBEB"}" stroke="${complete ? "#1F5FA8" : "#D97706"}" stroke-width="1.8" stroke-dasharray="3.5 3"/>
      <circle cx="32" cy="30" r="18" fill="${complete ? "#14365F" : "#92400E"}"/>
      <path d="m25.5 30 4.2 4.2 8.8-9" stroke="#FFD43B" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      <rect x="11" y="45" width="42" height="14" rx="7" fill="${complete ? "#FFD43B" : "#FDE68A"}" stroke="#FFFFFF" stroke-width="1.8"/>
      <text x="32" y="54.5" text-anchor="middle" fill="#14365F" font-size="7.5" font-weight="800" letter-spacing="0.5">${complete ? "FFEOE" : "PEND."}</text>
    </svg>
  `,

  cvDocument: () => `
    <svg width="52" height="58" viewBox="0 0 52 58" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="4" y="4" width="44" height="50" rx="8" fill="#FFFFFF" stroke="#1F5FA8" stroke-width="2"/>
      <path d="M34 4v11a3 3 0 0 0 3 3h11" fill="#EAF2FB" stroke="#1F5FA8" stroke-width="2" stroke-linejoin="round"/>
      <circle cx="17" cy="19" r="5" fill="#FFD43B" stroke="#14365F" stroke-width="1.5"/>
      <rect x="11" y="29" width="30" height="3.5" rx="1.7" fill="#1F5FA8"/>
      <rect x="11" y="36" width="24" height="3" rx="1.5" fill="#94A3B8"/>
      <rect x="11" y="42" width="28" height="3" rx="1.5" fill="#CBD5E1"/>
    </svg>
  `,

  progressRing: (percent) => {
    const r = 18;
    const circ = 2 * Math.PI * r;
    const offset = circ - (percent / 100) * circ;
    return `
      <svg width="46" height="46" viewBox="0 0 46 46" style="flex-shrink:0;">
        <circle cx="23" cy="23" r="${r}" fill="none" stroke="#E2E8F0" stroke-width="4.5"/>
        <circle cx="23" cy="23" r="${r}" fill="none" stroke="#1F5FA8" stroke-width="4.5"
          stroke-dasharray="${circ.toFixed(1)}" stroke-dashoffset="${offset.toFixed(1)}"
          stroke-linecap="round" transform="rotate(-90 23 23)"/>
        <text x="23" y="26" text-anchor="middle" fill="#14365F" font-size="10" font-weight="800">${percent}%</text>
      </svg>
    `;
  },

  companyEmblem: (initials) => `
    <svg width="42" height="42" viewBox="0 0 42 42" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="42" height="42" rx="10" fill="#14365F"/>
      <path d="M0 32 L42 18 L42 42 L0 42 Z" fill="#1F5FA8" opacity="0.65"/>
      <circle cx="33" cy="9" r="4" fill="#FFD43B"/>
      <text x="21" y="26" text-anchor="middle" fill="#FFFFFF" font-size="13.5" font-weight="800">${initials}</text>
    </svg>
  `,

  emptyState: () => `
    <svg width="130" height="96" viewBox="0 0 130 96" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="14" y="14" width="102" height="68" rx="14" fill="#EAF2FB" stroke="#C8DDF3" stroke-width="2"/>
      <circle cx="61" cy="46" r="18" fill="#FFFFFF" stroke="#1F5FA8" stroke-width="2.5"/>
      <path d="m74 59 12 12" stroke="#FFD43B" stroke-width="5" stroke-linecap="round"/>
      <path d="M55 46h12" stroke="#1F5FA8" stroke-width="2.5" stroke-linecap="round"/>
    </svg>
  `,

  instituteAutomationBanner: () => `
    <svg width="180" height="106" viewBox="0 0 180 106" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="12" y="12" width="110" height="82" rx="12" fill="#FFFFFF" stroke="#C8DDF3" stroke-width="2"/>
      <rect x="24" y="25" width="54" height="6" rx="3" fill="#1F5FA8"/>
      <rect x="24" y="37" width="84" height="4" rx="2" fill="#CBD5E1"/>
      <rect x="24" y="46" width="70" height="4" rx="2" fill="#CBD5E1"/>
      <rect x="24" y="61" width="24" height="18" rx="5" fill="#EAF2FB" stroke="#1F5FA8" stroke-width="1.3"/>
      <rect x="54" y="61" width="24" height="18" rx="5" fill="#FFF8D8" stroke="#F5DF86" stroke-width="1.3"/>
      <rect x="84" y="61" width="24" height="18" rx="5" fill="#ECFDF5" stroke="#A7F3D0" stroke-width="1.3"/>
      <circle cx="136" cy="54" r="28" fill="#14365F" stroke="#FFD43B" stroke-width="3"/>
      <path d="m125 54 7 7 15-16" stroke="#FFD43B" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
    </svg>
  `,

  aboutOriginGraphic: () => `
    <svg width="260" height="150" viewBox="0 0 260 150" fill="none" xmlns="http://www.w3.org/2000/svg" style="flex-shrink:0; max-width:100%;">
      <rect x="6" y="10" width="248" height="130" rx="16" fill="#F2F7FD" stroke="#C8DDF3" stroke-width="1.5"/>
      <!-- Bridge Arc -->
      <path d="M46 96 Q130 28 214 96" stroke="#1F5FA8" stroke-width="2.6" stroke-dasharray="5 4" stroke-linecap="round"/>
      <!-- Left Pillar: Centro FP -->
      <rect x="22" y="84" width="66" height="38" rx="9" fill="#FFFFFF" stroke="#C8DDF3" stroke-width="1.5"/>
      <circle cx="38" cy="103" r="8" fill="#EAF2FB"/>
      <path d="M38 98l5 2.5-5 2.5-5-2.5 5-2.5Z" fill="#1F5FA8"/>
      <text x="51" y="101" fill="#14365F" font-size="8" font-weight="800">Centros</text>
      <text x="51" y="111" fill="#64748B" font-size="7" font-weight="600">Talento FP</text>
      <!-- Right Pillar: Empresas -->
      <rect x="172" y="84" width="66" height="38" rx="9" fill="#FFFFFF" stroke="#C8DDF3" stroke-width="1.5"/>
      <circle cx="188" cy="103" r="8" fill="#FFF8D8"/>
      <rect x="184" y="99" width="8" height="8" rx="1.8" stroke="#14365F" stroke-width="1.5"/>
      <text x="201" y="101" fill="#14365F" font-size="8" font-weight="800">Empresas</text>
      <text x="201" y="111" fill="#64748B" font-size="7" font-weight="600">Pyme &amp; Tech</text>
      <!-- Top Center Hub: ConectaFP -->
      <rect x="88" y="28" width="84" height="34" rx="17" fill="#14365F"/>
      <circle cx="105" cy="45" r="7" fill="#FFD43B"/>
      <path d="m102 45 2 2 4-4" stroke="#14365F" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>
      <text x="117" y="48" fill="#FFFFFF" font-size="8.5" font-weight="800">ConectaFP</text>
      <!-- Bottom Tag -->
      <text x="130" y="132" text-anchor="middle" fill="#1F5FA8" font-size="7.5" font-weight="700">Conexión ágil · FFEOE automatizada</text>
    </svg>
  `
};
