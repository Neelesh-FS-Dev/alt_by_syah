// Browser QA for the built site. Start the preview server first (npm run preview).
//
//   npm run qa                    Chromium (system Google Chrome, or CHROME_PATH)
//   BROWSER=firefox npm run qa    Firefox (Playwright build; npx playwright-core install firefox)
//   BROWSER=webkit npm run qa     WebKit (Playwright build; npx playwright-core install webkit)
//
// Screenshots and results.json are written to qa-output/ (git-ignored).
const path = require('path')
const fs = require('fs')
const { chromium, firefox, webkit } = require('playwright-core')

const BASE = process.env.QA_BASE || 'http://localhost:4173'
const OUT = path.resolve(process.env.QA_OUT || path.join(__dirname, '..', 'qa-output'))
const BROWSER = (process.env.BROWSER || 'chromium').toLowerCase()
fs.mkdirSync(OUT, { recursive: true })

const results = []
const check = (name, ok, detail = '') => {
  results.push({ name, ok: !!ok, detail: String(detail) })
  console.log(`${ok ? 'PASS' : 'FAIL'} ${name}${detail ? ' ' + detail : ''}`)
}

async function launch() {
  if (BROWSER === 'firefox') return firefox.launch({ headless: true })
  if (BROWSER === 'webkit') return webkit.launch({ headless: true })
  return chromium.launch({
    executablePath: process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
    headless: true,
  })
}

const tag = (name) => (BROWSER === 'chromium' ? name : `${BROWSER}-${name}`)

;(async () => {
  const browser = await launch()
  console.log(`browser: ${BROWSER} ${browser.version()}`)

  // 1. Layout at the brief's widths: no horizontal overflow, no broken images, no runtime errors
  for (const width of [320, 360, 390, 430, 768, 820, 1024, 1280, 1440, 1920, 2560]) {
    const page = await browser.newPage({ viewport: { width, height: 900 } })
    const errors = []
    page.on('pageerror', (e) => errors.push(e.message))
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()))
    await page.goto(`${BASE}/`, { waitUntil: 'networkidle' })
    const metrics = await page.evaluate(() => ({
      sw: document.documentElement.scrollWidth,
      cw: document.documentElement.clientWidth,
      broken: [...document.images].filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.src),
    }))
    check(`no horizontal overflow @${width}`, metrics.sw <= metrics.cw, `(${metrics.sw} vs ${metrics.cw})`)
    check(`no broken images @${width}`, metrics.broken.length === 0, metrics.broken.join(', '))
    check(`no runtime errors @${width}`, errors.length === 0, errors.join(' | '))
    if ([390, 768, 1024, 1440].includes(width)) {
      await page.screenshot({ path: path.join(OUT, tag(`home-${width}-top.png`)) })
    }
    await page.close()
  }

  // 2. Desktop scroll states (25/50/75/100%) for visual review
  {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
    await page.goto(`${BASE}/`, { waitUntil: 'networkidle' })
    const total = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight)
    for (const p of [0.25, 0.5, 0.75, 1]) {
      await page.evaluate((y) => window.scrollTo(0, y), total * p)
      await page.waitForTimeout(900)
      await page.screenshot({ path: path.join(OUT, tag(`home-1440-${Math.round(p * 100)}.png`)) })
    }
    check('scroll sequence captured', true, `total scroll ${total}px`)
    await page.close()
  }

  // 3. Keyboard: the skip link is the first focusable element in the DOM, and its target exists.
  // Safari on macOS skips links on Tab by default, so the Tab-key check runs only where Tab reaches links.
  {
    const page = await browser.newPage({ viewport: { width: 1280, height: 860 } })
    await page.goto(`${BASE}/`, { waitUntil: 'networkidle' })
    const firstFocusable = await page.evaluate(() =>
      document.querySelector('a[href], button, input, select, textarea, [tabindex]:not([tabindex="-1"])')?.className)
    check('keyboard: skip link is first focusable in DOM order', firstFocusable === 'skip-link', firstFocusable)
    if (BROWSER !== 'webkit') {
      await page.keyboard.press('Tab')
      const focused = await page.evaluate(() => document.activeElement && document.activeElement.className)
      check('keyboard: first Tab stop is the skip link', focused === 'skip-link', focused)
    }
    check('keyboard: skip link target exists', (await page.locator('#main').count()) === 1)
    await page.close()
  }

  // 4. Mobile navigation: open, focus, Escape, focus return, scroll lock
  {
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } })
    await page.goto(`${BASE}/`, { waitUntil: 'networkidle' })
    const toggle = page.locator('.menu-toggle')
    check('mobile menu button visible', await toggle.isVisible())
    await toggle.click()
    await page.waitForTimeout(300)
    check('mobile dialog opens', await page.evaluate(() => document.getElementById('mobile-menu').open))
    check('scroll lock class applied', await page.evaluate(() => document.documentElement.classList.contains('menu-open')))
    await page.keyboard.press('Escape')
    await page.waitForTimeout(300)
    check('Escape closes mobile menu', await page.evaluate(() => !document.getElementById('mobile-menu').open))
    check('focus returns to menu button', await page.evaluate(() => document.activeElement?.classList.contains('menu-toggle')))
    await page.screenshot({ path: path.join(OUT, tag('mobile-menu-closed-390.png')) })
    await toggle.click()
    await page.waitForTimeout(300)
    await page.screenshot({ path: path.join(OUT, tag('mobile-menu-open-390.png')) })
    await page.close()
  }

  // 5. Gallery lightbox: open, arrow navigation, Escape
  {
    const page = await browser.newPage({ viewport: { width: 1280, height: 860 } })
    await page.goto(`${BASE}/gallery`, { waitUntil: 'networkidle' })
    await page.locator('.gallery__tile').first().click()
    await page.waitForTimeout(200)
    const caption1 = await page.locator('.lightbox figcaption').innerText()
    await page.keyboard.press('ArrowRight')
    await page.waitForTimeout(150)
    const caption2 = await page.locator('.lightbox figcaption').innerText()
    check('lightbox opens with caption', /1 of/i.test(caption1), caption1)
    check('lightbox arrow key advances', caption1 !== caption2, `${caption1} -> ${caption2}`)
    await page.keyboard.press('Escape')
    await page.waitForTimeout(150)
    check('Escape closes lightbox', await page.evaluate(() => !document.querySelector('.lightbox').open))
    await page.screenshot({ path: path.join(OUT, tag('gallery-1280.png')) })
    await page.close()
  }

  // 6. Atelier tabs: click and arrow keys update selection
  {
    const page = await browser.newPage({ viewport: { width: 1280, height: 860 } })
    await page.goto(`${BASE}/#atelier`, { waitUntil: 'networkidle' })
    await page.waitForTimeout(400)
    await page.locator('#tab-fire').click()
    const sel = await page.evaluate(() => document.querySelector('[aria-selected="true"]').id)
    check('atelier tab click', sel === 'tab-fire', sel)
    await page.keyboard.press('ArrowRight')
    const sel2 = await page.evaluate(() => document.activeElement.id)
    check('atelier arrow key moves focus', sel2 === 'tab-plates', sel2)
    await page.close()
  }

  // 7. Routes, titles and the visit page's contact links
  {
    const page = await browser.newPage({ viewport: { width: 1280, height: 860 } })
    await page.goto(`${BASE}/visit`, { waitUntil: 'networkidle' })
    check('visit route title', (await page.title()).startsWith('Visit'), await page.title())
    const tel = await page.locator('a[href^="tel:"]').first().getAttribute('href')
    check('visit tel link', tel === 'tel:+919664009640', tel)
    await page.goto(`${BASE}/gallery`, { waitUntil: 'networkidle' })
    check('gallery route title', (await page.title()).startsWith('Gallery'), await page.title())
    await page.goto(`${BASE}/`, { waitUntil: 'networkidle' })
    check('home route title', (await page.title()).startsWith('ALT BY SYAH'), await page.title())
    await page.goto(`${BASE}/no-such-page`, { waitUntil: 'networkidle' })
    check('unknown route falls back to home', (await page.locator('.chapter--threshold').count()) === 1)
    await page.close()
  }

  // 8. Reduced motion: no pin, no autoplay, no runtime errors
  {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 860 }, reducedMotion: 'reduce' })
    const page = await ctx.newPage()
    const errors = []
    page.on('pageerror', (e) => errors.push(e.message))
    await page.goto(`${BASE}/`, { waitUntil: 'networkidle' })
    check('reduced motion: hero not pinned', !(await page.evaluate(() => !!document.querySelector('.pin-spacer'))))
    check('reduced motion: video not autoplaying', !(await page.evaluate(() => {
      const v = document.querySelector('.fire__video video')
      return v ? !v.paused : false
    })))
    await page.screenshot({ path: path.join(OUT, tag('home-reduced-1280.png')) })
    check('reduced motion runtime errors', errors.length === 0, errors.join(' | '))
    await ctx.close()
  }

  // 9. Desktop motion: hero pinned, fire loop plays on screen and pauses when hidden
  {
    const page = await browser.newPage({ viewport: { width: 1440, height: 900 } })
    await page.goto(`${BASE}/`, { waitUntil: 'networkidle' })
    check('desktop hero is pinned for scrubbing', await page.evaluate(() => !!document.querySelector('.pin-spacer')))
    await page.evaluate(() => document.getElementById('fire').scrollIntoView())
    await page.waitForTimeout(800)
    check('fire video plays when on screen', await page.evaluate(() => !document.querySelector('.fire__video video').paused))
    // Simulate the tab being hidden and then shown again
    await page.evaluate(() => {
      Object.defineProperty(document, 'hidden', { configurable: true, get: () => true })
      document.dispatchEvent(new Event('visibilitychange'))
    })
    await page.waitForTimeout(200)
    check('fire video pauses when tab is hidden', await page.evaluate(() => document.querySelector('.fire__video video').paused))
    await page.evaluate(() => {
      Object.defineProperty(document, 'hidden', { configurable: true, get: () => false })
      document.dispatchEvent(new Event('visibilitychange'))
    })
    await page.waitForTimeout(400)
    check('fire video resumes when tab is shown again', await page.evaluate(() => !document.querySelector('.fire__video video').paused))
    await page.close()
  }

  // 10. Orientation change: landscape phone has no overflow and keeps the drawer
  {
    const page = await browser.newPage({ viewport: { width: 844, height: 390 } })
    const errors = []
    page.on('pageerror', (e) => errors.push(e.message))
    await page.goto(`${BASE}/`, { waitUntil: 'networkidle' })
    const m = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth }))
    check('landscape phone: no horizontal overflow', m.sw <= m.cw, `(${m.sw} vs ${m.cw})`)
    await page.setViewportSize({ width: 390, height: 844 })
    await page.waitForTimeout(400)
    const m2 = await page.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth }))
    check('portrait after rotation: no horizontal overflow', m2.sw <= m2.cw, `(${m2.sw} vs ${m2.cw})`)
    check('orientation change: no runtime errors', errors.length === 0, errors.join(' | '))
    await page.close()
  }

  // 11. Repeated navigation: DOM size and video count stay flat (leak check)
  {
    const page = await browser.newPage({ viewport: { width: 1280, height: 860 } })
    await page.goto(`${BASE}/`, { waitUntil: 'networkidle' })
    const sample = () => page.evaluate(() => ({
      nodes: document.querySelectorAll('*').length,
      pins: document.querySelectorAll('.pin-spacer').length,
      videos: document.querySelectorAll('video').length,
    }))
    const before = await sample()
    for (let i = 0; i < 5; i++) {
      await page.evaluate(() => (window.history.pushState({}, '', '/visit'), window.dispatchEvent(new PopStateEvent('popstate'))))
      await page.waitForTimeout(250)
      await page.evaluate(() => (window.history.pushState({}, '', '/'), window.dispatchEvent(new PopStateEvent('popstate'))))
      await page.waitForTimeout(350)
    }
    const after = await sample()
    check('repeated navigation: no pin-spacer leak', after.pins <= before.pins, `${before.pins} -> ${after.pins}`)
    check('repeated navigation: DOM node count stable', Math.abs(after.nodes - before.nodes) < 40, `${before.nodes} -> ${after.nodes}`)
    check('repeated navigation: video count stable', after.videos === before.videos, `${before.videos} -> ${after.videos}`)
    await page.close()
  }

  // 12. Automated accessibility scan (axe-core, WCAG 2.2 AA tags) on each route and open state
  {
    const axeSource = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8')
    const scan = async (page, label) => {
      await page.addScriptTag({ content: axeSource })
      const res = await page.evaluate(async () => {
        const r = await window.axe.run(document, { runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21aa', 'wcag22aa'] } })
        return r.violations.map((v) => `${v.id} (${v.impact}, ${v.nodes.length} nodes)`)
      })
      check(`axe: ${label} has no WCAG AA violations`, res.length === 0, res.join('; '))
    }
    const page = await browser.newPage({ viewport: { width: 1280, height: 860 } })
    await page.goto(`${BASE}/`, { waitUntil: 'networkidle' })
    await page.waitForTimeout(500)
    await scan(page, 'home')
    await page.goto(`${BASE}/visit`, { waitUntil: 'networkidle' })
    await scan(page, 'visit')
    await page.goto(`${BASE}/gallery`, { waitUntil: 'networkidle' })
    await scan(page, 'gallery')
    await page.locator('.gallery__tile').first().click()
    await page.waitForTimeout(200)
    await scan(page, 'lightbox open')
    await page.keyboard.press('Escape')
    await page.close()
    const mobile = await browser.newPage({ viewport: { width: 390, height: 844 } })
    await mobile.goto(`${BASE}/`, { waitUntil: 'networkidle' })
    await mobile.locator('.menu-toggle').click()
    await mobile.waitForTimeout(300)
    await scan(mobile, 'mobile menu open')
    await mobile.close()
  }

  // 13. Memory (Chromium only): JS heap after repeated route changes, after a forced GC
  if (BROWSER === 'chromium') {
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 860 } })
    const page = await ctx.newPage()
    await page.goto(`${BASE}/`, { waitUntil: 'networkidle' })
    const cdp = await ctx.newCDPSession(page)
    await cdp.send('Performance.enable')
    const heap = async () => {
      await cdp.send('HeapProfiler.collectGarbage')
      const { metrics } = await cdp.send('Performance.getMetrics')
      return Math.round(metrics.find((m) => m.name === 'JSHeapUsedSize').value / 1024 / 1024 * 10) / 10
    }
    const go = (p) => page.evaluate((to) => { history.pushState({}, '', to); dispatchEvent(new PopStateEvent('popstate')) }, p)
    await page.waitForTimeout(500)
    const h0 = await heap()
    for (let i = 0; i < 10; i++) {
      await go('/visit'); await page.waitForTimeout(250)
      await go('/gallery'); await page.waitForTimeout(250)
      await go('/'); await page.waitForTimeout(350)
    }
    const h1 = await heap()
    const growth = Math.round((h1 - h0) * 10) / 10
    check('memory: JS heap growth after 10 route cycles under 10 MB', growth < 10, `${h0} MB -> ${h1} MB (${growth >= 0 ? '+' : ''}${growth} MB)`)
    fs.writeFileSync(path.join(OUT, 'memory.json'), JSON.stringify({ before_MB: h0, after_MB: h1, growth_MB: growth, cycles: 10 }, null, 2))
    await ctx.close()
  }

  await browser.close()
  const failed = results.filter((r) => !r.ok)
  console.log(`\n${results.length - failed.length}/${results.length} checks passed (${BROWSER})`)
  fs.writeFileSync(path.join(OUT, tag('results.json')), JSON.stringify(results, null, 2))
  process.exitCode = failed.length ? 1 : 0
})().catch((e) => {
  console.error('QA crashed:', e)
  process.exit(1)
})
