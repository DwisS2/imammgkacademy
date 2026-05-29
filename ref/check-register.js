const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.setViewportSize({ width: 1440, height: 900 });

  console.log('Navigating to login page...');
  await page.goto('https://rikijepang.com/login', { waitUntil: 'networkidle', timeout: 30000 });
  await page.waitForTimeout(4000);

  // Extract page content, links, form inputs
  const loginData = await page.evaluate(() => {
    const inputs = Array.from(document.querySelectorAll('input')).map(i => ({
      type: i.type,
      placeholder: i.placeholder,
      name: i.name,
      id: i.id
    }));

    const buttons = Array.from(document.querySelectorAll('button')).map(b => ({
      text: b.innerText.trim()
    }));

    const links = Array.from(document.querySelectorAll('a')).map(a => ({
      text: a.innerText.trim(),
      href: a.href
    })).filter(l => l.text);

    return {
      title: document.title,
      inputs,
      buttons,
      links,
      bodyTextSnippet: document.body.innerText.substring(0, 3000)
    };
  });

  console.log('Login Page Data:', JSON.stringify(loginData, null, 2));

  // Let's also check if there is a register link and navigate to it
  const registerLink = loginData.links.find(l => l.text.toLowerCase().includes('daftar') || l.text.toLowerCase().includes('register') || l.href.includes('register') || l.href.includes('signup'));
  
  if (registerLink) {
    console.log(`Navigating to register page: ${registerLink.href}...`);
    await page.goto(registerLink.href, { waitUntil: 'networkidle' });
    await page.waitForTimeout(4000);
    
    const registerData = await page.evaluate(() => {
      const inputs = Array.from(document.querySelectorAll('input')).map(i => ({
        type: i.type,
        placeholder: i.placeholder,
        name: i.name,
        id: i.id
      }));

      const buttons = Array.from(document.querySelectorAll('button')).map(b => ({
        text: b.innerText.trim()
      }));

      return {
        title: document.title,
        inputs,
        buttons,
        bodyTextSnippet: document.body.innerText.substring(0, 3000)
      };
    });
    console.log('Register Page Data:', JSON.stringify(registerData, null, 2));
  } else {
    console.log('No register link found');
  }

  await browser.close();
})();
