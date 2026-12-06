// Draws public/og-image.png, the picture chat apps and social sites show when
// someone pastes a link to the site (index.html names it in og:image).
//
// 1200 x 630 is the size those sites ask for. The text is drawn with fonts on
// this machine (Georgia, Segoe UI), so the PNG is committed and CI never
// redraws it. Rerun by hand after changing the design: node scripts/build-og-image.mjs

import { writeFileSync } from 'node:fs';
import { Resvg } from '@resvg/resvg-js';

const W = 1200;
const H = 630;
const NAVY = '#0b1120';
const GOLD = '#f5b83d';
const GREEN = '#4caf7d';
const RED = '#e0605a';

// The five squares of a shared Daily five result: four right, one wrong.
const squares = [GREEN, GREEN, RED, GREEN, GREEN]
  .map((fill, i) => `<rect x="${96 + i * 76}" y="470" width="60" height="60" rx="10" fill="${fill}"/>`)
  .join('');

const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}">
  <rect width="${W}" height="${H}" fill="${NAVY}"/>
  <rect x="24" y="24" width="${W - 48}" height="${H - 48}" rx="28" fill="none" stroke="${GOLD}" stroke-opacity="0.35" stroke-width="3"/>
  <!-- The K from favicon.svg, scaled up. -->
  <g transform="translate(820 150) scale(5)" fill="none" stroke="${GOLD}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round">
    <path d="M23 15v34"/>
    <path d="M43 15L23 34"/>
    <path d="M29 30l15 19"/>
  </g>
  <text x="92" y="250" font-family="Georgia, serif" font-weight="700" font-size="120" fill="#f8f4e8">Know-It-All</text>
  <text x="96" y="330" font-family="Segoe UI, Arial, sans-serif" font-size="42" fill="#c9cfdd">Daily trivia games. Flags, capitals,</text>
  <text x="96" y="386" font-family="Segoe UI, Arial, sans-serif" font-size="42" fill="#c9cfdd">films, music and the weekend quiz.</text>
  <!-- No address in the picture: the preview card prints the link's own. -->
  ${squares}
</svg>`;

const png = new Resvg(svg, { fitTo: { mode: 'width', value: W }, font: { loadSystemFonts: true } })
  .render()
  .asPng();
writeFileSync(new URL('../public/og-image.png', import.meta.url), png);
console.log(`Wrote public/og-image.png: ${W} x ${H}, ${(png.length / 1024).toFixed(0)} KB`);
