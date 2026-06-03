import fs from "node:fs";

const filePath = "lib/kaigofukushi/imported-questions-kakomonn.json";

function originalExplanation(html) {
  const match = html.match(/<details class="kaigo-id-original">[\s\S]*?<summary>[\s\S]*?<\/summary>([\s\S]*?)<\/details>/);
  return match ? match[1].trim() : html;
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function sentence(jp, id) {
  return `<p><span class="kaigo-id-jp">${escapeHtml(jp)}</span><br />${id}</p>`;
}

function section(title, lines, className = "kaigo-id-card") {
  return `<section class="${className}">
    <h4>${title}</h4>
    ${lines.join("\n    ")}
  </section>`;
}

function choice(label, heading, status, lines) {
  return section(`${label}. ${heading}`, lines, `kaigo-id-choice ${status}`);
}

function buildManual(question, bodyHtml) {
  const original = originalExplanation(question.explanationHtml);
  return `<div class="kaigo-id-explanation kaigo-id-manual">
  ${bodyHtml}
  <details class="kaigo-id-original">
    <summary>Pembahasan Jepang asli</summary>
    ${original}
  </details>
</div>`;
}

const manual = {
  "2025-121": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("ジェノグラムとは、「家族図」のことで、介護支援において家族構成を知ることでキーパーソンの認識や家庭環境を知ることができます。", "Genogram adalah bagan keluarga; dalam dukungan perawatan, memahami struktur keluarga membantu mengenali key person dan lingkungan keluarga."),
    sentence("問のジェノグラムでは、Dさんは二重の四角で48と書かれた記号の人物であると考えられます。", "Dalam genogram pada soal, D diperkirakan adalah orang yang ditandai dengan kotak ganda bertuliskan angka 48."),
    sentence("本人を書く時は二重線で書く", "Saat menandai orang utama, simbol digambar dengan garis ganda."),
    sentence("男性は四角、女性は丸で表記する", "Laki-laki ditulis dengan kotak, perempuan dengan lingkaran."),
    sentence("性別不明者は三角で表記する", "Orang yang jenis kelaminnya tidak diketahui ditulis dengan segitiga."),
    sentence("年齢は記号の中に数字で表記する", "Usia ditulis dengan angka di dalam simbol.")
  ])}
  ${choice("Pilihan 1", "D tinggal bersama ibunya", "is-wrong", [
    sentence("Dさんの母親はDさんの兄弟と同居しています。", "Ibu D tinggal bersama saudara D.")
  ])}
  ${choice("Pilihan 2", "D memiliki anak laki-laki", "is-correct", [
    sentence("Dさんと妻との間に息子が一人います。", "D dan istrinya memiliki satu anak laki-laki.")
  ])}
  ${choice("Pilihan 3", "Kakak laki-laki D sudah menikah", "is-wrong", [
    sentence("Dさんの兄にDさん以外との実線がないことから、Dさんは独身であると考えられます。", "Karena pada kakak laki-laki D tidak ada garis hubungan selain dengan D dalam genogram, ia diperkirakan belum menikah.")
  ])}
  ${choice("Pilihan 4", "Ayah D masih hidup", "is-wrong", [
    sentence("Dさんの父親は黒で塗られた四角で表記されているので、すでに他界されていると考えられます。", "Ayah D ditunjukkan dengan kotak hitam, sehingga diperkirakan sudah meninggal.")
  ])}
  ${choice("Pilihan 5", "Istri D memiliki saudara kandung", "is-wrong", [
    sentence("Dさんの妻には、Dさん以外の実線がないことから、一人っ子であると考えられます。", "Karena pada istri D tidak ada garis hubungan selain dengan D, ia diperkirakan anak tunggal.")
  ])}
  `),

  "2025-122": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("歴史上の人物と介護提唱を結びつける問題は多く出題されます。", "Soal yang menghubungkan tokoh sejarah dengan gagasan dalam care sering muncul."),
    sentence("重要人物を整理しておきましょう。", "Rapikan dan hafalkan tokoh-tokoh penting."),
    sentence("バンク・ミケルセン：障害の有無に関わらず、全ての人が普通の生活を送ることができる社会の仕組みを提唱した", "Bank-Mikkelsen mengusulkan sistem masyarakat agar semua orang dapat menjalani kehidupan biasa, terlepas dari ada atau tidaknya disabilitas."),
    sentence("ヴィクトール・フランクル：「創造価値」「体験価値」「態度価値」という人生の意味を満たす”3つの価値”を提唱した", "Viktor Frankl mengusulkan tiga nilai yang memenuhi makna hidup: nilai kreatif, nilai pengalaman, dan nilai sikap."),
    sentence("エド・ロバーツ：障害者の自立の問題に向き合い、自立生活運動を行なった「自立生活の父」", "Ed Roberts menghadapi masalah kemandirian penyandang disabilitas dan dikenal sebagai bapak independent living karena menjalankan gerakan hidup mandiri."),
    sentence("フェリックス・P・バイスティック：「ケースワークの原則」を提唱した", "Felix P. Biestek mengusulkan prinsip-prinsip casework."),
    sentence("ミルトン・メイヤロフ：ケアリングを「相手の成長・自己実現を助ける」とし、ケアの本質を広めた", "Milton Mayeroff menjelaskan caring sebagai membantu pertumbuhan dan realisasi diri orang lain, lalu menyebarkan pemahaman tentang hakikat care.")
  ])}
  ${choice("Pilihan 1", "Viktor Frankl", "is-wrong", [
    sentence("人生の３つの価値を提唱した人物であるため、適切ではありません。", "Ia adalah tokoh yang mengusulkan tiga nilai hidup, sehingga tidak tepat untuk jawaban ini.")
  ])}
  ${choice("Pilihan 2", "Bank-Mikkelsen", "is-wrong", [
    sentence("障害の有無に限らず平等な生活を送れることを提唱した人物です。", "Ia adalah tokoh yang mengusulkan kehidupan yang setara tanpa memandang ada atau tidaknya disabilitas.")
  ])}
  ${choice("Pilihan 3", "Ed Roberts", "is-correct", [
    sentence("こちらが適切です。", "Ini adalah pilihan yang tepat."),
    sentence("自立支援運動を行い、障害者支援に尽力を注ぎました。", "Ia menjalankan gerakan dukungan kemandirian dan mencurahkan usahanya untuk mendukung penyandang disabilitas.")
  ])}
  ${choice("Pilihan 4", "Felix Biestek", "is-wrong", [
    sentence("介護現場に役立つ「バイスティックの7原則」を提唱しました。", "Ia mengusulkan tujuh prinsip Biestek yang berguna dalam praktik care.")
  ])}
  ${choice("Pilihan 5", "Milton Mayeroff", "is-wrong", [
    sentence("ケアリングを自己実現の手助けとし、ケアの本質を広めた人物です。", "Ia adalah tokoh yang melihat caring sebagai bantuan untuk realisasi diri dan menyebarkan hakikat care.")
  ])}
  `),

  "2025-123": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("Gさんは脳梗塞の後遺症で左片麻痺があり、障害者施設に入所しています。", "G memiliki hemiplegia kiri sebagai akibat lanjutan dari infark serebral dan tinggal di fasilitas penyandang disabilitas."),
    sentence("入所型の障害者施設では、主に３つのサービスが受けられます。", "Di fasilitas disabilitas tipe tinggal, terutama ada tiga layanan yang dapat diterima."),
    sentence("生活介護：調理、生活、入浴など、日常生活に必要な活動のサポート", "生活介護 adalah dukungan untuk aktivitas yang diperlukan dalam kehidupan sehari-hari, seperti memasak, kehidupan harian, dan mandi."),
    sentence("機能訓練：リハビリやトレーニングなど、健康維持に必要なサポート", "Latihan fungsi adalah dukungan yang diperlukan untuk menjaga kesehatan, seperti rehabilitasi dan latihan."),
    sentence("生活訓練：調理、生活、入浴など、日常生活に必要な活動が自立できるようにするサポート", "Latihan kehidupan adalah dukungan agar aktivitas sehari-hari seperti memasak, kehidupan harian, dan mandi dapat dilakukan secara mandiri.")
  ])}
  ${choice("Pilihan 1", "Dukungan hidup mandiri", "is-wrong", [
    sentence("Gさんは障害支援区分４を保持しており、これは「生活のほとんどに他者からの支援が必要」な状態です。", "G memiliki kategori dukungan disabilitas 4, yaitu kondisi yang membutuhkan bantuan orang lain pada sebagian besar kehidupan."),
    sentence("そのため、自立生活を行うことをは難しいと考えられます。", "Karena itu, menjalani hidup mandiri dianggap sulit.")
  ])}
  ${choice("Pilihan 2", "Perawatan療養介護", "is-wrong", [
    sentence("Gさんは障害者施設に入所しながらも、車椅子で写真を撮りに出かけるなど活動的な生活が見られます。", "Walaupun G tinggal di fasilitas penyandang disabilitas, terlihat ia masih aktif, misalnya pergi mengambil foto dengan kursi roda."),
    sentence("療養介護には当てはまりません。", "Kondisinya tidak sesuai dengan療養介護.")
  ])}
  ${choice("Pilihan 3", "Short stay", "is-wrong", [
    sentence("母親による介護が難しく、自宅での生活は困難ということから、短期入所である可能性は低いです。", "Karena perawatan oleh ibu sulit dan hidup di rumah juga sulit, kemungkinan ini short stay rendah.")
  ])}
  ${choice("Pilihan 4", "生活介護", "is-correct", [
    sentence("こちらが正しいです。", "Ini adalah jawaban yang benar."),
    sentence("Gさんは障害者区分４に該当し、身の回りの行動に支援がいることから、生活介護を受けていると考えられます。", "G termasuk kategori disabilitas 4 dan membutuhkan dukungan untuk aktivitas sekitar dirinya, sehingga dapat dianggap menerima生活介護.")
  ])}
  ${choice("Pilihan 5", "Home care", "is-wrong", [
    sentence("居宅介護では、利用者が自立した生活ができるようにサポートする役目があります。", "Home care berperan mendukung pengguna agar dapat menjalani hidup mandiri."),
    sentence("Gさんは障害者区分４なので、自立した生活を送るのはほぼ難しいと考えられます。", "Karena G berada pada kategori disabilitas 4, menjalani hidup mandiri hampir sulit.")
  ])}
  `),

  "2025-124": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("両側性感音難聴とは、両方の耳に支障をきたし音が聞こえない障害で、若い方にも発症します。", "Gangguan pendengaran sensorineural bilateral adalah gangguan pada kedua telinga yang membuat suara sulit atau tidak dapat terdengar, dan dapat terjadi juga pada orang muda."),
    sentence("補聴器や人工内耳などの治療がありますが、進行具合は遺伝子や個人により異なるため治療が難しく、指定難病に認定されています。", "Ada penanganan seperti alat bantu dengar dan implan koklea, tetapi tingkat perkembangannya berbeda menurut gen dan individu, sehingga pengobatannya sulit dan penyakit ini ditetapkan sebagai penyakit sulit disembuhkan.")
  ])}
  ${choice("Pilihan 1", "Dari telinga dalam sampai saraf pendengaran", "is-correct", [
    sentence("内耳の機能不全や、聴神経の損傷によって起こる病気です。", "Penyakit ini terjadi karena gangguan fungsi telinga dalam atau kerusakan saraf pendengaran.")
  ])}
  ${choice("Pilihan 2", "Dari saluran telinga luar sampai telinga tengah", "is-wrong", [
    sentence("外耳道は耳の入り口から鼓膜まで、中耳は鼓膜の奥にある部分を指します。", "Saluran telinga luar adalah bagian dari pintu masuk telinga sampai gendang telinga, sedangkan telinga tengah adalah bagian di belakang gendang telinga."),
    sentence("難聴は遺伝子レベルの病状なので、耳の器官ではなく神経などに原因があります。", "Gangguan pendengaran ini merupakan kondisi pada tingkat genetik, sehingga penyebabnya bukan terutama pada organ telinga luar, tetapi pada bagian seperti saraf.")
  ])}
  ${choice("Pilihan 3", "Dari daun telinga sampai telinga tengah", "is-wrong", [
    sentence("耳介とは、顔の横に付いている外から見えている部分を表します。", "Daun telinga adalah bagian yang terlihat dari luar di sisi wajah.")
  ])}
  ${choice("Pilihan 4", "Dari daun telinga sampai saluran telinga luar", "is-wrong", [
    sentence("難聴はほとんどが内耳の機能障害で起きるため、適切ではありません。", "Gangguan pendengaran ini kebanyakan terjadi karena gangguan fungsi telinga dalam, sehingga pilihan ini tidak tepat.")
  ])}
  ${choice("Pilihan 5", "Daun telinga", "is-wrong", [
    sentence("難聴はほとんどが内耳の機能障害で起きるため、適切ではありません。", "Gangguan pendengaran ini kebanyakan terjadi karena gangguan fungsi telinga dalam, sehingga pilihan ini tidak tepat.")
  ])}
  `),

  "2025-125": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("Gさんは両側性感音難聴を患っていますが、そのため相手の口元から発語を読み分けることができます。", "G memiliki gangguan pendengaran sensorineural bilateral, sehingga ia dapat membedakan ucapan dengan membaca gerakan mulut lawan bicara."),
    sentence("このことから、Gさんに声をかける場合は、リアクションやジェスチャーを Gさんの視野に入りやすい場所で行うことで視覚的に情報を読み取ることが可能であると考えられます。", "Karena itu, saat berbicara kepada G, reaksi dan gestur sebaiknya dilakukan di tempat yang mudah masuk ke bidang pandangnya agar informasi dapat dibaca secara visual.")
  ])}
  ${choice("Pilihan 1", "Duduk di sisi kiri G", "is-wrong", [
    sentence("Gさんは両側性感音難聴のため、左側に座ることは効果的ではありません。", "Karena G memiliki gangguan pendengaran sensorineural pada kedua sisi, duduk di sebelah kiri tidak efektif.")
  ])}
  ${choice("Pilihan 2", "Menggunakan pertanyaan tertutup", "is-wrong", [
    sentence("両側性感音難聴の方にクローズドクエスチョン（閉じられた質問）を行うことは、あまり効果的ではありません。", "Menggunakan closed question pada orang dengan gangguan pendengaran sensorineural bilateral tidak terlalu efektif.")
  ])}
  ${choice("Pilihan 3", "Berbicara dengan suara kecil", "is-wrong", [
    sentence("声の強弱や高低は人や病状により異なるため、効果的ではありません。", "Kuat-lemah dan tinggi-rendah suara berbeda menurut orang dan kondisi penyakit, sehingga ini tidak efektif.")
  ])}
  ${choice("Pilihan 4", "Memutar musik yang disukai G", "is-wrong", [
    sentence("BGMは両側性感音難聴の方には不快に感じることもあるため、避けた方が良いです。", "BGM dapat terasa tidak nyaman bagi orang dengan gangguan pendengaran sensorineural bilateral, sehingga sebaiknya dihindari.")
  ])}
  ${choice("Pilihan 5", "Berbicara satu lawan satu sambil saling berhadapan", "is-correct", [
    sentence("こちらが正しいです。", "Ini adalah jawaban yang benar."),
    sentence("正面で話すことによって、Gさんは相手の口元を見てコミュニケーションを取ることができます。", "Dengan berbicara dari depan, G dapat melihat mulut lawan bicara dan berkomunikasi.")
  ])}
  `)
};

const data = JSON.parse(fs.readFileSync(filePath, "utf8"));
let updated = 0;
for (const question of data) {
  const apply = manual[question.id];
  if (!apply) continue;
  question.explanationHtml = apply(question);
  updated += 1;
}

fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
console.log(`Updated ${updated} manual 2025 explanations.`);
