const { chromium } = require('playwright');
const fs = require('fs');

(async () => {
  console.log('Launching browser...');
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.setViewportSize({ width: 1440, height: 900 });

  try {
    // 1. Login
    console.log('Logging in...');
    await page.goto('https://rikijepang.com/login', { waitUntil: 'networkidle' });
    await page.fill('#login_email', 'riki_dummy_958985@gmail.com');
    await page.fill('#login_password', 'password123');
    await page.click('button:has-text("Masuk")');
    await page.waitForTimeout(5000);
    console.log('Logged in successfully!');

    // 2. Go directly to quiz
    console.log('Navigating directly to practice-test/quiz...');
    await page.goto('https://rikijepang.com/practice-test/quiz', { waitUntil: 'networkidle', timeout: 30000 });
    await page.waitForTimeout(6000);

    console.log('Current URL:', page.url());
    await page.screenshot({ path: 'ref/quiz-interface-direct.png', fullPage: true });
    console.log('Direct quiz interface screenshot saved!');

    // Extract text content
    const quizText = await page.evaluate(() => document.body.innerText);
    fs.writeFileSync('ref/quiz-interface-direct.txt', quizText);
    console.log('Quiz text saved successfully!');

    // Extract DOM HTML snippet
    const quizHtml = await page.evaluate(() => document.body.innerHTML);
    fs.writeFileSync('ref/quiz-interface-direct-dom.txt', quizHtml.substring(0, 150000));
    console.log('Quiz DOM snippet saved successfully!');

  } catch (error) {
    console.error('Quiz Direct Grab Error:', error);
  } finally {
    await browser.close();
    console.log('Done!');
  }
})();
