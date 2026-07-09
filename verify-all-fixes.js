const { chromium } = require('playwright');
(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1600, height: 1000 } });
  const errors = [];
  page.on('console', (msg) => { if (msg.type() === 'error') errors.push(msg.text()); });
  page.on('pageerror', (err) => errors.push(String(err)));

  await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });
  await page.waitForTimeout(800);

  // Confirm Recently Authenticated section is gone
  const hasRecentSection = await page.evaluate(() => document.body.innerText.includes('Recently Authenticated'));
  console.log('Recently Authenticated present:', hasRecentSection);

  // Scroll to the footer boundary and screenshot the corner
  const footerTop = await page.evaluate(() => {
    const footer = document.getElementById('main-footer');
    return window.scrollY + footer.getBoundingClientRect().top;
  });
  await page.evaluate((y) => window.scrollTo(0, y - 350), footerTop);
  await page.waitForTimeout(1500);
  await page.screenshot({ path: 'final-footer-boundary.png' });

  const rect = await page.evaluate(() => document.getElementById('main-footer').getBoundingClientRect());
  await page.screenshot({
    path: 'final-corner-zoom.png',
    clip: { x: 1250, y: Math.max(0, rect.top - 40), width: 350, height: 160 },
  });

  console.log('CONSOLE ERRORS:', JSON.stringify(errors));
  await browser.close();
})();
