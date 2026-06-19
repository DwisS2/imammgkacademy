import fs from "node:fs";
import path from "node:path";
import postgres from "postgres";
import bcrypt from "bcryptjs";

const DEFAULT_DATABASE_URL = "postgresql://postgres:root@localhost:5432/kursus_jepang";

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

function youtubeIdFromUrl(url) {
  const match = url.match(
    /(?:youtube\.com\/watch\?v=|youtu\.be\/|youtube\.com\/embed\/)([a-zA-Z0-9_-]{11})/
  );
  if (!match) {
    throw new Error(`Invalid YouTube URL in seed data: ${url}`);
  }
  return match[1];
}

function r2AttachmentUrl(key) {
  const baseUrl = process.env.NEXT_PUBLIC_R2_URL;
  if (!baseUrl) return null;
  return `https://${baseUrl.replace(/^https?:\/\//, "").replace(/\/$/, "")}/${key}`;
}

const playlists = [
  {
    id: "8d35252b-4e58-43ad-9dc8-6f09f9b60f1f",
    title: "N5 Starter: Hiragana, Salam, dan Kalimat Dasar",
    description: "Materi awal untuk murid baru: membaca kana, sapaan harian, dan pola kalimat paling dasar.",
    status: "published",
    orderIndex: 10,
  },
  {
    id: "9fbdf283-5d16-48f8-a0dc-d53fe7c49091",
    title: "N5 Grammar Core",
    description: "Urutan belajar partikel dan pola kalimat N5 dengan contoh percakapan pendek.",
    status: "published",
    orderIndex: 20,
  },
  {
    id: "e5a28b5d-2495-43fc-a607-51e7f2cf4ec1",
    title: "Kaigofukushi: Kosakata Kerja Lapangan",
    description: "Kosakata dan frasa yang sering muncul di tempat kerja care worker.",
    status: "published",
    orderIndex: 30,
  },
  {
    id: "f7778efe-bf06-49cf-bd5e-3fdaf72c1fb7",
    title: "Draft: Kelas Percakapan N4",
    description: "Contoh playlist draft untuk memastikan halaman murid hanya menampilkan konten published.",
    status: "draft",
    orderIndex: 99,
  },
];

const videosSeed = [
  {
    id: "d0766d21-1c59-4fe8-8c74-74f36dd7a4c2",
    playlistId: playlists[0].id,
    title: "01 - Cara belajar hiragana dengan urutan yang benar",
    description: "Target belajar, cara menulis, dan kebiasaan review 10 menit setiap hari.",
    youtubeUrl: "https://www.youtube.com/watch?v=jNQXAC9IVRw",
    orderIndex: 10,
    attachmentKey: "video-seed/n5-starter/hiragana-checklist.pdf",
    attachmentName: "Checklist Hiragana N5.pdf",
  },
  {
    id: "f1c7bc56-261e-4010-baf4-502b8161050f",
    playlistId: playlists[0].id,
    title: "02 - Salam harian dan perkenalan diri",
    description: "Latihan aisatsu, memperkenalkan nama, asal, dan pekerjaan.",
    youtubeUrl: "https://www.youtube.com/watch?v=aqz-KE-bpKQ",
    orderIndex: 20,
    attachmentKey: "video-seed/n5-starter/aisatsu-template.pdf",
    attachmentName: "Template Perkenalan Diri.pdf",
  },
  {
    id: "15e67e3e-01cb-4b78-9ce0-d01976bc8f90",
    playlistId: playlists[0].id,
    title: "03 - Pola kalimat A wa B desu",
    description: "Membentuk kalimat identitas, negatif, dan pertanyaan sederhana.",
    youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    orderIndex: 30,
  },
  {
    id: "188d8766-91b0-4ba9-b0f1-12a66d54c7b9",
    playlistId: playlists[1].id,
    title: "01 - Partikel wa, ga, dan no",
    description: "Perbedaan fungsi topik, subjek, dan kepemilikan dalam kalimat dasar.",
    youtubeUrl: "https://youtu.be/jNQXAC9IVRw",
    orderIndex: 10,
    attachmentKey: "video-seed/n5-grammar/particle-map.pdf",
    attachmentName: "Peta Partikel N5.pdf",
  },
  {
    id: "cbad0054-4916-490e-8220-4f17eb1d1ec1",
    playlistId: playlists[1].id,
    title: "02 - Kata kerja masu dan perubahan bentuk negatif",
    description: "Latihan konjugasi tabemasu, ikimasu, shimasu, dan contoh jadwal harian.",
    youtubeUrl: "https://www.youtube.com/embed/aqz-KE-bpKQ",
    orderIndex: 20,
  },
  {
    id: "a55216c7-3453-4c18-8e81-595b91c7d1fe",
    playlistId: playlists[1].id,
    title: "03 - Koko, soko, asoko dan kore, sore, are",
    description: "Kata tunjuk untuk benda dan tempat dengan latihan respons cepat.",
    youtubeUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    orderIndex: 30,
  },
  {
    id: "af2e7413-f9c9-4c6d-8ae2-49fe0bde3b73",
    playlistId: playlists[2].id,
    title: "01 - Kosakata bantuan makan dan minum",
    description: "Frasa dasar saat membantu pengguna layanan makan, minum, dan mencatat kondisi.",
    youtubeUrl: "https://www.youtube.com/watch?v=jNQXAC9IVRw",
    orderIndex: 10,
    attachmentKey: "video-seed/kaigo/mealtime-vocab.pdf",
    attachmentName: "Kosakata Bantuan Makan.pdf",
  },
  {
    id: "c5c87530-b7d6-44ad-b6d7-576d45daa3e4",
    playlistId: playlists[2].id,
    title: "02 - Frasa saat pindah posisi dan berjalan",
    description: "Ungkapan sopan untuk transfer, berjalan, istirahat, dan memastikan keselamatan.",
    youtubeUrl: "https://www.youtube.com/watch?v=aqz-KE-bpKQ",
    orderIndex: 20,
  },
  {
    id: "03cd9c11-1837-439b-8159-2823804fcf68",
    playlistId: playlists[3].id,
    title: "Draft 01 - Percakapan di kombini",
    description: "Video ini sengaja berada di playlist draft untuk validasi admin.",
    youtubeUrl: "https://www.youtube.com/watch?v=jNQXAC9IVRw",
    orderIndex: 10,
  },
];

const progressSeed = [
  { videoId: videosSeed[0].id, isCompleted: true },
  { videoId: videosSeed[1].id, isCompleted: true },
  { videoId: videosSeed[2].id, isCompleted: false },
  { videoId: videosSeed[3].id, isCompleted: true },
];

const notesSeed = [
  {
    videoId: videosSeed[0].id,
    content: "Review gojuuon setiap pagi. Fokus dulu ke a/i/u/e/o lalu tambah baris ka-sa-ta.",
  },
  {
    videoId: videosSeed[3].id,
    content: "wa = topik, ga = penanda subjek yang ditekankan, no = kepemilikan atau penjelas nomina.",
  },
];

const commentsSeed = [
  {
    id: "60e2374b-9841-43af-bd41-988ce74d6911",
    videoId: videosSeed[0].id,
    content: "Sensei, kalau huruf mirip seperti sa dan chi sebaiknya dihafal dengan cara apa?",
    adminReply: "Pisahkan latihan bentuk dan bunyi. Tulis masing-masing 5 kali, lalu baca campuran flashcard tanpa urutan.",
  },
  {
    id: "42cb956e-7d50-4c31-9490-ff240da84afa",
    videoId: videosSeed[3].id,
    content: "Bagian wa dan ga masih sering tertukar saat membuat kalimat sendiri.",
    adminReply: "Mulai dari kalimat pendek. Pakai wa saat memperkenalkan topik, lalu pakai ga saat menjawab siapa/apa yang melakukan aksi.",
  },
  {
    id: "8b402aa7-e4b8-4721-82c8-e95e62c2cb5a",
    videoId: videosSeed[6].id,
    content: "Apakah kata kaijo bisa dipakai untuk semua bantuan aktivitas harian?",
    adminReply: null,
  },
];

async function upsertUser(sql, user) {
  const passwordHash = await bcrypt.hash(user.password, 10);
  const [row] = await sql`
    INSERT INTO users (
      id,
      name,
      email,
      password_hash,
      role,
      allowed_menus,
      access_expiration_date,
      created_at
    )
    VALUES (
      ${user.id},
      ${user.name},
      ${user.email},
      ${passwordHash},
      ${user.role},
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

async function main() {
  loadEnv();

  const connectionString = process.env.DATABASE_URL || DEFAULT_DATABASE_URL;
  const sql = postgres(connectionString);
  const r2Enabled = Boolean(process.env.NEXT_PUBLIC_R2_URL);

  const studentUser = {
    id: "b7d9ba7e-7841-48d6-ac7d-67433ab81b38",
    name: "Murid Video Demo",
    email: "video.student@example.com",
    password: "videopassword123",
    role: "user",
    allowedMenus: ["video-learning"],
    accessExpirationDate: new Date("2099-12-31T23:59:59.000Z"),
  };

  const adminUser = {
    id: "28ea1cbd-8f24-48d1-a898-ac10ec528217",
    name: "Instruktur Video Demo",
    email: "video.admin@example.com",
    password: "adminvideo123",
    role: "admin",
    allowedMenus: [],
    accessExpirationDate: null,
  };

  try {
    console.log("Connecting to database...");

    const student = await upsertUser(sql, studentUser);
    const admin = await upsertUser(sql, adminUser);
    console.log(`Seed users ready: ${student.email}, ${admin.email}`);

    await sql`
      INSERT INTO video_playlists ${sql(
        playlists.map((playlist) => ({
          id: playlist.id,
          title: playlist.title,
          description: playlist.description,
          status: playlist.status,
          order_index: playlist.orderIndex,
        })),
        "id",
        "title",
        "description",
        "status",
        "order_index"
      )}
      ON CONFLICT (id) DO UPDATE SET
        title = EXCLUDED.title,
        description = EXCLUDED.description,
        status = EXCLUDED.status,
        order_index = EXCLUDED.order_index,
        updated_at = NOW()
    `;
    console.log(`Playlists upserted: ${playlists.length}`);

    const videos = videosSeed.map((video) => ({
      id: video.id,
      playlist_id: video.playlistId,
      title: video.title,
      description: video.description,
      youtube_url: video.youtubeUrl,
      youtube_id: youtubeIdFromUrl(video.youtubeUrl),
      order_index: video.orderIndex,
      attachment_url: video.attachmentKey ? r2AttachmentUrl(video.attachmentKey) : null,
      attachment_name: video.attachmentKey && r2Enabled ? video.attachmentName : null,
    }));

    await sql`
      INSERT INTO videos ${sql(
        videos,
        "id",
        "playlist_id",
        "title",
        "description",
        "youtube_url",
        "youtube_id",
        "order_index",
        "attachment_url",
        "attachment_name"
      )}
      ON CONFLICT (id) DO UPDATE SET
        playlist_id = EXCLUDED.playlist_id,
        title = EXCLUDED.title,
        description = EXCLUDED.description,
        youtube_url = EXCLUDED.youtube_url,
        youtube_id = EXCLUDED.youtube_id,
        order_index = EXCLUDED.order_index,
        attachment_url = EXCLUDED.attachment_url,
        attachment_name = EXCLUDED.attachment_name,
        updated_at = NOW()
    `;
    console.log(`Videos upserted: ${videos.length}`);

    await sql`
      INSERT INTO video_progress ${sql(
        progressSeed.map((progress) => ({
          user_id: student.id,
          video_id: progress.videoId,
          is_completed: progress.isCompleted,
          completed_at: progress.isCompleted ? new Date() : null,
        })),
        "user_id",
        "video_id",
        "is_completed",
        "completed_at"
      )}
      ON CONFLICT (user_id, video_id) DO UPDATE SET
        is_completed = EXCLUDED.is_completed,
        completed_at = EXCLUDED.completed_at
    `;
    console.log(`Progress rows upserted: ${progressSeed.length}`);

    await sql`
      INSERT INTO video_notes ${sql(
        notesSeed.map((note) => ({
          user_id: student.id,
          video_id: note.videoId,
          content: note.content,
        })),
        "user_id",
        "video_id",
        "content"
      )}
      ON CONFLICT (user_id, video_id) DO UPDATE SET
        content = EXCLUDED.content,
        updated_at = NOW()
    `;
    console.log(`Notes upserted: ${notesSeed.length}`);

    await sql`
      INSERT INTO video_comments ${sql(
        commentsSeed.map((comment) => ({
          id: comment.id,
          video_id: comment.videoId,
          user_id: student.id,
          content: comment.content,
          admin_reply: comment.adminReply,
          admin_replied_at: comment.adminReply ? new Date() : null,
        })),
        "id",
        "video_id",
        "user_id",
        "content",
        "admin_reply",
        "admin_replied_at"
      )}
      ON CONFLICT (id) DO UPDATE SET
        video_id = EXCLUDED.video_id,
        user_id = EXCLUDED.user_id,
        content = EXCLUDED.content,
        admin_reply = EXCLUDED.admin_reply,
        admin_replied_at = EXCLUDED.admin_replied_at
    `;
    console.log(`Comments upserted: ${commentsSeed.length}`);

    if (!r2Enabled) {
      console.log("NEXT_PUBLIC_R2_URL is not set. Attachment metadata was skipped to avoid broken PDF previews.");
    }

    console.log("");
    console.log("Video seed credentials:");
    console.log(`Student: ${studentUser.email} / ${studentUser.password}`);
    console.log(`Admin:   ${adminUser.email} / ${adminUser.password}`);
    console.log("");
    console.log("Video seeding finished successfully.");
  } catch (err) {
    console.error("Video seeding failed:", err);
    process.exit(1);
  } finally {
    await sql.end();
  }
}

main();
