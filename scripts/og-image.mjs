// Builds public/og-image.png (1200 x 630): logo, tagline and the phone mockup.
// Usage: node scripts/og-image.mjs
import { mkdir, writeFile } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'
import path from 'node:path'
import { chromium } from 'playwright'

const root = process.cwd()
const font = (file) => pathToFileURL(path.join(root, 'node_modules/@fontsource-variable', file)).href

const html = `<!doctype html>
<html><head><meta charset="utf-8"><style>
@font-face { font-family: Fraunces; font-weight: 100 900; src: url(${font('fraunces/files/fraunces-latin-opsz-normal.woff2')}); }
@font-face { font-family: 'DM Sans'; font-weight: 100 1000; src: url(${font('dm-sans/files/dm-sans-latin-opsz-normal.woff2')}); }
* { box-sizing: border-box; margin: 0; }
body { width: 1200px; height: 630px; overflow: hidden; background: #FBF8F2; color: #14211B; font-family: 'DM Sans', sans-serif; font-optical-sizing: auto; }
.wrap { position: relative; height: 100%; padding: 72px 80px; }
.logo { display: flex; align-items: center; gap: 14px; font-weight: 700; font-size: 44px; letter-spacing: -0.02em; }
.eyebrow { margin-top: 52px; display: flex; align-items: center; gap: 12px; color: #1E5A43; font-weight: 700; font-size: 22px; letter-spacing: 0.08em; text-transform: uppercase; }
.dot { width: 12px; height: 12px; border-radius: 50%; background: #F2A93B; }
h1 { margin-top: 18px; max-width: 13.5ch; font-family: Fraunces, serif; font-weight: 700; font-size: 66px; line-height: 1.04; letter-spacing: -0.015em; }
p { margin-top: 24px; font-size: 28px; color: #3E4943; }
.backdrop { position: absolute; right: 60px; top: 110px; width: 380px; height: 460px; border-radius: 36px; background: #E3EFE8; }
.phone { position: absolute; right: 130px; top: 70px; width: 270px; height: 520px; padding: 10px; border-radius: 42px; background: #14211B; box-shadow: 0 24px 48px rgba(20,33,27,.24); }
.screen { height: 100%; padding: 22px 18px; border-radius: 33px; background: #fff; display: flex; flex-direction: column; gap: 13px; font-size: 16px; line-height: 1.35; }
.status { display: flex; justify-content: space-between; color: #5C6660; font-size: 14px; }
.hub { align-self: flex-start; display: inline-flex; align-items: center; gap: 7px; padding: 6px 12px; border-radius: 999px; background: #E3EFE8; color: #1E5A43; font-weight: 700; font-size: 14px; }
.hub i { width: 8px; height: 8px; border-radius: 50%; background: #1E5A43; }
.meta { color: #5C6660; font-size: 14px; }
.q { font-weight: 700; font-size: 19px; }
.opt { padding: 9px 12px; border: 1px solid #E4DED2; border-radius: 10px; }
.opt.on { border: 2px solid #1E5A43; background: #E3EFE8; font-weight: 700; }
.foot { margin-top: auto; display: flex; justify-content: space-between; align-items: center; color: #5C6660; font-size: 14px; }
.next { padding: 8px 18px; border-radius: 8px; background: #1E5A43; color: #fff; font-weight: 700; font-size: 16px; }
</style></head><body><div class="wrap">
<div class="logo"><svg width="52" height="52" viewBox="0 0 28 28"><g fill="none" stroke="#1E5A43" stroke-width="1.5"><rect x="2.75" y="17.75" width="4" height="7.5" rx="1"/><rect x="8.75" y="13.75" width="4" height="11.5" rx="1"/><rect x="14.75" y="9.75" width="4" height="15.5" rx="1"/><rect x="20.75" y="5.75" width="4" height="19.5" rx="1"/></g><circle cx="22.75" cy="2.4" r="2.2" fill="#F2A93B"/></svg>akada</div>
<div class="eyebrow"><span class="dot"></span>Zero bars. Full class.</div>
<h1>The school LMS that runs without internet.</h1>
<p>The offline LMS for Nigerian schools.</p>
<div class="backdrop"></div>
<div class="phone"><div class="screen">
<div class="status"><span>No service</span><svg width="20" height="17" viewBox="0 0 14 12"><path d="M1 4.2a8.5 8.5 0 0 1 12 0M3.2 6.5a5.4 5.4 0 0 1 7.6 0M5.4 8.8a2.3 2.3 0 0 1 3.2 0" fill="none" stroke="#1E5A43" stroke-width="1.6" stroke-linecap="round"/><circle cx="7" cy="10.6" r="1" fill="#1E5A43"/></svg></div>
<div class="hub"><i></i>Connected to Akada Hub</div>
<div class="meta">Mathematics · SS2 · Q12 of 40</div>
<div class="q">If 3x − 7 = 11, what is the value of x?</div>
<div class="opt">A. 4</div><div class="opt on">B. 6</div><div class="opt">C. 18</div><div class="opt">D. 3</div>
<div class="foot"><span>18:42 left</span><span class="next">Next</span></div>
</div></div>
</div></body></html>`

await mkdir('.shots', { recursive: true })
const source = path.join(root, '.shots', 'og-image.html')
await writeFile(source, html)

const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } })
await page.goto(pathToFileURL(source).href, { waitUntil: 'networkidle' })
await page.evaluate(() => document.fonts.ready)
await page.screenshot({ path: 'public/og-image.png' })
await browser.close()
console.log('public/og-image.png')
