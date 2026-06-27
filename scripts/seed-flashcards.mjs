// Run: node scripts/seed-flashcards.mjs
// Seeds test users + flashcard sets for Playwright e2e tests

import fs from "node:fs";
import path from "node:path";
import postgres from "postgres";
import bcrypt from "bcryptjs";

const DEFAULT_DATABASE_URL = "postgresql://postgres:root@localhost:5432/kursus_jepang";
const AUDIO_LINK_URL = "https://audio.eupgroup.net/audio/getLink";
const AUDIO_BASE_URL = "https://audio.eupgroup.net/audios/";

function loadEnv() {
  const envPath = path.resolve(".env");
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, "utf8").split(/\r?\n/);
  for (const line of lines) {
    const match = line.match(/^\s*([A-Z_][A-Z0-9_]*)\s*=\s*(.*)\s*$/);
    if (!match || process.env[match[1]]) continue;
    process.env[match[1]] = match[2].trim().replace(/^["']|["']$/g, "");
  }
}

// Fetch audio URL from eupgroup TTS API (same service used by theory module)
async function resolveAudioUrl(text) {
  if (!text) return null;
  try {
    const params = new URLSearchParams({
      text,
      talkID: "308",
      speed: "80",
      pitch: "96",
      volume: "100",
      dict: "3",
    });
    const res = await fetch(AUDIO_LINK_URL, {
      method: "POST",
      body: params.toString(),
      headers: { "content-type": "application/x-www-form-urlencoded" },
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) return null;
    const link = (await res.text()).trim();
    if (!link) return null;
    return link.startsWith("http") ? link : `${AUDIO_BASE_URL}${link.replace(/^comp=/, "")}`;
  } catch {
    return null;
  }
}

async function upsertUser(sql, user) {
  const passwordHash = await bcrypt.hash(user.password, 10);
  const [row] = await sql`
    INSERT INTO users (
      id, name, email, password_hash, role,
      allowed_menus, access_expiration_date, created_at
    )
    VALUES (
      ${user.id}, ${user.name}, ${user.email},
      ${passwordHash}, ${user.role},
      ${JSON.stringify(user.allowedMenus)}::jsonb,
      ${user.accessExpirationDate},
      NOW()
    )
    ON CONFLICT (email) DO UPDATE SET
      name = EXCLUDED.name,
      password_hash = EXCLUDED.password_hash,
      role = EXCLUDED.role,
      allowed_menus = EXCLUDED.allowed_menus,
      access_expiration_date = EXCLUDED.access_expiration_date
    RETURNING id, email
  `;
  return row;
}

// Fixed UUIDs so tests can reference them by href
const GROUPS = [
  {
    id: "f0000001-0000-4000-a000-000000000001",
    name: "N5 Dasar",
    description: "Materi flashcard level JLPT N5",
    colorKey: "orange",
    orderIndex: 0,
    status: "published",
  },
  {
    id: "f0000002-0000-4000-a000-000000000002",
    name: "N4 Menengah",
    description: "Materi flashcard level JLPT N4",
    colorKey: "blue",
    orderIndex: 1,
    status: "published",
  },
];

const SETS = [
  {
    id: "fc000001-0000-4000-a000-000000000001",
    groupId: "f0000001-0000-4000-a000-000000000001",
    title: "Kosakata N5",
    description: "Kata kerja dan kata sifat dasar level N5",
    status: "published",
    orderIndex: 0,
    cards: [
      { term: "食べる", reading: "たべる",     definition: "Makan" },
      { term: "飲む",   reading: "のむ",       definition: "Minum" },
      { term: "行く",   reading: "いく",       definition: "Pergi" },
      { term: "来る",   reading: "くる",       definition: "Datang" },
      { term: "見る",   reading: "みる",       definition: "Melihat" },
    ],
  },
  {
    id: "fc000002-0000-4000-a000-000000000002",
    groupId: "f0000001-0000-4000-a000-000000000001",
    title: "Kanji N5",
    description: "Kanji wajib level N5",
    status: "published",
    orderIndex: 1,
    cards: [
      { term: "日", reading: "にち・ひ",   definition: "Hari / Matahari" },
      { term: "月", reading: "がつ・つき", definition: "Bulan" },
      { term: "火", reading: "か・ひ",     definition: "Api" },
      { term: "水", reading: "すい・みず", definition: "Air" },
    ],
  },
  {
    id: "fc000003-0000-4000-a000-000000000003",
    groupId: "f0000002-0000-4000-a000-000000000002",
    title: "Ungkapan Dasar (Draft)",
    description: "Kalimat sapaan — masih dalam draft",
    status: "draft",
    orderIndex: 0,
    cards: [
      { term: "おはようございます", reading: null, definition: "Selamat pagi (formal)" },
    ],
  },
];

async function main() {
  loadEnv();

  const connectionString = process.env.DATABASE_URL || DEFAULT_DATABASE_URL;
  const sql = postgres(connectionString);

  const studentUser = {
    id: "fc0000aa-0000-4000-a000-000000000001",
    name: "Murid Flashcard Demo",
    email: "flashcard.student@example.com",
    password: "flashcardpassword123",
    role: "user",
    allowedMenus: ["flashcard"],
    accessExpirationDate: new Date("2099-12-31T23:59:59.000Z"),
  };

  const adminUser = {
    id: "fc0000bb-0000-4000-a000-000000000002",
    name: "Instruktur Flashcard Demo",
    email: "flashcard.admin@example.com",
    password: "adminflashcard123",
    role: "admin",
    allowedMenus: [],
    accessExpirationDate: null,
  };

  try {
    console.log("Connecting to database...");

    const student = await upsertUser(sql, studentUser);
    const admin = await upsertUser(sql, adminUser);
    console.log(`Seed users ready: ${student.email}, ${admin.email}`);

    // Upsert groups
    for (const group of GROUPS) {
      await sql`
        INSERT INTO flashcard_groups (id, name, description, color_key, order_index, status)
        VALUES (
          ${group.id}, ${group.name}, ${group.description},
          ${group.colorKey}, ${group.orderIndex}, ${group.status}
        )
        ON CONFLICT (id) DO UPDATE SET
          name        = EXCLUDED.name,
          description = EXCLUDED.description,
          color_key   = EXCLUDED.color_key,
          order_index = EXCLUDED.order_index,
          status      = EXCLUDED.status,
          updated_at  = NOW()
      `;
      console.log(`Group "${group.name}" upserted`);
    }

    for (const set of SETS) {
      await sql`
        INSERT INTO flashcard_sets (id, group_id, title, description, status, order_index)
        VALUES (
          ${set.id}, ${set.groupId}, ${set.title}, ${set.description},
          ${set.status}, ${set.orderIndex}
        )
        ON CONFLICT (id) DO UPDATE SET
          group_id    = EXCLUDED.group_id,
          title       = EXCLUDED.title,
          description = EXCLUDED.description,
          status      = EXCLUDED.status,
          order_index = EXCLUDED.order_index,
          updated_at  = NOW()
      `;

      // Fetch audio URLs for each card term
      console.log(`  Fetching audio for "${set.title}"...`);
      const cardsWithAudio = await Promise.all(
        set.cards.map(async (c) => {
          const audioUrl = await resolveAudioUrl(c.term);
          if (audioUrl) console.log(`    ✓ ${c.term}`);
          else console.log(`    - ${c.term} (no audio)`);
          return { ...c, audioUrl };
        })
      );

      // Replace cards for this set
      await sql`DELETE FROM flashcard_cards WHERE set_id = ${set.id}`;

      if (cardsWithAudio.length > 0) {
        await sql`
          INSERT INTO flashcard_cards ${sql(
            cardsWithAudio.map((c, i) => ({
              set_id: set.id,
              term: c.term,
              reading: c.reading ?? null,
              definition: c.definition,
              audio_url: c.audioUrl ?? null,
              order_index: i,
            })),
            "set_id",
            "term",
            "reading",
            "definition",
            "audio_url",
            "order_index"
          )}
        `;
      }

      console.log(`Set "${set.title}" upserted with ${cardsWithAudio.length} cards`);
    }

    console.log("\nFlashcard seed complete.");
  } finally {
    await sql.end();
  }
}

main().catch((e) => {
  console.error("Seed error:", e.message);
  process.exit(1);
});
