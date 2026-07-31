const controller = new AbortController();
const timeout = setTimeout(() => controller.abort(), 60000);

try {
  const response = await fetch(`${process.env.AI_BASE_URL}/chat/completions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${process.env.AI_API_KEY}`,
    },
    body: JSON.stringify({
      model: process.env.AI_MODEL,
      messages: [{ role: 'user', content: 'Terjemahkan ke bahasa Indonesia: **Correct Answer**: This is correct.' }],
      max_tokens: 50,
      stream: false,
    }),
    signal: controller.signal,
  });
  clearTimeout(timeout);
  console.log(`Status: ${response.status}`);
  console.log(`Content-Type: ${response.headers.get('content-type')}`);
  console.log(await response.text());
} catch (error) {
  clearTimeout(timeout);
  console.error(error.name, error.message);
  process.exitCode = 1;
}