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
  "2020-011": {
    overview: [
      [
        "障害福祉計画は、障害福祉サービス等の提供体制を整えるための計画で、国が基本指針を定め、市区町村や都道府県が策定します。",
        "Rencana Kesejahteraan Disabilitas (障害福祉計画) adalah rencana untuk menata sistem penyediaan layanan kesejahteraan disabilitas. Negara menetapkan pedoman dasar, kemudian pemerintah kota/desa dan prefektur menyusun rencana tersebut."
      ]
    ],
    choices: {
      1: [
        "厚生労働大臣は、障害福祉サービス等の提供体制確保などのための基本的な指針を定めなければなりません。",
        "Menteri Kesehatan, Tenaga Kerja, dan Kesejahteraan wajib menetapkan pedoman dasar untuk menjamin sistem penyediaan layanan kesejahteraan disabilitas."
      ],
      2: [
        "都道府県による策定は努力義務ではなく、策定が義務づけられています。",
        "Penyusunan oleh prefektur bukan merupakan kewajiban upaya, melainkan kewajiban hukum."
      ],
      3: [
        "市町村による策定も努力義務ではなく、策定が義務づけられています。",
        "Penyusunan oleh pemerintah kota/desa juga bukan merupakan kewajiban upaya, melainkan kewajiban hukum."
      ],
      4: [
        "障害福祉計画は、障害児福祉計画と計画期間を同一として一体的に策定されます。",
        "Rencana Kesejahteraan Disabilitas disusun secara terpadu dengan periode rencana yang sama dengan Rencana Kesejahteraan Anak Disabilitas."
      ],
      5: [
        "文化芸術やスポーツの振興については別の計画等で扱われ、障害福祉計画の必須目標項目ではありません。",
        "Promosi kegiatan seni budaya dan olahraga dibahas dalam rencana lain, bukan merupakan item penetapan target wajib dalam rencana kesejahteraan disabilitas."
      ]
    },
    point: [
      "障害福祉計画は、国（基本指針策定・義務）、都道府県・市町村（計画策定・義務）となっています。",
      "Dalam rencana kesejahteraan disabilitas: Negara wajib membuat pedoman dasar, sedangkan prefektur dan kota/desa wajib menyusun rencana pelayanan."
    ]
  },
  "2020-012": {
    overview: [
      [
        "障害福祉サービスを利用するための最初の手続きは、居住する市区町村の担当窓口に「支給申請」を行うことです。",
        "Prosedur pertama untuk menggunakan layanan kesejahteraan disabilitas adalah mengajukan permohonan pemberian layanan (支給申請) ke loket penanggung jawab di kota/desa/distrik domisili."
      ]
    ],
    choices: {
      1: [
        "地域包括支援センターは主に高齢者の介護保険窓口であり、障害者総合支援法サービスの窓口ではありません。",
        "Pusat Dukungan Komprehensif Komunitas terutama merupakan loket asuransi perawatan lansia, bukan loket permohonan layanan disabilitas."
      ],
      2: [
        "市町村窓口へ申請を行うのが先であり、医師の診断書提出のみで手続きが開始されるわけではありません。",
        "Mengajukan permohonan ke loket kota/desa adalah langkah awal; prosedur tidak dimulai hanya dengan menyerahkan surat keterangan dokter."
      ],
      3: [
        "事業所との契約は、市町村から支給決定（受給者証の交付）を受けた後に行うプロセスです。",
        "Kontrak dengan penyedia layanan dilakukan setelah menerima keputusan pemberian (penerbitan kartu penerima) dari pemerintah kota/desa."
      ],
      4: [
        "審査会への利用申し出という独立した手続きはなく、支給申請のプロセスの中で審査会による審査が行われます。",
        "Tidak ada prosedur terpisah untuk mengajukan ke komite pemeriksaan; pemeriksaan oleh komite adalah bagian dari proses permohonan pemberian."
      ],
      5: [
        "居宅介護等のサービスを利用するためには、まず市町村の担当窓口に支給申請をする必要があり、これが最初の手続きです。",
        "Untuk menggunakan layanan seperti Home Care (居宅介護), langkah pertama yang wajib dilakukan adalah mengajukan permohonan pemberian layanan ke loket penanggung jawab di kota/desa."
      ]
    },
    point: [
      "障害福祉サービスの利用開始：市町村へ「支給申請」→「障害支援区分判定」→「計画案提出」→「支給決定」→「事業者と契約」。",
      "Alur layanan disabilitas: Permohonan pemberian (ke kota/desa) -> Penilaian kategori disabilitas -> Penyerahan draf rencana -> Keputusan pemberian -> Kontrak dengan penyedia."
    ]
  },
  "2020-013": {
    overview: [
      [
        "共生型サービスは、高齢者と障害者が同じ事業所でサービスを受けられるように、介護保険と障害福祉の両方の制度を共通化・適用しやすくしたサービスです。",
        "Layanan Bersama (共生型サービス) dibuat agar lansia dan penyandang disabilitas dapat menerima pelayanan di fasilitas yang sama dengan menyelaraskan sistem asuransi perawatan lansia dan kesejahteraan disabilitas."
      ],
      [
        "主な対象は、ホームヘルプ（訪問介護）、デイサービス（通所介護）、ショートステイ（短期入所生活介護）です。",
        "Sasaran utamanya adalah Home Help (layanan kunjungan), Day Service (layanan harian), dan Short Stay (tinggal jangka pendek)."
      ]
    ],
    choices: {
      1: [
        "訪問看護は医療保険や介護保険の枠組みであり、共生型サービスの主要対象には含まれません。",
        "Kunjungan keperawatan berada di bawah asuransi kesehatan/perawatan dan tidak termasuk sasaran utama layanan bersama."
      ],
      2: [
        "共同生活援助（グループホーム）は障害福祉独自のサービスであり、共生型サービスの対象ではありません。",
        "Group Home (bantuan hidup bersama) adalah layanan khas kesejahteraan disabilitas, bukan sasaran layanan bersama."
      ],
      3: [
        "同行援護は視覚障害者向けの障害福祉独自サービスであり、共生型サービスの対象外です。",
        "Pendampingan mobilitas ditujukan untuk disabilitas penglihatan dan di luar sasaran layanan bersama."
      ],
      4: [
        "通所介護（デイサービス）は、障害福祉の生活介護等との間で共生型サービスが適用される主要なサービスです。",
        "Day Service (通所介護) adalah layanan utama yang dapat menerapkan skema layanan bersama dengan Day Care disabilitas (生活介護)."
      ],
      5: [
        "通所リハビリテーション（デイケア）は医療系サービスであり、共生型サービスの直接の対象外です。",
        "Rehabilitasi harian (Day Care medis) merupakan layanan medis dan tidak termasuk sasaran langsung layanan bersama."
      ]
    },
    point: [
      "共生型サービス：訪問介護、通所介護、短期入所生活介護が対象です。",
      "Layanan Bersama (共生型) menyasar tiga kelompok utama: layanan kunjungan (Hōmon), layanan harian (Tsūsho), dan tinggal jangka pendek (Tanki Nyūsho)."
    ]
  },
  "2020-014": {
    overview: [
      [
        "障害者の強いこだわりや特性を無視して強制的に物を排除することは、心理的虐待や自己決定の侵害につながるリスクがあります。",
        "Membuang barang secara paksa dengan mengabaikan karakteristik atau ketertarikan kuat penyandang disabilitas berisiko memicu kekerasan psikologis dan pelanggaran hak keputusan diri."
      ],
      [
        "本人の気持ちを尊重し、安心感を与える声かけが必要です。",
        "Diperlukan komunikasi yang menghargai perasaan dan memberikan rasa aman kepada pengguna layanan."
      ]
    ],
    choices: {
      1: [
        "「決まりだから」と一方的に処分を告げる声かけは、Eさんの不安を高め、尊厳を損ないます。",
        "Pernyataan sepihak “karena sudah aturan, maka dibuang” akan meningkatkan kecemasan E dan merusak martabatnya."
      ],
      2: [
        "Eさんにとって大切な雑誌を「とっておきましょう」と提案することは、本人の意思を尊重しパニックを防ぐ最も適切な声かけです。",
        "Mengajak untuk menyimpan majalah yang penting bagi E adalah respons paling tepat untuk menghargai keinginannya dan mencegah kepanikan."
      ],
      3: [
        "リサイクルの理由を説明しても、Eさんのこだわりや手元に置いたい感情の解決にはなりません。",
        "Menjelaskan alasan daur ulang tidak menyelesaikan rasa cemas E yang ingin tetap memegang majalah miliknya."
      ],
      4: [
        "「あげるわけにいかない」という表現は拒絶的であり、Eさんを追いつめる対応です。",
        "Ungkapan “tidak boleh diberikan kepada Anda” bersifat menolak dan menyudutkan E."
      ],
      5: [
        "「新しいものがくる」と伝えても、Eさんにとって「現在の雑誌」へのこだわりは代替できず、安心できません。",
        "Meskipun diberi tahu “majalah baru akan datang”, bagi E majalah lama yang ia miliki sekarang tidak tergantikan."
      ]
    },
    point: [
      "虐待防止と権利擁護の視点では、本人のこだわりや特性を理解し、頭ごなしに禁止・処分せず、安心感を与えます。",
      "Dalam perlindungan hak dan pencegahan kekerasan, pahami karakteristik/ketertarikan pengguna, jangan melarang secara keras, dan berikan rasa aman."
    ]
  },
  "2020-015": {
    overview: [
      [
        "成年後見制度は、判断能力が不十分な人の権利と財産を守る制度です。",
        "Sistem Perwalian Dewasa (成年後見制度) melindungi hak dan harta orang dengan kemampuan mengambil keputusan yang tidak memadai."
      ],
      [
        "申立ての種類（補助・保佐・後見）のうち、最も判断能力の低下度合いが大きい「後見」が申立て件数として最多となっています。",
        "Di antara jenis permohonan (Hojo, Hosa, Kōken), kategori terberat yaitu Kōken (perwalian penuh) memiliki jumlah permohonan terbanyak."
      ]
    ],
    choices: {
      1: [
        "2018年の最高裁判所の統計によれば、申立て全体の中で「後見」が最も多くを占めており、正しい記述です。",
        "Menurut statistik Mahkamah Agung 2018, kategori Kōken menempati jumlah permohonan terbanyak, sehingga ini benar."
      ],
      2: [
        "親族が成年後見人に選任される割合は減少傾向にあり、専門職後見人が約7割以上を占めています。",
        "Persentase kerabat yang terpilih sebagai wali cenderung menurun; statistik menunjukkan wali profesional (nonkerabat) menempati sekitar 70% lebih."
      ],
      3: [
        "成年後見人は財産管理や契約などの「身上保護」を行いますが、直接の介護（食事や入浴の介助等）は行いません。",
        "Wali dewasa mengelola harta dan melakukan perlindungan pribadi (kontrak layanan), tetapi tidak melakukan perawatan fisik langsung (seperti mandi atau makan)."
      ],
      4: [
        "任意後見制度では、本人があらかじめ契約によって任意後見人を自分で決めます。",
        "Dalam perwalian sukarela, orang tersebut menentukan sendiri wali sukarela pilihannya melalui kontrak sebelumnya (bukan dipilih oleh pengadilan)."
      ],
      5: [
        "成年後見制度利用支援事業では、低所得者等に対して、成年後見人への報酬等の助成を行うことができます。",
        "Program dukungan perwalian dewasa dapat memberikan subsidi upah bagi wali untuk membantu pengguna berpendapatan rendah yang kesulitan biaya."
      ]
    },
    point: [
      "後見・保佐・補助の申立て最多は「後見」、選任最多は「親族以外（専門職）」、後見人の仕事に「直接介護」は含まれません。",
      "Permohonan terbanyak: Kōken; Wali terbanyak: Nonkerabat/profesional; Tugas wali: Tidak mencakup perawatan fisik langsung."
    ]
  },
  "2020-016": {
    overview: [
      [
        "補足性の原理とは、生活保護を受ける前に、自らの資産、能力、その他あらゆる制度や支援を最大限に活用し、それでも生活できない場合に初めて保護が適用されるという原則です。",
        "Prinsip Pelengkap (補足性の原理) menyatakan bahwa sebelum menerima bantuan hidup (生活保護), seseorang wajib memaksimalkan pemanfaatan harta, kemampuan kerja, dan bantuan hukum/keluarga lainnya."
      ]
    ],
    choices: {
      1: [
        "国の責任において保護を行うことは、「国家責任の原理」の説明です。",
        "Melaksanakan bantuan di bawah tanggung jawab negara adalah penjelasan dari Prinsip Tanggung Jawab Negara."
      ],
      2: [
        "すべての国民に無差別平等に行うことは、「無差別平等の原理」の説明です。",
        "Memberikan bantuan secara setara tanpa diskriminasi adalah penjelasan dari Prinsip Kesetaraan Tanpa Diskriminasi."
      ],
      3: [
        "健康で文化的な生活水準を維持することは、「最低生活の原理」の説明です。",
        "Mempertahankan standar hidup sehat dan berbudaya adalah penjelasan dari Prinsip Kehidupan Minimum."
      ],
      4: [
        "自らの資産、労働能力、その他の権利や援助をすべて活用した上で保護することは「補足性の原理」に合致します。",
        "Memberikan bantuan secara pelengkap setelah memanfaatkan seluruh harta, kemampuan kerja, dan dukungan lain sesuai dengan Prinsip Pelengkap."
      ],
      5: [
        "個人や世帯の必要性に応じて保護を行うことは、「必要即応の原則」の説明です。",
        "Memberikan bantuan sesuai kebutuhan individu atau rumah tangga adalah penjelasan dari Asas Penyesuaian Kebutuhan."
      ]
    },
    point: [
      "生活保護の4原理：国家責任、無差別平等、最低生活、補足性（資産や能力の最大活用）。",
      "Empat prinsip Hogo: Tanggung jawab negara, kesetaraan tanpa diskriminasi, kehidupan minimum, pelengkap (maksimalkan aset/kemampuan)."
    ]
  },
  "2020-017": {
    overview: [
      [
        "認知症ケアにおける自立支援では、失敗が増えた活動をすべて取り上げるのではなく、できる部分を残し、失敗しやすい部分をサポートして自信と日課（役割）を維持することが大切です。",
        "Dalam dukungan kemandirian demensia, jangan menghentikan total aktivitas yang mulai sering gagal. Pertahankan bagian yang masih bisa dilakukan dan bantu bagian yang sulit agar rasa percaya diri serta rutinitas (peran) tetap terjaga."
      ]
    ],
    choices: {
      1: [
        "夫が「そばにいて、一緒にコーヒーを入れる」ことは、Fさんの日課とやりたい意思を尊重しつつ、失敗を防ぎ自信を守る適切な助言です。",
        "Saran agar suami berada di sampingnya dan membuat kopi bersama menghormati rutinitas F sekaligus mencegah kegagalan dan melindungi rasa percaya dirinya."
      ],
      2: [
        "喫茶店に行くことは気分転換になりますが、Fさんが毎朝「自分でコーヒーを入れる」という日課の継続にはつながりません。",
        "Pergi ke kafe memang menyegarkan, tetapi tidak mendukung kelanjutan rutinitas harian F untuk membuat kopi sendiri setiap pagi."
      ],
      3: [
        "おいしいコーヒーを買ってくることも、Fさん自身が「コーヒーを入れる」という主体的な活動を代替して奪ってしまいます。",
        "Membeli kopi siap minum juga merebut aktivitas aktif F untuk membuat kopi sendiri."
      ],
      4: [
        "ヘルパーが教えてもらうことは、毎朝の夫との生活における日課のサポートとして直接的な解決になりません。",
        "Meminta helper diajari oleh F tidak langsung menyelesaikan bantuan rutinitas hidup F bersama suaminya setiap pagi."
      ],
      5: [
        "新しいコーヒーメーカーの導入は、操作方法の混乱を招きやすく、Fさんの「豆から挽いて入れる」こだわりとも異なります。",
        "Mesin pembuat kopi baru dapat membingungkan cara pakainya bagi penderita demensia dan tidak sesuai keinginan F untuk menyeduh dari biji kopi."
      ]
    },
    point: [
      "認知症の人の役割とこだわり（日課）を奪わず、「一緒に共同で行う（部分的サポート）」ことで自立と自尊心を支えます。",
      "Dukung kemandirian dan harga diri penderita demensia dengan tidak merebut perannya; lakukan bersama (dukungan sebagian)."
    ]
  },
  "2020-018": {
    overview: [
      [
        "ノーマライゼーションとは、障害や老齢があっても、健常者と同じように普通の生活、自己のライフスタイルや自己表現、社会参加の機会を持つべきであるという考え方です。",
        "Normalisasi (Normalization) adalah pandangan bahwa meskipun memiliki disabilitas atau usia lanjut, seseorang berhak menjalani hidup biasa, mengekspresikan diri, dan berpartisipasi sosial layaknya orang normal."
      ],
      [
        "Gさんの「おしゃれ」と「俳句」という好みを施設生活でも実現する支援がこれに該当します。",
        "Mendukung kesukaan G untuk berdandan dan berpuisi di fasilitas sesuai dengan prinsip ini."
      ]
    ],
    choices: {
      1: [
        "管理のしやすさ（洗髪のしやすさ）を優先して長い髪のカットを勧めることは、Gさんのこだわり（自己表現）を否定しており、不適切です。",
        "Menyarankan potong rambut demi kemudahan petugas (kemudahan keramas) mengabaikan preferensi personal G, sehingga tidak tepat."
      ],
      2: [
        "施設のスケジュールに一律に合わせることを強いるのは、ノーマライゼーションの「普通の生活パターン」に反します。",
        "Memaksa mengikuti jadwal fasilitas secara kaku bertentangan dengan pola hidup biasa dalam normalisasi."
      ],
      3: [
        "落ち込んでいるからと居室に閉じこもらせることは、社会参加の機会を奪い、状況を悪化させます。",
        "Membiarkan G tinggal di kamar saja karena murung akan merampas kesempatan interaksi sosial dan memperburuk suasananya."
      ],
      4: [
        "Gさんの楽しみであった「髪のセット（おしゃれ）」をして「俳句クラブ（社会参加）」に参加することは、本人らしい普通で尊厳ある生活を支える対応です。",
        "Berdandan (seperti menata rambut) dan ikut klub puisi (partisipasi sosial) mendukung kehidupan bermartabat yang biasa bagi G."
      ],
      5: [
        "転倒予防のみを理由に車いす使用を強要することは、残存する歩行能力の維持を妨げ、活動を制限します。",
        "Memaksa kursi roda hanya demi mencegah jatuh akan membatasi mobilitas dan menghambat pemeliharaan fungsi berjalan yang tersisa."
      ]
    },
    point: [
      "ノーマライゼーション＝障害があっても「あたりまえの生活」「自己表現」「社会参加」を保障することです。",
      "Normalisasi = menjamin kehidupan biasa, ekspresi diri, dan partisipasi sosial bagi penyandang disabilitas."
    ]
  },
  "2020-019": {
    overview: [
      [
        "ICFにおいて、「環境因子」は物理的・社会的環境（建物の構造、床面、道具、他者の援助等）を指し、「心身機能」は身体の生理的・心理的機能（視力、聴力、バランス能力、精神機能等）を指します。",
        "Dalam ICF, Faktor Lingkungan (環境因子) merujuk pada lingkungan fisik/sosial (seperti struktur lantai, alat bantu, bantuan orang lain), sedangkan Fungsi Tubuh (心身機能) merujuk pada fungsi fisiologis/psikologis tubuh (seperti pendengaran, penglihatan, keseimbangan, mental)."
      ],
      [
        "床面の柔らかさ（環境）がバランス能力（心身機能）に影響を与える関係が正解です。",
        "Lantai yang lunak (lingkungan) memengaruhi keseimbangan tubuh (fungsi tubuh) adalah hubungan yang tepat."
      ]
    ],
    choices: {
      1: [
        "電気スタンド（環境）と読書（活動）の関連を示しており、心身機能との関連ではありません。",
        "Ini menunjukkan hubungan antara lampu belajar (lingkungan) dengan membaca (aktivitas)."
      ],
      2: [
        "車いす（環境）と美術館に行くこと（参加・活動）の関連を示しています。",
        "Ini menunjukkan hubungan antara kursi roda (lingkungan) dengan pergi ke museum (partisipasi/aktivitas)."
      ],
      3: [
        "聴力低下（心身機能）とコミュニケーション（活動）の関連を示しています。",
        "Ini menunjukkan hubungan antara penurunan pendengaran (fungsi tubuh) dengan komunikasi (aktivitas)."
      ],
      4: [
        "ストレス（個人因子）と活力（心身機能）の関連を示しています。",
        "Ini menunjukkan hubungan antara stres (faktor pribadi) dengan vitalitas (fungsi tubuh)."
      ],
      5: [
        "床面の柔らかさ（環境因子）が身体のバランス保持能力（心身機能）に直接影響を与えており、正しい組み合わせです。",
        "Lantai yang lunak (faktor lingkungan) secara langsung memengaruhi kemampuan menjaga keseimbangan tubuh (fungsi tubuh), sehingga ini benar."
      ]
    },
    point: [
      "ICFの分類整理：環境因子（床面、車いす等）、心身機能（バランス、聴力等）、活動（読書、会話等）、参加（美術館等）。",
      "Klasifikasi ICF: Faktor lingkungan (lantai, kursi roda), fungsi tubuh (keseimbangan, pendengaran), aktivitas (membaca, bicara), partisipasi (museum)."
    ]
  },
  "2020-020": {
    overview: [
      [
        "認知症の人、特に新しいことの記憶や適応が難しいアルツハイマー型認知症の人に対しては、生活習慣となじみの環境を変えず、本人の意思を尊重して支えることが基本です。",
        "Bagi penderita demensia, terutama Alzheimer yang kesulitan mengingat hal baru dan beradaptasi, prinsip dasarnya adalah tidak mengubah kebiasaan hidup or lingkungan yang sudah akrab (cara lama), serta menghormati keinginan orang tersebut."
      ]
    ],
    choices: {
      1: [
        "Hさんの意向を確認し、今までどおり「畳で布団」を使い続けることは、生活習慣の継続と自己決定の尊重として最も適切です。",
        "Mengonfirmasi keinginan H dan mempertahankan penggunaan kasur lantai (布団) di atas tatami sesuai dengan kebiasaan lamanya adalah tindakan paling tepat."
      ],
      2: [
        "本人の好んでいる手ぬぐいをバスタオルに勝手に変更することは、なじみの習慣を乱し不快感を与えます。",
        "Mengubah handuk kecil pilihan H menjadi handuk besar secara sepihak dapat mengganggu kebiasaan akrabnya dan memicu ketidaknyamanan."
      ],
      3: [
        "ヘルパーの判断でエプロンをつけることは、本人の自立や自尊心を損なう可能性があります。",
        "Memakaikan celemek makan hanya berdasarkan keputusan helper dapat merusak kemandirian dan harga diri H."
      ],
      4: [
        "掃除機を勝手に押し入れに隠すように片づけると、Hさんが掃除機の場所をわすれて混乱する原因になります。",
        "Menyimpan alat penyedot debu ke lemari secara sepihak dapat membuat H lupa lokasinya dan menjadi bingung."
      ],
      5: [
        "家具の配置換えは、認知症の人にとってなじみの環境の喪失となり、見当識障害や混乱を引き起こす強い要因になります。",
        "Mengubah letak perabot menghilangkan lingkungan yang sudah akrab bagi penderita demensia, dan menjadi pemicu kuat disorientasi serta kebingungan."
      ]
    },
    point: [
      "認知症ケアでは「なじみの環境・習慣の継続」を最優先し、介護者側の都合による変更を避けます。",
      "Dalam asuhan demensia, prioritaskan kelanjutan lingkungan dan kebiasaan yang sudah akrab, serta hindari perubahan sepihak."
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
console.log(`Updated ${updated} questions for 2020 batch 011-020.`);
