import fs from "node:fs";
const file = "lib/kaigofukushi/imported-questions-kakomonn.json";
const esc = (v) => v.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const p = ([j, i], c = "") => `<p${c ? ` class="${c}"` : ""}><strong>日本語：</strong>${esc(j)}<br><strong>Indonesia:</strong> ${esc(i)}</p>`;
const C = {
  "2021-021": [
    ["正解は1です。高齢者の機能訓練は一度の負担を少なくし、複数回に分けます。", "Jawaban benar adalah 1. Latihan fungsi lansia dibagi beberapa sesi dengan beban kecil setiap kali."],
    ["疲労や痛みを避け、安全に継続できる量を設定します。", "Beban ditetapkan agar aman, berkelanjutan, dan tidak menimbulkan lelah atau nyeri."],
    ["選択肢1：適切です。少量を反復する方法が高齢者に適します。", "Pilihan 1: Tepat. Beban kecil yang diulang sesuai untuk lansia."],
    ["選択肢2：基本動作訓練は理学療法で、物理療法は温熱や電気などです。", "Pilihan 2: Latihan gerak dasar adalah terapi fisik aktif; physical modality memakai panas atau listrik."],
    ["選択肢3：関節障害では痛みや炎症に配慮し、積極的に動かしすぎません。", "Pilihan 3: Pada gangguan sendi, perhatikan nyeri dan inflamasi serta jangan memaksa gerak."],
    ["選択肢4：パーキンソン病では体幹回旋訓練が動作改善に役立ちます。", "Pilihan 4: Rotasi batang tubuh membantu gerak pada Parkinson."],
    ["選択肢5：関節リウマチは朝のこわばりが強く、朝の訓練が最適とは限りません。", "Pilihan 5: Kekakuan rheumatoid arthritis berat pada pagi hari, sehingga latihan pagi tidak selalu terbaik."],
    ["ポイント：高齢者の訓練は低負荷・反復・安全が基本です。", "Poin penting: Latihan lansia berprinsip beban rendah, pengulangan, dan keselamatan."],
  ],
  "2021-022": [
    ["正解は5です。施設でも本人の生活歴や習慣をできる限り継続できるよう支援します。", "Jawaban benar adalah 5. Di fasilitas, riwayat dan kebiasaan hidup pengguna dipertahankan sebisa mungkin."],
    ["夜間入浴の習慣に近い夕食後の入浴は、個別性を尊重した対応です。", "Mandi setelah makan malam mendekati kebiasaan mandi malam dan menghormati individualitas."],
    ["選択肢1：施設の都合で就寝時間を一律にしません。", "Pilihan 1: Waktu tidur tidak diseragamkan demi kepentingan fasilitas."],
    ["選択肢2：化粧は自己表現であり、汚れだけを理由に中止させません。", "Pilihan 2: Berdandan adalah ekspresi diri dan tidak dihentikan hanya karena noda."],
    ["選択肢3：本は本人の生活歴や楽しみに関係し、勝手に捨てさせません。", "Pilihan 3: Buku terkait riwayat dan kesenangan pengguna, sehingga tidak dipaksa dibuang."],
    ["選択肢4：安全を検討しつつ、畳と布団の習慣も尊重します。", "Pilihan 4: Kebiasaan tatami dan futon dihormati sambil menilai keselamatan."],
    ["選択肢5：適切です。従来の夜間入浴に近い時間を選んでいます。", "Pilihan 5: Tepat. Waktu mandi dipilih mendekati kebiasaan malam sebelumnya."],
    ["ポイント：施設の標準より、本人の安全と生活習慣の両立を目指します。", "Poin penting: Utamakan keseimbangan keselamatan dan kebiasaan pengguna, bukan standar fasilitas."],
  ],
  "2021-023": [
    ["正解は3です。介護医療院は長期的な医療と介護に加え、生活施設としての役割をもちます。", "Jawaban benar adalah 3.介護医療院 memberi medis dan perawatan jangka panjang sekaligus menjadi tempat hidup."],
    ["入所者の生活の質を支えるため、レクリエーション行事にも努めます。", "Fasilitas berupaya mengadakan rekreasi untuk mendukung kualitas hidup penghuni."],
    ["選択肢1：入所対象は要介護3以上に限定されません。", "Pilihan 1: Penghuni tidak terbatas pada care level 3 ke atas."],
    ["選択肢2：開設許可は市町村ではなく都道府県知事です。", "Pilihan 2: Izin diberikan gubernur prefektur, bukan kota/desa."],
    ["選択肢3：適切です。入所者のためのレクリエーション実施に努めます。", "Pilihan 3: Tepat. Fasilitas berupaya menyelenggarakan rekreasi bagi penghuni."],
    ["選択肢4：一人当たり床面積は介護老人福祉施設と同一基準ではありません。", "Pilihan 4: Standar luas lantai per penghuni tidak sama dengan panti perawatan lansia."],
    ["選択肢5：サービス管理責任者は主に障害福祉サービスの配置職種です。", "Pilihan 5: Service management officer terutama merupakan jabatan layanan disabilitas."],
    ["ポイント：介護医療院は医療・介護だけでなく日常生活を営む施設です。", "Poin penting: 介護医療院 bukan hanya tempat medis dan perawatan, tetapi tempat menjalani kehidupan."],
  ],
  "2021-024": [
    ["正解は4です。Eさんの希望は自分で買い物と調理を続けることです。", "Jawaban benar adalah 4. Harapan E adalah tetap berbelanja dan memasak sendiri."],
    ["四輪歩行車は膝痛のあるEさんの安全な外出と残存能力を支えます。", "Walker roda empat mendukung keluar rumah dengan aman dan memanfaatkan kemampuan E."],
    ["選択肢1：調理を代行すると本人の趣味と能力を奪います。", "Pilihan 1: Mengambil alih memasak menghilangkan hobi dan kemampuan pengguna."],
    ["選択肢2：配食では食材選びと調理の希望を実現できません。", "Pilihan 2: Pengantaran makanan tidak mewujudkan keinginan memilih bahan dan memasak."],
    ["選択肢3：日常生活自立支援事業は主に福祉利用や金銭管理を支援します。", "Pilihan 3: Program kemandirian harian terutama mendukung layanan sosial dan pengelolaan uang."],
    ["選択肢4：適切です。歩行車で安全にスーパーへ行くことを支えます。", "Pilihan 4: Tepat. Walker mendukung perjalanan aman ke supermarket."],
    ["選択肢5：入浴サービスは今回の希望への直接的支援ではありません。", "Pilihan 5: Layanan mandi tidak langsung mendukung harapan dalam kasus ini."],
    ["ポイント：本人がしたい活動を代行せず、福祉用具で自立を支えます。", "Poin penting: Jangan mengambil alih aktivitas yang diinginkan; dukung kemandirian dengan alat bantu."],
  ],
  "2021-025": [
    ["正解は2です。生活歴などの個人情報は、必要な職員間でルールに従って共有します。", "Jawaban benar adalah 2. Informasi pribadi seperti riwayat hidup dibagikan kepada staf terkait sesuai aturan."],
    ["プライバシー保護は、情報を隠すことではなく適切に管理することです。", "Perlindungan privasi bukan menyembunyikan semua informasi, tetapi mengelolanya dengan tepat."],
    ["選択肢1：個室化を理由に全員を居室で食事させる必要はありません。", "Pilihan 1: Kamar pribadi tidak berarti semua harus makan sendiri di kamar."],
    ["選択肢2：適切です。支援に必要な情報を規則に沿って共有します。", "Pilihan 2: Tepat. Informasi yang diperlukan dibagikan sesuai aturan."],
    ["選択肢3：記録を机上に放置すると権限のない人に見られます。", "Pilihan 3: Membiarkan catatan di meja memungkinkan akses pihak tak berwenang."],
    ["選択肢4：排泄介助ではドアやカーテンで尊厳とプライバシーを守ります。", "Pilihan 4: Saat eliminasi, jaga martabat dan privasi dengan pintu atau tirai."],
    ["選択肢5：家庭内の出来事も支援に必要なら適切に記録します。", "Pilihan 5: Kejadian keluarga dicatat dengan tepat bila diperlukan untuk dukungan."],
    ["ポイント：個人情報は目的・範囲・保管方法を守って共有します。", "Poin penting: Bagikan informasi pribadi dengan mematuhi tujuan, cakupan, dan penyimpanannya."],
  ],
  "2021-026": [
    ["正解は3です。ハインリッヒの法則は重大事故の背後に多数の軽微事故とヒヤリハットがあると示します。", "Jawaban benar adalah 3. Hukum Heinrich menyatakan banyak insiden kecil dan nyaris celaka berada di balik satu kecelakaan besar."],
    ["小さな兆候を報告・分析することが重大事故の予防になります。", "Pelaporan dan analisis tanda kecil membantu mencegah kecelakaan besar."],
    ["選択肢1：機能障害・能力障害・社会的不利はICIDHです。", "Pilihan 1: Impairment, disability, dan handicap adalah ICIDH."],
    ["選択肢2：欲求の5段階はマズローの理論です。", "Pilihan 2: Lima tingkat kebutuhan adalah teori Maslow."],
    ["選択肢3：適切です。重大事故1件の背景には多数の小事故があります。", "Pilihan 3: Tepat. Banyak kecelakaan kecil berada di balik satu kecelakaan berat."],
    ["選択肢4：死の受容過程はキューブラー・ロスの理論です。", "Pilihan 4: Tahap penerimaan kematian adalah teori Kübler-Ross."],
    ["選択肢5：援助関係の7原則はバイスティックです。", "Pilihan 5: Tujuh prinsip hubungan bantuan adalah Biestek."],
    ["ポイント：ヒヤリハットを軽視せず共有することが事故防止につながります。", "Poin penting: Jangan meremehkan nyaris celaka; membagikannya mencegah kecelakaan."],
  ],
  "2021-027": [
    ["正解は5です。専門的な援助関係では、介護福祉職が自分の感情や反応を自覚します。", "Jawaban benar adalah 5. Dalam hubungan profesional,介護福祉職 menyadari emosi dan reaksinya sendiri."],
    ["自己覚知により、個人的価値観の押しつけを避けて利用者を理解できます。", "Kesadaran diri membantu menghindari pemaksaan nilai pribadi dan memahami pengguna."],
    ["選択肢1：尊重することと、意見に偽って同意することは異なります。", "Pilihan 1: Menghormati berbeda dari berpura-pura setuju."],
    ["選択肢2：安易な愛称は尊厳を傷つける可能性があります。", "Pilihan 2: Panggilan terlalu akrab dapat melukai martabat."],
    ["選択肢3：傾聴しながら必要な質問で理解を深めます。", "Pilihan 3: Dengarkan dan gunakan pertanyaan yang perlu untuk memperdalam pemahaman."],
    ["選択肢4：介護福祉職の価値判断を利用者に強制しません。", "Pilihan 4: Nilai petugas tidak dipaksakan kepada pengguna."],
    ["選択肢5：適切です。自分の感情の動きを意識して関わります。", "Pilihan 5: Tepat. Petugas berinteraksi sambil menyadari perubahan emosinya."],
    ["ポイント：信頼関係には傾聴と自己覚知の両方が必要です。", "Poin penting: Hubungan percaya memerlukan mendengar aktif dan kesadaran diri."],
  ],
  "2021-028": [
    ["正解は2です。初対面で緊張している家族には、相手のペースと表情に合わせて話します。", "Jawaban benar adalah 2. Kepada keluarga yang tegang pada pertemuan pertama, ikuti tempo dan ekspresinya."],
    ["沈黙を急いで埋めず、安心して話せる距離と時間を確保します。", "Jangan terburu-buru mengisi diam; berikan jarak dan waktu agar nyaman berbicara."],
    ["選択肢1：初対面では友人のような口調より丁寧な言葉を用います。", "Pilihan 1: Pada pertemuan pertama gunakan bahasa sopan, bukan gaya teman."],
    ["選択肢2：適切です。反応を待ち、表情を確認しながら進めます。", "Pilihan 2: Tepat. Tunggu respons dan lanjut sambil memperhatikan ekspresi."],
    ["選択肢3：一方的に話し続けると相手へ負担を与えます。", "Pilihan 3: Terus berbicara sepihak membebani lawan bicara."],
    ["選択肢4：密接距離は初対面の相手に不快感を与えます。", "Pilihan 4: Jarak intim dapat membuat orang yang baru dikenal tidak nyaman."],
    ["選択肢5：初対面でのスキンシップは慎重にします。", "Pilihan 5: Sentuhan pada pertemuan pertama harus sangat hati-hati."],
    ["ポイント：相手の沈黙も尊重し、非言語反応を見ながら関係を築きます。", "Poin penting: Hormati diam dan bangun hubungan sambil mengamati respons nonverbal."],
  ],
  "2021-029": [
    ["正解は5です。共感的応答では、相手の感情を捉えて言葉で返します。", "Jawaban benar adalah 5. Respons empatik menangkap perasaan lawan bicara dan memantulkannya dengan kata."],
    ["娘の寂しさに焦点を当て、「離れて暮らすと寂しい」と受け止めます。", "Fokus pada kesedihan anak dan terima bahwa hidup terpisah terasa sepi."],
    ["選択肢1：安易な保証は寂しさを十分に受け止めていません。", "Pilihan 1: Jaminan sederhana belum menerima kesedihannya."],
    ["選択肢2：介護福祉職自身の気持ちへ焦点が移っています。", "Pilihan 2: Fokus berpindah ke perasaan petugas."],
    ["選択肢3：明るくするよう求めると感情表出を抑えてしまいます。", "Pilihan 3: Menuntut ceria dapat menekan ekspresi perasaan."],
    ["選択肢4：毎日の面会を求めることは負担になります。", "Pilihan 4: Meminta kunjungan harian dapat menjadi beban."],
    ["選択肢5：適切です。娘が感じている寂しさをそのまま言語化しています。", "Pilihan 5: Tepat. Kalimat tersebut mengungkapkan kesedihan yang dirasakan anak."],
    ["ポイント：共感は助言より先に、相手の感情を理解して返すことです。", "Poin penting: Empati berarti memahami dan memantulkan perasaan sebelum memberi nasihat."],
  ],
  "2021-030": [
    ["正解は1です。背景や理由を自由に語ってもらうには開かれた質問を用います。", "Jawaban benar adalah 1. Pertanyaan terbuka digunakan agar latar dan alasan dapat diceritakan bebas."],
    ["「どのようなことが不安ですか」など、答えを限定しない質問が適します。", "Pertanyaan seperti “Apa yang membuat Anda cemas?” tidak membatasi jawaban."],
    ["選択肢1：適切です。Gさんが自分の言葉で事情を説明できます。", "Pilihan 1: Tepat. G dapat menjelaskan situasi dengan kata-katanya sendiri."],
    ["選択肢2：「はい・いいえ」の質問では得られる情報が限られます。", "Pilihan 2: Pertanyaan ya/tidak membatasi informasi."],
    ["選択肢3：介護福祉職ではなくGさんのペースに合わせます。", "Pilihan 3: Ikuti tempo G, bukan tempo petugas."],
    ["選択肢4：訂正を優先すると話しにくくなります。", "Pilihan 4: Mengutamakan koreksi membuat pengguna sulit berbicara."],
    ["選択肢5：推測で判断せず、無理のない範囲で本人に確認します。", "Pilihan 5: Jangan menebak; konfirmasikan dengan pengguna tanpa memaksa."],
    ["ポイント：理由を深く知りたいときは開かれた質問と傾聴を組み合わせます。", "Poin penting: Untuk menggali alasan, gabungkan pertanyaan terbuka dan mendengar aktif."],
  ],
};
const qs = JSON.parse(fs.readFileSync(file, "utf8"));
let n = 0;
for (const q of qs) {
  const rows = C[q.id];
  if (!rows) continue;
  const a = q.choices.findIndex((x) => String(x.id) === String(q.correctChoiceId));
  if (a < 0) throw new Error(`Correct choice not found for ${q.id}`);
  q.explanationHtml = `<div class="kaigo-id-explanation kaigo-id-manual">${rows.map((r, i) => p(r, i >= 2 && i <= 6 ? `kaigo-id-choice${i === a + 2 ? " is-correct" : ""}` : i === 7 ? "kaigo-id-point" : "")).join("\n")}</div>`;
  n += 1;
}
if (n !== 10) throw new Error(`Expected 10 updates, received ${n}`);
fs.writeFileSync(file, `${JSON.stringify(qs, null, 2)}\n`);
console.log(`Updated ${n} questions for 2021 batch 021-030.`);
