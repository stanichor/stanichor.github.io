// Run from the repository root after a Jekyll build, then rebuild. Requires sharp.
// Commit the manifest and previews so GitHub Pages needs no custom plugins.
const fs = require('node:fs');
const path = require('node:path');
const sharp = require('sharp');
const crypto = require('node:crypto');
const output = 'assets/previews';
const manifest = '_data/image_sizes.json';
const previous = fs.existsSync(manifest) ? JSON.parse(fs.readFileSync(manifest)) : {};
const images = {};
const urls = new Set();
for (const dir of fs.readdirSync('_site')) {
  const page = path.join('_site', dir, 'index.html');
  if (!fs.existsSync(page)) continue;
  for (const [, url] of fs.readFileSync(page, 'utf8').matchAll(/<img\b[^>]*?\bsrc="(\/assets\/images\/[^"?]+)[^"]*"/g)) {
    urls.add(url);
  }
}

async function prepare(url) {
  const file = decodeURIComponent(url.slice(1));
  const source = fs.readFileSync(file);
  const hash = crypto.createHash('sha256').update(source).digest('hex').slice(0, 16);
  const old = previous[url];
  if (old?.hash === hash && old.sizes.every(w => fs.existsSync(`${output}/${hash}-${w}.webp`))) return old;
  const {width, height, format, pages} = await sharp(source, {density: 96}).metadata();
  const entry = {width, height, hash, sizes: []};
  // The programming-language picker replaces its own source after page load.
  if (pages > 1 || !['png','jpeg'].includes(format) || source.length < 90000 ||
      file.includes('/prog-lang-gender/')) return entry;
  const photo = file.includes('/visualized-') || format === 'jpeg';
  let limit = source.length;
  for (const target of [Math.min(width, 1800), 800]) {
    if (target === 800 && width < 1050) continue;
    const pipeline = sharp(source);
    if (target < width) pipeline.resize({width: target});
    const preview = await pipeline.webp(photo ? {quality: 90, smartSubsample: true} : {lossless: true, effort: 3}).toBuffer();
    if (preview.length >= limit * .85) continue;
    fs.writeFileSync(`${output}/${hash}-${target}.webp`, preview);
    entry.sizes.unshift(target);
    limit = preview.length;
  }
  return entry;
}

(async () => {
  fs.mkdirSync(output, {recursive: true});
  for (const url of [...urls].sort()) images[url] = await prepare(url);
  fs.writeFileSync(manifest, JSON.stringify(images, null, 2) + '\n');
  console.log(urls.size, 'images,', Object.values(images).flatMap(i => i.sizes).length, 'previews');
})();
