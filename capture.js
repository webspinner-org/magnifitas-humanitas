const { chromium } = require('playwright');

(async () => {
  const file = 'file://' + __dirname + '/magnifica-humanitas-slideshow.html';
  const slides = (process.argv[2] || '1,2,3,4,5,6,9,16,27,31').split(',');
  const W = parseInt(process.argv[3] || '1440', 10);
  const H = parseInt(process.argv[4] || '900', 10);
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: W, height: H } });
  await page.goto(file, { waitUntil: 'load' });
  await page.waitForTimeout(800); // initial webfont load
  for (const n of slides) {
    await page.evaluate((idx) => window.go(idx), parseInt(n, 10) - 1);
    await page.waitForTimeout(750); // fade transition + settle
    const path = `captures/s${String(n).padStart(2,'0')}_${W}x${H}.png`;
    await page.screenshot({ path });
    console.log('captured', path);
  }
  await browser.close();
})();
