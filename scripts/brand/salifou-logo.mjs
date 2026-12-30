// SALIFOU Code brand assets.
//
// Sources the owner's mark — scripts/brand/salifou-mark.png, a white zigzag
// ribbon on a black rounded tile — and rasterizes every Electron, web and
// mobile icon from it with sharp, plus the in-app logo mask the React
// component draws in the theme colour. Run with `bun run logo:generate` from
// the repository root; it rewrites the files in place. The OpenChamber
// generator (generate.mjs) owns the upstream cube drawings and is untouched.
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

const WHITE = '#F8FAFC';
const LIGHT_INK = '#0F172A';

const markBuf = fs.readFileSync(path.join(repo, 'scripts', 'brand', 'salifou-mark.png'));

const hex = (color) => ({
  r: parseInt(color.slice(1, 3), 16),
  g: parseInt(color.slice(3, 5), 16),
  b: parseInt(color.slice(5, 7), 16),
});

// The tile as the owner drew it (its own rounded corners), resized.
const tile = (size) => sharp(markBuf).resize(size, size, { kernel: 'lanczos3' }).png().toBuffer();

// Opaque black square with the mark centered inside at `scale`: no
// transparency anywhere (maskable icons, iOS, full-bleed surfaces).
const fullBleed = async (size, scale) => {
  const inner = Math.round(size * scale);
  const resized = await sharp(markBuf).resize(inner, inner, { kernel: 'lanczos3' }).png().toBuffer();
  return sharp({ create: { width: size, height: size, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 1 } } })
    .composite([{ input: resized, left: Math.round((size - inner) / 2), top: Math.round((size - inner) / 2) }])
    .png()
    .toBuffer();
};

// The zigzag keyed out of the tile: alpha follows luminance, the colour is
// the tint, so the mark works on any surface. Anti-aliased edge pixels keep
// a partial alpha, which keeps the strokes smooth at every size.
const keyed = async (tint, size) => {
  const { r, g, b } = hex(tint);
  const { data, info } = await sharp(markBuf)
    .resize(size, size, { kernel: 'lanczos3' })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  const out = Buffer.alloc(info.width * info.height * 4);
  for (let i = 0; i < data.length; i += 4) {
    const lum = 0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2];
    out[i] = r;
    out[i + 1] = g;
    out[i + 2] = b;
    out[i + 3] = Math.round((data[i + 3] * lum) / 255);
  }
  return sharp(out, { raw: { width: info.width, height: info.height, channels: 4 } }).png().toBuffer();
};

// Adaptive-icon foreground: the keyed mark centered inside the safe zone.
const adaptiveForeground = async (size) => {
  const scale = 0.68;
  const inner = Math.round(size * scale);
  const keyedMark = await keyed(WHITE, inner);
  return sharp({ create: { width: size, height: size, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } })
    .composite([{ input: keyedMark, left: Math.round((size - inner) / 2), top: Math.round((size - inner) / 2) }])
    .png()
    .toBuffer();
};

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

// An SVG that embeds a PNG: the mark is raster art, so the SVG surfaces
// (favicons, marketplace icon, install logos) carry the real pixels.
const svgOf = async (buffer, size) => Buffer.from(
  `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">`
  + `<image width="${size}" height="${size}" href="data:image/png;base64,${buffer.toString('base64')}"/></svg>`,
  'utf8',
);

const write = (relative, buffer) => {
  const file = path.join(repo, relative);
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, buffer);
  console.log(`wrote ${relative} (${buffer.length} bytes)`);
};

const electronIcons = 'packages/electron/resources/icons';
const webPublic = 'packages/web/public';
const mobileAssets = 'packages/mobile/assets';
const vscodeAssets = 'packages/vscode/assets';

const tile1024 = await tile(1024);
const tile512 = await tile(512);
const tileSvg512 = await svgOf(tile512, 512);

// Electron
write(`${electronIcons}/icon-win.svg`, tileSvg512);
write(`${electronIcons}/app-icon.svg`, tileSvg512);
write(`${electronIcons}/icon.png`, tile1024);
write(`${electronIcons}/app-icon.png`, tile512);
write(`${electronIcons}/icon.ico`, buildIco(await Promise.all(
  [16, 20, 24, 32, 48, 64, 128, 256].map(async (size) => ({ size, buffer: await tile(size) })),
)));

// Web favicon + PWA + apple-touch
write(`${webPublic}/favicon.svg`, tileSvg512);
write(`${webPublic}/apple-touch-icon.svg`, tileSvg512);
write(`${webPublic}/mask-icon.svg`, await svgOf(await keyed(WHITE, 512), 512));
write(`${webPublic}/favicon-16.png`, await tile(16));
write(`${webPublic}/favicon-32.png`, await tile(32));
write(`${webPublic}/favicon.png`, await tile(64));
for (const size of [120, 152, 167, 180]) {
  write(`${webPublic}/apple-touch-icon-${size}x${size}.png`, await tile(size));
}
write(`${webPublic}/apple-touch-icon.png`, await tile(180));
write(`${webPublic}/pwa-192.png`, await tile(192));
write(`${webPublic}/pwa-512.png`, await tile(512));
write(`${webPublic}/pwa-maskable-192.png`, await fullBleed(192, 0.88));
write(`${webPublic}/pwa-maskable-512.png`, await fullBleed(512, 0.88));

// Light/dark flat logos (PWA install logos): the keyed zigzag in ink/white.
const lightLogo = await keyed(LIGHT_INK, 512);
const darkLogo = await keyed(WHITE, 512);
write(`${webPublic}/logo-light-512x512.svg`, await svgOf(lightLogo, 512));
write(`${webPublic}/logo-dark-512x512.svg`, await svgOf(darkLogo, 512));
write(`${webPublic}/logo-light-192x192.png`, await keyed(LIGHT_INK, 192));
write(`${webPublic}/logo-dark-192x192.png`, await keyed(WHITE, 192));

// Mobile: full-bleed tile (opaque, for iOS and legacy launchers), the
// adaptive-icon pair (black background + keyed mark in the safe zone).
write(`${mobileAssets}/icon-only.png`, await fullBleed(1024, 1));
write(`${mobileAssets}/icon-background.png`, await sharp({
  create: { width: 1024, height: 1024, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 1 } },
}).png().toBuffer());
write(`${mobileAssets}/icon-foreground.png`, await adaptiveForeground(1024));
write('packages/mobile/ios/App/App/Assets.xcassets/AppIcon.appiconset/AppIcon-512@2x.png', await fullBleed(1024, 1));

// VS Code: the marketplace/extension icon (the titlebar and activity-bar
// glyph SVGs stay as they are until the mark gets a vector drawing).
write(`${vscodeAssets}/app-icon.png`, tile512);
write(`${vscodeAssets}/icon.svg`, tileSvg512);

// In-app logo: the keyed zigzag as a CSS mask (alpha = luminance). The
// component paints it with the theme colour, so the logo follows every theme.
write('packages/ui/src/components/ui/salifou-mark-mask.png', await keyed(WHITE, 512));

// README / docs logo badge: the tile at display size. The mark is an opaque
// tile, so one file reads on light and dark backgrounds alike.
write('docs/references/badges/salifou-logo.png', await tile(128));

// Preview sheet for approval
const preview = path.join(repo, '..', 'salifou-logo-preview.png');
const sheet = await sharp({
  create: { width: 1240, height: 420, channels: 4, background: { r: 245, g: 245, b: 240, alpha: 1 } },
})
  .composite([
    { input: await tile(320), left: 40, top: 50 },
    { input: await tile(96), left: 400, top: 170 },
    { input: await tile(48), left: 400, top: 80 },
    { input: await tile(32), left: 520, top: 80 },
    { input: await tile(16), left: 580, top: 80 },
    { input: await keyed(LIGHT_INK, 200), left: 680, top: 60 },
    { input: await sharp({ create: { width: 220, height: 300, channels: 4, background: { r: 15, g: 23, b: 42, alpha: 1 } } }).png().toBuffer(), left: 960, top: 60 },
    { input: await keyed(WHITE, 200), left: 970, top: 110 },
  ])
  .png()
  .toBuffer();
fs.writeFileSync(preview, sheet);
console.log(`wrote preview: ${preview}`);