// Copies the chosen Canva conference photos (day 1 + day 2) into the site, resized to max 2400px.
// The originals in source-assets are only READ, never modified.
// Run: node scripts/add-canva-conference.mjs
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const SRC = process.env.SOURCE_ASSETS || 'C:/mohammed/mohammed-portfolio/source-assets';
const base = path.join(SRC, 'ملف الأعمال', 'تغطية الفعاليات والحفلات', 'مؤتمر كانفا');
const out = 'src/content/projects/08-canva-conference/images';
// Order on the site: day 1 first (first photo = cover), then day 2
const photos = [
  ...['1473', '1563', '1556', '1663', '1307', '1481', '1478', '1435', '1455', '1575'].map((n) => ['اليوم الاول', `DSC_${n}.jpg`]),
  ...['1963', '2094', '2258', '2401', '2225', '2275', '2367', '2123', '2207', '2307'].map((n) => ['اليوم الثاني', `DSC_${n}.jpg`]),
];

fs.mkdirSync(out, { recursive: true });
for (const [i, [day, f]] of photos.entries()) {
  await sharp(path.join(base, day, f)).rotate().resize({ width: 2400, height: 2400, fit: 'inside', withoutEnlargement: true }).jpeg({ quality: 84, mozjpeg: true }).toFile(path.join(out, `${String(i + 1).padStart(2, '0')}.jpg`));
}
console.log(`✓ 08-canva-conference: ${photos.length} photos`);
