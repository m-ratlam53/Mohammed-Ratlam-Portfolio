// Turns the raw files in /screenshots into the web-ready images in /public/work.
// Run with: npm run images
import { mkdirSync } from 'node:fs'
import sharp from 'sharp'
import { projects } from '../src/data.js'

const src = (n) => `screenshots/${n}.png`
const out = (n) => `public/work/${n}.webp`

// Blurs private areas (x, y, width, height) so they can't be read or scanned.
async function redact(file, areas) {
  const patches = await Promise.all(
    areas.map(async ([left, top, width, height]) => ({
      input: await sharp(
        // Shrink to a handful of pixels first: a plain blur can be reversed.
        await sharp(file).extract({ left, top, width, height }).resize(6, 4, { fit: 'fill' }).png().toBuffer(),
      ).resize(width, height, { fit: 'fill', kernel: 'cubic' }).png().toBuffer(),
      left,
      top,
    })),
  )
  return sharp(file).composite(patches).png().toBuffer()
}

const payment = await redact(src('tameem-payment'), [
  [296, 292, 276, 36], // phone number
  [1100, 344, 182, 182], // live UPI QR code
])

const jobs = [
  ...['tameem-desktop', 'tameem-shop', 'tameem-product', 'badshah-desktop', 'badshah-products', 'spendwise-desktop', 'nexevent-desktop'].map(
    (n) => sharp(src(n)).resize(1600).webp({ quality: 82 }).toFile(out(n)),
  ),
  ...['tameem-mobile', 'badshah-mobile', 'nexevent-mobile'].map((n) => sharp(src(n)).resize(600).webp({ quality: 82 }).toFile(out(n))),
  // Trim the strip of browser chrome along the top edge.
  sharp(payment).extract({ left: 0, top: 10, width: 1890, height: 869 }).webp({ quality: 84 }).toFile(out('tameem-payment')),
  sharp(src('spendwise-chart')).extract({ left: 0, top: 6, width: 1918, height: 874 }).webp({ quality: 84 }).toFile(out('spendwise-chart')),
  sharp(src('spendwise-home')).extract({ left: 0, top: 6, width: 1894, height: 870 }).webp({ quality: 84 }).toFile(out('spendwise-home')),
  sharp(src('nexevent-signup')).extract({ left: 390, top: 150, width: 2100, height: 1160 }).resize(1600).webp({ quality: 82 }).toFile(out('nexevent-signup')),
  sharp(src('nexevent-dashboard')).extract({ left: 0, top: 5, width: 1890, height: 870 }).webp({ quality: 84 }).toFile(out('nexevent-dashboard')),
  sharp(src('nexevent-AI-poster')).extract({ left: 265, top: 5, width: 1360, height: 816 }).webp({ quality: 84 }).toFile(out('nexevent-poster')),
  sharp(src('cargolink-user')).extract({ left: 0, top: 4, width: 1890, height: 868 }).webp({ quality: 84 }).toFile(out('cargolink-booking')),
  sharp(src('cargolink-landingPage')).extract({ left: 0, top: 4, width: 1890, height: 830 }).webp({ quality: 84 }).toFile(out('cargolink-home')),
  sharp(src('cargolink-driver')).extract({ left: 0, top: 7, width: 1885, height: 868 }).webp({ quality: 84 }).toFile(out('cargolink-driver')),
  sharp(src('cargolink-mobile')).extract({ left: 0, top: 5, width: 342, height: 742 }).webp({ quality: 88 }).toFile(out('cargolink-mobile')),
  // 16:10 faces for the 3D stack in the hero.
  sharp(src('tameem-shop')).resize(1280, 800).webp({ quality: 82 }).toFile(out('face-tameem')),
  sharp(src('cargolink-user')).extract({ left: 0, top: 4, width: 1388, height: 868 }).resize(1280, 800).webp({ quality: 82 }).toFile(out('face-cargolink')),
  sharp(src('nexevent-desktop')).resize(1280, 800).webp({ quality: 82 }).toFile(out('face-nexevent')),
  sharp(src('badshah-products')).resize(1280, 800).webp({ quality: 82 }).toFile(out('face-badshah')),
  sharp(src('spendwise-chart')).extract({ left: 240, top: 6, width: 1440, height: 874 }).resize(1280, 800, { fit: 'cover' }).webp({ quality: 82 }).toFile(out('face-spendwise')),
]
await Promise.all(jobs)

// Link preview images: each project's cover on its own colour.
mkdirSync('public/og', { recursive: true })
for (const p of projects) {
  const cover = await sharp(`public${p.cover.src}`).resize(1040, 560, { fit: 'cover', position: 'left top' }).png().toBuffer()
  const round = Buffer.from('<svg width="1040" height="560"><rect width="1040" height="600" rx="18"/></svg>')
  const card = await sharp(cover).composite([{ input: round, blend: 'dest-in' }]).png().toBuffer()
  await sharp({ create: { width: 1200, height: 630, channels: 3, background: p.color } })
    .composite([{ input: card, left: 80, top: 70 }])
    .jpeg({ quality: 86 })
    .toFile(`public/og/${p.slug}.jpg`)
}
console.log(`${jobs.length} images written to public/work`)
