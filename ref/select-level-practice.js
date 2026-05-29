const { chromium } = require('playwright');
const fs = require('fs');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.setViewportSize({ width: 1440, height: 900 });

  // Login
  console.log('Logging in...');
  await page.goto('https://rikijepang.com/login', { waitUntil: 'networkidle' });
  await page.fill('#login_email', 'riki_dummy_958985@gmail.com');
  await page.fill('#login_password', 'password123');
  await page.click('button:has-text("Masuk")');
  await page.waitForTimeout(5000);

  // Navigate to practice-test
  await page.goto('https://rikijepang.com/practice-test/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(4000);

  // Click "Mulai Latihan Sekarang"
  console.log('Clicking Mulai Latihan Sekarang...');
  await page.click('button:has-text("Mulai Latihan Sekarang")');
  await page.waitForTimeout(2000);

  // Click the "Pilih Level" dropdown
  console.log('Clicking Pilih Level dropdown...');
  await page.click('button:has-text("Pilih Level")');
  await page.waitForTimeout(1000);

  // Click "JLPT N3"
  console.log('Selecting JLPT N3...');
  await page.click('button:has-text("JLPT N3"), .dropdown-item:has-text("JLPT N3"), a:has-text("JLPT N3")');
  await page.waitForTimeout(2000);

  // Let's capture the state after selecting level
  await page.screenshot({ path: 'ref/practice-test-level-selected.png' });
  console.log('Level selected screenshot saved');

  // Print all options populated for Jenis Ujian and Bagian Ujian
  const optionsData = await page.evaluate(() => {
    const selects = Array.from(document.querySelectorAll('.modal-body select, .modal select, select')).map(s => ({
      id: s.id,
      options: Array.from(s.options).map(o => ({ text: o.text, value: o.value }))
    }));

    const dropdowns = Array.from(document.querySelectorAll('button.dropdown-toggle, .dropdown-toggle')).map(d => ({
      text: d.innerText.trim(),
      id: d.id
    }));

    return {
      selects,
      dropdowns,
      bodyText: document.body.innerText.substring(0, 3000)
    };
  });

  console.log('Options after level selected:', JSON.stringify(optionsData, null, 2));

  // Let's see if the Jenis Ujian and Bagian Ujian are also dropdown buttons
  // Let's try to click them and select options
  try {
    console.log('Clicking Jenis Ujian dropdown...');
    // The dropdowns might be buttons with text "Pilih jenis" or similar
    const jenisBtn = await page.locator('button:has-text("Pilih jenis"), button:has-text("ujian")').first();
    if (await jenisBtn.isVisible()) {
      await jenisBtn.click();
      await page.waitForTimeout(1000);
      // Select the first option (e.g. Try Out, Mini Test, etc.)
      const firstOption = await page.locator('.dropdown-menu a, .dropdown-item').first();
      await firstOption.click();
      console.log('Selected Jenis Ujian option:', await firstOption.innerText());
      await page.waitForTimeout(1000);
    }
    
    console.log('Clicking Bagian Ujian dropdown...');
    const bagianBtn = await page.locator('button:has-text("Pilih bagian"), button:has-text("bagian")').first();
    if (await bagianBtn.isVisible()) {
      await bagianBtn.click();
      await page.waitForTimeout(1000);
      // Select the first option
      const firstOption = await page.locator('.dropdown-menu a, .dropdown-item').first();
      await firstOption.click();
      console.log('Selected Bagian Ujian option:', await firstOption.innerText());
      await page.waitForTimeout(1000);
    }

    await page.screenshot({ path: 'ref/practice-test-options-filled.png' });
    
    // Click "Mulai latihan"
    console.log('Clicking Mulai latihan button...');
    const startBtn = await page.locator('button:has-text("Mulai latihan")');
    if (await startBtn.isVisible()) {
      await startBtn.click();
      await page.waitForTimeout(5000);
      console.log('Quiz page loaded, URL:', page.url());
      await page.screenshot({ path: 'ref/quiz-interface.png', fullPage: true });
      
      const quizText = await page.evaluate(() => document.body.innerText);
      fs.writeFileSync('ref/quiz_interface_content.txt', quizText);
      console.log('Successfully saved quiz page content!');
    }
  } catch (e) {
    console.log('Error selecting test options:', e.message);
  }

  await browser.close();
})();
