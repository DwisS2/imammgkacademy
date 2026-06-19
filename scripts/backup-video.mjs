import fs from "node:fs";
import path from "node:path";
import postgres from "postgres";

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

function escapeSqlValue(val) {
  if (val === null || val === undefined) {
    return "NULL";
  }
  if (typeof val === "boolean") {
    return val ? "TRUE" : "FALSE";
  }
  if (typeof val === "number") {
    return `${val}`;
  }
  if (val instanceof Date) {
    return `'${val.toISOString()}'`;
  }
  if (typeof val === "object") {
    // If it's a Date parsed by postgres client
    if (typeof val.toISOString === "function") {
      return `'${val.toISOString()}'`;
    }
    return `'${JSON.stringify(val).replace(/'/g, "''")}'`;
  }
  // Default string escaping
  return `'${String(val).replace(/'/g, "''")}'`;
}

async function main() {
  loadEnv();
  const connectionString = process.env.DATABASE_URL || DEFAULT_DATABASE_URL;
  const sql = postgres(connectionString);

  const backupDir = path.resolve("backups");
  if (!fs.existsSync(backupDir)) {
    fs.mkdirSync(backupDir);
  }

  const timestamp = new Date().toISOString().slice(0, 10);
  const backupPath = path.join(backupDir, `backup-video-learning-${timestamp}.sql`);

  try {
    console.log("Membaca DDL skema tabel dari migration file...");
    const migrationPath = path.resolve("drizzle/0005_melted_paibok.sql");
    let ddlContent = "";
    if (fs.existsSync(migrationPath)) {
      ddlContent = fs.readFileSync(migrationPath, "utf8");
      // Clean up drizzle specific comment breakpoints
      ddlContent = ddlContent.replace(/--> statement-breakpoint/g, "\n");
    } else {
      console.warn("Peringatan: File migration drizzle/0005_melted_paibok.sql tidak ditemukan. DDL skema dilewati.");
    }

    console.log("Membaca data dari database local...");
    
    // Fetch data
    const playlists = await sql`SELECT * FROM video_playlists ORDER BY order_index ASC, created_at ASC`;
    const videos = await sql`SELECT * FROM videos ORDER BY order_index ASC, created_at ASC`;
    const progress = await sql`SELECT * FROM video_progress`;
    const notes = await sql`SELECT * FROM video_notes`;
    const comments = await sql`SELECT * FROM video_comments ORDER BY created_at ASC`;

    let sqlContent = `-- =========================================================================\n`;
    sqlContent += `-- BACKUP SKEMA DAN DATA FITUR VIDEO LEARNING\n`;
    sqlContent += `-- Tanggal Ekspor: ${new Date().toLocaleString("id-ID")}\n`;
    sqlContent += `-- =========================================================================\n\n`;

    sqlContent += `BEGIN;\n\n`;

    if (ddlContent) {
      sqlContent += `-- =========================================================================\n`;
      sqlContent += `-- 1. DDL: PEMBUATAN TABEL DAN KONSTRUK\n`;
      sqlContent += `-- =========================================================================\n\n`;
      sqlContent += ddlContent;
      sqlContent += `\n\n`;
    }

    sqlContent += `-- =========================================================================\n`;
    sqlContent += `-- 2. DATA: INSERT STATEMENTS (MASTER CONTENT)\n`;
    sqlContent += `-- =========================================================================\n\n`;

    // 1. video_playlists
    sqlContent += `-- -------------------------------------------------------------------------\n`;
    sqlContent += `-- Table: video_playlists (Total: ${playlists.length} baris)\n`;
    sqlContent += `-- -------------------------------------------------------------------------\n`;
    for (const row of playlists) {
      const cols = ["id", "title", "description", "status", "order_index", "created_at", "updated_at"];
      const vals = cols.map(col => escapeSqlValue(row[col === "order_index" ? "order_index" : col])).join(", ");
      sqlContent += `INSERT INTO video_playlists (${cols.map(c => `"${c}"`).join(", ")}) VALUES (${vals}) ON CONFLICT (id) DO UPDATE SET ` +
        `title = EXCLUDED.title, description = EXCLUDED.description, status = EXCLUDED.status, order_index = EXCLUDED.order_index, updated_at = EXCLUDED.updated_at;\n`;
    }
    sqlContent += `\n`;

    // 2. videos
    sqlContent += `-- -------------------------------------------------------------------------\n`;
    sqlContent += `-- Table: videos (Total: ${videos.length} baris)\n`;
    sqlContent += `-- -------------------------------------------------------------------------\n`;
    for (const row of videos) {
      const cols = ["id", "playlist_id", "title", "description", "youtube_url", "youtube_id", "order_index", "attachment_url", "attachment_name", "created_at", "updated_at"];
      const vals = cols.map(col => escapeSqlValue(row[col === "order_index" ? "order_index" : col])).join(", ");
      sqlContent += `INSERT INTO videos (${cols.map(c => `"${c}"`).join(", ")}) VALUES (${vals}) ON CONFLICT (id) DO UPDATE SET ` +
        `playlist_id = EXCLUDED.playlist_id, title = EXCLUDED.title, description = EXCLUDED.description, youtube_url = EXCLUDED.youtube_url, youtube_id = EXCLUDED.youtube_id, order_index = EXCLUDED.order_index, attachment_url = EXCLUDED.attachment_url, attachment_name = EXCLUDED.attachment_name, updated_at = EXCLUDED.updated_at;\n`;
    }
    sqlContent += `\n`;

    sqlContent += `-- =========================================================================\n`;
    sqlContent += `-- 3. DATA: INSERT STATEMENTS (USER INTERACTIONS)\n`;
    sqlContent += `-- NOTE: Silakan hapus/abaikan jika hanya ingin mengimpor konten playlist & video saja.\n`;
    sqlContent += `-- =========================================================================\n\n`;

    // 3. video_progress
    sqlContent += `-- -------------------------------------------------------------------------\n`;
    sqlContent += `-- Table: video_progress (Total: ${progress.length} baris)\n`;
    sqlContent += `-- -------------------------------------------------------------------------\n`;
    for (const row of progress) {
      const cols = ["id", "user_id", "video_id", "is_completed", "completed_at", "created_at"];
      const vals = cols.map(col => escapeSqlValue(row[col === "is_completed" ? "is_completed" : col])).join(", ");
      sqlContent += `INSERT INTO video_progress (${cols.map(c => `"${c}"`).join(", ")}) SELECT ${vals} WHERE EXISTS (SELECT 1 FROM users WHERE id = ${escapeSqlValue(row.user_id)}) ON CONFLICT (user_id, video_id) DO UPDATE SET ` +
        `is_completed = EXCLUDED.is_completed, completed_at = EXCLUDED.completed_at;\n`;
    }
    sqlContent += `\n`;

    // 4. video_notes
    sqlContent += `-- -------------------------------------------------------------------------\n`;
    sqlContent += `-- Table: video_notes (Total: ${notes.length} baris)\n`;
    sqlContent += `-- -------------------------------------------------------------------------\n`;
    for (const row of notes) {
      const cols = ["id", "user_id", "video_id", "content", "created_at", "updated_at"];
      const vals = cols.map(col => escapeSqlValue(row[col])).join(", ");
      sqlContent += `INSERT INTO video_notes (${cols.map(c => `"${c}"`).join(", ")}) SELECT ${vals} WHERE EXISTS (SELECT 1 FROM users WHERE id = ${escapeSqlValue(row.user_id)}) ON CONFLICT (user_id, video_id) DO UPDATE SET ` +
        `content = EXCLUDED.content, updated_at = EXCLUDED.updated_at;\n`;
    }
    sqlContent += `\n`;

    // 5. video_comments
    sqlContent += `-- -------------------------------------------------------------------------\n`;
    sqlContent += `-- Table: video_comments (Total: ${comments.length} baris)\n`;
    sqlContent += `-- -------------------------------------------------------------------------\n`;
    for (const row of comments) {
      const cols = ["id", "video_id", "user_id", "content", "admin_reply", "admin_replied_at", "created_at"];
      const vals = cols.map(col => escapeSqlValue(row[col])).join(", ");
      sqlContent += `INSERT INTO video_comments (${cols.map(c => `"${c}"`).join(", ")}) SELECT ${vals} WHERE EXISTS (SELECT 1 FROM users WHERE id = ${escapeSqlValue(row.user_id)}) ON CONFLICT (id) DO UPDATE SET ` +
        `content = EXCLUDED.content, admin_reply = EXCLUDED.admin_reply, admin_replied_at = EXCLUDED.admin_replied_at;\n`;
    }
    sqlContent += `\n`;

    sqlContent += `COMMIT;\n`;

    fs.writeFileSync(backupPath, sqlContent, "utf8");
    console.log(`\nBackup DDL + Data berhasil dibuat!`);
    console.log(`File tujuan: backups/${path.basename(backupPath)}`);
    console.log(`Jumlah playlist: ${playlists.length}`);
    console.log(`Jumlah video   : ${videos.length}`);
  } catch (err) {
    console.error("Backup gagal:", err);
  } finally {
    await sql.end();
  }
}

main();
