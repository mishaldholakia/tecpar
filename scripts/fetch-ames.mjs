// Pulls the "2025 in Review: Highlights from NASA in Silicon Valley" article
// and writes structured JSON to src/data/ames-2025.json.
// Usage: npm run fetch:data
import { writeFile, mkdir } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const SOURCE =
  'https://www.nasa.gov/centers-and-facilities/ames/2025-in-review-highlights-from-nasa-in-silicon-valley/'
const OUT = resolve(dirname(fileURLToPath(import.meta.url)), '../src/data/ames-2025.json')

// Editorial grouping (the article itself is a flat list of 19 stories).
const CATEGORY_RULES = [
  ['exploration', /Supercomputers|VIPER|Artemis Astronauts|Heat Shield/i],
  ['science', /Early Solar System|Curiosity|Betelgeuse/i],
  ['aeronautics', /Wildfire|Remotely Piloted|Cargo Drones|Mixed Reality/i],
  ['technology', /Satellite Traffic|Satellite Swarms|Astrobee/i],
  ['biology', /Space-Fermented|Flies|Antibiotic|BioSentinel/i],
]

const ENTITIES = {
  '&amp;': '&', '&lt;': '<', '&gt;': '>', '&quot;': '"', '&#039;': "'", '&#8217;': '’',
  '&#8216;': '‘', '&#8220;': '“', '&#8221;': '”', '&#8211;': '–', '&#8212;': '—', '&nbsp;': ' ',
  '&#038;': '&',
}
const decode = (s) =>
  s
    .replace(/&#?\w+;/g, (m) => ENTITIES[m] ?? m)
    .replace(/\s+/g, ' ')
    .trim()
const strip = (html) => decode(html.replace(/<[^>]+>/g, ' '))
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

const res = await fetch(SOURCE, { headers: { 'user-agent': 'Mozilla/5.0 (discoveries-demo)' } })
if (!res.ok) throw new Error(`Fetch failed: ${res.status}`)
const html = await res.text()

const published = html.match(/"datePublished":"([^"]+)"/)?.[1] ?? '2025-12-18'
const ogImage = html.match(/property="og:image" content="([^"]+)"/)?.[1] ?? null
const parts = html.split(/<h2 [^>]*class="[^"]*hds-reference-section-heading[^"]*"[^>]*>/).slice(1)

const items = parts.map((chunk) => {
  const title = strip(chunk.slice(0, chunk.indexOf('</h2>')))
  const body = chunk.slice(chunk.indexOf('</h2>'))
  const imgTag = body.match(/<img[^>]+src="([^"]+)"[^>]*>/)
  let image = imgTag ? imgTag[1].replace(/\?.*$/, '') : null
  // Animated GIFs are several MB; swap in the article's static share image.
  if (image?.endsWith('.gif') && ogImage) image = ogImage
  const alt = imgTag ? decode(imgTag[0].match(/alt="([^"]*)"/)?.[1] ?? '') : ''
  const caption = strip(body.match(/class="hds-caption-text[^"]*">([\s\S]*?)<\/div>/)?.[1] ?? '')
  const credit = strip(body.match(/class="hds-credits">([\s\S]*?)<\/div>/)?.[1] ?? '')
  const paragraphs = [...body.matchAll(/<p class="wp-block-paragraph">([\s\S]*?)<\/p>/g)]
    .map((m) => strip(m[1]))
    .filter(Boolean)
  const link = body.match(/<p class="wp-block-paragraph">[\s\S]*?<a href="(https:\/\/www\.nasa\.gov[^"]+)"/)?.[1] ?? null
  const category = CATEGORY_RULES.find(([, re]) => re.test(title))?.[0] ?? 'exploration'
  return { id: slug(title), title, category, image, alt, caption, credit, summary: paragraphs.join(' '), link }
})

// The first story is a video in the article; use a still from the NASA Image Library instead.
const first = items[0]
if (first && !first.image) {
  first.image = 'https://images-assets.nasa.gov/image/KSC-20250724-PH-CSH02-0028/KSC-20250724-PH-CSH02-0028~medium.jpg'
  first.alt = 'Artemis II SLS rocket in the Vehicle Assembly Building high bay'
  first.caption = 'NASA’s Artemis II SLS rocket during integration in the Vehicle Assembly Building high bay at Kennedy Space Center, July 2025.'
  first.credit = 'NASA/KSC'
}

await mkdir(dirname(OUT), { recursive: true })
await writeFile(
  OUT,
  JSON.stringify({ source: SOURCE, published, fetchedAt: new Date().toISOString(), items }, null, 2) + '\n',
)
console.log(`Wrote ${items.length} stories to ${OUT}`)
