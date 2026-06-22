import { S3Client, DeleteObjectCommand, DeleteObjectsCommand } from "@aws-sdk/client-s3";

export const r2 = new S3Client({
  region: "auto",
  endpoint: `https://${process.env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
  credentials: {
    accessKeyId: process.env.R2_ACCESS_KEY_ID!,
    secretAccessKey: process.env.R2_SECRET_ACCESS_KEY!,
  },
  // Disable automatic checksum — keeps presigned URLs clean for browser direct upload
  requestChecksumCalculation: "when_required",
  responseChecksumValidation: "when_required",
});

export function r2KeyFromUrl(fileUrl: string): string | null {
  const baseUrl = process.env.NEXT_PUBLIC_R2_URL;
  if (!baseUrl) return null;
  const prefix = `https://${baseUrl}/`;
  if (!fileUrl.startsWith(prefix)) return null;
  return fileUrl.slice(prefix.length);
}

export async function deleteR2Objects(fileUrls: string[]): Promise<void> {
  const keys = fileUrls.map(r2KeyFromUrl).filter(Boolean) as string[];
  if (keys.length === 0) return;
  if (keys.length === 1) {
    await r2.send(new DeleteObjectCommand({ Bucket: process.env.R2_BUCKET_NAME!, Key: keys[0] }));
    return;
  }
  await r2.send(new DeleteObjectsCommand({
    Bucket: process.env.R2_BUCKET_NAME!,
    Delete: { Objects: keys.map((Key) => ({ Key })) },
  }));
}
