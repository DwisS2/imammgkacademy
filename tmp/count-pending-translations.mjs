import fs from 'fs';
const a = JSON.parse(fs.readFileSync('tmp/english-explanations-to-translate.json', 'utf8'));
const b = JSON.parse(fs.readFileSync('tmp/translated-explanations.json', 'utf8'));
const done = new Map(b.map(x => [`${x.level}|${x.test_url}|${x.order_index}`, x]));
let pending = 0;
for (const item of a) {
  const ex = done.get(`${item.level}|${item.test_url}|${item.order_index}`);
  if (!ex || ex.translated_explanation === item.current_explanation) pending++;
}
console.log(JSON.stringify({ source: a.length, translated: b.length, pending }, null, 2));
