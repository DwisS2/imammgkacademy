import fs from "node:fs";

const filePath = "lib/kaigofukushi/imported-questions-kakomonn.json";
const esc = (v) => String(v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const p = ([jp, id]) => `<p><span class="kaigo-id-jp">${esc(jp)}</span><br />${esc(id)}</p>`;
const sec = (title, lines, cls = "kaigo-id-card") => `<section class="${cls}">
    <h4>${title}</h4>
    ${lines.map(p).join("\n    ")}
  </section>`;
const build = (q, c) => `<div class="kaigo-id-explanation kaigo-id-manual">
  ${sec("Inti Pembahasan", c.overview)}
  ${q.choices.map((x) => sec(`Pilihan ${x.id}. ${esc(x.html)}`, [c.choices[x.id]], `kaigo-id-choice ${x.id === q.correctChoiceId ? "is-correct" : "is-wrong"}`)).join("\n  ")}
  ${sec("Poin Ujian", [c.point], "kaigo-id-card kaigo-id-point")}
</div>`;

const explanations = {
  "2023-051": {
    overview: [
      ["障害者虐待防止法では、虐待を身体的、性的、心理的、放棄・放置、経済的虐待に分類します。", "UU Pencegahan Kekerasan Penyandang Disabilitas membagi kekerasan menjadi fisik, seksual, psikologis, pengabaian, dan ekonomi."],
      ["著しい暴言、拒絶、侮辱的な言動は、心を傷つける心理的虐待です。", "Ucapan kasar berat, penolakan, dan penghinaan yang melukai batin termasuk kekerasan psikologis."],
    ],
    choices: {
      1: ["身体的虐待は、暴力や不当な身体拘束など身体に傷害を与える行為です。", "Kekerasan fisik adalah tindakan yang melukai tubuh seperti kekerasan atau pengekangan tidak wajar."],
      2: ["放棄・放置は、食事、清潔、医療など必要な世話を行わないことです。", "Pengabaian berarti tidak memberikan makanan, kebersihan, medis, atau care yang diperlukan."],
      3: ["性的虐待は、本人の同意のない性的行為やわいせつな言動です。", "Kekerasan seksual adalah tindakan atau ucapan seksual tanpa persetujuan."],
      4: ["著しい暴言は、本人の尊厳と心を傷つける心理的虐待に該当します。", "Ucapan kasar berat melukai martabat dan batin sehingga termasuk kekerasan psikologis."],
      5: ["経済的虐待は、本人の財産や年金を不当に使用・制限する行為です。", "Kekerasan ekonomi adalah memakai atau membatasi harta dan pensiun secara tidak sah."],
    },
    point: ["虐待を発見した場合は本人の安全を優先し、市町村などへ速やかに通報・相談します。", "Jika menemukan kekerasan, utamakan keselamatan korban dan segera lapor atau konsultasi kepada pemerintah kota."],
  },
  "2023-052": {
    overview: [
      ["上田敏の障害受容モデルは、ショック、否認、混乱、解決への努力、受容という過程を示します。", "Model penerimaan Ueda menunjukkan tahap shock, denial, confusion, usaha penyelesaian, lalu acceptance."],
      ["受容期では障害の価値を捉え直し、残存能力を生かして積極的に生活します。", "Pada tahap acceptance, nilai terhadap disabilitas diubah dan kemampuan yang tersisa digunakan untuk hidup aktif."],
    ],
    choices: {
      1: ["受傷直後で現実を十分に理解できない時期はショック期です。", "Masa segera setelah cedera ketika kenyataan belum dipahami adalah tahap shock."],
      2: ["障害が続く事実を認められない状態は否認期です。", "Tidak dapat mengakui bahwa disabilitas akan berlanjut adalah tahap denial."],
      3: ["リハビリテーションで解決を探る段階は、解決への努力期です。", "Mencari pemulihan melalui rehabilitasi termasuk tahap usaha menuju penyelesaian."],
      4: ["何もできないと悲観し混乱する状態は混乱期に当たります。", "Merasa tidak dapat melakukan apa pun dan menjadi pesimis termasuk tahap confusion."],
      5: ["価値観を転換し、障害を自分の一部として積極的に生活するのが受容期です。", "Mengubah nilai, menerima disabilitas sebagai bagian diri, dan hidup aktif adalah tahap acceptance."],
    },
    point: ["障害受容は直線的に進むとは限らず、各段階を行き来することがあります。", "Penerimaan disabilitas tidak selalu berjalan lurus dan seseorang dapat maju mundur antar tahap."],
  },
  "2023-053": {
    overview: [
      ["四肢麻痺は、両上肢と両下肢に麻痺が生じる状態です。", "Tetraplegia adalah kelumpuhan pada kedua lengan dan kedua tungkai."],
      ["頸髄には上肢・下肢へ向かう神経路が通るため、頸髄損傷で四肢麻痺が起こります。", "Karena jalur saraf ke lengan dan tungkai melewati medula servikal, cedera servikal dapat menyebabkan tetraplegia."],
    ],
    choices: {
      1: ["右脳梗塞では主に左半身の片麻痺が生じます。", "Infark otak kanan terutama menyebabkan hemiplegia sisi kiri."],
      2: ["左脳梗塞では主に右半身の片麻痺が生じます。", "Infark otak kiri terutama menyebabkan hemiplegia sisi kanan."],
      3: ["頸髄損傷では損傷部位以下の両上肢・両下肢が障害され、四肢麻痺になります。", "Cedera medula servikal memengaruhi kedua lengan dan tungkai di bawah lokasi cedera."],
      4: ["腰髄損傷では主に下肢が麻痺し、上肢は保たれます。", "Cedera medula lumbal terutama melumpuhkan tungkai sementara lengan tetap terjaga."],
      5: ["末梢神経損傷は、損傷した神経の支配領域に限局した障害を起こします。", "Cedera saraf perifer menimbulkan gangguan terbatas pada area saraf yang rusak."],
    },
    point: ["脊髄損傷は損傷部位が高いほど障害範囲が広く、頸髄では四肢麻痺、胸腰髄では対麻痺が中心です。", "Semakin tinggi cedera spinal semakin luas dampaknya; servikal menyebabkan tetraplegia, torakal-lumbal terutama paraplegia."],
  },
  "2023-054": {
    overview: [
      ["学習障害は、全般的な知的発達に大きな遅れがない一方、特定の学習能力に著しい困難がある発達障害です。", "Learning disability adalah gangguan perkembangan dengan kesulitan nyata pada kemampuan belajar tertentu tanpa keterlambatan intelektual umum yang besar."],
      ["読む、書く、計算する、話す、聞く、推論するなどの一部に困難が現れます。", "Kesulitan dapat muncul pada membaca, menulis, menghitung, berbicara, mendengar, atau bernalar."],
    ],
    choices: {
      1: ["読み、書き、計算など特定の学習技能の習得困難が特徴です。", "Ciri utamanya adalah kesulitan menguasai kemampuan tertentu seperti membaca, menulis, dan menghitung."],
      2: ["注意力の著しい不足は主にADHDの不注意症状です。", "Kurang perhatian yang menonjol terutama merupakan gejala ADHD."],
      3: ["じっとしていることが難しいのは主にADHDの多動性です。", "Sulit diam terutama merupakan hiperaktivitas pada ADHD."],
      4: ["学習障害は脳機能の偏りと関係すると考えられています。", "Learning disability dianggap berkaitan dengan perbedaan fungsi otak."],
      5: ["親のしつけ、愛情不足、本人の努力不足が原因ではありません。", "Gangguan ini bukan akibat pola asuh, kurang kasih sayang, atau kurang usaha."],
    },
    point: ["本人を責めず、困難な領域と得意な方法を把握して教材や伝え方を調整します。", "Jangan menyalahkan pengguna; pahami area sulit dan cara yang dikuasai lalu sesuaikan materi serta penyampaian."],
  },
  "2023-055": {
    overview: [
      ["運動失調は、筋力があっても複数の筋肉を協調させて目的の動作を行うことが難しい状態です。", "Ataksia adalah kesulitan mengoordinasikan beberapa otot untuk gerakan terarah walaupun kekuatan masih ada."],
      ["脊髄小脳変性症では、企図振戦、ふらつき歩行、構音障害などがみられます。", "Spinocerebellar degeneration menimbulkan intention tremor, jalan goyah, dan gangguan artikulasi."],
    ],
    choices: {
      1: ["運動麻痺は、筋肉を意思どおりに動かせない状態で、協調運動障害とは異なります。", "Kelumpuhan motorik adalah ketidakmampuan menggerakkan otot sesuai kehendak, berbeda dari gangguan koordinasi."],
      2: ["つかむ時の震え、立位・歩行のふらつき、不明瞭な発語は運動失調の症状です。", "Tremor saat meraih, goyah berdiri dan berjalan, serta bicara tidak jelas adalah ataksia."],
      3: ["関節拘縮は、関節が硬くなって可動域が制限された状態です。", "Kontraktur adalah sendi kaku dengan rentang gerak terbatas."],
      4: ["筋萎縮は筋線維が細くなり、筋肉量と筋力が低下する状態です。", "Atrofi otot adalah mengecilnya serabut otot sehingga massa dan kekuatan menurun."],
      5: ["筋固縮は筋緊張が高まり、他動運動でも抵抗を感じる状態です。", "Rigiditas adalah peningkatan tonus yang menimbulkan tahanan saat anggota gerak digerakkan pasif."],
    },
    point: ["小脳障害の代表症状は、運動失調、企図振戦、構音障害、眼振です。", "Gejala khas gangguan serebelum adalah ataksia, intention tremor, gangguan artikulasi, dan nistagmus."],
  },
  "2023-056": {
    overview: [
      ["統合失調症では、幻覚・妄想などの陽性症状と、意欲・自発性低下などの陰性症状があります。", "Skizofrenia memiliki gejala positif seperti halusinasi dan delusi serta gejala negatif seperti motivasi dan spontanitas menurun."],
      ["就労支援では、Bさんの自己決定を尊重し、自分で選び実行できるよう支えます。", "Dalam dukungan kerja, hormati keputusan B dan bantu agar ia memilih serta bertindak sendiri."],
    ],
    choices: {
      1: ["説明はあいまいにせず、具体的で理解しやすい言葉を使います。", "Penjelasan harus konkret dan mudah dipahami, bukan samar."],
      2: ["手続きを全て代理するのではなく、本人が行える部分を支援します。", "Jangan menggantikan semua prosedur; bantu bagian yang dapat dilakukan pengguna."],
      3: ["介護福祉職の価値観を押しつけず、Bさんの希望を中心にします。", "Jangan memaksakan nilai care worker; pusatkan pada harapan B."],
      4: ["意欲低下は症状の一つであり、強く指示すると負担や不安を高めます。", "Penurunan motivasi adalah gejala; perintah keras dapat menambah beban dan kecemasan."],
      5: ["Bさん自身が選択し、決定し、実行できるよう段階的に関わります。", "Dampingi secara bertahap agar B sendiri dapat memilih, memutuskan, dan menjalankan."],
    },
    point: ["精神障害者への支援では、分かりやすい情報、本人のペース、自己決定、成功体験を重視します。", "Dukungan gangguan mental menekankan informasi jelas, tempo pengguna, keputusan diri, dan pengalaman berhasil."],
  },
  "2023-057": {
    overview: [
      ["市町村自立支援協議会は、地域の障害福祉に関する課題を共有し、関係機関で解決する協議の場です。", "Dewan dukungan kemandirian kota adalah forum lembaga terkait untuk berbagi dan menyelesaikan masalah kesejahteraan disabilitas wilayah."],
      ["必要な事業所が地域に存在しない場合は、新しいサービスや人材など社会資源を開発します。", "Jika penyedia yang dibutuhkan tidak ada, dewan mengembangkan sumber daya sosial seperti layanan dan tenaga baru."],
    ],
    choices: {
      1: ["資源不足の情報発信だけでは、必要なサービスの創設には至りません。", "Menyebarkan informasi kekurangan saja belum menciptakan layanan yang dibutuhkan."],
      2: ["権利擁護も重要ですが、この事例の直接課題はサービス不足です。", "Advokasi hak penting, tetapi masalah langsung kasus ini adalah kekurangan layanan."],
      3: ["事業所がない課題には、地域の社会資源を開発する機能が求められます。", "Masalah tidak adanya penyedia memerlukan fungsi pengembangan sumber daya sosial wilayah."],
      4: ["構成員の研修だけでは、ショートステイ事業所の不足を解決できません。", "Pelatihan anggota saja tidak menyelesaikan kekurangan fasilitas short stay."],
      5: ["基幹相談支援センターの運営評価は、サービス創設とは別の役割です。", "Evaluasi pusat konsultasi utama adalah peran berbeda dari menciptakan layanan."],
    },
    point: ["個別相談から見つかった共通の地域課題を協議会へ上げ、社会資源の改善・開発につなげます。", "Masalah wilayah yang ditemukan dari kasus individu dibawa ke dewan untuk perbaikan dan pengembangan sumber daya."],
  },
  "2023-058": {
    overview: [
      ["Eさんは障害福祉サービスを利用するため、相談支援専門員がサービス等利用計画を調整します。", "Karena E menggunakan layanan kesejahteraan disabilitas, consultation support specialist mengoordinasikan service use plan."],
      ["多職種が集まるサービス担当者会議を開催し、本人の希望と役割分担を共有します。", "Ia mengadakan service staff meeting untuk berbagi harapan pengguna dan pembagian peran."],
    ],
    choices: {
      1: ["介護支援専門員と介護サービス計画は、主に介護保険制度で用いられます。", "Care manager dan care service plan terutama digunakan dalam sistem asuransi care."],
      2: ["要介護認定の主治医意見書も介護保険制度の手続きです。", "Surat pendapat dokter untuk care need certification juga prosedur asuransi care."],
      3: ["障害福祉計画は、基幹相談支援センター職員ではなく市町村や都道府県が策定します。", "Disability welfare plan dibuat pemerintah kota atau prefektur, bukan staf pusat konsultasi utama."],
      4: ["地域包括支援センターは介護保険の高齢者支援機関で、障害支援区分の認定調査主体ではありません。", "Pusat dukungan komprehensif adalah lembaga lansia dalam asuransi care dan bukan pelaksana utama survei kategori disabilitas."],
      5: ["相談支援専門員はサービス担当者会議を開き、障害福祉サービスを調整します。", "Consultation support specialist mengadakan service staff meeting dan mengoordinasikan layanan disabilitas."],
    },
    point: ["介護保険はケアマネジャー、障害福祉は相談支援専門員という役割の違いを整理します。", "Bedakan peran: asuransi care memakai care manager, kesejahteraan disabilitas memakai consultation support specialist."],
  },
  "2023-059": {
    overview: [
      ["消毒は病原性微生物を感染しない程度まで減らし、滅菌は全ての微生物を死滅・除去します。", "Disinfeksi mengurangi patogen hingga tidak menular, sedangkan sterilisasi membunuh atau menghilangkan semua mikroorganisme."],
      ["滅菌物は包装や材質の品質を保てる期間が決まっているため、有効期限があります。", "Barang steril memiliki masa berlaku karena kemasan dan kualitas bahan hanya terjamin selama periode tertentu."],
    ],
    choices: {
      1: ["全ての微生物を死滅させるのは消毒ではなく滅菌です。", "Membunuh semua mikroorganisme adalah sterilisasi, bukan disinfeksi."],
      2: ["消毒液を混ぜると有毒ガスなどが発生する危険があり、混合してはいけません。", "Mencampur disinfektan dapat menghasilkan gas beracun dan tidak boleh dilakukan."],
      3: ["滅菌物は期限、滅菌表示、包装の破損や開封の有無を確認して使用します。", "Sebelum memakai barang steril, periksa masa berlaku, indikator, dan kondisi kemasan."],
      4: ["家庭での熱水処理は消毒であり、通常は滅菌とは呼びません。", "Pengolahan air panas di rumah merupakan disinfeksi, bukan sterilisasi."],
      5: ["手指消毒にはアルコールを用い、次亜塩素酸ナトリウムは皮膚に使用しません。", "Tangan didisinfeksi dengan alkohol; sodium hypochlorite tidak digunakan pada kulit."],
    },
    point: ["使用する消毒薬は対象物と微生物に合わせ、濃度、接触時間、使用期限を守ります。", "Pilih disinfektan sesuai benda dan mikroorganisme serta patuhi konsentrasi, waktu kontak, dan masa berlaku."],
  },
  "2023-060": {
    overview: [
      ["健康な成人の呼吸は、胸腹部が一定のリズムで穏やかに動き、呼吸数も正常範囲です。", "Napas normal dewasa tampak dari dada dan perut yang bergerak tenang dengan ritme tetap serta frekuensi normal."],
      ["呼吸観察では、回数、リズム、深さ、音、努力呼吸、皮膚色を確認します。", "Observasi napas mencakup frekuensi, ritme, kedalaman, suara, usaha bernapas, dan warna kulit."],
    ],
    choices: {
      1: ["胸腹部が規則的に膨らみ縮む状態は正常な呼吸です。", "Dada dan perut yang mengembang dan mengempis teratur menunjukkan napas normal."],
      2: ["ゴロゴロ音は、気道に痰や分泌物がたまっている可能性を示します。", "Suara goro-goro menunjukkan kemungkinan dahak atau sekret di jalan napas."],
      3: ["爪が紫色になるのは、酸素不足によるチアノーゼの徴候です。", "Kuku ungu adalah tanda sianosis akibat kekurangan oksigen."],
      4: ["成人の安静時呼吸数はおよそ12〜20回で、40回は著しい頻呼吸です。", "Frekuensi normal dewasa sekitar 12 sampai 20 per menit; 40 adalah takipnea berat."],
      5: ["下顎呼吸は死が近い時期にみられる異常な呼吸です。", "Napas dengan gerakan rahang bawah adalah pola abnormal menjelang kematian."],
    },
    point: ["普段との違いを観察し、頻呼吸、異常音、チアノーゼ、努力呼吸があれば速やかに報告します。", "Bandingkan dengan kondisi biasa dan segera lapor jika ada napas cepat, suara abnormal, sianosis, atau usaha bernapas."],
  },
};

const data = JSON.parse(fs.readFileSync(filePath, "utf8"));
let updated = 0;
for (const q of data) {
  const content = explanations[q.id];
  if (!content) continue;
  q.explanationHtml = build(q, content);
  updated += 1;
}
if (updated !== 10) throw new Error(`Expected 10 updates, received ${updated}`);
fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
console.log(`Updated ${updated} bilingual explanations.`);
