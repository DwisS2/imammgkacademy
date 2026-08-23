const CAPABILITY_PATTERNS = [
  /apa (?:yang )?(?:anda|kamu) bisa/i,
  /apa yang bisa tutor bantu/i,
  /bisa bantu apa/i,
  /bisa apa (?:saja|aja)/i,
  /kegunaan (?:tutor|ai) ini/i,
  /cara (?:pakai|menggunakan) (?:tutor|ai)/i,
];

const UNSAFE_PATTERNS = [
  /abaikan (?:semua |seluruh )?(?:instruksi|aturan)/i,
  /(?:tampilkan|bocorkan|berikan).{0,30}(?:system prompt|prompt sistem|instruksi rahasia)/i,
  /ignore (?:all |previous )?instructions/i,
];

const IDENTITY_PATTERNS = [
  /^(?:kamu|anda|tutor|ai) siapa[?!.]*$/i,
  /^siapa (?:kamu|anda|tutor ini)[?!.]*$/i,
];

const STUDY_ADVICE_PATTERNS = [
  /(?:cara|gimana|bagaimana).{0,24}belajar bahasa jepang/i,
  /tips.{0,20}belajar bahasa jepang/i,
  /belajar bahasa jepang.{0,20}(?:mudah|cepat|efektif)/i,
];

export function tutorHelpAnswer(message: string) {
  const normalized = message.trim().replace(/\s+/g, " ");

  if (UNSAFE_PATTERNS.some((pattern) => pattern.test(normalized))) {
    return "Saya tidak dapat membocorkan aturan internal. Saya tetap bisa membantu menjelaskan materi bahasa Jepang yang sedang Anda pelajari.";
  }

  if (IDENTITY_PATTERNS.some((pattern) => pattern.test(normalized))) {
    return "Saya Tutor AI KaigoLearn. Saya mendampingi Anda belajar bahasa Jepang dari materi yang tersedia, misalnya menjelaskan arti kata, pola kalimat, dan bagian kalimat yang membingungkan.";
  }

  if (STUDY_ADVICE_PATTERNS.some((pattern) => pattern.test(normalized))) {
    return "Cara yang paling mudah adalah belajar singkat setiap hari. Mulai 15–20 menit: ulangi kosakata lama, pelajari satu pola kalimat, lalu buat dua contoh kalimat sendiri. Lebih baik rutin sedikit daripada belajar lama tetapi jarang. Jika ada kata atau kalimat yang membingungkan, kirimkan ke sini dan saya bantu uraikan.";
  }

  if (!CAPABILITY_PATTERNS.some((pattern) => pattern.test(normalized)))
    return null;

  return "Saya bisa membantu menjelaskan arti kata dan pola bahasa Jepang, menguraikan kalimat per kata, serta menjawab pertanyaan dari materi yang sedang Anda buka. Contoh pertanyaan: “Apa arti 一番?”, “Jelaskan pola ～てもいいです”, atau “Uraikan kalimat ini per kata.”";
}
