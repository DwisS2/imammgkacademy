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
  "2022-021": {
    overview: [
      [
        "正解は3です。高校生の孫は家事と介護を担うヤングケアラーの状態にあり、学業への影響も心配されます。",
        "Jawaban yang benar adalah 3. Cucu yang masih SMA berada dalam situasi young carer karena menanggung pekerjaan rumah dan perawatan, sehingga pendidikannya juga berisiko terdampak.",
      ],
      [
        "介護福祉職だけで抱えず、学校と介護支援専門員につなぎ、孫とHさんの双方を支える体制をつくります。",
        "Kasus tidak ditangani petugas kaigo sendirian; hubungkan dengan sekolah dan care manager untuk mendukung cucu serta H.",
      ],
    ],
    choices: {
      1: [
        "恩返しを理由に介護を求めることは、未成年の孫の負担や権利を軽視します。",
        "Meminta cucu merawat sebagai balas budi mengabaikan beban dan haknya sebagai anak di bawah umur.",
      ],
      2: [
        "家事負担だけを理由に、本人の意向を確認せず施設入所を勧めるのは適切ではありません。",
        "Tidak tepat langsung menyarankan fasilitas hanya karena beban rumah tangga tanpa memastikan keinginan H.",
      ],
      3: [
        "高校の先生と介護支援専門員への相談は、学業と介護の両面を多機関で支える対応です。",
        "Berkonsultasi dengan guru sekolah dan care manager mendukung pendidikan serta perawatan melalui kerja sama lintas lembaga.",
      ],
      4: [
        "孫に在宅リハビリテーションまで担わせると、負担がさらに増えます。",
        "Meminta cucu ikut menangani rehabilitasi di rumah justru menambah bebannya.",
      ],
      5: [
        "近所に直接家事を依頼する前に、本人の同意と正式な相談支援を整える必要があります。",
        "Sebelum meminta bantuan tetangga, diperlukan persetujuan pengguna dan dukungan konsultasi yang resmi.",
      ],
    },
    point: [
      "ヤングケアラー支援では、子どもの声を聴き、教育・福祉・介護が連携します。",
      "Dukungan young carer harus mendengar suara anak dan menghubungkan sektor pendidikan, kesejahteraan, serta kaigo.",
    ],
  },
  "2022-022": {
    overview: [
      [
        "正解は1です。サービス担当者会議の招集と進行は、介護支援専門員の重要な職務です。",
        "Jawaban yang benar adalah 1. Mengundang dan mengoordinasikan rapat penyedia layanan merupakan tugas penting care manager.",
      ],
      [
        "会議では利用者・家族と各サービス担当者が情報を共有し、ケアプランの内容を検討します。",
        "Dalam rapat, pengguna, keluarga, dan para penyedia layanan berbagi informasi serta meninjau isi care plan.",
      ],
    ],
    choices: {
      1: [
        "介護支援専門員が関係者を招集し、専門的意見を求めて調整します。",
        "Care manager mengundang pihak terkait, meminta pendapat profesional, dan melakukan koordinasi.",
      ],
      2: [
        "利用者宅での開催が有効な場合はありますが、開催場所は自宅に義務づけられていません。",
        "Rapat dapat bermanfaat bila dilakukan di rumah pengguna, tetapi lokasinya tidak diwajibkan selalu di sana.",
      ],
      3: [
        "月1回以上という一律の開催義務はなく、計画作成・変更時など必要に応じて行います。",
        "Tidak ada kewajiban seragam minimal sebulan sekali; rapat dilakukan saat penyusunan, perubahan rencana, atau ketika diperlukan.",
      ],
      4: [
        "主目的は職員研修ではなく、利用者の課題と支援方針の共有・調整です。",
        "Tujuan utama bukan pelatihan petugas, melainkan berbagi dan mengoordinasikan masalah serta arah dukungan pengguna.",
      ],
      5: [
        "本人を特定して支援を検討する会議なので、氏名を必ず匿名化するものではありません。",
        "Karena rapat membahas dukungan individu tertentu, nama pengguna tidak selalu dianonimkan.",
      ],
    },
    point: [
      "サービス担当者会議は、多職種連携によってケアプランの実効性を高める場です。",
      "Rapat penyedia layanan meningkatkan efektivitas care plan melalui kolaborasi multiprofesi.",
    ],
  },
  "2022-023": {
    overview: [
      [
        "正解は5です。地域包括支援センターは制度に基づき専門職が相談支援を行うフォーマルサービスです。",
        "Jawaban yang benar adalah 5. Pusat dukungan komprehensif komunitas adalah layanan formal tempat tenaga profesional memberi konsultasi berdasarkan sistem resmi.",
      ],
      [
        "フォーマルサービスは行政や制度、専門機関による支援で、家族・友人・住民の支えはインフォーマルです。",
        "Layanan formal berasal dari pemerintah, sistem, atau lembaga profesional, sedangkan bantuan keluarga, teman, dan warga bersifat informal.",
      ],
    ],
    choices: {
      1: [
        "地域住民による見守りは、住民の自発的な支援でありインフォーマルサービスです。",
        "Pemantauan oleh warga merupakan bantuan sukarela dan termasuk layanan informal.",
      ],
      2: [
        "家族による買物支援は、私的な関係に基づくインフォーマルな支援です。",
        "Bantuan belanja dari keluarga adalah dukungan informal berdasarkan hubungan pribadi.",
      ],
      3: [
        "学生サークルのボランティア活動は、自発的な地域活動でありインフォーマルです。",
        "Kegiatan sukarela kelompok mahasiswa adalah aktivitas komunitas sukarela dan bersifat informal.",
      ],
      4: [
        "友人や知人との相互扶助は、制度外の人間関係によるインフォーマルな支援です。",
        "Saling membantu antar teman dan kenalan merupakan dukungan informal di luar sistem resmi.",
      ],
      5: [
        "地域包括支援センターは公的制度に位置づけられた専門的相談機関です。",
        "Pusat dukungan komprehensif komunitas adalah lembaga konsultasi profesional dalam sistem publik.",
      ],
    },
    point: [
      "支援では、フォーマル資源とインフォーマル資源を本人の希望に沿って組み合わせます。",
      "Dalam dukungan, sumber daya formal dan informal dipadukan sesuai keinginan pengguna.",
    ],
  },
  "2022-024": {
    overview: [
      [
        "正解は2です。介護福祉士は、質の高い介護を広く提供できるよう、後継者の育成にも努めます。",
        "Jawaban yang benar adalah 2. Care worker bersertifikat juga berupaya membina generasi penerus agar layanan berkualitas dapat tersedia bagi semua orang.",
      ],
      [
        "職業倫理には、利用者本位、個別性、秘密保持、地域連携、専門性の向上が含まれます。",
        "Etika profesi mencakup orientasi pada pengguna, individualitas, kerahasiaan, kerja sama komunitas, dan peningkatan profesionalitas.",
      ],
    ],
    choices: {
      1: [
        "利用者の地域生活を支えるため、地域住民や関係機関との連携は重要です。",
        "Kerja sama dengan warga dan lembaga terkait penting untuk mendukung kehidupan pengguna di komunitas.",
      ],
      2: [
        "後継者の育成は、介護の質と専門性を社会全体で維持する職業倫理上の責務です。",
        "Membina penerus adalah tanggung jawab etis untuk menjaga kualitas dan profesionalitas kaigo di masyarakat.",
      ],
      3: [
        "よいと思う介護でも画一的に行わず、利用者ごとの希望と状態に合わせます。",
        "Walau dianggap baik, layanan tidak diberikan secara seragam, tetapi disesuaikan dengan kondisi dan keinginan tiap pengguna.",
      ],
      4: [
        "利用者情報は業務外で公表せず、退職後も秘密を保持します。",
        "Informasi pengguna tidak boleh diumumkan di luar pekerjaan dan kerahasiaannya tetap dijaga setelah berhenti bekerja.",
      ],
      5: [
        "専門職自身の価値観より、利用者の価値観と自己決定を尊重します。",
        "Nilai dan penentuan diri pengguna harus dihormati di atas nilai pribadi petugas.",
      ],
    },
    point: [
      "専門職倫理は、善意だけでなく、利用者の権利と社会的責任に基づく行動基準です。",
      "Etika profesional bukan hanya niat baik, tetapi standar tindakan berdasarkan hak pengguna dan tanggung jawab sosial.",
    ],
  },
  "2022-025": {
    overview: [
      [
        "正解は4です。個人情報に関する苦情受付と対応体制は、利用者に分かる形で周知します。",
        "Jawaban yang benar adalah 4. Sistem penerimaan dan penanganan keluhan terkait data pribadi harus diinformasikan dengan jelas kepada pengguna.",
      ],
      [
        "安全管理では、取得・利用・保管・廃棄の各段階で漏えい、紛失、不正利用を防ぎます。",
        "Pengamanan data harus mencegah kebocoran, kehilangan, dan penyalahgunaan pada tahap pengumpulan, penggunaan, penyimpanan, serta pemusnahan.",
      ],
    ],
    choices: {
      1: [
        "私物スマートフォンの持込みは、無断撮影や情報持出しを防ぐためルールで制限します。",
        "Ponsel pribadi perlu dibatasi dengan aturan untuk mencegah foto tanpa izin dan pengeluaran data.",
      ],
      2: [
        "不要な個人情報は、復元できない方法で確実に廃棄します。",
        "Data pribadi yang tidak diperlukan harus dimusnahkan dengan cara yang tidak dapat dipulihkan.",
      ],
      3: [
        "適切なインデックスは情報を整理し、必要な照会へ安全かつ迅速に対応するために役立ちます。",
        "Indeks yang tepat membantu penataan data serta respons yang aman dan cepat terhadap permintaan informasi.",
      ],
      4: [
        "苦情対応体制の掲示と周知は、透明性を確保し、利用者の権利を守ります。",
        "Mengumumkan sistem penanganan keluhan menjamin transparansi dan melindungi hak pengguna.",
      ],
      5: [
        "休憩室への監視カメラ設置は職員のプライバシーを侵害し得るため、必要性と相当性を欠きます。",
        "Kamera pengawas di ruang istirahat dapat melanggar privasi petugas dan tidak proporsional.",
      ],
    },
    point: [
      "個人情報保護では、情報の利便性と本人の権利保護を両立させます。",
      "Perlindungan data pribadi harus menyeimbangkan kegunaan informasi dan perlindungan hak pemilik data.",
    ],
  },
  "2022-026": {
    overview: [
      [
        "正解は2です。暴力には明確に中止を求め、安全を確保して上司へ相談します。",
        "Jawaban yang benar adalah 2. Saat mengalami kekerasan, petugas harus tegas meminta penghentian, mengamankan diri, dan berkonsultasi dengan atasan.",
      ],
      [
        "ハラスメントは個人が我慢する問題ではなく、事業所が組織的に予防・対応する労働安全上の課題です。",
        "Harassment bukan masalah yang harus ditahan sendiri, melainkan persoalan keselamatan kerja yang harus dicegah dan ditangani organisasi.",
      ],
    ],
    choices: {
      1: [
        "急に抱きつかれる行為を黙って耐えず、拒否を伝えて距離を取り、報告します。",
        "Jangan diam menahan pelukan mendadak; nyatakan penolakan, jaga jarak, dan laporkan.",
      ],
      2: [
        "「やめてください」と境界を示し、上司へ相談することは適切な組織対応につながります。",
        "Mengatakan “tolong hentikan” dan berkonsultasi dengan atasan menetapkan batas serta memungkinkan respons organisasi.",
      ],
      3: [
        "苦痛な性的発言を笑顔で聞き続ける必要はなく、明確に伝えて報告します。",
        "Petugas tidak perlu terus tersenyum mendengarkan ucapan seksual yang menyakitkan; nyatakan keberatan dan laporkan.",
      ],
      4: [
        "暴言が続く状況で単独訪問を継続せず、担当変更や複数訪問などを組織で検討します。",
        "Jangan terus berkunjung sendirian saat kekerasan verbal berlanjut; organisasi perlu mempertimbangkan pergantian petugas atau kunjungan berdua.",
      ],
      5: [
        "怒鳴られても契約外サービスを実施せず、提供範囲を説明して事業所へ報告します。",
        "Walau dibentak, jangan melakukan layanan di luar kontrak; jelaskan batas layanan dan laporkan kepada kantor.",
      ],
    },
    point: [
      "利用者の尊厳を守ることと、介護従事者が安全に働く権利は両立させる必要があります。",
      "Martabat pengguna dan hak petugas untuk bekerja dengan aman harus sama-sama dilindungi.",
    ],
  },
  "2022-027": {
    overview: [
      [
        "正解は1です。上半身を少し相手に傾ける姿勢は、関心を向けて傾聴していることを示します。",
        "Jawaban yang benar adalah 1. Sedikit mencondongkan tubuh ke arah pengguna menunjukkan perhatian dan sikap mendengarkan.",
      ],
      [
        "基本姿勢では、相手が圧迫感を感じない距離・位置・視線と、開かれた身体表現を意識します。",
        "Sikap dasar komunikasi memperhatikan jarak, posisi, tatapan yang tidak menekan, serta bahasa tubuh terbuka.",
      ],
    ],
    choices: {
      1: [
        "適度に身体を相手へ向けることは、話を受け止める積極的傾聴の姿勢です。",
        "Mengarahkan tubuh secara wajar kepada lawan bicara adalah sikap mendengarkan aktif.",
      ],
      2: [
        "正面に立ったまま話し続けると、威圧感を与え、一方的な会話になりやすいです。",
        "Terus berdiri tepat di depan dapat menekan pengguna dan membuat komunikasi sepihak.",
      ],
      3: [
        "腕組みは拒否的・防御的な印象を与える可能性があります。",
        "Menyilangkan tangan dapat memberi kesan menolak atau defensif.",
      ],
      4: [
        "目を見つめ続けることは相手に緊張や圧迫感を与えるため、自然な視線にします。",
        "Tatapan terus-menerus dapat menimbulkan ketegangan dan tekanan, sehingga gunakan kontak mata yang alami.",
      ],
      5: [
        "必要以上に緊張感を示すのではなく、安心して話せる落ち着いた姿勢をとります。",
        "Bukan menunjukkan ketegangan berlebihan, tetapi gunakan sikap tenang agar pengguna nyaman berbicara.",
      ],
    },
    point: [
      "非言語メッセージも、言葉と同じように利用者の安心感へ影響します。",
      "Pesan nonverbal memengaruhi rasa aman pengguna sama kuatnya dengan kata-kata.",
    ],
  },
  "2022-028": {
    overview: [
      [
        "正解は5です。アサーティブな表現は、相手を尊重しながら自分の意見も率直かつ適切に伝えます。",
        "Jawaban yang benar adalah 5. Komunikasi asertif menyampaikan pendapat sendiri secara jujur dan tepat sambil tetap menghormati orang lain.",
      ],
      [
        "受身的に我慢することでも、攻撃的に従わせることでもなく、双方の権利を大切にします。",
        "Asertif bukan pasif menahan diri dan bukan agresif memaksa, tetapi menghargai hak kedua pihak.",
      ],
    ],
    choices: {
      1: [
        "要求を無条件に受け入れることは受身的な対応で、専門職として必要な説明がありません。",
        "Menerima semua permintaan tanpa syarat adalah sikap pasif dan tidak memberi penjelasan profesional yang diperlukan.",
      ],
      2: [
        "苦情に沈黙して我慢するだけでは、相互理解や問題解決につながりません。",
        "Diam menahan keluhan tidak menghasilkan saling pengertian atau penyelesaian masalah.",
      ],
      3: [
        "介護福祉職の都合へ合わせるよう説得することは、攻撃的で利用者主体ではありません。",
        "Membujuk pengguna mengikuti kepentingan petugas bersifat agresif dan tidak berpusat pada pengguna.",
      ],
      4: [
        "従うことが利益だと一方的に伝えると、利用者の自己決定を損ないます。",
        "Secara sepihak mengatakan kepatuhan adalah demi kebaikan pengguna merusak penentuan dirinya.",
      ],
      5: [
        "利用者の思いを尊重しつつ意見を率直に伝えることが、アサーティブな関わりです。",
        "Menghormati perasaan pengguna sambil menyampaikan pendapat dengan jujur adalah komunikasi asertif.",
      ],
    },
    point: [
      "アサーティブ・コミュニケーションでは、「相手も自分も大切にする」姿勢を保ちます。",
      "Dalam komunikasi asertif, pertahankan sikap menghargai diri sendiri dan lawan bicara.",
    ],
  },
  "2022-029": {
    overview: [
      [
        "正解は4です。共感的理解では、Jさんの立場から不安を推し測り、その理解を言葉で返します。",
        "Jawaban yang benar adalah 4. Pemahaman empatik berarti memperkirakan kecemasan dari sudut pandang J dan menyampaikan pemahaman itu dengan kata-kata.",
      ],
      [
        "Jさんは全盲なので、うなずきなど視覚だけに頼る反応ではなく、音声で明確に伝える必要があります。",
        "Karena J tunanetra total, respons tidak boleh hanya visual seperti mengangguk; pemahaman perlu disampaikan jelas melalui suara.",
      ],
    ],
    choices: {
      1: [
        "うなずきだけでは全盲のJさんに傾聴の反応が伝わりません。",
        "Anggukan saja tidak menyampaikan respons mendengarkan kepada J yang tunanetra total.",
      ],
      2: [
        "沈黙はJさんに介護福祉職の理解や存在を伝えにくく、不安を強める可能性があります。",
        "Diam tidak menyampaikan pemahaman atau keberadaan petugas dan dapat menambah kecemasan J.",
      ],
      3: [
        "話を要約することは内容確認には有効ですが、感情への共感を示すには不十分です。",
        "Merangkum pembicaraan berguna untuk memastikan isi, tetapi belum cukup menunjukkan empati terhadap perasaan.",
      ],
      4: [
        "相手の立場で感情を理解し、それを言葉で伝える対応が共感的理解です。",
        "Memahami perasaan dari sudut pandang pengguna lalu mengungkapkannya dengan kata-kata adalah pemahaman empatik.",
      ],
      5: [
        "励ます前に、まずJさんが感じている不安を受け止める必要があります。",
        "Sebelum memberi semangat, kecemasan yang dirasakan J perlu diterima terlebih dahulu.",
      ],
    },
    point: [
      "共感は心の中で理解するだけでなく、相手に分かる方法で伝えて初めて成立します。",
      "Empati tidak cukup hanya dipahami dalam hati; empati perlu disampaikan dengan cara yang dapat diterima lawan bicara.",
    ],
  },
  "2022-030": {
    overview: [
      [
        "正解は4です。Jさんとトイレや食堂まで一緒に歩いて確認すると、施設内の位置関係を具体的に学べます。",
        "Jawaban yang benar adalah 4. Berjalan bersama J menuju toilet dan ruang makan membantunya mempelajari posisi ruang secara konkret.",
      ],
      [
        "視覚障害者への支援では、事前の声かけ、具体的な方向説明、環境理解を促す反復が重要です。",
        "Dukungan bagi tunanetra memerlukan sapaan terlebih dahulu, penjelasan arah yang konkret, dan pengulangan untuk memahami lingkungan.",
      ],
    ],
    choices: {
      1: [
        "いきなり肩に触れると驚かせるため、先に名乗って声をかけてから接触します。",
        "Menyentuh bahu tiba-tiba dapat mengejutkan; sebutkan diri dan sapa terlebih dahulu sebelum menyentuh.",
      ],
      2: [
        "誘導中は声を最小限にせず、段差や方向など必要な情報を具体的に伝えます。",
        "Saat memandu, jangan meminimalkan suara; jelaskan undakan, arah, dan informasi penting secara konkret.",
      ],
      3: [
        "「こちらに」ではなく、「右に曲がります」のように方向を明確に伝えます。",
        "Jangan mengatakan “ke sini”; jelaskan arah secara jelas seperti “kita berbelok ke kanan”.",
      ],
      4: [
        "よく利用する場所を一緒に歩いて確認することは、見通しと自信を高め、不安を軽減します。",
        "Mengecek tempat yang sering digunakan sambil berjalan bersama meningkatkan orientasi dan kepercayaan diri serta mengurangi kecemasan.",
      ],
      5: [
        "まだ座席配置を把握していないJさんに、好きな場所を自分だけで選ばせるのは困難です。",
        "Sulit meminta J memilih tempat duduk sendiri saat ia belum memahami tata letaknya.",
      ],
    },
    point: [
      "視覚障害者の自立支援では、代行するだけでなく、本人が環境を把握できるよう支えます。",
      "Dukungan kemandirian tunanetra bukan sekadar menggantikan tindakan, tetapi membantu orang memahami lingkungannya.",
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
console.log(`Updated ${updated} questions for 2022 batch 021-030.`);
