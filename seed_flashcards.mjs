// Run: node seed_flashcards.mjs
// Requires DATABASE_URL env or falls back to local default

import postgres from "postgres";

const sql = postgres(
  process.env.DATABASE_URL || "postgresql://postgres:root@localhost:5432/kursus_jepang"
);

const sets = [
  {
    title: "Kosakata N5",
    description: "Kata kerja dan kata sifat dasar level N5",
    status: "published",
    order_index: 0,
    cards: [
      { term: "食べる",   reading: "たべる",     definition: "Makan" },
      { term: "飲む",     reading: "のむ",       definition: "Minum" },
      { term: "行く",     reading: "いく",       definition: "Pergi" },
      { term: "来る",     reading: "くる",       definition: "Datang" },
      { term: "見る",     reading: "みる",       definition: "Melihat" },
      { term: "聞く",     reading: "きく",       definition: "Mendengar / Bertanya" },
      { term: "話す",     reading: "はなす",     definition: "Berbicara" },
      { term: "読む",     reading: "よむ",       definition: "Membaca" },
      { term: "書く",     reading: "かく",       definition: "Menulis" },
      { term: "買う",     reading: "かう",       definition: "Membeli" },
      { term: "大きい",   reading: "おおきい",   definition: "Besar" },
      { term: "小さい",   reading: "ちいさい",   definition: "Kecil" },
      { term: "新しい",   reading: "あたらしい", definition: "Baru" },
      { term: "古い",     reading: "ふるい",     definition: "Lama / Tua" },
      { term: "高い",     reading: "たかい",     definition: "Mahal / Tinggi" },
      { term: "安い",     reading: "やすい",     definition: "Murah" },
      { term: "今日",     reading: "きょう",     definition: "Hari ini" },
      { term: "明日",     reading: "あした",     definition: "Besok" },
      { term: "昨日",     reading: "きのう",     definition: "Kemarin" },
      { term: "友達",     reading: "ともだち",   definition: "Teman" },
    ],
  },
  {
    title: "Kanji N5",
    description: "80 kanji wajib level N5 — seri pertama",
    status: "published",
    order_index: 1,
    cards: [
      { term: "日", reading: "にち・ひ",     definition: "Hari / Matahari" },
      { term: "月", reading: "がつ・つき",   definition: "Bulan" },
      { term: "火", reading: "か・ひ",       definition: "Api" },
      { term: "水", reading: "すい・みず",   definition: "Air" },
      { term: "木", reading: "もく・き",     definition: "Pohon / Kayu" },
      { term: "金", reading: "きん・かね",   definition: "Emas / Uang" },
      { term: "土", reading: "ど・つち",     definition: "Tanah" },
      { term: "山", reading: "さん・やま",   definition: "Gunung" },
      { term: "川", reading: "せん・かわ",   definition: "Sungai" },
      { term: "田", reading: "でん・た",     definition: "Sawah" },
      { term: "人", reading: "じん・ひと",   definition: "Orang" },
      { term: "口", reading: "こう・くち",   definition: "Mulut" },
      { term: "目", reading: "もく・め",     definition: "Mata" },
      { term: "耳", reading: "じ・みみ",     definition: "Telinga" },
      { term: "手", reading: "しゅ・て",     definition: "Tangan" },
      { term: "足", reading: "そく・あし",   definition: "Kaki" },
      { term: "大", reading: "だい・おお",   definition: "Besar" },
      { term: "小", reading: "しょう・ちい", definition: "Kecil" },
      { term: "中", reading: "ちゅう・なか", definition: "Tengah / Dalam" },
      { term: "上", reading: "じょう・うえ", definition: "Atas" },
    ],
  },
  {
    title: "Ungkapan Dasar",
    description: "Kalimat sapaan dan ekspresi sehari-hari",
    status: "published",
    order_index: 2,
    cards: [
      { term: "おはようございます",             reading: null, definition: "Selamat pagi (formal)" },
      { term: "こんにちは",                     reading: null, definition: "Selamat siang / Halo" },
      { term: "こんばんは",                     reading: null, definition: "Selamat malam" },
      { term: "おやすみなさい",                 reading: null, definition: "Selamat tidur (formal)" },
      { term: "ありがとうございます",           reading: null, definition: "Terima kasih (formal)" },
      { term: "すみません",                     reading: null, definition: "Permisi / Maaf" },
      { term: "はい",                           reading: null, definition: "Ya" },
      { term: "いいえ",                         reading: null, definition: "Tidak" },
      { term: "わかりました",                   reading: null, definition: "Mengerti / Baik" },
      { term: "わかりません",                   reading: null, definition: "Tidak mengerti" },
      { term: "もう一度お願いします",           reading: "もういちどおねがいします", definition: "Tolong ulangi sekali lagi" },
      { term: "どうぞよろしくお願いします",     reading: "どうぞよろしくおねがいします", definition: "Mohon bantuannya" },
      { term: "はじめまして",                   reading: null, definition: "Salam kenal" },
      { term: "どうぞ",                         reading: null, definition: "Silakan" },
      { term: "大丈夫です",                     reading: "だいじょうぶです", definition: "Tidak apa-apa / Saya baik-baik saja" },
      { term: "ちょっと待ってください",         reading: "ちょっとまってください", definition: "Tolong tunggu sebentar" },
      { term: "お元気ですか",                   reading: "おげんきですか", definition: "Apa kabar?" },
      { term: "いくらですか",                   reading: null, definition: "Berapa harganya?" },
      { term: "〜はどこですか",                 reading: null, definition: "Di mana ~?" },
      { term: "〜をください",                   reading: null, definition: "Tolong berikan ~" },
    ],
  },
];

async function seed() {
  console.log("Seeding flashcard sets...\n");

  for (const set of sets) {
    // Insert set
    const [{ id: setId }] = await sql`
      INSERT INTO flashcard_sets (title, description, status, order_index)
      VALUES (${set.title}, ${set.description}, ${set.status}, ${set.order_index})
      RETURNING id
    `;
    console.log(`✓ Set "${set.title}" → ${setId}`);

    // Insert cards
    for (let i = 0; i < set.cards.length; i++) {
      const c = set.cards[i];
      await sql`
        INSERT INTO flashcard_cards (set_id, term, reading, definition, order_index)
        VALUES (${setId}, ${c.term}, ${c.reading ?? null}, ${c.definition}, ${i})
      `;
    }
    console.log(`  ${set.cards.length} kartu ditambahkan\n`);
  }

  console.log("Seeder selesai.");
  await sql.end();
}

seed().catch((e) => {
  console.error("Error:", e.message);
  sql.end();
  process.exit(1);
});
