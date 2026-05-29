const { chromium } = require('playwright');
const fs = require('fs');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.setViewportSize({ width: 1440, height: 900 });

  console.log('Navigating to register page...');
  await page.goto('https://rikijepang.com/register', { waitUntil: 'networkidle', timeout: 30000 });
  await page.waitForTimeout(4000);

  // Take a screenshot of the empty registration page to inspect it
  await page.screenshot({ path: 'ref/register-page-empty.png' });
  console.log('Register page screenshot saved');

  // Let's print out all details about the "Seks" selector
  const seksOptions = await page.evaluate(() => {
    const btn = document.querySelector('button[id*="sex"]');
    const options = Array.from(document.querySelectorAll('select, option, button, .dropdown-menu a')).map(el => ({
      tag: el.tagName,
      id: el.id,
      text: el.innerText.trim(),
      class: el.className
    }));
    return {
      btn: btn ? { id: btn.id, text: btn.innerText.trim() } : null,
      options: options.filter(o => o.text.includes('Laki') || o.text.includes('Puan') || o.text.includes('Seks'))
    };
  });
  console.log('Seks option details:', JSON.stringify(seksOptions, null, 2));

  // Let's try to fill the registration form
  const email = `riki_dummy_${Math.floor(Math.random() * 1000000)}@gmail.com`;
  console.log('Registering with email:', email);

  await page.fill('#login_user', 'Antigravity Test');
  await page.fill('#login_email', email);
  await page.fill('#login_phone', '081234567890');
  await page.fill('#login_password', 'password123');
  await page.fill('#login_confirm_password', 'password123');

  // Click the sex option dropdown or button if found
  try {
    // Let's look for a button containing "Seks" or check if it's a select element
    const hasSelect = await page.evaluate(() => !!document.querySelector('select'));
    if (hasSelect) {
      await page.selectOption('select', { index: 1 });
      console.log('Selected option via select element');
    } else {
      // Let's click the dropdown or button containing "Seks"
      await page.click('button:has-text("Seks")');
      await page.waitForTimeout(1000);
      // Click the first dropdown item (Laki-laki or Perempuan)
      await page.click('.dropdown-menu a, .dropdown-item, li a');
      console.log('Selected option via dropdown');
    }
  } catch (e) {
    console.log('Seks selection warning:', e.message);
  }

  await page.screenshot({ path: 'ref/register-page-filled.png' });

  // Click Daftar
  console.log('Clicking register button...');
  await page.click('button:has-text("Daftar")');
  await page.waitForTimeout(6000);

  console.log('Current URL after register:', page.url());
  await page.screenshot({ path: 'ref/register-page-after.png' });

  // Let's see if we are on the dashboard or practice page
  if (page.url().includes('login') || page.url().includes('register')) {
    console.log('Failed to register or redirected back to login/register');
  } else {
    console.log('Successful registration! Navigating to practice test...');
    await page.goto('https://rikijepang.com/practice-test', { waitUntil: 'networkidle' });
    await page.waitForTimeout(5000);
    console.log('Practice test URL:', page.url());
    await page.screenshot({ path: 'ref/practice-test-dashboard.png', fullPage: true });
    
    // Save content to inspect the structure
    const content = await page.evaluate(() => document.body.innerText);
    fs.writeFileSync('ref/practice_test_content.txt', content);
    console.log('Successfully saved practice test content!');
  }

  await browser.close();
})();
