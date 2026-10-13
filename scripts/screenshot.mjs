// Full-page screenshots at the two design widths, for checking against the design.
// Usage: npm run shots -- [url] [name]
// Example: npm run shots -- http://localhost:5173/privacy privacy
import { mkdir } from 'node:fs/promises'
import { chromium } from 'playwright'

const url = process.argv[2] ?? 'http://localhost:5173/'
const name = process.argv[3] ?? 'home'
const widths = [390, 1440]

await mkdir('.shots', { recursive: true })
const browser = await chromium.launch()

for (const width of widths) {
  const page = await browser.newPage({ viewport: { width, height: 900 } })
  await page.goto(url, { waitUntil: 'networkidle' })
  await page.evaluate(() => document.fonts.ready)
  const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth)
  const file = `.shots/${name}-${width}.png`
  await page.screenshot({ path: file, fullPage: true })
  const overflow = scrollWidth > width ? ` (horizontal overflow: ${scrollWidth}px)` : ''
  console.log(`${file}${overflow}`)
  await page.close()
}

await browser.close()
