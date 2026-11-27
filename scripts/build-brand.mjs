// Generates favicons, touch / manifest icons, the structured-data logo and the Open Graph image
// from the approved MONOLITH v1.4 artwork (design/brand-v1.4/logo). No redrawing: the S symbol and
// the complete lockup are the registered raster sources, only scaled and placed on anthracite.
// Run: npm run assets:brand
import fs from 'node:fs/promises';
import sharp from 'sharp';

const LOGO = 'design/brand-v1.4/logo';
const INK = '#101214';
const symbol = `${LOGO}/stonava-symbol-final.png`; // 184×225, transparent
const lockup = `${LOGO}/stonava-logo-complete.png`; // complete lockup, transparent

async function icon(size, pad = 0.16, background = INK, radius = 0.16) {
  const inner = Math.round(size * (1 - pad * 2));
  const mark = await sharp(symbol).resize(inner, inner, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).toBuffer();
  const r = Math.round(size * radius);
  const bg = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}"><rect width="${size}" height="${size}" rx="${r}" fill="${background}"/></svg>`);
  return sharp(bg).composite([{ input: mark, gravity: 'center' }]).png({ compressionLevel: 9 }).toBuffer();
}

await fs.mkdir('public/brand', { recursive: true });
await fs.writeFile('public/brand/icon-192.png', await icon(192));
await fs.writeFile('public/brand/icon-512.png', await icon(512));
await fs.writeFile('public/apple-touch-icon.png', await icon(180, 0.14, INK, 0)); // iOS applies its own mask
await fs.writeFile('public/brand/stonava-mark-512.png', await sharp(symbol).resize(512, 512, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer());

// favicon.ico with embedded 48/32/16 PNGs (less padding so the S stays legible)
const sizes = [48, 32, 16];
const imgs = await Promise.all(sizes.map((s) => icon(s, 0.06, INK, 0.12)));
const header = Buffer.alloc(6 + 16 * imgs.length);
header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(imgs.length, 4);
let offset = header.length;
imgs.forEach((buf, i) => {
  const o = 6 + i * 16;
  header.writeUInt8(sizes[i], o); header.writeUInt8(sizes[i], o + 1); header.writeUInt8(0, o + 2); header.writeUInt8(0, o + 3);
  header.writeUInt16LE(1, o + 4); header.writeUInt16LE(32, o + 6); header.writeUInt32LE(buf.length, o + 8); header.writeUInt32LE(offset, o + 12);
  offset += buf.length;
});
await fs.writeFile('public/favicon.ico', Buffer.concat([header, ...imgs]));

// Open Graph 1200×630: graphite background, HERO photograph on the right, approved lockup on the left
const W = 1200, H = 630;
const stone = await sharp(Buffer.from(`<svg xmlns='http://www.w3.org/2000/svg' width='${W}' height='${H}'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0' stop-color='#1c2024'/><stop offset='.45' stop-color='#101214'/><stop offset='1' stop-color='#0d0f11'/></linearGradient><radialGradient id='k' cx='.24' cy='.45' r='.5'><stop offset='0' stop-color='#d3b184' stop-opacity='.09'/><stop offset='1' stop-color='#d3b184' stop-opacity='0'/></radialGradient></defs><rect width='100%' height='100%' fill='url(#g)'/><rect width='100%' height='100%' fill='url(#k)'/></svg>`)).png().toBuffer(); // graphite backdrop (v1.0.4)
const photo = await sharp('design/photos-v1.5/02-hero-compact-home.png').resize(820, H, { fit: 'cover', position: 'right' }).toBuffer();
const fade = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="820" height="${H}"><defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".45" stop-color="#fff" stop-opacity=".85"/><stop offset=".7" stop-color="#fff"/></linearGradient></defs><rect width="820" height="${H}" fill="url(#g)"/></svg>`);
const photoMasked = await sharp(photo).composite([{ input: fade, blend: 'dest-in' }]).png().toBuffer();
const logo = await sharp(lockup).resize({ width: 600 }).toBuffer();
await fs.mkdir('public/og', { recursive: true });
await sharp(stone)
  .composite([
    { input: photoMasked, left: W - 820, top: 0 },
    { input: logo, left: 56, top: Math.round(H / 2 - 120) },
  ])
  .jpeg({ quality: 84, mozjpeg: true })
  .toFile('public/og/stonava.jpg');

console.log('brand assets written');
