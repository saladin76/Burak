import sharp from 'sharp';
import { writeFile } from 'node:fs/promises';

/*
 * App icons and email logos, generated from the brand artwork named in
 * `lib/site-config.ts` (`SITE_CONFIG.logo`). Run after changing the logo:
 *   node scripts/build-brand-icons.mjs
 */
const MARK = 'public/brand/burak-logo.svg';
const EMAIL_LOGOS = {
  'public/brand/burak-logo.png': 'public/brand/burak-logo.svg',
  'public/brand/burak-logo-tr.png': 'public/brand/burak-logo-tr.svg',
};

// Centre the transparent mark with a safe inset, without redrawing it.
async function icon(size) {
  const inset = Math.round(size * 0.07);
  return sharp(MARK, { density: 600 })
    .trim()
    .resize(size - inset * 2, size - inset * 2, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .extend({ top: inset, bottom: inset, left: inset, right: inset, background: { r: 0, g: 0, b: 0, alpha: 0 } })
    .png()
    .toBuffer();
}

const full = await icon(512);
await writeFile('app/icon.png', full);
await writeFile('public/brand/burak-site-icon.png', full);
await writeFile('app/apple-icon.png', await icon(180));

// favicon.ico: a single 256px PNG entry.
const png = await icon(256);
const head = Buffer.alloc(22);
head.writeUInt16LE(1, 2); head.writeUInt16LE(1, 4); head.writeUInt16LE(1, 10); head.writeUInt16LE(32, 12);
head.writeUInt32LE(png.length, 14); head.writeUInt32LE(22, 18);
await writeFile('app/favicon.ico', Buffer.concat([head, png]));

// Email clients do not render SVG, so emails use PNG copies of the wordmarks.
for (const [out, src] of Object.entries(EMAIL_LOGOS)) {
  await sharp(src, { density: 600 }).trim().resize({ width: 440 }).png().toFile(out);
}
console.log('Brand icons and email logos generated.');
