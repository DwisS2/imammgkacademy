import fs from 'fs';
import fetch from 'node-fetch';

const source = JSON.parse(fs.readFileSync('tmp/english-explanations-to-translate.json', 'utf8'));
const outputPath = 'tmp/translated-explanations.json';
const existing = fs.existsSync(outputPath) ? JSON.parse(fs.readFileSync(outputPath, 'utf8')) : [];
const done = new Map(existing.map(item => [`${item.level}|${item.test_url}|${item.order_index}`, item]));
const data = source.filter(item => !done.has(`${item.level}|${item.test_url}|${item.order_index}`) || done.get(`${item.level}|${item.test_url}|${item.order_index}`).translated_explanation === item.current_explanation);

const base = process.env.AI_BASE_URL || 'https://ai.bikinpage.com/v1';
const key = process.env.AI_API_KEY;
const model = process.env.AI_MODEL || 'bikinpage';
const batchSize = Number(process.env.BATCH_SIZE || 5);
if (!key) throw new Error('AI_API_KEY not set');

function parseResponse(text) {
  try { return JSON.parse(text)?.choices?.[0]?.message?.content || ''; } catch {}
  const chunks = [];
  for (const line of text.split(/\r?\n/)) {
    if (!line.startsWith('data: ')) continue;
    const value = line.slice(6).trim();
    if (value === '[DONE]') continue;
    try {
      const json = JSON.parse(value);
      chunks.push(json.choices?.[0]?.delta?.content || json.choices?.[0]?.message?.content || '');
    } catch {}
  }
  return chunks.join('');
}

async function request(batch, attempt = 1) {
  const prompt = `Translate each English explanation below into natural Indonesian. Preserve markdown and Japanese text. Return exactly ${batch.length} translations separated by ===SEPARATOR=== and no other text.\n\n${batch.map((x, i) => `ITEM ${i + 1}\n${x.current_explanation}`).join('\n\n')}`;
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 180000);
  try {
    const response = await fetch(`${base}/chat/completions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${key}` },
      body: JSON.stringify({ model, messages: [{ role: 'system', content: 'You translate Japanese learning explanations from English to Indonesian.' }, { role: 'user', content: prompt }], temperature: 0.2, max_tokens: Math.min(12000, batch.length * 700), stream: false }),
      signal: controller.signal,
    });
    const text = await response.text();
    if (!response.ok) throw new Error(`${response.status}: ${text.slice(0, 200)}`);
    const content = parseResponse(text);
    const parts = content.split('===SEPARATOR===').map(x => x.trim());
    if (parts.length !== batch.length) throw new Error(`Expected ${batch.length} translations, received ${parts.length}`);
    return parts;
  } catch (error) {
    if (attempt < 3) {
      console.warn(`Retry batch (${attempt}): ${error.message}`);
      await new Promise(resolve => setTimeout(resolve, attempt * 5000));
      return request(batch, attempt + 1);
    }
    throw error;
  } finally { clearTimeout(timeout); }
}

(async () => {
  console.log(`Remaining: ${data.length}; batch size: ${batchSize}`);
  for (let i = 0; i < data.length; i += batchSize) {
    const batch = data.slice(i, i + batchSize);
    try {
      const parts = await request(batch);
      parts.forEach((translated, index) => done.set(`${batch[index].level}|${batch[index].test_url}|${batch[index].order_index}`, { ...batch[index], translated_explanation: translated }));
      fs.writeFileSync(outputPath, JSON.stringify([...done.values()], null, 2));
      console.log(`Completed ${Math.min(i + batch.length, data.length)}/${data.length}`);
      await new Promise(resolve => setTimeout(resolve, 2000)); // 2 second delay between batches
    } catch (error) {
      console.error(`Batch failed at ${i}: ${error.message}`);
    }
  }
  console.log(`Saved ${done.size} items`);
})();