const { chromium } = require('playwright');
const fs = require('fs');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage();

  // Wait a bit for the server to be fully ready
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });
  
  // Full page screenshot
  await page.screenshot({ path: 'homepage-full.png', fullPage: true });
  
  // Hero section
  await page.screenshot({ path: 'hero-section.png', clip: { x: 0, y: 0, width: 1280, height: 800 } });

  console.log('Screenshots taken!');
  await browser.close();
})();
