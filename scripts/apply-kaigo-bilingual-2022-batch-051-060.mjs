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
  "2022-051": {
    overview: [
      [
        "正解は3です。散歩など適度な運動は腸の動きを促し、自然排便につながります。",
        "Jawaban yang benar adalah 3. Aktivitas sedang seperti berjalan kaki merangsang gerak usus dan membantu buang air besar alami.",
      ],
      [
        "便秘予防には、規則的な食事、水分、食物繊維、運動、排便習慣を整えます。",
        "Pencegahan konstipasi memerlukan makan teratur, cairan, serat, aktivitas, dan kebiasaan buang air besar.",
      ],
    ],
    choices: {
      1: [
        "朝食は胃結腸反射を促すため、抜かずに摂取します。",
        "Sarapan merangsang refleks gastrokolik sehingga tidak sebaiknya dilewatkan.",
      ],
      2: [
        "適量の油脂は便を滑らかにするため、一律に控える必要はありません。",
        "Lemak secukupnya membantu melunakkan pergerakan feses dan tidak selalu harus dibatasi.",
      ],
      3: [
        "歩行運動は腹筋や腸蠕動を刺激し、排便を促します。",
        "Berjalan merangsang otot perut dan peristaltik usus sehingga membantu defekasi.",
      ],
      4: [
        "腰腹部を冷やすと腸の働きが低下するため、冷やしません。",
        "Mendinginkan pinggang atau perut dapat menurunkan kerja usus dan harus dihindari.",
      ],
      5: [
        "排便は胃結腸反射が起こりやすい朝食後などに習慣化します。",
        "Kebiasaan ke toilet lebih baik setelah sarapan saat refleks gastrokolik aktif, bukan khusus sebelum tidur.",
      ],
    },
    point: [
      "薬に頼る前に、生活リズムと活動量を整えて自然な排便反射を生かします。",
      "Sebelum bergantung pada obat, atur ritme hidup dan aktivitas untuk memanfaatkan refleks defekasi alami.",
    ],
  },
  "2022-052": {
    overview: [
      [
        "正解は5です。夜間もトイレの照明をつけ、ドアを開けて場所を見つけやすくします。",
        "Jawaban yang benar adalah 5. Nyalakan lampu toilet dan biarkan pintunya terbuka agar lokasinya mudah dikenali pada malam hari.",
      ],
      [
        "認知機能低下による機能性尿失禁には、本人を責めず、分かりやすい環境を整えます。",
        "Pada inkontinensia fungsional akibat penurunan kognitif, jangan menyalahkan pengguna; buat lingkungan mudah dipahami.",
      ],
    ],
    choices: {
      1: [
        "足上げ運動は身体機能には関係しますが、夜間に場所が分からない課題への直接対応ではありません。",
        "Latihan mengangkat kaki berkaitan dengan fungsi fisik, tetapi tidak langsung mengatasi kesulitan menemukan toilet malam hari.",
      ],
      2: [
        "衣服の着脱困難が示されていないため、ゴムを緩くすることが中心ではありません。",
        "Karena tidak ada masalah melepas pakaian, melonggarkan karet bukan intervensi utama.",
      ],
      3: [
        "膀胱訓練は主に切迫性尿失禁へ用い、認知による場所の混乱には適しません。",
        "Latihan kandung kemih terutama untuk inkontinensia urgensi, bukan kebingungan lokasi akibat kognitif.",
      ],
      4: [
        "一か所を封鎖しても、トイレを認識できなければ別の場所で排尿する可能性があります。",
        "Menutup satu tempat tidak menyelesaikan masalah bila toilet tetap tidak dikenali.",
      ],
      5: [
        "照明と開いたドアは視覚的な手がかりとなり、トイレへの移動を促します。",
        "Lampu dan pintu terbuka menjadi petunjuk visual menuju toilet.",
      ],
    },
    point: [
      "機能性尿失禁では、身体・認知・衣服・動線のどこに障壁があるかを見極めます。",
      "Pada inkontinensia fungsional, identifikasi hambatan pada tubuh, kognisi, pakaian, atau jalur menuju toilet.",
    ],
  },
  "2022-053": {
    overview: [
      [
        "正解は1です。汚れた衣類を入れられる専用の場所をタンス内に設け、本人の行動を受け止めながら衛生を保ちます。",
        "Jawaban yang benar adalah 1. Sediakan tempat khusus untuk pakaian kotor di lemari, menerima pola perilaku pengguna sambil menjaga kebersihan.",
      ],
      [
        "隠す行動には失敗を知られたくない気持ちがあるため、叱責や監視ではなく尊厳に配慮します。",
        "Perilaku menyembunyikan dapat berasal dari rasa malu, sehingga respons harus menjaga martabat, bukan memarahi atau mengawasi ketat.",
      ],
    ],
    choices: {
      1: [
        "決まった収納場所を用意すると行動を否定せず、職員も早く回収できます。",
        "Tempat penyimpanan khusus tidak menolak perilaku dan memudahkan petugas mengambil pakaian.",
      ],
      2: [
        "貼紙は認知機能によって理解・記憶できず、禁止だけでは解決しません。",
        "Tulisan larangan mungkin tidak dipahami atau diingat dan tidak menyelesaikan sebab perilaku.",
      ],
      3: [
        "近くで監視すると羞恥心や不安を強めるため、必要な見守りは距離を保ちます。",
        "Pengawasan dekat dapat meningkatkan malu dan cemas; lakukan pemantauan dengan jarak yang tepat.",
      ],
      4: [
        "つなぎ服は行動を制限する身体拘束になり得るため、安易に使用しません。",
        "Pakaian terusan dapat menjadi pembatasan fisik dan tidak digunakan dengan mudah.",
      ],
      5: [
        "毎回注意すると自尊心を傷つけ、行動の背景への支援になりません。",
        "Memarahi setiap kali melukai harga diri dan tidak menangani latar belakang perilaku.",
      ],
    },
    point: [
      "認知症ケアでは、行動を止めるより、行動の意味を理解して安全な代替環境をつくります。",
      "Dalam perawatan demensia, pahami makna perilaku dan buat lingkungan alternatif yang aman, bukan sekadar menghentikannya.",
    ],
  },
  "2022-054": {
    overview: [
      [
        "正解は5です。次亜塩素酸ナトリウム系漂白剤には、衣類の漂白だけでなく除菌効果があります。",
        "Jawaban yang benar adalah 5. Pemutih berbahan natrium hipoklorit memiliki efek disinfeksi selain memutihkan pakaian.",
      ],
      [
        "使用時は製品表示に従って希釈し、換気と手袋を徹底し、酸性製品と混ぜません。",
        "Gunakan sesuai petunjuk pengenceran, ventilasi, dan sarung tangan, serta jangan mencampurnya dengan produk asam.",
      ],
    ],
    choices: {
      1: [
        "白物でも毛・絹・ナイロンや金属付属品など使用できない素材があります。",
        "Tidak semua kain putih aman; wol, sutra, nilon, atau bagian logam dapat rusak.",
      ],
      2: [
        "色柄物は色落ちするため、一般に酸素系漂白剤を選びます。",
        "Kain berwarna dapat luntur, sehingga biasanya digunakan pemutih oksigen.",
      ],
      3: [
        "熱湯では成分が分解しやすく、有効性が低下します。",
        "Air mendidih mempercepat penguraian bahan dan menurunkan efektivitas.",
      ],
      4: [
        "皮膚刺激が強いため、手指消毒には使用しません。",
        "Bahan ini sangat mengiritasi kulit sehingga tidak digunakan untuk disinfeksi tangan.",
      ],
      5: [
        "適切な濃度と時間で使用すると、衣類の細菌やウイルスを減らせます。",
        "Pada konsentrasi dan waktu yang tepat, bahan ini mengurangi bakteri dan virus pada pakaian.",
      ],
    },
    point: [
      "塩素系漂白剤は強力ですが、素材、濃度、温度、混合禁止を守る必要があります。",
      "Pemutih klorin kuat, tetapi aturan bahan, konsentrasi, suhu, dan larangan pencampuran wajib dipatuhi.",
    ],
  },
  "2022-055": {
    overview: [
      [
        "正解は5です。まつり縫いは表布を少量すくうため、裾上げの縫い目が表から目立ちません。",
        "Jawaban yang benar adalah 5. Jahitan slip mengambil sedikit serat kain luar sehingga jahitan kelim hampir tidak terlihat dari depan.",
      ],
      [
        "縫い方は、強度、伸縮性、見た目など用途に合わせて選びます。",
        "Jenis jahitan dipilih sesuai kebutuhan kekuatan, kelenturan, dan penampilan.",
      ],
    ],
    choices: {
      1: [
        "なみ縫いは仮縫いや一般縫いに使いますが、表に針目が見えます。",
        "Jahitan jelujur digunakan untuk jahitan umum atau sementara dan terlihat dari depan.",
      ],
      2: [
        "半返し縫いはなみ縫いより丈夫ですが、裾を目立たなく留める用途ではありません。",
        "Jahitan setengah balik lebih kuat dari jelujur, tetapi bukan untuk kelim tak terlihat.",
      ],
      3: [
        "本返し縫いはミシン縫いに近い強度があり、縫い目が連続して見えます。",
        "Jahitan balik penuh kuat seperti mesin dan garis jahitannya terlihat.",
      ],
      4: [
        "コの字縫いは返し口や裂け目を閉じるときに用います。",
        "Jahitan tangga digunakan untuk menutup bukaan atau robekan.",
      ],
      5: [
        "まつり縫いは裾の折返しと表布を少しずつ留め、表面の針目を目立たせません。",
        "Jahitan slip mengikat lipatan kelim ke sedikit kain luar sehingga bekas jahitan tidak mencolok.",
      ],
    },
    point: [
      "衣類の補修は、本人の外見と生活の継続を支える生活支援技術です。",
      "Perbaikan pakaian adalah keterampilan dukungan hidup yang menjaga penampilan dan kelangsungan kehidupan pengguna.",
    ],
  },
  "2022-056": {
    overview: [
      [
        "正解は2です。シーツを対角線方向へ引くと、全体のしわを伸ばしやすくなります。",
        "Jawaban yang benar adalah 2. Menarik seprai secara diagonal memudahkan meratakan kerutan di seluruh permukaan.",
      ],
      [
        "しわや異物は不快感だけでなく、摩擦・圧迫による褥瘡リスクを高めます。",
        "Kerutan dan benda asing bukan hanya tidak nyaman, tetapi meningkatkan risiko luka tekan akibat gesekan dan tekanan.",
      ],
    ],
    choices: {
      1: [
        "汚れた面を内側に包み、ほこりや微生物の飛散を防ぎます。",
        "Gulung sisi kotor ke dalam agar debu dan mikroorganisme tidak tersebar.",
      ],
      2: [
        "対角線に引いて張ると、中央部まで均等にしわを除けます。",
        "Tarikan diagonal meratakan kerutan hingga bagian tengah.",
      ],
      3: [
        "枕カバーの折込みは頭に当たらない下側へ配置します。",
        "Lipatan sarung bantal ditempatkan di bawah agar tidak menyentuh kepala.",
      ],
      4: [
        "足元には足を動かせるゆとりをつくり、毛布を強く押し込みません。",
        "Berikan kelonggaran di kaki agar dapat bergerak dan jangan menyelipkan selimut terlalu ketat.",
      ],
      5: [
        "物品は勝手に位置変更せず、元の使い慣れた場所へ戻します。",
        "Jangan memindahkan barang sesuka hati; kembalikan ke tempat yang biasa digunakan.",
      ],
    },
    point: [
      "ベッドメイキングでは、清潔、安全、皮膚保護、本人の使いやすさを同時に確認します。",
      "Bed making memeriksa kebersihan, keselamatan, perlindungan kulit, dan kemudahan penggunaan secara bersamaan.",
    ],
  },
  "2022-057": {
    overview: [
      [
        "正解は4です。夜勤後は帰宅時の日光を避けると覚醒を抑え、帰宅後の入眠を助けます。",
        "Jawaban yang benar adalah 4. Menghindari cahaya matahari saat pulang setelah shift malam menekan kewaspadaan dan membantu tidur.",
      ],
      [
        "夜勤者は光、食事、仮眠、休日の睡眠を調整し、体内時計の乱れを小さくします。",
        "Pekerja shift malam mengatur cahaya, makan, tidur singkat, dan tidur hari libur untuk mengurangi gangguan ritme sirkadian.",
      ],
    ],
    choices: {
      1: [
        "夜勤前の適切な仮眠は眠気と疲労を軽減します。",
        "Tidur singkat yang tepat sebelum shift mengurangi kantuk dan kelelahan.",
      ],
      2: [
        "就寝前のスマートフォン光は覚醒を促すため避けます。",
        "Cahaya ponsel sebelum tidur meningkatkan kewaspadaan dan sebaiknya dihindari.",
      ],
      3: [
        "食事時刻は可能な範囲で一定にし、生体リズムを整えます。",
        "Waktu makan dijaga sekonsisten mungkin untuk menstabilkan ritme tubuh.",
      ],
      4: [
        "サングラスなどで朝の強い光を避けると、夜勤後の睡眠へ移行しやすくなります。",
        "Menghindari cahaya pagi kuat dengan kacamata gelap memudahkan transisi ke tidur setelah shift.",
      ],
      5: [
        "休日の寝だめは体内時計をさらに乱すため、極端に長く寝ません。",
        "Tidur sangat lama pada hari libur mengacaukan ritme tubuh dan sebaiknya dihindari.",
      ],
    },
    point: [
      "交代勤務の睡眠管理では、光を「覚醒させたい時」と「眠りたい時」で使い分けます。",
      "Manajemen tidur shift menggunakan cahaya secara berbeda saat ingin terjaga dan saat ingin tidur.",
    ],
  },
  "2022-058": {
    overview: [
      [
        "正解は5です。死が極めて近いときは、呼吸の速さ、深さ、リズム、努力呼吸などの変化が重要です。",
        "Jawaban yang benar adalah 5. Saat kematian sangat dekat, perubahan frekuensi, kedalaman, irama, dan usaha bernapas menjadi informasi penting.",
      ],
      [
        "終末期は状態が短時間で変化するため、呼吸、意識、循環、苦痛を継続して観察します。",
        "Pada fase terminal, kondisi berubah cepat sehingga napas, kesadaran, sirkulasi, dan penderitaan dipantau terus.",
      ],
    ],
    choices: {
      1: [
        "体重減少は経過把握に役立ちますが、死が目前の変化を直接示す情報ではありません。",
        "Penurunan berat berguna untuk perjalanan kondisi, tetapi bukan indikator langsung kematian yang sangat dekat.",
      ],
      2: [
        "睡眠時間より、意識状態や呼吸パターンの変化を観察します。",
        "Perubahan kesadaran dan pola napas lebih penting daripada lama tidur malam.",
      ],
      3: [
        "延命治療の意思は事前に確認すべき重要事項ですが、現在の身体状態を示す情報ではありません。",
        "Keinginan tentang terapi perpanjangan hidup penting diketahui sebelumnya, tetapi bukan informasi kondisi fisik saat ini.",
      ],
      4: [
        "経口摂取困難が続く段階では、食形態より苦痛の少ないケアを優先します。",
        "Saat sulit makan berlanjut, kenyamanan lebih diprioritaskan daripada bentuk makanan yang masih dapat ditelan.",
      ],
      5: [
        "呼吸状態は死期切迫の変化を捉え、苦痛緩和と家族への連絡判断に直結します。",
        "Kondisi napas menunjukkan kematian mendekat dan langsung memengaruhi pereda gejala serta pemberitahuan keluarga.",
      ],
    },
    point: [
      "看取りでは数値だけでなく、本人の表情、呼吸音、皮膚色、反応を総合して観察します。",
      "Dalam end-of-life care, amati ekspresi, suara napas, warna kulit, dan respons secara menyeluruh, bukan angka saja.",
    ],
  },
  "2022-059": {
    overview: [
      [
        "正解は3です。家族へ今後起こり得る身体的変化を説明すると、不安を減らし、心の準備を支えられます。",
        "Jawaban yang benar adalah 3. Menjelaskan perubahan fisik yang mungkin terjadi mengurangi kecemasan keluarga dan membantu persiapan emosional.",
      ],
      [
        "家族支援では、分かりやすい説明、面会調整、希望の確認、悲嘆への寄り添いを行います。",
        "Dukungan keluarga mencakup penjelasan mudah dipahami, pengaturan kunjungan, memastikan keinginan, dan mendampingi duka.",
      ],
    ],
    choices: {
      1: [
        "連絡不能に備え、複数の連絡先と優先順位を確認します。",
        "Siapkan beberapa kontak beserta urutan prioritas untuk mengantisipasi pihak yang tidak dapat dihubungi.",
      ],
      2: [
        "本人と家族が望む面会は可能な限り調整し、控えるよう一律に求めません。",
        "Atur kunjungan yang diinginkan pengguna dan keluarga sejauh mungkin, bukan melarang secara seragam.",
      ],
      3: [
        "呼吸や意識、皮膚色などの変化を事前に説明することは、家族の見通しと安心につながります。",
        "Penjelasan awal tentang perubahan napas, kesadaran, dan warna kulit memberi keluarga gambaran serta ketenangan.",
      ],
      4: [
        "死後の衣服は浴衣に限定せず、本人や家族の希望を確認します。",
        "Pakaian setelah meninggal tidak dibatasi pada yukata; ikuti keinginan pengguna dan keluarga.",
      ],
      5: [
        "臨終の瞬間に立ち会えなくても、それまでの関わりに意味があることを伝えます。",
        "Sampaikan bahwa seluruh kebersamaan tetap bermakna walau keluarga tidak hadir tepat saat kematian.",
      ],
    },
    point: [
      "予測される変化を説明することは、家族が異常と誤解せず落ち着いて寄り添う助けになります。",
      "Menjelaskan perubahan yang diperkirakan membantu keluarga tidak salah menganggapnya sebagai kejadian abnormal dan dapat mendampingi dengan tenang.",
    ],
  },
  "2022-060": {
    overview: [
      [
        "正解は2です。死亡後も尊厳を守り、生前と同様に声をかけながら丁寧にケアします。",
        "Jawaban yang benar adalah 2. Setelah meninggal, martabat tetap dijaga dan perawatan dilakukan dengan lembut sambil tetap berbicara seperti semasa hidup.",
      ],
      [
        "死後の介護は、死後硬直前に外観を整え、家族の希望や宗教・文化にも配慮します。",
        "Perawatan setelah meninggal dilakukan sebelum kaku mayat, merapikan penampilan, serta menghormati keinginan keluarga, agama, dan budaya.",
      ],
    ],
    choices: {
      1: [
        "死後硬直が始まる前に清拭、更衣、整容などを行います。",
        "Pembersihan, penggantian pakaian, dan perapian dilakukan sebelum kaku mayat mulai.",
      ],
      2: [
        "声をかけることは故人への敬意を示し、家族と共に尊厳を守る行為です。",
        "Tetap berbicara menunjukkan penghormatan dan menjaga martabat bersama keluarga.",
      ],
      3: [
        "義歯は顔貌を整えるため、可能であれば早めに装着します。",
        "Gigi palsu dipasang sedini mungkin bila memungkinkan untuk mempertahankan bentuk wajah.",
      ],
      4: [
        "髭剃り後は皮膚の乾燥と変色を防ぐため保湿します。",
        "Setelah bercukur, kulit dilembapkan untuk mencegah kering dan perubahan warna.",
      ],
      5: [
        "手首を縛ると皮膚損傷や浮腫を起こすため、包帯で固定しません。",
        "Jangan mengikat pergelangan karena dapat menyebabkan cedera kulit dan edema.",
      ],
    },
    point: [
      "エンゼルケアは処置だけでなく、本人の人生をねぎらい、家族の悲嘆を支えるケアです。",
      "Perawatan jenazah bukan hanya prosedur, tetapi penghormatan terhadap hidup pengguna dan dukungan bagi duka keluarga.",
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
console.log(`Updated ${updated} questions for 2022 batch 051-060.`);
