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
  "2022-031": {
    overview: [
      [
        "正解は5です。興奮しているKさんには、刺激の少ない場所へ移動し、話題を変えて気持ちの切替えを促します。",
        "Jawaban yang benar adalah 5. Saat K sedang sangat gelisah, pindahkan ke tempat yang lebih tenang dan ubah topik untuk membantu mengalihkan emosinya.",
      ],
      [
        "高次脳機能障害による感情コントロールの困難には、説得よりも環境調整と落ち着く時間が有効です。",
        "Kesulitan mengendalikan emosi akibat gangguan fungsi otak tinggi lebih tepat ditangani dengan penyesuaian lingkungan dan waktu menenangkan diri daripada persuasi.",
      ],
    ],
    choices: {
      1: [
        "興奮中に理由を詳しく尋ねると、負担と刺激が増して興奮が強まることがあります。",
        "Menanyakan alasan secara rinci saat sedang gelisah dapat menambah beban dan memperkuat emosi.",
      ],
      2: [
        "興奮を悪いことだと評価すると、Kさんを否定し、対立を深めます。",
        "Menilai kegelisahan sebagai perilaku buruk berarti menolak K dan dapat memperdalam konflik.",
      ],
      3: [
        "興奮中に冷静になるよう説得しても、情報を受け止めにくく効果的ではありません。",
        "Membujuk agar tenang saat emosi memuncak kurang efektif karena informasi sulit diterima.",
      ],
      4: [
        "日課表を守らせるより、まずその場の刺激を減らして安全と落ち着きを確保します。",
        "Daripada memaksakan jadwal, kurangi rangsangan dan amankan situasi terlebih dahulu.",
      ],
      5: [
        "場所と話題を変えることで刺激から離れ、感情を切り替えやすくなります。",
        "Mengubah tempat dan topik menjauhkan K dari rangsangan serta memudahkan peralihan emosi.",
      ],
    },
    point: [
      "興奮時は、原因分析を急がず、安全確保、刺激の低減、短く穏やかな声かけを行います。",
      "Saat pengguna gelisah, jangan buru-buru menganalisis sebab; utamakan keselamatan, kurangi rangsangan, dan gunakan ucapan singkat serta tenang.",
    ],
  },
  "2022-032": {
    overview: [
      [
        "正解は3です。疲労している長男の介護をねぎらい、自宅看取りを望む理由を傾聴します。",
        "Jawaban yang benar adalah 3. Hargai usaha anak laki-laki yang kelelahan dan dengarkan alasan ia menginginkan perawatan akhir hayat di rumah.",
      ],
      [
        "本人・長男・長女の意向を一方的に決めず、気持ちと負担を把握して支援者間で検討します。",
        "Jangan menentukan kehendak pengguna, anak laki-laki, atau anak perempuan secara sepihak; pahami perasaan dan beban mereka lalu bahas bersama tim.",
      ],
    ],
    choices: {
      1: [
        "疲労が強い状態で現在の意向を無条件に後押しすると、介護者を追い詰める可能性があります。",
        "Mendorong keinginan saat pengasuh sangat lelah tanpa penilaian dapat semakin membebaninya.",
      ],
      2: [
        "Kさんの意向確認は必要ですが、長男の希望を最初から否定する対応は不適切です。",
        "Keinginan K perlu diperiksa, tetapi tidak tepat langsung menolak harapan anak laki-laki.",
      ],
      3: [
        "ねぎらいと理由の傾聴は、長男の思いと介護負担を理解する出発点です。",
        "Menghargai usaha dan mendengarkan alasannya adalah titik awal memahami perasaan serta beban pengasuh.",
      ],
      4: [
        "限界だと一方的に説明すると、長男の価値観やこれまでの努力を否定します。",
        "Secara sepihak mengatakan situasi sudah mencapai batas dapat menolak nilai dan usaha anak laki-laki.",
      ],
      5: [
        "長女の意見だけを正しいとせず、Kさんと家族全体の意向を調整します。",
        "Jangan menganggap pendapat anak perempuan sebagai satu-satunya yang benar; koordinasikan keinginan K dan seluruh keluarga.",
      ],
    },
    point: [
      "家族介護者支援では、希望を尊重しつつ、休息・サービス・多職種連携で継続可能性を検討します。",
      "Dukungan pengasuh keluarga menghormati harapan sambil menilai keberlanjutan melalui istirahat, layanan, dan kolaborasi multiprofesi.",
    ],
  },
  "2022-033": {
    overview: [
      [
        "正解は2です。苦情はまず速やかに口頭で概要を報告し、その後、事実を整理して文書で提出します。",
        "Jawaban yang benar adalah 2. Keluhan harus segera dilaporkan secara lisan dalam bentuk ringkasan, lalu fakta disusun dan dilaporkan tertulis.",
      ],
      [
        "迅速性と正確性の両方を確保し、組織として初期対応と再発防止を行います。",
        "Kecepatan dan ketepatan sama-sama dijaga agar organisasi dapat melakukan respons awal serta pencegahan ulang.",
      ],
    ],
    choices: {
      1: [
        "最初から長時間の詳細報告をすると、緊急性の高い要点が伝わりにくくなります。",
        "Laporan lisan yang terlalu panjang sejak awal membuat poin mendesak sulit ditangkap.",
      ],
      2: [
        "概要を即時報告し、続いて文書化する方法は、迅速性と記録性を両立します。",
        "Melapor ringkas segera lalu membuat dokumen menggabungkan kecepatan dan pencatatan.",
      ],
      3: [
        "「いつもの苦情」と決めつけると、内容を軽視し、必要な事実確認ができません。",
        "Menyebutnya “keluhan biasa” meremehkan isi dan menghambat verifikasi fakta.",
      ],
      4: [
        "同僚への伝言で終わらせず、責任をもって上司へ直接報告します。",
        "Jangan berhenti pada pesan kepada rekan; laporkan langsung kepada atasan secara bertanggung jawab.",
      ],
      5: [
        "翌日まで待つと初期対応が遅れるため、感情を整理しながらも速やかに報告します。",
        "Menunggu sampai esok memperlambat respons awal; tetap laporkan segera sambil menjaga ketenangan.",
      ],
    },
    point: [
      "報告は、結論・概要を先に伝え、事実と推測を分け、記録を残します。",
      "Laporan menyampaikan kesimpulan dan ringkasan lebih dahulu, memisahkan fakta dari dugaan, serta meninggalkan catatan.",
    ],
  },
  "2022-034": {
    overview: [
      [
        "正解は3です。ケアカンファレンスには利用者本人の参加を促し、意向をケア方針へ反映します。",
        "Jawaban yang benar adalah 3. Pengguna perlu didorong mengikuti konferensi perawatan agar keinginannya tercermin dalam arah layanan.",
      ],
      [
        "会議は利用者中心に多職種・家族・地域資源が情報と意見を共有する場です。",
        "Konferensi adalah forum berpusat pada pengguna tempat multiprofesi, keluarga, dan sumber komunitas berbagi informasi serta pendapat.",
      ],
    ],
    choices: {
      1: [
        "インフォーマル支援だけに限定せず、制度的なサービスも含めて検討します。",
        "Pembahasan tidak dibatasi pada dukungan informal, tetapi juga mencakup layanan formal.",
      ],
      2: [
        "職員批判を中心にせず、利用者の課題とよりよい支援方法を検討します。",
        "Fokus bukan mengkritik petugas, tetapi menelaah masalah pengguna dan cara dukungan yang lebih baik.",
      ],
      3: [
        "本人参加と意向反映は、利用者主体と自己決定を保障する対応です。",
        "Partisipasi pengguna dan pencerminan keinginannya menjamin orientasi pengguna serta penentuan diri.",
      ],
      4: [
        "意見の違いは根拠と本人の希望を基に調整し、多数決だけで決めません。",
        "Perbedaan pendapat diselaraskan berdasarkan alasan dan keinginan pengguna, bukan sekadar voting.",
      ],
      5: [
        "専門職間でも必要な意見は率直に伝え、建設的に検討します。",
        "Antarprofesi tetap perlu menyampaikan pendapat penting secara jujur dan membahasnya secara konstruktif.",
      ],
    },
    point: [
      "カンファレンスの目的は、勝敗を決めることではなく、本人にとって最善の支援を協働で探ることです。",
      "Tujuan konferensi bukan menentukan pihak yang menang, tetapi bersama-sama mencari dukungan terbaik bagi pengguna.",
    ],
  },
  "2022-035": {
    overview: [
      [
        "正解は1です。寝室をトイレの近くにすると、夜間移動の距離と転倒リスクを減らせます。",
        "Jawaban yang benar adalah 1. Menempatkan kamar tidur dekat toilet mengurangi jarak berjalan malam hari dan risiko jatuh.",
      ],
      [
        "高齢者の住環境は、移動のしやすさ、適切な照明、静けさ、色のコントラストを整えます。",
        "Lingkungan rumah lansia perlu memudahkan mobilitas, menyediakan pencahayaan tepat, ketenangan, dan kontras warna.",
      ],
    ],
    choices: {
      1: [
        "頻繁に利用するトイレへの動線を短くすることは、安全と自立を支えます。",
        "Memperpendek jalur ke toilet yang sering digunakan mendukung keselamatan dan kemandirian.",
      ],
      2: [
        "玄関と別階にすると階段移動が増えるため、主要生活空間は同一階が望ましいです。",
        "Kamar di lantai berbeda dari pintu masuk menambah penggunaan tangga; ruang utama sebaiknya berada di lantai yang sama.",
      ],
      3: [
        "80dBは大きな騒音で睡眠を妨げるため、夜間はより静かな環境が必要です。",
        "Delapan puluh desibel adalah kebisingan tinggi yang mengganggu tidur, sehingga malam hari harus jauh lebih tenang.",
      ],
      4: [
        "照明の真下はまぶしさを生じやすく、間接照明などで均一な明るさを確保します。",
        "Posisi tepat di bawah lampu dapat menyilaukan; gunakan pencahayaan merata termasuk cahaya tidak langsung.",
      ],
      5: [
        "手すりは壁と異なる色にして見つけやすくします。",
        "Pegangan sebaiknya berbeda warna dari dinding agar mudah terlihat.",
      ],
    },
    point: [
      "住環境整備は、危険を減らすだけでなく、本人が自分で行動できることを目指します。",
      "Penataan rumah tidak hanya mengurangi bahaya, tetapi juga memungkinkan pengguna tetap bertindak mandiri.",
    ],
  },
  "2022-036": {
    overview: [
      [
        "正解は5です。移乗台を浴槽の縁に設置すると、上肢を使って座位のまま安全に移乗できます。",
        "Jawaban yang benar adalah 5. Papan transfer pada tepi bak memungkinkan L berpindah dengan aman dalam posisi duduk menggunakan kekuatan lengan.",
      ],
      [
        "第7胸髄節損傷では下肢麻痺があっても上肢機能が保たれるため、その能力を生かします。",
        "Cedera segmen torakal ketujuh menyebabkan kelumpuhan tungkai, tetapi fungsi lengan tetap ada dan harus dimanfaatkan.",
      ],
    ],
    choices: {
      1: [
        "段差解消機は主に車いすで高低差を越える機器で、浴槽への座位移乗には適しません。",
        "Lift penghilang perbedaan tinggi digunakan untuk melewati undakan dengan kursi roda, bukan transfer duduk ke bak.",
      ],
      2: [
        "ストレッチャーは臥位での全介助が必要な人向けで、自立度の高いLさんには過剰です。",
        "Tandu mandi ditujukan bagi orang yang memerlukan bantuan penuh dalam posisi berbaring dan berlebihan bagi L yang mandiri.",
      ],
      3: [
        "すべり止めマットは立位時の滑り防止用で、座位移乗そのものを助ける用具ではありません。",
        "Mat antiselip mencegah kaki tergelincir saat berdiri, tetapi tidak membantu proses transfer duduk.",
      ],
      4: [
        "四点歩行器は歩行能力を補助する用具で、下肢麻痺のLさんには適しません。",
        "Walker empat kaki membantu kemampuan berjalan dan tidak sesuai bagi L yang mengalami kelumpuhan tungkai.",
      ],
      5: [
        "移乗台は車いすと浴槽の間をつなぎ、上肢を利用した自立移乗を可能にします。",
        "Papan transfer menjembatani kursi roda dan bak serta memungkinkan transfer mandiri dengan lengan.",
      ],
    },
    point: [
      "福祉用具は、できない動作を代行するだけでなく、残存機能を生かして自立を広げるものを選びます。",
      "Alat bantu dipilih bukan hanya untuk menggantikan tindakan, tetapi untuk memanfaatkan fungsi tersisa dan memperluas kemandirian.",
    ],
  },
  "2022-037": {
    overview: [
      [
        "正解は1です。介護福祉職はまず耳垢の量、色、硬さ、痛みや聞こえの変化を観察します。",
        "Jawaban yang benar adalah 1. Tenaga kaigo pertama-tama mengamati jumlah, warna, kekerasan kotoran telinga, nyeri, dan perubahan pendengaran.",
      ],
      [
        "外耳道の奥や耳垢塞栓は無理に処置せず、看護職や耳鼻科につなげます。",
        "Jangan memaksakan tindakan pada bagian dalam liang telinga atau sumbatan; hubungkan dengan perawat atau dokter THT.",
      ],
    ],
    choices: {
      1: [
        "観察は安全な清潔援助と医療職への報告の基礎になります。",
        "Observasi menjadi dasar bantuan kebersihan yang aman dan pelaporan kepada tenaga medis.",
      ],
      2: [
        "綿棒を3cm挿入すると外耳道や鼓膜を傷つける危険があり、入口付近にとどめます。",
        "Memasukkan cotton bud 3 cm berisiko melukai liang atau gendang telinga; bersihkan hanya dekat pintu masuk.",
      ],
      3: [
        "耳介は後上方へ軽く引くと外耳道が見やすくなり、上前方ではありません。",
        "Daun telinga ditarik perlahan ke belakang atas agar liang terlihat, bukan ke depan atas.",
      ],
      4: [
        "耳垢塞栓を蒸しタオルで除去せず、専門的な診察と処置を受けます。",
        "Sumbatan kotoran telinga tidak diambil dengan handuk hangat, tetapi memerlukan pemeriksaan dan tindakan profesional.",
      ],
      5: [
        "毎日の耳かきは皮膚を傷つけ、耳垢を奥へ押し込む可能性があります。",
        "Membersihkan dengan korek setiap hari dapat melukai kulit dan mendorong kotoran lebih dalam.",
      ],
    },
    point: [
      "耳の清潔は「奥まで取る」ことより、観察と安全な範囲の清拭を優先します。",
      "Kebersihan telinga mengutamakan observasi dan pembersihan dalam batas aman, bukan mengambil kotoran sedalam mungkin.",
    ],
  },
  "2022-038": {
    overview: [
      [
        "正解は4です。歯ブラシは軽い力で小刻みに動かし、歯面と歯肉との境目の汚れを落とします。",
        "Jawaban yang benar adalah 4. Sikat gigi digerakkan pendek-pendek dengan tekanan ringan untuk membersihkan permukaan gigi dan batas gusi.",
      ],
      [
        "口腔粘膜を傷つけず、歯垢を効果的に除去できる方法を選びます。",
        "Gunakan cara yang efektif menghilangkan plak tanpa melukai mukosa mulut.",
      ],
    ],
    choices: {
      1: [
        "硬い毛は歯肉を傷つけやすいため、基本的には普通または柔らかめを選びます。",
        "Bulu keras mudah melukai gusi, sehingga umumnya dipilih bulu sedang atau lembut.",
      ],
      2: [
        "強い力では歯肉や歯の表面を傷つけるため、軽い力で磨きます。",
        "Tekanan kuat dapat merusak gusi dan permukaan gigi, sehingga sikat dengan ringan.",
      ],
      3: [
        "歯と歯肉の境目は歯垢がたまりやすく、丁寧なブラッシングが必要です。",
        "Batas gigi dan gusi mudah menumpuk plak dan perlu disikat dengan teliti.",
      ],
      4: [
        "小刻みに動かすと毛先が歯面や境目に当たり、効率よく清掃できます。",
        "Gerakan pendek membuat ujung bulu menyentuh permukaan serta batas gigi secara efektif.",
      ],
      5: [
        "使用後は洗浄し、毛先を上にして乾燥させます。",
        "Setelah digunakan, sikat dicuci dan dikeringkan dengan bulu menghadap ke atas.",
      ],
    },
    point: [
      "ブラッシングは、力の強さより、毛先を適切な場所に当てて細かく動かすことが重要です。",
      "Dalam menyikat gigi, penempatan ujung bulu dan gerakan kecil lebih penting daripada kekuatan.",
    ],
  },
  "2022-039": {
    overview: [
      [
        "正解は4です。拘縮のある右肘へ袖を通すときは、前腕を下から広く支えて安全に扱います。",
        "Jawaban yang benar adalah 4. Saat memasukkan lengan kanan yang mengalami kontraktur ke lengan baju, topang lengan bawah dari bawah secara luas.",
      ],
      [
        "片麻痺の更衣は「着患脱健」が基本で、着るときは麻痺側から、脱ぐときは健側から行います。",
        "Prinsip berpakaian pada hemiplegia adalah memasukkan sisi lumpuh terlebih dahulu dan melepas sisi sehat terlebih dahulu.",
      ],
    ],
    choices: {
      1: [
        "脱衣は動かしやすい左上肢から行い、拘縮のある右上肢は後で外します。",
        "Pakaian dilepas dari lengan kiri yang mudah bergerak, lalu lengan kanan yang kontraktur.",
      ],
      2: [
        "手首を指先で強くつかまず、手掌や前腕を広い面で支えます。",
        "Jangan mencengkeram pergelangan kuat dengan ujung jari; topang telapak atau lengan bawah dengan bidang luas.",
      ],
      3: [
        "拘縮した関節を素早く伸ばすと痛みや損傷を起こすため、無理に伸展しません。",
        "Meluruskan sendi kontraktur dengan cepat dapat menyebabkan nyeri dan cedera; jangan dipaksakan.",
      ],
      4: [
        "前腕を下から支えることで、関節への負担を減らしながら袖を通せます。",
        "Menopang lengan bawah dari bawah mengurangi beban sendi saat memasukkan lengan baju.",
      ],
      5: [
        "左肩にも痛みがあるため、かぶり式より前開きなど着脱しやすい衣類が適します。",
        "Karena bahu kiri juga nyeri, pakaian bukaan depan lebih mudah daripada model yang dikenakan melalui kepala.",
      ],
    },
    point: [
      "更衣介助では、麻痺・拘縮・痛みの部位を確認し、関節を引っ張らず広く支えます。",
      "Saat membantu berpakaian, periksa sisi lumpuh, kontraktur, dan nyeri; topang secara luas tanpa menarik sendi.",
    ],
  },
  "2022-040": {
    overview: [
      [
        "正解は2です。上顎部は口腔の奥から手前へ清拭し、汚れを外へ取り出します。",
        "Jawaban yang benar adalah 2. Langit-langit dan bagian rahang atas dibersihkan dari belakang ke depan agar kotoran dikeluarkan dari mulut.",
      ],
      [
        "経管栄養でも唾液や細菌による汚れは生じるため、誤嚥に注意しながら定期的な口腔ケアが必要です。",
        "Walau menggunakan nutrisi selang, kotoran dari saliva dan bakteri tetap terbentuk, sehingga perawatan mulut rutin diperlukan dengan memperhatikan aspirasi.",
      ],
    ],
    choices: {
      1: [
        "スポンジブラシの水分は十分に絞り、大量の水による誤嚥を防ぎます。",
        "Air pada spons harus diperas dengan baik untuk mencegah aspirasi akibat terlalu banyak cairan.",
      ],
      2: [
        "奥から手前へ清拭すると、汚れを咽頭側へ押し込まず口外へ回収できます。",
        "Membersihkan dari belakang ke depan mencegah kotoran terdorong ke tenggorokan dan memudahkan dikeluarkan.",
      ],
      3: [
        "栄養剤注入直後は逆流や嘔吐の危険があるため避け、時間をあけます。",
        "Hindari perawatan segera setelah pemberian nutrisi karena risiko refluks dan muntah; beri jeda.",
      ],
      4: [
        "終了時は口腔内を適度に保湿し、乾燥による細菌増殖や粘膜損傷を防ぎます。",
        "Setelah selesai, lembapkan mulut secukupnya untuk mencegah pertumbuhan bakteri dan kerusakan mukosa akibat kering.",
      ],
      5: [
        "空腹時は嘔吐や逆流の危険が比較的少なく、口腔ケアに適した時間です。",
        "Saat perut kosong, risiko muntah atau refluks relatif lebih rendah dan merupakan waktu yang sesuai untuk perawatan mulut.",
      ],
    },
    point: [
      "経管栄養者の口腔ケアでは、少量の水分、適切な姿勢、汚れの確実な回収を徹底します。",
      "Pada pengguna nutrisi selang, gunakan sedikit cairan, posisi yang tepat, dan pastikan kotoran benar-benar dikeluarkan.",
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
console.log(`Updated ${updated} questions for 2022 batch 031-040.`);
