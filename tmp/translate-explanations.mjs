import fs from 'fs';
import fetch from 'node-fetch';

// Load English explanations
const data = JSON.parse(fs.readFileSync('tmp/english-explanations-to-translate.json', 'utf8'));
const apiBaseUrl = process.env.AI_BASE_URL || 'https://ai.bikinpage.com/v1';
const model = process.env.AI_MODEL || 'os';

console.log(`Loaded ${data.length} items to translate`);
console.log(`Using model: ${model}`);

// Split into batches of 10
const batchSize = 10;
const batches = [];
for (let i = 0; i < data.length; i += batchSize) {
  batches.push(data.slice(i, i + batchSize));
}

console.log(`Split into ${batches.length} batches of ${batchSize}`);

// Process each batch
const translated = [];
let processed = 0;

for (let i = 0; i < batches.length; i++) {
  const batch = batches[i];
  console.log(`Processing batch ${i + 1}/${batches.length}...`);
  
  // Build prompt for this batch
  const prompt = `Translate the following English explanations to Indonesian. 
The explanations are for JLPT N2 and N3 Japanese language questions.
Keep the markdown formatting (##, **, etc.) intact.
Translate all English text to natural Indonesian.
Keep Japanese text (kanji, hiragana, katakana) as-is.
Keep technical terms like "kun-yomi", "on-yomi", "te-form", "na-adjective", "i-adjective" as-is.

${batch.map((item, idx) => `
---
Item ${idx + 1}:
${item.current_explanation}
---
`).join('\n')}

Return ONLY the translated explanations, separated by "===SEPARATOR===", in the same order. Do not include any other text.`;

  try {
    const response = await fetch(`${apiBaseUrl}/chat/completions`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.AI_API_KEY}`
      },
      body: JSON.stringify({
        model,
        messages: [
          {
            role: 'system',
            content: 'You are a professional translator specializing in Japanese language learning materials. Translate English to natural Indonesian while preserving all formatting and Japanese text.'
          },
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.3,
        max_tokens: 8000
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error(`API error for batch ${i + 1}: ${response.status} ${errorText}`);
      // Add untranslated items
      for (const item of batch) {
        translated.push({
          ...item,
          translated_explanation: item.current_explanation
        });
      }
      continue;
    }

    const result = await response.json();
    const content = result.choices[0].message.content;
    
    // Split by separator
    const parts = content.split('===SEPARATOR===').map(p => p.trim());
    
    if (parts.length !== batch.length) {
      console.warn(`Warning: batch ${i + 1} returned ${parts.length} parts, expected ${batch.length}`);
    }
    
    for (let j = 0; j < batch.length; j++) {
      const item = batch[j];
      const translatedText = parts[j] || item.current_explanation;
      translated.push({
        ...item,
        translated_explanation: translatedText
      });
      processed++;
    }
    
    console.log(`  Batch ${i + 1} done. Total processed: ${processed}/${data.length}`);
    
    // Save progress periodically
    if ((i + 1) % 5 === 0 || i === batches.length - 1) {
      fs.writeFileSync('tmp/translated-explanations.json', JSON.stringify(translated, null, 2));
      console.log(`  Progress saved to tmp/translated-explanations.json`);
    }
    
  } catch (error) {
    console.error(`Error processing batch ${i + 1}:`, error.message);
    // Add untranslated items
    for (const item of batch) {
      translated.push({
        ...item,
        translated_explanation: item.current_explanation
      });
    }
  }
}

// Final save
fs.writeFileSync('tmp/translated-explanations.json', JSON.stringify(translated, null, 2));
console.log(`\nTranslation complete! ${translated.length} items saved to tmp/translated-explanations.json`);
