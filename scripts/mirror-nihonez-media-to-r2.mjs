import { createHash } from "node:crypto";
import { readFile, writeFile } from "node:fs/promises";
import { HeadObjectCommand, PutObjectCommand, S3Client } from "@aws-sdk/client-s3";

await loadEnv(".env");
await loadEnv(".env.local");
const bucket = process.env.R2_BUCKET_NAME;
if (!bucket || !process.env.R2_ACCOUNT_ID || !process.env.R2_ACCESS_KEY_ID || !process.env.R2_SECRET_ACCESS_KEY) throw new Error("Missing R2 credentials");
const r2 = new S3Client({ region: "auto", endpoint: `https://${process.env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`, credentials: { accessKeyId: process.env.R2_ACCESS_KEY_ID, secretAccessKey: process.env.R2_SECRET_ACCESS_KEY } });
const mirrorCache = new Map();

const files = await Promise.all(["n5", "n4", "n3", "n2", "n1"].map(async (level) => {
  const path = `scripts/output/nihonez-${level}.json`;
  return { level, path, questions: JSON.parse(await readFile(path, "utf8")) };
}));
const urls = [...new Set(files.flatMap(({ questions }) => questions.flatMap((question) => [
  ...(question.sourceImageUrls || question.imageUrls || []),
  question.sourceAudioUrl || question.audioUrl,
].filter((url) => url && !url.startsWith("r2://")))))];
let completed = 0;
await runPool(urls, 8, async (url) => {
  await mirror(url);
  completed++;
  if (completed % 50 === 0 || completed === urls.length) console.log(`Media: ${completed}/${urls.length}`);
});

for (const { level, path, questions } of files) {
  let references = 0;
  for (const question of questions) {
    question.imageUrls = await Promise.all((question.sourceImageUrls || question.imageUrls || []).map(mirror));
    question.audioUrl = question.sourceAudioUrl || question.audioUrl ? await mirror(question.sourceAudioUrl || question.audioUrl) : null;
    references += question.imageUrls.length + (question.audioUrl ? 1 : 0);
  }
  await writeFile(path, `${JSON.stringify(questions, null, 2)}\n`, "utf8");
  console.log(`${level.toUpperCase()}: ${references} media references mirrored`);
}

async function mirror(url) {
  if (!url || url.startsWith("r2://")) return url;
  if (mirrorCache.has(url)) return mirrorCache.get(url);
  const pending = mirrorUncached(url);
  mirrorCache.set(url, pending);
  try {
    return await pending;
  } catch (error) {
    mirrorCache.delete(url);
    throw error;
  }
}

async function mirrorUncached(url) {
  const pathname = new URL(url).pathname;
  const extension = pathname.match(/\.([a-zA-Z0-9]{2,5})$/)?.[1]?.toLowerCase() || "bin";
  const key = `jlpt-exam/media/${createHash("sha256").update(url).digest("hex")}.${extension}`;
  try { await r2.send(new HeadObjectCommand({ Bucket: bucket, Key: key })); return `r2://${key}`; } catch {}
  const response = await fetch(url);
  if (!response.ok) throw new Error(`Failed ${response.status}: ${url}`);
  const body = new Uint8Array(await response.arrayBuffer());
  await r2.send(new PutObjectCommand({ Bucket: bucket, Key: key, Body: body, ContentType: response.headers.get("content-type") || undefined, CacheControl: "private, max-age=31536000, immutable" }));
  return `r2://${key}`;
}

async function loadEnv(path) {
  try { for (const line of (await readFile(path, "utf8")).split(/\r?\n/)) { const match = line.match(/^([^#=]+)=(.*)$/); if (match && !process.env[match[1]]) process.env[match[1]] = match[2].replace(/^['"]|['"]$/g, ""); } } catch {}
}

async function runPool(items, concurrency, worker) {
  let next = 0;
  await Promise.all(Array.from({ length: Math.min(concurrency, items.length) }, async () => {
    while (next < items.length) {
      const item = items[next++];
      await worker(item);
    }
  }));
}
