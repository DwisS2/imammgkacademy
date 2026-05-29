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
    await page.waitForTimeout(4000); // Give ample time for modal to update to checkboxes/radio layout
    await page.screenshot({ path: 'ref/flow-level-selected.png' });

    // 5. Select "Kosakata" checkbox
    console.log('Clicking "Kosakata" checkbox...');
    // We can click by finding the element with text "Kosakata"
    const kosakataCheckbox = page.locator('.modal-content label:has-text("Kosakata"), .modal-content span:has-text("Kosakata"), .modal-content text=Kosakata').first();
    await kosakataCheckbox.click();
    await page.waitForTimeout(1500);
    await page.screenshot({ path: 'ref/flow-checkbox-selected.png' });

    // 6. Click "Mulai latihan"
    console.log('Clicking "Mulai latihan"...');
    const startBtn = page.locator('.modal-content button:has-text("Mulai latihan")').first();
    await startBtn.click();
    await page.waitForTimeout(12000); // Wait 12 seconds for the quiz page and questions to fully load

    console.log('Quiz URL after start:', page.url());
    await page.screenshot({ path: 'ref/flow-quiz-interface.png', fullPage: true });

    // Extract page text and HTML
    const quizText = await page.evaluate(() => document.body.innerText);
    fs.writeFileSync('ref/flow-quiz-content.txt', quizText);
    console.log('Saved quiz text content to ref/flow-quiz-content.txt');

    const quizHtml = await page.evaluate(() => document.body.innerHTML);
    fs.writeFileSync('ref/flow-quiz-dom.txt', quizHtml.substring(0, 150000));
    console.log('Saved quiz DOM snippet');

  } catch (error) {
    console.error('Quiz Final Flow Error:', error);
  } finally {
    await browser.close();
    console.log('Done!');
  }
})();
