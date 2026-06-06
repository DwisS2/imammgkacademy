import fs from "node:fs";

const filePath = "lib/kaigofukushi/imported-questions-kakomonn.json";
const escapeHtml = (value) =>
  String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
const sentence = ([jp, id]) =>
  `<p><span class="kaigo-id-jp">${escapeHtml(jp)}</span><br />${escapeHtml(id)}</p>`;
const section = (title, lines, className = "kaigo-id-card") =>
  `<section class="${className}">
    <h4>${title}</h4>
    ${lines.map(sentence).join("\n    ")}
  </section>`;
const build = (question, content) => `<div class="kaigo-id-explanation kaigo-id-manual">
  ${section("Inti Pembahasan", content.overview)}
  ${question.choices
    .map((choice) =>
      section(
        `Pilihan ${choice.id}. ${escapeHtml(choice.html)}`,
        [content.choices[choice.id]],
        `kaigo-id-choice ${choice.id === question.correctChoiceId ? "is-correct" : "is-wrong"}`,
      ),
    )
    .join("\n  ")}
  ${section("Poin Ujian", [content.point], "kaigo-id-card kaigo-id-point")}
</div>`;

const explanations = {
  "2023-011": {
    overview: [
      ["合理的配慮は、障害による社会的障壁を取り除き、他の人と同等に参加できるようにする調整です。", "Reasonable accommodation adalah penyesuaian untuk menghilangkan hambatan akibat disabilitas agar seseorang dapat berpartisipasi secara setara."],
      ["聴覚障害のあるFさんには、試験監督者の口頭説明を文字で伝えることが適切です。", "Untuk F yang memiliki gangguan pendengaran, penjelasan lisan pengawas perlu diberikan secara tertulis."],
    ],
    choices: {
      1: ["試験時間の延長は、聴覚による情報取得の障壁を直接解消しません。", "Perpanjangan waktu tidak langsung menghilangkan hambatan menerima informasi melalui pendengaran."],
      2: ["文字の拡大は主に視覚障害への配慮です。", "Pembesaran huruf terutama merupakan akomodasi bagi gangguan penglihatan."],
      3: ["テキストの持ち込みは、必要な配慮を超えて試験の公平性に影響します。", "Membawa teks melebihi akomodasi yang diperlukan dan memengaruhi keadilan ujian."],
      4: ["口頭で伝える注意事項を書面で渡すと、Fさんも同じ情報を確認できます。", "Memberikan instruksi lisan dalam bentuk tulisan membuat F menerima informasi yang sama."],
      5: ["問題の読み上げは聴覚障害への配慮にならず、視覚障害に適した方法です。", "Membacakan soal tidak membantu gangguan pendengaran dan lebih sesuai untuk gangguan penglihatan."],
    },
    point: ["合理的配慮は、本人の障害特性に応じて必要な障壁だけを取り除きます。", "Reasonable accommodation menghilangkan hambatan yang diperlukan sesuai karakteristik disabilitas pengguna."],
  },
  "2023-012": {
    overview: [
      ["2011年の障害者基本法改正では、障害を個人の機能だけでなく社会的障壁との関係で捉える考え方が強化されました。", "Revisi UU Dasar Penyandang Disabilitas tahun 2011 memperkuat pandangan bahwa disabilitas berkaitan dengan hambatan sosial, bukan fungsi individu saja."],
      ["障害者権利条約の批准に向け、社会的障壁を除去する責務が法律上明確になりました。", "Menjelang ratifikasi Konvensi Hak Penyandang Disabilitas, kewajiban menghapus hambatan sosial diperjelas dalam hukum."],
    ],
    choices: {
      1: ["精神通院医療は別の制度に基づくもので、2011年改正で新設された内容ではありません。", "Layanan medis rawat jalan psikiatri berasal dari sistem lain dan bukan ketentuan baru revisi 2011."],
      2: ["共同生活援助は2006年の障害者自立支援法ですでに制度化されていました。", "Group home sudah dilembagakan melalui UU Dukungan Kemandirian Penyandang Disabilitas tahun 2006."],
      3: ["成年後見制度は1999年の民法改正などによって創設されました。", "Sistem perwalian dewasa dibuat melalui revisi hukum tahun 1999."],
      4: ["社会的障壁の除去は、2011年の障害者基本法改正で重要な規定として加えられました。", "Penghapusan hambatan sosial ditambahkan sebagai ketentuan penting dalam revisi tahun 2011."],
      5: ["東京2020パラリンピックの開催は、この法律改正で規定された事項ではありません。", "Penyelenggaraan Paralimpiade Tokyo 2020 bukan ketentuan revisi undang-undang ini."],
    },
    point: ["社会モデルでは、障害のある人を制限する環境や制度などの社会的障壁を社会側が除去します。", "Dalam model sosial, masyarakat menghapus hambatan lingkungan dan sistem yang membatasi penyandang disabilitas."],
  },
  "2023-013": {
    overview: [
      ["障害福祉サービスの介護給付を利用するには、まず市町村へ支給申請を行います。", "Untuk memakai manfaat care layanan disabilitas, pengguna pertama-tama mengajukan permohonan pemberian kepada pemerintah kota/desa."],
      ["申請後に認定調査、審査会、障害支援区分の認定、利用計画の作成へ進みます。", "Setelah permohonan, proses berlanjut ke survei, dewan pemeriksaan, penetapan kategori dukungan, dan rencana penggunaan layanan."],
    ],
    choices: {
      1: ["支給申請は、利用者が最初に市町村へ行う手続きです。", "Permohonan pemberian adalah prosedur pertama yang dilakukan pengguna kepada kota/desa."],
      2: ["認定調査は、市町村が支給申請を受けた後に実施します。", "Survei pengakuan dilakukan setelah kota/desa menerima permohonan."],
      3: ["審査会は認定調査と一次判定の後に開催されます。", "Dewan pemeriksaan dilaksanakan setelah survei dan penilaian awal."],
      4: ["障害支援区分は、調査と審査を経て認定されます。", "Kategori dukungan disabilitas ditetapkan setelah survei dan pemeriksaan."],
      5: ["サービス等利用計画は、必要なサービスを検討する段階で作成します。", "Rencana penggunaan layanan dibuat pada tahap mempertimbangkan layanan yang diperlukan."],
    },
    point: ["手続きの出発点は支給申請であり、認定調査より先に行います。", "Titik awal prosedur adalah permohonan pemberian, sebelum survei pengakuan."],
  },
  "2023-014": {
    overview: [
      ["障害福祉サービスの利用者負担には、所得に応じた月額負担上限があります。", "Beban pengguna layanan kesejahteraan disabilitas memiliki batas bulanan sesuai penghasilan."],
      ["この考え方は、利用者の負担能力に応じて支払う応能負担です。", "Prinsip ini disebut beban sesuai kemampuan membayar pengguna."],
    ],
    choices: {
      1: ["サービスの種類や量だけでなく、所得区分による月額上限が適用されます。", "Beban tidak hanya berdasarkan jenis atau jumlah layanan karena ada batas bulanan menurut penghasilan."],
      2: ["生活保護、低所得、一般などの所得区分に応じて負担上限が決まります。", "Batas pembayaran ditentukan menurut kategori penghasilan seperti bantuan hidup, penghasilan rendah, dan umum."],
      3: ["費用の一定割合だけで決まるのではなく、負担能力に応じた上限があります。", "Beban tidak sekadar persentase tetap karena terdapat batas sesuai kemampuan membayar."],
      4: ["利用者がサービス費用の全額を負担する制度ではありません。", "Pengguna tidak menanggung seluruh biaya layanan."],
      5: ["全ての利用者が無料ではなく、所得区分によって負担が生じる場合があります。", "Tidak semua pengguna bebas biaya; pembayaran dapat muncul sesuai kategori penghasilan."],
    },
    point: ["障害福祉サービスは、所得に応じて月額上限を設ける応能負担が基本です。", "Layanan kesejahteraan disabilitas memakai prinsip beban sesuai kemampuan dengan batas bulanan berdasarkan penghasilan."],
  },
  "2023-015": {
    overview: [
      ["個人情報には、氏名や生年月日だけでなく、電子記録や個人識別符号も含まれます。", "Informasi pribadi mencakup bukan hanya nama dan tanggal lahir, tetapi juga catatan elektronik dan nomor identifikasi."],
      ["個人情報を第三者へ提供するときは、原則として本人の同意が必要です。", "Saat memberikan informasi pribadi kepada pihak ketiga, pada prinsipnya persetujuan orang tersebut diperlukan."],
    ],
    choices: {
      1: ["電子データや電磁的記録であっても、個人を識別できれば個人情報です。", "Data elektronik tetap merupakan informasi pribadi jika dapat mengidentifikasi seseorang."],
      2: ["マイナンバーなどの個人識別符号は個人情報に含まれます。", "Nomor identifikasi seperti My Number termasuk informasi pribadi."],
      3: ["本人の同意と守秘義務などの条件があれば、実習に必要な情報を共有できます。", "Informasi yang diperlukan untuk praktik dapat dibagikan jika ada persetujuan dan kewajiban kerahasiaan."],
      4: ["第三者提供には、法令上の例外を除き、あらかじめ本人の同意を得ます。", "Pemberian kepada pihak ketiga memerlukan persetujuan terlebih dahulu, kecuali pengecualian hukum."],
      5: ["自治会長であっても、本人の同意なく自由に個人情報を取得できません。", "Ketua komunitas pun tidak dapat bebas memperoleh informasi pribadi tanpa persetujuan."],
    },
    point: ["事例検討などでは匿名化し、個人を特定できないように情報を扱います。", "Dalam pembahasan kasus, informasi harus dianonimkan agar orangnya tidak dapat diidentifikasi."],
  },
  "2023-016": {
    overview: [
      ["高齢者虐待防止法は、高齢者の尊厳を守り、虐待を防止するための法律です。", "UU Pencegahan Kekerasan Lansia bertujuan menjaga martabat lansia dan mencegah kekerasan."],
      ["要介護施設従事者が虐待を発見したときは、市町村へ通報する義務があります。", "Petugas fasilitas care yang menemukan kekerasan wajib melapor kepada pemerintah kota/desa."],
    ],
    choices: {
      1: ["法律は養護者による虐待と要介護施設従事者等による虐待を規定しており、場所を三つに分類していません。", "Hukum mengatur kekerasan oleh pengasuh dan petugas fasilitas, bukan membagi tempat menjadi tiga."],
      2: ["対象は施設サービス利用者だけでなく、原則として65歳以上の高齢者です。", "Sasaran tidak hanya pengguna fasilitas, tetapi pada prinsipnya lansia berusia 65 tahun ke atas."],
      3: ["車いすへの固定は身体拘束であり、緊急やむを得ない場合以外は認められません。", "Mengikat seseorang di kursi roda adalah pengekangan fisik dan tidak dibenarkan kecuali keadaan darurat terbatas."],
      4: ["施設従事者には、虐待を発見した場合の市町村への通報義務があります。", "Petugas fasilitas wajib melaporkan kekerasan yang ditemukan kepada kota/desa."],
      5: ["虐待の事実確認と判断は市町村が行い、警察署長ではありません。", "Verifikasi dan penentuan kekerasan dilakukan pemerintah kota/desa, bukan kepala polisi."],
    },
    point: ["身体拘束の緊急要件は、切迫性、非代替性、一時性の全てを満たすことです。", "Syarat darurat pengekangan fisik adalah mendesak, tidak ada alternatif, dan sementara, semuanya harus terpenuhi."],
  },
  "2023-017": {
    overview: [
      ["Gさんは母親と二人で暮らし続けたいと希望しており、その生活を支える制度につなぐ必要があります。", "G ingin tetap tinggal bersama ibunya sehingga perlu dihubungkan dengan sistem yang mendukung kehidupan tersebut."],
      ["65歳の母親は介護保険の第1号被保険者であり、地域包括支援センターに相談できます。", "Ibunya yang berusia 65 tahun termasuk peserta golongan pertama asuransi care dan dapat berkonsultasi ke pusat dukungan komprehensif masyarakat."],
    ],
    choices: {
      1: ["地域包括支援センターでは、高齢者の介護保険サービスや地域生活について総合的に相談できます。", "Pusat dukungan komprehensif masyarakat memberi konsultasi menyeluruh tentang layanan care dan kehidupan lansia."],
      2: ["相談の中心は就職ではなく、母親との在宅生活を続けるための支援です。", "Fokus konsultasi bukan pekerjaan tetap, tetapi dukungan agar dapat terus tinggal bersama ibunya."],
      3: ["Gさんは発達障害の治療について相談しているのではありません。", "G tidak sedang meminta konsultasi tentang pengobatan developmental disorder."],
      4: ["直ちに施設入所を勧めることは、二人で暮らしたいという希望に沿いません。", "Langsung menyarankan masuk fasilitas tidak sesuai keinginan mereka untuk tinggal bersama."],
      5: ["精神科入院は医師が必要性を判断するものであり、Gさんの相談目的とも異なります。", "Rawat inap psikiatri ditentukan dokter dan tidak sesuai tujuan konsultasi G."],
    },
    point: ["本人と家族の望む生活を確認し、地域包括支援センターなど適切な相談機関へつなぎます。", "Pastikan kehidupan yang diinginkan pengguna dan keluarga lalu hubungkan dengan lembaga konsultasi yang tepat."],
  },
  "2023-018": {
    overview: [
      ["生活困窮者自立支援制度は、生活保護に至る前の生活困窮者を支援する第二のセーフティーネットです。", "Sistem dukungan kemandirian orang kesulitan hidup adalah safety net kedua sebelum seseorang masuk bantuan hidup."],
      ["最低限度の生活を維持できなくなるおそれがある人を対象に、自立相談などを行います。", "Sasarannya adalah orang yang berisiko tidak dapat mempertahankan kehidupan minimum dan diberi konsultasi kemandirian."],
    ],
    choices: {
      1: ["経済的に困窮し、最低限度の生活を維持できなくなるおそれのある人が対象です。", "Sasarannya adalah orang yang mengalami kesulitan ekonomi dan berisiko kehilangan kehidupan minimum."],
      2: ["就労自立給付金は生活保護法の制度であり、この法律の給付は住居確保給付金です。", "Tunjangan kemandirian kerja berasal dari UU Bantuan Hidup; tunjangan hukum ini adalah tunjangan pengamanan tempat tinggal."],
      3: ["医療費を医療扶助として支給するのは生活保護制度です。", "Bantuan biaya medis diberikan melalui sistem bantuan hidup."],
      4: ["子どもの学習・生活支援事業は任意事業であり、必須事業ではありません。", "Dukungan belajar dan kehidupan anak merupakan program opsional, bukan wajib."],
      5: ["最後の第三のセーフティーネットは生活保護で、この制度は第二に位置づけられます。", "Safety net terakhir atau ketiga adalah bantuan hidup; sistem ini merupakan safety net kedua."],
    },
    point: ["必須事業は自立相談支援事業と住居確保給付金で、生活保護の前段階を支えます。", "Program wajibnya adalah konsultasi kemandirian dan tunjangan pengamanan tempat tinggal untuk mendukung tahap sebelum bantuan hidup."],
  },
  "2023-019": {
    overview: [
      ["ライチャードは、高齢期への適応の仕方から性格を五つの類型に分けました。", "Reichard membagi kepribadian lansia menjadi lima tipe berdasarkan cara beradaptasi terhadap masa tua."],
      ["Hさんは社会活動や趣味を楽しみ、人間関係にも満足しているため円熟型です。", "H menikmati kegiatan sosial dan hobi serta puas dengan hubungannya sehingga termasuk tipe matang."],
    ],
    choices: {
      1: ["自責型は、人生の失敗を自分の責任だと考えて自分を責めます。", "Tipe menyalahkan diri menganggap kegagalan hidup sebagai kesalahannya sendiri."],
      2: ["防衛型は、老いへの不安を認めず、活動を続けることで防衛しようとします。", "Tipe defensif menyangkal kecemasan terhadap penuaan dengan terus aktif."],
      3: ["憤慨型は、老いや過去を受け入れにくく、他人や環境を責めます。", "Tipe pemarah sulit menerima penuaan dan menyalahkan orang lain atau lingkungan."],
      4: ["円熟型は老いを受容し、社会参加や趣味を楽しみながら満足して生活します。", "Tipe matang menerima penuaan dan hidup puas sambil menikmati partisipasi sosial dan hobi."],
      5: ["依存型は老いを受け入れますが、受動的で他者に頼る傾向があります。", "Tipe bergantung menerima penuaan tetapi cenderung pasif dan bergantung pada orang lain."],
    },
    point: ["円熟型の特徴は、老いの受容、生活への満足、社会参加、現実的な将来観です。", "Ciri tipe matang adalah menerima penuaan, puas pada hidup, aktif secara sosial, dan realistis terhadap masa depan."],
  },
  "2023-020": {
    overview: [
      ["大脳は前頭葉、頭頂葉、側頭葉、後頭葉に分けて機能を整理します。", "Otak besar dibagi menjadi lobus frontal, parietal, temporal, dan oksipital berdasarkan fungsinya."],
      ["後頭葉には視覚情報を処理する視覚野があります。", "Lobus oksipital memiliki area visual yang memproses informasi penglihatan."],
    ],
    choices: {
      1: ["視覚野は後頭葉にあり、目から入った視覚情報を処理します。", "Area visual berada di lobus oksipital dan memproses informasi dari mata."],
      2: ["聴覚野は主に側頭葉にあります。", "Area pendengaran terutama berada di lobus temporal."],
      3: ["運動野は前頭葉の中心前回にあります。", "Area motorik berada di girus presentral lobus frontal."],
      4: ["体性感覚野は頭頂葉の中心後回にあります。", "Area somatosensori berada di girus postsentral lobus parietal."],
      5: ["感覚性言語野であるウェルニッケ野は主に側頭葉にあります。", "Area Wernicke sebagai area bahasa sensorik terutama berada di lobus temporal."],
    },
    point: ["後頭葉は視覚、側頭葉は聴覚と言語理解、前頭葉は運動、頭頂葉は体性感覚です。", "Oksipital untuk penglihatan, temporal untuk pendengaran dan pemahaman bahasa, frontal untuk gerak, dan parietal untuk sensasi tubuh."],
  },
};

const data = JSON.parse(fs.readFileSync(filePath, "utf8"));
let updated = 0;
for (const question of data) {
  const content = explanations[question.id];
  if (!content) continue;
  question.explanationHtml = build(question, content);
  updated += 1;
}
if (updated !== 10) throw new Error(`Expected 10 updates, received ${updated}`);
fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
console.log(`Updated ${updated} bilingual explanations.`);
