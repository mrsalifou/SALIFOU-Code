// SALIFOU Code brand assets.
//
// Draws the SALIFOU Code mark: a dark ink tile with a white "H" and a teal
// chevron crossbar (a terminal prompt between the pillars). Run with
// `bun run logo:generate` from the repository root. It rewrites the Electron
// and web icon files in place; the OpenChamber generator (generate.mjs) owns
// the upstream cube drawings and is left untouched.
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

const INK_TOP = '#0B1220';
const INK_BOTTOM = '#1E2A44';
const WHITE = '#F8FAFC';
const TEAL = '#2DD4BF';

const svgRoot = (inner) => `<svg xmlns="http://www.w3.org/2000/svg" width="1024" height="1024" viewBox="0 0 1024 1024">${inner}</svg>`;

const tileBackground = (fullBleed) => `<defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="${INK_TOP}"/>
      <stop offset="1" stop-color="${INK_BOTTOM}"/>
    </linearGradient>
  </defs>
  ${fullBleed
    ? `<rect width="1024" height="1024" fill="url(#bg)"/>`
    : `<rect x="48" y="48" width="928" height="928" rx="210" fill="url(#bg)"/>`}`;

// The release mark: two white pillars with a teal chevron between them.
const detailedMark = (bar = WHITE, chevron = TEAL) => `  <rect x="286" y="268" width="104" height="488" rx="28" fill="${bar}"/>
  <rect x="634" y="268" width="104" height="488" rx="28" fill="${bar}"/>
  <path d="M 448 424 L 574 512 L 448 600" fill="none" stroke="${chevron}" stroke-width="64" stroke-linecap="round" stroke-linejoin="round"/>`;

// The small-size mark: heavier pillars and a solid teal crossbar, readable at
// 16-48 px where the chevron's stroke would disappear.
const simpleMark = (bar = WHITE, crossbar = TEAL) => `  <rect x="278" y="260" width="120" height="504" rx="24" fill="${bar}"/>
  <rect x="626" y="260" width="120" height="504" rx="24" fill="${bar}"/>
  <rect x="398" y="472" width="228" height="80" rx="16" fill="${crossbar}"/>`;

const tileSvg = ({ fullBleed = false, detailed = true, bar = WHITE, chevron = TEAL } = {}) =>
  svgRoot(`${tileBackground(fullBleed)}\n${detailed ? detailedMark(bar, chevron) : simpleMark(bar, chevron)}`);

// The flat monochrome mark for light/dark logo files (no tile).
const monoSvg = (mark) => svgRoot(mark);

const raster = async (svg, size) => sharp(Buffer.from(svg))
  .resize(size, size, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
  .png()
  .toBuffer();

// PNG-compressed ICO container (Vista+ Windows reads these directly).
const buildIco = (entries) => {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(entries.length, 4);
  let offset = 6 + entries.length * 16;
  const directories = [];
  const data = [];
  for (const { size, buffer } of entries) {
    const entry = Buffer.alloc(16);
    const dim = size >= 256 ? 0 : size;
    entry.writeUInt8(dim, 0);
    entry.writeUInt8(dim, 1);
    entry.writeUInt8(0, 2);
    entry.writeUInt8(0, 3);
    entry.writeUInt16LE(1, 4);
    entry.writeUInt16LE(32, 6);
    entry.writeUInt32LE(buffer.length, 8);
    entry.writeUInt32LE(offset, 12);
    offset += buffer.length;
    directories.push(entry);
    data.push(buffer);
  }
  return Buffer.concat([header, ...directories, ...data]);
};

const write = (relative, buffer) => {
  const file = path.join(repo, relative);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, buffer);
  console.log(`wrote ${relative} (${buffer.length} bytes)`);
};

const electronIcons = 'packages/electron/resources/icons';
const webPublic = 'packages/web/public';

const detailedTile = tileSvg({ detailed: true });
const simpleTile = tileSvg({ detailed: false });
const fullBleedDetailed = tileSvg({ fullBleed: true, detailed: true });

// Electron
write(`${electronIcons}/icon-win.svg`, Buffer.from(detailedTile, 'utf8'));
write(`${electronIcons}/app-icon.svg`, Buffer.from(detailedTile, 'utf8'));
write(`${electronIcons}/icon.png`, await raster(detailedTile, 1024));
write(`${electronIcons}/app-icon.png`, await raster(detailedTile, 512));
write(`${electronIcons}/icon.ico`, buildIco(await Promise.all(
  [16, 20, 24, 32, 48].map(async (size) => ({ size, buffer: await raster(simpleTile, size) }))
    .concat([64, 128, 256].map(async (size) => ({ size, buffer: await raster(detailedTile, size)}))),
)));

// Web favicon + PWA + apple-touch
write(`${webPublic}/favicon.svg`, Buffer.from(detailedTile, 'utf8'));
write(`${webPublic}/apple-touch-icon.svg`, Buffer.from(detailedTile, 'utf8'));
write(`${webPublic}/favicon-16.png`, await raster(simpleTile, 16));
write(`${webPublic}/favicon-32.png`, await raster(simpleTile, 32));
write(`${webPublic}/favicon.png`, await raster(simpleTile, 64));
for (const size of [120, 152, 167, 180]) {
  write(`${webPublic}/apple-touch-icon-${size}x${size}.png`, await raster(simpleTile, size));
}
write(`${webPublic}/apple-touch-icon.png`, await raster(simpleTile, 180));
write(`${webPublic}/pwa-192.png`, await raster(detailedTile, 192));
write(`${webPublic}/pwa-512.png`, await raster(detailedTile, 512));
write(`${webPublic}/pwa-maskable-192.png`, await raster(fullBleedDetailed, 192));
write(`${webPublic}/pwa-maskable-512.png`, await raster(fullBleedDetailed, 512));

// Light/dark flat logos (PWA install logos)
const lightLogo = monoSvg(detailedMark('#0F172A', TEAL));
const darkLogo = monoSvg(detailedMark(WHITE, TEAL));
write(`${webPublic}/logo-light-512x512.svg`, Buffer.from(lightLogo, 'utf8'));
write(`${webPublic}/logo-dark-512x512.svg`, Buffer.from(darkLogo, 'utf8'));
write(`${webPublic}/logo-light-192x192.png`, await raster(lightLogo, 192));
write(`${webPublic}/logo-dark-192x192.png`, await raster(darkLogo, 192));

// Preview sheet for approval
const preview = path.join(repo, '..', 'hinovers-logo-preview.png');
const sheet = await sharp({
  create: { width: 1240, height: 420, channels: 4, background: { r: 245, g: 245, b: 240, alpha: 1 } },
})
  .composite([
    { input: await raster(detailedTile, 320), left: 40, top: 50 },
    { input: await raster(simpleTile, 96), left: 400, top: 170 },
    { input: await raster(simpleTile, 48), left: 400, top: 80 },
    { input: await raster(simpleTile, 32), left: 520, top: 80 },
    { input: await raster(simpleTile, 16), left: 580, top: 80 },
    { input: await raster(lightLogo, 200), left: 680, top: 60 },
    { input: await sharp({ create: { width: 220, height: 300, channels: 4, background: { r: 15, g: 23, b: 42, alpha: 1 } } }).png().toBuffer(), left: 960, top: 60 },
    { input: await raster(darkLogo, 200), left: 970, top: 110 },
  ])
  .png()
  .toBuffer();
fs.writeFileSync(preview, sheet);
console.log(`wrote preview: ${preview}`);