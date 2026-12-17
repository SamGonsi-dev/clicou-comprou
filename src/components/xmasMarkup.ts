const REINDEER = (nose: string) =>
  `<path d="M-14 6l-4 20M-6 8l2 18M10 8l-2 18M16 4l6 20" stroke="#6B3A1E" stroke-width="4" stroke-linecap="round"/><ellipse rx="24" ry="12" fill="#A0632F"/><path d="M14 -6Q20 -18 24 -22" stroke="#A0632F" stroke-width="10" stroke-linecap="round"/><ellipse cx="30" cy="-24" rx="11" ry="7" fill="#A0632F"/><path d="M24 -30l-4 -14M20 -40l-6 -2M28 -30l2 -12M30 -38l5 -3" stroke="#6B3A1E" stroke-width="2.5" stroke-linecap="round" fill="none"/><circle cx="32" cy="-27" r="2" fill="#062319"/>${nose}<path d="M-24 -2l-6 -6" stroke="#A0632F" stroke-width="5" stroke-linecap="round"/><path d="M-4 -10Q2 0 -4 10" stroke="#E8333A" stroke-width="4" fill="none"/>`;

const NOSE_BROWN = '<circle cx="41" cy="-23" r="3.5" fill="#5A2F14"/>';
const NOSE_RED = '<circle cx="41" cy="-23" r="4.5" fill="#E8333A" style="filter:drop-shadow(0 0 4px #E8333A)"/>';

const SANTA_HAT =
  '<g transform="translate(160 0) scale(-1 1)"><path d="M44 16Q56 -16 98 -20Q128 -22 142 2L124 12Z" fill="#E8333A" stroke="#B81F2A" stroke-width="2" stroke-linejoin="round"/><rect x="34" y="8" width="96" height="17" rx="8.5" fill="#fff" transform="rotate(-5 82 16)"/><circle cx="142" cy="4" r="10" fill="#fff"/></g>';

export const SLEIGH_HTML = `<div class="in"><svg viewBox="0 -10 300 120">
<path d="M104 62L170 58M104 62L240 52" stroke="#6B3A1E" stroke-width="2" fill="none"/>
<g transform="translate(170 64)"><g class="rd">${REINDEER(NOSE_BROWN)}</g></g>
<g transform="translate(240 58)"><g class="rd rd2">${REINDEER(NOSE_RED)}</g></g>
<svg x="22" y="-6" width="72" height="84" viewBox="8 -24 144 176"><use href="#mini"/>${SANTA_HAT}</svg>
<path d="M8 50H96Q110 50 104 66L98 84H24Q8 84 10 66Z" fill="#E8333A" stroke="#B81F2A" stroke-width="2" stroke-linejoin="round"/>
<path d="M14 58H96" stroke="#FFC93C" stroke-width="3" stroke-linecap="round"/>
<path d="M30 84v10M88 84v10M4 94H104Q118 94 118 80" stroke="#FFC93C" stroke-width="4" fill="none" stroke-linecap="round"/>
</svg></div>`;

const TREE =
  '<g id="xtree"><rect x="-7" y="-16" width="14" height="18" rx="2" fill="#6B3A1E"/><path d="M0 -62L-50 -12H50Z" fill="#0B8F47"/><path d="M0 -90L-40 -44H40Z" fill="#16BC5C"/><path d="M0 -116L-30 -72H30Z" fill="#1FD566"/><path d="M-50 -12Q0 -2 50 -12M-40 -44Q0 -36 40 -44M-30 -72Q0 -66 30 -72" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".85"/><circle cx="-22" cy="-22" r="4.5" fill="#E8333A"/><circle cx="18" cy="-28" r="4.5" fill="#FFC93C"/><circle cx="-12" cy="-54" r="4" fill="#3FA9F5"/><circle cx="14" cy="-60" r="4" fill="#FF7AB8"/><circle cx="2" cy="-84" r="3.5" fill="#E8333A"/><path class="star" d="M0 -130l4 8 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1z" fill="#FFC93C"/></g>';

const GIFTS =
  '<g id="xgifts"><g><rect x="334" y="130" width="32" height="32" rx="3" fill="#E8333A"/><rect x="347" y="130" width="6" height="32" fill="#FFC93C"/><rect x="334" y="142" width="32" height="6" fill="#FFC93C"/><path d="M350 130q-12-12-14 0zM350 130q12-12 14 0z" fill="#FFC93C"/></g><g><rect x="364" y="142" width="28" height="22" rx="3" fill="#FFC93C"/><rect x="375" y="142" width="6" height="22" fill="#E8333A"/><path d="M378 142q-9-10-11 0zM378 142q9-10 11 0z" fill="#E8333A"/></g><g><rect x="312" y="146" width="22" height="18" rx="3" fill="#3FA9F5"/><rect x="320" y="146" width="5" height="18" fill="#fff"/></g><g><rect x="206" y="150" width="24" height="16" rx="3" fill="#FF7AB8"/><rect x="215" y="150" width="5" height="16" fill="#fff"/></g></g>';

const BASE = `<g id="xbase"><use href="#xtree" transform="translate(52 170)"/><use href="#xtree" transform="translate(112 162) scale(.68)"/><use href="#xtree" transform="translate(506 170) scale(1.05)"/><path d="M0 176C40 176 60 152 120 156S230 166 290 158S420 150 470 158S530 176 560 176V200H0Z" fill="#F2FBF6"/><g transform="translate(178 128) scale(1.1)"><g class="rd">${REINDEER(NOSE_RED)}</g></g><g transform="translate(440 126) scale(-1.1 1.1)"><g class="rd rd2">${REINDEER(NOSE_BROWN)}</g></g></g>`;

const MASCOT_IN_SCENE = `<svg x="230" y="48" width="96" height="112" viewBox="8 -24 144 176"><use href="#mini"/>${SANTA_HAT}</svg>`;

export const XMAS_LEFT = `<svg viewBox="0 0 560 184"><defs>${TREE}</defs>${BASE}${MASCOT_IN_SCENE}${GIFTS}</svg>`;
export const XMAS_RIGHT = `<svg viewBox="0 0 560 184"><use href="#xbase"/><use href="#xtree" transform="translate(278 166) scale(.8)"/><use href="#xgifts"/></svg>`;
