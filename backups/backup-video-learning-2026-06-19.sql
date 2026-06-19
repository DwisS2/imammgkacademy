-- =========================================================================
-- BACKUP SKEMA DAN DATA FITUR VIDEO LEARNING
-- Tanggal Ekspor: 20/6/2026, 00.28.44
-- =========================================================================

BEGIN;

-- =========================================================================
-- 1. DDL: PEMBUATAN TABEL DAN KONSTRUK
-- =========================================================================

CREATE TABLE "video_playlists" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"title" text NOT NULL,
	"description" text,
	"status" text DEFAULT 'draft' NOT NULL,
	"order_index" integer DEFAULT 0 NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);


CREATE TABLE "videos" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"playlist_id" uuid NOT NULL,
	"title" text NOT NULL,
	"description" text,
	"youtube_url" text NOT NULL,
	"youtube_id" text NOT NULL,
	"order_index" integer DEFAULT 0 NOT NULL,
	"attachment_url" text,
	"attachment_name" text,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL
);


CREATE TABLE "video_progress" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"video_id" uuid NOT NULL,
	"is_completed" boolean DEFAULT false NOT NULL,
	"completed_at" timestamp,
	"created_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "video_progress_user_id_video_id_unique" UNIQUE("user_id","video_id")
);


CREATE TABLE "video_notes" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"user_id" uuid NOT NULL,
	"video_id" uuid NOT NULL,
	"content" text NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"updated_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "video_notes_user_id_video_id_unique" UNIQUE("user_id","video_id")
);


CREATE TABLE "video_comments" (
	"id" uuid PRIMARY KEY DEFAULT gen_random_uuid() NOT NULL,
	"video_id" uuid NOT NULL,
	"user_id" uuid NOT NULL,
	"content" text NOT NULL,
	"admin_reply" text,
	"admin_replied_at" timestamp,
	"created_at" timestamp DEFAULT now() NOT NULL
);


ALTER TABLE "videos" ADD CONSTRAINT "videos_playlist_id_video_playlists_id_fk" FOREIGN KEY ("playlist_id") REFERENCES "public"."video_playlists"("id") ON DELETE cascade ON UPDATE no action;

ALTER TABLE "video_progress" ADD CONSTRAINT "video_progress_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;

ALTER TABLE "video_progress" ADD CONSTRAINT "video_progress_video_id_videos_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."videos"("id") ON DELETE cascade ON UPDATE no action;

ALTER TABLE "video_notes" ADD CONSTRAINT "video_notes_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;

ALTER TABLE "video_notes" ADD CONSTRAINT "video_notes_video_id_videos_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."videos"("id") ON DELETE cascade ON UPDATE no action;

ALTER TABLE "video_comments" ADD CONSTRAINT "video_comments_video_id_videos_id_fk" FOREIGN KEY ("video_id") REFERENCES "public"."videos"("id") ON DELETE cascade ON UPDATE no action;

ALTER TABLE "video_comments" ADD CONSTRAINT "video_comments_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;

-- =========================================================================
-- 2. DATA: INSERT STATEMENTS (MASTER CONTENT)
-- =========================================================================

-- -------------------------------------------------------------------------
-- Table: video_playlists (Total: 4 baris)
-- -------------------------------------------------------------------------
INSERT INTO video_playlists ("id", "title", "description", "status", "order_index", "created_at", "updated_at") VALUES ('8d35252b-4e58-43ad-9dc8-6f09f9b60f1f', 'N5 Starter: Hiragana, Salam, dan Kalimat Dasar', 'Materi awal untuk murid baru: membaca kana, sapaan harian, dan pola kalimat paling dasar.', 'published', 10, '2026-06-19T16:25:59.633Z', '2026-06-19T16:25:59.633Z') ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, description = EXCLUDED.description, status = EXCLUDED.status, order_index = EXCLUDED.order_index, updated_at = EXCLUDED.updated_at;
INSERT INTO video_playlists ("id", "title", "description", "status", "order_index", "created_at", "updated_at") VALUES ('9fbdf283-5d16-48f8-a0dc-d53fe7c49091', 'N5 Grammar Core', 'Urutan belajar partikel dan pola kalimat N5 dengan contoh percakapan pendek.', 'published', 20, '2026-06-19T16:25:59.633Z', '2026-06-19T16:25:59.633Z') ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, description = EXCLUDED.description, status = EXCLUDED.status, order_index = EXCLUDED.order_index, updated_at = EXCLUDED.updated_at;
INSERT INTO video_playlists ("id", "title", "description", "status", "order_index", "created_at", "updated_at") VALUES ('e5a28b5d-2495-43fc-a607-51e7f2cf4ec1', 'Kaigofukushi: Kosakata Kerja Lapangan', 'Kosakata dan frasa yang sering muncul di tempat kerja care worker.', 'published', 30, '2026-06-19T16:25:59.633Z', '2026-06-19T16:25:59.633Z') ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, description = EXCLUDED.description, status = EXCLUDED.status, order_index = EXCLUDED.order_index, updated_at = EXCLUDED.updated_at;
INSERT INTO video_playlists ("id", "title", "description", "status", "order_index", "created_at", "updated_at") VALUES ('f7778efe-bf06-49cf-bd5e-3fdaf72c1fb7', 'Draft: Kelas Percakapan N4', 'Contoh playlist draft untuk memastikan halaman murid hanya menampilkan konten published.', 'draft', 99, '2026-06-19T16:25:59.633Z', '2026-06-19T16:25:59.633Z') ON CONFLICT (id) DO UPDATE SET title = EXCLUDED.title, description = EXCLUDED.description, status = EXCLUDED.status, order_index = EXCLUDED.order_index, updated_at = EXCLUDED.updated_at;

-- -------------------------------------------------------------------------
-- Table: videos (Total: 9 baris)
-- -------------------------------------------------------------------------
INSERT INTO videos ("id", "playlist_id", "title", "description", "youtube_url", "youtube_id", "order_index", "attachment_url", "attachment_name", "created_at", "updated_at") VALUES ('d0766d21-1c59-4fe8-8c74-74f36dd7a4c2', '8d35252b-4e58-43ad-9dc8-6f09f9b60f1f', '01 - Cara belajar hiragana dengan urutan yang benar', 'Target belajar, cara menulis, dan kebiasaan review 10 menit setiap hari.', 'https://www.youtube.com/watch?v=jNQXAC9IVRw', 'jNQXAC9IVRw', 10, 'https://assets.imammgkacademy.com/video-seed/n5-starter/hiragana-checklist.pdf', 'Checklist Hiragana N5.pdf', '2026-06-19T16:25:59.639Z', '2026-06-19T16:25:59.639Z') ON CONFLICT (id) DO UPDATE SET playlist_id = EXCLUDED.playlist_id, title = EXCLUDED.title, description = EXCLUDED.description, youtube_url = EXCLUDED.youtube_url, youtube_id = EXCLUDED.youtube_id, order_index = EXCLUDED.order_index, attachment_url = EXCLUDED.attachment_url, attachment_name = EXCLUDED.attachment_name, updated_at = EXCLUDED.updated_at;
INSERT INTO videos ("id", "playlist_id", "title", "description", "youtube_url", "youtube_id", "order_index", "attachment_url", "attachment_name", "created_at", "updated_at") VALUES ('af2e7413-f9c9-4c6d-8ae2-49fe0bde3b73', 'e5a28b5d-2495-43fc-a607-51e7f2cf4ec1', '01 - Kosakata bantuan makan dan minum', 'Frasa dasar saat membantu pengguna layanan makan, minum, dan mencatat kondisi.', 'https://www.youtube.com/watch?v=jNQXAC9IVRw', 'jNQXAC9IVRw', 10, 'https://assets.imammgkacademy.com/video-seed/kaigo/mealtime-vocab.pdf', 'Kosakata Bantuan Makan.pdf', '2026-06-19T16:25:59.639Z', '2026-06-19T16:25:59.639Z') ON CONFLICT (id) DO UPDATE SET playlist_id = EXCLUDED.playlist_id, title = EXCLUDED.title, description = EXCLUDED.description, youtube_url = EXCLUDED.youtube_url, youtube_id = EXCLUDED.youtube_id, order_index = EXCLUDED.order_index, attachment_url = EXCLUDED.attachment_url, attachment_name = EXCLUDED.attachment_name, updated_at = EXCLUDED.updated_at;
INSERT INTO videos ("id", "playlist_id", "title", "description", "youtube_url", "youtube_id", "order_index", "attachment_url", "attachment_name", "created_at", "updated_at") VALUES ('188d8766-91b0-4ba9-b0f1-12a66d54c7b9', '9fbdf283-5d16-48f8-a0dc-d53fe7c49091', '01 - Partikel wa, ga, dan no', 'Perbedaan fungsi topik, subjek, dan kepemilikan dalam kalimat dasar.', 'https://youtu.be/jNQXAC9IVRw', 'jNQXAC9IVRw', 10, 'https://assets.imammgkacademy.com/video-seed/n5-grammar/particle-map.pdf', 'Peta Partikel N5.pdf', '2026-06-19T16:25:59.639Z', '2026-06-19T16:25:59.639Z') ON CONFLICT (id) DO UPDATE SET playlist_id = EXCLUDED.playlist_id, title = EXCLUDED.title, description = EXCLUDED.description, youtube_url = EXCLUDED.youtube_url, youtube_id = EXCLUDED.youtube_id, order_index = EXCLUDED.order_index, attachment_url = EXCLUDED.attachment_url, attachment_name = EXCLUDED.attachment_name, updated_at = EXCLUDED.updated_at;
INSERT INTO videos ("id", "playlist_id", "title", "description", "youtube_url", "youtube_id", "order_index", "attachment_url", "attachment_name", "created_at", "updated_at") VALUES ('03cd9c11-1837-439b-8159-2823804fcf68', 'f7778efe-bf06-49cf-bd5e-3fdaf72c1fb7', 'Draft 01 - Percakapan di kombini', 'Video ini sengaja berada di playlist draft untuk validasi admin.', 'https://www.youtube.com/watch?v=jNQXAC9IVRw', 'jNQXAC9IVRw', 10, NULL, NULL, '2026-06-19T16:25:59.639Z', '2026-06-19T16:25:59.639Z') ON CONFLICT (id) DO UPDATE SET playlist_id = EXCLUDED.playlist_id, title = EXCLUDED.title, description = EXCLUDED.description, youtube_url = EXCLUDED.youtube_url, youtube_id = EXCLUDED.youtube_id, order_index = EXCLUDED.order_index, attachment_url = EXCLUDED.attachment_url, attachment_name = EXCLUDED.attachment_name, updated_at = EXCLUDED.updated_at;
INSERT INTO videos ("id", "playlist_id", "title", "description", "youtube_url", "youtube_id", "order_index", "attachment_url", "attachment_name", "created_at", "updated_at") VALUES ('cbad0054-4916-490e-8220-4f17eb1d1ec1', '9fbdf283-5d16-48f8-a0dc-d53fe7c49091', '02 - Kata kerja masu dan perubahan bentuk negatif', 'Latihan konjugasi tabemasu, ikimasu, shimasu, dan contoh jadwal harian.', 'https://www.youtube.com/embed/aqz-KE-bpKQ', 'aqz-KE-bpKQ', 20, NULL, NULL, '2026-06-19T16:25:59.639Z', '2026-06-19T16:25:59.639Z') ON CONFLICT (id) DO UPDATE SET playlist_id = EXCLUDED.playlist_id, title = EXCLUDED.title, description = EXCLUDED.description, youtube_url = EXCLUDED.youtube_url, youtube_id = EXCLUDED.youtube_id, order_index = EXCLUDED.order_index, attachment_url = EXCLUDED.attachment_url, attachment_name = EXCLUDED.attachment_name, updated_at = EXCLUDED.updated_at;
INSERT INTO videos ("id", "playlist_id", "title", "description", "youtube_url", "youtube_id", "order_index", "attachment_url", "attachment_name", "created_at", "updated_at") VALUES ('f1c7bc56-261e-4010-baf4-502b8161050f', '8d35252b-4e58-43ad-9dc8-6f09f9b60f1f', '02 - Salam harian dan perkenalan diri', 'Latihan aisatsu, memperkenalkan nama, asal, dan pekerjaan.', 'https://www.youtube.com/watch?v=aqz-KE-bpKQ', 'aqz-KE-bpKQ', 20, 'https://assets.imammgkacademy.com/video-seed/n5-starter/aisatsu-template.pdf', 'Template Perkenalan Diri.pdf', '2026-06-19T16:25:59.639Z', '2026-06-19T16:25:59.639Z') ON CONFLICT (id) DO UPDATE SET playlist_id = EXCLUDED.playlist_id, title = EXCLUDED.title, description = EXCLUDED.description, youtube_url = EXCLUDED.youtube_url, youtube_id = EXCLUDED.youtube_id, order_index = EXCLUDED.order_index, attachment_url = EXCLUDED.attachment_url, attachment_name = EXCLUDED.attachment_name, updated_at = EXCLUDED.updated_at;
INSERT INTO videos ("id", "playlist_id", "title", "description", "youtube_url", "youtube_id", "order_index", "attachment_url", "attachment_name", "created_at", "updated_at") VALUES ('c5c87530-b7d6-44ad-b6d7-576d45daa3e4', 'e5a28b5d-2495-43fc-a607-51e7f2cf4ec1', '02 - Frasa saat pindah posisi dan berjalan', 'Ungkapan sopan untuk transfer, berjalan, istirahat, dan memastikan keselamatan.', 'https://www.youtube.com/watch?v=aqz-KE-bpKQ', 'aqz-KE-bpKQ', 20, NULL, NULL, '2026-06-19T16:25:59.639Z', '2026-06-19T16:25:59.639Z') ON CONFLICT (id) DO UPDATE SET playlist_id = EXCLUDED.playlist_id, title = EXCLUDED.title, description = EXCLUDED.description, youtube_url = EXCLUDED.youtube_url, youtube_id = EXCLUDED.youtube_id, order_index = EXCLUDED.order_index, attachment_url = EXCLUDED.attachment_url, attachment_name = EXCLUDED.attachment_name, updated_at = EXCLUDED.updated_at;
INSERT INTO videos ("id", "playlist_id", "title", "description", "youtube_url", "youtube_id", "order_index", "attachment_url", "attachment_name", "created_at", "updated_at") VALUES ('15e67e3e-01cb-4b78-9ce0-d01976bc8f90', '8d35252b-4e58-43ad-9dc8-6f09f9b60f1f', '03 - Pola kalimat A wa B desu', 'Membentuk kalimat identitas, negatif, dan pertanyaan sederhana.', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', 'dQw4w9WgXcQ', 30, 'https://assets.imammgkacademy.com/admin/attachments/61f89dcf-5357-406d-bf2b-49ed94965303.pdf', 'dummy-pdf.pdf', '2026-06-19T16:25:59.639Z', '2026-06-19T09:32:19.480Z') ON CONFLICT (id) DO UPDATE SET playlist_id = EXCLUDED.playlist_id, title = EXCLUDED.title, description = EXCLUDED.description, youtube_url = EXCLUDED.youtube_url, youtube_id = EXCLUDED.youtube_id, order_index = EXCLUDED.order_index, attachment_url = EXCLUDED.attachment_url, attachment_name = EXCLUDED.attachment_name, updated_at = EXCLUDED.updated_at;
INSERT INTO videos ("id", "playlist_id", "title", "description", "youtube_url", "youtube_id", "order_index", "attachment_url", "attachment_name", "created_at", "updated_at") VALUES ('a55216c7-3453-4c18-8e81-595b91c7d1fe', '9fbdf283-5d16-48f8-a0dc-d53fe7c49091', '03 - Koko, soko, asoko dan kore, sore, are', 'Kata tunjuk untuk benda dan tempat dengan latihan respons cepat.', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ', 'dQw4w9WgXcQ', 30, NULL, NULL, '2026-06-19T16:25:59.639Z', '2026-06-19T16:25:59.639Z') ON CONFLICT (id) DO UPDATE SET playlist_id = EXCLUDED.playlist_id, title = EXCLUDED.title, description = EXCLUDED.description, youtube_url = EXCLUDED.youtube_url, youtube_id = EXCLUDED.youtube_id, order_index = EXCLUDED.order_index, attachment_url = EXCLUDED.attachment_url, attachment_name = EXCLUDED.attachment_name, updated_at = EXCLUDED.updated_at;

-- =========================================================================
-- 3. DATA: INSERT STATEMENTS (USER INTERACTIONS)
-- NOTE: Silakan hapus/abaikan jika hanya ingin mengimpor konten playlist & video saja.
-- =========================================================================

-- -------------------------------------------------------------------------
-- Table: video_progress (Total: 4 baris)
-- -------------------------------------------------------------------------
INSERT INTO video_progress ("id", "user_id", "video_id", "is_completed", "completed_at", "created_at") SELECT 'f4d743f0-628c-473d-8128-11049afd7995', 'b7d9ba7e-7841-48d6-ac7d-67433ab81b38', '15e67e3e-01cb-4b78-9ce0-d01976bc8f90', FALSE, NULL, '2026-06-19T16:25:59.648Z' WHERE EXISTS (SELECT 1 FROM users WHERE id = 'b7d9ba7e-7841-48d6-ac7d-67433ab81b38') ON CONFLICT (user_id, video_id) DO UPDATE SET is_completed = EXCLUDED.is_completed, completed_at = EXCLUDED.completed_at;
INSERT INTO video_progress ("id", "user_id", "video_id", "is_completed", "completed_at", "created_at") SELECT '4fc9bcd9-77b4-4c3f-87ee-8df1fb698c90', 'b7d9ba7e-7841-48d6-ac7d-67433ab81b38', '188d8766-91b0-4ba9-b0f1-12a66d54c7b9', TRUE, '2026-06-19T16:25:59.647Z', '2026-06-19T16:25:59.648Z' WHERE EXISTS (SELECT 1 FROM users WHERE id = 'b7d9ba7e-7841-48d6-ac7d-67433ab81b38') ON CONFLICT (user_id, video_id) DO UPDATE SET is_completed = EXCLUDED.is_completed, completed_at = EXCLUDED.completed_at;
INSERT INTO video_progress ("id", "user_id", "video_id", "is_completed", "completed_at", "created_at") SELECT '586438d3-8f19-4d3e-80a6-85babcea3e75', 'b7d9ba7e-7841-48d6-ac7d-67433ab81b38', 'd0766d21-1c59-4fe8-8c74-74f36dd7a4c2', TRUE, '2026-06-19T10:09:01.533Z', '2026-06-19T16:25:59.648Z' WHERE EXISTS (SELECT 1 FROM users WHERE id = 'b7d9ba7e-7841-48d6-ac7d-67433ab81b38') ON CONFLICT (user_id, video_id) DO UPDATE SET is_completed = EXCLUDED.is_completed, completed_at = EXCLUDED.completed_at;
INSERT INTO video_progress ("id", "user_id", "video_id", "is_completed", "completed_at", "created_at") SELECT 'f2c7b7ea-8483-4650-ac9c-6595b25be5e6', 'b7d9ba7e-7841-48d6-ac7d-67433ab81b38', 'f1c7bc56-261e-4010-baf4-502b8161050f', TRUE, '2026-06-19T09:25:59.647Z', '2026-06-19T16:25:59.648Z' WHERE EXISTS (SELECT 1 FROM users WHERE id = 'b7d9ba7e-7841-48d6-ac7d-67433ab81b38') ON CONFLICT (user_id, video_id) DO UPDATE SET is_completed = EXCLUDED.is_completed, completed_at = EXCLUDED.completed_at;

-- -------------------------------------------------------------------------
-- Table: video_notes (Total: 2 baris)
-- -------------------------------------------------------------------------
INSERT INTO video_notes ("id", "user_id", "video_id", "content", "created_at", "updated_at") SELECT 'd4d2e054-19c4-4838-9180-d0ebf337ef17', 'b7d9ba7e-7841-48d6-ac7d-67433ab81b38', '188d8766-91b0-4ba9-b0f1-12a66d54c7b9', 'wa = topik, ga = penanda subjek yang ditekankan, no = kepemilikan atau penjelas nomina.', '2026-06-19T16:25:59.655Z', '2026-06-19T16:25:59.655Z' WHERE EXISTS (SELECT 1 FROM users WHERE id = 'b7d9ba7e-7841-48d6-ac7d-67433ab81b38') ON CONFLICT (user_id, video_id) DO UPDATE SET content = EXCLUDED.content, updated_at = EXCLUDED.updated_at;
INSERT INTO video_notes ("id", "user_id", "video_id", "content", "created_at", "updated_at") SELECT 'e37c9b62-ff48-420d-b620-a784ea4c54c9', 'b7d9ba7e-7841-48d6-ac7d-67433ab81b38', 'd0766d21-1c59-4fe8-8c74-74f36dd7a4c2', 'Testing note auto-save feature.', '2026-06-19T17:09:26.452Z', '2026-06-19T17:09:26.452Z' WHERE EXISTS (SELECT 1 FROM users WHERE id = 'b7d9ba7e-7841-48d6-ac7d-67433ab81b38') ON CONFLICT (user_id, video_id) DO UPDATE SET content = EXCLUDED.content, updated_at = EXCLUDED.updated_at;

-- -------------------------------------------------------------------------
-- Table: video_comments (Total: 4 baris)
-- -------------------------------------------------------------------------
INSERT INTO video_comments ("id", "video_id", "user_id", "content", "admin_reply", "admin_replied_at", "created_at") SELECT '60e2374b-9841-43af-bd41-988ce74d6911', 'd0766d21-1c59-4fe8-8c74-74f36dd7a4c2', 'b7d9ba7e-7841-48d6-ac7d-67433ab81b38', 'Sensei, kalau huruf mirip seperti sa dan chi sebaiknya dihafal dengan cara apa?', 'Pisahkan latihan bentuk dan bunyi. Tulis masing-masing 5 kali, lalu baca campuran flashcard tanpa urutan.', '2026-06-19T16:25:59.659Z', '2026-06-19T16:25:59.660Z' WHERE EXISTS (SELECT 1 FROM users WHERE id = 'b7d9ba7e-7841-48d6-ac7d-67433ab81b38') ON CONFLICT (id) DO UPDATE SET content = EXCLUDED.content, admin_reply = EXCLUDED.admin_reply, admin_replied_at = EXCLUDED.admin_replied_at;
INSERT INTO video_comments ("id", "video_id", "user_id", "content", "admin_reply", "admin_replied_at", "created_at") SELECT '42cb956e-7d50-4c31-9490-ff240da84afa', '188d8766-91b0-4ba9-b0f1-12a66d54c7b9', 'b7d9ba7e-7841-48d6-ac7d-67433ab81b38', 'Bagian wa dan ga masih sering tertukar saat membuat kalimat sendiri.', 'Mulai dari kalimat pendek. Pakai wa saat memperkenalkan topik, lalu pakai ga saat menjawab siapa/apa yang melakukan aksi.', '2026-06-19T16:25:59.659Z', '2026-06-19T16:25:59.660Z' WHERE EXISTS (SELECT 1 FROM users WHERE id = 'b7d9ba7e-7841-48d6-ac7d-67433ab81b38') ON CONFLICT (id) DO UPDATE SET content = EXCLUDED.content, admin_reply = EXCLUDED.admin_reply, admin_replied_at = EXCLUDED.admin_replied_at;
INSERT INTO video_comments ("id", "video_id", "user_id", "content", "admin_reply", "admin_replied_at", "created_at") SELECT '8b402aa7-e4b8-4721-82c8-e95e62c2cb5a', 'af2e7413-f9c9-4c6d-8ae2-49fe0bde3b73', 'b7d9ba7e-7841-48d6-ac7d-67433ab81b38', 'Apakah kata kaijo bisa dipakai untuk semua bantuan aktivitas harian?', NULL, NULL, '2026-06-19T16:25:59.660Z' WHERE EXISTS (SELECT 1 FROM users WHERE id = 'b7d9ba7e-7841-48d6-ac7d-67433ab81b38') ON CONFLICT (id) DO UPDATE SET content = EXCLUDED.content, admin_reply = EXCLUDED.admin_reply, admin_replied_at = EXCLUDED.admin_replied_at;
INSERT INTO video_comments ("id", "video_id", "user_id", "content", "admin_reply", "admin_replied_at", "created_at") SELECT '7517ea82-8760-4b67-b30c-7fe5438b53dc', 'd0766d21-1c59-4fe8-8c74-74f36dd7a4c2', 'b7d9ba7e-7841-48d6-ac7d-67433ab81b38', 'Halo, saya sedang menguji fitur diskusi pada video ini.', 'Balasan otomatis dari admin: Bagus sekali pertanyaannya, teruskan belajarnya!', '2026-06-19T10:15:27.355Z', '2026-06-19T17:10:08.029Z' WHERE EXISTS (SELECT 1 FROM users WHERE id = 'b7d9ba7e-7841-48d6-ac7d-67433ab81b38') ON CONFLICT (id) DO UPDATE SET content = EXCLUDED.content, admin_reply = EXCLUDED.admin_reply, admin_replied_at = EXCLUDED.admin_replied_at;

COMMIT;
