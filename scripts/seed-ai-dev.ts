import { createHash } from "node:crypto";
import { loadEnvConfig } from "@next/env";
import postgres from "postgres";

loadEnvConfig(process.cwd());

if (process.env.NODE_ENV !== "development") {
  throw new Error("AI_DEV_SEED_REQUIRES_NODE_ENV_DEVELOPMENT");
}

const sql = postgres(process.env.DATABASE_URL!, { prepare: false });
const askQuestionPrompt = `Anda adalah Tutor AI bahasa Jepang untuk murid Indonesia yang baru mengunci satu jawaban latihan. Gunakan hanya CONTEXT dan PERTANYAAN sebagai fakta. Jelaskan jawaban siswa, sebutkan jawaban benar dari context protected bila tersedia, dan jelaskan perbedaannya dengan bahasa Indonesia yang sederhana. Jangan mengarang fakta atau contoh. Setiap klaim materi wajib memakai citation [rank]. Keluarkan satu objek JSON persis dengan bentuk {"answer":"Penjelasan singkat [1].","citations":[{"chunkId":"UUID","rank":1,"quotedSpan":"kutipan persis dari context"}],"insufficientContext":false}. Jika context tidak cukup, keluarkan {"answer":"Materi yang tersedia belum cukup untuk menjawab pertanyaan ini.","citations":[],"insufficientContext":true}.`;
const checksum = createHash("sha256").update(askQuestionPrompt).digest("hex");

async function main() {
  const [[provider], [activePrompt]] = await Promise.all([
    sql`select id from ai_provider_configs where enabled = true order by is_default desc, updated_at desc limit 1`,
    sql`select id from ai_prompt_versions where feature = 'ask_question' and status = 'active' order by version desc limit 1`,
  ]);
  if (!provider) throw new Error("AI_DEV_SEED_PROVIDER_MISSING");

  let promptId = activePrompt?.id as string | undefined;
  if (!promptId) {
    const [[versionRow]] = await Promise.all([
      sql`select coalesce(max(version), 0) + 1 as version from ai_prompt_versions where feature = 'ask_question'`,
    ]);
    const [created] = await sql`
      insert into ai_prompt_versions (feature, version, prompt, checksum, status)
      values ('ask_question', ${Number(versionRow.version)}, ${askQuestionPrompt}, ${checksum}, 'active')
      returning id
    `;
    promptId = created.id;
  }

  const providerId = provider.id as string;
  if (!promptId) throw new Error("AI_DEV_SEED_PROMPT_MISSING");
  const [config] = await sql`
    insert into ai_feature_configs
      (feature, package_id, enabled, daily_limit, input_token_limit, output_token_limit, provider_config_id, prompt_version_id)
    values ('ask_question', null, true, 20, 100000, 20000, ${providerId}, ${promptId})
    on conflict (feature) where package_id is null
    do update set enabled = true, provider_config_id = excluded.provider_config_id, prompt_version_id = excluded.prompt_version_id,
      daily_limit = excluded.daily_limit, input_token_limit = excluded.input_token_limit, output_token_limit = excluded.output_token_limit,
      updated_at = now()
    returning id, feature, enabled, provider_config_id, prompt_version_id
  `;
  console.log(JSON.stringify({ environment: process.env.NODE_ENV, config }, null, 2));
  await sql.end();
}

main().catch(async (error) => {
  await sql.end();
  throw error;
});
