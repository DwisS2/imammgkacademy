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
  "2020-001": {
    overview: [
      [
        "正解は3です。終末期の意思決定支援において、本人の意向は変化し得るものであり、繰り返し話し合うことが原則です。",
        "Jawaban yang benar adalah 3. Dalam dukungan pengambilan keputusan akhir hayat, keinginan pasien dapat berubah, sehingga prinsipnya adalah melakukan diskusi berulang kali."
      ],
      [
        "アドバンス・ケア・プランニング（ACP：愛称『人生会議』）では、本人、家族、医療・ケアチームが将来の治療やケアについて対話を重ねます。",
        "Dalam Advance Care Planning (ACP, dengan nama populer 'Jinsei Kaigi'), pasien, keluarga, dan tim medis/perawatan melakukan dialog berkali-kali mengenai pengobatan dan perawatan di masa depan."
      ]
    ],
    choices: {
      1: [
        "意思決定の支援は、医療職が主導するのではなく、本人や家族が主体のプロセスです。",
        "Pengambilan keputusan bukan dipimpin oleh tenaga medis, melainkan proses yang berpusat pada pasien dan keluarga."
      ],
      2: [
        "一度合意した意思決定の内容であっても、本人の意向の変化に応じていつでも変更・修正が可能です。",
        "Meskipun rencana telah disepakati, isinya dapat diubah atau direvisi kapan saja sesuai dengan perubahan keinginan pasien."
      ],
      3: [
        "本人の状態や心情の変化に合わせて、意思を確認するための話し合いは何度でも行うことが適切です。",
        "Sangat tepat untuk berulang kali mengadakan diskusi guna mengonfirmasi keinginan pasien sesuai dengan perubahan kondisi dan perasaannya."
      ],
      4: [
        "本人は自宅で過ごすことを希望しており、施設入所を一律に勧める対応は適切ではありません。",
        "Pasien ingin menghabiskan waktu di rumah, sehingga tidak tepat untuk langsung menganjurkan masuk fasilitas secara sepihak."
      ],
      5: [
        "意思決定の支援は、入院の時点に限定されず、自宅や施設など療養生活を送るあらゆる場面で適用されます。",
        "Dukungan keputusan tidak terbatas pada saat masuk rumah sakit, tetapi berlaku di semua tempat perawatan seperti di rumah atau fasilitas."
      ]
    },
    point: [
      "本人の尊厳と自己決定を尊重し、意思の変化に対応して継続的な意思確認と対話（ACP）を行います。",
      "Hormati martabat dan penentuan nasib sendiri pasien, serta lakukan dialog dan konfirmasi keinginan secara terus-menerus (ACP) sesuai perubahan keputusannya."
    ]
  },
  "2020-002": {
    overview: [
      [
        "正解は5です。アドボカシー（権利擁護・代弁）は、自らの意向を表明することが困難な利用者に代わって、その権利や意思を代弁・擁護する活動です。",
        "Jawaban yang benar adalah 5. Advokasi (perlindungan hak/pembelaan) adalah kegiatan menyuarakan dan melindungi hak serta keinginan pengguna layanan yang kesulitan menyampaikan kehendaknya sendiri akibat demensia or disabilitas."
      ]
    ],
    choices: {
      1: [
        "インフォームドコンセントは、十分な説明を受けた上での同意を意味します。",
        "Informed consent berarti persetujuan yang diberikan setelah menerima penjelasan yang cukup."
      ],
      2: [
        "ストレングスは、利用者が持つ強み、潜在能力、肯定的な資源に着目する考え方です。",
        "Strengths adalah cara pandang yang berfokus pada kekuatan, potensi, dan sumber daya positif yang dimiliki pengguna."
      ],
      3: [
        "パターナリズムは、支援者が強い立場で利用者の意思を制限し、保護的・支配的な判断を下すことです。",
        "Paternalisme adalah sikap di mana pemberi bantuan membatasi kehendak pengguna dan membuat keputusan secara sepihak dari posisi yang lebih kuat."
      ],
      4: [
        "エンパワメントは、利用者が自らの潜在能力を引き出し、主体的・自立的に生活できるよう支援することです。",
        "Empowerment adalah membantu pengguna mengeluarkan potensi diri agar dapat hidup mandiri dan aktif."
      ],
      5: [
        "本人の代わりに意思や権利を擁護し、代弁する活動はアドボカシーです。",
        "Kegiatan melindungi dan menyuarakan keinginan serta hak atas nama pengguna adalah advokasi."
      ]
    },
    point: [
      "「代弁」や「権利擁護」というキーワードは、アドボカシー（advocacy）と直結して覚えます。",
      "Hubungkan langsung kata kunci 'mewakili/menyuarakan' dan 'perlindungan hak' dengan istilah advokasi (advocacy)."
    ]
  },
  "2020-003": {
    overview: [
      [
        "正解は2です。自己覚知（自己理解）とは、他者とのコミュニケーションを通じて、自分自身の感情の動き、価値観、強みや弱み、そしてその背景を客観的に見つめ直すことです。",
        "Jawaban yang benar adalah 2. Kesadaran diri (self-awareness) adalah melihat kembali secara objektif dinamika emosi, nilai-nilai, kekuatan, kelemahan, serta latar belakang diri sendiri melalui komunikasi dengan orang lain."
      ]
    ],
    choices: {
      1: [
        "自己覚知では、弱みと強みの両方を客観的に理解することが重要です。",
        "Dalam kesadaran diri, penting untuk memahami baik kekuatan maupun kelemahan secara objektif."
      ],
      2: [
        "自己の感情がどう動いたか、またなぜそう動いたかの背景を洞察することは自己覚知の核心です。",
        "Memahami dinamika emosi diri dan latar belakang mengapa emosi tersebut muncul adalah inti dari kesadaran diri."
      ],
      3: [
        "自己の行動は主観的ではなく、他者との関わりの中で客観的に分析する必要があります。",
        "Tindakan diri harus dianalisis secara objektif dalam hubungan dengan orang lain, bukan secara subjektif."
      ],
      4: [
        "自己開示（プライベートな情報の打ち明け）は自己覚知を助けることがありますが、自己覚知そのものの定義ではありません。",
        "Membuka diri (self-disclosure) dapat membantu kesadaran diri, tetapi bukan merupakan definisi dari kesadaran diri itu sendiri."
      ],
      5: [
        "他者に同調するのではなく、自分の価値観を自覚した上で他者の価値観を尊重することが大切です。",
        "Penting untuk menyadari nilai diri sendiri lalu menghormati nilai orang lain, bukan sekadar menyamakan diri dengan nilai orang lain."
      ]
    },
    point: [
      "自己覚知は、専門的な援助関係において、自分のバイアス（偏見）や感情的な反応を防ぐために不可欠です。",
      "Kesadaran diri sangat penting dalam hubungan bantuan profesional untuk mencegah bias pribadi atau reaksi emosional yang tidak disadari."
    ]
  },
  "2020-004": {
    overview: [
      [
        "正解は1です。高齢者とのコミュニケーションの基本は、相手に安心感を与え、表情や口の動きがよく見える位置関係を保つことです。",
        "Jawaban yang benar adalah 1. Dasar komunikasi dengan lansia adalah memberikan rasa aman serta menjaga posisi agar ekspresi wajah dan gerakan mulut terlihat jelas."
      ]
    ],
    choices: {
      1: [
        "同じ目線（視線が合う位置）で話すことは、威圧感を与えず、安心感と対等な関係を築くための基本です。",
        "Berbicara pada posisi mata sejajar (eye level) adalah dasar untuk membangun rasa aman dan hubungan yang setara tanpa memberi kesan intimidasi."
      ],
      2: [
        "相手が座っているのに自分が立ったまま話すと、相手を見下ろす形になり威圧感を与えます。",
        "Jika pengguna duduk sedangkan kita berdiri, kita akan terkesan merundung atau merendahkan pandangan, yang memicu rasa terintimidasi."
      ],
      3: [
        "初対面から密着した距離（パーソナルスペースの侵害）で話すと、相手は警戒心や不快感を抱きます。",
        "Berbicara terlalu dekat sejak awal (melanggar personal space) akan menimbulkan rasa waspada dan ketidaknyamanan pada lawan bicara."
      ],
      4: [
        "表情が見えない薄暗い場所は、視覚情報が減り、特に視力が低下した高齢者には不安を与えます。",
        "Tempat redup yang menghalangi pandangan wajah akan mengurangi informasi visual dan memicu kecemasan, terutama bagi lansia dengan daya penglihatan menurun."
      ],
      5: [
        "にぎやかな場所は、周囲の雑音で声が聞き取りにくくなり、聴覚機能が低下した高齢者との会話には不適切です。",
        "Tempat bising membuat suara sulit didengar karena tertutup derau sekitar, sehingga tidak cocok untuk lansia yang mengalami penurunan pendengaran."
      ]
    },
    point: [
      "「目線を合わせる」「明るい場所」「静かな環境」「適切な距離」が高齢者コミュニケーションの基本です。",
      "Mata sejajar, tempat terang, lingkungan tenang, dan jarak yang tepat adalah prinsip dasar komunikasi dengan lansia."
    ]
  },
  "2020-005": {
    overview: [
      [
        "正解は5です。地域包括ケアシステムにおける公助は、他の3つの助（自助・互助・共助）では救済できない生活困窮や安全上の課題に対し、行政が行う支援です。",
        "Jawaban yang benar adalah 5. Bantuan publik (Kojo) dalam Sistem Perawatan Komprehensif Berbasis Komunitas adalah dukungan pemerintah untuk mengatasi kesulitan hidup atau keselamatan yang tidak tertangani oleh tiga bantuan lainnya (Jiju, Gojo, Kyojo)."
      ]
    ],
    choices: {
      1: [
        "自助は、自らの力や市場のサービスで生活維持を図ることで、生活保護などの公的扶助は「公助」です。",
        "Jiju adalah mempertahankan hidup dengan kekuatan sendiri atau jasa komersial; bantuan publik seperti seikatsu保護 termasuk dalam Kojo."
      ],
      2: [
        "互助は、近隣やボランティア等の相互扶助を指します。社会保険のような制度化された仕組みは「共助」です。",
        "Gojo merujuk pada saling bantu sukarela antartetangga atau relawan. Asuransi sosial yang terstruktur adalah Kyojo."
      ],
      3: [
        "共助（介護保険や医療保険等）は、社会保障制度の中心的な仕組みです。",
        "Kyojo (seperti asuransi perawatan dan asuransi kesehatan) merupakan bagian inti dalam sistem jaminan sosial."
      ],
      4: [
        "近隣住民同士の支え合いやボランティア活動は「互助」に該当します。",
        "Saling mendukung antartetangga dan aktivitas relawan termasuk dalam kelompok Gojo."
      ],
      5: [
        "公助は、自助・互助・共助で対応できない生活困窮等に、行政が税金を財源として対応するセーフティネットです。",
        "Kojo adalah jaring pengaman terakhir dari pemerintah menggunakan pajak untuk mengatasi kesulitan hidup yang tidak tertangani oleh Jiju, Gojo, dan Kyojo."
      ]
    },
    point: [
      "自助（自己）、互助（インフォーマル相互）、共助（保険制度）、公助（福祉行政・税）の定義を明確に区別します。",
      "Bedakan dengan jelas definisi 4 bantuan: Jiju (diri sendiri), Gojo (informal), Kyojo (asuransi/sistem), Kojo (pemerintah/pajak)."
    ]
  },
  "2020-006": {
    overview: [
      [
        "正解は3です。働き方改革は、働く人々がそれぞれの事情に応じた多様な働き方を選択できる社会の実現を目指します。",
        "Jawaban yang benar adalah 3. Reformasi cara kerja bertujuan mewujudkan masyarakat di mana pekerja dapat memilih cara kerja yang beragam sesuai kondisi masing-masing."
      ]
    ],
    choices: {
      1: [
        "長時間労働を是正するため、法律によって時間外労働の上限規制が導入されました。",
        "Untuk membenahi jam kerja yang panjang, batas maksimal lembur telah diatur secara hukum."
      ],
      2: [
        "有給休暇の取得を促進するため、年5日の年次有給休暇の確実な取得が義務化されました。",
        "Untuk mendorong pengambilan cuti berbayar, pengusaha diwajibkan memastikan pekerja mengambil minimal 5 hari cuti tahunan."
      ],
      3: [
        "働く人々の多様な選択を認め、ワークライフバランスを実現することが基本理念です。",
        "Menyetujui pilihan beragam pekerja dan mewujudkan keseimbangan hidup-kerja (work-life balance) adalah filosofi dasar reformasi ini."
      ],
      4: [
        "正規と非正規の不合理な待遇格差を解消するため、「同一労働同一賃金」が導入されました。",
        "Prinsip 'upah sama untuk pekerjaan sama' diterapkan untuk menghilangkan kesenjangan upah yang tidak rasional antara pekerja tetap dan tidak tetap."
      ],
      5: [
        "中小企業も対象であり、順次適用されています。",
        "Perusahaan skala kecil-menengah juga menjadi target dan diterapkan secara bertahap."
      ]
    },
    point: [
      "働き方改革は、「長時間労働の是正」「多様な働き方の選択」「同一労働同一賃金」を柱とします。",
      "Tiga pilar reformasi cara kerja: membenahi lembur panjang, memberikan pilihan kerja beragam, dan menerapkan upah setara."
    ]
  },
  "2020-007": {
    overview: [
      [
        "正解は3です。利用者が経済的な困窮（家賃未払い、貯金減少など）を理由にサービス中止を希望したときは、生活困窮の相談窓口である福祉事務所につなぐことが適切です。",
        "Jawaban yang benar adalah 3. Jika pengguna meminta penghentian layanan karena masalah keuangan (seperti sewa tertunggak atau tabungan habis), sangat tepat untuk menghubungkannya ke Kantor Kesejahteraan (Fukushi Jimusho) sebagai saluran konsultasi kesulitan hidup."
      ]
    ],
    choices: {
      1: [
        "生活困窮の解決策を模索せずにデイサービスを中止すると、BさんのQOLや心身機能が低下する恐れがあります。",
        "Menghentikan day service tanpa mencari solusi ekonomi berisiko menurunkan QOL dan fungsi fisik-mental B."
      ],
      2: [
        "サービス中止の会議を行うだけでは、Bさんの生活上の困窮（家賃滞納）の解決にはつながりません。",
        "Mengadakan rapat penghentian layanan saja tidak menyelesaikan kesulitan hidup (tunggakan sewa) yang dihadapi B."
      ],
      3: [
        "福祉事務所は生活保護などの相談窓口であり、生活上の困窮に対応するための適切な行政窓口です。",
        "Kantor Kesejahteraan adalah pos konsultasi bantuan sosial (Seikatsu保護) dan merupakan rujukan pemerintah yang tepat untuk kesulitan hidup."
      ],
      4: [
        "費用の支払いが不可能な状況で、ただ利用継続を説得することは問題の根本解決になりません。",
        "Hanya membujuk agar tetap menggunakan layanan tanpa memikirkan ketidakmampuan bayar tidak menyelesaikan akar masalah."
      ],
      5: [
        "無料サービスが地域に存在するとは限らず、住居費（家賃滞納）の解決など生活再建には至りません。",
        "Layanan gratis belum tentu tersedia di wilayah tersebut, dan tidak menyelesaikan masalah biaya tempat tinggal (tunggakan sewa)."
      ]
    },
    point: [
      "経済的困窮（家賃支払い困難等）に対する公的相談窓口は福祉事務所です。",
      "Lembaga rujukan resmi untuk kemiskinan hidup (seperti kesulitan bayar sewa) adalah Kantor Kesejahteraan (Fukushi Jimusho)."
    ]
  },
  "2020-008": {
    overview: [
      [
        "正解は4です。国の一般会計予算において、社会保障関係費（年金、医療、介護、福祉）の占める割合は最大であり、3割（30%）を超えています。",
        "Jawaban yang benar adalah 4. Dalam anggaran umum negara Jepang, pengeluaran terkait jaminan sosial (pensiun, medis, asuransi perawatan, kesejahteraan) merupakan pos belanja terbesar dan melebihi 30%."
      ]
    ],
    choices: {
      1: [
        "後期高齢者医療制度の最大財源は公費（約5割）であり、本人の保険料は約1割です。",
        "Sumber dana terbesar sistem medis lansia tahap akhir adalah dana publik (sekitar 50%), sedangkan premi lansia itu sendiri hanya sekitar 10%."
      ],
      2: [
        "社会保障給付費の財源で最も割合が大きいのは「社会保険料」です。",
        "Sumber dana terbesar untuk pengeluaran jaminan sosial adalah premi asuransi sosial (Shakai Hokenryo)."
      ],
      3: [
        "生活保護費の財源は全額公費（国3/4、地方1/4）であり、社会保険料は含まれません。",
        "Dana bantuan sosial (Seikatsu保護) sepenuhnya berasal dari dana publik (pemerintah pusat 3/4, daerah 1/4) dan tidak melibatkan premi asuransi."
      ],
      4: [
        "一般会計予算に占める社会保障関係費の割合は30%を超えており、正しい記述です。",
        "Belanja jaminan sosial dalam anggaran umum negara memang melebihi 30%, sehingga ini adalah pernyataan yang benar."
      ],
      5: [
        "社会保障給付費の部門別で最も大きいのは「年金」です。",
        "Dilihat dari bidangnya, pos pengeluaran terbesar dalam jaminan sosial adalah pensiun (Nenkin)."
      ]
    },
    point: [
      "社会保障関係費は国家予算の3割以上を占め、内訳では「年金」が給付費の最大、財源では「社会保険料」が最大です。",
      "Belanja jaminan sosial mencakup lebih dari 30% anggaran negara; pensiun adalah pos pengeluaran terbesar, sedangkan premi asuransi adalah sumber dana terbesar."
    ]
  },
  "2020-009": {
    overview: [
      [
        "正解は2です。第一号被保険者は市区町村に住所を有する65歳以上の者です。",
        "Jawaban yang benar adalah 2. Peserta kategori 1 (Dai-ichigo) adalah orang berusia 65 tahun ke atas yang berdomisili di kota/desa/distrik."
      ]
    ],
    choices: {
      1: [
        "介護保険への加入は任意ではなく、条件を満たす住民全員の強制加入（義務）です。",
        "Keanggotaan asuransi perawatan bukan sukarela, melainkan wajib (paksaan hukum) bagi semua penduduk yang memenuhi syarat."
      ],
      2: [
        "第一号被保険者は65歳以上の者であり、正しい記述です。",
        "Peserta kategori 1 adalah orang berusia 65 tahun ke atas, sehingga pernyataan ini benar."
      ],
      3: [
        "第二号被保険者は、40歳以上65歳未満の医療保険加入者です。",
        "Peserta kategori 2 (Dai-nigo) adalah peserta asuransi kesehatan berusia 40 sampai kurang dari 65 tahun."
      ],
      4: [
        "第一号被保険者の保険料は、保険者である市区町村が徴収します。",
        "Premi peserta kategori 1 dikumpulkan oleh pemerintah kota/desa/distrik selaku penanggung asuransi."
      ],
      5: [
        "第二号被保険者の保険料は、それぞれの医療保険者が医療保険料と一括して徴収します。",
        "Premi peserta kategori 2 dikumpulkan bersama dengan premi asuransi kesehatan oleh penanggung asuransi kesehatan masing-masing."
      ]
    },
    point: [
      "第一号被保険者＝65歳以上、第二号被保険者＝40歳～64歳の医療保険加入者、加入は強制（義務）です。",
      "Kategori 1 = 65 tahun ke atas, Kategori 2 = 40-64 tahun peserta asuransi kesehatan, keanggotaan bersifat wajib."
    ]
  },
  "2020-010": {
    overview: [
      [
        "正解は5です。第一号訪問事業（訪問型サービス）は、介護予防・日常生活支援総合事業（総合事業）の構成事業です。",
        "Jawaban yang benar adalah 5. Program kunjungan kategori 1 (layanan kunjungan) merupakan bagian dari Program Komprehensif Pencegahan Perawatan dan Dukungan Kehidupan Sehari-hari (Sogo Jigyo)."
      ]
    ],
    choices: {
      1: [
        "家族介護支援事業は、地域支援事業の任意事業等に位置づけられ、総合事業の直接の枠組みではありません。",
        "Program dukungan perawat keluarga termasuk dalam program opsional di bawah layanan dukungan komunitas, bukan bagian langsung dari Sogo Jigyo."
      ],
      2: [
        "予防給付は、要支援者が利用する訪問看護や福祉用具貸与などで、総合事業とは別枠の給付です。",
        "Manfaat pencegahan seperti kunjungan keperawatan atau sewa alat bantu untuk kategori Youshien berada di bawah skema manfaat asuransi langsung, terpisah dari Sogo Jigyo."
      ],
      3: [
        "介護給付は、要介護者を対象とするサービス給付です。",
        "Manfaat perawatan ditujukan untuk pelayanan bagi lansia kategori Yokai-go."
      ],
      4: [
        "権利擁護事業は、包括的支援事業の業務内容であり、総合事業とは区別されます。",
        "Program perlindungan hak termasuk dalam program dukungan komprehensif, terpisah dari Sogo Jigyo."
      ],
      5: [
        "第一号訪問事業（訪問型サービス）は、総合事業の中心的なサービスです。",
        "Program kunjungan kategori 1 (layanan kunjungan) adalah pilar layanan utama dari Sogo Jigyo."
      ]
    },
    point: [
      "総合事業の代表例は「第一号訪問事業（訪問型サービス）」と「第一号通所事業（通所型サービス）」です。",
      "Layanan utama dari Sogo Jigyo adalah Program Kunjungan Kategori 1 (layanan kunjungan) dan Program Day Service Kategori 1 (layanan day service)."
    ]
  }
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
console.log(`Updated ${updated} questions for 2020 batch 001-010.`);
