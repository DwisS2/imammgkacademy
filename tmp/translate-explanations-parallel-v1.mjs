import fs from 'fs';
import fetch from 'node-fetch';

const sourcePath = 'tmp/english-explanations-to-translate.json';
const outputPath = 'tmp/translated-explanations.json';

const source = JSON.parse(fs.readFileSync(sourcePath, 'utf8'));
const existing = fs.existsSync(outputPath) ? JSON.parse(fs.readFileSync(outputPath, 'utf8')) : [];

const keyOf = (item) => `${item.level}|${item.test_url}|${item.order_index}`;
const done = new Map(existing.map(item => [keyOf(item), item]));
const pending = source.filter(item => {
  const existingItem = done.get(keyOf(item));
  return !existingItem || existingItem.translated_explanation === item.current_explanation;
});

const base = process.env.AI_BASE_URL || 'https://ai.bikinpage.com/v1';
const key = process.env.AI_API_KEY;
const model = process.env.AI_MODEL || 'bikinpage';
const concurrency = Number(process.env.CONCURRENCY || 3);
const maxTokens = Number(process.env.MAX_TOKENS || 900);

if (!key) throw new Error('AI_API_KEY not set');

function parseResponse(text) {
  try {
    return JSON.parse(text)?.choices?.[0]?.message?.content?.trim() || '';
  } catch {}

  const chunks = [];
  for (const line of text.split(/\r?\n/)) {
    if (!line.startsWith('data: ')) continue;
    const value = line.slice(6).trim();
    if (!value || value === '[DONE]') continue;
    try {
      const json = JSON.parse(value);
      chunks.push(json.choices?.[0]?.delta?.content || json.choices?.[0]?.message?.content || '');
    } catch {}
  }
  return chunks.join('').trim();
}

async function sleep(ms) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

async function translateItem(item, attempt = 1) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 120000);
  const prompt = `Translate the following English explanation into natural Indonesian. Preserve markdown formatting exactly. Preserve Japanese text exactly. Return only the translated explanation.\n\n${item.current_explanation}`;

  try {
    const response = await fetch(`${base}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${key}`,
      },
      body: JSON.stringify({
        model,
        messages: [
          { role: 'system', content: 'You translate Japanese learning explanations from English to Indonesian.' },
          { role: 'user', content: prompt },
        ],
        temperature: 0.2,
        max_tokens: maxTokens,
        stream: false,
      }),
      signal: controller.signal,
    });

    const text = await response.text();
    if (!response.ok) throw new Error(`${response.status}: ${text.slice(0, 200)}`);

    const translated = parseResponse(text);
    if (!translated) throw new Error('Empty translation response');
    return translated;
  } catch (error) {
    if (attempt < 3) {
      await sleep(attempt * 4000);
      return translateItem(item, attempt + 1);
    }
    console.warn(`FAILED ${keyOf(item)} :: ${error.message}`);
    return item.current_explanation;
  } finally {
    clearTimeout(timeout);
  }
}

function saveResults() {
  fs.writeFileSync(outputPath, JSON.stringify([...done.values()], null, 2));
}

let completed = 0;
let translatedCount = 0;
let fallbackCount = 0;
let nextIndex = 0;

async function worker(workerId) {
  while (true) {
    const currentIndex = nextIndex;
    if (currentIndex >= pending.length) return;
    nextIndex += 1;

    const item = pending[currentIndex];
    const translated = await translateItem(item);
    const isFallback = translated === item.current_explanation;

    done.set(keyOf(item), {
      ...item,
      translated_explanation: translated,
    });

    completed += 1;
    if (isFallback) fallbackCount += 1; else translatedCount += 1;

    if (completed % 10 === 0 || completed === pending.length) {
      saveResults();
    }

    console.log(`[worker ${workerId}] ${completed}/${pending.length} | translated=${translatedCount} | fallback=${fallbackCount}`);
    await sleep(1000);
  }
}

console.log(`Pending: ${pending.length}; concurrency: ${concurrency}`);
await Promise.all(Array.from({ length: concurrency }, (_, i) => worker(i + 1)));
saveResults();
console.log(`Done. translated=${translatedCount}; fallback=${fallbackCount}; totalSaved=${done.size}`);