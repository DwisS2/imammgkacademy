const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.setViewportSize({ width: 1440, height: 900 });

  const pages = [
    { url: 'https://rikijepang.com', name: '00-home' },
    { url: 'https://rikijepang.com/latihan-ujian', name: '01-latihan-ujian' },
    { url: 'https://rikijepang.com/tes-latihan-jlpt', name: '02-tes-latihan-jlpt' },
    { url: 'https://rikijepang.com/kursus', name: '03-kursus' },
    { url: 'https://rikijepang.com/tentang-kami', name: '04-tentang-kami' },
    { url: 'https://rikijepang.com/blog', name: '05-blog' },
  ];

  for (const p of pages) {
    try {
      console.log(`Navigating to ${p.url}...`);
      await page.goto(p.url, { waitUntil: 'networkidle', timeout: 20000 });
      await page.waitForTimeout(3000);
      await page.screenshot({ path: `ref/${p.name}-top.png`, fullPage: false });
      await page.screenshot({ path: `ref/${p.name}-full.png`, fullPage: true });
      console.log(`Done: ${p.name}`);
    } catch(e) {
      console.log(`Error on ${p.name}: ${e.message}`);
    }
  }

  await browser.close();
  console.log('All done!');
})();
