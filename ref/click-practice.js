const { chromium } = require('playwright');
const fs = require('fs');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.setViewportSize({ width: 1440, height: 900 });

  // Login first
  console.log('Logging in...');
  await page.goto('https://rikijepang.com/login', { waitUntil: 'networkidle' });
  await page.fill('#login_email', 'riki_dummy_958985@gmail.com');
  await page.fill('#login_password', 'password123');
  await page.click('button:has-text("Masuk")');
  await page.waitForTimeout(5000);
  console.log('Logged in successfully, URL:', page.url());

  // Go to practice-test
  await page.goto('https://rikijepang.com/practice-test/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(4000);
  console.log('Navigated to practice test, URL:', page.url());

  // Click "Mulai Latihan Sekarang"
  console.log('Clicking Mulai Latihan Sekarang button...');
  await page.click('button:has-text("Mulai Latihan Sekarang"), a:has-text("Mulai Latihan Sekarang")');
  await page.waitForTimeout(5000);
  console.log('Page after clicking button, URL:', page.url());
  
  await page.screenshot({ path: 'ref/practice-test-step-2.png', fullPage: true });

  // Get new page links, text, inputs, buttons
  const step2Data = await page.evaluate(() => {
    const headings = Array.from(document.querySelectorAll('h1, h2, h3, h4, h5, h6')).map(h => ({
      tag: h.tagName,
      text: h.innerText.trim()
    }));

    const buttons = Array.from(document.querySelectorAll('button')).map(b => ({
      text: b.innerText.trim()
    })).filter(b => b.text);

    const links = Array.from(document.querySelectorAll('a')).map(a => ({
      text: a.innerText.trim(),
      href: a.href
    })).filter(l => l.text);

    return {
      title: document.title,
      headings,
      buttons,
      links,
      bodyTextSnippet: document.body.innerText.substring(0, 3000)
    };
  });

  console.log('Step 2 data:', JSON.stringify(step2Data, null, 2));
  fs.writeFileSync('ref/practice_test_step_2_content.txt', document.body.innerText || step2Data.bodyTextSnippet);

  // If there's an active practice session or level selection, let's try to click a level (e.g. N5 or N3)
  // Let's see what buttons or elements exist and try to click one of them
  const firstLevelButton = step2Data.buttons.find(b => b.text.includes('N5') || b.text.includes('N3') || b.text.includes('N4') || b.text.includes('Mulai') || b.text.includes('Start'));
  if (firstLevelButton) {
    console.log(`Clicking first level/test button: "${firstLevelButton.text}"...`);
    await page.click(`button:has-text("${firstLevelButton.text}")`);
    await page.waitForTimeout(5000);
    console.log('Page after clicking level, URL:', page.url());
    await page.screenshot({ path: 'ref/practice-test-step-3.png', fullPage: true });
    
    const step3Text = await page.evaluate(() => document.body.innerText);
    fs.writeFileSync('ref/practice_test_step_3_content.txt', step3Text);
  }

  await browser.close();
})();
