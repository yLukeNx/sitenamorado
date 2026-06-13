const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

fs.mkdirSync('img', { recursive: true });

const palettes = [
  [[251, 211, 233], [147, 51, 234], [88, 28, 135]],
  [[255, 228, 230], [244, 114, 182], [190, 24, 93]],
  [[233, 213, 255], [192, 132, 252], [126, 34, 206]],
  [[255, 245, 247], [251, 146, 60], [146, 64, 14]],
  [[253, 242, 248], [244, 114, 182], [88, 28, 135]],
  [[255, 237, 213], [251, 191, 36], [133, 77, 14]],
  [[245, 243, 255], [129, 140, 248], [67, 56, 202]],
  [[255, 251, 235], [244, 114, 182], [190, 24, 93]],
];

async function main() {
  for (let i = 0; i < palettes.length; i++) {
    const [base, mid, end] = palettes[i];
    const svg = `
      <svg xmlns="http://www.w3.org/2000/svg" width="900" height="1200" viewBox="0 0 900 1200">
        <defs>
          <linearGradient id="g" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stop-color="rgb(${base[0]},${base[1]},${base[2]})"/>
            <stop offset="100%" stop-color="rgb(${end[0]},${end[1]},${end[2]})"/>
          </linearGradient>
        </defs>
        <rect width="900" height="1200" fill="url(#g)"/>
        <circle cx="160" cy="190" r="140" fill="rgba(255,255,255,0.12)"/>
        <circle cx="710" cy="350" r="180" fill="rgba(255,255,255,0.08)"/>
        <circle cx="430" cy="860" r="220" fill="rgba(255,255,255,0.08)"/>
        <path d="M180 980 C260 820,380 800,470 940 S620 1120,710 950" fill="none" stroke="rgba(255,255,255,0.35)" stroke-width="8" stroke-linecap="round"/>
        <text x="450" y="585" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="62" fill="rgba(255,255,255,0.88)" font-weight="700">Love Story</text>
        <text x="450" y="650" text-anchor="middle" font-family="Segoe UI, Arial, sans-serif" font-size="28" fill="rgba(255,255,255,0.82)">Gabriel &amp; Laisa</text>
      </svg>`;

    await sharp(Buffer.from(svg)).jpeg({ quality: 92, progressive: true }).toFile(path.join('img', `foto${i + 1}.jpg`));
  }

  console.log('Generated 8 romantic placeholder images in /img');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
