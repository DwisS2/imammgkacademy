import fs from "node:fs";

const filePath = "lib/kaigofukushi/imported-questions-kakomonn.json";

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function sentence([jp, id]) {
  return `<p><span class="kaigo-id-jp">${escapeHtml(jp)}</span><br />${escapeHtml(id)}</p>`;
}

function section(title, lines, className = "kaigo-id-card") {
  return `<section class="${className}">
    <h4>${title}</h4>
    ${lines.map(sentence).join("\n    ")}
  </section>`;
}

function build(question, content) {
  const choices = question.choices.map((choice) =>
    section(
      `Pilihan ${choice.id}. ${escapeHtml(choice.html)}`,
      [content.choices[choice.id]],
      `kaigo-id-choice ${choice.id === question.correctChoiceId ? "is-correct" : "is-wrong"}`,
    ),
  );

  return `<div class="kaigo-id-explanation kaigo-id-manual">
  ${section("Inti Pembahasan", content.overview)}
  ${choices.join("\n  ")}
  ${section("Poin Ujian", [content.point], "kaigo-id-card kaigo-id-point")}
</div>`;
}

const explanations = {
  "2023-001": {
    overview: [
      ["QOLとは、本人が自分らしく、満足感や生きがいをもって生活できる状態を意味します。", "QOL adalah keadaan ketika seseorang dapat hidup sesuai dirinya dengan kepuasan dan makna hidup."],
      ["身体機能だけでなく、利用者本人の価値観と主観的な満足を尊重することが重要です。", "Bukan hanya fungsi fisik, nilai dan kepuasan subjektif pengguna harus dihormati."],
    ],
    choices: {
      1: ["ADLが向上しても、必ずQOLが向上するとは限りません。", "Peningkatan ADL tidak selalu otomatis meningkatkan QOL."],
      2: ["主観的評価では、介護福祉職ではなく利用者本人の思いを重視します。", "Penilaian subjektif harus berpusat pada perasaan pengguna, bukan keinginan care worker."],
      3: ["家族のニーズも聴きますが、介護実践の中心は利用者本人です。", "Kebutuhan keluarga perlu didengar, tetapi pusat praktik care adalah pengguna."],
      4: ["福祉用具は利用者と相談し、希望や生活環境に合うものを選びます。", "Alat bantu dipilih bersama pengguna agar sesuai keinginan dan lingkungan hidupnya."],
      5: ["価値観や優先事項は人によって異なるため、同じ基準を全員に当てはめません。", "Nilai dan prioritas setiap orang berbeda sehingga satu standar tidak boleh diterapkan kepada semua."],
    },
    point: ["QOLを高める支援では、本人の希望を聴き、自己決定を尊重します。", "Untuk meningkatkan QOL, dengarkan keinginan pengguna dan hormati keputusan hidupnya."],
  },
  "2023-002": {
    overview: [
      ["Aさんは合唱コンクールに参加したい一方、初めての場所への移動に不安を感じています。", "A ingin mengikuti lomba paduan suara, tetapi cemas bepergian ke tempat yang belum dikenal."],
      ["本人の希望を諦めさせず、事前確認によって移動上の不安と危険を減らす支援が必要です。", "Dukungan harus mempertahankan harapannya sambil mengurangi kecemasan dan risiko melalui persiapan."],
    ],
    choices: {
      1: ["参加を諦めさせることは、Aさんの希望とQOLを尊重していません。", "Menyuruh A menyerah tidak menghormati harapan dan QOL-nya."],
      2: ["合唱仲間が適切な移動支援を行えるとは限らず、負担を負わせる対応です。", "Teman paduan suara belum tentu mampu memberi dukungan mobilitas dan dapat terbebani."],
      3: ["交通経路や会場内の入口、トイレなどを一緒に確認すると、不安と危険を減らせます。", "Memeriksa rute, pintu masuk, toilet, dan kondisi venue bersama dapat mengurangi kecemasan dan risiko."],
      4: ["参加するかどうかは、母親ではなくAさん本人の意思を中心に決めます。", "Keputusan ikut lomba harus berpusat pada kehendak A, bukan diserahkan kepada ibunya."],
      5: ["日常生活自立支援事業は判断能力が不十分な人の地域生活を支える制度で、この課題には合いません。", "Layanan dukungan hidup mandiri membantu orang dengan kemampuan menilai yang kurang dan tidak sesuai dengan masalah ini."],
    },
    point: ["本人が望む活動に参加できるよう、同行援護では事前の情報収集と安全確認を行います。", "Dalam dukungan pendampingan, kumpulkan informasi dan cek keamanan agar pengguna tetap dapat mengikuti kegiatan yang diinginkan."],
  },
  "2023-003": {
    overview: [
      ["問題焦点型コーピングは、ストレスの原因そのものに働きかける対処方法です。", "Problem-focused coping adalah cara menghadapi sumber stres secara langsung."],
      ["原因を分析し、問題を変更または解決しようとする行動が該当します。", "Tindakan menganalisis penyebab dan mencoba mengubah atau menyelesaikan masalah termasuk jenis ini."],
    ],
    choices: {
      1: ["趣味による気分転換は、原因ではなく感情を調整する対処です。", "Melakukan hobi mengatur suasana hati, bukan menyelesaikan sumber masalah."],
      2: ["トラブルの原因に直接働きかけて解決を目指すため、問題焦点型コーピングです。", "Bekerja langsung pada penyebab masalah untuk menyelesaikannya adalah problem-focused coping."],
      3: ["運動によるストレス発散は、ストレス反応を軽減する対処です。", "Olahraga untuk melampiaskan stres mengurangi reaksi stres, bukan sumbernya."],
      4: ["音楽を聴いてリラックスすることは、感情を落ち着かせる対処です。", "Mendengarkan musik untuk relaksasi adalah cara menenangkan emosi."],
      5: ["出来事の意味づけを変える方法は、情動焦点型コーピングです。", "Mengubah makna suatu kejadian termasuk emotion-focused coping."],
    },
    point: ["問題焦点型は問題を変え、情動焦点型は問題に対する感情や捉え方を調整します。", "Problem-focused coping mengubah masalah, sedangkan emotion-focused coping mengatur emosi atau cara memandangnya."],
  },
  "2023-004": {
    overview: [
      ["初対面では、利用者の緊張や警戒心を和らげ、信頼関係を築くことが重要です。", "Pada pertemuan pertama, penting mengurangi ketegangan dan kewaspadaan pengguna lalu membangun kepercayaan."],
      ["介護福祉職から丁寧に自己紹介することで、安心して話せる関係の出発点をつくります。", "Care worker yang memperkenalkan diri dengan sopan menciptakan awal hubungan yang aman untuk berbicara."],
    ],
    choices: {
      1: ["自発的な関わりを控えると会話が始まらず、信頼関係を形成しにくくなります。", "Menahan diri untuk tidak memulai interaksi membuat komunikasi dan kepercayaan sulit terbentuk."],
      2: ["真正面に座ると監視されているように感じ、緊張を強める場合があります。", "Duduk tepat berhadapan dapat membuat pengguna merasa diawasi dan lebih tegang."],
      3: ["自分から自己紹介すると、相手の警戒心を和らげて会話を始めやすくできます。", "Memperkenalkan diri terlebih dahulu mengurangi kewaspadaan dan memudahkan percakapan."],
      4: ["関係ができる前から手を握り続けることは、相手の不快感につながる可能性があります。", "Terus memegang tangan sebelum hubungan terbentuk dapat membuat pengguna tidak nyaman."],
      5: ["孫のような口調は過度になれなれしく、専門職としての尊重を欠きます。", "Nada seperti cucu terlalu akrab dan kurang menghormati pengguna secara profesional."],
    },
    point: ["ラポール形成には、礼儀、自己紹介、適切な距離、相手を尊重する態度が必要です。", "Membangun rapport memerlukan kesopanan, perkenalan diri, jarak yang tepat, dan sikap menghormati."],
  },
  "2023-005": {
    overview: [
      ["PDCAサイクルは、計画、実行、評価、改善を繰り返して業務の質を高める方法です。", "Siklus PDCA meningkatkan kualitas kerja melalui perencanaan, pelaksanaan, pemeriksaan, dan perbaikan berulang."],
      ["この事例の問題は違法駐車なので、Actionでは評価結果をもとに具体的な改善を行います。", "Masalah kasus ini adalah parkir ilegal, sehingga tahap Action harus berupa perbaikan konkret berdasarkan evaluasi."],
    ],
    choices: {
      1: ["騒音の影響を調べることは確認であり、今回の駐車問題への改善でもありません。", "Meneliti dampak kebisingan adalah pemeriksaan dan tidak memperbaiki masalah parkir."],
      2: ["苦情を述べた住民から話を聴くことは、状況を確認するCheckに当たります。", "Mendengar warga yang mengeluh termasuk tahap Check untuk memahami situasi."],
      3: ["利用者から感想を聴くことも、実施結果を確認するCheckです。", "Meminta kesan pengguna juga termasuk Check atas hasil pelaksanaan."],
      4: ["来客者用の駐車スペースを確保することは、違法駐車を防ぐ具体的な改善です。", "Menyediakan parkir tamu adalah perbaikan konkret untuk mencegah parkir ilegal."],
      5: ["周辺の交通量を調べることは情報収集と確認であり、Actionではありません。", "Meneliti volume lalu lintas adalah pengumpulan dan pemeriksaan informasi, bukan Action."],
    },
    point: ["Actionは、Checkで明らかになった課題に対して改善策を実施する段階です。", "Action adalah tahap menjalankan perbaikan terhadap masalah yang ditemukan saat Check."],
  },
  "2023-006": {
    overview: [
      ["OJTは、実際の職場で仕事をしながら知識や技術を学ぶ訓練です。", "OJT adalah pelatihan untuk mempelajari pengetahuan dan keterampilan sambil bekerja langsung."],
      ["移乗介護の技術向上には、先輩職員が実践に同行して具体的に指導する方法が適切です。", "Untuk meningkatkan teknik transfer, staf senior perlu mendampingi praktik dan memberi arahan konkret."],
    ],
    choices: {
      1: ["専門書による学習は実務から離れた自己学習であり、OJTではありません。", "Belajar dari buku adalah pembelajaran di luar praktik kerja, bukan OJT."],
      2: ["外部研修は職場外で行うOff-JTに分類されます。", "Pelatihan eksternal termasuk Off-JT karena dilakukan di luar tempat kerja."],
      3: ["先輩が移乗介護に同行して実地指導することは、OJTの代表的な方法です。", "Senior yang mendampingi transfer dan memberi bimbingan langsung adalah bentuk OJT."],
      4: ["職場外の専門家への相談だけでは、職場での実践的訓練になりません。", "Konsultasi saja dengan ahli luar tidak menjadi latihan praktis di tempat kerja."],
      5: ["苦手な介護を避けても技術は向上せず、訓練にもなりません。", "Menghindari bantuan yang sulit tidak meningkatkan keterampilan dan bukan pelatihan."],
    },
    point: ["OJTは職場内の実践指導、Off-JTは研修や講義など職場を離れた教育です。", "OJT adalah bimbingan praktik di tempat kerja, sedangkan Off-JT berupa pelatihan di luar pekerjaan langsung."],
  },
  "2023-007": {
    overview: [
      ["社会福祉協議会は、社会福祉法に基づいて地域福祉を推進する民間組織です。", "Dewan kesejahteraan sosial adalah organisasi masyarakat berdasarkan Undang-Undang Kesejahteraan Sosial untuk memajukan kesejahteraan komunitas."],
      ["都道府県と市町村に設置され、住民、ボランティア、福祉関係者、行政と連携します。", "Organisasi ini dibentuk di tingkat prefektur dan kota/desa serta bekerja sama dengan warga, relawan, lembaga sosial, dan pemerintah."],
    ],
    choices: {
      1: ["NPO法人は多様な非営利活動を行いますが、地域福祉推進を目的に法定された団体ではありません。", "NPO melakukan berbagai kegiatan nirlaba, tetapi bukan badan yang ditetapkan khusus untuk memajukan kesejahteraan komunitas."],
      2: ["隣保館は生活相談や人権啓発などを行う地域施設です。", "Rinpokan adalah fasilitas komunitas untuk konsultasi kehidupan dan edukasi hak asasi."],
      3: ["地域包括支援センターは介護保険法に基づき、高齢者を総合的に支援します。", "Pusat dukungan komprehensif masyarakat berdasarkan UU Asuransi Perawatan mendukung lansia secara menyeluruh."],
      4: ["基幹相談支援センターは、障害者と家族への総合的な相談支援を行います。", "Pusat konsultasi utama memberi dukungan konsultasi komprehensif bagi penyandang disabilitas dan keluarganya."],
      5: ["社会福祉協議会は、都道府県や市町村で地域福祉の推進を目的として活動します。", "Dewan kesejahteraan sosial bekerja untuk memajukan kesejahteraan komunitas di prefektur dan kota/desa."],
    },
    point: ["「社会福祉法」「地域福祉の推進」「都道府県・市町村」は社会福祉協議会のキーワードです。", "Kata kunci UU Kesejahteraan Sosial, kemajuan kesejahteraan komunitas, dan prefektur/kota mengarah pada dewan kesejahteraan sosial."],
  },
  "2023-008": {
    overview: [
      ["地域共生社会は、人と人、人と社会がつながり、支え合って暮らせる地域を目指す考え方です。", "Masyarakat hidup bersama di komunitas adalah gagasan agar manusia dan masyarakat terhubung serta saling mendukung."],
      ["年齢や分野、制度の縦割りを越え、誰もが役割と生きがいをもてる包摂的な社会をつくります。", "Tujuannya melampaui batas usia, bidang, dan sistem agar semua orang memiliki peran dan makna hidup."],
    ],
    choices: {
      1: ["ナショナルミニマムは、国民に最低限度の生活を保障する考え方です。", "National minimum adalah gagasan menjamin tingkat kehidupan minimum bagi warga."],
      2: ["バリアフリー社会は、生活を妨げる物理的・社会的障壁を取り除くことを重視します。", "Masyarakat bebas hambatan berfokus menghilangkan hambatan fisik dan sosial."],
      3: ["介護の社会化は、家族だけでなく社会全体で介護を支える考え方です。", "Sosialisasi care berarti perawatan ditanggung masyarakat, bukan keluarga saja."],
      4: ["生涯現役社会は、高齢者が経験を生かして働き続けられる社会を指します。", "Masyarakat aktif seumur hidup memungkinkan lansia terus bekerja dengan pengalamannya."],
      5: ["地域共生社会は、全ての人がつながり、役割をもち、地域で支え合う社会です。", "Masyarakat hidup bersama di komunitas menghubungkan semua orang agar memiliki peran dan saling mendukung."],
    },
    point: ["「つながり」「役割」「生きがい」「支え合い」「包摂」は地域共生社会を示します。", "Kata terhubung, peran, makna hidup, saling membantu, dan inklusif menunjukkan masyarakat hidup bersama di komunitas."],
  },
  "2023-009": {
    overview: [
      ["1950年の勧告は、日本の社会保障制度の基本的な枠組みを示しました。", "Rekomendasi tahun 1950 menetapkan kerangka dasar sistem jaminan sosial Jepang."],
      ["社会保障を社会保険、国家扶助、公衆衛生及び医療、社会福祉で構成すると整理しました。", "Jaminan sosial disusun dari asuransi sosial, bantuan negara, kesehatan masyarakat dan medis, serta kesejahteraan sosial."],
    ],
    choices: {
      1: ["生活困窮者自立支援法は2015年に施行され、1950年の勧告より後の制度です。", "UU Dukungan Kemandirian Orang Kesulitan Hidup berlaku pada 2015, jauh setelah rekomendasi 1950."],
      2: ["社会保障制度を四つの領域で構成する内容は、1950年勧告の基本的な定義です。", "Pembagian sistem jaminan sosial menjadi empat bidang merupakan definisi dasar rekomendasi 1950."],
      3: ["介護保険法は1997年成立、2000年施行であり、1950年の勧告には含まれません。", "UU Asuransi Perawatan disahkan 1997 dan berlaku 2000 sehingga bukan isi rekomendasi 1950."],
      4: ["待機児童ゼロ作戦は2001年の施策であり、時代が異なります。", "Strategi nol anak menunggu daycare merupakan kebijakan tahun 2001."],
      5: ["介護分野のICTとビッグデータ活用は現代の課題であり、1950年勧告の内容ではありません。", "Pemanfaatan ICT dan big data dalam care adalah isu modern, bukan rekomendasi 1950."],
    },
    point: ["1950年勧告では、社会保険、国家扶助、公衆衛生及び医療、社会福祉の四領域を覚えます。", "Untuk rekomendasi 1950, ingat empat bidang: asuransi sosial, bantuan negara, kesehatan masyarakat dan medis, serta kesejahteraan sosial."],
  },
  "2023-010": {
    overview: [
      ["要介護認定の有効期間中でも、心身の状態が変化したときは区分変更を申請できます。", "Walaupun masa pengakuan masih berlaku, perubahan kategori dapat diajukan jika kondisi fisik atau mental berubah."],
      ["申請先は介護保険の保険者である市町村と東京23区です。", "Permohonan diajukan kepada penanggung asuransi perawatan, yaitu kota/desa dan 23 distrik khusus Tokyo."],
    ],
    choices: {
      1: ["介護保険の保険者が、要介護認定と区分変更の申請を受け付けます。", "Penanggung asuransi perawatan menerima permohonan pengakuan dan perubahan kategori kebutuhan care."],
      2: ["後期高齢者医療広域連合は高齢者医療制度を運営し、要介護認定は扱いません。", "Gabungan medis lansia tahap akhir mengelola layanan medis, bukan pengakuan kebutuhan care."],
      3: ["介護保険審査会は行政処分への不服申立てを審理する機関です。", "Dewan pemeriksaan asuransi perawatan menangani keberatan atas keputusan administratif."],
      4: ["国民健康保険団体連合会は介護報酬の審査支払などを行い、区分変更の窓口ではありません。", "Federasi asuransi kesehatan nasional menangani pemeriksaan pembayaran klaim care, bukan permohonan perubahan kategori."],
      5: ["運営適正化委員会は福祉サービスの苦情解決を扱います。", "Komite kelayakan operasional menangani penyelesaian keluhan layanan kesejahteraan."],
    },
    point: ["要介護認定の新規申請、更新、区分変更は、介護保険の保険者へ申請します。", "Permohonan baru, pembaruan, dan perubahan kategori pengakuan kebutuhan care diajukan kepada penanggung asuransi perawatan."],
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

if (updated !== 10) {
  throw new Error(`Expected 10 updates, received ${updated}`);
}

fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
console.log(`Updated ${updated} bilingual explanations.`);
