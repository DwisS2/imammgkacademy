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
  "2020-021": {
    overview: [
      [
        "白書によれば、高齢者の家庭内事故の発生場所として最も高いのは「居室（居間や寝室等）」であり、全体の半数近くを占めています。",
        "Menurut White Paper Lansia 2018, lokasi kecelakaan rumah tangga lansia tertinggi di dalam rumah adalah 'Ruang Keluarga/Kamar Tidur' (居室), mencakup hampir setengah dari keseluruhan kasus."
      ]
    ],
    choices: {
      1: [
        "階段は転落等の危険がありますが、最も事故が多い場所ではありません。",
        "Tangga memiliki risiko jatuh, tetapi bukan merupakan lokasi kecelakaan terbanyak."
      ],
      2: [
        "台所・食堂は火傷や転倒の恐れがありますが、発生割合は居室より低いです。",
        "Dapur/ruang makan memiliki risiko luka bakar dan jatuh, tetapi tingkat kejadiannya lebih rendah dibanding ruang keluarga/kamar."
      ],
      3: [
        "風呂場はヒートショックや溺水の危険がありますが、居室の方が過ごす時間が長いため発生件数は居室が最多です。",
        "Kamar mandi berisiko sengatan suhu (heat shock) dan tenggelam, tetapi karena lansia menghabiskan waktu lebih lama di kamar/ruang keluarga, jumlah kasus di kamar/ruang keluarga adalah yang terbanyak."
      ],
      4: [
        "トイレも転倒や排泄時のいきみによる事故がありますが、最多の発生場所ではありません。",
        "Toilet juga memiliki risiko jatuh atau kecelakaan saat mengejan, tetapi bukan lokasi kejadian terbanyak."
      ],
      5: [
        "居室（リビング、和室、寝室等）は高齢者が一日のうちで最も長い時間を過ごす場所であるため、家庭内事故の発生割合が最も高くなります。",
        "Ruang Keluarga/Kamar Tidur (living room, tatami room, kamar tidur, dll) adalah tempat lansia menghabiskan waktu terlama dalam sehari, sehingga menempati persentase kejadian kecelakaan rumah tangga tertinggi."
      ]
    },
    point: [
      "高齢者の家庭内事故：最多の発生場所は「居室」で、風呂場や階段よりも日常生活を送る時間が長い場所が該当します。",
      "Kecelakaan rumah tangga lansia: Lokasi terbanyak adalah 'Kamar/Ruang Keluarga' karena waktu menetap harian paling lama di sana."
    ]
  },
  "2020-022": {
    overview: [
      [
        "グループホームでのケアは、認知症の利用者がなじみのある地域や人、店との関係（関係性の継続）を保ちながら、家庭的で安定した環境で暮らすことを支援します。",
        "Asuhan di group home mendukung lansia dengan demensia agar dapat hidup dalam lingkungan yang akrab dan bernuansa keluarga, sambil tetap mempertahankan hubungan dengan wilayah, orang, dan toko yang biasa mereka datangi (kelanjutan relasi)."
      ]
    ],
    choices: {
      1: [
        "新しいニュースを覚えることを強いるのは、記憶障害がある認知症の人にストレスや不安を与えるため適切ではありません。",
        "Memaksa mengingat berita baru tidak tepat karena menimbulkan stres dan kecemasan bagi lansia demensia dengan gangguan ingatan."
      ],
      2: [
        "一律の同じ日課で過ごさせることは、利用者の個別性や尊厳を無視した管理的な対応です。",
        "Memaksa menjalani rutinitas yang seragam mengabaikan individualitas dan martabat pengguna layanan."
      ],
      3: [
        "過去の状態の把握も大切ですが、現在の身体的・精神的な状態（強みや課題）をリアルタイムで把握することがケアの最優先です。",
        "Memahami kondisi masa lalu memang penting, tetapi memahami kondisi fisik-mental saat ini adalah prioritas utama asuhan."
      ],
      4: [
        "これまで親しんできたなじみの人や近所の商店等との関係を継続することは、社会とのつながりと見当識を維持するために極めて適切です。",
        "Mempertahankan hubungan dengan orang dan toko yang sudah akrab sangat tepat untuk menjaga orientasi realitas dan koneksi sosial."
      ],
      5: [
        "歩行能力がある人に対して、慣れるまでという理由で車いす使用を勧めることは、残存能力の低下（廃用症候群）を招くため不適切です。",
        "Menyarankan kursi roda bagi lansia yang masih bisa berjalan akan memicu penurunan fungsi tubuh karena tidak digunakan (sindrom disuse)."
      ]
    },
    point: [
      "グループホームケアの基本原則は「なじみの関係の継続」「個別化」「家庭的な環境」です。",
      "Prinsip dasar asuhan group home: Kelanjutan hubungan akrab, asuhan individual, dan lingkungan bernuansa keluarga."
    ]
  },
  "2020-023": {
    overview: [
      [
        "サービス提供責任者（サ責）は、訪問介護（ホームヘルプ）におけるサービス管理の専門職で、具体的な援助内容を記載した「訪問介護計画書」の作成やヘルパーの指導を行います。",
        "Penanggung Jawab Penyediaan Layanan (Service Provision Manager / Saseki) adalah tenaga profesional manajemen layanan kunjungan (Home Help). Tugas utamanya adalah menyusun 'Rencana Layanan Kunjungan' (訪問介護計画書) yang memuat target dan isi bantuan secara konkret, serta mengarahkan helper."
      ]
    ],
    choices: {
      1: [
        "居宅サービス計画書（ケアプラン）を作成するのは、居宅介護支援事業所の介護支援専門員（ケアマネジャー）の役割です。",
        "Menyusun Rencana Layanan Perawatan di Rumah (Care Plan umum) adalah peran Care Manager."
      ],
      2: [
        "具体的な援助目標および援助内容を定めた「訪問介護計画書」を作成することは、サービス提供責任者の代表的な法定業務です。",
        "Menyusun Rencana Layanan Kunjungan yang memuat target dan isi bantuan konkret adalah tugas resmi Saseki."
      ],
      3: [
        "他事業所との調整や全体的なコーディネートを行うのは、ケアマネジャーの役割です。",
        "Melakukan koordinasi dan penyesuaian layanan dengan penyedia jasa lain adalah tugas Care Manager."
      ],
      4: [
        "判断能力が十分でない人の日常的な金銭管理は、日常生活自立支援事業や成年後見制度の役割であり、サ責の業務外です。",
        "Pengelolaan uang harian bagi orang dengan kemampuan keputusan rendah merupakan tugas Program Dukungan Hidup Mandiri Harian atau Wali Dewasa, bukan tugas Saseki."
      ],
      5: [
        "サービス担当者会議を召集・開催するのは、ケアマネジャーの役割です（サ責は参加者として出席します）。",
        "Mengundang dan memimpin Rapat Koordinasi Layanan adalah tugas Care Manager; Saseki hadir sebagai peserta."
      ]
    },
    point: [
      "サ責（サービス提供責任者）の固有業務は「訪問介護計画書の作成」と「ヘルパーの指導・管理」です。",
      "Tugas spesifik Saseki: Menyusun Rencana Layanan Kunjungan (訪問介護計画書) dan membimbing/mengelola helper."
    ]
  },
  "2020-024": {
    overview: [
      [
        "多職種連携（チームアプローチ）では、医師、看護師、リハビリ職、介護職、ケアマネジャーなどがフラットな関係で情報を共有し、利用者中心の課題解決に向けて取り組みます。",
        "Kolaborasi lintas profesi (pendekatan tim) terwujud saat dokter, perawat, terapis rehabilitasi, staf perawat (kaigo), dan Care Manager berkedudukan setara dalam membagikan informasi untuk menyelesaikan masalah dengan berpusat pada pengguna."
      ]
    ],
    choices: {
      1: [
        "連携の中心は医師だけではなく、利用者本人および家族です。主従関係ではなく平等の連携です。",
        "Pusat kolaborasi bukan hanya dokter, melainkan pengguna dan keluarga. Hubungannya bersifat setara, bukan atasan-bawahan."
      ],
      2: [
        "地域での生活を支えるため、民生委員やボランティア、近隣住民等のインフォーマル資源もチームの大切な構成員です。",
        "Untuk mendukung kehidupan di komunitas, komisioner kesejahteraan, relawan, dan tetangga (sumber informal) adalah anggota tim yang penting."
      ],
      3: [
        "体調不良時に受診させるだけでなく、日頃から生活情報や体調の変化を共有し、予防と早期対応につなげることが連携の本質です。",
        "Kolaborasi bukan sekadar merujuk ke RS saat sakit, tetapi membagikan informasi harian dan perubahan fisik untuk pencegahan serta penanganan dini."
      ],
      4: [
        "多職種連携によるケアプランは、要介護度の改善のみを目的とするのではなく、利用者が望むその人らしい生活の実現を目指します。",
        "Care Plan lintas profesi tidak hanya bertujuan menaikkan kemandirian fisik, tetapi mendukung kehidupan yang diinginkan pengguna."
      ],
      5: [
        "利用者のケアの方向性に関する情報や目標を共有し、チーム全体で課題の解決に取り組む記述は、連携のあり方として最も適切です。",
        "Membagikan arah asuhan dan informasi, serta bekerja bersama dalam tim untuk menyelesaikan masalah pengguna adalah bentuk kolaborasi yang paling tepat."
      ]
    },
    point: [
      "多職種連携の基本：利用者中心、フラットな情報共有、共通目標に向けたアプローチです。",
      "Dasar kolaborasi lintas profesi: berpusat pada pengguna, berbagi informasi secara setara, dan bekerja sama menuju target yang sama (termasuk sumber informal)."
    ]
  },
  "2020-025": {
    overview: [
      [
        "介護福祉職の倫理には、自己決定の尊重、プライバシーの保護（守秘義務）、身体拘束の禁止、専門性の維持などがあります。",
        "Etika profesi kaigo meliputi penghormatan keputusan mandiri, perlindungan privasi (kewajiban menjaga rahasia), larangan pembatasan fisik, dan pemeliharaan keahlian profesional."
      ]
    ],
    choices: {
      1: [
        "介護技術や安全性を欠いたまま要望を最優先することは、利用者を事故の危険に晒すため不適切です。",
        "Mengutamakan keinginan pengguna tanpa keahlian dan keamanan asuhan akan membahayakan pengguna, sehingga tidak tepat."
      ],
      2: [
        "喀痰吸引等の特定の医療的ケアを除き、介護福祉職が指示なく一般の医行為を行うことは法律で禁じられています。",
        "Staf kaigo dilarang melakukan tindakan medis umum secara hukum, kecuali tindakan medis tertentu yang sah (seperti sedot dahak)."
      ],
      3: [
        "個人情報を扱う際、利用者に目的等を説明し同意を得ることは、プライバシー保護と倫理の観点から最も適切です。",
        "Menjelaskan tujuan penggunaan data pribadi dan meminta persetujuan pengguna sangat tepat dari sisi perlindungan privasi dan etika (kewajiban menjaga rahasia)."
      ],
      4: [
        "暴力を理由に部屋に閉じ込めることは、不当な身体拘束に当たり、倫理的にも法的にも不適切です。",
        "Mengurung pengguna di kamar dengan alasan melakukan kekerasan termasuk pembatasan fisik yang tidak sah dan melanggar hukum serta etika."
      ],
      5: [
        "他の利用者や訪問者が往来する廊下で職員間の個人情報に関わる打合せを行うことは、プライバシー漏洩のリスクがあり不適切です。",
        "Mengadakan rapat koordinasi tentang informasi pribadi pengguna di koridor tempat lalu lalang orang berisiko membocorkan privasi, sehingga tidak tepat."
      ]
    },
    point: [
      "個人情報の取扱い：利用者のプライバシーを保護し、使用前に十分な説明と同意を得ます。",
      "Penanganan data pribadi: Lindungi privasi pengguna, berikan penjelasan yang cukup, dan minta persetujuan sebelum menggunakannya."
    ]
  },
  "2020-026": {
    overview: [
      [
        "MRSA（メチシリン耐性黄色ブドウ球菌）は、接触感染が主な感染経路です。",
        "MRSA (Methicillin-Resistant Staphylococcus Aureus) menular terutama melalui kontak fisik."
      ],
      [
        "発症していない保菌者に対して過度な隔離や制限は行わず、手洗い、手袋やガウンの着用といった接触感染予防策を適切に実施します。",
        "Bagi pembawa bakteri (carrier) yang tidak menunjukkan gejala sakit, tidak perlu diisolasi secara ketat; yang terpenting adalah menerapkan tindakan pencegahan infeksi kontak dengan tepat."
      ]
    ],
    choices: {
      1: [
        "全員の検査を行う必要はありません。感染症の発症が疑われる場合を除き、一律の保菌検査は不要です。",
        "Tidak perlu memeriksa seluruh penghuni fasilitas kecuali jika dicurigai ada penyebaran gejala infeksi aktif."
      ],
      2: [
        "MRSAは接触感染で広がるため、手洗いや共用部分の消毒等の接触感染予防策を実施することが最も適切です。",
        "Karena MRSA menular melalui kontak, menerapkan tindakan pencegahan infeksi kontak (接触感染予防策) adalah respons yang paling tepat."
      ],
      3: [
        "健康状態に問題がなければ、保菌していることのみを理由に活動参加を制限することは不適切です。",
        "Tidak tepat membatasi partisipasi kegiatan hobi/rekreasi hanya karena ia adalah carrier, selama kondisi fisiknya sehat."
      ],
      4: [
        "他の入所者への感染防止のため、入浴は最初ではなく最後にする、または個別浴槽を使用するなどの配慮をします。",
        "Untuk mencegah penularan ke penghuni lain, mandi dilakukan di urutan terakhir, bukan pertama, atau menggunakan bak mandi terpisah."
      ],
      5: [
        "MRSAには、アルコールや塩素系消毒薬など通常の消毒薬が有効です。無効ではありません。",
        "Cairan disinfektan umum seperti alkohol medis tetap efektif untuk membasmi bakteri MRSA."
      ]
    },
    point: [
      "MRSA感染対策：主な経路は接触感染です。接触感染予防策（手洗い・手袋等）を行い、過度な制限は避けます。",
      "Penanganan MRSA: Rute utama adalah infeksi kontak. Terapkan pencegahan kontak (cuci tangan/sarung tangan) dan hindari pembatasan sosial berlebihan."
    ]
  },
  "2020-027": {
    overview: [
      [
        "直面化（Confrontation）はカウンセリング技法の一つで、利用者の言葉と行動の間にある矛盾や食い違いを指摘し、本人がそれに気づき向き合えるように促す技法です。",
        "Konfrontasi (Direct Confrontation / 直面化) adalah salah satu teknik konseling untuk menunjukkan ketidaksesuaian atau kontradiksi antara kata-kata yang diucapkan dengan tindakan/sikap yang ditunjukkan pengguna layanan agar ia dapat menyadarinya."
      ]
    ],
    choices: {
      1: [
        "利用者の話す言葉と実際の行動や感情に矛盾やズレがあるとき、それを優しく的確に指摘することが直面化の定義に合致します。",
        "Menunjukkan kontradiksi antara perasaan/kata-kata dengan tindakan nyata pengguna sesuai dengan definisi teknik konfrontasi."
      ],
      2: [
        "うなずきやあいづちを用いるのは、コミュニケーションにおける傾聴や受容の技法です。",
        "Mengangguk dan memberi respons lisan singkat adalah teknik mendengarkan aktif (傾聴) dan penerimaan (受容)."
      ],
      3: [
        "要約して整理して伝えるのは、要約の技法です。",
        "Merangkum dan menyampaikan kembali isi pembicaraan secara teratur adalah teknik merangkum."
      ],
      4: [
        "別の言葉を使って返すのは、言い換えや感情の反射の技法です。",
        "Menyampaikan kembali dengan kalimat yang lebih ringkas/kata lain adalah teknik menyatakan kembali (言い換え)."
      ],
      5: [
        "はいやいいえで答えられる質問は、閉ざされた質問の技法です。",
        "Pertanyaan yang hanya memerlukan jawaban ya/tidak adalah teknik pertanyaan tertutup (閉ざされた質問)."
      ]
    },
    point: [
      "直面化＝「言葉と行動の矛盾の指摘」、うなずき＝傾聴、整理＝要約、別言＝言い換え、はい/いいえ＝閉ざされた質問です。",
      "Konfrontasi = menunjukkan kontradiksi kata & tindakan; Mengangguk = mendengar; Merangkum = menyusun; Kata lain = paraphrase; Ya/tidak = pertanyaan tertutup."
    ]
  },
  "2020-028": {
    overview: [
      [
        "意欲低下（アパシーや抑うつ等）がみられる利用者への対応では、無理に励ましたり行動を促したりする前に、なぜ意欲が低下しているのか、その背景を理解することが最優先です。",
        "Dalam menghadapi pengguna dengan motivasi rendah (seperti apati atau depresi), hal yang harus diprioritaskan sebelum mendorong atau menyemangatinya adalah memahami latar belakang fisik, mental, atau lingkungan yang memicu penurunan motivasi tersebut."
      ]
    ],
    choices: {
      1: [
        "考え方を変えるよう促すことは、精神的な負担を強めるため、優先的な初期対応としては不適切です。",
        "Mendesak untuk mengubah cara berpikir akan menambah beban mental pengguna, sehingga tidak tepat sebagai respons awal."
      ],
      2: [
        "「早く元気を出して」と励ますことは、焦りや自責の念を強め、かえって状態を悪化させることがあります。",
        "Menyemangati “ayo cepat ceria” dapat memicu rasa bersalah dan kecemasan, sehingga berisiko memperburuk kondisi."
      ],
      3: [
        "ただ自然回復を放置するだけでは、状態の悪化や孤立を見過ごすことになりかねません。",
        "Membiarkan tanpa upaya bantuan apa pun berisiko membuat kondisi memburuk dan memicu isolasi."
      ],
      4: [
        "意欲が低下している原因や背景（病気の影響、環境変化、喪失感等）をアセスメントし考慮することが最も優先されます。",
        "Mencari tahu dan mempertimbangkan latar belakang penurunan motivasi (efek obat, penyakit, perubahan lingkungan, rasa kehilangan, dll) adalah langkah awal terpenting."
      ],
      5: [
        "自己決定の機会をすべて避けることは、本人の自立と主体性を奪うため不適切です。",
        "Menghindari kesempatan memilih justru merampas kemandirian; mulailah dari pilihan-pilihan kecil yang mudah diputuskan."
      ]
    },
    point: [
      "意欲低下へのアプローチ：励ましや放置を避け、原因や背景の理解（アセスメント）を最優先します。",
      "Menghadapi motivasi rendah: Hindari mendesak, memaksa, atau mengabaikan; prioritaskan memahami penyebab/latar belakangnya."
    ]
  },
  "2020-029": {
    overview: [
      [
        "構音障害（Dysarthria）は、発声器官の麻痺等により、言葉を正しく発音できない状態です。",
        "Disartria (構音障害) adalah kesulitan mengucapkan kata secara jelas akibat kelumpuhan organ bicara (pendengaran dan pemahaman bahasa tetap normal)."
      ],
      [
        "コミュニケーションでは、聞き取れなかった部分を曖昧にせず、確認することが大切です。",
        "Komunikasi yang tepat adalah mengonfirmasi kembali bagian yang kurang terdengar tanpa berpura-pura paham."
      ]
    ],
    choices: {
      1: [
        "構音障害のある人は長い発話が負担になるため、はいやいいえで答えられる閉じられた質問は極めて有効です。",
        "Pertanyaan tertutup sangat membantu karena mengurangi beban berbicara panjang bagi penyandang disartria."
      ],
      2: [
        "聞き取れなかった部分について、曖昧にうなずくのではなく「もう一度言っていただく」ことは、正確な意思疎通のために最も適切です。",
        "Meminta maaf dan memohon pengguna menyampaikan kembali bagian yang kurang jelas didengar sangat penting demi kesepahaman yang akurat."
      ],
      3: [
        "「はっきり話して」と求めることは、麻痺のある本人に精神的苦痛とプレッシャーを与えるため不適切です。",
        "Mendesak “bicaralah yang jelas” memicu tekanan mental dan rasa frustrasi karena organ bicaranya sedang terganggu."
      ],
      4: [
        "聴覚は正常であるため、耳元で大声を出す必要はありません。",
        "Karena fungsi pendengaran umumnya normal, tidak perlu berteriak di dekat telinganya."
      ],
      5: [
        "言葉が出にくいときは、文字やカードで伝える筆談や代替コミュニケーションの活用が非常に有効です。",
        "Komunikasi tertulis (筆談) atau kartu gambar sangat efektif untuk membantu saat pengguna kesulitan memproduksi suara."
      ]
    },
    point: [
      "構音障害コミュニケーション：聴力は正常。聞き直しによる確認や、筆談、閉じられた質問の活用が有効です。",
      "Komunikasi disartria: Pendengaran normal. Lakukan konfirmasi ulang, gunakan tulisan/isyarat, dan manfaatkan pertanyaan tertutup."
    ]
  },
  "2020-030": {
    overview: [
      [
        "視覚障害のある利用者とのコミュニケーションでは、視覚情報に頼らない代わりに、聴覚（言葉や声のトーン）、触覚、嗅覚などの残存する感覚を最大限に活用します。",
        "Dalam komunikasi dengan disabilitas penglihatan, gunakan seluruh indra yang tersisa seperti pendengaran (kata-kata, nada suara), sentuhan, dan penciuman sebagai pengganti informasi visual."
      ]
    ],
    choices: {
      1: [
        "後ろから突然声をかけると驚かせてしまうため、必ず前から、または近づきながら声をかけます。",
        "Menyapa dari belakang secara tiba-tiba akan mengagetkan; sapa selalu dari depan atau sambil mendekat dengan tenang."
      ],
      2: [
        "状況を言葉で丁寧に伝えることが不可欠であり、話しかけることを最小限にする対応は不適切です。",
        "Menjelaskan situasi lewat kata-kata secara detail sangat penting; meminimalkan bicara justru membuat mereka cemas."
      ],
      3: [
        "見えない情報を補うため、音（聴覚）、肌への接触（触覚）、匂い（嗅覚）などの感覚情報を活用することは極めて適切です。",
        "Memanfaatkan indra pendengaran, sentuhan, dan penciuman sangat tepat untuk melengkapi informasi visual yang hilang."
      ],
      4: [
        "表情が見えないため、声の抑揚、強弱、スピードなどの準言語は、感情や状況を伝える重要な手がかりになります。",
        "Nada dan dinamika suara (paralanguage) sangat penting untuk menyampaikan emosi serta nuansa karena ekspresi kita tidak terlihat oleh mereka."
      ],
      5: [
        "方向を示すときは「あちら」などの指示代名詞を使わず、クロックポジションや具体的な距離で説明します。",
        "Hindari kata tunjuk arah seperti “sana”; gunakan metode arah jam (clock position) atau jarak konkret."
      ]
    },
    point: [
      "視覚障害コミュニケーション：前から声をかける、指示代名詞を避けてクロックポジションを使用する、残存感覚の活用が基本です。",
      "Dasar komunikasi disabilitas penglihatan: sapa dari depan, hindari kata tunjuk arah, gunakan clock position, dan manfaatkan indra lain."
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
console.log(`Updated ${updated} questions for 2020 batch 021-030.`);
