import { readFile, writeFile } from "node:fs/promises";

const INPUT_PATH = "lib/jlpt/imported-questions.json";

const meanings = new Map([
  ["とき", "ketika / waktu"],
  ["ごろ", "sekitar waktu"],
  ["ちゅう", "sedang / selama"],
  ["ずつ", "masing-masing / setiap"],
  ["しずかです", "tenang"],
  ["しんせつです", "baik hati"],
  ["すきです", "suka"],
  ["じょうぶです", "kuat / sehat"],
  ["シャワー", "shower / mandi pancuran"],
  ["セーター", "sweater"],
  ["スーツ", "setelan jas"],
  ["スーパー", "supermarket"],
  ["たのしい", "menyenangkan"],
  ["あたらしい", "baru"],
  ["せまい", "sempit"],
  ["ちかい", "dekat"],
  ["かいた", "menulis / menggambar"],
  ["かえった", "pulang"],
  ["かした", "meminjamkan"],
  ["かりた", "meminjam"],
  ["つ", "counter umum untuk benda"],
  ["ほん", "counter untuk benda panjang"],
  ["だい", "counter untuk mesin/kendaraan"],
  ["さつ", "counter untuk buku/majalah"],
  ["にく", "daging"],
  ["みず", "air"],
  ["おかし", "kue / camilan"],
  ["やさい", "sayur"],
  ["うわぎ", "jaket / pakaian luar"],
  ["ズボン", "celana"],
  ["ぼうし", "topi"],
  ["くつした", "kaus kaki"],
  ["アパート", "apartemen"],
  ["コート", "mantel"],
  ["ネクタイ", "dasi"],
  ["ポケット", "saku"],
  ["メートル", "meter"],
  ["ページ", "halaman"],
  ["グラム", "gram"],
  ["クラス", "kelas"],
  ["かようび", "Selasa"],
  ["もくようび", "Kamis"],
  ["きんようび", "Jumat"],
  ["げつようび", "Senin"],
  ["おんなのこ", "anak perempuan"],
  ["おなのこ", "bacaan salah untuk 女の子"],
  ["おんなのこう", "bacaan salah; bunyi panjangnya berlebihan"],
  ["おなのこう", "bacaan salah"],
  ["すいようび", "Rabu"],
  ["すいようひ", "bacaan salah untuk 曜日"],
  ["もくようひ", "bacaan salah untuk 木よう日"],
  ["め", "mata"],
  ["みみ", "telinga"],
  ["からだ", "tubuh"],
  ["あし", "kaki"],
  ["こんねん", "tahun ini (lebih formal/kanji reading, bukan bacaan umum 今年 di kalimat ini)"],
  ["ことし", "tahun ini"],
  ["こんとし", "bacaan salah"],
  ["こねん", "bacaan salah"],
  ["いちじはん", "jam setengah dua / satu setengah sebagai waktu jam"],
  ["いちじかんはん", "satu setengah jam"],
  ["いじはんかん", "bacaan salah"],
  ["いちじはんかん", "susunan bacaan salah"],
  ["でも", "tetapi / meskipun"],
  ["しかし", "namun"],
  ["それでは", "kalau begitu"],
  ["それから", "setelah itu / lalu"],
  ["きて", "datanglah / pakailah (tergantung kanji)"],
  ["はって", "menempelkan"],
  ["あるいて", "berjalan kaki"],
  ["ぬいで", "melepas"],
  ["フォーク", "garpu"],
  ["ナイフ", "pisau"],
  ["スプーン", "sendok"],
  ["おはし", "sumpit"],
  ["こうえんを とおって 学校へ 行きました。", "pergi ke sekolah lewat taman"],
  ["学校へ 行かないで こうえんを さんぽしました。", "tidak pergi ke sekolah dan berjalan-jalan di taman"],
  ["いつもの 道を ゆっくり あるいて 学校へ 行きました。", "berjalan pelan lewat jalan biasa menuju sekolah"],
  ["学校から いつもの 道で こうえんへ 行きました。", "dari sekolah pergi ke taman lewat jalan biasa"],
]);

const grammarMeanings = [
  [/^ても$|ても\b/, "meskipun / walaupun"],
  [/^でも$/, "tetapi / juga"],
  [/^しかし$/, "namun"],
  [/^それから$/, "setelah itu / lalu"],
  [/^それでは$/, "kalau begitu"],
  [/^から$/, "karena / dari"],
  [/^ので$/, "karena"],
  [/^のに$/, "padahal / meskipun"],
  [/^ために$/, "untuk / demi"],
  [/^ように$/, "agar / supaya"],
  [/^そう$/, "kelihatannya / katanya"],
  [/^らしい$/, "sepertinya / khas"],
  [/^みたい$/, "seperti / kelihatannya"],
  [/^ながら$/, "sambil"],
  [/^まま$/, "tetap dalam keadaan"],
  [/^しか$/, "hanya; selalu dipakai dengan bentuk negatif"],
  [/^だけ$/, "hanya"],
  [/^ほど$/, "sampai / semakin"],
  [/^ばかり$/, "baru saja / hanya"],
  [/^ところ$/, "saat / tempat / baru akan-sedang-baru selesai"],
  [/^はず$/, "seharusnya / mestinya"],
  [/^べき$/, "sebaiknya / seharusnya"],
  [/^こと$/, "hal / nominalisasi"],
  [/^もの$/, "benda / hal"],
  [/^なら$/, "kalau / jika"],
  [/^たら$/, "kalau / setelah"],
  [/^ば$/, "jika"],
  [/^と$/, "jika / ketika / kutipan"],
  [/^に$/, "di/ke/pada; penanda tujuan/waktu"],
  [/^で$/, "di/dengan; penanda tempat atau alat"],
  [/^を$/, "penanda objek"],
  [/^が$/, "penanda subjek atau kontras"],
  [/^は$/, "penanda topik"],
  [/^へ$/, "ke arah"],
  [/^の$/, "kepunyaan / penghubung nomina"],
];

function escapeLine(value = "") {
  return String(value).replace(/\r/g, "").trim();
}

function stripQuestionInstruction(text) {
  return escapeLine(text)
    .replace(/1・2・3・4から[\s\S]*?(ください|下さい)。?/g, "")
    .replace(/1・2・3から[\s\S]*?(ください|下さい)。?/g, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function inferQuestionMeaning(question) {
  const text = question.text;
  if (question.section === "Huruf") {
    if (text.includes("ひらがな")) return "Tuliskan bacaan hiragana yang benar untuk kata yang digarisbawahi.";
    if (text.includes("カタカナ")) return "Pilih penulisan katakana yang benar.";
    return "Pilih bacaan atau bentuk huruf yang benar.";
  }
  if (question.section === "Kosakata" || question.section === "Tantangan") {
    return "Pilih kosakata yang paling tepat untuk mengisi bagian kosong sesuai arti kalimat.";
  }
  if (question.section === "Tata bahasa") {
    return "Pilih pola tata bahasa atau partikel yang paling tepat agar kalimat menjadi alami.";
  }
  if (question.section === "Pemahaman Mendengar") {
    return "Dengarkan percakapan/teks, lalu pilih jawaban yang sesuai dengan informasi yang terdengar.";
  }
  if (question.section === "Pemahaman Membaca") {
    return "Baca teks, pahami informasi pentingnya, lalu pilih jawaban yang sesuai dengan isi bacaan.";
  }
  return "Pilih jawaban yang paling tepat sesuai konteks soal.";
}

function optionMeaning(option, question) {
  const clean = escapeLine(option);
  if (meanings.has(clean)) return meanings.get(clean);

  for (const [pattern, meaning] of grammarMeanings) {
    if (pattern.test(clean)) return meaning;
  }

  if (/^[ぁ-んー]+$/.test(clean) && question.section === "Huruf") {
    return "bacaan hiragana kandidat; perlu dicocokkan dengan kanji pada kalimat";
  }
  if (/^[ァ-ンー]+$/.test(clean)) {
    return "kata serapan/katakana; artinya ditentukan oleh konteks kalimat";
  }
  if (/[一-龯]/.test(clean)) {
    return "kata/ungkapan Jepang berkanji; pahami arti dan bacaannya dari konteks soal";
  }
  if (/^[ぁ-んァ-ンー\s]+$/.test(clean)) {
    return "kata atau pola Jepang; cek kecocokannya dengan kalimat";
  }
  return "pilihan jawaban; cek kecocokannya dengan konteks soal";
}

function oldExplanationNote(question) {
  const raw = escapeLine(question.explanation);
  if (!raw) return "";
  return raw.replace(/^解説：\s*/, "Catatan sumber: ");
}

function correctReason(question, option) {
  if (question.section === "Huruf") {
    return `Benar: 「${option}」 adalah bacaan/penulisan yang sesuai dengan kata pada soal. Untuk soal huruf, jangan hanya menebak dari bunyi mirip; cocokkan kanji, okurigana, dan panjang-pendek bunyi.`;
  }
  if (question.section === "Tata bahasa") {
    return `Benar: Pola 「${option}」 paling pas dengan hubungan makna dalam kalimat. Pada soal tata bahasa, kuncinya adalah melihat kata sebelum/sesudah bagian kosong dan hubungan antar kalimat.`;
  }
  if (question.section === "Pemahaman Membaca") {
    return `Benar: Pilihan ini paling sesuai dengan informasi yang tertulis pada bacaan. Jangan memilih opsi yang hanya mirip kata-katanya; pilih yang maknanya sama dengan isi teks.`;
  }
  if (question.section === "Pemahaman Mendengar") {
    return `Benar: Pilihan ini sesuai dengan informasi utama yang harus ditangkap dari audio. Fokus pada kata benda, waktu, tempat, dan tindakan yang disebutkan.`;
  }
  return `Benar: 「${option}」 paling cocok mengisi bagian kosong sehingga kalimat menjadi alami dan maknanya tepat.`;
}

function wrongReason(question, option, correct) {
  if (question.section === "Huruf") {
    return `Salah: 「${option}」 tidak cocok sebagai bacaan/penulisan yang diminta. Biasanya jebakannya adalah bunyi panjang, dakuten, atau onyomi-kunyomi yang mirip. Jawaban yang benar adalah 「${correct}」.`;
  }
  if (question.section === "Tata bahasa") {
    return `Salah: 「${option}」 membuat hubungan tata bahasa atau makna kalimat kurang tepat. Perhatikan bentuk kata di sekitar bagian kosong; pola yang sesuai adalah 「${correct}」.`;
  }
  if (question.section === "Pemahaman Membaca") {
    return `Salah: Pilihan ini tidak sesuai dengan detail bacaan, atau mengubah arah informasi dalam teks. Jawaban yang sesuai isi bacaan adalah 「${correct}」.`;
  }
  if (question.section === "Pemahaman Mendengar") {
    return `Salah: Pilihan ini bukan informasi utama yang diminta dari audio. Cocokkan kembali dengan benda, kegiatan, atau jawaban yang disebutkan; yang tepat adalah 「${correct}」.`;
  }
  return `Salah: 「${option}」 tidak paling cocok dengan konteks kalimat. Artinya atau penggunaannya berbeda dari kebutuhan bagian kosong; jawaban yang alami adalah 「${correct}」.`;
}

function pointLine(question) {
  if (question.section === "Huruf") {
    return "覚え方：lihat kanji yang digarisbawahi, lalu cek apakah pilihan memakai bunyi pendek/panjang dan dakuten yang benar.";
  }
  if (question.section === "Tata bahasa") {
    return "ポイント：lihat kata sebelum dan sesudah bagian kosong. Pola grammar yang benar harus cocok secara bentuk dan makna.";
  }
  if (question.section === "Pemahaman Membaca") {
    return "ポイント：jawaban benar biasanya parafrase dari isi teks, bukan sekadar pilihan yang memiliki kata sama.";
  }
  if (question.section === "Pemahaman Mendengar") {
    return "ポイント：catat kata kunci audio seperti siapa, apa, kapan, di mana, dan tindakan utama.";
  }
  return "覚え方：terjemahkan kalimat secara sederhana, lalu pilih kata yang membuat arti kalimat paling alami.";
}

function buildExplanation(question, index) {
  const correct = question.correctAnswer;
  const body = stripQuestionInstruction(question.text);
  const lines = [
    `問題${index + 1}`,
    body,
    `「答え：${correct}」`,
    "【解説】",
    `Arti soal: ${inferQuestionMeaning(question)}`,
  ];

  const note = oldExplanationNote(question);
  if (note) lines.push(note);

  question.options.forEach((option, optionIndex) => {
    const isCorrect = option === correct;
    lines.push(
      `${optionIndex + 1}．${option}`,
      `→ Arti: ${optionMeaning(option, question)}`,
      `${isCorrect ? "○ 正しい。" : "× 正しくない。"}`,
      isCorrect ? correctReason(question, option) : wrongReason(question, option, correct)
    );
  });

  lines.push(pointLine(question));
  return lines.join("\n");
}

const questions = JSON.parse(await readFile(INPUT_PATH, "utf8"));

questions.forEach((question, index) => {
  question.explanation = buildExplanation(question, index);
});

await writeFile(INPUT_PATH, `${JSON.stringify(questions, null, 2)}\n`, "utf8");

console.log(`Updated ${questions.length} explanation fields in ${INPUT_PATH}`);
