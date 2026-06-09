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
  "2020-041": {
    overview: [
      [
        "ベッドから車いすへの移乗介助を始める際の最初の動作は、利用者への説明と同意（インフォームドコンセント）の獲得です。利用者を物として扱わず、その主体性と意思決定を尊重することが介護の基本です。",
        "Langkah pertama saat membantu memindahkan pengguna dari tempat tidur ke kursi roda adalah memberikan penjelasan mengenai tujuan pemindahan dan meminta persetujuan mereka. Menghargai kehendak bebas dan keputusan pengguna adalah dasar utama asuhan."
      ]
    ],
    choices: {
      1: [
        "移乗の目的を説明して同意を得ることは、本人の心の準備を促し、安心かつ協働して移乗動作を行うための最初のステップとして最も適切です。",
        "Menjelaskan tujuan transfer dan mendapatkan persetujuan adalah langkah awal yang paling tepat agar pengguna siap secara mental dan bersedia bekerja sama."
      ],
      2: [
        "移乗の方法を説明することは、目的の説明と同意を得た後に行う具体的なステップです。",
        "Menjelaskan metode transfer dilakukan setelah menjelaskan tujuan dan mendapatkan persetujuan pengguna."
      ],
      3: [
        "衣服を着替えてもらうことは、必ずしも移乗の直前に行うべき必須事項ではありません。",
        "Meminta berganti pakaian tidak selalu menjadi hal pertama atau wajib dilakukan sebelum proses transfer."
      ],
      4: [
        "車いすの位置調整は、利用者に説明して同意を得た後、実際の移乗準備段階で行う物理的な対応です。",
        "Menyesuaikan posisi kursi roda adalah langkah persiapan fisik yang dilakukan setelah mendapatkan persetujuan pengguna."
      ],
      5: [
        "ベッドの高さを調節することも、実際の移乗動作に入る直前の準備行為です。",
        "Mengatur tinggi tempat tidur juga merupakan langkah persiapan fisik sebelum mulai memindahkan pengguna."
      ]
    },
    point: [
      "介護の基本原則：すべての身体介助は、利用者への「目的の説明」と「同意の獲得」から開始します。",
      "Prinsip dasar asuhan: Seluruh tindakan bantuan fisik wajib diawali dengan \"penjelasan tujuan\" dan \"meminta persetujuan\" pengguna."
    ]
  },
  "2020-042": {
    overview: [
      [
        "立位で静止している人の中心線（重心線）が、元の位置（X）から右前方（Y）に移動した場合、重心の変化に伴って身体は移動した方向と同じ「右前方」へ傾き、ふらつきが生じます。",
        "Jika garis pusat gravitasi seseorang yang berdiri diam bergeser dari titik tengah (X) ke arah kanan depan (Y), tubuh akan condong dan mengalami goyangan (fala-fala) ke arah perpindahan tersebut, yaitu kanan depan."
      ]
    ],
    choices: {
      1: [
        "左前方へのふらつきは、重心線が左前方に移動したときに起こるため不適切です。",
        "Goyah ke kiri depan terjadi jika garis gravitasi bergeser ke sisi kiri depan."
      ],
      2: [
        "重心線が右前方（Y方向）に移動しているため、ふらつきも右前方へ発生し、最も適切です。",
        "Karena garis gravitasi bergeser ke kanan depan (titik Y), tubuh diperkirakan akan goyah ke kanan depan."
      ],
      3: [
        "左後方へのふらつきは、重心が左後方にずれたときに起こるため不適切です。",
        "Goyah ke kiri belakang terjadi jika pusat gravitasi bergeser ke kiri belakang."
      ],
      4: [
        "後方へのふらつきは、重心線が真後ろに移動したときに起こるため不適切です。",
        "Goyah ke belakang terjadi jika garis gravitasi bergeser lurus ke belakang."
      ],
      5: [
        "右後方へのふらつきは、重心が右後方にずれたときに起こるため不適切です。",
        "Goyah ke kanan belakang terjadi jika pusat gravitasi bergeser ke kanan belakang."
      ]
    },
    point: [
      "重心とふらつき：身体のバランスが崩れて重心線が移動した方向へ、身体はふらつきます（重心の移動方向＝ふらつきの方向）。",
      "Gravitasi dan goyangan: Tubuh manusia akan goyah ke arah yang sama dengan arah pergeseran garis pusat gravitasinya."
    ]
  },
  "2020-043": {
    overview: [
      [
        "右片麻痺の利用者が手すりを使って階段を昇降する際は、健側（左側）で手すりを握れるように配置します。介助者は常に転倒のリスクが高い「患側（右側）」かつ「踏み外した際に支えられる位置（昇りは後ろ、降りは前）」に立つ必要があります。",
        "Saat pengguna dengan hemiplegia kanan (kelumpuhan sisi kanan) naik-turun tangga menggunakan pegangan, posisikan agar sisi sehatnya (kiri) yang memegang pagar. Staf kaigo harus selalu berdiri menjaga di sisi sakit (kanan) pada posisi yang aman (di belakang saat naik, di depan saat turun)."
      ]
    ],
    choices: {
      1: [
        "手すりは利用者の健側（左側）になるように声をかけるべきであり、麻痺側である右側に手すりがあると安全に握れません。",
        "Pegangan tangga harus berada di sisi sehat (kiri); jika berada di sisi kanan yang lumpuh, pengguna tidak dapat memegangnya dengan aman."
      ],
      2: [
        "階段を昇るとき、介護者は利用者の右後方（患側・後方）に立ち、後ろへの転倒を防ぎます。左後方ではありません。",
        "Saat naik tangga, staf kaigo berdiri di sisi belakang kanan (sisi lumpuh) untuk mencegah jatuh ke belakang, bukan kiri belakang."
      ],
      3: [
        "階段を昇るときは、健側である「左足」から最初に出すように声をかけます（昇りは健足から）。",
        "Saat naik tangga, anjurkan melangkah dengan kaki sehat (kiri) terlebih dahulu (naik dengan kaki sehat)."
      ],
      4: [
        "階段を降りるとき、介護者は利用者の右前方（患側・前方）に立ち、万が一踏み外した際にも受け止められるため、最も適切です。",
        "Saat turun tangga, staf kaigo berdiri di kanan depan (sisi lumpuh/depan) agar siap menopang jika pengguna terpeleset, sehingga paling tepat."
      ],
      5: [
        "階段を降りるときは、患側である「右足」から出すように声をかけます（降りは患足から）。",
        "Saat turun tangga, anjurkan melangkah dengan kaki sakit (kanan) terlebih dahulu (turun dengan kaki sakit)."
      ]
    },
    point: [
      "階段介助の基本：「昇りは健側から、降りは患側から」（行きはよいよい健足、帰りは怖い患足）。介護者の立ち位置は常に患側の斜め下（昇りは後ろ、降りは前）です。",
      "Dasar asuhan tangga: \"Naik dengan kaki sehat, turun dengan kaki sakit\". Posisi staf selalu berada di sisi bawah arah langkah (di belakang saat naik, di depan saat turun) pada sisi yang lumpuh."
    ]
  },
  "2020-044": {
    overview: [
      [
        "BMI 18.7（低体重ぎみ）で、この1年間で2kg体重が減少し、歩行速度低下や疲労感を訴えるMさんです。お茶漬けやうどん単体の食生活は炭水化物（主食）に偏り、筋肉の維持に必要なタンパク質（主菜）が著しく不足しているため、食事バランスガイドにおける「主菜」の追加を推奨します。",
        "Mさん memiliki BMI 18.7 (kategori kurus) dan mengalami penurunan berat badan serta otot yang membuatnya berjalan lambat dan mudah lelah. Kebiasaan makan ochazuke atau udon saja didominasi karbohidrat (makanan pokok), sehingga ia kekurangan protein. Sangat penting menyarankan lauk utama (Shusai) yang kaya protein."
      ]
    ],
    choices: {
      1: [
        "主食（炭水化物源：ご飯、うどん等）は、すでにお茶漬けやうどんで中心的に摂取しているため、これ以上の追加を優先する必要はありません。",
        "Makanan pokok (sumber karbohidrat: nasi, mi, dll) sudah sering dikonsumsi, sehingga tidak perlu diprioritaskan untuk ditambah."
      ],
      2: [
        "副菜（野菜・きのこ等）はビタミン・繊維源として大切ですが、Mさんの筋肉量維持（体重減少・疲労対策）にはタンパク質源が先決です。",
        "Lauk pendamping (sayur/serat) memang penting, tetapi untuk mengatasi penurunan otot dan berat badan, protein adalah kebutuhan utama."
      ],
      3: [
        "主菜（魚・肉・卵・大豆製品等）は筋肉や血液を構成する主要なタンパク質源であり、Mさんの運動機能低下を防ぐために推奨する区分として最も適切です。",
        "Lauk utama (Shusai: daging, ikan, telur, kedelai) adalah sumber protein utama untuk pembentukan otot, menjadikannya pilihan yang paling tepat dianjurkan."
      ],
      4: [
        "牛乳・乳製品（カルシウム源）も骨粗鬆症等には良いですが、体重減少と筋肉維持の観点からは主菜の優先順位がより高いです。",
        "Susu dan olahannya (sumber kalsium) baik untuk tulang, tetapi protein dari lauk utama lebih mendesak untuk mencegah penyusutan otot."
      ],
      5: [
        "果物（ビタミンC・カリウム源）も補助的に必要ですが、主要なエネルギー源や体の材料となるタンパク質の補給には主菜が適切です。",
        "Buah-buahan memberikan vitamin, tetapi tidak dapat menggantikan peran protein dalam membangun dan mempertahankan massa otot."
      ]
    },
    point: [
      "食事バランスガイド：高齢者の低栄養・サルコペニア（筋力低下）予防には、タンパク質供給源である「主菜」の十分な摂取が指導されます。",
      "Panduan porsi makan: Mencegah malnutrisi dan sarkopenia (penyusutan otot) pada lansia dilakukan dengan memastikan asupan lauk utama (Shusai) yang kaya protein."
    ]
  },
  "2020-045": {
    overview: [
      [
        "いすに座って食事をする際は、誤嚥を防ぐために、深く座り、足底を床につけて体幹を軽く前傾させ、顎を少し引いた姿勢（軽度前屈位）を維持します。テーブルは肘を置くことができ、腕を自由に動かせる高さが最適です。",
        "Saat duduk makan di kursi, posisikan pengguna duduk dalam, kaki menapak lantai, tubuh sedikit condong ke depan, dan dagu agak ditarik untuk mencegah tersedak. Meja harus berada pada ketinggian yang menopang siku dan memungkinkan gerakan lengan bebas."
      ]
    ],
    choices: {
      1: [
        "顎を上げると喉頭蓋が閉まりにくくなり、食道ではなく気管に食べ物が入りやすくなる（誤嚥の危険が高まる）ため不適切です。",
        "Mengangkat dagu membuka jalan napas dan menghalangi penutupan epiglotis, sehingga meningkatkan risiko tersedak (makanan masuk paru-paru)."
      ],
      2: [
        "テーブルの高さは、肘がつき腕が自由に動かせる程度に調整することが、姿勢の安定とスムーズな食事動作のために最も適切です。",
        "Menyiapkan meja yang menyangga siku dan memberikan kebebasan gerak lengan sangat tepat untuk stabilitas postur dan kelancaran makan."
      ],
      3: [
        "テーブルと身体の間隔は、握りこぶし1個分（約10cm）程度が適切であり、30cmも離れると前かがみが強くなり姿勢が不安定になります。",
        "Jarak ideal antara tubuh dan meja adalah sekitar satu kepalan tangan (10cm). Jarak 30cm terlalu jauh dan membuat tubuh tidak stabil."
      ],
      4: [
        "体幹を後方に傾けると、食物を嚥下する（飲み込む）際に重力で気管に入りやすくなり、誤嚥の危険が非常に高まるため不適切です。",
        "Condong ke belakang memicu makanan mudah meluncur ke saluran napas saat menelan, sangat berbahaya karena memicu aspirasi."
      ],
      5: [
        "いすに浅く座ると、骨盤が後傾して姿勢が不安定になり、ずり落ちたり誤嚥しやすくなったりするため不適切です。深く座るべきです。",
        "Duduk dangkal membuat tulang pinggul condong ke belakang dan postur goyah, sehingga meningkatkan risiko merosot atau tersedak."
      ]
    },
    point: [
      "安全な食事姿勢：①深く座る（骨盤を立てる）、②足底接地（踏ん張りがきく）、③軽度前傾姿勢、④顎を引く、⑤テーブルは肘の高さ。",
      "Postur makan aman: 1. Duduk dalam (tegakkan pinggul), 2. Kaki menapak lantai, 3. Condong sedikit ke depan, 4. Dagu ditarik ke dalam, 5. Meja setinggi siku."
    ]
  },
  "2020-046": {
    overview: [
      [
        "高齢者の食生活に関する健康管理では、骨や血管などの加齢変化に対応した栄養摂取が重要です。骨密度の低下による骨粗鬆症を予防するためには、カルシウムに加えて、その吸収を助けるビタミンDの積極的な摂取が推奨されます。",
        "Pengelolaan makan lansia memerlukan asupan nutrisi yang sesuai dengan perubahan fisik akibat penuaan. Untuk mencegah osteoporosis akibat penurunan kepadatan tulang, sangat dianjurkan mengonsumsi kalsium bersama vitamin D yang membantu penyerapannya."
      ]
    ],
    choices: {
      1: [
        "ビタミンDは腸管からのカルシウム吸収を助け、骨形成を促進するため、骨粗鬆症の予防として摂取を勧めることは最も適切です。",
        "Vitamin D memicu penyerapan kalsium di usus dan membantu pembentukan tulang, menjadikannya anjuran terbaik untuk mencegah osteoporosis."
      ],
      2: [
        "高血圧症の予防・管理では塩分制限が最優先です。果物はカリウムを豊富に含み、塩分（ナトリウム）の排出を促すため、摂取を控える必要はありません（腎疾患がある場合を除く）。",
        "Hipertensi dicegah terutama dengan mengurangi garam. Buah-buahan kaya kalium yang membuang natrium dari tubuh, sehingga tidak perlu dihindari."
      ],
      3: [
        "便秘の予防には、排便をスムーズにするために水分の積極的な摂取と食物繊維の摂取を勧めるべきであり、控えるのは不適切です。",
        "Mencegah sembelit justru membutuhkan asupan cairan yang cukup untuk melunakkan feses, sehingga membatasi minum adalah salah."
      ],
      4: [
        "ドライマウス（口腔乾燥）の予防には、よく噛んで唾液分泌腺を刺激することが効果的であり、柔らかい食品ばかりを勧めると咀嚼が減り逆効果になります。",
        "Mengatasi mulut kering dilakukan dengan merangsang saliva lewat gerakan mengunyah; makanan terlalu lunak justru mengurangi produksi air liur."
      ],
      5: [
        "逆流性食道炎は胃酸が逆流する病気であり、食後すぐに横になると胃酸が食道へ逆流しやすくなるため不適切です。食後しばらくは座位を保ちます。",
        "Refluks esofagus terjadi karena asam lambung naik. Berbaring segera setelah makan memicu asam naik ke tenggorokan; pertahankan posisi duduk."
      ]
    },
    point: [
      "骨粗鬆症対策の食事：カルシウム（牛乳、大豆製品、小魚）＋ビタミンD（魚類、きのこ類、日光浴による皮膚での合成）。",
      "Nutrisi osteoporosis: Kalsium (susu, kedelai, teri) + Vitamin D (ikan, jamur, berjemur sinar matahari untuk sintesis kulit)."
    ]
  },
  "2020-047": {
    overview: [
      [
        "左半側空間無視（left unilateral spatial neglect）は、右大脳半球の損傷等によって、左側の視空間にある刺激を認識できなくなる症状です。食事の際には左側にある食べ物が見落とされやすいため、利用者の食事のペースや様子を観察しながら、食器の位置を認識しやすい右側へ移動するなどの個別支援が極めて有効です。",
        "Neglek spasial kiri (左半側空間無視) disebabkan oleh kerusakan belahan otak kanan, membuat penderita tidak mengenali objek di sisi kiri visualnya. Saat makan, lauk di sisi kiri sering terabaikan. Asuhan yang tepat adalah memantau cara makan mereka dan memindahkan piring ke sisi kanan yang terdeteksi."
      ]
    ],
    choices: {
      1: [
        "左側にトレーを置くと、無視空間に入ってしまうため食事の存在そのものに気づけず、食べ残しが多くなるため不適切です。",
        "Menaruh nampan di sisi kiri justru menempatkannya di area neglek, membuat penderita tidak menyadari adanya makanan dan menyisakan makanan."
      ],
      2: [
        "印（目印）をつける場合は、意識が向きにくい「左側」につけて注意を引くのが適切であり、右側につけても左側への注意喚起になりません。",
        "Jika ingin memasang tanda visual, pasanglah di sisi kiri yang terabaikan untuk menarik perhatian ke arah tersebut, bukan kanan."
      ],
      3: [
        "クロックポジションは、視覚障害者に対して時計の針の位置で料理の場所を説明する技法であり、半側空間無視への対応としては適切ではありません。",
        "Clock position adalah teknik menjelaskan letak makanan menggunakan arah jarum jam untuk disabilitas netra, bukan neglek spasial."
      ],
      4: [
        "食べる様子を観察して、見落とされている左側の食器を右側に移動するなど、適宜食器の位置を変える対応は自立した食事を支えるため最も適切です。",
        "Mengamati proses makan dan memindahkan piring yang terabaikan di sisi kiri ke sisi kanan yang terdeteksi secara berkala adalah tindakan paling tepat."
      ],
      5: [
        "右側にテレビをつけると、注意がさらに右側に偏ってしまい、左側の食べ物に対する意識がますます低下するため不適切です。",
        "TV menyala di sisi kanan akan menarik sisa perhatian penderita ke kanan, membuat makanan di sisi kiri semakin terabaikan."
      ]
    },
    point: [
      "半側空間無視へのアプローチ：初期は認識しやすい側（右無視なら左、左無視なら右）に配置し、見落としがある場合は、食器を視野内に移動する声かけや介助を行います。",
      "Asuhan neglek spasial: Pada awal tempatkan piring di sisi yang terdeteksi, lalu sapa atau pindahkan piring yang terabaikan ke dalam area visualnya."
    ]
  },
  "2020-048": {
    overview: [
      [
        "ベッド上での清拭（seishiku：皮膚の汚れを拭き取り清潔を保つ介護）では、血流（静脈血）が心臓に戻るのを助ける「静脈還流の促進」と、水分が蒸発する際の「気化熱による体温低下の防止」に配慮する必要があります。",
        "Pemberian seishiku (menyeka tubuh di tempat tidur) harus memperhatikan \"kelancaran aliran balik darah vena\" (darah kembali ke jantung) dan \"mencegah penurunan suhu tubuh akibat penguapan air\" (panas penguapan)."
      ]
    ],
    choices: {
      1: [
        "目のまわりを拭くときは、目頭から目尻に向かって、一度拭いた面は使わずに優しく拭きます（目ヤニや感染を広げないため）。",
        "Mata dibersihkan dari sudut dalam (dekat hidung) ke sudut luar (dekat telinga) menggunakan sisi handuk yang bersih untuk mencegah infeksi."
      ],
      2: [
        "背部を拭くときは側臥位になってもらいますが、患側（麻痺側）を下にするのではなく健側を下（患側を上）にすることで、麻痺側の圧迫による苦痛や痛みを防ぎます。",
        "Saat menyeka punggung dalam posisi miring, posisikan sisi sehat di bawah (sisi sakit di atas) untuk menghindari nyeri akibat penekanan sisi lumpuh."
      ],
      3: [
        "腹部を拭くときは、腸の蠕動運動を促して便秘を予防するために、臍を中心に「の」の字を書くように時計回りに拭きます。恥骨に向かって直線的には拭きません。",
        "Perut diseka searah jarum jam melingkar (membentuk huruf kanji \"の\") di sekitar pusar untuk merangsang gerakan usus, bukan lurus ke pubis."
      ],
      4: [
        "両下肢を拭くときは、静脈血が心臓に戻るのを促すため、末梢（足先）から中枢（太もも）に向かって拭くのが最も適切です。",
        "Menyeka kaki dilakukan dari ujung (perifer/jari kaki) ke pangkal paha (pusat) untuk melancarkan sirkulasi darah vena, sehingga paling tepat."
      ],
      5: [
        "皮膚についた水分が乾くときに気化熱で体温が奪われ寒気を感じるため、一部位を拭き終えるごとに、すぐに乾いたタオルで水分を抑えるように拭き取ります。",
        "Keringkan kulit dengan handuk kering segera setelah selesai menyeka satu bagian tubuh untuk mencegah kedinginan karena penguapan air."
      ]
    },
    point: [
      "清拭のポイント：①拭く方向＝末梢から中枢、②乾拭き＝拭いたらすぐに水分を拭き取る（寒さ対策）、③順番＝顔から始めて心臓に遠い部位へ。",
      "Poin seishiku: 1. Arah seka = dari ujung ke pusat (perifer ke pusat), 2. Langsung keringkan per bagian (cegah hipotermia), 3. Urutan = dari wajah ke area terjauh."
    ]
  },
  "2020-049": {
    overview: [
      [
        "利用者の身体機能や病状（人工透析、胃ろう、心疾患、酸素療法、ストーマなど）に応じた入浴介護では、血圧や心肺機能への負担を最小限にし、安全かつ衛生的に入浴できる方法を選択します。",
        "Asuhan mandi sesuai kondisi klinis (dialisis, gastrostomi, stoma, dll) memerlukan perhatian pada kestabilan tekanan darah, fungsi jantung, dan paru agar mandi berlangsung aman dan higienis tanpa memicu komplikasi."
      ]
    ],
    choices: {
      1: [
        "人工透析の直後は、血圧が低下しやすく血管穿刺部の出血や感染のリスクがあるため、入浴は避けるべきです（翌日や透析前が基本）。",
        "Mandi segera setelah hemodialisis dilarang karena risiko tensi drop, pendarahan, dan infeksi pada luka jarum fistula."
      ],
      2: [
        "胃ろう（PEG）を造設している人も、カテーテル周囲の皮膚が治癒して状態が安定していれば、入浴は可能であり、控える必要はありません。",
        "Lansia dengan gastrostomi (PEG) tetap boleh mandi berendam di bathtub selama luka stoma kering dan kondisinya stabil."
      ],
      3: [
        "心臓機能障害がある人は、湯船深く浸かる（全身浴）と水圧による心臓への負担が大きくなるため、みぞおちから下まで浸かる半身浴にすることは最も適切です。",
        "Penderita gangguan jantung sangat tepat mandi setengah badan (batas ulu hati) untuk mengurangi beban tekanan air pada dada."
      ],
      4: [
        "酸素療法中の人は、入浴による温熱刺激で酸素消費量が増加し息切れを起こしやすいため、鼻カニューレ（酸素吸入）を装着したまま入浴します。",
        "Lansia pengguna terapi oksigen wajib tetap memakai nasal cannula saat mandi karena kebutuhan oksigen tubuh meningkat saat terkena air hangat."
      ],
      5: [
        "回腸ストーマ（人工肛門）のある人は、食後すぐに入浴すると腸の消化活動により排泄物が流出しやすくなるため避け、食後1〜2時間以上空け、排泄が落ち着いてから入浴します。",
        "Penderita ileostomi sebaiknya tidak mandi dalam 1 jam setelah makan karena pencernaan aktif memicu feses keluar; mandilah saat stoma tenang."
      ]
    },
    point: [
      "疾患別入浴時の注意：心臓障害＝半身浴で水圧軽減、酸素療法＝酸素使用のまま、透析＝当日の直後は不可、ストーマ＝食後すぐは避ける。",
      "Aturan mandi khusus: Jantung = setengah badan; Terapi oksigen = tetap hirup oksigen; Dialisis = hindari hari H/setelah terapi; Stoma = hindari setelah makan."
    ]
  },
  "2020-050": {
    overview: [
      [
        "右片麻痺がある利用者がベッドからポータブルトイレへ移乗する際、安全な動作のためにはポータブルトイレを「健側（左側）」に設置します。設置角度は、ベッドに対して「30〜45度」斜めにすることが、移動距離が最も短くなり、健手でベッドの手すりを握って安定して移乗できるため適切です。",
        "Saat pengguna dengan hemiplegia kanan (kelumpuhan sisi kanan) pindah ke toilet portabel, toilet wajib ditaruh di sisi sehat (kiri). Toilet diletakkan miring dengan sudut 30-45 derajat terhadap tempat tidur agar jarak pindah minimal dan tangan kiri yang sehat bisa berpegangan dengan aman."
      ]
    ],
    choices: {
      1: [
        "Aはベッドの頭側に並行に置かれており、移乗の際の足元のスペースが確保できず、向きも不適切です。",
        "Posisi A terletak di bagian kepala ranjang secara sejajar, menyulitkan pijakan kaki dan transfer tubuh."
      ],
      2: [
        "Bは健側（左側）のベッドサイドに、約30〜45度の角度で設置されており、健手（左手）でベッドの手すりやポータブルトイレの肘掛けを握って安全に移乗できるため、最も適切です。",
        "Posisi B ditaruh di sisi sehat (kiri) dengan sudut 30-45 derajat terhadap kasur, memungkinkan tangan kiri yang sehat berpegangan kuat, sehingga paling tepat."
      ],
      3: [
        "Cは足元側に離れすぎており、立ち上がってから移動する距離が長く転倒の危険が高いため不適切です。",
        "Posisi C terlalu jauh di ujung kaki ranjang, memperpanjang jarak langkah dan meningkatkan risiko jatuh."
      ],
      4: [
        "Dは患側（右側）のベッドサイドであり、麻痺した手足で身体を支えながら移乗することができず、転倒のリスクが非常に高いため不適切です。",
        "Posisi D berada di sisi kanan yang lumpuh; pengguna tidak dapat menumpu tubuhnya dan sangat rentan terjatuh."
      ],
      5: [
        "Eは患側（右側）の頭側であり、移乗動作のスペースがなく、身体の支持も困難なため不適切です。",
        "Posisi E di sisi kanan bagian kepala, tidak memberikan ruang gerak dan memicu cedera."
      ]
    },
    point: [
      "ポータブルトイレの基本配置：麻痺がある場合は、必ず「健側」にベッドと「30〜45度」の角度で設置し、健常な手で支えられるようにします。",
      "Posisi toilet portabel: Tempatkan selalu di sisi sehat (kiri untuk hemiplegia kanan) membentuk sudut 30-45 derajat terhadap ranjang."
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
console.log(`Updated ${updated} questions for 2020 batch 041-050.`);
