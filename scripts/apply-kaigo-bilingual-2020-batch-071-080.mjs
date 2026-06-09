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
  "2020-071": {
    overview: [
      [
        "加齢に伴う嚥下機能の低下（誤嚥の増加）は、のど周辺の筋肉（舌骨上筋群など）の萎縮による骨格（舌骨・喉頭）の下垂、およびそれに伴う喉頭挙上の不足が直接的な原因となります。",
        "Penurunan fungsi menelan (disfagia/tersedak) akibat penuaan disebabkan oleh atrofi otot-otot tenggorokan (seperti otot suprahyoid) yang mengakibatkan posisi tulang hioid dan laring menurun, sehingga pengangkatan laring (jakun) menjadi tidak maksimal saat menelan."
      ]
    ],
    choices: {
      1: [
        "加齢により舌骨の位置は上昇するのではなく「下降」し、飲み込みに必要な筋肉の可動域が制限されます。",
        "Posisi tulang hioid mengalami penurunan (penurunan letak), bukan kenaikan, sehingga membatasi gerak menelan."
      ],
      2: [
        "咽頭の位置も加齢によって上昇するのではなく「下降」するため、食物が気管に入りやすくなります。",
        "Posisi faring juga mengalami penurunan letak ke bawah akibat penuaan, bukan kenaikan."
      ],
      3: [
        "舌骨上筋（嚥下に深く関わる筋肉）は加齢によって増大するのではなく「萎縮・減少（低下）」します。",
        "Otot suprahyoid (otot penggerak hioid) menyusut dan melemah akibat penuaan, bukan membesar."
      ],
      4: [
        "のどの挙上運動である「喉頭挙上（こうとうきょじょう）」が不足すると、気管の入り口が完全に塞がれず、誤嚥を招くため正しい記述です。",
        "Kurangnya gerakan pengangkatan laring (喉頭挙上) saat menelan menyulitkan penutupan saluran napas, sehingga makanan masuk ke paru-paru (tersedak). Ini benar."
      ],
      5: [
        "異物を排出するための咳嗽反射（がいそうはんしゃ）は加齢によって増強するのではなく「減弱（低下）」します。",
        "Refleks batuk (咳嗽反射) untuk mengeluarkan benda asing justru melemah akibat penuaan, bukan menguat."
      ]
    },
    point: [
      "嚥下障害の原因：加齢によるのどの筋力低下、喉頭の下垂、喉頭挙上の不足、および気管に入った物を出す咳嗽反射の減弱が要因です。",
      "Akar masalah disfagia lansia: Melemahnya otot tenggorokan, turunnya letak laring, kurangnya pengangkatan laring, dan melemahnya refleks batuk."
    ]
  },
  "2020-072": {
    overview: [
      [
        "老年期の認知・注意機能の特徴として、加齢に伴い、複数のことを同時に並行して行う「分割的注意力」や、新しいエピソード（出来事）を記憶する「エピソード記憶」の低下が顕著に現れます。",
        "Karakteristik kognitif dan perhatian pada lansia ditandai dengan penurunan yang signifikan pada memori episodik (ingatan peristiwa baru) serta perhatian terbagi (split attention) untuk melakukan beberapa tugas secara bersamaan."
      ]
    ],
    choices: {
      1: [
        "自分の過去の回想（自伝的記憶）において最もよく覚えているのは、40歳代ではなく、10〜20歳代の出来事（青年期の出来事：レミニセンスバンプ）です。",
        "Dalam ingatan masa lalu (memori otobiografis), lansia paling tajam mengingat peristiwa saat usia 10-20 tahun (masa remaja), bukan usia 40-an."
      ],
      2: [
        "数字の逆唱課題（言われた数字を逆から言うテスト）は、ワーキングメモリ（作業記憶）と注意力が必要であり、加齢の影響を強く受けて低下します。",
        "Mengulang angka secara terbalik membutuhkan memori kerja (working memory) dan perhatian; kemampuan ini sangat menurun akibat penuaan."
      ],
      3: [
        "複数の課題に注意を配り、同時に処理する能力（分割注意）は、加齢によって著しく低下するため、正しい記述です。",
        "Kemampuan untuk membagi perhatian pada beberapa hal dan memprosesnya secara bersamaan (multitasking) menurun karena penuaan. Ini benar."
      ],
      4: [
        "騒がしい場所（周囲に雑音がある環境）での情報処理能力や作業効率は、高齢者の方が若年者よりも低下しやすいです。",
        "Efisiensi kerja di tempat bising bagi lansia lebih rendah dibanding orang muda karena konsentrasi mereka mudah terpecah oleh derau luar."
      ],
      5: [
        "エピソード記憶（日時や場所、個人的な体験の記憶）は、加齢の影響を最も受けやすく、低下が目立つ記憶タイプです。",
        "Memori episodik (ingatan tentang kronologi waktu, tempat, dan pengalaman pribadi) adalah jenis memori yang paling rentan menurun akibat penuaan."
      ]
    },
    point: [
      "加齢と認知機能の低下：ワーキングメモリ、エピソード記憶、分割的注意、流動性知能は低下しやすいですが、手続き記憶（体が覚えている動作）や意味記憶（知識）は維持されやすいです。",
      "Kognisi lansia: Memori kerja, memori episodik, perhatian terbagi, dan kecerdasan cair (fluid intelligence) mudah menurun; memori prosedural dan memori semantik relatif bertahan lama."
    ]
  },
  "2020-073": {
    overview: [
      [
        "心不全（ heart failure ）が進行すると、心臓のポンプ機能が著しく低下し、全身や肺の血液循環が停滞（うっ血）します。これによって酸素の取り込みや配給が不十分となり、皮膚や粘膜が青紫色になる「チアノーゼ」が出現します。",
        "Saat gagal jantung (heart failure) memburuk, fungsi pompa jantung menurun drastis sehingga memicu penumpukan darah di paru/tubuh. Hal ini menyebabkan pasokan oksigen ke jaringan berkurang, yang ditandai dengan warna kulit/selaput lendir menjadi kebiruan (sianosis)."
      ]
    ],
    choices: {
      1: [
        "心不全が進行した段階では、安静にしていても息切れが十分に治まらない「安静時呼吸困難」が認められます。",
        "Pada gagal jantung stadium lanjut, sesak napas menetap bahkan saat beristirahat (dyspnea saat istirahat), tidak langsung membaik."
      ],
      2: [
        "運動（動作）は心臓への負荷を増大させるため、呼吸苦は軽減せず、むしろ著しく悪化します。",
        "Olahraga/aktivitas fisik membebani jantung lebih berat, sehingga memperparah sesak napas, bukan meringankannya."
      ],
      3: [
        "酸素不足（不飽和ヘモグロビンの増加）によって、皮膚や唇、指先などが青紫色になるチアノーゼが生じるため、最も適切です。",
        "Terjadinya sianosis (cyanosis) pada bibir, kuku, atau kulit akibat kekurangan kadar oksigen dalam darah adalah yang paling tepat."
      ],
      4: [
        "仰臥位（仰向け）で寝ると下半身の血液が心臓へ戻りやすくなり、肺うっ血を強めて呼吸苦が悪化します。上体を起こした座位（起座呼吸）の方が呼吸は軽減します。",
        "Posisi telentang (supine) meningkatkan aliran balik darah ke jantung dan memperberat sesak napas; posisi duduk (orthopnea) justru meringankan sesak."
      ],
      5: [
        "心不全による浮腫（むくみ）は、重力の影響で下肢（特に足の甲や脛）に強く現れますが、進行すると全身に浮腫が広がります。下肢のみに局限されるものではありません。",
        "Bengkak akibat gagal jantung berawal dari kaki karena efek gravitasi, tetapi saat memburuk akan meluas menjadi edema sistemik (seluruh tubuh)."
      ]
    },
    point: [
      "心不全悪化時の観察項目：①チアノーゼの有無、②起座呼吸（座ると呼吸が楽になる状態）、③両下肢や全身の浮腫（急激な体重増加）、④安静時の息切れ。",
      "Tanda gagal jantung memburuk: 1. Muncul sianosis, 2. Orthopnea (orthopneic posture), 3. Edema di kedua tungkai/seluruh tubuh (berat badan naik drastis), 4. Sesak napas saat istirahat."
    ]
  },
  "2020-074": {
    overview: [
      [
        "ほとんど寝たきりで、おむつを使用し、微熱や食欲低下（栄養不良）がみられるBさんの仙骨部に赤みと水疱が出現しています。これは、同じ部位に持続的な圧迫が加わったことで局所の血流が途絶え、組織が損傷した「褥瘡（床ずれ）」の初期〜中期の状態です。",
        "Bさん yang terbaring lama di tempat tidur, memakai popok, serta mengalami kurang makan (nutrisi buruk) mendapati kulit di sakrumnya merah dan melepuh. Ini adalah gejala luka tekan (褥瘡 / pressure ulcer) akibat terhentinya aliran darah oleh tekanan konstan."
      ]
    ],
    choices: {
      1: [
        "骨の突出している仙骨部などが持続的に圧迫され、毛細血管の血流が途絶えて組織が損傷したことが直接の原因であり、最も適切です。",
        "Kerusakan jaringan disebabkan langsung oleh hambatan aliran darah akibat tekanan menetap pada area tulang menonjol (sakrum), sehingga paling tepat."
      ],
      2: [
        "仰臥位（仰向け）で最も圧力がかかる仙骨部は、寝たきりの利用者において褥瘡が最も発生しやすい「好発部位」です。まれではありません。",
        "Area sakrum adalah lokasi yang paling sering (common site) mengalami luka tekan bagi lansia yang terbaring terlentang, bukan jarang."
      ],
      3: [
        "食事量低下に伴う「低栄養状態（特に低タンパク血症）」は、皮膚の耐久力を低下させ、褥瘡の発生や悪化と密接に関係しています（無関係ではありません）。",
        "Penurunan asupan makan (nutrisi buruk/hipoalbuminemia) melemahkan daya tahan kulit dan memicu timbulnya luka tekan secara cepat."
      ],
      4: [
        "褥瘡の予防・治療には除圧が不可欠であり、体位変換を避けるのではなく、2時間おき等にこまめに体位変換を行います。",
        "Perubahan posisi tidur secara rutin (tiap 2 jam) sangat wajib dilakukan untuk membagi tekanan, tidak boleh dihindari."
      ],
      5: [
        "おむつ内の尿や便による湿潤は皮膚をふやけさせ、褥瘡の悪化や感染を招くため、おむつ交換を控えるのではなく、汚れたら速やかに交換します。",
        "Popok kotor harus segera diganti untuk menjaga kulit tetap kering dan bersih; popok lembap memicu kerusakan kulit bertambah parah."
      ]
    },
    point: [
      "褥瘡（床ずれ）の4大要因：①持続的圧迫（除圧の不足）、②摩擦やズレ、③皮膚の湿潤（おむつ内など）、④低栄養（タンパク質不足）。",
      "4 Faktor utama luka tekan: 1. Tekanan menetap (kurang gerak), 2. Gesekan/geseran kulit pada sprei, 3. Kulit basah/lembap (popok), 4. Kurang gizi (protein)."
    ]
  },
  "2020-075": {
    overview: [
      [
        "高齢者が良好な栄養状態を維持するためには、単にバランスの良い食事を用意するだけでなく、それを自分の力で噛んで飲み込む「咀嚼・嚥下機能」の健全性を保つことが最優先されます。そのためには定期的な歯科受診が最も効果的です。",
        "Untuk menjaga gizi lansia tetap baik, tidak cukup hanya menyajikan makanan sehat, tetapi juga menjaga kemampuan mengunyah dan menelan. Oleh karena itu, pemeriksaan kesehatan gigi secara rutin sangat berpengaruh besar pada asupan gizi lansia."
      ]
    ],
    choices: {
      1: [
        "定期的に歯科検診を受けることで、虫歯の治療や義歯（入れ歯）の調整ができ、咀嚼機能を健全に保って良好な食生活を維持できるため最も適切です。",
        "Mengikuti pemeriksaan gigi rutin membantu mendeteksi karies dan menyesuaikan gigi palsu agar lansia bisa mengunyah makanan dengan baik, sehingga paling tepat."
      ],
      2: [
        "複数の薬の併用（ポリファーマシー）は、薬の副作用による食欲不振、消化不良、口腔乾燥（ドライマウス）を招き、むしろ栄養状態を悪化させます。",
        "Penggunaan banyak obat (polypharmacy) memicu efek samping kehilangan nafsu makan dan mulut kering, yang justru memperburuk status gizi."
      ],
      3: [
        "外出を控えることは活動量の低下につながり、食欲低下や筋肉量減少（サルコペニア）を引き起こすため不適切です。活動的に外出することが推奨されます。",
        "Membatasi keluar rumah memicu malas gerak dan menurunkan nafsu makan lansia, berisiko menyebabkan malnutrisi."
      ],
      4: [
        "一人で食事をする「孤食（こしょく）」は、食欲の減退や食事内容の偏り（簡素化）を招きやすく、低栄養の原因となるため不適切です。",
        "Makan sendirian (孤食 / kosyoku) cenderung menurunkan selera makan dan memicu pola makan tidak seimbang."
      ],
      5: [
        "腎臓病などの特定の医学的指示がない限り、高齢者は筋力維持（サルコペニア防止）のために十分なタンパク質を摂取する必要があり、制限するのは不適切です。",
        "Protein justru sangat dibutuhkan lansia untuk menjaga massa otot; membatasi protein tanpa indikasi medis dari dokter adalah keliru."
      ]
    },
    point: [
      "高齢者の低栄養予防：①咀嚼・嚥下機能の維持（歯科検診・口腔ケア）、②食事を楽しむ環境（孤食防止・共食）、③適度な運動による食欲増進。",
      "Mencegah malnutrisi lansia: 1. Pelihara fungsi kunyah (periksa ke dokter gigi), 2. Ciptakan suasana makan bersama yang menyenangkan, 3. Aktivitas fisik aktif."
    ]
  },
  "2020-076": {
    overview: [
      [
        "要介護1で糖尿病があり骨折治療を終えた高齢者が自宅療養へ移行するケースです。再び在宅で安全に暮らすためには、骨折後のリハビリが重要です。ケアマネジャー（介護支援専門員）は、利用者の希望や状態（心身機能）に基づいて、訪問リハビリテーション等の必要なサービス計画を調整・提案する役割を担います。",
        "Kasus lansia dengan diabetes yang pulih dari patah tulang dan ingin kembali ke rumah. Untuk memulihkan kemampuan motorik di rumah, rehabilitasi sangat penting. Peran Care Manager (Kaigo Shien Senmonin) adalah merancang dan menyarankan program pemulihan fisik seperti layanan rehabilitasi rumah."
      ]
    ],
    choices: {
      1: [
        "処方箋の交付は医師のみが行える医療行為であり、看護師に処方権はありません。",
        "Pemberian resep obat adalah kewenangan medis dokter; perawat tidak berhak menerbitkan resep obat."
      ],
      2: [
        "糖尿病の治療食メニューの考案や食事指導は、理学療法士の分野ではなく、管理栄養士（または栄養士）の専門役割です。",
        "Penyusunan menu makan diet diabetes adalah keahlian khusus Ahli Gizi (管理栄養士), bukan Terapis Fisik (PT)."
      ],
      3: [
        "自宅で調理等の家事ができるように動作を練習する作業訓練は、管理栄養士ではなく、作業療法士（OT）や訪問リハビリ職の役割です。",
        "Melatih gerakan fungsional agar lansia bisa memasak kembali di rumah adalah bidang kerja Terapis Okupasi (OT), bukan Ahli Gizi."
      ],
      4: [
        "居宅サービス計画（ケアプラン）を立案するのは、訪問介護員（ホームヘルパー）ではなく、介護支援専門員（ケアマネジャー）の固有の役割です。",
        "Penyusunan Rencana Layanan Perawatan di Rumah (Care Plan umum) adalah tugas Care Manager, bukan Helper kunjungan."
      ],
      5: [
        "骨折後の在宅復帰にあたり、機能回復訓練を促すために訪問リハビリテーションの利用をケアプランに位置づけ、提案することはケアマネジャーの役割として正しいです。",
        "Menyarankan penggunaan layanan kunjungan terapis fisik (訪問リハビリ) dalam rencana layanan adalah peran yang tepat dari Care Manager. Ini benar."
      ]
    },
    point: [
      "他職種の連携分担：①ケアマネジャー＝ケアプランの調整・サービス提案、②PT/OT＝歩行や家事動作の訓練（リハビリ）、③管理栄養士＝食事指導、④医師＝処方、⑤ヘルパー＝実務援助。",
      "Peran kolaborasi tim: Care Manager = rancang care plan; PT/OT = latihan motorik dasar/aktivitas memasak; Ahli gizi = edukasi diet; Dokter = diagnosa/resep; Helper = asisten fisik/harian."
    ]
  },
  "2020-077": {
    overview: [
      [
        "日本の認知症高齢者数の推計値（内閣府：平成29年版高齢社会白書）によると、2012年時点で認知症高齢者数は「462万人」と推計され、団塊の世代が75歳以上になる2025年には「約700万人」に達すると推計されています。",
        "Berdasarkan data Buku Putih Masyarakat Lansia 2017 (Pemerintah Jepang), jumlah lansia penyandang demensia pada tahun 2012 diestimasi mencapai \"4,62 juta orang\" (1 dari 7 lansia) dan diproyeksikan melonjak menjadi \"sekitar 7 juta orang\" (1 dari 5 lansia) pada tahun 2025."
      ]
    ],
    choices: {
      1: [
        "162万人および約400万人という組み合わせは、公表されている推計データよりも少なすぎるため不適切です。",
        "Kombinasi 1,62 juta dan 4 juta orang terlalu kecil dan tidak sesuai dengan data resmi."
      ],
      2: [
        "262万人および約500万人という数値も、実際の公的推計データとは異なります。",
        "Kombinasi 2,62 juta dan 5 juta orang bukan representasi data Buku Putih."
      ],
      3: [
        "362万人および約600万人という数値の組み合わせも不適切です。",
        "Kombinasi 3,62 juta dan 6 juta orang kurang tepat."
      ],
      4: [
        "2012年の462万人、2025年の約700万人という数値の組み合わせは推計値と一致しており、正解です。",
        "Angka 4,62 juta orang pada tahun 2012 dan sekitar 7 juta orang pada tahun 2025 sesuai dengan data resmi. Ini benar."
      ],
      5: [
        "562万人および約800万人という数値は、実際の推計値よりも大きすぎるため不適切です。",
        "Kombinasi 5,62 juta dan 8 juta orang terlalu besar."
      ]
    },
    point: [
      "認知症高齢者数の統計：①2012年＝462万人（高齢者の15.0%、約7人に1人）、②2025年＝約700万人（高齢者の20.0%、約5人に1人）に達する推計です。",
      "Statistik demensia Jepang: Angka penting yang sering diuji adalah 4,62 juta (2012) naik menjadi sekitar 7 juta (2025), setara 20% populasi lansia."
    ]
  },
  "2020-078": {
    overview: [
      [
        "認知症の症状は、脳の細胞が壊れることで直接起こる「中核症状（記憶障害、見当識障害など）」と、本人の性格や生活環境、人間関係などが絡み合って現れる「行動・心理症状（BPSD：徘徊、妄想、睡眠障害など）」の2つに大別されます。睡眠リズムの乱れによる昼夜逆転はBPSDに該当します。",
        "Gejala demensia dibagi menjadi dua: 1. Gejala Inti (中核症状: kerusakan otak langsung seperti amnesia, disorientasi), dan 2. BPSD (Gejala Perilaku & Psikologis: reaksi sekunder akibat lingkungan/stres seperti wandering, delusi, gangguan tidur). Kebalikan siang-malam masuk dalam gejala BPSD."
      ]
    ],
    choices: {
      1: [
        "トイレの水を流す手順や使い方がわからないのは、認知機能低下による「失行（意図的な動作が行えなくなる）」であり、中核症状に該当します。",
        "Tidak tahu cara menyiram toilet adalah gejala apraksia (失行), yaitu ketidakmampuan menggunakan alat/prosedur, termasuk gejala inti."
      ],
      2: [
        "物事の計画を立てる、順序立てて実行することが困難になるのは「実行機能障害（遂行機能障害）」であり、中核症状に該当します。",
        "Tidak bisa membuat rencana dan urutan tindakan adalah gangguan fungsi eksekutif (実行機能障害), termasuk gejala inti."
      ],
      3: [
        "思った通りに言葉を発することや理解することができなくなるのは「失語（言語機能の障害）」であり、中核症状に該当します。",
        "Kehilangan kemampuan memproduksi atau memahami bahasa adalah afasia (失語), termasuk gejala inti."
      ],
      4: [
        "親しい家族や親戚が誰かわからなくなるのは、時間・場所・人に係わる「見当識障害（人）」であり、中核症状に該当します。",
        "Tidak mengenali wajah atau hubungan keluarga dekat adalah disorientasi personal (見当識障害), termasuk gejala inti."
      ],
      5: [
        "夜間に眠れず日中に寝てしまう「昼夜逆転（睡眠障害）」は、周辺環境や精神的不安が影響して生じる二次的な行動・心理症状（BPSD）にあたるため、最も適切です。",
        "Kebalikan tidur siang dan malam (gangguan pola tidur) adalah gejala sekunder akibat stres atau lingkungan, termasuk BPSD. Ini paling tepat."
      ]
    },
    point: [
      "中核症状とBPSDの分類：中核症状＝脳の器質的障害そのもの（記憶・見当識・実行機能障害、失語・失行・失認）。BPSD＝本人の葛藤や環境から生じる症状（うつ、徘徊、幻覚、暴力、昼夜逆転など）。",
      "Klasifikasi gejala demensia: Gejala Inti = akibat langsung rusaknya sel otak (memori, disorientasi, afasia/apraksia). BPSD = akibat interaksi psikologis/lingkungan (depresi, keluyuran, amuk, mengompol, gangguan tidur)."
    ]
  },
  "2020-079": {
    overview: [
      [
        "せん妄（ delirium ）は、身体疾患や薬剤の副作用などを直接の引き金として、急激に発症する一過性の意識障害です。意識レベルの軽度混濁に加えて、注意障害、幻視、興奮などがみられ、症状が一日の中で激しく動揺（日内変動）することが特徴です。",
        "Delirium (せん妄) adalah gangguan kesadaran akut dan sementara yang dipicu oleh penyakit fisik atau efek samping obat. Ditandai dengan penurunan konsentrasi, halusinasi visual, kegelisahan, serta gejala yang berfluktuasi tajam dalam sehari (diurnal variation)."
      ]
    ],
    choices: {
      1: [
        "高齢者は薬物の代謝機能が低下しているため、複数の薬剤の使用（ポリファーマシー）や睡眠薬等の影響でせん妄を引き起こしやすく、正しい記述です。",
        "Fungsi ginjal/hati lansia yang menurun membuat mereka rentan mengalami delirium akibat efek samping atau interaksi obat (polypharmacy). Ini benar."
      ],
      2: [
        "せん妄の症状は、時間帯によって落ち着いたり興奮したりと、激しい「日内変動（夜間に悪化しやすい）」があるのが特徴です。変動が少ないわけではありません。",
        "Gejala delirium ditandai dengan perubahan drastis dalam satu hari (fluktuasi diurnal), seringkali memburuk di malam hari."
      ],
      3: [
        "せん妄は意識障害（軽度認知障害とは異なる）の一種であるため、意識レベルは混濁（軽度の混濁・朦朧状態）しており、清明ではありません。",
        "Karena delirium adalah bentuk gangguan kesadaran, tingkat kesadaran penderita menjadi berkabut/kabur, tidak jernih."
      ],
      4: [
        "数時間から数日単位で「急激に発症」し、身体原因の治療によって元に戻る（可逆的である）ことが多く、徐々に進行する認知症とは発症経過が異なります。",
        "Delirium muncul secara mendadak (akut) dan bersifat reversibel (bisa sembuh total setelah pemicunya diobati), berbeda dengan demensia yang berjalan lambat."
      ],
      5: [
        "「誰もいないのに子供が見える」「壁に虫が這っている」などの生々しい「幻視（幻覚）」を伴うことが多いです。伴うことが少ないわけではありません。",
        "Delirium seringkali disertai halusinasi visual (幻視) yang sangat jelas, seperti melihat binatang kecil atau orang yang tidak ada."
      ]
    },
    point: [
      "せん妄の特徴：①急激な発症、②意識障害（混濁）、③日内変動（夜間悪化）、④幻視を伴う、⑤薬剤や身体疾患（脱水、発熱、感染症）が主要原因で回復可能。",
      "Kunci delirium: 1. Muncul mendadak, 2. Kesadaran berkabut, 3. Fluktuasi tajam (memburuk malam hari), 4. Disertai halusinasi visual, 5. Reversibel setelah penyakit/obat diatasi."
    ]
  },
  "2020-080": {
    overview: [
      [
        "認知症および認知障害を呈する脳疾患は、その原因疾患（正常圧水頭症、アルツハイマー型、レビー小体型、前頭側頭型など）に応じて、初期に現れる特有の症状が異なります。特に治療可能な認知症である「正常圧水頭症（NPH）」では、初期から歩行障害が顕著にみられます。",
        "Gejala awal demensia sangat bervariasi bergantung pada jenis penyakitnya (NPH, Alzheimer, Lewy Body, Frontotemporal). Khusus untuk \"Normal Pressure Hydrocephalus (NPH)\", yang merupakan demensia yang dapat disembuhkan, gangguan berjalan muncul sebagai gejala khas sejak dini."
      ]
    ],
    choices: {
      1: [
        "はっきりとした「幻視（子供や虫が見える）」が初期から特徴的に見られるのは、レビー小体型認知症です。血管性認知症では、まだら認知症や歩行障害、感情失禁が代表的です。",
        "Halusinasi visual (幻視) yang jelas sejak fase awal khas terjadi pada Lewy Body Dementia, bukan Vaskular."
      ],
      2: [
        "正常圧水頭症では、初期から「歩行障害（足が上がりにくい小刻み歩行）」が認められ、尿失禁、認知症とともに3大症状とされるため、正しい記述です。",
        "Pada NPH, gangguan berjalan (langkah kecil/menyeret) adalah gejala awal yang khas bersama mengompol dan pikun. Ini benar."
      ],
      3: [
        "エピソード記憶（最近の体験の物忘れ）の障害が初期症状として現れるのはアルツハイマー型認知症です。前頭側頭型認知症では、理性的な自己コントロールの喪失（脱抑制行為・万引き等）が初期に現れます。",
        "Amnesia episodik (lupa kejadian baru) adalah gejala awal Alzheimer; demensia frontotemporal memicu perubahan perilaku sosial (脫抑制)."
      ],
      4: [
        "アルツハイマー型認知症の初期は記憶障害が主であり、尿失禁などの「失禁」が初期から認められることはなく、中期〜後期以降の症状です。",
        "Pada Alzheimer fase awal, kendali berkemih masih normal; ngompol (inkontinensia) baru muncul di fase lanjut."
      ],
      5: [
        "「財布を盗まれた」などの「もの盗られ妄想」が初期の代表的症状として見られるのは、アルツハイマー型認知症です。レビー小体型では自律神経症状や幻視が主です。",
        "Delusi kecurian (もの盗られ妄想) adalah gejala awal yang sangat khas pada Alzheimer, bukan Lewy Body."
      ]
    },
    point: [
      "認知症4大タイプ＋NPHの初期特徴：①アルツハイマー＝近時記憶障害・もの盗られ妄想、②レビー小体＝幻視・パーキンソン症状、③前頭側頭＝反社会的行動・人格変化、④正常圧水頭症（NPH）＝歩行障害・尿失禁・認知低下（シャント手術で改善可能）。",
      "Diferensiasi gejala awal: 1. Alzheimer = amnesia/delusi kecurian, 2. Lewy Body = halusinasi visual/Parkinsonisme, 3. Frontotemporal = hilangnya kontrol sosial, 4. NPH = gangguan jalan/ngompol (bisa disembuhkan dengan operasi shunt)."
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
console.log(`Updated ${updated} questions for 2020 batch 071-080.`);
