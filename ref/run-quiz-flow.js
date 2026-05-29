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
    console.log('Logging in to RikiJepang...');
    await page.goto('https://rikijepang.com/login', { waitUntil: 'networkidle', timeout: 30000 });
    await page.fill('#login_email', 'riki_dummy_958985@gmail.com');
    await page.fill('#login_password', 'password123');
    await page.click('button:has-text("Masuk")');
    await page.waitForTimeout(5000);
    console.log('Logged in! URL:', page.url());

    // 2. Go to practice-test
    console.log('Navigating to practice-test page...');
    await page.goto('https://rikijepang.com/practice-test/', { waitUntil: 'networkidle', timeout: 30000 });
    await page.waitForTimeout(4000);

    // 3. Click Mulai Latihan Sekarang to open modal
    console.log('Clicking "Mulai Latihan Sekarang"...');
    await page.click('button:has-text("Mulai Latihan Sekarang")');
    await page.waitForTimeout(3000);
    await page.screenshot({ path: 'ref/practice-flow-1-modal.png' });

    // 4. Click Pilih Level dropdown
    console.log('Opening Level dropdown...');
    await page.click('button:has-text("Pilih Level")');
    await page.waitForTimeout(1500);

    // 5. Select JLPT N3
    console.log('Selecting JLPT N3...');
    await page.click('button:has-text("JLPT N3"), .dropdown-item:has-text("JLPT N3"), a:has-text("JLPT N3")');
    await page.waitForTimeout(2000);
    await page.screenshot({ path: 'ref/practice-flow-2-level-selected.png' });

    // 6. Select Jenis Ujian dropdown (click first option)
    console.log('Opening Jenis Ujian dropdown...');
    const jenisBtn = await page.locator('button:has-text("Pilih jenis"), button:has-text("ujian")').first();
    if (await jenisBtn.isVisible()) {
      await jenisBtn.click();
      await page.waitForTimeout(1500);
      
      // Let's print out what options are available in this dropdown
      const options = await page.evaluate(() => {
        return Array.from(document.querySelectorAll('.dropdown-menu a, .dropdown-item')).map(a => a.innerText.trim());
      });
      console.log('Available Jenis Ujian options:', options);

      // Select "Harian" or "Mini Test" or the first option
      const opt = await page.locator('.dropdown-menu a, .dropdown-item').first();
      console.log('Selecting option:', await opt.innerText());
      await opt.click();
      await page.waitForTimeout(2000);
    }

    // 7. Select Bagian Ujian dropdown (click first option)
    console.log('Opening Bagian Ujian dropdown...');
    const bagianBtn = await page.locator('button:has-text("Pilih bagian"), button:has-text("bagian")').first();
    if (await bagianBtn.isVisible()) {
      await bagianBtn.click();
      await page.waitForTimeout(1500);
      
      // Let's print out what options are available
      const options = await page.evaluate(() => {
        return Array.from(document.querySelectorAll('.dropdown-menu a, .dropdown-item')).map(a => a.innerText.trim());
      });
      console.log('Available Bagian Ujian options:', options);

      const opt = await page.locator('.dropdown-menu a, .dropdown-item').first();
      console.log('Selecting option:', await opt.innerText());
      await opt.click();
      await page.waitForTimeout(2000);
    }

    await page.screenshot({ path: 'ref/practice-flow-3-options-filled.png' });

    // 8. Click Mulai Latihan button
    console.log('Clicking "Mulai latihan"...');
    await page.click('button:has-text("Mulai latihan")');
    await page.waitForTimeout(6000);
    console.log('Page after clicking start, URL:', page.url());
    
    // Save quiz interface screenshot
    await page.screenshot({ path: 'ref/practice-flow-4-quiz-interface.png', fullPage: true });

    // Extract text content of quiz page
    const quizText = await page.evaluate(() => document.body.innerText);
    fs.writeFileSync('ref/practice-flow-quiz-content.txt', quizText);
    console.log('Saved quiz interface text to ref/practice-flow-quiz-content.txt');

    // Extract HTML of the main container to inspect DOM
    const mainHtml = await page.evaluate(() => {
      return document.querySelector('#__nuxt')?.innerHTML || document.body.innerHTML;
    });
    fs.writeFileSync('ref/practice-flow-quiz-dom.txt', mainHtml.substring(0, 100000));
    console.log('Saved quiz DOM snippet');

  } catch (error) {
    console.error('Quiz Flow Error:', error);
  } finally {
    await browser.close();
    console.log('Done!');
  }
})();
