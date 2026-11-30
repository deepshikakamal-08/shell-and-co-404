// Shell & Co. — hand-drawn SVG art used on several pages (Shelly, shells, scene props).
// Kept as strings so every page draws the same character without image files.

export const SHELLY = `<svg class="shelly" viewBox="0 0 230 160" aria-hidden="true" focusable="false">
  <g class="sh-legs-b">
    <path d="M118 128c8 10 20 14 30 12M106 132c4 10 12 16 22 16" stroke="#3a2427" stroke-width="9" stroke-linecap="round" fill="none"/>
    <path d="M118 128c8 10 20 14 30 12M106 132c4 10 12 16 22 16" stroke="#e8705c" stroke-width="4" stroke-linecap="round" fill="none"/>
  </g>
  <g class="sh-shell">
    <path d="M178 44 222 14c4-2 7 1 5 5l-23 44z" fill="#f7dc9a" stroke="#3a2427" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M196 36l10 10M208 27l8 8" stroke="#c93a54" stroke-width="4" stroke-linecap="round"/>
    <path d="M100 118C86 84 104 42 144 34c38-6 66 22 62 56-4 30-32 46-62 44-18-1-36-6-44-16z" fill="#f7dc9a" stroke="#3a2427" stroke-width="4.5" stroke-linejoin="round"/>
    <path d="M150 94a8 8 0 1 0-8-10 16 16 0 1 0 24-4 26 26 0 1 0-36 26 38 38 0 0 0 48 12" stroke="#c93a54" stroke-width="5" fill="none" stroke-linecap="round"/>
    <path d="M118 52c8-8 18-12 30-12" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".6" fill="none"/>
    <circle cx="186" cy="62" r="3" fill="#c93a54"/><circle cx="194" cy="84" r="2.6" fill="#c93a54"/><circle cx="178" cy="112" r="2.6" fill="#c93a54"/>
  </g>
  <g class="sh-legs-a">
    <path d="M78 126c-6 10-16 16-28 16M92 130c-2 10-8 18-18 20" stroke="#3a2427" stroke-width="9" stroke-linecap="round" fill="none"/>
    <path d="M78 126c-6 10-16 16-28 16M92 130c-2 10-8 18-18 20" stroke="#e8705c" stroke-width="4" stroke-linecap="round" fill="none"/>
  </g>
  <g class="sh-head">
    <g class="sh-stalk-l"><path d="M74 96 62 58" stroke="#3a2427" stroke-width="10" stroke-linecap="round"/><path d="M74 96 62 58" stroke="#e8705c" stroke-width="4" stroke-linecap="round"/><circle cx="61" cy="52" r="10" fill="#fff" stroke="#3a2427" stroke-width="3.5"/><circle class="sh-eye" cx="58.5" cy="53.5" r="4.8" fill="#3a2427"/><circle cx="57" cy="51.4" r="1.5" fill="#fff"/></g>
    <g class="sh-stalk-r"><path d="M92 94 98 56" stroke="#3a2427" stroke-width="10" stroke-linecap="round"/><path d="M92 94 98 56" stroke="#e8705c" stroke-width="4" stroke-linecap="round"/><circle cx="99" cy="50" r="10" fill="#fff" stroke="#3a2427" stroke-width="3.5"/><circle class="sh-eye" cx="96.5" cy="51.5" r="4.8" fill="#3a2427"/><circle cx="95" cy="49.4" r="1.5" fill="#fff"/></g>
    <path d="M52 118c0-18 16-28 34-28s30 10 30 26c0 10-12 16-32 16s-32-4-32-14z" fill="#f08068" stroke="#3a2427" stroke-width="4.5" stroke-linejoin="round"/>
    <circle cx="66" cy="112" r="5.5" fill="#f9b0b4" opacity=".85"/><circle cx="100" cy="110" r="5.5" fill="#f9b0b4" opacity=".85"/>
    <path d="M77 113q6 7 13 0" stroke="#3a2427" stroke-width="3.2" fill="none" stroke-linecap="round"/>
    <path d="M70 94c2-12 24-14 28-2z" fill="#b12a45" stroke="#3a2427" stroke-width="3.2" stroke-linejoin="round"/>
    <path d="M66 95q16-5 34-1" stroke="#3a2427" stroke-width="4.5" stroke-linecap="round" fill="none"/>
    <circle cx="84" cy="86" r="2.8" fill="#f4d77a" stroke="#3a2427" stroke-width="1.4"/>
  </g>
  <g class="sh-claw">
    <path d="M58 116c-10 0-18-4-22-10" stroke="#3a2427" stroke-width="11" stroke-linecap="round" fill="none"/>
    <path d="M58 116c-10 0-18-4-22-10" stroke="#e8705c" stroke-width="5" stroke-linecap="round" fill="none"/>
    <g class="sh-letter">
      <rect x="4" y="66" width="44" height="30" rx="3" fill="#fffaf0" stroke="#3a2427" stroke-width="3" transform="rotate(-14 26 81)"/>
      <path d="m8 72 18 12 20-14" stroke="#c93a54" stroke-width="2.2" fill="none" transform="rotate(-14 26 81)"/>
      <rect x="34" y="68" width="9" height="11" fill="#cddff1" stroke="#2c5786" stroke-width="1.2" transform="rotate(-14 26 81)"/>
    </g>
    <path d="M24 108c-4-12 6-22 18-18 8 3 8 12 2 16l-6-6-4 10c-4 2-8 1-10-2z" fill="#f08068" stroke="#3a2427" stroke-width="4" stroke-linejoin="round"/>
  </g>
</svg>`;

const O = "#3a2427";
// Delivery shells: each one is a real page. 100 x 90 boxes.
export const SHELLS = {
  scallop: (c = "#f6b89a", s = "#c93a54") => `<svg viewBox="0 0 100 90" aria-hidden="true" focusable="false"><path d="M50 80 14 44C10 24 26 8 50 6c24 2 40 18 36 38z" fill="${c}" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><path d="M50 78V12M50 78 30 16M50 78 70 16M50 78 17 32M50 78 83 32" stroke="${s}" stroke-width="3" stroke-linecap="round" opacity=".75"/><path d="M38 76h24l-4 10H42z" fill="${c}" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><path d="M28 18q10-8 22-9" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".6" fill="none"/></svg>`,
  conch: (c = "#f4a9a5", s = "#b12a45") => `<svg viewBox="0 0 100 90" aria-hidden="true" focusable="false"><path d="M20 70C10 50 22 26 46 22l44-16-14 40c0 22-22 38-42 36-6 0-11-4-14-12z" fill="${c}" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><path d="M52 24l8 12M66 18l8 12M78 12l6 10" stroke="${s}" stroke-width="3.4" stroke-linecap="round"/><path d="M26 66c8 4 20 2 26-8 4-8 0-16-8-16" fill="#7a4248" stroke="${O}" stroke-width="3" stroke-linejoin="round"/><path d="M30 34q8-6 16-8" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".6" fill="none"/></svg>`,
  cowrie: (c = "#f6dc9b", s = "#b5652a") => `<svg viewBox="0 0 100 90" aria-hidden="true" focusable="false"><ellipse cx="50" cy="46" rx="38" ry="30" fill="${c}" stroke="${O}" stroke-width="4"/><g fill="${s}" opacity=".75"><circle cx="32" cy="32" r="3"/><circle cx="46" cy="24" r="2.6"/><circle cx="62" cy="28" r="3"/><circle cx="72" cy="40" r="2.4"/><circle cx="28" cy="46" r="2.4"/></g><path d="M18 56q32 14 64 0" stroke="${O}" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M28 58v6M38 61v6M50 62v6M62 61v6M72 58v6" stroke="${O}" stroke-width="2.4" stroke-linecap="round"/><path d="M28 26q10-8 22-8" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".6" fill="none"/></svg>`,
  nautilus: (c = "#fbeedd", s = "#c93a54") => `<svg viewBox="0 0 100 90" aria-hidden="true" focusable="false"><circle cx="54" cy="46" r="36" fill="${c}" stroke="${O}" stroke-width="4"/><path d="M54 46a6 6 0 1 0-6-6 12 12 0 1 0 18-4 20 20 0 1 0-28 22 30 30 0 0 0 40-2" stroke="${s}" stroke-width="3.6" fill="none" stroke-linecap="round"/><path d="M60 12l-4 14M78 22l-10 10M88 42H74" stroke="${s}" stroke-width="3" stroke-linecap="round" opacity=".7"/><path d="M18 46c-6 0-8 10-2 14l12 4" fill="#7a4248" stroke="${O}" stroke-width="3" stroke-linejoin="round"/></svg>`,
  bottle: (c = "#a8d8c8") => `<svg viewBox="0 0 100 90" aria-hidden="true" focusable="false"><g transform="rotate(-24 50 45)"><rect x="40" y="6" width="18" height="12" rx="3" fill="#c98a5a" stroke="${O}" stroke-width="3.5"/><path d="M42 18h14v8c12 4 18 12 18 24v26c0 6-4 10-10 10H34c-6 0-10-4-10-10V50c0-12 6-20 18-24z" fill="${c}" fill-opacity=".85" stroke="${O}" stroke-width="4" stroke-linejoin="round"/><rect x="34" y="44" width="30" height="26" rx="2" fill="#fffaf0" stroke="${O}" stroke-width="2.4" transform="rotate(8 49 57)"/><path d="M39 52h18M39 58h14M39 64h16" stroke="#c93a54" stroke-width="2" stroke-linecap="round" transform="rotate(8 49 57)"/><path d="M30 52q0-10 8-16" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".7" fill="none"/></g></svg>`,
};

// The empty old shell with its "moved out" sign, for the beach scene.
export const OLD_SHELL = `<svg viewBox="0 0 260 170" aria-hidden="true" focusable="false">
  <ellipse cx="120" cy="150" rx="110" ry="14" fill="#c9a96a" opacity=".35"/>
  <path d="M40 140C20 110 34 64 84 50l130-36c8-2 12 4 8 10l-34 58c4 44-40 76-100 72-22-2-40-6-48-14z" fill="#fbeedd" stroke="${O}" stroke-width="5" stroke-linejoin="round"/>
  <path d="M104 46l18 26M136 36l16 26M166 28l14 24M194 20l10 20" stroke="#c93a54" stroke-width="5" stroke-linecap="round"/>
  <path d="M48 138c18 10 52 10 70-6 14-14 12-36-6-44-20-8-48 0-60 18-8 12-10 24-4 32z" fill="#6e3a42" stroke="${O}" stroke-width="4.5" stroke-linejoin="round"/>
  <path d="M60 128c12 6 34 4 44-6" stroke="#4a2228" stroke-width="5" stroke-linecap="round" fill="none"/>
  <path d="M70 62q20-12 44-16" stroke="#fff" stroke-width="6" stroke-linecap="round" opacity=".6" fill="none"/>
</svg>`;

export const SIGN = `<svg viewBox="0 0 120 130" aria-hidden="true" focusable="false">
  <rect x="54" y="40" width="10" height="88" rx="3" fill="#b98258" stroke="${O}" stroke-width="3.5"/>
  <g transform="rotate(-6 60 40)">
    <rect x="6" y="10" width="108" height="56" rx="6" fill="#e9c28e" stroke="${O}" stroke-width="4"/>
    <path d="M14 26h92M14 50h92" stroke="#c99a62" stroke-width="2" opacity=".6"/>
    <text x="60" y="34" text-anchor="middle" font-family="Poppins, sans-serif" font-weight="500" font-size="15" letter-spacing="1.5" fill="#b12a45">No. 404</text>
    <text x="60" y="54" text-anchor="middle" font-family="Lora, serif" font-style="italic" font-size="14" fill="${O}">moved out</text>
  </g>
</svg>`;

export const STARFISH = `<svg viewBox="0 0 60 60" aria-hidden="true" focusable="false"><path d="M30 4l7 17 18 2-14 12 5 18-16-10-16 10 5-18L5 23l18-2z" fill="#f4a07a" stroke="${O}" stroke-width="3.5" stroke-linejoin="round"/><g fill="#fde3c8"><circle cx="30" cy="16" r="1.8"/><circle cx="44" cy="27" r="1.6"/><circle cx="16" cy="27" r="1.6"/><circle cx="23" cy="44" r="1.6"/><circle cx="38" cy="44" r="1.6"/></g></svg>`;
