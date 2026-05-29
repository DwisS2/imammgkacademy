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

    // 4. Click the level dropdown in the modal
    console.log('Opening Pilih Level dropdown inside modal...');
    const levelDropdown = page.locator('.modal-dialog button:has-text("Pilih Level"), .modal-content button:has-text("Pilih Level"), button:has-text("Pilih Level"):visible').first();
    await levelDropdown.click();
    await page.waitForTimeout(1500);

    // 5. Click "JLPT N3" from the visible options
    console.log('Selecting JLPT N3...');
    const n3Option = page.locator('.modal-dialog .dropdown-item:has-text("JLPT N3"), .modal-content .dropdown-item:has-text("JLPT N3"), .dropdown-item:has-text("JLPT N3"):visible').first();
    await n3Option.click();
    await page.waitForTimeout(2500);
    
    await page.screenshot({ path: 'ref/flow-level-selected.png' });
    console.log('Level selected screenshot saved');

    // 6. Click the "Jenis Ujian" dropdown
    console.log('Opening Jenis Ujian dropdown...');
    const jenisDropdown = page.locator('.modal-dialog button:has-text("Pilih jenis"), .modal-content button:has-text("Pilih jenis"), button:has-text("Pilih jenis"):visible').first();
    await jenisDropdown.click();
    await page.waitForTimeout(1500);

    // Select the "Harian" (Daily) option
    console.log('Selecting "Harian" option...');
    const harianOption = page.locator('.modal-dialog .dropdown-item:has-text("Harian"), .modal-content .dropdown-item:has-text("Harian"), .dropdown-item:has-text("Harian"):visible').first();
    await harianOption.click();
    await page.waitForTimeout(2000);

    // 7. Click the "Bagian Ujian" dropdown
    console.log('Opening Bagian Ujian dropdown...');
    const bagianDropdown = page.locator('.modal-dialog button:has-text("Pilih bagian"), .modal-content button:has-text("Pilih bagian"), button:has-text("Pilih bagian"):visible').first();
    await bagianDropdown.click();
    await page.waitForTimeout(1500);

    // Select the "Kosakata" (Vocabulary) option
    console.log('Selecting "Kosakata" option...');
    const kosakataOption = page.locator('.modal-dialog .dropdown-item:has-text("Kosakata"), .modal-content .dropdown-item:has-text("Kosakata"), .dropdown-item:has-text("Kosakata"):visible').first();
    await kosakataOption.click();
    await page.waitForTimeout(2000);

    await page.screenshot({ path: 'ref/flow-options-filled.png' });
    console.log('Options filled screenshot saved');

    // 8. Click "Mulai latihan"
    console.log('Clicking "Mulai latihan"...');
    const startBtn = page.locator('.modal-dialog button:has-text("Mulai latihan"), .modal-content button:has-text("Mulai latihan"), button:has-text("Mulai latihan"):visible').first();
    await startBtn.click();
    await page.waitForTimeout(8000); // Give ample time for quiz to load

    console.log('Current URL after starting test:', page.url());
    await page.screenshot({ path: 'ref/flow-quiz-interface.png', fullPage: true });
    console.log('Quiz interface screenshot saved');

    // Extract page text and HTML
    const quizText = await page.evaluate(() => document.body.innerText);
    fs.writeFileSync('ref/flow-quiz-content.txt', quizText);
    console.log('Quiz text saved to ref/flow-quiz-content.txt');

    const quizHtml = await page.evaluate(() => document.body.innerHTML);
    fs.writeFileSync('ref/flow-quiz-dom.txt', quizHtml.substring(0, 150000));
    console.log('Quiz DOM snippet saved');

  } catch (error) {
    console.error('Quiz Flow Error:', error);
  } finally {
    await browser.close();
    console.log('Done!');
  }
})();
