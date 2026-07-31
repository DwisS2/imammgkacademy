import fs from 'fs'; import fetch from 'node-fetch';

const data = JSON.parse(fs.readFileSync('tmp/english-explanations-to-translate.json', 'utf8'));

const apiBaseUrl = process.env.AI_BASE_URL || 'https://ai.bikinpage.com/v1';
const model = process.env.AI_MODEL || 'bikinpage';
const apiKey = process.env.AI_API_KEY;

if (!apiKey) {
  console.error('AI_API_KEY not set');
  process.exit(1);
}

console.log(`Loaded ${data.length} items`);

const translated = [];

async function translateItem(item, attempt = 1) {
  const prompt = `Translate the following English explanation to natural Indonesian. Keep markdown formatting. Keep any Japanese text unchanged.\n\n${item.current_explanation}`;
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 120000); // 2 minutes timeout
    const response = await fetch(`${apiBaseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model,
        messages: [
          { role: 'system', content: 'You are a professional translator for Japanese learning materials. Translate English to natural Indonesian while preserving formatting and Japanese text.' },
          { role: 'user', content: prompt }
        ],
        temperature: 0.3,
        max_tokens: 500, // reduced to avoid truncation and timeouts
        stream: false
      }),
      signal: controller.signal
    });
    clearTimeout(timeoutId);

    if (!response.ok) {
      const txt = await response.text();
      console.warn(`API error (status ${response.status}) on attempt ${attempt}: ${txt.substring(0, 200)}`);
      if (attempt < 3) {
        await new Promise(r => setTimeout(r, 3000 * attempt)); // backoff
        return translateItem(item, attempt + 1);
      }
      return item.current_explanation; // fallback
    }

    // Handle both streaming and non-streaming responses
    const contentType = response.headers.get('content-type') || '';
    if (contentType.includes('text/event-stream') || contentType.includes('text/plain')) {
      // Handle streaming response
      const text = await response.text();
      const lines = text.split('\n');
      let fullContent = '';
      for (const line of lines) {
        if (line.startsWith('data: ')) {
          const jsonStr = line.substring(6);
          if (jsonStr === '[DONE]') continue;
          try {
            const chunk = JSON.parse(jsonStr);
            if (chunk.choices?.[0]?.delta?.content) {
              fullContent += chunk.choices[0].delta.content;
            }
          } catch (e) {
            // Ignore parse errors
          }
        }
      }
      return fullContent.trim() || item.current_explanation;
    } else {
      // Handle standard JSON response
      const json = await response.json();
      const content = json.choices?.[0]?.message?.content?.trim();
      return content || item.current_explanation;
    }
  } catch (e) {
    if (e.name === 'AbortError') {
      console.warn(`Timeout on attempt ${attempt}`);
    } else {
      console.warn(`Exception on attempt ${attempt}: ${e.message}`);
    }
    if (attempt < 3) {
      await new Promise(r => setTimeout(r, 3000 * attempt));
      return translateItem(item, attempt + 1);
    }
    return item.current_explanation;
  }
}

(async () => {
  for (let i = 0; i < data.length; i++) {
    const item = data[i];
    const translatedText = await translateItem(item);
    translated.push({ ...item, translated_explanation: translatedText });
    if ((i + 1) % 10 === 0) {
      console.log(`Processed ${i + 1}/${data.length}`);
      fs.writeFileSync('tmp/translated-explanations.json', JSON.stringify(translated, null, 2));
    }
    // Small delay to avoid rate limiting
    await new Promise(r => setTimeout(r, 500));
  }
  fs.writeFileSync('tmp/translated-explanations.json', JSON.stringify(translated, null, 2));
  console.log('Translation finished');
})();