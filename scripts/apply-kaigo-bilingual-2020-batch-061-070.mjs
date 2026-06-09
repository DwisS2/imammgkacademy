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
  "2020-061": {
    overview: [
      [
        "介護過程（ care process ）の目的は、利用者の尊厳を保持し、自立支援を図ることで、利用者本人が望んでいる、よりよい生活（QOLの向上）を実現することです。",
        "Tujuan dari proses perawatan (介護過程 / care process) adalah mempertahankan martabat pengguna dan mendukung kemandirian mereka, guna mewujudkan kehidupan yang lebih baik (peningkatan QOL) sesuai dengan keinginan pengguna itu sendiri."
      ]
    ],
    choices: {
      1: [
        "利用者の価値観を変えることは、利用者の尊厳や自己決定を否定することになるため不適切です。本人の価値観を尊重します。",
        "Mengubah nilai hidup pengguna bertentangan dengan prinsip menghargai martabat dan keputusan mandiri pengguna, sehingga tidak tepat."
      ],
      2: [
        "療養上の世話（医療的看護）は主に看護師等の医療職の役割であり、介護過程全体の究極の目的としては不適切です。",
        "Perawatan medis/terapi medis (療養上の世話) adalah peran utama tenaga kesehatan/perawat, bukan tujuan utama proses perawatan kaigo."
      ],
      3: [
        "利用者の経済的負担を直接的に軽減することは、社会保障制度等の役割であり、介護過程の直接の目的ではありません。",
        "Mengurangi beban ekonomi secara langsung adalah peran jaminan sosial dan sistem administrasi, bukan tujuan langsung dari proses perawatan."
      ],
      4: [
        "利用者が望むその人らしい豊かな生活を実現させることが、介護過程の真の目的であり、最も適切です。",
        "Membantu mewujudkan kehidupan mandiri dan bermakna yang diinginkan oleh pengguna adalah tujuan sejati dari proses perawatan, sehingga paling tepat."
      ],
      5: [
        "生活習慣を一方的に改善（強制）することは利用者の主体性を損なうため不適切です。改善を促す場合も本人の納得と選択に基づきます。",
        "Memperbaiki (memaksa) kebiasaan hidup secara sepihak mengabaikan kemandirian pengguna. Perubahan harus didasarkan pada pilihan sadar pengguna."
      ]
    },
    point: [
      "介護過程の目的：利用者の「尊厳の保持」と「自立支援」を基本とし、自己決定に基づいて本人が望む「QOL（生活の質）の向上」と「自己実現」を図ります。",
      "Tujuan proses perawatan: Berlandaskan \"menjaga martabat\" dan \"mendukung kemandirian\", bertujuan meningkatkan QOL (kualitas hidup) dan perwujudan diri sesuai keputusan mandiri."
    ]
  },
  "2020-062": {
    overview: [
      [
        "介護計画（ care plan ）の作成は、アセスメント（現状分析）によって明確にされた利用者の生活課題（ニーズ）に基づいて目標を設定し、それを解決するための具体的な支援内容や方法を定める計画です。",
        "Penyusunan rencana perawatan (介護計画 / care plan) dilakukan dengan menetapkan tujuan berdasarkan kebutuhan hidup (needs) pengguna yang ditemukan melalui asesmen, kemudian menentukan metode bantuan secara konkret."
      ]
    ],
    choices: {
      1: [
        "アセスメントによって抽出された解決すべき生活課題（ニーズ）を踏まえて目標を設定することは、計画作成の基本であり、正しい記述です。",
        "Menetapkan target/tujuan berdasarkan kebutuhan hidup (needs) yang telah disimpulkan dari asesmen adalah prinsip dasar penyusunan rencana."
      ],
      2: [
        "支援方法は、介護職員間で一貫したケアを共通で行うために、省略せず具体的に記載しなければなりません。",
        "Metode bantuan wajib ditulis secara konkret agar seluruh staf dapat memberikan asuhan secara konsisten; tidak boleh dihilangkan."
      ],
      3: [
        "支援方法の記載に「〜させる」という使役表現を用いるのは、利用者の主体性を奪い管理的な印象を与えるため不適切です。「〜できるように支援する」等の自立支援表現を使用します。",
        "Penggunaan kata kerja bernada perintah/memaksa seperti \"membuat/memaksa melakukan...\" tidak tepat karena merusak kemandirian pengguna."
      ],
      4: [
        "計画書は利用者や家族に説明し同意を得る書類であるため、専門用語は避け、誰にでもわかりやすい表現で書く必要があります。",
        "Rencana perawatan harus dijelaskan kepada pengguna dan keluarga untuk disetujui, sehingga wajib menggunakan bahasa mudah dan menghindari istilah teknis sulit."
      ],
      5: [
        "計画の進捗を確認し効果を評価するために、計画の作成時に必ず見直しの時期（評価日）を設定しなければなりません。",
        "Waktu peninjauan kembali (evaluasi) wajib ditentukan saat menyusun rencana untuk mengukur tingkat keberhasilan bantuan."
      ]
    },
    point: [
      "介護計画作成のルール：①ニーズに基づく目標設定、②具体的かつ非使役的な表現、③利用者・家族にわかりやすい言葉の使用、④評価時期の明記。",
      "Aturan care plan: 1. Target berdasarkan kebutuhan (needs), 2. Bahasa deskriptif non-perintah, 3. Bahasa mudah dipahami keluarga, 4. Tentukan tanggal evaluasi."
    ]
  },
  "2020-063": {
    overview: [
      [
        "介護計画の実施段階においては、計画内容を一貫して提供しつつ、利用者の反応や状態の変化を「客観的な事実」に基づいて正確に記録することが、ケアチーム内での情報共有や後の評価（見直し）を行うために重要です。",
        "Dalam tahap pelaksanaan rencana perawatan, sangat penting untuk mendokumentasikan tindakan dan reaksi pengguna secara akurat berdasarkan \"fakta objektif\" demi kelancaran berbagi informasi dalam tim dan evaluasi asuhan selanjutnya."
      ]
    ],
    choices: {
      1: [
        "介護計画は、利用者の自己決定やチームの合意に基づいて実施すべきであり、介護職個人の主観的価値観に沿って実施してはなりません。",
        "Asuhan harus dijalankan sesuai dengan keputusan mandiri pengguna dan kesepakatan tim, bukan nilai pribadi staf kaigo."
      ],
      2: [
        "介護福祉職の主観や感情を交えず、実施した具体的な事実と利用者の状態を客観的に記録することは最も適切です。",
        "Mencatat fakta konkret pelaksanaan dan kondisi pengguna secara objektif tanpa melibatkan perasaan pribadi staf adalah yang paling tepat."
      ],
      3: [
        "計画内容は、計画作成後の同意取得の時点で家族に詳しく説明すべきであり、実施の直前になって伝える対応は不適切です。",
        "Rencana perawatan harus disosialisasikan dan disetujui keluarga sejak awal setelah disusun, bukan mendadak sesaat sebelum tindakan."
      ],
      4: [
        "他職種との経過報告や連携は目標達成後に限らず、実施期間中も状態変化に応じて速やかに随時共有されるべきです。",
        "Laporan perkembangan dan kolaborasi dengan profesi lain dilakukan secara berkala sesuai kebutuhan selama asuhan berjalan, tidak menunggu target selesai."
      ],
      5: [
        "介護は利用者の満足や生活改善が根本にあるため、単なる目標達成のみを優先し、利用者の満足度や不快感を無視した実施は不適切です。",
        "Asuhan berpusat pada kepuasan dan kesejahteraan pengguna; mendahulukan target formal dengan mengabaikan kepuasan pengguna tidak dibenarkan."
      ]
    },
    point: [
      "計画の実施と記録：ケアの実績記録は「客観的な記述（事実・発言・数値）」に徹し、介護職の「主観的意見・推測」と明確に区別します。",
      "Pelaksanaan & pencatatan: Catatan asuhan harus objektif (berisi fakta nyata, ucapan langsung, data angka) dan terpisah dari opini/dugaan staf."
    ]
  },
  "2020-064": {
    overview: [
      [
        "Cさんは在宅復帰を目標に入所していましたが、歩行訓練の難航から意欲を失い、ベッドで寝て過ごすことが増え、尿失禁が新たに出現するなど状態に著しい変化（悪化）がみられます。このため、介護過程としては、現在の心身状況や精神的落胆の背景を正しく把握するために、「再アセスメント」を行い、生活課題を抽出し直すことが先決です。",
        "Cさん masuk fasilitas untuk bisa kembali ke rumah, tetapi mengalami penurunan semangat akibat hambatan latihan jalan, lebih banyak berbaring, dan mulai mengompol. Karena kondisi fisiknya berubah drastis, langkah pertama yang tepat adalah melakukan \"re-assessment\" untuk memetakan masalah hidup yang baru."
      ]
    ],
    choices: {
      1: [
        "音信不通の長女からの情報収集を試みることは困難であり、また現在のCさんの急激な状態変化に対する直接の対応として優先度が低いです。",
        "Mencari informasi dari putri sulung yang hilang kontak sulit dilakukan dan bukan prioritas utama untuk perubahan mendadak saat ini."
      ],
      2: [
        "Cさんの心身の意欲低下と尿失禁などの新たな変化に対し、現状を再アセスメントして何が阻害要因になっているかを明らかにし、課題を抽出し直すことは最も適切です。",
        "Melakukan asesmen ulang atas kondisi fisik-mental Cさん saat ini untuk menemukan faktor penghambat dan merumuskan masalah baru adalah yang paling tepat."
      ],
      3: [
        "在宅復帰に向けたリハビリの意欲を失っている現在の状況で、自宅に戻った後の計画を慌てて立てることは順序として不適切です。",
        "Menyusun rencana pascapulang saat Cさん sendiri kehilangan semangat pemulihan dan enggan berlatih adalah langkah yang tidak berurutan."
      ],
      4: [
        "尿失禁はCさんの活動性低下や精神的落胆から生じている二次的症状の可能性もあり、原因を特定せずに尿失禁対策のみを最優先するのは適切ではありません。",
        "Inkontinensia urine mungkin efek sekunder dari depresi mental; memprioritaskan penanganan mengompol tanpa mencari akar masalah secara luas tidaklah tepat."
      ],
      5: [
        "介護計画の評価は、理学療法士のみが行うのではなく、介護福祉職を含むケアチーム全体がそれぞれの専門的観点から行います。",
        "Evaluasi rencana perawatan dilakukan bersama oleh seluruh tim asuhan (kaigo, PT, dll), tidak diserahkan hanya kepada terapis fisik."
      ]
    },
    point: [
      "状況変化時の介護過程の展開：利用者に大きな状態変化（活動性低下、新たな随伴症状等）が生じた場合は、計画の変更に向けて「再アセスメント」を行います。",
      "Prosedur perubahan kondisi: Jika pengguna mengalami perubahan kondisi/gejala baru yang memengaruhi asuhan, lakukan re-assessment untuk merevisi care plan."
    ]
  },
  "2020-065": {
    overview: [
      [
        "Cさんは歩行状態の改善に悩み、「車いすになったらどうしよう」と不安を抱いて閉じこもっています。在宅復帰（長期目標）に向けた段階的なステップである「短期目標」としては、無理に歩行訓練を強いるのではなく、まずは居室の外に出て他者と関わり、活動性と自信を取り戻す現実的な目標が適切です。",
        "Cさん cemas akan lumpuh/kursi roda dan menarik diri di kamar. Sebagai target jangka pendek (langkah awal menuju target jangka panjang pulang ke rumah), hindari memaksa latihan fisik berat. Target terbaik adalah membantunya keluar kamar dan ikut rekreasi untuk mengembalikan semangat sosialnya."
      ]
    ],
    choices: {
      1: [
        "車いすになることを極度に恐れているCさんに対し、車いすの利用を前提とした目標を設定することは、絶望感を強めるため不適切です。",
        "Menetapkan target penggunaan kursi roda saat Cさん sangat takut mengalami kelumpuhan justru menambah beban psikologisnya."
      ],
      2: [
        "ベッドで安静に過ごすことを目標に設定することは、廃用症候群（身体機能のさらなる低下）を助長するため、自立支援に反し不適切です。",
        "Menjadikan tirah baring di kamar sebagai target memicu atrofi otot karena tubuh tidak aktif (sindrom disuse), bertentangan dengan kemandirian."
      ],
      3: [
        "遠方に住む次女との同居は家族間の私的な事柄であり、施設でのリハビリテーション活動の直接の短期目標としては不適切です。",
        "Tinggal bersama anak perempuan kedua adalah masalah internal keluarga dan tidak bisa menjadi target jangka pendek kegiatan rehabilitasi."
      ],
      4: [
        "歩行訓練に意欲を失っている現在のCさんに、「意欲的な訓練」を求めるのは本人の精神的プレッシャーを強め、かえって心を閉ざす原因になるため不適切です。",
        "Menuntut latihan jalan lebih giat saat mental Cさん runtuh akan memicu kecemasan mendalam dan membuat ia semakin menarik diri."
      ],
      5: [
        "「居室を出てレクリエーションに参加する」ことは、気分転換を図り廃用を防ぐための段階的な目標として現実的かつ最も適切です。",
        "Keluar dari kamar tidur dan berpartisipasi dalam rekreasi adalah target jangka pendek yang sangat realistis untuk melatih gerak dan mentalnya."
      ]
    },
    point: [
      "短期目標の設定手法：長期目標（自宅に戻る）の達成に向け、本人の心理的抵抗や負担が少なく、段階的にクリアできる「具体的かつ達成可能な行動目標」を設定します。",
      "Menyusun target jangka pendek: Harus berupa target perilaku yang spesifik dan dapat dicapai (achievable) tanpa memberikan tekanan mental berlebih bagi pengguna."
    ]
  },
  "2020-066": {
    overview: [
      [
        "Dさんは元高校の体育教師で野球部監督をしており、テレビで高校野球の試合を見たことで「生徒を全国大会に連れて行けなかったのは自分の責任だ」という過去の後悔や責任感が呼び起こされています。この強い感情の想起（エピソード記憶）から、「今すぐ（甲子園や練習に）行かなければならない」と考え、体操の指導という現実の役割を断ったと解釈できます。",
        "Dさん adalah mantan guru olahraga dan pelatih klub baseball. Menonton turnamen baseball di TV memicu memori masa lalu (episodic memory) dan rasa bersalah karena gagal membawa siswanya ke kejuaraan nasional. Hal ini memicu keyakinan kuat bahwa ia \"harus pergi sekarang\" untuk mengurus siswanya, sehingga ia menolak memimpin senam."
      ]
    ],
    choices: {
      1: [
        "介護福祉職に体操の指導を依頼されたこと自体に不快感があったのではなく、過去の野球の記憶に意識がとらわれていることが原因です。",
        "Penolakan bukan disebabkan karena ia tidak suka diajak oleh staf kaigo, melainkan karena pikirannya terikat pada memori baseball."
      ],
      2: [
        "「生徒の責任」や「行かなければ」という発言は野球部監督としての役割に紐づいており、妻や自宅への帰宅願望が原因である可能性は低いです。",
        "Ucapannya terikat kuat dengan perannya sebagai pelatih, bukan keinginan pulang menemui istrinya."
      ],
      3: [
        "高校野球のテレビ中継を見たことで、当時の監督としての責任感や感情が強く呼び起こされ、体操指導よりもそちらへ行かねばという強い衝動が生じたと考えられ、最も適切です。",
        "Menonton turnamen baseball SMA di TV membangkitkan ingatan emosional masa lalu, memicu dorongan kuat bahwa ia harus pergi mengurus siswanya."
      ],
      4: [
        "事例において「起居動作に問題はない」と記載されており、身体的な不安定さが原因で体操指導を断ったとは言えません。",
        "Dalam kasus tertulis \"gerakan fisik tidak bermasalah\", sehingga penolakan bukan disebabkan masalah fisik tidak stabil saat berdiri."
      ],
      5: [
        "Dさんは「部活動の監督（全国大会への責任）」について述べており、一般の「体育の授業」を行おうとして断ったとは解釈しにくいです。",
        "Dさん membicarakan kejuaraan nasional klub baseball, bukan dorongan ingin mengajar mata pelajaran olahraga biasa."
      ]
    },
    point: [
      "認知症の行動特徴：過去のアイデンティティ（職業など）に深く関わる外的刺激（テレビ等）がきっかけとなり、当時の強い責任感や未解決の葛藤がよみがえり、現実の行動（焦燥・拒絶等）に影響を及ぼすことがあります。",
      "Karakteristik perilaku demensia: Stimulus luar (seperti acara TV) yang berhubungan erat dengan identitas masa lalu (pekerjaan) dapat membangkitkan emosi/konflik masa lalu dan memengaruhi perilakunya saat ini."
    ]
  },
  "2020-067": {
    overview: [
      [
        "Dさんは他の参加者から体操の順番の間違いを指摘されたことでプライドを傷つけられ、指導する自信を失ってしまいました。しかし、時間になると遠くから見ていることから、「体操の指導を行いたい」という内発的欲求は残っています。再び役割を担うためには、失われた「指導者としての自信」を回復させることが優先的な課題です。",
        "Dさん kehilangan motivasi memimpin senam karena harga dirinya terluka saat dikoreksi oleh peserta lain. Namun, ia tetap memandang dari jauh saat waktu senam, menunjukkan ia masih berhasrat memimpin. Tugas utama staf kaigo adalah membantu memulihkan rasa percaya dirinya."
      ]
    ],
    choices: {
      1: [
        "体操を遠くから眺めている様子から、体操に対する関心自体は失われていないため、関心を取り戻すことは優先的課題ではありません。",
        "Dさん masih memandang senam dari kejauhan, sehingga minat/perhatiannya pada senam sebenarnya tidak hilang."
      ],
      2: [
        "体操の内容を変更することは、Dさんの「間違えて自信を失った」という心理的傷つきの直接の解決にはなりません。",
        "Mengubah gerakan senam tidak menyelesaikan masalah utama luka psikologis hilangnya percaya diri Dさん."
      ],
      3: [
        "指摘により傷ついた「体操を指導する自信」を回復させるアプローチ（Dさんの指導の良い部分を褒める、個別に肯定する等）が最も優先すべき課題であり、最も適切です。",
        "Memulihkan kepercayaan diri Dさん dalam memimpin senam (dengan memuji/memberikan penguatan positif) adalah prioritas utama yang paling tepat."
      ],
      4: [
        "正しい順番を強引に学ばせようとすることは、Dさんの間違いを強調することになり、元教師としてのプライドをさらに傷つけるため不適切です。",
        "Memaksa Dさん menghafal urutan gerakan yang benar justru menegaskan kesalahannya dan melukai harga diri mantan guru olahraga tersebut."
      ],
      5: [
        "指摘した参加者に謝らせることや、Dさんに謝らせることは、参加者同士の対立を生む危険があり、適切な課題ではありません。",
        "Memaksa meminta maaf hanya akan meningkatkan ketegangan sosial di antara sesama pengguna layanan."
      ]
    },
    point: [
      "役割支援とエンパワメント：役割活動で失敗体験が生じた場合は、非難ややり直しを強いるのではなく、本人の良い点に焦点を当てて肯定的な評価を行い、自信（自己効力感）を回復させます。",
      "Prinsip asuhan peran (role support): Jika terjadi kegagalan saat menjalankan peran, berikan umpan balik positif atas kelebihannya untuk memulihkan rasa percaya diri (self-efficacy)."
    ]
  },
  "2020-068": {
    overview: [
      [
        "Eさんは脳梗塞後の左片麻痺がありリハビリ中です。「料理は苦手」「収穫は楽しい、野菜を配るとみんな喜ぶ」と意欲的に語る一方で、「夫には家事に専念しなさいと言われている…」とうつむいて発言しています。この表情の変化（うつむく＝不本意・葛藤）から、夫に言われた家事よりも、やりがいを感じる「農業（野菜の収穫や近所への配布）」に関わっていきたいという強い思いが読み取れます。",
        "Eさん yang menderita hemiplegia kiri mengaku tidak suka memasak, tetapi menceritakan panen sayur dan membagikannya ke tetangga dengan gembira. Ia menunduk saat menyebut suaminya meminta fokus mengurus rumah. Hal ini menunjukkan ia terpaksa mengalah pada keinginan suami, padahal ia sangat ingin bertani."
      ]
    ],
    choices: {
      1: [
        "楽しかった農業での収穫体験や周囲が喜んでくれたやりがいを生き生きと語っていることから、農業に関わっていきたいという思いが最も適切であり、正解です。",
        "Menceritakan panen sayur secara antusias menunjukkan keinginan kuat untuk tetap terlibat dalam aktivitas pertanian, sehingga benar."
      ],
      2: [
        "「夫に家事に専念しなさいと言われている」と語る際はうつむいており、これは本人の心からの希望ではなく、夫の要望による葛藤（妥協）を示しています。",
        "Ia menunduk saat menyebut suaminya menyuruh fokus pada urusan rumah tangga, menandakan itu bukan keinginannya sendiri."
      ],
      3: [
        "事例中に農業の後継者の育成に関して関心を持っているという記述や発言はありません。",
        "Tidak ada pernyataan atau data yang menyebutkan ia tertarik membina penerus pertanian."
      ],
      4: [
        "野菜の収穫や配布といった能動的な活動に楽しさを見出しており、家でのんびりしたいという隠れた思いとは考えにくいです。",
        "Keinginannya aktif bertani bertolak belakang dengan keinginan hanya bermalas-malasan di rumah."
      ],
      5: [
        "Eさんは「料理は苦手なの」と明確に語っており、料理への自信をつけたいという願いを持っているとは解釈できません。",
        "Eさん telah menegaskan bahwa ia tidak suka memasak, sehingga ia tidak berniat membangun percaya diri dalam memasak."
      ]
    },
    point: [
      "潜在ニーズの把握：利用者の発言だけでなく、「うつむく」「生き生きと話す」などの非言語的表現や表情の変化から、本人の本当の欲求（ニーズ）と家族の要望との間の葛藤をアセスメントします。",
      "Menganalisis Needs tersembunyi: Amati ekspresi nonverbal (seperti menunduk vs antusias) untuk mendeteksi keinginan sejati pengguna di balik konflik dengan keluarga."
    ]
  },
  "2020-069": {
    overview: [
      [
        "社会的参照（ social referencing ）とは、乳幼児（生後10か月頃〜）が、新規で曖昧な状況（見知らぬ人との遭遇など）において、自分がどう行動すべきかを判断するために、身近で信頼できる他者（親など）の表情や態度を手がかりにして自分の情動や行動を決定する現象です。",
        "Social Referencing (社会的参照) adalah fenomena perkembangan anak (mulai usia 10 bulan) di mana dalam situasi baru/meragukan (bertemu orang asing), ia membaca ekspresi atau reaksi orang tua yang dipercayai untuk menentukan perilakunya sendiri."
      ]
    ],
    choices: {
      1: [
        "3か月微笑は、生後3か月頃の乳児が、あやしてくれる人の顔などに対して見せる社会的微笑（生理的ではない笑い）であり、1歳3か月の本事例には該当しません。",
        "Senyum 3 bulan (senyum sosial) adalah senyuman spontan bayi saat diajak interaksi pada usia 3 bulan, tidak cocok untuk usia 1 tahun 3 bulan."
      ],
      2: [
        "Aちゃんが父親と見知らぬ友人の顔を交互に見比べ、父親の笑顔を見て緊張を解き、最後に笑顔を見せた行動は「社会的参照」の定義に完全に一致し、正解です。",
        "Tindakan Aちゃん memandang wajah ayah dan temannya bergantian untuk menilai keamanan situasi dari ekspresi tersenyum ayahnya adalah contoh nyata Social Referencing."
      ],
      3: [
        "クーイングは、乳児（生後2〜3か月頃）が発する「あー」「うー」といった母音中心の快感情を示す発声であり、本事例の対人コミュニケーション行動とは異なります。",
        "Cooing adalah suara vokal lembut (seperti aa/uu) yang dikeluarkan bayi usia muda saat merasa nyaman."
      ],
      4: [
        "自己中心性は、ピアジェの発達段階理論における前操作期（2〜7歳頃）の幼児の特徴で、他者の視点に立って物事を考えられない認知傾向のことです。",
        "Egocentrism adalah keterbatasan kognitif anak usia bermain (2-7 tahun) untuk memahami sudut pandang orang lain."
      ],
      5: [
        "二項関係は、乳児と「母親（大人）」または乳児と「おもちゃ（物）」などの1対1の関わりを指します（社会的参照は、乳児・親・対象物の3者による「三項関係」の発達に基づきます）。",
        "Hubungan diadik (二項関係) melibatkan interaksi satu lawan satu (bayi-ibu), sedangkan rujukan sosial melibatkan hubungan triadik (bayi-ibu-orang asing)."
      ]
    },
    point: [
      "社会的参照：赤ちゃんが不安な状況で親の顔（表情）を見て「これをして大丈夫か」と判断し、安心する心理的行動です。",
      "Social Referencing: Reaksi psikologis bayi yang membaca sinyal emosi orang tua saat menghadapi hal baru untuk memastikan keamanannya."
    ]
  },
  "2020-070": {
    overview: [
      [
        "日本の高齢者福祉や雇用に関する法制度では、それぞれの法律の政策目的（健康増進、虐待防止、雇用、交通安全など）に応じて、対象となる「高齢者」の年齢規定（定義）がそれぞれ異なって定められています。",
        "Dalam sistem hukum Jepang, batasan usia minimum bagi kelompok \"lansia\" (高齢者) didefinisikan secara berbeda pada masing-masing undang-undang tergantung tujuan kebijakannya (seperti ketenagakerjaan, kesehatan, keselamatan berkendara, dll)."
      ]
    ],
    choices: {
      1: [
        "高年齢者雇用安定法（高年齢者等の雇用の安定等に関する法律）において、高年齢者の定義は「55歳以上」とされており不適切です。",
        "Dalam undang-undang kesempatan kerja lansia, istilah lansia kerja (高年齢者) didefinisikan sebagai usia 55 tahun ke atas."
      ],
      2: [
        "高齢者虐待防止法（高齢者虐待の防止、高齢者の養護者に対する支援等に関する法律）において、高齢者は「65歳以上」と定義されており、正しい記述です。",
        "Undang-Undang Pencegahan Kekerasan Lansia menetapkan bahwa lansia yang dilindungi adalah berusia 65 tahun ke atas, sehingga benar."
      ],
      3: [
        "高齢者の医療の確保に関する法律において、後期高齢者は「75歳以上」と規定されています（65歳以上75歳未満は前期高齢者）。",
        "Dalam undang-undang kesehatan lansia, kelompok lansia tahap akhir (後期高齢者) didefinisikan berusia 75 tahun ke atas."
      ],
      4: [
        "道路交通法において、高齢者講習や免許更新時の適性検査等の対象となる高齢運転者は、原則として「70歳以上（または75歳以上）」とされており、60歳以上ではありません。",
        "Dalam undang-undang lalu lintas, usia pengemudi lansia yang wajib mengikuti penyuluhan khusus saat perpanjangan SIM adalah 70 tahun ke atas."
      ],
      5: [
        "老人福祉法における福祉サービスの対象となる高齢者は、原則として「65歳以上」と規定されています。55歳以上ではありません。",
        "Undang-Undang Kesejahteraan Lansia menetapkan usia pelayanan lansia secara umum adalah 65 tahun ke atas."
      ]
    },
    point: [
      "法律上の高齢者の定義：①65歳以上＝介護保険法、老人福祉法、高齢者虐待防止法、②75歳以上＝後期高齢者（高齢者医療確保法）、③55歳以上＝高年齢者（高年齢者雇用安定法）。",
      "Rangkuman usia lansia secara hukum: 1. Usia 65+ = asuransi kaigo, kesejahteraan lansia, cegah kekerasan; 2. Usia 75+ = late-stage medis; 3. Usia 55+ = ketenagakerjaan lansia."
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

if (updated !== Object.keys(content).length) {
  throw new Error(`Expected to update ${Object.keys(content).length} questions, updated ${updated}`);
}

fs.writeFileSync(file, `${JSON.stringify(questions, null, 2)}\n`);
console.log(`Updated ${updated} questions for 2020 batch 061-070.`);
