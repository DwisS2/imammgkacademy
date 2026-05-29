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
    const levelDropdown = page.locator('.modal-content .dropdown-toggle').nth(0);
    await levelDropdown.click();
    await page.waitForTimeout(1500);

    // Click "JLPT N3" option
    console.log('Selecting JLPT N3...');
    const n3Option = page.locator('.modal-content .dropdown-item:has-text("JLPT N3")').first();
    await n3Option.click();
    await page.waitForTimeout(2500);
    await page.screenshot({ path: 'ref/stateless-1-level.png' });

    // 5. Open Jenis Ujian Dropdown (index 1)
    console.log('Opening Jenis Ujian dropdown...');
    const jenisDropdown = page.locator('.modal-content .dropdown-toggle').nth(1);
    await jenisDropdown.click();
    await page.waitForTimeout(1500);

    // Select "Harian" or the first option
    console.log('Selecting "Harian" or first option...');
    const harianOption = page.locator('.modal-content .dropdown-menu:visible .dropdown-item').first();
    console.log('Selected option text:', await harianOption.innerText());
    await harianOption.click();
    await page.waitForTimeout(2000);

    // 6. Open Bagian Ujian Dropdown (index 2)
    console.log('Opening Bagian Ujian dropdown...');
    const bagianDropdown = page.locator('.modal-content .dropdown-toggle').nth(2);
    await bagianDropdown.click();
    await page.waitForTimeout(1500);

    // Select "Kosakata" or the first option
    console.log('Selecting "Kosakata" or first option...');
    const kosakataOption = page.locator('.modal-content .dropdown-menu:visible .dropdown-item').first();
    console.log('Selected option text:', await kosakataOption.innerText());
    await kosakataOption.click();
    await page.waitForTimeout(2000);

    await page.screenshot({ path: 'ref/stateless-2-options.png' });

    // 7. Click "Mulai latihan"
    console.log('Clicking "Mulai latihan"...');
    const startBtn = page.locator('.modal-content button:has-text("Mulai latihan")').first();
    await startBtn.click();
    await page.waitForTimeout(10000); // Wait plenty of time for quiz to load

    console.log('Quiz URL after start:', page.url());
    await page.screenshot({ path: 'ref/stateless-3-quiz-interface.png', fullPage: true });

    // Extract page text and HTML
    const quizText = await page.evaluate(() => document.body.innerText);
    fs.writeFileSync('ref/stateless-quiz-content.txt', quizText);
    console.log('Saved quiz text content to ref/stateless-quiz-content.txt');

    const quizHtml = await page.evaluate(() => document.body.innerHTML);
    fs.writeFileSync('ref/stateless-quiz-dom.txt', quizHtml.substring(0, 150000));
    console.log('Saved quiz DOM snippet');

  } catch (error) {
    console.error('Quiz Stateless Flow Error:', error);
  } finally {
    await browser.close();
    console.log('Done!');
  }
})();
