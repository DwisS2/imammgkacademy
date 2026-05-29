const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.setViewportSize({ width: 1440, height: 900 });

  // Let's try navigating to Rikijepang home first and finding the practice-test link, or try direct links.
  console.log('Navigating to Rikijepang home...');
  await page.goto('https://rikijepang.com/', { waitUntil: 'networkidle', timeout: 30000 });
  console.log('Home page title:', await page.title());
  console.log('Home URL:', page.url());

  // Find all links on home page that might match "practice" or "test" or "latihan"
  const links = await page.evaluate(() => {
    return Array.from(document.querySelectorAll('a')).map(a => ({
      text: a.innerText.trim(),
      href: a.href
    })).filter(l => l.href.includes('practice') || l.href.includes('test') || l.href.includes('latihan') || l.href.includes('jlpt'));
  });
  console.log('Links matching test/practice/latihan/jlpt:', links);

  console.log('\nNavigating to https://rikijepang.com/practice-test ...');
  await page.goto('https://rikijepang.com/practice-test', { waitUntil: 'networkidle' });
  console.log('After going to /practice-test:');
  console.log('URL:', page.url());
  console.log('Title:', await page.title());

  console.log('\nNavigating to https://rikijepang.com/practice-test/ ...');
  await page.goto('https://rikijepang.com/practice-test/', { waitUntil: 'networkidle' });
  console.log('After going to /practice-test/:');
  console.log('URL:', page.url());
  console.log('Title:', await page.title());

  await browser.close();
})();
