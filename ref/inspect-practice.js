const { chromium } = require('playwright');
const fs = require('fs');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage();
  await page.setViewportSize({ width: 1440, height: 900 });

  console.log('Navigating to practice-test page...');
  await page.goto('https://rikijepang.com/practice-test', { waitUntil: 'networkidle', timeout: 30000 });
  await page.waitForTimeout(5000);

  // Extract page title, main headings, links, button texts, cards, etc.
  const pageData = await page.evaluate(() => {
    const headings = Array.from(document.querySelectorAll('h1, h2, h3, h4, h5, h6')).map(h => ({
      tag: h.tagName,
      text: h.innerText.trim()
    }));

    const links = Array.from(document.querySelectorAll('a')).map(a => ({
      text: a.innerText.trim(),
      href: a.href
    })).filter(l => l.text || l.href);

    const buttons = Array.from(document.querySelectorAll('button')).map(b => ({
      text: b.innerText.trim()
    })).filter(b => b.text);

    // Look for practice test levels, cards, lists, forms, questions
    const cardContainers = Array.from(document.querySelectorAll('[class*="card"], [class*="item"], [class*="level"], [class*="list"]')).map(el => {
      const text = el.innerText ? el.innerText.trim().replace(/\s+/g, ' ') : '';
      if (text.length > 10 && text.length < 500) {
        return {
          className: el.className,
          text: text
        };
      }
      return null;
    }).filter(Boolean);

    // Get the page structure (main content text)
    const mainText = document.body.innerText;

    return {
      title: document.title,
      headings,
      links,
      buttons,
      cardContainers: cardContainers.slice(0, 50),
      mainTextSnippet: mainText.substring(0, 10000)
    };
  });

  fs.writeFileSync('ref/practice_test_inspection.json', JSON.stringify(pageData, null, 2));
  console.log('Page title:', pageData.title);
  console.log('Headings:', pageData.headings);
  console.log('Successfully written page data to ref/practice_test_inspection.json');

  // Let's also see if there's any interactive flow on click.
  // For example, if there are buttons like "Mulai", "Level", "Start Test"
  // Let's list selector names to understand if there are specific classes or IDs.
  const htmlStructure = await page.evaluate(() => {
    return document.querySelector('#__nuxt')?.innerHTML || document.body.innerHTML;
  });
  
  // Save basic raw DOM hierarchy or text elements
  fs.writeFileSync('ref/practice_test_dom.txt', htmlStructure.substring(0, 50000));
  console.log('Wrote DOM snippet to ref/practice_test_dom.txt');

  await browser.close();
})();
