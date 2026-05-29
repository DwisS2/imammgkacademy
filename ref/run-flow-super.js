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

    // 2. Go to practice-test
    console.log('Navigating to practice-test...');
    await page.goto('https://rikijepang.com/practice-test/', { waitUntil: 'networkidle' });
    await page.waitForTimeout(4000);

    // 3. Click "Mulai Latihan Sekarang"
    console.log('Clicking Mulai Latihan Sekarang...');
    await page.click('button:has-text("Mulai Latihan Sekarang")');
    await page.waitForTimeout(2500);

    // 4. Open Level Dropdown (index 0)
    console.log('Opening Level dropdown...');
    const levelDropdown = page.locator('.modal-content button.dropdown-toggle, .modal-content .dropdown-toggle').first();
    await levelDropdown.click();
    await page.waitForTimeout(1500);

    // Click "JLPT N3" option
    console.log('Selecting JLPT N3...');
    const n3Option = page.locator('.modal-content .dropdown-item:has-text("JLPT N3")').first();
    await n3Option.click();
    await page.waitForTimeout(4000); // Wait for modal layout to update

    // 5. Select "Kosakata" checkbox
    console.log('Clicking "Kosakata" checkbox...');
    // Use correct CSS selector list with :has-text or text filtering
    const kosakataCheckbox = page.locator('.modal-content label:has-text("Kosakata"), .modal-content span:has-text("Kosakata")').first();
    await kosakataCheckbox.click();
    await page.waitForTimeout(1500);
    await page.screenshot({ path: 'ref/super-flow-level-selected.png' });
    console.log('Level and section selected screenshot saved');

    // 6. Click "Mulai latihan"
    console.log('Clicking "Mulai latihan"...');
    const startBtn = page.locator('.modal-content button:has-text("Mulai latihan")').first();
    await startBtn.click();
    await page.waitForTimeout(15000); // Give plenty of time to load the questions and quiz page

    console.log('Quiz URL after start:', page.url());
    await page.screenshot({ path: 'ref/super-flow-quiz-interface.png', fullPage: true });
    console.log('Quiz interface screenshot saved!');

    // Extract page text and HTML
    const quizText = await page.evaluate(() => document.body.innerText);
    fs.writeFileSync('ref/super-flow-quiz-content.txt', quizText);
    console.log('Saved quiz text content to ref/super-flow-quiz-content.txt');

    const quizHtml = await page.evaluate(() => document.body.innerHTML);
    fs.writeFileSync('ref/super-flow-quiz-dom.txt', quizHtml.substring(0, 150000));
    console.log('Saved quiz DOM snippet');

  } catch (error) {
    console.error('Quiz Super Flow Error:', error);
  } finally {
    await browser.close();
    console.log('Done!');
  }
})();
