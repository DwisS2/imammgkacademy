import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const file = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "lib", "kaigofukushi", "imported-questions-kakomonn.json");
const e = (v) => v.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const p = ([j, i], c = "") => `<p${c ? ` class="${c}"` : ""}><strong>日本語：</strong>${e(j)}<br><strong>Indonesia:</strong> ${e(i)}</p>`;
const C = {
  "2022-121": [
    ["ALSでは運動機能が低下しても、眼球運動が比較的長く保たれることがあります。", "Pada ALS, gerak mata dapat bertahan relatif lama walau fungsi motorik menurun."],
    ["発話と書字が困難で眼球運動が保たれる場合、視線で文字を選ぶ透明文字盤を活用します。", "Jika bicara dan menulis sulit tetapi gerak mata terjaga, gunakan papan huruf transparan yang dipilih lewat tatapan."],
    ["選択肢1：ホワイトボードはペン操作が必要です。", "Pilihan 1: Papan tulis memerlukan kemampuan memegang pena."],
    ["選択肢2：絵や写真では複雑な言語表現が制限されます。", "Pilihan 2: Gambar dan foto membatasi ekspresi bahasa yang kompleks."],
    ["選択肢3：適切です。透明文字盤は視線から選択文字を読み取れます。", "Pilihan 3: Tepat. Papan huruf transparan memungkinkan huruf dibaca dari arah tatapan."],
    ["選択肢4：拡声器は発声できる声を大きくする道具です。", "Pilihan 4: Megafon hanya memperbesar suara yang masih dapat dihasilkan."],
    ["選択肢5：補聴器は聴覚を補う道具で、発話障害には対応しません。", "Pilihan 5: Alat bantu dengar membantu pendengaran, bukan gangguan bicara."],
    ["ポイント：ALSで目が動く場合、透明文字盤や視線入力装置で意思表出を支えます。", "Poin penting: Bila mata masih bergerak pada ALS, dukung ekspresi dengan papan transparan atau alat input tatapan."],
  ],
  "2022-122": [
    ["重度訪問介護は、重度の肢体不自由などで常時介護が必要な人の在宅生活を総合的に支援します。", "Perawatan kunjungan intensif mendukung secara menyeluruh kehidupan di rumah bagi orang dengan disabilitas fisik berat yang memerlukan perawatan terus-menerus."],
    ["身体介護、家事援助、見守り、外出時の移動介護などを一体的に提供します。", "Layanannya mencakup perawatan fisik, pekerjaan rumah, pengawasan, dan bantuan mobilitas saat keluar."],
    ["選択肢1：育成医療は主に18歳未満の障害児への自立支援医療です。", "Pilihan 1: Pelayanan medis perkembangan terutama untuk anak disabilitas di bawah 18 tahun."],
    ["選択肢2：就労定着支援は一般就労を継続する人を支援します。", "Pilihan 2: Dukungan stabilitas kerja membantu orang mempertahankan pekerjaan umum."],
    ["選択肢3：グループホームは共同住居での生活支援で、自宅希望と合いません。", "Pilihan 3: Group home adalah dukungan di tempat tinggal bersama dan tidak sesuai harapan tetap di rumah."],
    ["選択肢4：行動援護は主に行動上の著しい困難がある人への支援です。", "Pilihan 4: Bantuan perilaku terutama bagi orang dengan kesulitan perilaku berat."],
    ["選択肢5：適切です。区分6のEさんの在宅生活と家族介護を包括的に支えます。", "Pilihan 5: Tepat. Layanan ini mendukung secara menyeluruh hidup E level 6 di rumah dan perawatan keluarga."],
    ["ポイント：重度障害でも自宅生活を続けたい場合は重度訪問介護を検討します。", "Poin penting: Untuk disabilitas berat yang ingin tetap hidup di rumah, pertimbangkan perawatan kunjungan intensif."],
  ],
  "2022-123": [
    ["アテトーゼ型脳性麻痺は、筋緊張が変動し、ゆっくりねじれるような不随意運動が生じます。", "Cerebral palsy athetoid ditandai tonus otot yang berubah dan gerak tak sadar lambat seperti memutar."],
    ["意図した動作を安定して制御しにくく、構音にも影響することがあります。", "Gerakan yang disengaja sulit dikendalikan secara stabil dan artikulasi dapat terdampak."],
    ["選択肢1：強い筋緊張と突っ張りは痙直型の特徴です。", "Pilihan 1: Tonus kuat dan kekakuan adalah ciri tipe spastik."],
    ["選択肢2：適切です。不随意運動により運動コントロールが困難です。", "Pilihan 2: Tepat. Gerak tak sadar menyulitkan kontrol gerakan."],
    ["選択肢3：読みの障害はアテトーゼ型の本質的特徴ではありません。", "Pilihan 3: Gangguan membaca bukan ciri utama tipe athetoid."],
    ["選択肢4：動作緩慢と表情減少はパーキンソン病に特徴的です。", "Pilihan 4: Gerak lambat dan ekspresi berkurang khas Parkinson."],
    ["選択肢5：着衣失行は高次脳機能障害などでみられます。", "Pilihan 5: Apraksia berpakaian terlihat pada gangguan fungsi otak tinggi."],
    ["ポイント：アテトーゼ型は「不随意運動と筋緊張変動による制御困難」です。", "Poin penting: Tipe athetoid berarti sulit mengontrol gerak karena gerak tak sadar dan perubahan tonus."],
  ],
  "2022-124": [
    ["短期目標は「様々な生活経験を積む」という長期目標へ具体的につながる必要があります。", "Tujuan pendek harus secara konkret menuju tujuan panjang “memperoleh beragam pengalaman hidup.”"],
    ["Fさんの興味と選択を尊重し、外出や集団活動への参加機会を作ります。", "Hormati minat dan pilihan F serta ciptakan kesempatan keluar dan mengikuti aktivitas kelompok."],
    ["選択肢1：身体機能から全面的な洗身自立を短期目標にするのは現実的ではありません。", "Pilihan 1: Kemandirian penuh mencuci tubuh tidak realistis sebagai tujuan pendek berdasarkan fungsi fisiknya."],
    ["選択肢2：不随意運動があり毎日の書字訓練は本人の生活目標と合いません。", "Pilihan 2: Karena gerak tak sadar, latihan menulis harian tidak sesuai tujuan hidup pengguna."],
    ["選択肢3：Fさんは既に足で車いすを動かす能力があり、介助移動だけでは能力を生かせません。", "Pilihan 3: F sudah mampu menggerakkan kursi roda dengan kaki; bantuan penuh tidak memanfaatkan kemampuannya."],
    ["選択肢4：現時点で経管栄養が必要という情報はありません。", "Pilihan 4: Tidak ada informasi bahwa nutrisi enteral diperlukan saat ini."],
    ["選択肢5：適切です。外出や興味ある活動への参加が生活経験を広げます。", "Pilihan 5: Tepat. Keluar dan mengikuti aktivitas yang diminati memperluas pengalaman hidup."],
    ["ポイント：目標はできないことの訓練だけでなく、本人の関心から生活経験を広げる視点で設定します。", "Poin penting: Tujuan tidak hanya melatih kekurangan, tetapi memperluas pengalaman berdasarkan minat pengguna."],
  ],
  "2022-125": [
    ["日常生活自立支援事業は、判断能力が十分でない人の福祉サービス利用と日常的金銭管理を支援します。", "Program dukungan kemandirian sehari-hari membantu orang dengan kemampuan menilai yang kurang dalam memakai layanan sosial dan mengelola uang harian."],
    ["社会福祉協議会が契約に基づき、預金の出し入れや支払い、書類保管などを援助します。", "Dewan kesejahteraan sosial membantu penarikan/setoran, pembayaran, dan penyimpanan dokumen berdasarkan kontrak."],
    ["選択肢1：適切です。Fさんの意思を尊重しながら日常的金銭管理を支援できます。", "Pilihan 1: Tepat. Pengelolaan uang harian dapat didukung sambil menghormati kehendak F."],
    ["選択肢2：生活福祉資金は低所得者等への貸付制度です。", "Pilihan 2: Dana kesejahteraan hidup adalah program pinjaman bagi kelompok berpenghasilan rendah."],
    ["選択肢3：自立訓練は身体機能・生活能力向上の障害福祉サービスです。", "Pilihan 3: Pelatihan kemandirian adalah layanan untuk meningkatkan fungsi fisik dan kemampuan hidup."],
    ["選択肢4：家計改善支援は生活困窮者の家計再建を支援します。", "Pilihan 4: Dukungan perbaikan rumah tangga membantu rekonstruksi keuangan orang miskin."],
    ["選択肢5：自発的活動支援は障害者等の地域での自主活動を支援します。", "Pilihan 5: Dukungan aktivitas sukarela membantu kegiatan mandiri penyandang disabilitas di komunitas."],
    ["ポイント：社会福祉協議会による日常的な金銭管理は日常生活自立支援事業です。", "Poin penting: Pengelolaan uang sehari-hari oleh dewan kesejahteraan sosial adalah program dukungan kemandirian sehari-hari."],
  ],
};
const qs = JSON.parse(fs.readFileSync(file, "utf8"));
let n = 0;
for (const q of qs) {
  const rows = C[q.id];
  if (!rows) continue;
  const a = q.choices.findIndex((x) => x.id === q.correctChoiceId);
  if (a < 0) throw new Error(`Correct choice not found for ${q.id}`);
  q.explanationHtml = `<div class="kaigo-id-explanation kaigo-id-manual">${rows.map((r, i) => p(r, i >= 2 && i <= 6 ? `kaigo-id-choice${i === a + 2 ? " is-correct" : ""}` : i === 7 ? "kaigo-id-point" : "")).join("\n")}</div>`;
  n += 1;
}
if (n !== 5) throw new Error(`Expected 5 updates, received ${n}`);
fs.writeFileSync(file, `${JSON.stringify(qs, null, 2)}\n`);
console.log(`Updated ${n} questions for 2022 batch 121-125.`);
