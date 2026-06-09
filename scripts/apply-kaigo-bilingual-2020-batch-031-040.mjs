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
  "2020-031": {
    overview: [
      [
        "自閉症で中度の知的障害があるJさんは、抽象的な言葉の理解や他者の感情の読み取りが苦手です。個室に移動した直後の最初の言葉かけとしては、短く、具体的で、安心感を与える言葉が最も適切です。",
        "Jさん yang menyandang autisme dan disabilitas intelektual tingkat sedang kesulitan memahami kata-kata abstrak dan membaca emosi orang lain. Kalimat pertama setelah membawanya ke ruang pribadi harus pendek, konkret, dan memberikan rasa aman."
      ]
    ],
    choices: {
      1: [
        "「人を叩くのは許されません」という道徳的な説明は、社会的な善悪での判断が難しいJさんにとっては抽象的で理解しにくいです。",
        "Penjelasan moral seperti \"Memukul orang tidak boleh\" bersifat abstrak dan sulit dipahami oleh Jさん yang kesulitan menilai perilakunya berdasarkan benar-salah secara sosial."
      ],
      2: [
        "「相手の気持ちを想像しましょう」は、他者の感情を読み取ることが苦手な自閉症の特性があるため、理解が困難です。",
        "\"Bayangkan perasaan orang lain\" sulit dipahami karena karakteristik autisme yang membuatnya kesulitan membaca emosi orang lain."
      ],
      3: [
        "「自分のしたことを反省しましょう」のような反省を促す抽象的な指示は、具体的な行動指針にならないため不適切です。",
        "Instruksi abstrak seperti \"Renungkan perbuatanmu\" tidak memberikan panduan tindakan konkret yang jelas bagi Jさん."
      ],
      4: [
        "「ここで話をしましょう」は、現在の状況とこれから行うことを短い言葉で具体的に伝えており、Jさんが理解しやすく最も適切です。",
        "\"Mari kita bicara di sini\" menjelaskan situasi saat ini dan tindakan yang akan dilakukan dengan kalimat pendek dan konkret, sehingga paling mudah dipahami."
      ],
      5: [
        "「なぜ叩いてしまったのですか」という理由を尋ねる質問は、興奮している状態ではうまく答えられず、混乱を招く可能性があります。",
        "Pertanyaan seperti \"Mengapa memukul?\" yang menanyakan alasan dapat membingungkan dan memicu kepanikan saat Jさん masih dalam kondisi emosional."
      ]
    },
    point: [
      "自閉症や知的障害のある利用者への対応では、抽象的な表現や感情的な叱責を避け、短く具体的な言葉で次の行動を伝えます。",
      "Dalam membimbing pengguna dengan autisme/disabilitas intelektual, hindari ungkapan abstrak dan marahan emosional. Gunakan instruksi pendek dan konkret."
    ]
  },
  "2020-032": {
    overview: [
      [
        "Jさんの家族はイライラした口調でJさんを叱っており、介護による精神的な負担や苛立ちがあることが推測されます。介護福祉職の対応としては、家族を責めたり指示したりする前に、まず家族の思いやこれまでの対応を傾聴し、理解に努めることが基本です。",
        "Keluarga Jさん memarahi dengan nada kesal, menunjukkan adanya beban mental dan kelelahan dalam mengasuh. Sikap awal staf kaigo yang tepat adalah mendengarkan dengan penuh empati keluh kesah dan cara penanganan keluarga selama ini, bukan menyalahkan atau langsung menggurui."
      ]
    ],
    choices: {
      1: [
        "叱る行為を肯定する（叱ってもよいと支持する）ことは、虐待の防止や適切な介護の観点から不適切です。",
        "Mendukung tindakan memarahi tersebut tidak tepat dari sudut pandang pencegahan kekerasan dan asuhan yang kondusif."
      ],
      2: [
        "家族の対応を「間違っている」と否定することは、家族を追い詰め、信頼関係を損ねるため不適切です。",
        "Menyalahkan langsung dengan menyebut tindakan mereka salah akan membuat keluarga defensif dan merusak hubungan saling percaya."
      ],
      3: [
        "これまでの家族の対応やJさんに対する思いを聴くことは、家族の心理的負担を和らげ、今後の支援を共に見出すために最も適切です。",
        "Mendengarkan penanganan keluarga selama ini dan perasaan mereka terhadap Jさん sangat tepat untuk meredakan beban mental serta merancang solusi bersama."
      ],
      4: [
        "家族が苛立っている状態を放置し見守るだけでは、家族の孤立やJさんへの不適切な対応が続くため不適切です。",
        "Membiarkan tanpa tindakan intervensi berisiko membiarkan penanganan emosional berlanjut dan memicu isolasi keluarga."
      ],
      5: [
        "介護福祉職の指示通りにするよう求めることは、家族の主体性を奪い、反発を招くため不適切です。",
        "Menuntut keluarga untuk selalu mematuhi instruksi staf kaigo mengabaikan kemandirian keluarga dan memicu penolakan."
      ]
    },
    point: [
      "家族支援の原則：家族の介護負担に寄り添い、まずは受容的・共感的な態度でその思いを傾聴します。",
      "Prinsip dukungan keluarga: Dekati dengan empati atas beban asuhan, mulailah dengan mendengarkan secara aktif dan menerima perasaan mereka."
    ]
  },
  "2020-033": {
    overview: [
      [
        "中等度の認知症があるKさんが「仕事が終わったので家に帰る」と荷物をまとめている場面です。認知症の行動・心理症状（BPSD）に対しては、頭ごなしに否定や制限をするのではなく、まずは挨拶などの声かけを行い、その時の本人の表情や行動の様子を注意深く観察（アセスメント）することが初期対応として最も適切です。",
        "Kさん yang memiliki demensia sedang berniat pulang karena merasa tugasnya selesai dan sedang berkemas. Dalam merespons BPSD (Gejala Perilaku dan Psikologis Demensia), hindari membantah atau membatasi secara paksa. Langkah awal adalah menyapa untuk membangun kontak sambil mengamati ekspresi dan tindakannya secara saksama."
      ]
    ],
    choices: {
      1: [
        "衣類をタンスへ戻すよう促すことは、Kさんの「帰る」という目的や行動を一方的に制止することになるため不適切です。",
        "Meminta mengembalikan pakaian ke lemari berarti membatasi secara sepihak tujuan Kさん saat itu, sehingga tidak tepat."
      ],
      2: [
        "居室から出ないようお願いすることは、身体拘束や行動制限に準じる不適切な対応です。",
        "Meminta agar tidak keluar kamar membatasi kebebasan gerak pengguna layanan secara tidak patut."
      ],
      3: [
        "入居したことを覚えているか質問することは、記憶障害を突きつけることになり、本人の自尊心を傷つけ不安を煽るため不適切です。",
        "Menanyakan apakah ia lupa tinggal di sini justru mempertegas gangguan ingatannya, melukai harga diri, dan memicu kecemasan."
      ],
      4: [
        "「ここは仕事場ではない」と現実的な事実を説明することは、Kさんの世界（現実）を否定することになり、混乱や興奮を招くため不適切です。",
        "Menjelaskan bahwa tempat ini bukan tempat kerja membantah realitas yang diyakini Kさん, yang dapat memicu kebingungan dan frustrasi."
      ],
      5: [
        "挨拶しながら表情や行動を観察することは、本人の状態や感情の背景を把握し、安心感を与える最初の対応として最も適切です。",
        "Menyapa sambil mengamati ekspresi dan perilaku adalah respons awal yang paling tepat untuk memahami kondisi emosi serta memberikan rasa tenang."
      ]
    },
    point: [
      "認知症ケアの基本：否定・説得・制限を避け、受容と観察から入ることで安心感を提供します。",
      "Dasar asuhan demensia: Hindari menyangkal, membujuk paksa, atau membatasi; awali dengan penerimaan dan pengamatan untuk membangun rasa aman."
    ]
  },
  "2020-034": {
    overview: [
      [
        "介護記録における客観的事実とは、介護福祉職の主観的な推測、意見、判断を交えず、実際に見たこと、聞いたこと（利用者の発言や行動、時間など）をありのままに記述したものです。",
        "Fakta objektif dalam catatan asuhan (kaigo) adalah pencatatan apa adanya mengenai hal yang benar-benar dilihat atau didengar (seperti ucapan langsung pengguna, waktu, dan tindakan konkret) tanpa menyertakan pendapat, dugaan, atau penilaian subjektif staf."
      ]
    ],
    choices: {
      1: [
        "16時頃という「時間」と、「仕事は終わりました。家に帰ります」という「発言（客観的な事実）」をそのまま正確に記録しており、最も適切です。",
        "Mencatat \"sekitar pukul 16.00\" dan ucapan langsung \"pekerjaan selesai, saya pulang\" merupakan pencatatan fakta objektif yang paling tepat."
      ],
      2: [
        "「自宅のことが心配になって」というのは、Kさんの内面に対する介護福祉職の「推測（主観）」であり、客観的事実ではありません。",
        "\"Khawatir tentang rumah\" adalah dugaan atau interpretasi dari staf kaigo terhadap perasaan Kさん, bukan fakta yang teramati langsung."
      ],
      3: [
        "「無断外出が心配されるため」「観察が必要と考える」は、介護福祉職の「予測」や「意見」にあたります。",
        "\"Dikhawatirkan keluar tanpa izin\" dan \"perlu diamati\" adalah penilaian risiko dan opini profesional staf, bukan fakta kejadian."
      ],
      4: [
        "「認知症が悪化し」「理解していないようだ」は、専門的な医学的診断がない段階での介護福祉職の「解釈」や「判断」です。",
        "\"Demensia memburuk\" dan \"sepertinya tidak memahami\" merupakan interpretasi subjektif sepihak, bukan fakta objektif."
      ],
      5: [
        "「帰宅願望があったが、特に問題はなかった」は、「特に問題はなかった」という大雑把な「評価」であり、具体的な行動の事実が伝わりません。",
        "\"Ada keinginan pulang tetapi tidak ada masalah\" adalah penilaian umum (evaluasi) yang bias dan tidak menggambarkan fakta secara konkret."
      ]
    },
    point: [
      "介護記録の原則：事実（誰が・いつ・どこで・何をしたか・何と言ったか）と、介護者の推測・アセスメントを明確に区別して書きます。",
      "Prinsip catatan kaigo: Bedakan dengan jelas antara fakta (siapa, kapan, di mana, tindakan, ucapan langsung) dan dugaan/penilaian subjektif staf."
    ]
  },
  "2020-035": {
    overview: [
      [
        "高齢者の一戸建て住宅における地震対策では、家具の転倒防止、ガラスの飛散防止、安全な避難経路の確保、および非常用持ち出し品の準備が重要です。自立した避難動作をサポートするための適切な助言が求められます。",
        "Persiapan menghadapi gempa di rumah pribadi/satu lantai bagi lansia berfokus pada pencegahan furnitur roboh, pecahan kaca, kepastian jalur evakuasi, dan kesiapan barang darurat agar evakuasi dapat dilakukan dengan cepat dan mandiri."
      ]
    ],
    choices: {
      1: [
        "家具にキャスターをつけると、地震の揺れによって家具が大きく移動し、避難経路を塞いだり衝突したりする危険が高まります。固定具で壁や床に固定すべきです。",
        "Memasang roda (caster) pada furnitur justru membuat furnitur mudah bergeser saat gempa, menghalangi jalan keluar, atau menabrak orang. Seharusnya furnitur dipasang mati ke dinding/lantai."
      ],
      2: [
        "書棚の上部に重い物を置くと、地震時に落下の危険が高まり、大怪我につながるため不適切です。重い物は下部に置きます。",
        "Menaruh barang berat di bagian atas rak meningkatkan risiko jatuh dan cedera parah saat gempa. Barang berat wajib ditaruh di bawah."
      ],
      3: [
        "食器棚のガラス扉を外すと、中の食器が揺れで飛び出して割れ、床に散乱して足を負傷したり避難の妨げになったりするため不適切です。飛散防止フィルムを貼る等の対策をします。",
        "Melepas pintu kaca lemari piring membuat peralatan makan mudah terlempar keluar, pecah berserakan, dan melukai kaki saat evakuasi. Sebaiknya tempelkan stiker film anti-pecah."
      ],
      4: [
        "避難経路は玄関だけでなく、勝手口や窓など複数確保しておくことが基本です。1方向のみに限定すると、そこが塞がれた際に行き止まりになります。",
        "Jalur evakuasi harus disiapkan dari beberapa arah (seperti pintu belakang atau jendela), tidak hanya lewat pintu utama, agar ada cadangan jika satu jalur tertutup."
      ],
      5: [
        "非常時用の持ち出し品をリュックサックにまとめておくことは、両手が自由に使えるため安全に避難でき、最も適切な助言です。",
        "Mengumpulkan barang darurat dalam ransel sangat tepat karena membuat kedua tangan bebas bergerak saat berjalan evakuasi secara aman."
      ]
    },
    point: [
      "防災・地震対策：家具は固定、重い物は下、扉にはラッチ錠やフィルム、避難経路は複数確保、非常用バッグはリュック型を使用します。",
      "Persiapan bencana/gempa: Kunci furnitur, barang berat di bawah, pasang kaca film, siapkan jalur evakuasi ganda, dan gunakan tas ransel darurat."
    ]
  },
  "2020-036": {
    overview: [
      [
        "介護保険における「住宅改修費の支給」は、要介護者等が自宅で安全に生活し、自立支援や介護負担の軽減を図るための改修に対して上限20万円（自己負担割合1〜3割）まで支給される制度です。給付の対象種目は法律で明確に定められています。",
        "Subsidi Renovasi Rumah (住宅改修) dalam asuransi kaigo menanggung perbaikan rumah untuk mendukung hidup mandiri lansia di rumah hingga batas 200.000 yen (beban mandiri 10-30%). Jenis renovasi yang ditanggung telah ditentukan secara ketat oleh hukum."
      ]
    ],
    choices: {
      1: [
        "開き戸を「引き戸」や「折れ戸」に変更することは対象ですが、「自動ドア」への変更は原則として給付対象外です。",
        "Mengganti pintu ayun menjadi pintu geser (sliding) atau pintu lipat ditanggung, tetapi mengganti menjadi pintu otomatis tidak ditanggung."
      ],
      2: [
        "和式便器の上に置いて腰掛け式にする便座の設置は、「福祉用具購入（特定福祉用具販売）」の対象であり、住宅改修には該当しません。",
        "Menempatkan dudukan toilet duduk di atas toilet jongkok tanpa membongkar termasuk kategori Pembelian Alat Bantu (福祉用具購入), bukan renovasi rumah."
      ],
      3: [
        "「滑りにくい床材への変更」（浴室やトイレの畳・フローリング等の変更）は、転倒防止のために認められている正しい対象項目です。",
        "\"Mengganti bahan lantai agar tidak mudah licin\" (untuk toilet, kamar mandi, dll) ditanggung dalam asuransi untuk mencegah jatuh."
      ],
      4: [
        "「取り外しが可能な手すり」は、「福祉用具貸与（レンタル）」の対象であり、工事を伴って壁等に固定する手すりの設置が住宅改修の対象です。",
        "\"Pegangan tangan yang dapat dibongkar pasang\" termasuk Rental Alat Bantu (福祉用具貸与); pegangan yang dipasang mati dengan sekrup/semen baru masuk renovasi."
      ],
      5: [
        "既存の洋式便器に温水洗浄機能（ビデ等）を「付加する（温水洗浄便座を載せる）」だけの行為は、住宅改修の給付対象外です（便器自体の取替え工事に伴うものは一部認められる場合があります）。",
        "Menambahkan fungsi bidet/pembersih air hangat saja pada toilet duduk yang ada tidak ditanggung dalam subsidi renovasi rumah."
      ]
    },
    point: [
      "住宅改修の対象種目：①手すりの取付け、②段差の解消、③滑りの防止・移動円滑化のための床材変更、④引き戸等への扉の取替え、⑤洋式便器等への便器の取替え、⑥これらに付随する工事。",
      "Jenis renovasi rumah yang disubsidi: 1. Pasang pegangan tetap, 2. Hilangkan undakan/ram, 3. Ganti lantai anti-slip, 4. Ganti pintu geser/lipat, 5. Ganti toilet (jongkok ke duduk), 6. Pengerjaan pendukungnya."
    ]
  },
  "2020-037": {
    overview: [
      [
        "ユニバーサルデザイン（UD）は、年齢、性別、国籍、能力や障害の有無に関わらず、すべての人が利用しやすいように製品や環境を設計する考え方です。これには「7つの原則」が定められています。",
        "Universal Design (UD) adalah filosofi perancangan produk dan lingkungan agar dapat digunakan oleh semua orang semaksimal mungkin tanpa memandang usia, jenis kelamin, kewarganegaraan, atau keterbatasan fisik. Desain ini didasarkan pada \"7 Prinsip Utama\"."
      ]
    ],
    choices: {
      1: [
        "特定のグループ（高齢者等）だけを優先するのではなく、すべての人が「公平に利用できること」が原則（原則1：公平な利用）です。",
        "Bukan mengutamakan golongan tertentu (seperti lansia saja), melainkan semua orang dapat menggunakannya secara adil (Prinsip 1: Equitable Use)."
      ],
      2: [
        "使い方は固定・統一するのではなく、利用者の好みの方法や多様なアプローチに対応できる自由度（原則2：自由度の高さ）が必要です。",
        "Cara penggunaan tidak diseragamkan, melainkan harus memberikan fleksibilitas untuk mengakomodasi berbagai preferensi dan kemampuan (Prinsip 2: Flexibility in Use)."
      ],
      3: [
        "情報を伝える手段は一つに絞らず、視覚・聴覚・触覚など多様な方法でわかりやすく提示する（原則4：わかりやすい情報）必要があります。",
        "Penyampaian informasi harus menggunakan beberapa metode sensory (gambar, suara, teks) agar mudah ditangkap oleh siapa saja (Prinsip 4: Perceptible Information)."
      ],
      4: [
        "直感的に使い方がわかり、訓練や特別な経験がなくても簡単に使えること（原則3：単純で直感的な利用）が求められます。",
        "Desain harus mudah dipahami secara intuitif tanpa memerlukan latihan khusus atau pengalaman sebelumnya (Prinsip 3: Simple and Intuitive Use)."
      ],
      5: [
        "利用者の体格や姿勢、移動能力に関わらず、適切なアプローチと操作に必要なサイズや空間が確保されていること（原則7：接近や利用のためのサイズと空間）は、正しい記述です。",
        "Menjamin ukuran dan ruang yang cukup untuk mendekati, menjangkau, dan menggunakan tanpa memandang ukuran tubuh atau mobilitas pengguna adalah benar (Prinsip 7: Size and Space for Approach and Use)."
      ]
    },
    point: [
      "UDの7原則：①公平な利用、②自由度の高さ、③単純で直感的、④わかりやすい情報、⑤間違いへの包容力（安全性）、⑥少ない身体的努力、⑦接近・利用のためのサイズと空間。",
      "7 Prinsip Universal Design: 1. Penggunaan adil, 2. Fleksibilitas tinggi, 3. Sederhana/intuitif, 4. Informasi jelas, 5. Toleransi kesalahan (aman), 6. Usaha fisik minimal, 7. Ukuran dan ruang yang cukup."
    ]
  },
  "2020-038": {
    overview: [
      [
        "着衣失行（dressing apraxia）は、高次脳機能障害や認知症に伴う症状で、身体的な麻痺がないにも関わらず、衣服の上下・前後・左右がわからなくなったり、袖に足を通そうとするなど、着る手順や方法がわからなくなる状態です。援助にあたっては、混乱を防ぎ自立性を保つ工夫が求められます。",
        "Dressing Apraxia (着衣失行) adalah bagian dari gangguan fungsi otak tingkat tinggi atau demensia, di mana penderita kesulitan mengenali cara berpakaian (seperti bingung depan-belakang, kanan-kiri, atau urutan memakai) meski tidak ada kelumpuhan fisik. Asuhan yang tepat harus mengurangi kebingungan visual dan menjaga kemandirian."
      ]
    ],
    choices: {
      1: [
        "着替えられない理由を聞くことは、高次脳機能障害の本人にとって説明が難しく、自尊心を傷つけたり混乱させたりするため不適切です。",
        "Menanyakan alasan tidak bisa memakai baju tidak tepat karena sulit dijawab secara verbal oleh penderita dan dapat melukai harga diri mereka."
      ],
      2: [
        "衣類に左右や前後の目印（カラーテープやマーク等）をつけることは、本人の視覚的な理解を助け、自力での着脱を容易にするため最も適切です。",
        "Memberi tanda (seperti warna/stiker) pada pakaian untuk membedakan kanan-kiri sangat tepat untuk membantu pemahaman visual penderita."
      ],
      3: [
        "着衣の前に全ての手順を口頭で指示することは、情報量が多すぎて理解できず、本人の混乱を深めるため不適切です。動作に合わせて一工程ずつ伝えます。",
        "Memberikan seluruh instruksi lisan di awal akan membebani ingatan penderita. Seharusnya berikan instruksi pendek satu per satu secara bertahap."
      ],
      4: [
        "衣服を畳んだまま渡すと、広げる段階で上下や左右がわからなくなり、着衣失行の人が混乱しやすいため不適切です。着る向きに合わせて広げて渡すのが適切です。",
        "Menyerahkan pakaian dalam keadaan terlipat akan membingungkan penderita saat harus membukanya sendiri. Lebih baik hamparkan pakaian sesuai arah pakai."
      ],
      5: [
        "着衣の方法を毎回変えると、手順が覚えられず混乱するため不適切です。毎回同じ手順・環境で一貫性を持って行うことが重要です。",
        "Mengubah metode berpakaian setiap kali akan membingungkan penderita. Konsistensi langkah dan cara yang sama sangat krusial."
      ]
    },
    point: [
      "着衣失行への支援：①衣類に目印（マーク）をつける、②着る向きに広げて並べる、③一工程ずつ具体的な指示または介助を行う、④手順を一貫させる。",
      "Asuhan dressing apraxia: 1. Beri tanda visual pada baju, 2. Hamparkan pakaian siap pakai, 3. Pandu satu per satu langkah secara bertahap, 4. Jaga rutinitas tetap konsisten."
    ]
  },
  "2020-039": {
    overview: [
      [
        "更衣（着替え）の介助では、利用者の身体機能の特性や障害の状況を正しくアセスメントし、残存機能を活かして安全かつ自立的に着脱が行えるような自助具や衣類（デザインや機能性）を選択・提案することが重要です。",
        "Dalam membantu berganti pakaian (korei), penting untuk menilai kondisi fisik dan keterbatasan pengguna, lalu menyarankan alat bantu mandi/berpakaian (jijogu) atau desain pakaian yang membantu kemandirian dengan memanfaatkan kemampuan tersisa."
      ]
    ],
    choices: {
      1: [
        "指先の細かな動作（ボタンをかける等）が難しい利用者に対して、ワンタッチで留められるマグネット式のボタンを勧めることは自立を促すため最も適切です。",
        "Menganjurkan kancing magnet bagi pengguna yang mengalami kesulitan motorik halus pada jari sangat tepat karena memudahkan mereka berpakaian sendiri."
      ],
      2: [
        "ボタンエイドは指先動作が不自由な人のための自助具であり、認知症のある人に勧めると使用方法の理解自体が難しいため不適切です。",
        "Button aid adalah alat bantu fisik; menyarankannya pada lansia demensia kurang tepat karena mereka akan kesulitan memahami cara pemakaian alat tersebut."
      ],
      3: [
        "下肢の筋力低下がある利用者が立位で着替えを行うと、バランスを崩して転倒するリスクが非常に高いため不適切です。椅子やベッドに座って（坐位）行います。",
        "Meminta pengguna dengan kelemahan otot kaki berganti pakaian sambil berdiri sangat berbahaya karena risiko jatuh. Seharusnya dilakukan dalam posisi duduk."
      ],
      4: [
        "ソックスエイドは股関節が曲がりにくい人などが靴下を履くための自助具であり、視覚障害のある人に特有の自助具ではないため不適切です。",
        "Sock aid adalah alat bantu memakai kaus kaki bagi orang yang sulit membungkuk (gangguan sendi pinggul), bukan khusus untuk gangguan penglihatan."
      ],
      5: [
        "片麻痺のある利用者に袖ぐり（アームホール）の小さい衣服を勧めると、麻痺側を通す際に関節を痛めたり着脱自体が困難になるため不適切です。ゆとりのある大きめのものを選びます。",
        "Pakaian dengan lubang lengan kecil menyulitkan penderita hemiplegia saat memasukkan lengan sisi sakit. Sebaiknya pilih pakaian yang longgar."
      ]
    },
    point: [
      "更衣介助の基本：①「脱健着患」（脱ぐときは健康な側から、着るときは麻痺側から）、②安定した坐位での実施、③状況に合わせた自助具やマジックテープ・マグネットボタン等の活用。",
      "Dasar asuhan berpakaian: 1. \"Datsu-ken Chaku-kan\" (buka dari sisi sehat, pakai dari sisi sakit), 2. Berganti pakaian dalam posisi duduk stabil, 3. Gunakan kancing magnet/perekat velcro."
    ]
  },
  "2020-040": {
    overview: [
      [
        "介護老人保健施設（老健）などでは、医師、看護師、介護職員、理学療法士（PT）、作業療法士（OT）、支援相談員など多職種が共同して利用者の在宅復帰を支援します。爪切りにおいて、糖尿病の合併症（血流障害や神経障害）がある利用者の爪切りは、医療的判断が必要な専門業務であり看護師が担当します。",
        "Di fasilitas rehabilitasi lansia (Roken), berbagai profesional seperti dokter, perawat, staf kaigo, PT, OT, dan konselor bekerja sama. Pemotongan kuku pada pengguna dengan diabetes mellitus memerlukan tindakan medis karena risiko infeksi/luka, sehingga menjadi peran perawat."
      ]
    ],
    choices: {
      1: [
        "洗面時などの関節可動域制限の改善（関節の動きを広げるリハビリ）は、理学療法士（PT）や作業療法士（OT）の専門分野であり、ケアマネジャーの役割ではありません。",
        "Memperbaiki rentang gerak sendi (rehabilitasi fisik) adalah peran terapis fisik (PT/OT), bukan tugas Care Manager."
      ],
      2: [
        "福祉用具の選定は、主に作業療法士（OT）や福祉用具専門相談員、理学療法士などが専門的に行います。支援相談員は相談援助や入退所手続きが主な役割です。",
        "Pemilihan alat bantu dilakukan oleh OT/PT atau staf ahli alat bantu. Konselor (Shien Sodanin) berfokus pada konseling, administrasi, dan koordinasi sosial."
      ],
      3: [
        "破損した義歯の修復は歯科医師や歯科技工士の専門業務です。栄養士は食事の栄養管理やメニュー作成を担当します。",
        "Memperbaiki gigi palsu yang rusak adalah peran dokter gigi atau teknisi gigi, bukan ahli gizi (nutritionist)."
      ],
      4: [
        "爪切り自体は原則として医療行為から除外されていますが、糖尿病などの疾患があり専門的な管理が必要な場合は医療行為に該当し、看護師が行うため最も適切です。",
        "Pemotongan kuku bagi orang tanpa masalah medis bukan tindakan medis. Namun bagi penderita diabetes dengan risiko komplikasi, ini wajib dilakukan oleh perawat."
      ],
      5: [
        "身体状況に合わせた衣類の作り直し（リフォーム）は、理学療法士の業務ではありません。理学療法士は基本動作能力の回復リハビリを担当します。",
        "Terapis fisik (PT) bertugas melatih mobilitas dasar (duduk, berjalan), bukan memodifikasi pakaian secara fisik."
      ]
    },
    point: [
      "多職種連携：爪切りは原則介護職も可能ですが、「糖尿病などの内科的疾患による足の管理」「皮膚の異常」「爪の異常（巻き爪など）」がある場合は医療職（看護師等）が対応します。",
      "Kolaborasi tim: Potong kuku bisa dilakukan staf kaigo secara umum. Namun jika ada komplikasi (diabetes, infeksi, kuku abnormal), wajib diserahkan ke perawat."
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
console.log(`Updated ${updated} questions for 2020 batch 031-040.`);
