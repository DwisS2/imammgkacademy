import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataPath = path.join(
  __dirname,
  "..",
  "lib",
  "kaigofukushi",
  "imported-questions-kakomonn.json",
);

const esc = (value) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

const paragraph = ([ja, id], className = "") =>
  `<p${className ? ` class="${className}"` : ""}><strong>日本語：</strong>${esc(ja)}<br><strong>Indonesia:</strong> ${esc(id)}</p>`;

const explanation = (entry, correctIndex) =>
  `<div class="kaigo-id-explanation kaigo-id-manual">${[
    ...entry.overview.map((pair) => paragraph(pair)),
    ...entry.choices.map((pair, index) =>
      paragraph(
        pair,
        `kaigo-id-choice${index + 1 === correctIndex ? " is-correct" : ""}`,
      ),
    ),
    paragraph(entry.point, "kaigo-id-point"),
  ].join("\n")}</div>`;

const content = {
  "2022-061": {
    overview: [
      [
        "介護過程は、利用者の望む生活を実現するために、情報収集・アセスメント・計画・実施・評価を根拠に基づいて進める過程です。",
        "Proses keperawatan adalah rangkaian pengumpulan informasi, asesmen, perencanaan, pelaksanaan, dan evaluasi yang dilakukan berdasarkan alasan yang jelas untuk mewujudkan kehidupan yang diinginkan pengguna.",
      ],
      [
        "その意義には、利用者本位の目標と支援方法を多職種・チームで共有し、一貫した介護を提供できることがあります。",
        "Salah satu maknanya adalah tujuan yang berpusat pada pengguna dan cara dukungan dapat dibagikan dalam tim lintas profesi sehingga perawatan diberikan secara konsisten.",
      ],
    ],
    choices: [
      [
        "選択肢1：適切です。介護過程を通して課題・目標・支援方法を共有できるため、チームアプローチによる介護が可能になります。",
        "Pilihan 1: Tepat. Proses keperawatan memungkinkan masalah, tujuan, dan cara dukungan dibagikan sehingga perawatan dengan pendekatan tim dapat dilakukan.",
      ],
      [
        "選択肢2：介護過程では直感ではなく、収集した情報を客観的に分析して支援方法を導き出します。",
        "Pilihan 2: Proses keperawatan tidak bertumpu pada intuisi, melainkan menganalisis informasi secara objektif untuk menentukan dukungan.",
      ],
      [
        "選択肢3：これまでの生活歴や習慣を尊重し、その延長として生活を支えることが必要です。",
        "Pilihan 3: Riwayat dan kebiasaan hidup sebelumnya harus dihormati, lalu kehidupan didukung sebagai kelanjutannya.",
      ],
      [
        "選択肢4：生活を管理するのではなく、利用者の自己決定と自立を支援することが介護の目的です。",
        "Pilihan 4: Tujuan perawatan bukan mengendalikan kehidupan, tetapi mendukung penentuan diri dan kemandirian pengguna.",
      ],
      [
        "選択肢5：介護福祉職がしたい介護ではなく、利用者が必要とし望んでいる介護を計画します。",
        "Pilihan 5: Yang direncanakan bukan perawatan yang ingin dilakukan petugas, melainkan yang dibutuhkan dan diinginkan pengguna.",
      ],
    ],
    point: [
      "ポイント：介護過程は、利用者本位の根拠ある介護をチームで共有し、継続的に改善するために展開します。",
      "Poin penting: Proses keperawatan dikembangkan untuk membagikan perawatan yang beralasan dan berpusat pada pengguna dalam tim serta memperbaikinya secara berkelanjutan.",
    ],
  },
  "2022-062": {
    overview: [
      [
        "情報収集では、困難だけでなく、できること・強み・生活歴・環境・本人の思いを総合的に把握します。",
        "Dalam pengumpulan informasi, petugas memahami secara menyeluruh bukan hanya kesulitan, tetapi juga kemampuan, kekuatan, riwayat hidup, lingkungan, dan keinginan pengguna.",
      ],
      [
        "本人の発言などの主観的情報と、観察や記録による客観的情報を区別し、事実を正確に扱うことが重要です。",
        "Penting untuk membedakan informasi subjektif seperti ucapan pengguna dari informasi objektif berdasarkan observasi dan catatan, serta menangani fakta secara akurat.",
      ],
    ],
    choices: [
      [
        "選択肢1：困難な部分だけでなく、残存能力や得意なことも収集し、自立支援に活用します。",
        "Pilihan 1: Tidak hanya kesulitan, kemampuan yang masih dimiliki dan hal yang dikuasai juga dikumpulkan untuk mendukung kemandirian.",
      ],
      [
        "選択肢2：本人の言葉は支援者の解釈を加えず、可能な限り発言どおりに記録します。",
        "Pilihan 2: Ucapan pengguna dicatat sebisa mungkin apa adanya tanpa ditambahi penafsiran petugas.",
      ],
      [
        "選択肢3：他職種の記録は第三者による間接的な情報であり、本人から直接得た情報とは区別します。",
        "Pilihan 3: Catatan profesi lain merupakan informasi tidak langsung dari pihak ketiga dan dibedakan dari informasi yang diperoleh langsung dari pengguna.",
      ],
      [
        "選択肢4：適切です。本人がどのような生活を望んでいるかを大切にして情報を集めることが、利用者本位の介護につながります。",
        "Pilihan 4: Tepat. Mengumpulkan informasi sambil menghargai kehidupan yang diinginkan pengguna mengarah pada perawatan yang berpusat pada pengguna.",
      ],
      [
        "選択肢5：情報収集は介護過程の初期から行い、モニタリング中にも継続します。モニタリング後に初めて行うものではありません。",
        "Pilihan 5: Pengumpulan informasi dimulai sejak tahap awal dan berlanjut selama pemantauan, bukan baru dilakukan setelah pemantauan.",
      ],
    ],
    point: [
      "ポイント：情報収集では、本人の思いと強みを含む生活全体を捉え、事実と解釈を分けて記録します。",
      "Poin penting: Saat mengumpulkan informasi, pahami seluruh kehidupan termasuk keinginan dan kekuatan pengguna, serta pisahkan fakta dari interpretasi.",
    ],
  },
  "2022-063": {
    overview: [
      [
        "生活課題は、アセスメントによって明らかになった、利用者が望む生活を実現するために解決すべき事柄です。",
        "Masalah kehidupan adalah hal yang terungkap melalui asesmen dan perlu diselesaikan agar kehidupan yang diinginkan pengguna dapat terwujud.",
      ],
      [
        "支援者や家族の都合ではなく、利用者本人を主体として、収集した情報を分析して導き出します。",
        "Masalah tersebut ditentukan melalui analisis informasi dengan pengguna sebagai subjek utama, bukan berdasarkan kepentingan petugas atau keluarga.",
      ],
    ],
    choices: [
      [
        "選択肢1：支援の効率を上げることではなく、利用者の望む生活を実現することが基準です。",
        "Pilihan 1: Tolok ukurnya bukan meningkatkan efisiensi dukungan, tetapi mewujudkan kehidupan yang diinginkan pengguna.",
      ],
      [
        "選択肢2：家族の希望も情報の一つですが、生活課題は利用者本人が望む生活を中心に考えます。",
        "Pilihan 2: Harapan keluarga merupakan salah satu informasi, tetapi masalah kehidupan berpusat pada kehidupan yang diinginkan pengguna sendiri.",
      ],
      [
        "選択肢3：介護福祉職が実践しにくいことではなく、利用者が生活上解決する必要のあることです。",
        "Pilihan 3: Masalah kehidupan bukan hal yang sulit dilaksanakan petugas, melainkan hal yang perlu diselesaikan pengguna dalam kehidupannya.",
      ],
      [
        "選択肢4：思いつきで決めず、情報を関連づけて客観的に分析した結果として明確にします。",
        "Pilihan 4: Masalah tidak ditentukan berdasarkan ide sesaat, tetapi diperjelas sebagai hasil analisis objektif atas informasi yang saling terkait.",
      ],
      [
        "選択肢5：適切です。利用者が望む生活の実現を妨げている要因を、解決すべき生活課題として捉えます。",
        "Pilihan 5: Tepat. Faktor yang menghambat terwujudnya kehidupan yang diinginkan pengguna dipandang sebagai masalah kehidupan yang harus diselesaikan.",
      ],
    ],
    point: [
      "ポイント：生活課題の主語は利用者であり、本人の望む生活と現状との差から導き出します。",
      "Poin penting: Subjek masalah kehidupan adalah pengguna; masalah ditentukan dari kesenjangan antara kehidupan yang diinginkan dan keadaan saat ini.",
    ],
  },
  "2022-064": {
    overview: [
      [
        "介護計画の長期目標は生活課題が解決した状態を示し、短期目標はそこへ至る具体的な段階を示します。",
        "Dalam rencana perawatan, tujuan jangka panjang menunjukkan keadaan saat masalah kehidupan telah terselesaikan, sedangkan tujuan jangka pendek menunjukkan tahapan konkret menuju keadaan tersebut.",
      ],
      [
        "目標は本人が理解でき、達成度を評価できる具体的で実現可能な表現と期間を設定します。",
        "Tujuan harus dirumuskan secara konkret dan realistis, dapat dipahami pengguna, memiliki jangka waktu, serta dapat dinilai pencapaiannya.",
      ],
    ],
    choices: [
      [
        "選択肢1：長期目標の期間は課題の内容に応じて設定し、一般に1か月程度の短期間とは限りません。",
        "Pilihan 1: Jangka tujuan panjang ditetapkan sesuai masalah dan umumnya tidak terbatas pada waktu singkat sekitar satu bulan.",
      ],
      [
        "選択肢2：長期目標は生活課題ごとに設定し、その達成に向けて複数の短期目標を設けます。",
        "Pilihan 2: Tujuan jangka panjang ditetapkan untuk setiap masalah kehidupan, lalu beberapa tujuan jangka pendek disusun untuk mencapainya.",
      ],
      [
        "選択肢3：生活全般の課題が解決した状態は長期目標であり、短期目標は途中の段階です。",
        "Pilihan 3: Keadaan ketika masalah kehidupan secara keseluruhan teratasi adalah tujuan jangka panjang; tujuan jangka pendek merupakan tahap perantara.",
      ],
      [
        "選択肢4：短期目標は評価できるように、抽象的ではなく具体的に表現します。",
        "Pilihan 4: Agar dapat dievaluasi, tujuan jangka pendek dirumuskan secara konkret, bukan abstrak.",
      ],
      [
        "選択肢5：適切です。短期目標は段階的に達成することで長期目標の実現につながるよう設定します。",
        "Pilihan 5: Tepat. Tujuan jangka pendek disusun agar pencapaiannya secara bertahap mengarah pada tercapainya tujuan jangka panjang.",
      ],
    ],
    point: [
      "ポイント：短期目標は長期目標へのスモールステップであり、具体性・実現可能性・評価可能性が必要です。",
      "Poin penting: Tujuan jangka pendek adalah langkah kecil menuju tujuan jangka panjang dan harus konkret, realistis, serta dapat dievaluasi.",
    ],
  },
  "2022-065": {
    overview: [
      [
        "介護内容は、利用者の意向と能力を生かし、目標達成につながる具体的な方法として計画します。",
        "Isi perawatan direncanakan sebagai cara konkret untuk mencapai tujuan dengan memanfaatkan keinginan dan kemampuan pengguna.",
      ],
      [
        "誰が実施しても安全で一貫した支援になるよう、日時・場所・方法・留意点などを明確に記載します。",
        "Waktu, tempat, metode, dan hal yang perlu diperhatikan dicatat dengan jelas agar siapa pun dapat memberikan dukungan yang aman dan konsisten.",
      ],
    ],
    choices: [
      [
        "選択肢1：効率よりも、利用者の残存能力を生かした自立支援を優先します。",
        "Pilihan 1: Dukungan kemandirian yang memanfaatkan kemampuan tersisa pengguna lebih diutamakan daripada efisiensi.",
      ],
      [
        "選択肢2：実施時間を含む具体的条件を記載し、業務都合で支援が変わらないようにします。",
        "Pilihan 2: Kondisi konkret termasuk waktu pelaksanaan harus dicatat agar dukungan tidak berubah karena kepentingan pekerjaan.",
      ],
      [
        "選択肢3：適切です。事故予防や個別性のある対応に必要な注意点も介護内容に記載します。",
        "Pilihan 3: Tepat. Hal-hal yang perlu diperhatikan untuk mencegah kecelakaan dan memberikan respons individual juga dicatat dalam isi perawatan.",
      ],
      [
        "選択肢4：介護福祉職の考えより、利用者の意思と自己決定を尊重して内容を決めます。",
        "Pilihan 4: Isi perawatan ditentukan dengan menghormati kehendak dan penentuan diri pengguna, bukan mengutamakan pendapat petugas.",
      ],
      [
        "選択肢5：本人・家族・多職種も理解できる、具体的で共通性のある表現にします。",
        "Pilihan 5: Gunakan ungkapan konkret dan umum yang dapat dipahami pengguna, keluarga, dan profesi lain.",
      ],
    ],
    point: [
      "ポイント：介護内容は「いつ・どこで・誰が・何を・どのように」と安全上の留意点を具体化します。",
      "Poin penting: Isi perawatan memperjelas kapan, di mana, siapa, apa, bagaimana, serta perhatian terkait keselamatan.",
    ],
  },
  "2022-066": {
    overview: [
      [
        "Cさんの希望は孫と暮らすための在宅復帰であり、長男はトイレ動作の自立を条件として挙げています。",
        "Harapan C adalah kembali ke rumah agar dapat hidup bersama cucunya, sedangkan putranya menyebut kemandirian dalam aktivitas toilet sebagai syarat.",
      ],
      [
        "入所時のアセスメントでは、この目標に直結する現在の排泄関連動作と、できる部分・介助が必要な部分を優先して確認します。",
        "Pada asesmen masuk, prioritasnya adalah memeriksa aktivitas terkait eliminasi saat ini yang langsung berhubungan dengan tujuan tersebut, termasuk bagian yang mampu dan yang masih memerlukan bantuan.",
      ],
    ],
    choices: [
      [
        "選択肢1：歩行能力も重要ですが、Cさんは車いすで移動でき、在宅復帰の直接の条件はトイレ動作です。",
        "Pilihan 1: Kemampuan berjalan memang penting, tetapi C dapat bergerak dengan kursi roda dan syarat langsung untuk pulang adalah aktivitas toilet.",
      ],
      [
        "選択肢2：適切です。移動、立ち上がり、移乗、衣服操作、排泄後の処理などを確認し、必要な支援を明らかにします。",
        "Pilihan 2: Tepat. Periksa perpindahan, berdiri, transfer, pengelolaan pakaian, dan penanganan setelah eliminasi untuk menentukan dukungan yang diperlukan.",
      ],
      [
        "選択肢3：孫への思いは意欲の源ですが、面会頻度より在宅復帰に必要な排泄動作の把握が優先です。",
        "Pilihan 3: Keinginan bertemu cucu merupakan sumber motivasi, tetapi memahami aktivitas eliminasi yang diperlukan untuk pulang lebih prioritas daripada frekuensi kunjungan.",
      ],
      [
        "選択肢4：Cさんは健側で標準型車いすを操作できるため、まずリクライニング車いすを検討する状況ではありません。",
        "Pilihan 4: C mampu mengoperasikan kursi roda biasa dengan sisi tubuh yang sehat sehingga kursi roda reclining bukan hal pertama yang perlu dikaji.",
      ],
      [
        "選択肢5：住宅改修の資金確認より先に、本人の機能と排泄動作、住環境上の課題を具体的に把握します。",
        "Pilihan 5: Sebelum menanyakan dana renovasi rumah, petugas perlu memahami secara konkret fungsi pengguna, aktivitas eliminasi, dan masalah lingkungan rumah.",
      ],
    ],
    point: [
      "ポイント：アセスメントの優先順位は、本人の希望と家族の条件を統合し、在宅復帰に直結する排泄動作から考えます。",
      "Poin penting: Prioritas asesmen ditentukan dengan menggabungkan harapan pengguna dan kondisi keluarga, dimulai dari aktivitas eliminasi yang langsung terkait kepulangan.",
    ],
  },
  "2022-067": {
    overview: [
      [
        "Dさんは準備への参加を中断しましたが、早く来て盛り付けを見ているため、食事準備への関心自体は続いています。",
        "D berhenti ikut menyiapkan makanan, tetapi tetap datang lebih awal dan memperhatikan penyajian, sehingga minatnya terhadap persiapan makanan masih ada.",
      ],
      [
        "再アセスメントでは、観察した事実から直ちに結論を決めず、行動の背景にある本人の思いや理由を分析します。",
        "Dalam asesmen ulang, petugas tidak langsung menyimpulkan dari fakta observasi, melainkan menganalisis keinginan dan alasan di balik perilaku pengguna.",
      ],
    ],
    choices: [
      [
        "選択肢1：お茶を配ることは実際にできており、参加中断の中心的な理由ではありません。",
        "Pilihan 1: Membagikan teh sudah dapat dilakukan dan bukan alasan utama berhentinya partisipasi.",
      ],
      [
        "選択肢2：食事を完食しているため、ため息だけから味が悪いと解釈することはできません。",
        "Pilihan 2: Karena makanannya dihabiskan, keluhan tentang rasa tidak dapat disimpulkan hanya dari helaan napas.",
      ],
      [
        "選択肢3：適切です。早く来て準備を見ている行動の理由を分析すると、Dさんが望む役割を把握できます。",
        "Pilihan 3: Tepat. Menganalisis alasan D datang lebih awal dan mengamati persiapan dapat mengungkap peran yang sebenarnya ia inginkan.",
      ],
      [
        "選択肢4：食事中は談笑して完食しているため、安心して食べられるかは今回の再アセスメントの中心ではありません。",
        "Pilihan 4: D berbincang dan menghabiskan makanan, sehingga rasa aman saat makan bukan fokus utama asesmen ulang ini.",
      ],
      [
        "選択肢5：Eさんから学びたいと断定せず、Dさん本人に確認しながら行動の意味を分析します。",
        "Pilihan 5: Jangan langsung menyimpulkan bahwa D ingin belajar dari E; makna perilakunya perlu dianalisis sambil dikonfirmasi kepada D.",
      ],
    ],
    point: [
      "ポイント：再アセスメントでは、目標に関係する行動の変化と、その裏にある本人の思いを事実に基づいて分析します。",
      "Poin penting: Dalam asesmen ulang, analisis perubahan perilaku yang terkait tujuan dan keinginan pengguna di baliknya berdasarkan fakta.",
    ],
  },
  "2022-068": {
    overview: [
      [
        "Dさんは食事準備への関心を保ちながら、現在の役割には満足していない可能性があります。",
        "D kemungkinan masih berminat pada persiapan makanan, tetapi tidak puas dengan perannya saat ini.",
      ],
      [
        "カンファレンスでは、本人の思いと現在の能力に合う参加方法を検討し、介護計画を柔軟に見直します。",
        "Dalam konferensi, cara berpartisipasi yang sesuai dengan keinginan dan kemampuan D perlu dibahas, lalu rencana perawatan ditinjau secara fleksibel.",
      ],
    ],
    choices: [
      [
        "選択肢1：Dさんが気にしているのは食器ではなく、料理の盛り付けや準備上の役割だと考えられます。",
        "Pilihan 1: Hal yang diperhatikan D tampaknya bukan peralatan makan, tetapi penyajian makanan dan perannya dalam persiapan.",
      ],
      [
        "選択肢2：参加できていない原因を解決せず、時間帯だけ限定して同じ計画を続けるのは適切ではありません。",
        "Pilihan 2: Tidak tepat meneruskan rencana yang sama hanya pada waktu makan siang tanpa menyelesaikan alasan ia tidak berpartisipasi.",
      ],
      [
        "選択肢3：Dさんは食事中に他者と談笑しており、居室での食事は交流の機会を奪います。",
        "Pilihan 3: D berbincang dengan orang lain saat makan; memindahkan makan ke kamar akan menghilangkan kesempatan berinteraksi.",
      ],
      [
        "選択肢4：適切です。盛り付けなど本人が関心を示す作業を含め、食事準備の役割を見直します。",
        "Pilihan 4: Tepat. Peran dalam persiapan makanan ditinjau kembali, termasuk tugas seperti penyajian yang menarik minat D.",
      ],
      [
        "選択肢5：食事準備への関心は残っているため、すぐ別の目標に変更せず、まず役割と支援方法を調整します。",
        "Pilihan 5: Karena minat pada persiapan makanan masih ada, jangan langsung mengganti tujuan; sesuaikan dahulu peran dan cara dukungannya.",
      ],
    ],
    point: [
      "ポイント：目標への関心が残っている場合は目標を捨てず、本人が納得して参加できる役割へ介護内容を修正します。",
      "Poin penting: Jika minat terhadap tujuan masih ada, jangan membuang tujuan tersebut; ubah isi perawatan menjadi peran yang dapat dijalankan dengan persetujuan pengguna.",
    ],
  },
  "2022-069": {
    overview: [
      [
        "ストレンジ・シチュエーション法は、養育者との分離と再会に対する乳児の反応から愛着の型を評価します。",
        "Metode Strange Situation menilai pola kelekatan bayi dari reaksinya saat berpisah dan bertemu kembali dengan pengasuh.",
      ],
      [
        "安定型では、分離時に不安を示しても、再会すると養育者を安全基地として安心し、再び探索や遊びに戻ります。",
        "Pada pola aman, bayi dapat cemas saat berpisah, tetapi setelah bertemu kembali merasa tenang karena pengasuh menjadi dasar aman, lalu kembali bereksplorasi atau bermain.",
      ],
    ],
    choices: [
      [
        "選択肢1：適切です。分離で不安になり、再会で安心して遊びを再開するのは安定型の特徴です。",
        "Pilihan 1: Tepat. Cemas saat berpisah lalu tenang dan kembali bermain setelah bertemu merupakan ciri kelekatan aman.",
      ],
      [
        "選択肢2：再会時に接近しながら怒りや抵抗を強く示すのは、アンビバレント型の特徴です。",
        "Pilihan 2: Mendekat tetapi menunjukkan kemarahan atau penolakan kuat saat bertemu kembali merupakan ciri pola ambivalen.",
      ],
      [
        "選択肢3：再会しても養育者への関心を示さない反応は、安定型とはいえません。",
        "Pilihan 3: Tidak menunjukkan minat kepada pengasuh setelah bertemu kembali bukan pola aman.",
      ],
      [
        "選択肢4：分離時にも再会時にも養育者への反応が乏しいのは、回避型にみられる特徴です。",
        "Pilihan 4: Reaksi yang minim baik saat berpisah maupun bertemu kembali merupakan ciri yang terlihat pada pola menghindar.",
      ],
      [
        "選択肢5：安定型でも養育者との分離時には不安や苦痛を示すことがあるため、この記述は不十分です。",
        "Pilihan 5: Pada pola aman pun bayi dapat menunjukkan kecemasan atau kesusahan saat berpisah, sehingga pernyataan ini tidak tepat.",
      ],
    ],
    point: [
      "ポイント：安定型は「分離で不安、再会で安心、探索を再開」という流れで覚えます。",
      "Poin penting: Ingat pola aman sebagai urutan “cemas saat berpisah, tenang saat bertemu kembali, lalu kembali bereksplorasi.”",
    ],
  },
  "2022-070": {
    overview: [
      [
        "乳幼児の言語は、クーイング、喃語、初語・一語文、二語文へと発達し、その後語彙が急速に増えます。",
        "Bahasa bayi berkembang dari cooing, babbling, kata pertama atau kalimat satu kata, menuju kalimat dua kata, kemudian kosakatanya meningkat pesat.",
      ],
      [
        "発達時期には個人差がありますが、代表的な目安と用語の順序を区別することが重要です。",
        "Walaupun waktu perkembangan berbeda pada setiap anak, penting membedakan urutan istilah dan patokan usia umumnya.",
      ],
    ],
    choices: [
      [
        "選択肢1：生後6か月ごろは喃語がみられる時期で、意味のある初語は一般に1歳ごろです。",
        "Pilihan 1: Sekitar usia enam bulan mulai muncul babbling, sedangkan kata pertama yang bermakna umumnya sekitar satu tahun.",
      ],
      [
        "選択肢2：喃語は生後6か月ごろからみられ、1歳ごろには初語が現れます。",
        "Pilihan 2: Babbling muncul sekitar usia enam bulan, dan sekitar satu tahun mulai muncul kata pertama.",
      ],
      [
        "選択肢3：適切です。1歳半ごろには語彙が急速に増える語彙爆発がみられます。",
        "Pilihan 3: Tepat. Sekitar usia satu setengah tahun terjadi ledakan kosakata, yaitu pertambahan kata secara cepat.",
      ],
      [
        "選択肢4：一語文は初語と同じく1歳ごろからみられ、2歳半ごろでは遅すぎます。",
        "Pilihan 4: Kalimat satu kata muncul sekitar usia satu tahun seperti kata pertama; usia dua setengah tahun terlalu lambat sebagai patokan.",
      ],
      [
        "選択肢5：二語文は一般に1歳半から2歳ごろに現れ、3歳ごろにはより複雑な文へ発達します。",
        "Pilihan 5: Kalimat dua kata umumnya muncul sekitar usia satu setengah hingga dua tahun; pada usia tiga tahun berkembang menjadi kalimat lebih kompleks.",
      ],
    ],
    point: [
      "ポイント：おおよその順序は、生後6か月ごろの喃語、1歳ごろの初語、1歳半ごろの二語文と語彙爆発です。",
      "Poin penting: Urutan umumnya adalah babbling sekitar enam bulan, kata pertama sekitar satu tahun, lalu kalimat dua kata dan ledakan kosakata sekitar satu setengah tahun.",
    ],
  },
};

const questions = JSON.parse(fs.readFileSync(dataPath, "utf8"));
const targetIds = Object.keys(content);
let updated = 0;

for (const question of questions) {
  const entry = content[question.id];
  if (!entry) continue;

  const correctIndex =
    question.choices.findIndex(
      (choice) => choice.id === question.correctChoiceId,
    ) + 1;

  if (correctIndex < 1) {
    throw new Error(`Correct choice not found for ${question.id}`);
  }

  question.explanationHtml = explanation(entry, correctIndex);
  updated += 1;
}

if (updated !== targetIds.length) {
  throw new Error(`Expected ${targetIds.length} updates, received ${updated}`);
}

fs.writeFileSync(dataPath, `${JSON.stringify(questions, null, 2)}\n`);
console.log(`Updated ${updated} questions for 2022 batch 061-070.`);
