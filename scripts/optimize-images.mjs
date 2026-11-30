// Generates responsive WebP files in public/images from the STONAVA Photos v1.5 originals
// (design/photos-v1.5, PNG, not deployed). Only the photographs used on the page are built.
// Run: npm run assets:images
import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const SRC = 'design/photos-v1.5';
const OUT = 'public/images';
const PHOTO = [1200, 800, 480];

const jobs = [
  // HERO: owner's 'Hero 2' (2026-11-30; same 1672×941 frame as v1.5 #02, which it replaces — see docs/ASSET-INVENTORY.md).
  // New file names (home-v2) so browsers that cached the old photo for 30 days fetch the new one.
  { src: '02b-hero-2.png', out: 'hero/home-v2', widths: [1672, 1280, 960, 640], quality: 76 },
  // HERO mobile: right part (house + lit windows), used below 650px via <picture>
  { src: '02b-hero-2.png', out: 'hero/home-v2-mobile', widths: [800, 560], quality: 74, extract: { left: 720, top: 0, width: 952, height: 941 } },
  // Header/footer lockup: downscaled copy of the approved v1.4 artwork (no changes) for small displays
  { src: '../brand-v1.4/logo/stonava-header.png', out: '../stonava/logo/stonava-header', widths: [400], quality: 90 },
  // About
  { src: '09-laminate-installation.png', out: 'about/laminate', widths: PHOTO },
  // Services
  { src: '03-masonry-and-roof-frame.png', out: 'services/construction', widths: PHOTO },
  { src: '12-apartment-work-in-progress.png', out: 'services/renovation', widths: PHOTO },
  { src: '15-apartment-living-room.png', out: 'services/finishing', widths: PHOTO },
  // Work details gallery
  { src: '08-floor-tiles.png', out: 'work/floor-tiles', widths: PHOTO },
  { src: '18-bathroom-shower.png', out: 'work/bathroom', widths: PHOTO },
  { src: '07-clinker-cladding.png', out: 'work/clinker', widths: PHOTO },
  { src: '16-kitchen-charcoal.png', out: 'work/kitchen', widths: PHOTO },
  { src: '05-roof-installation.png', out: 'work/roof', widths: PHOTO },
  { src: '04-facade-renovation.png', out: 'work/facade', widths: PHOTO },
];

for (const job of jobs) {
  const input = path.join(SRC, job.src);
  await fs.mkdir(path.dirname(path.join(OUT, job.out)), { recursive: true });
  for (const w of job.widths) {
    const file = path.join(OUT, `${job.out}-${w}.webp`);
    const info = await (job.extract ? sharp(input).extract(job.extract) : sharp(input))
      .resize({ width: w, withoutEnlargement: true })
      .webp({ quality: job.quality ?? 74, effort: 6 })
      .toFile(file);
    console.log(file, `${info.width}x${info.height}`, `${(info.size / 1024).toFixed(0)} KB`);
  }
}
