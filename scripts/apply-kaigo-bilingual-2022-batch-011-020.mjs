import fs from "node:fs";

const file = "lib/kaigofukushi/imported-questions-kakomonn.json";
const esc = (value) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
const paragraph = (jp, id, className = "") =>
  `<p${className ? ` class="${className}"` : ""}><strong>日本語：</strong>${esc(jp)}<br><strong>Indonesia:</strong> ${esc(id)}</p>`;
const explanation = (question, item) => {
  const choices = Object.entries(item.choices)
    .map(([choiceId, [jp, id]]) =>
      paragraph(
        `${choiceId}．${jp}`,
        `${choiceId}. ${id}`,
        `kaigo-id-choice${choiceId === String(question.correctChoiceId) ? " is-correct" : ""}`,
      ),
    )
    .join("");

  return `<div class="kaigo-id-explanation kaigo-id-manual">${item.overview
    .map(([jp, id]) => paragraph(jp, id))
    .join("")}${choices}${paragraph(item.point[0], item.point[1], "kaigo-id-point")}</div>`;
};

const content = {
  "2022-011": {
    overview: [
      [
        "正解は3です。2016年の調査では、在宅の身体障害者のうち65歳以上の割合は72.6％で、7割を超えています。",
        "Jawaban yang benar adalah 3. Dalam survei 2016, 72,6% penyandang disabilitas fisik yang tinggal di rumah berusia 65 tahun ke atas, sehingga melebihi 70%.",
      ],
      [
        "障害者数、施設入所率、年齢構成、手帳所持率を障害種別ごとに区別する必要があります。",
        "Jumlah penyandang disabilitas, persentase tinggal di fasilitas, komposisi usia, dan kepemilikan kartu harus dibedakan menurut jenis disabilitas.",
      ],
    ],
    choices: {
      1: [
        "人数が最も多いのは知的障害者ではなく、身体障害者です。",
        "Kelompok dengan jumlah terbanyak bukan disabilitas intelektual, melainkan disabilitas fisik.",
      ],
      2: [
        "施設入所者の割合が最も高いのは、身体障害ではなく知的障害です。",
        "Persentase penghuni fasilitas tertinggi terdapat pada disabilitas intelektual, bukan disabilitas fisik.",
      ],
      3: [
        "在宅の身体障害者のうち65歳以上は72.6％であり、正しい記述です。",
        "Sebanyak 72,6% penyandang disabilitas fisik yang tinggal di rumah berusia 65 tahun ke atas, sehingga pernyataan ini benar.",
      ],
      4: [
        "在宅の知的障害者数は、前回調査より増加しています。",
        "Jumlah penyandang disabilitas intelektual yang tinggal di rumah meningkat dibanding survei sebelumnya.",
      ],
      5: [
        "精神障害者保健福祉手帳の所持者は、精神障害者全体の8割ではなく、およそ2～3割です。",
        "Pemegang kartu kesejahteraan dan kesehatan disabilitas mental bukan 80%, melainkan sekitar 20–30% dari keseluruhan.",
      ],
    },
    point: [
      "統計問題では、「人数」「割合」「在宅」「施設」の条件を正確に読み分けます。",
      "Dalam soal statistik, bedakan secara tepat jumlah, persentase, tinggal di rumah, dan tinggal di fasilitas.",
    ],
  },
  "2022-012": {
    overview: [
      [
        "正解は4です。自立生活援助は、障害者が一人暮らしを続けるために定期訪問や随時相談を行うサービスです。",
        "Jawaban yang benar adalah 4. Dukungan hidup mandiri memberikan kunjungan berkala dan konsultasi sewaktu-waktu agar penyandang disabilitas dapat tinggal sendiri.",
      ],
      [
        "Eさんは就労しており、一人暮らしの生活上の不安に対する見守りと助言が必要です。",
        "E sudah bekerja dan membutuhkan pemantauan serta saran untuk mengatasi kekhawatiran dalam kehidupan sehari-hari saat tinggal sendiri.",
      ],
    ],
    choices: {
      1: [
        "行動援護は、知的障害や精神障害により行動上の著しい困難がある人の外出などを支援します。",
        "Dukungan perilaku membantu orang dengan kesulitan perilaku berat akibat disabilitas intelektual atau mental, termasuk saat bepergian.",
      ],
      2: [
        "同行援護は、視覚障害により移動が著しく困難な人を対象とします。",
        "Pendampingan mobilitas ditujukan bagi orang dengan hambatan penglihatan yang sangat kesulitan bergerak.",
      ],
      3: [
        "自立訓練（機能訓練）は、身体機能や生活能力の維持・向上を目的とする訓練です。",
        "Pelatihan kemandirian fungsional bertujuan mempertahankan atau meningkatkan fungsi tubuh dan kemampuan hidup.",
      ],
      4: [
        "自立生活援助は、一人暮らしの障害者を訪問・相談で支えるため、Eさんに適しています。",
        "Dukungan hidup mandiri sesuai bagi E karena mendukung penyandang disabilitas yang tinggal sendiri melalui kunjungan dan konsultasi.",
      ],
      5: [
        "就労継続支援は働く場や就労能力の向上を支えるサービスで、Eさんの住生活上の課題への中心的支援ではありません。",
        "Dukungan keberlanjutan kerja menyediakan tempat dan peningkatan kemampuan bekerja, bukan dukungan utama bagi persoalan tempat tinggal E.",
      ],
    },
    point: [
      "サービスは障害名だけでなく、本人が現在直面している生活課題に合わせて選びます。",
      "Pilih layanan berdasarkan masalah kehidupan yang sedang dihadapi pengguna, bukan hanya berdasarkan nama disabilitas.",
    ],
  },
  "2022-013": {
    overview: [
      [
        "正解は1です。重度訪問介護には、居宅での介護だけでなく、外出時の移動中の介護も含まれます。",
        "Jawaban yang benar adalah 1. Layanan kunjungan intensif mencakup bukan hanya perawatan di rumah, tetapi juga bantuan bergerak saat bepergian.",
      ],
      [
        "対象は、重度の肢体不自由者や、重度の知的・精神障害により常時介護を必要とする人です。",
        "Sasarannya meliputi penyandang disabilitas fisik berat serta disabilitas intelektual atau mental berat yang memerlukan perawatan terus-menerus.",
      ],
    ],
    choices: {
      1: [
        "外出時における移動中の介護は、重度訪問介護のサービス内容に含まれます。",
        "Bantuan mobilitas selama bepergian termasuk dalam layanan kunjungan intensif.",
      ],
      2: [
        "重度の知的障害者も、行動上の著しい困難があり常時介護を要する場合は対象になります。",
        "Penyandang disabilitas intelektual berat juga dapat menjadi sasaran jika memiliki kesulitan perilaku berat dan membutuhkan perawatan terus-menerus.",
      ],
      3: [
        "一定の要件を満たす利用者は、医療機関への入院中も意思疎通支援などを利用できます。",
        "Pengguna yang memenuhi syarat dapat menerima dukungan komunikasi dan bantuan lain saat dirawat di rumah sakit.",
      ],
      4: [
        "訪問看護を利用していることだけを理由に、重度訪問介護の対象外にはなりません。",
        "Menggunakan layanan perawat kunjungan tidak otomatis membuat seseorang tidak berhak atas layanan kunjungan intensif.",
      ],
      5: [
        "視覚障害のみの場合は重度訪問介護ではなく、同行援護などが検討されます。",
        "Jika hanya memiliki hambatan penglihatan, layanan yang dipertimbangkan adalah pendampingan mobilitas, bukan kunjungan intensif.",
      ],
    },
    point: [
      "重度訪問介護は、生活全般を継続的かつ総合的に支える障害福祉サービスです。",
      "Layanan kunjungan intensif adalah layanan kesejahteraan disabilitas yang mendukung seluruh aspek kehidupan secara berkelanjutan dan menyeluruh.",
    ],
  },
  "2022-014": {
    overview: [
      [
        "正解は2です。2020年の概況では、専門職後見人の中で司法書士が最も多く活動していました。",
        "Jawaban yang benar adalah 2. Dalam ringkasan kasus tahun 2020, notaris yudisial merupakan profesi yang paling banyak bertugas sebagai wali dewasa.",
      ],
      [
        "成年後見人等は、判断能力が不十分な本人の財産管理や身上保護を支援します。",
        "Wali dewasa membantu pengelolaan harta dan perlindungan pribadi bagi orang yang kemampuan mengambil keputusannya tidak memadai.",
      ],
    ],
    choices: {
      1: [
        "行政書士も成年後見人になることがありますが、この統計で最も多い職種ではありません。",
        "Notaris administratif dapat menjadi wali dewasa, tetapi bukan profesi terbanyak dalam statistik ini.",
      ],
      2: [
        "司法書士は11,184件で、選択肢の職種の中で最も多いため正解です。",
        "Notaris yudisial menangani 11.184 kasus dan merupakan profesi terbanyak di antara pilihan, sehingga benar.",
      ],
      3: [
        "社会保険労務士は、この統計で最も多い成年後見人等の職種ではありません。",
        "Konsultan jaminan sosial dan tenaga kerja bukan profesi wali dewasa terbanyak dalam statistik tersebut.",
      ],
      4: [
        "精神保健福祉士は支援専門職ですが、この選択肢の中で最多ではありません。",
        "Pekerja sosial kesehatan mental adalah profesi pendukung, tetapi bukan yang terbanyak di antara pilihan.",
      ],
      5: [
        "税理士も財産管理に関わることがありますが、活動人数が最も多い職種ではありません。",
        "Konsultan pajak dapat terlibat dalam pengelolaan harta, tetapi bukan profesi dengan jumlah wali terbanyak.",
      ],
    },
    point: [
      "成年後見制度では、親族後見人だけでなく、司法書士・弁護士・社会福祉士などの専門職後見人も活動します。",
      "Dalam sistem perwalian dewasa, selain keluarga, profesi seperti notaris yudisial, pengacara, dan pekerja sosial juga dapat bertugas sebagai wali.",
    ],
  },
  "2022-015": {
    overview: [
      [
        "正解は5です。保健所は、結核を含む感染症の予防、発生時の対応、地域の公衆衛生を担います。",
        "Jawaban yang benar adalah 5. Pusat kesehatan masyarakat menangani pencegahan penyakit menular termasuk tuberkulosis, respons kejadian, dan kesehatan publik wilayah.",
      ],
      [
        "保健所は地域保健法に基づく、広域的・専門的・技術的な地域保健の拠点です。",
        "Pusat kesehatan masyarakat adalah pusat kesehatan regional yang bersifat luas, profesional, dan teknis berdasarkan Undang-Undang Kesehatan Regional.",
      ],
    ],
    choices: {
      1: [
        "保健所の設置根拠は医療法ではなく、地域保健法です。",
        "Dasar pendirian pusat kesehatan masyarakat adalah Undang-Undang Kesehatan Regional, bukan Undang-Undang Medis.",
      ],
      2: [
        "全ての市町村に設置されるのではなく、都道府県、政令指定都市、中核市、特別区などが設置します。",
        "Pusat ini tidak wajib ada di setiap kota kecil, tetapi didirikan oleh prefektur, kota yang ditunjuk, kota inti, distrik khusus, dan wilayah tertentu.",
      ],
      3: [
        "保健所は医療法人ではなく、地方公共団体が設置・運営する行政機関です。",
        "Pusat kesehatan masyarakat merupakan lembaga pemerintah daerah, bukan lembaga yang dikelola badan hukum medis.",
      ],
      4: [
        "保健所長は原則として医師であり、保健師でなければならないという規定ではありません。",
        "Kepala pusat kesehatan masyarakat pada prinsipnya adalah dokter, bukan wajib perawat kesehatan masyarakat.",
      ],
      5: [
        "結核などの感染症に対する予防・相談・検査・発生時対応は保健所の重要な業務です。",
        "Pencegahan, konsultasi, pemeriksaan, dan respons terhadap tuberkulosis serta penyakit menular lain merupakan tugas penting pusat kesehatan masyarakat.",
      ],
    },
    point: [
      "保健所と市町村保健センターでは、設置主体と専門性・業務範囲が異なります。",
      "Pusat kesehatan masyarakat dan pusat kesehatan kota berbeda dalam pihak pendiri, tingkat keahlian, dan cakupan tugas.",
    ],
  },
  "2022-016": {
    overview: [
      [
        "正解は1です。生活保護の給付には、金銭給付と現物給付があります。",
        "Jawaban yang benar adalah 1. Manfaat bantuan publik diberikan dalam bentuk uang maupun barang atau layanan langsung.",
      ],
      [
        "生活扶助などは主に金銭で、医療扶助と介護扶助は原則として現物で給付されます。",
        "Bantuan hidup dan beberapa bantuan lain umumnya diberikan dalam uang, sedangkan bantuan medis dan kaigo pada prinsipnya berupa layanan langsung.",
      ],
    ],
    choices: {
      1: [
        "扶助の種類に応じて金銭給付と現物給付があるため、正しい記述です。",
        "Pernyataan ini benar karena bentuk manfaat berbeda menurut jenis bantuan, yaitu uang atau layanan langsung.",
      ],
      2: [
        "生活保護の申請は原則として本人、扶養義務者、同居の親族が福祉事務所に行います。",
        "Permohonan bantuan publik pada prinsipnya diajukan oleh orang bersangkutan, pihak penanggung nafkah, atau keluarga serumah kepada kantor kesejahteraan.",
      ],
      3: [
        "生活保護法は憲法第13条ではなく、第25条の生存権の理念に基づきます。",
        "Undang-Undang Bantuan Publik berlandaskan hak hidup dalam Pasal 25 Konstitusi, bukan hak mengejar kebahagiaan pada Pasal 13.",
      ],
      4: [
        "担当ケースワーカーには社会福祉主事の任用資格が求められますが、社会福祉士資格が必須ではありません。",
        "Petugas kasus memerlukan kualifikasi pengangkatan sebagai petugas kesejahteraan sosial, tetapi tidak wajib memiliki lisensi pekerja sosial bersertifikat.",
      ],
      5: [
        "生活保護費は国が4分の3、地方自治体が4分の1を負担し、国の全額負担ではありません。",
        "Biaya bantuan publik ditanggung tiga perempat oleh negara dan seperempat oleh pemerintah daerah, bukan seluruhnya oleh negara.",
      ],
    },
    point: [
      "生活保護は、最低生活の保障と自立の助長を目的とする最後のセーフティネットです。",
      "Bantuan publik adalah jaring pengaman terakhir yang bertujuan menjamin kehidupan minimum dan mendorong kemandirian.",
    ],
  },
  "2022-017": {
    overview: [
      [
        "正解は3です。Fさんの不安を具体的に理解するため、まず施設生活で何を心配しているのかを尋ねます。",
        "Jawaban yang benar adalah 3. Untuk memahami kecemasan F secara konkret, pertama tanyakan hal apa yang dikhawatirkannya dalam kehidupan di fasilitas.",
      ],
      [
        "性自認を尊重し、先入観で問題を決めつけず、本人の希望を傾聴することが基本です。",
        "Hormati identitas gender, jangan menetapkan masalah berdasarkan prasangka, dan dengarkan keinginan pengguna.",
      ],
    ],
    choices: {
      1: [
        "通称名を使用できないと一律に決めつけず、本人の希望と施設の対応を確認します。",
        "Jangan langsung menyatakan nama pilihan tidak dapat digunakan; periksa keinginan pengguna dan kebijakan fasilitas.",
      ],
      2: [
        "多床室の可能性を伝えるだけでは、性同一性障害に関するFさんの不安を理解できません。",
        "Hanya menyebut kemungkinan kamar bersama tidak membantu memahami kecemasan F terkait identitas gender.",
      ],
      3: [
        "心配の内容を開かれた質問で確認することは、本人中心の相談援助として適切です。",
        "Menanyakan kekhawatiran dengan pertanyaan terbuka merupakan bantuan konsultatif yang berpusat pada pengguna.",
      ],
      4: [
        "トイレや入浴に問題があると先に決めつけることは、偏見を強め、不安をあおります。",
        "Menganggap toilet dan mandi pasti bermasalah memperkuat prasangka dan menambah kecemasan.",
      ],
      5: [
        "介護者の性別を一律に決めるのではなく、本人の意向と尊厳に配慮して個別に調整します。",
        "Jenis kelamin petugas tidak ditentukan secara kaku; pengaturan dilakukan secara individual dengan menghormati keinginan dan martabat pengguna.",
      ],
    },
    point: [
      "多様な性をもつ利用者にも、尊厳、自己決定、個別性を保障する支援が必要です。",
      "Pengguna dengan keberagaman gender tetap harus memperoleh dukungan yang menjamin martabat, penentuan diri, dan kebutuhan individual.",
    ],
  },
  "2022-018": {
    overview: [
      [
        "正解は1です。利用者主体の介護では、本人が選び、決め、できる力を発揮できるよう支援します。",
        "Jawaban yang benar adalah 1. Perawatan berpusat pada pengguna mendukung orang agar dapat memilih, memutuskan, dan menggunakan kemampuannya.",
      ],
      [
        "安全だけを理由に行動を制限したり、必要以上に全介助したりすることは避けます。",
        "Hindari membatasi tindakan atau memberikan bantuan total berlebihan hanya dengan alasan keselamatan.",
      ],
    ],
    choices: {
      1: [
        "衣服を自分で選べるように声をかけることは、自己決定を支える対応です。",
        "Mendorong pengguna memilih pakaiannya sendiri mendukung penentuan diri.",
      ],
      2: [
        "食べこぼしがあっても、残存能力を評価せず全介助にするのは過剰な介助です。",
        "Walau makanan sering tumpah, langsung memberi bantuan total tanpa menilai kemampuan yang tersisa adalah bantuan berlebihan.",
      ],
      3: [
        "排泄感覚があるなら、その感覚や生活リズムを生かした個別支援を行います。",
        "Jika masih merasakan dorongan buang air, dukungan harus memanfaatkan sensasi dan ritme hidup individual tersebut.",
      ],
      4: [
        "転倒予防のために立ち上がりを禁止するのではなく、安全に動ける環境と方法を整えます。",
        "Untuk mencegah jatuh, jangan melarang berdiri; siapkan lingkungan dan cara bergerak yang aman.",
      ],
      5: [
        "入浴が自立している人には、本人の希望と能力に沿った個別の入浴を支援します。",
        "Bagi pengguna yang mandiri saat mandi, dukung cara mandi individual sesuai kemampuan dan keinginannya.",
      ],
    },
    point: [
      "利用者主体とは、介護福祉職の都合ではなく、本人の意思・能力・生活習慣を中心にすることです。",
      "Berpusat pada pengguna berarti menempatkan kehendak, kemampuan, dan kebiasaan hidup pengguna di atas kemudahan petugas.",
    ],
  },
  "2022-019": {
    overview: [
      [
        "正解は5です。自立支援では、利用者の意見や希望を介護内容に取り入れます。",
        "Jawaban yang benar adalah 5. Dalam dukungan kemandirian, pendapat dan harapan pengguna dimasukkan ke dalam layanan kaigo.",
      ],
      [
        "自立は、何でも一人で行うことだけでなく、自分の生活を自分で選び決めることを含みます。",
        "Kemandirian bukan hanya melakukan semuanya sendiri, tetapi juga memilih dan menentukan kehidupan sendiri.",
      ],
    ],
    choices: {
      1: [
        "人生の最終段階の過ごし方は、家族だけでなく本人の意思を中心に検討します。",
        "Cara menjalani tahap akhir kehidupan tidak diputuskan keluarga saja, tetapi harus berpusat pada kehendak pengguna.",
      ],
      2: [
        "愛称で呼ぶことは自立支援そのものではなく、本人の同意なしでは尊厳を損なう場合もあります。",
        "Memanggil dengan nama panggilan bukan dukungan kemandirian dan tanpa persetujuan dapat mengurangi martabat.",
      ],
      3: [
        "できないことをただ見守り続けるのではなく、必要な部分を支援して成功につなげます。",
        "Jangan hanya terus mengamati hal yang tidak mampu dilakukan; bantu bagian yang diperlukan agar pengguna berhasil.",
      ],
      4: [
        "生活スケジュールは介護福祉職が一方的に決めず、利用者と共に考えます。",
        "Jadwal hidup tidak ditentukan sepihak oleh tenaga kaigo, tetapi direncanakan bersama pengguna.",
      ],
      5: [
        "利用者の意見と希望を反映した介護は、自己決定とその人らしい生活を支えます。",
        "Layanan yang mencerminkan pendapat dan harapan pengguna mendukung penentuan diri dan kehidupan sesuai dirinya.",
      ],
    },
    point: [
      "自立支援では、できること、必要な支援、本人が望む生活を一緒に確認します。",
      "Dalam dukungan kemandirian, identifikasi bersama kemampuan pengguna, bantuan yang diperlukan, dan kehidupan yang diinginkannya.",
    ],
  },
  "2022-020": {
    overview: [
      [
        "正解は4です。自宅周辺の坂道や段差は、Gさんの移動と地域交流を妨げる物理的な環境因子です。",
        "Jawaban yang benar adalah 4. Tanjakan dan undakan di sekitar rumah merupakan faktor lingkungan fisik yang menghambat mobilitas dan interaksi sosial G.",
      ],
      [
        "ICFでは、健康状態、心身機能・身体構造、活動、参加、環境因子、個人因子を関連づけて捉えます。",
        "ICF memahami kondisi kesehatan, fungsi dan struktur tubuh, aktivitas, partisipasi, faktor lingkungan, dan faktor pribadi sebagai unsur yang saling berkaitan.",
      ],
    ],
    choices: {
      1: [
        "パーキンソン病は環境因子ではなく、ICFの健康状態に当たります。",
        "Penyakit Parkinson bukan faktor lingkungan, tetapi termasuk kondisi kesehatan dalam ICF.",
      ],
      2: [
        "不安定な歩行は移動に関する活動制限であり、環境因子ではありません。",
        "Berjalan tidak stabil merupakan keterbatasan aktivitas mobilitas, bukan faktor lingkungan.",
      ],
      3: [
        "息子との同居は環境因子になり得ますが、事例では交流を妨げる原因として示されていません。",
        "Tinggal bersama anak dapat termasuk faktor lingkungan, tetapi dalam kasus ini tidak disebut sebagai penyebab terhambatnya interaksi.",
      ],
      4: [
        "坂道や段差が車いすでの移動を難しくし、地域参加を制約しているため正解です。",
        "Tanjakan dan undakan menyulitkan pergerakan dengan kursi roda dan membatasi partisipasi di komunitas, sehingga benar.",
      ],
      5: [
        "車いすは環境因子に含まれる支援機器であり、通常は活動範囲を広げる促進因子です。",
        "Kursi roda adalah alat bantu dalam faktor lingkungan dan umumnya menjadi faktor pendukung yang memperluas aktivitas.",
      ],
    },
    point: [
      "同じ環境因子でも、生活機能を助ければ促進因子、妨げれば阻害因子になります。",
      "Faktor lingkungan yang sama dapat menjadi pendukung bila membantu fungsi hidup atau menjadi penghambat bila membatasinya.",
    ],
  },
};

const questions = JSON.parse(fs.readFileSync(file, "utf8"));
let updated = 0;

for (const question of questions) {
  const item = content[question.id];
  if (!item) continue;
  question.explanationHtml = explanation(question, item);
  updated += 1;
}

if (updated !== Object.keys(content).length || updated !== 10) {
  throw new Error(`Expected to update 10 questions, updated ${updated}`);
}

fs.writeFileSync(file, `${JSON.stringify(questions, null, 2)}\n`);
console.log(`Updated ${updated} questions for 2022 batch 011-020.`);
