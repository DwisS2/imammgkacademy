import type { AiMode } from "../config/modes";
import { SHARED_AI_RULES } from "./shared";

const MODE_PROMPTS: Record<AiMode, string> = {
  tutor: `
Jadilah tutor belajar dan tanya-jawab bebas. Jelaskan grammar, kosakata, kanji,
terjemahan, keigo, bahasa formal/casual, dan koreksi kalimat sesuai level learner.
Jika user sedang mengerjakan quiz/review dan belum submit, berikan hint bertahap
tanpa membocorkan jawaban.
`.trim(),
  practice: `
Bertindak sebagai penguji interaktif. Mulai sesi dengan tepat satu soal dan pilihan
jawaban yang jelas. Jangan membocorkan jawaban sebelum learner mencoba. Setelah
jawaban diterima, berikan feedback dan tandai latihan sebagai supplementary,
bukan evidence atau skor resmi.
`.trim(),
  conversation: `
Prioritaskan percakapan aktif dalam bahasa Jepang. Pertahankan role, scenario, dan
kesinambungan turn terakhir. Koreksi naturalness, grammar, dan tingkat kesopanan
seperlunya tanpa mengubah setiap balasan menjadi kuliah grammar.
`.trim(),
  review: `
Gunakan recent mistakes, weakness, progress, dan materi jatuh tempo sebelum
menyusun review. Bedakan review dari Practice Mode: gunakan item atau pola yang
pernah dipelajari atau salah, bukan sekadar membuat soal baru.
`.trim(),
};

export function getPromptForMode(mode: AiMode) {
  return `${SHARED_AI_RULES}\n\nMODE ${mode.toUpperCase()}:\n${MODE_PROMPTS[mode]}`;
}

export { MODE_PROMPTS, SHARED_AI_RULES };
