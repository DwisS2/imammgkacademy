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
  "2024-011": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("医療制度に関する問題です。", "Ini adalah soal tentang sistem jaminan kesehatan publik di Jepang."),
    sentence("日本には国民皆保険制度があり、ほとんどの住民は何らかの医療保険の対象になります。", "Jepang memiliki sistem asuransi kesehatan universal, sehingga hampir semua penduduk tercakup dalam asuransi kesehatan."),
    sentence("Cさんは77歳なので、75歳以上を対象にした後期高齢者医療制度が適用されます。", "Karena C berusia 77 tahun, sistem yang berlaku adalah sistem medis untuk lansia tahap akhir, yaitu 後期高齢者医療制度.")
  ])}
  ${choice("Pilihan 1", "国民健康保険", "is-wrong", [
    sentence("国民健康保険は、主に0歳から74歳までの住民を対象とする医療保険です。", "国民健康保険 terutama berlaku untuk penduduk berusia 0 sampai 74 tahun."),
    sentence("75歳以上になると、原則として後期高齢者医療制度へ移行します。", "Setelah berusia 75 tahun ke atas, pada prinsipnya seseorang berpindah ke 後期高齢者医療制度."),
    sentence("Cさんは77歳なので、この選択肢は適切ではありません。", "Karena C sudah 77 tahun, pilihan ini tidak tepat.")
  ])}
  ${choice("Pilihan 2", "後期高齢者医療制度", "is-correct", [
    sentence("75歳以上の高齢者は、後期高齢者医療制度の対象になります。", "Lansia berusia 75 tahun ke atas menjadi peserta 後期高齢者医療制度."),
    sentence("Cさんは77歳なので、この制度が適用されます。", "C berusia 77 tahun, jadi sistem inilah yang berlaku."),
    sentence("この選択肢が正解です。", "Pilihan ini adalah jawaban benar.")
  ])}
  ${choice("Pilihan 3", "共済組合保険", "is-wrong", [
    sentence("共済組合保険は、公務員などが勤務中に加入する医療保険です。", "共済組合保険 adalah asuransi kesehatan untuk pegawai negeri dan kelompok sejenis saat masih bekerja."),
    sentence("Cさんは60歳で公務員を定年退職しているため、現在の制度としては対象外です。", "C sudah pensiun dari pegawai negeri pada usia 60 tahun, jadi ini bukan sistem yang sekarang diterapkan kepadanya.")
  ])}
  ${choice("Pilihan 4", "育成医療", "is-wrong", [
    sentence("育成医療は、18歳未満の身体に障害のある児童などを対象にした医療費助成制度です。", "育成医療 adalah bantuan biaya medis untuk anak di bawah 18 tahun yang memiliki disabilitas fisik atau kondisi tertentu."),
    sentence("Cさんは77歳なので対象ではありません。", "C berusia 77 tahun, jadi tidak termasuk sasaran制度 ini.")
  ])}
  ${choice("Pilihan 5", "更生医療", "is-wrong", [
    sentence("更生医療は、身体障害者が障害の軽減や機能回復を目的とした治療を受けるときの制度です。", "更生医療 adalah制度 untuk membantu biaya pengobatan bagi penyandang disabilitas fisik agar fungsi tubuhnya membaik atau pulih."),
    sentence("問題文ではCさんに障害があるとは示されていません。", "Dalam soal tidak disebutkan bahwa C memiliki disabilitas."),
    sentence("そのため、この選択肢は適切ではありません。", "Karena itu, pilihan ini tidak tepat.")
  ])}
  `),

  "2024-012": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("介護保険サービスの指定・監督を行う機関に関する問題です。", "Ini adalah soal tentang lembaga yang menetapkan dan mengawasi layanan dalam asuransi perawatan."),
    sentence("介護保険サービスは種類によって、監督する主体が市町村の場合と都道府県などの場合があります。", "Dalam layanan介護保険, pihak pengawas berbeda menurut jenis layanan: ada yang diawasi市町村, ada yang diawasi都道府県 dan kota besar tertentu."),
    sentence("施設サービスは、都道府県・指定都市・中核市が指定または許可し、監督します。", "Layanan施設サービス ditetapkan atau diberi izin serta diawasi oleh都道府県・指定都市・中核市.")
  ])}
  ${choice("Pilihan 1", "地域密着型介護サービス", "is-wrong", [
    sentence("地域密着型サービスは、市町村が指定・監督を行います。", "Layanan地域密着型 ditetapkan dan diawasi oleh市町村."),
    sentence("都道府県・指定都市・中核市ではないため、不適切です。", "Karena bukan diawasi oleh都道府県・指定都市・中核市, pilihan ini tidak tepat.")
  ])}
  ${choice("Pilihan 2", "居宅介護支援", "is-wrong", [
    sentence("居宅介護支援は、ケアマネジャーが在宅生活のケアプランを作成するサービスです。", "居宅介護支援 adalah layanan penyusunan care plan untuk kehidupan di rumah oleh care manager."),
    sentence("このサービスの指定・監督は市町村が行います。", "Penetapan dan pengawasan layanan ini dilakukan oleh市町村.")
  ])}
  ${choice("Pilihan 3", "施設サービス", "is-correct", [
    sentence("施設サービスは、都道府県・指定都市・中核市が指定または許可し、監督します。", "施設サービス ditetapkan atau diberi izin serta diawasi oleh都道府県・指定都市・中核市."),
    sentence("問題文の条件に合うため、この選択肢が正解です。", "Karena sesuai dengan syarat pada soal, pilihan ini adalah jawaban benar.")
  ])}
  ${choice("Pilihan 4", "夜間対応型訪問介護", "is-wrong", [
    sentence("夜間対応型訪問介護は、地域密着型サービスの一つです。", "夜間対応型訪問介護 termasuk salah satu layanan地域密着型."),
    sentence("地域密着型サービスなので、市町村が指定・監督します。", "Karena termasuk地域密着型, pihak yang menetapkan dan mengawasi adalah市町村.")
  ])}
  ${choice("Pilihan 5", "介護予防支援", "is-wrong", [
    sentence("介護予防支援は、要支援者などの介護予防ケアマネジメントに関するサービスです。", "介護予防支援 adalah layanan care management pencegahan介護 untuk orang dengan要支援 dan sejenisnya."),
    sentence("このサービスの指定・監督も市町村が行います。", "Penetapan dan pengawasan layanan ini juga dilakukan oleh市町村."),
    sentence("居宅系サービスは市町村が担うと整理すると覚えやすいです。", "Akan lebih mudah diingat jika layanan berbasis rumah dipahami sebagai bidang yang banyak diawasi oleh市町村.")
  ])}
  `),

  "2024-013": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("障害者差別解消法は、障害のある人への差別をなくし、権利を守るための法律です。", "障害者差別解消法 adalah undang-undang untuk menghapus diskriminasi terhadap penyandang disabilitas dan melindungi hak mereka."),
    sentence("この法律は、障害者基本法の理念を実際の社会で具体化するために制定されました。", "Undang-undang ini dibuat untuk menerapkan secara konkret prinsip-prinsip dasar dari障害者基本法 dalam masyarakat."),
    sentence("対象は手帳を持つ人だけではなく、障害によって日常生活や社会生活に制限を受ける人を広く含みます。", "Sasarannya tidak hanya orang yang memiliki kartu disabilitas, tetapi juga orang yang mengalami hambatan besar dalam kehidupan sehari-hari atau sosial karena disabilitas.")
  ])}
  ${choice("Pilihan 1", "対象は身体障害者手帳を持つ人だけ", "is-wrong", [
    sentence("法の対象は、身体障害者手帳を交付された人だけに限定されません。", "Sasaran undang-undang ini tidak dibatasi hanya pada orang yang memiliki身体障害者手帳."),
    sentence("知的障害、精神障害、その他の心身の機能障害によって生活に制限を受ける人も含まれます。", "Orang dengan disabilitas intelektual, mental, dan hambatan fungsi tubuh atau pikiran lain yang membatasi kehidupan juga termasuk.")
  ])}
  ${choice("Pilihan 2", "負担に関係なく合理的配慮を提供する", "is-wrong", [
    sentence("合理的配慮は、障害の特性に合わせて必要な調整を行うことです。", "合理的配慮 berarti melakukan penyesuaian yang diperlukan sesuai karakteristik disabilitas."),
    sentence("ただし、実施に過重な負担がある場合まで無制限に求められるものではありません。", "Namun, hal itu tidak berarti harus diberikan tanpa batas meskipun bebannya terlalu berat."),
    sentence("そのため、負担の大小に関係なく提供するという表現は不適切です。", "Karena itu, pernyataan bahwa harus diberikan tanpa melihat besar kecilnya beban tidak tepat.")
  ])}
  ${choice("Pilihan 3", "個人の差別行為に罰則がある", "is-wrong", [
    sentence("個人による差別行為があっただけで、直ちに罰則が科される制度ではありません。", "Undang-undang ini bukan sistem yang langsung memberi hukuman hanya karena ada tindakan diskriminatif oleh individu."),
    sentence("一方で、報告義務や秘密保持義務などに違反した場合には罰則が関係することがあります。", "Namun, pelanggaran kewajiban pelaporan atau kerahasiaan bisa berkaitan dengan sanksi."),
    sentence("設問の記述は正確ではありません。", "Pernyataan pada pilihan ini tidak akurat.")
  ])}
  ${choice("Pilihan 4", "雇用分野の虐待禁止が目的", "is-wrong", [
    sentence("障害者差別解消法の目的は、雇用分野だけに限定されません。", "Tujuan障害者差別解消法 tidak terbatas pada bidang ketenagakerjaan."),
    sentence("障害を理由とする差別の解消、合理的配慮、社会全体への啓発などが中心です。", "Fokusnya adalah menghapus diskriminasi karena disabilitas, mendorong合理的配慮, dan memberi edukasi kepada masyarakat."),
    sentence("使用者による虐待の禁止だけを目的とする法律ではありません。", "Undang-undang ini bukan hanya untuk melarang虐待 oleh pemberi kerja.")
  ])}
  ${choice("Pilihan 5", "障害者基本法の理念を具体化する法律", "is-correct", [
    sentence("障害者差別解消法は、障害者基本法の基本理念を具体的に実施するために制定されました。", "障害者差別解消法 dibuat untuk menjalankan secara konkret prinsip dasar障害者基本法."),
    sentence("したがって、この選択肢が正解です。", "Karena itu, pilihan ini adalah jawaban benar.")
  ])}
  `),

  "2024-014": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("障害者総合支援法の移動支援に関する問題です。", "Ini adalah soal tentang dukungan mobilitas dalam障害者総合支援法."),
    sentence("移動に関係するサービスには、行動援護、同行援護、重度訪問介護などがあります。", "Layanan yang berkaitan dengan mobilitas antara lain行動援護, 同行援護, dan重度訪問介護."),
    sentence("重度訪問介護には、重度障害者の外出時の支援も含まれます。", "Dalam重度訪問介護, dukungan saat penyandang disabilitas berat keluar rumah juga termasuk.")
  ])}
  ${choice("Pilihan 1", "移動支援には介護給付費が支給される", "is-wrong", [
    sentence("移動支援は、地域生活支援事業として実施されるサービスです。", "移動支援 dilaksanakan sebagai bagian dari地域生活支援事業."),
    sentence("そのため、介護給付費が支給されるという説明は適切ではありません。", "Karena itu, penjelasan bahwa layanan ini dibayar sebagai介護給付費 tidak tepat.")
  ])}
  ${choice("Pilihan 2", "行動援護は視覚障害者が利用する", "is-wrong", [
    sentence("行動援護は、行動上の困難があり、危険回避などに支援が必要な人のためのサービスです。", "行動援護 adalah layanan untuk orang yang memiliki kesulitan perilaku dan membutuhkan bantuan untuk menghindari bahaya."),
    sentence("主に知的障害や精神障害のある人が対象になります。", "Sasaran utamanya adalah orang dengan disabilitas intelektual atau mental."),
    sentence("視覚障害者の移動支援として説明するのは不適切です。", "Menjelaskannya sebagai dukungan mobilitas untuk penyandang disabilitas penglihatan tidak tepat.")
  ])}
  ${choice("Pilihan 3", "同行援護は知的障害者が利用する", "is-wrong", [
    sentence("同行援護は、視覚障害によって移動が著しく困難な人を対象にします。", "同行援護 ditujukan bagi orang yang sangat sulit bepergian karena disabilitas penglihatan."),
    sentence("知的障害者が危険を回避できない場合のサービスとして説明するのは不適切です。", "Menjelaskannya sebagai layanan untuk penyandang disabilitas intelektual yang tidak dapat menghindari bahaya tidak tepat.")
  ])}
  ${choice("Pilihan 4", "重度訪問介護は外出支援も行う", "is-correct", [
    sentence("重度訪問介護は、重度の障害がある人の生活全般を支えるサービスです。", "重度訪問介護 adalah layanan yang mendukung kehidupan sehari-hari secara luas bagi orang dengan disabilitas berat."),
    sentence("支援内容には、居宅での介護だけでなく外出時の支援も含まれます。", "Isi layanannya tidak hanya perawatan di rumah, tetapi juga bantuan saat keluar rumah."),
    sentence("この選択肢が正解です。", "Pilihan ini adalah jawaban benar.")
  ])}
  ${choice("Pilihan 5", "グループホームが外出支援を行う", "is-wrong", [
    sentence("共同生活援助は、グループホームでの日常生活を支援するサービスです。", "共同生活援助 adalah layanan yang mendukung kehidupan sehari-hari di group home."),
    sentence("地域で生活する障害者の外出支援そのものを行うサービスではありません。", "Ini bukan layanan yang secara khusus menyediakan dukungan keluar rumah bagi penyandang disabilitas di masyarakat.")
  ])}
  `),

  "2024-015": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("高齢者が高額な投資信託の電話勧誘を受けている場面です。", "Situasinya adalah lansia mendapat ajakan lewat telepon untuk kontrak investasi bernilai besar."),
    sentence("このような消費者トラブルや悪質商法の相談先は、消費生活センターです。", "Untuk masalah konsumen seperti ini atau praktik penjualan yang merugikan, tempat konsultasi yang tepat adalah消費生活センター."),
    sentence("認知症がある人は判断力が低下し、契約トラブルに巻き込まれやすくなるため、早めの相談が大切です。", "Orang dengan demensia dapat mengalami penurunan kemampuan menilai, sehingga mudah terlibat masalah kontrak; karena itu konsultasi dini penting.")
  ])}
  ${choice("Pilihan 1", "公正取引委員会", "is-wrong", [
    sentence("公正取引委員会は、企業の公正な競争や取引を監視する機関です。", "公正取引委員会 adalah lembaga yang mengawasi persaingan dan transaksi yang adil antarperusahaan."),
    sentence("個人の消費者トラブルの相談先としては適切ではありません。", "Ini bukan tempat konsultasi yang tepat untuk masalah konsumen perorangan.")
  ])}
  ${choice("Pilihan 2", "都道府県障害者権利擁護センター", "is-wrong", [
    sentence("都道府県障害者権利擁護センターは、障害者の権利擁護や虐待防止に関する機関です。", "都道府県障害者権利擁護センター adalah lembaga untuk perlindungan hak penyandang disabilitas dan pencegahan虐待."),
    sentence("今回の相談は、高齢者の投資勧誘に関する消費者トラブルです。", "Kasus ini adalah masalah konsumen terkait ajakan investasi pada lansia."),
    sentence("そのため、相談先としては適切ではありません。", "Karena itu, lembaga ini tidak tepat sebagai tempat konsultasi utama.")
  ])}
  ${choice("Pilihan 3", "運営適正化委員会", "is-wrong", [
    sentence("運営適正化委員会は、福祉サービスの苦情解決などに関わる機関です。", "運営適正化委員会 adalah lembaga yang menangani keluhan terkait layanan kesejahteraan."),
    sentence("投資信託の電話勧誘という消費者問題の相談先ではありません。", "Ini bukan tempat相談 utama untuk masalah konsumen berupa ajakan investasi lewat telepon.")
  ])}
  ${choice("Pilihan 4", "消費生活センター", "is-correct", [
    sentence("消費生活センターは、訪問販売、電話勧誘、契約トラブル、詐欺被害などの相談を受ける機関です。", "消費生活センター menerima konsultasi tentang penjualan door-to-door, ajakan telepon, masalah kontrak, penipuan, dan masalah konsumen lain."),
    sentence("Dさんのように高額な契約で悩んでいる場合の相談先として最も適切です。", "Untuk kasus seperti D yang bingung menghadapi kontrak bernilai besar, ini adalah tempat konsultasi paling tepat."),
    sentence("この選択肢が正解です。", "Pilihan ini adalah jawaban benar.")
  ])}
  ${choice("Pilihan 5", "市町村保健センター", "is-wrong", [
    sentence("市町村保健センターは、健康相談、健診、母子保健、精神保健などを行う機関です。", "市町村保健センター menangani konsultasi kesehatan, pemeriksaan kesehatan, kesehatan ibu-anak, kesehatan mental, dan sejenisnya."),
    sentence("消費者契約の相談先としては適切ではありません。", "Ini tidak tepat sebagai tempat konsultasi untuk masalah kontrak konsumen.")
  ])}
  `),

  "2024-016": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("福祉避難所は、災害時に特別な配慮が必要な人を受け入れる避難所です。", "福祉避難所 adalah tempat evakuasi untuk orang yang membutuhkan perhatian khusus saat bencana."),
    sentence("対象になるのは、在宅で被災し、一般の避難所で生活することが難しい高齢者、障害者、妊婦、乳幼児などです。", "Sasarannya adalah lansia, penyandang disabilitas, ibu hamil, bayi dan anak kecil, serta orang lain yang terdampak bencana di rumah dan sulit tinggal di tempat evakuasi umum."),
    sentence("介護老人福祉施設の入所者は、原則として施設内で支援を受けるため、福祉避難所の対象外です。", "Penghuni介護老人福祉施設 pada prinsipnya mendapat dukungan di fasilitasnya sendiri, sehingga bukan sasaran utama福祉避難所.")
  ])}
  ${choice("Pilihan 1", "施設入所者は原則対象外", "is-correct", [
    sentence("介護老人福祉施設には、医療・福祉職員や設備があり、入所者を支援する体制があります。", "介護老人福祉施設 memiliki staf medis/kesejahteraan dan fasilitas untuk mendukung penghuninya."),
    sentence("そのため、入所者は原則として福祉避難所の対象外です。", "Karena itu, penghuninya pada prinsipnya bukan sasaran福祉避難所."),
    sentence("ただし、被災で施設機能が失われた場合などは、別の対応が必要になることがあります。", "Namun, bila fungsi fasilitas hilang akibat bencana, penanganan lain bisa diperlukan.")
  ])}
  ${choice("Pilihan 2", "介護保険法に基づく避難所", "is-wrong", [
    sentence("福祉避難所は、介護保険法に基づいて指定されるものではありません。", "福祉避難所 tidak ditetapkan berdasarkan介護保険法."),
    sentence("根拠は災害対策に関する法令です。", "Dasarnya adalah peraturan yang berkaitan dengan penanggulangan bencana.")
  ])}
  ${choice("Pilihan 3", "医療的ケアが必要な人は対象外", "is-wrong", [
    sentence("医療的ケアを必要とする人も、福祉避難所の対象になり得ます。", "Orang yang membutuhkan perawatan medis juga dapat menjadi sasaran福祉避難所."),
    sentence("ただし、受け入れ体制や備品は自治体や避難所によって差があります。", "Namun, kemampuan penerimaan dan perlengkapan berbeda menurut daerah dan tempat evakuasi."),
    sentence("対象にならないと断定するのは不適切です。", "Tidak tepat menyatakan bahwa mereka tidak termasuk sasaran.")
  ])}
  ${choice("Pilihan 4", "訪問介護員が災害対策基本法で派遣される", "is-wrong", [
    sentence("災害対策基本法は、防災や災害対応の基本を定める法律です。", "災害対策基本法 adalah undang-undang yang menetapkan dasar pencegahan dan penanganan bencana."),
    sentence("訪問介護員の派遣をこの法律に基づいて定めるものではありません。", "Undang-undang ini tidak menetapkan pengiriman home helper berdasarkan layanan訪問介護.")
  ])}
  ${choice("Pilihan 5", "同行援護ヘルパーが災害救助法で派遣される", "is-wrong", [
    sentence("災害救助法は、災害時の応急救助や被災者保護に関する法律です。", "災害救助法 adalah undang-undang tentang bantuan darurat dan perlindungan korban bencana."),
    sentence("この法律に基づいて同行援護ヘルパーが派遣されるという説明は適切ではありません。", "Penjelasan bahwa helper同行援護 dikirim berdasarkan undang-undang ini tidak tepat."),
    sentence("災害対応では、自衛隊、警察、消防、救急などの緊急対応機関が中心になります。", "Dalam respons bencana, lembaga tanggap darurat seperti pasukan bela diri, polisi, pemadam kebakaran, dan ambulans menjadi pusatnya.")
  ])}
  `),

  "2024-017": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("感染症法に基づく結核患者への対応機関を問う問題です。", "Ini adalah soal tentang lembaga yang menangani pasien tuberkulosis berdasarkan感染症法."),
    sentence("結核などの感染症に関する届出、医療費公費負担、家庭訪問指導などは保健所が担います。", "Untuk tuberkulosis dan infeksi sejenis, pelaporan, bantuan biaya medis publik, dan kunjungan bimbingan ke rumah ditangani oleh保健所."),
    sentence("したがって、相談・指導の中心となる機関は保健所です。", "Jadi lembaga pusat untuk konsultasi dan bimbingan adalah保健所.")
  ])}
  ${choice("Pilihan 1", "基幹相談支援センター", "is-wrong", [
    sentence("基幹相談支援センターは、障害福祉に関する相談支援の中核機関です。", "基幹相談支援センター adalah lembaga pusat untuk konsultasi dalam kesejahteraan disabilitas."),
    sentence("結核の公費負担申請や家庭訪問指導を担う機関ではありません。", "Ini bukan lembaga yang menangani申請 bantuan biaya publik dan kunjungan bimbingan untuk tuberkulosis.")
  ])}
  ${choice("Pilihan 2", "地域活動支援センター", "is-wrong", [
    sentence("地域活動支援センターは、障害のある人の地域生活や活動を支援する施設です。", "地域活動支援センター adalah fasilitas yang mendukung aktivitas dan kehidupan masyarakat bagi penyandang disabilitas."),
    sentence("感染症法に基づく結核対応の機関ではありません。", "Ini bukan lembaga untuk penanganan tuberkulosis berdasarkan感染症法.")
  ])}
  ${choice("Pilihan 3", "保健所", "is-correct", [
    sentence("保健所は、感染症対策や結核患者への支援を担います。", "保健所 menangani pengendalian penyakit infeksi dan dukungan bagi pasien tuberkulosis."),
    sentence("医療費の公費負担の申請業務や家庭訪問指導も、保健所の役割です。", "Pengurusan permohonan bantuan biaya medis publik dan bimbingan kunjungan rumah juga merupakan peran保健所."),
    sentence("この選択肢が正解です。", "Pilihan ini adalah jawaban benar.")
  ])}
  ${choice("Pilihan 4", "老人福祉センター", "is-wrong", [
    sentence("老人福祉センターは、高齢者の健康増進、教養、レクリエーションなどを支援する施設です。", "老人福祉センター adalah fasilitas untuk mendukung kesehatan, edukasi, dan rekreasi lansia."),
    sentence("結核の申請業務や訪問指導を行う機関ではありません。", "Ini bukan lembaga yang mengurus permohonan atau bimbingan kunjungan untuk tuberkulosis.")
  ])}
  ${choice("Pilihan 5", "医療保護施設", "is-wrong", [
    sentence("医療保護施設は、生活保護を受ける人などに医療を提供する施設です。", "医療保護施設 adalah fasilitas yang menyediakan perawatan medis bagi penerima生活保護 dan orang sejenis."),
    sentence("感染症法に基づいて在宅の結核患者を訪問指導する機関ではありません。", "Ini bukan lembaga yang berdasarkan感染症法 memberikan bimbingan kunjungan kepada pasien tuberkulosis di rumah.")
  ])}
  `),

  "2024-018": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("Eさんは55歳で、ひきこもり状態にあり、収入がなく、家賃滞納もあります。", "E berusia 55 tahun, berada dalam kondisi hikikomori, tidak memiliki penghasilan, dan menunggak sewa."),
    sentence("父親が亡くなり、一人暮らしになったことで生活困窮の状態が明確になっています。", "Setelah ayahnya meninggal dan ia hidup sendiri, kondisi kesulitan hidupnya menjadi jelas."),
    sentence("このような場合、まず生活保護など生活困窮に関する相談先として福祉事務所が適切です。", "Dalam kondisi seperti ini, tempat konsultasi pertama untuk masalah kemiskinan hidup seperti生活保護 adalah福祉事務所.")
  ])}
  ${choice("Pilihan 1", "地域包括支援センター", "is-wrong", [
    sentence("地域包括支援センターは、主に65歳以上の高齢者の総合相談窓口です。", "地域包括支援センター adalah pusat konsultasi umum terutama untuk lansia berusia 65 tahun ke atas."),
    sentence("Eさんは55歳なので、今回の主な相談先としては適切ではありません。", "E berusia 55 tahun, sehingga bukan sasaran utama lembaga ini dalam kasus ini.")
  ])}
  ${choice("Pilihan 2", "福祉事務所", "is-correct", [
    sentence("福祉事務所は、生活保護の相談や申請を受け付ける機関です。", "福祉事務所 adalah lembaga yang menerima konsultasi dan permohonan生活保護."),
    sentence("Eさんは収入がなく、家賃も滞納しており、生活に困っている状態です。", "E tidak memiliki penghasilan, menunggak sewa, dan berada dalam kesulitan hidup."),
    sentence("そのため、福祉事務所への相談が最も適切です。", "Karena itu, berkonsultasi ke福祉事務所 adalah yang paling tepat.")
  ])}
  ${choice("Pilihan 3", "精神保健福祉センター", "is-wrong", [
    sentence("精神保健福祉センターは、心の健康や精神障害者福祉に関する専門相談機関です。", "精神保健福祉センター adalah lembaga konsultasi khusus untuk kesehatan mental dan kesejahteraan penyandang gangguan mental."),
    sentence("Eさんに精神障害があるかは不明で、問題の中心は生活困窮です。", "Tidak diketahui apakah E memiliki gangguan mental, dan inti masalahnya adalah kesulitan ekonomi."),
    sentence("最初の相談先としては福祉事務所のほうが適切です。", "Sebagai tempat konsultasi pertama,福祉事務所 lebih tepat.")
  ])}
  ${choice("Pilihan 4", "公共職業安定所（ハローワーク）", "is-wrong", [
    sentence("ハローワークは、求職や職業紹介、雇用保険などを扱う機関です。", "ハローワーク menangani pencarian kerja, perantara kerja, dan asuransi ketenagakerjaan."),
    sentence("就労支援も大切ですが、Eさんはまず生活を維持する支援が必要です。", "Dukungan kerja memang penting, tetapi E terlebih dahulu membutuhkan dukungan untuk mempertahankan hidup."),
    sentence("家賃滞納があり生活困窮しているため、最初は福祉事務所が適切です。", "Karena ada tunggakan sewa dan kesulitan hidup,福祉事務所 lebih tepat sebagai langkah awal.")
  ])}
  ${choice("Pilihan 5", "年金事務所", "is-wrong", [
    sentence("年金事務所は、年金の相談や申請を扱う機関です。", "年金事務所 menangani konsultasi dan permohonan terkait pensiun."),
    sentence("Eさん本人の年金相談が問題の中心ではありません。", "Masalah utama bukan konsultasi pensiun milik E."),
    sentence("生活困窮の相談先としては適切ではありません。", "Sebagai tempat konsultasi untuk kesulitan hidup, pilihan ini tidak tepat.")
  ])}
  `),

  "2024-019": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("マズローの欲求階層説では、人間の欲求を5段階に整理します。", "Dalam teori hierarki kebutuhan Maslow, kebutuhan manusia disusun menjadi lima tingkat."),
    sentence("5つは、生理的欲求、安全欲求、所属・愛情欲求、承認欲求、自己実現欲求です。", "Kelima tingkat itu adalah kebutuhan fisiologis, rasa aman, rasa memiliki/cinta, penghargaan, dan aktualisasi diri."),
    sentence("このうち成長欲求に当たるのは、自己実現欲求だけです。", "Dari semua itu, yang termasuk kebutuhan pertumbuhan adalah aktualisasi diri.")
  ])}
  ${choice("Pilihan 1", "承認欲求", "is-wrong", [
    sentence("承認欲求は、第4階層の欲求です。", "承認欲求 adalah kebutuhan tingkat keempat."),
    sentence("人から認められたい、評価されたいという欲求で、欠乏欲求に含まれます。", "Ini adalah kebutuhan ingin diakui dan dihargai orang lain, sehingga termasuk kebutuhan kekurangan.")
  ])}
  ${choice("Pilihan 2", "安全欲求", "is-wrong", [
    sentence("安全欲求は、第2階層の欲求です。", "安全欲求 adalah kebutuhan tingkat kedua."),
    sentence("危険を避け、安心して暮らしたいという欲求で、欠乏欲求に含まれます。", "Ini adalah kebutuhan untuk menghindari bahaya dan hidup aman, sehingga termasuk kebutuhan kekurangan.")
  ])}
  ${choice("Pilihan 3", "自己実現欲求", "is-correct", [
    sentence("自己実現欲求は、自分らしく能力を発揮し、成長していきたいという欲求です。", "自己実現欲求 adalah kebutuhan untuk berkembang dan mewujudkan kemampuan diri sesuai jati diri."),
    sentence("マズローの欲求階層説では、成長欲求に該当します。", "Dalam teori Maslow, inilah yang termasuk kebutuhan pertumbuhan."),
    sentence("この選択肢が正解です。", "Pilihan ini adalah jawaban benar.")
  ])}
  ${choice("Pilihan 4", "生理的欲求", "is-wrong", [
    sentence("生理的欲求は、第1階層の欲求です。", "生理的欲求 adalah kebutuhan tingkat pertama."),
    sentence("食事、睡眠、排泄など生命維持に関わる基本的な欲求で、欠乏欲求です。", "Ini adalah kebutuhan dasar untuk mempertahankan hidup seperti makan, tidur, dan eliminasi, sehingga termasuk kebutuhan kekurangan.")
  ])}
  ${choice("Pilihan 5", "所属・愛情欲求", "is-wrong", [
    sentence("所属・愛情欲求は、第3階層の欲求です。", "所属・愛情欲求 adalah kebutuhan tingkat ketiga."),
    sentence("仲間に入りたい、愛されたいという社会的な欲求で、欠乏欲求に含まれます。", "Ini adalah kebutuhan sosial untuk menjadi bagian dari kelompok dan dicintai, sehingga termasuk kebutuhan kekurangan.")
  ])}
  `),

  "2024-020": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("交感神経の作用に関する問題です。", "Ini adalah soal tentang kerja saraf simpatik."),
    sentence("交感神経は、自律神経の一つで、緊張やストレス、活動時に体を活発にする働きがあります。", "Saraf simpatik adalah bagian dari sistem saraf otonom yang mengaktifkan tubuh saat tegang, stres, atau beraktivitas."),
    sentence("代表的な作用は、心拍数上昇、血圧上昇、血管収縮、気道拡張、瞳孔散大などです。", "Efek utamanya antara lain peningkatan denyut jantung, peningkatan tekanan darah, penyempitan pembuluh darah, pelebaran saluran napas, dan pelebaran pupil.")
  ])}
  ${choice("Pilihan 1", "血管収縮", "is-correct", [
    sentence("交感神経が働くと、血管は収縮します。", "Saat saraf simpatik bekerja, pembuluh darah menyempit."),
    sentence("血管収縮によって血圧が上がり、体は活動に備えやすくなります。", "Penyempitan pembuluh darah membuat tekanan darah naik dan tubuh lebih siap untuk beraktivitas."),
    sentence("この選択肢が正解です。", "Pilihan ini adalah jawaban benar.")
  ])}
  ${choice("Pilihan 2", "心拍数減少", "is-wrong", [
    sentence("交感神経が優位になると、心拍数は一般的に増加します。", "Saat saraf simpatik dominan, denyut jantung umumnya meningkat."),
    sentence("心拍数を減少させるのは、副交感神経の作用として考えます。", "Penurunan denyut jantung lebih tepat dipahami sebagai kerja saraf parasimpatik.")
  ])}
  ${choice("Pilihan 3", "気道収縮", "is-wrong", [
    sentence("交感神経が働くと、気道は収縮ではなく拡張します。", "Saat saraf simpatik bekerja, saluran napas melebar, bukan menyempit."),
    sentence("活動時に酸素を取り込みやすくするためです。", "Hal ini agar tubuh lebih mudah mengambil oksigen saat beraktivitas.")
  ])}
  ${choice("Pilihan 4", "消化促進", "is-wrong", [
    sentence("交感神経が優位なとき、体は活動や緊急対応を優先します。", "Saat saraf simpatik dominan, tubuh memprioritaskan aktivitas dan respons darurat."),
    sentence("そのため、消化活動は促進されるよりも抑えられます。", "Karena itu, aktivitas pencernaan lebih cenderung ditekan daripada ditingkatkan.")
  ])}
  ${choice("Pilihan 5", "瞳孔収縮", "is-wrong", [
    sentence("交感神経が働くと、瞳孔は収縮ではなく散大します。", "Saat saraf simpatik bekerja, pupil melebar, bukan menyempit."),
    sentence("緊張時に目が大きく開くような状態をイメージすると理解しやすいです。", "Mudah dipahami jika membayangkan mata tampak lebih terbuka saat seseorang tegang.")
  ])}
  `),
};

const data = JSON.parse(fs.readFileSync(filePath, "utf8"));
let updated = 0;

for (const question of data) {
  const apply = manual[question.id];
  if (!apply) continue;
  question.explanationHtml = apply(question);
  updated++;
}

fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
console.log(`Updated ${updated} manual 2024 explanations.`);
