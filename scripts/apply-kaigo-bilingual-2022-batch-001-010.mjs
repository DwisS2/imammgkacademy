import fs from "node:fs";

const file = "lib/kaigofukushi/imported-questions-kakomonn.json";
const esc = (value) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
const paragraph = (jp, id, className = "") =>
  `<p${className ? ` class="${className}"` : ""}><strong>日本語：</strong>${esc(jp)}<br><strong>Indonesia:</strong> ${esc(id)}</p>`;
const explanation = (question, content) => {
  const choices = Object.entries(content.choices)
    .map(([choiceId, [jp, id]]) =>
      paragraph(
        `${choiceId}．${jp}`,
        `${choiceId}. ${id}`,
        `kaigo-id-choice${choiceId === String(question.correctChoiceId) ? " is-correct" : ""}`,
      ),
    )
    .join("");

  return `<div class="kaigo-id-explanation kaigo-id-manual">${content.overview
    .map(([jp, id]) => paragraph(jp, id))
    .join("")}${choices}${paragraph(content.point[0], content.point[1], "kaigo-id-point")}</div>`;
};

const content = {
  "2022-001": {
    overview: [
      [
        "正解は4です。ミルトン・メイヤロフは『ケアの本質－生きることの意味』の著者です。",
        "Jawaban yang benar adalah 4. Milton Mayeroff adalah penulis On Caring yang diterjemahkan sebagai 『ケアの本質－生きることの意味』.",
      ],
      [
        "メイヤロフは、ケアを相手が成長し、自己実現することを助ける行為として捉えました。",
        "Mayeroff memandang caring sebagai tindakan membantu orang lain bertumbuh dan mewujudkan dirinya.",
      ],
    ],
    choices: {
      1: [
        "神谷美恵子は『生きがいについて』などで知られますが、この著書の作者ではありません。",
        "Kamiya Mieko dikenal antara lain melalui 『生きがいについて』, tetapi bukan penulis buku tersebut.",
      ],
      2: [
        "糸賀一雄は知的障害児・者福祉の実践と思想で知られます。",
        "Itoga Kazuo dikenal atas praktik dan pemikirannya dalam kesejahteraan penyandang disabilitas intelektual.",
      ],
      3: [
        "フローレンス・ナイチンゲールは近代看護と衛生改革に大きく貢献しました。",
        "Florence Nightingale berjasa besar dalam keperawatan modern dan reformasi sanitasi.",
      ],
      4: [
        "ミルトン・メイヤロフがこの著書でケアの意味を論じたため、正解です。",
        "Milton Mayeroff membahas makna caring dalam buku tersebut, sehingga pilihan ini benar.",
      ],
      5: [
        "ベンクト・ニィリエはノーマライゼーションの8原理を示した人物です。",
        "Bengt Nirje adalah tokoh yang merumuskan delapan prinsip normalisasi.",
      ],
    },
    point: [
      "著者と代表的な概念・著書を組み合わせて覚えることが重要です。",
      "Penting mengingat pasangan tokoh dengan konsep atau karya utamanya.",
    ],
  },
  "2022-002": {
    overview: [
      [
        "正解は1です。Aさんの恐怖の訴えと複数のあざから、高齢者虐待が強く疑われます。",
        "Jawaban yang benar adalah 1. Pengakuan rasa takut dan beberapa memar pada A menunjukkan dugaan kuat kekerasan terhadap lansia.",
      ],
      [
        "介護福祉職は安全を優先し、上司へ報告するとともに、市町村などの相談・通報先につなげます。",
        "Tenaga kaigo harus memprioritaskan keselamatan, melapor kepada atasan, serta menghubungkan kasus ke pemerintah kota atau saluran pelaporan terkait.",
      ],
    ],
    choices: {
      1: [
        "虐待を疑い、組織内で報告して市町村へ通報する対応が適切です。",
        "Mencurigai kekerasan, melapor dalam organisasi, dan melaporkannya kepada pemerintah kota adalah tindakan yang tepat.",
      ],
      2: [
        "息子の就労相談だけでは、Aさんに迫る危険を直ちに解消できません。",
        "Konsultasi pekerjaan bagi anak saja tidak segera mengatasi bahaya yang dihadapi A.",
      ],
      3: [
        "Aさんがためらっていても、安全確保のために何もしないことは不適切です。",
        "Walaupun A ragu, tidak melakukan apa pun tidak tepat karena keselamatannya harus dilindungi.",
      ],
      4: [
        "介護福祉職が息子を直接問い詰めると、暴力が悪化する危険があります。",
        "Menghadapi anak secara langsung dapat meningkatkan risiko kekerasan.",
      ],
      5: [
        "近隣住民への安易な聞き取りは、プライバシー侵害や危険の増大につながります。",
        "Menanyai tetangga tanpa prosedur dapat melanggar privasi dan memperbesar risiko.",
      ],
    },
    point: [
      "虐待が疑われるときは、本人の安全、組織的対応、速やかな相談・通報を優先します。",
      "Saat kekerasan dicurigai, utamakan keselamatan korban, penanganan secara organisasi, serta konsultasi dan pelaporan segera.",
    ],
  },
  "2022-003": {
    overview: [
      [
        "正解は5です。介護に疲れているBさんには、まず努力とつらさを受け止める共感的な応答が必要です。",
        "Jawaban yang benar adalah 5. Kepada B yang kelelahan merawat ibunya, respons pertama harus mengakui usaha dan penderitaannya secara empatik.",
      ],
      [
        "助言や評価を急がず、介護者が安心して気持ちを話せる関係をつくります。",
        "Jangan terburu-buru memberi saran atau penilaian; bangun hubungan agar pengasuh dapat mengungkapkan perasaannya dengan aman.",
      ],
    ],
    choices: {
      1: [
        "施設利用の提案を直ちに行うより、最初にBさんの気持ちを傾聴します。",
        "Sebelum langsung menyarankan fasilitas, dengarkan dahulu perasaan B.",
      ],
      2: [
        "介護福祉職自身の疲れを話すと、Bさんから話の焦点が移ります。",
        "Membicarakan kelelahan petugas sendiri mengalihkan fokus dari B.",
      ],
      3: [
        "「どの家族も疲れている」と一般化すると、Bさんの苦痛を軽視することになります。",
        "Mengatakan semua keluarga juga lelah berarti mengecilkan penderitaan B.",
      ],
      4: [
        "近隣住民への相談を先に勧めることは、本人の思いの受容やプライバシーへの配慮を欠きます。",
        "Langsung menyarankan bertanya kepada tetangga kurang menerima perasaan B dan kurang mempertimbangkan privasi.",
      ],
      5: [
        "「お母さんのためによく頑張ってこられましたね」は、努力を認める共感的な言葉です。",
        "Ucapan “Anda sudah berusaha keras demi ibu” merupakan respons empatik yang mengakui usahanya.",
      ],
    },
    point: [
      "介護者支援では、問題解決を急ぐ前に、傾聴・受容・共感を示します。",
      "Dalam dukungan kepada pengasuh, tunjukkan sikap mendengar, menerima, dan berempati sebelum bergegas memecahkan masalah.",
    ],
  },
  "2022-004": {
    overview: [
      [
        "正解は2です。介護福祉職の適切な自己開示は、利用者との信頼関係を形成するために行います。",
        "Jawaban yang benar adalah 2. Pengungkapan diri yang tepat oleh tenaga kaigo dilakukan untuk membangun hubungan saling percaya dengan pengguna.",
      ],
      [
        "自己開示は目的や場面を考え、利用者の利益になる範囲で行う必要があります。",
        "Pengungkapan diri harus mempertimbangkan tujuan dan situasi serta dibatasi pada hal yang bermanfaat bagi pengguna.",
      ],
    ],
    choices: {
      1: [
        "自己開示はジョハリの窓の「開放の窓」を狭めるのではなく、一般に広げる働きがあります。",
        "Pengungkapan diri bukan mempersempit area terbuka pada Johari Window, tetapi umumnya memperluasnya.",
      ],
      2: [
        "適切な自己開示は親近感や安心感を生み、信頼関係の形成を助けます。",
        "Pengungkapan diri yang tepat menumbuhkan kedekatan dan rasa aman sehingga membantu membangun kepercayaan.",
      ],
      3: [
        "利用者の自己開示を強制することが目的ではありません。",
        "Tujuannya bukan memaksa pengguna mengungkapkan dirinya.",
      ],
      4: [
        "利用者から信頼されているかを評価するための手段ではありません。",
        "Ini bukan alat untuk menilai apakah pengguna mempercayai petugas.",
      ],
      5: [
        "自分を客観的に深く分析することは自己覚知に関係し、自己開示の主目的ではありません。",
        "Menganalisis diri secara objektif dan mendalam berkaitan dengan kesadaran diri, bukan tujuan utama pengungkapan diri.",
      ],
    },
    point: [
      "専門職の自己開示は、利用者中心で、信頼形成に必要な範囲にとどめます。",
      "Pengungkapan diri profesional harus berpusat pada pengguna dan hanya sejauh diperlukan untuk membangun kepercayaan.",
    ],
  },
  "2022-005": {
    overview: [
      [
        "正解は2です。「地域共生社会」の実現に向けて、「我が事・丸ごと」の地域づくりが示されました。",
        "Jawaban yang benar adalah 2. Untuk mewujudkan masyarakat inklusif berbasis komunitas, ditekankan pembangunan komunitas dengan prinsip “urusan kita sendiri dan menyeluruh”.",
      ],
      [
        "住民が地域課題を自分のこととして捉え、制度や分野を越えて包括的に支え合う考え方です。",
        "Prinsip ini berarti warga memandang masalah komunitas sebagai persoalan bersama dan saling mendukung secara menyeluruh melampaui batas sistem atau sektor.",
      ],
    ],
    choices: {
      1: [
        "「日本型福祉社会」は、家族や企業などの役割を重視した過去の政策理念です。",
        "“Masyarakat kesejahteraan gaya Jepang” adalah gagasan kebijakan terdahulu yang menekankan peran keluarga dan perusahaan.",
      ],
      2: [
        "「我が事・丸ごとの地域づくり」は地域共生社会を具体化する考え方です。",
        "“Pembangunan komunitas sebagai urusan sendiri dan secara menyeluruh” adalah gagasan yang mewujudkan masyarakat inklusif berbasis komunitas.",
      ],
      3: [
        "健康で文化的な最低限度の生活は、日本国憲法第25条の生存権に関する表現です。",
        "Kehidupan minimum yang sehat dan berbudaya merupakan rumusan hak hidup dalam Pasal 25 Konstitusi Jepang.",
      ],
      4: [
        "社会保障と税の一体改革は、社会保障の安定財源確保などを目的とする別の政策です。",
        "Reformasi terpadu jaminan sosial dan pajak adalah kebijakan lain, antara lain untuk menjamin sumber pendanaan jaminan sosial.",
      ],
      5: [
        "国民皆保険・皆年金は、すべての国民を医療保険と年金で保障する仕組みです。",
        "Asuransi kesehatan dan pensiun universal adalah sistem yang mencakup seluruh penduduk dalam asuransi kesehatan dan pensiun.",
      ],
    },
    point: [
      "地域共生社会では、「他人事」ではなく「我が事」として地域課題に関わることが重視されます。",
      "Dalam masyarakat inklusif berbasis komunitas, warga diharapkan terlibat dalam masalah lokal sebagai urusan sendiri, bukan urusan orang lain.",
    ],
  },
  "2022-006": {
    overview: [
      [
        "正解は2です。2019年（令和元年）の国民生活基礎調査では、2人世帯が最も多くなっています。",
        "Jawaban yang benar adalah 2. Dalam Survei Dasar Kehidupan Nasional 2019, rumah tangga beranggotakan dua orang merupakan kelompok terbanyak.",
      ],
      [
        "世帯数だけでなく、平均世帯人員や高齢者世帯などの概数も区別して理解します。",
        "Selain jumlah rumah tangga, pahami pula perbedaan angka rata-rata anggota rumah tangga dan kelompok rumah tangga lansia.",
      ],
    ],
    choices: {
      1: [
        "平均世帯人員は約2.39人であり、3人を上回っていません。",
        "Rata-rata anggota rumah tangga sekitar 2,39 orang, sehingga tidak melebihi tiga orang.",
      ],
      2: [
        "世帯人員別では2人世帯が最も多いため、正しい記述です。",
        "Berdasarkan jumlah anggota, rumah tangga dua orang adalah yang terbanyak, sehingga pernyataan ini benar.",
      ],
      3: [
        "単独世帯に占める高齢者世帯の割合は約半数で、半数を明確に超えるとはいえません。",
        "Proporsi rumah tangga lansia dalam rumah tangga satu orang sekitar setengah, sehingga tidak tepat disebut jelas lebih dari setengah.",
      ],
      4: [
        "母子世帯と父子世帯の合計は、高齢者世帯数より少なくなっています。",
        "Jumlah gabungan rumah tangga ibu tunggal dan ayah tunggal lebih sedikit daripada rumah tangga lansia.",
      ],
      5: [
        "総世帯数は約5,178万世帯で、7,000万世帯を超えていません。",
        "Jumlah seluruh rumah tangga sekitar 51,78 juta, bukan lebih dari 70 juta.",
      ],
    },
    point: [
      "統計問題では、調査年と単位を確認し、人数・世帯数・割合を混同しないことが大切です。",
      "Dalam soal statistik, periksa tahun dan satuannya serta jangan mencampur jumlah orang, jumlah rumah tangga, dan persentase.",
    ],
  },
  "2022-007": {
    overview: [
      [
        "正解は4です。少子高齢化により、高齢者を支える生産年齢人口は減少しています。",
        "Jawaban yang benar adalah 4. Akibat rendahnya angka kelahiran dan penuaan penduduk, populasi usia produktif yang menopang lansia terus menurun.",
      ],
      [
        "2015年以降も、人口減少、就業構造の変化、社会保障の支え手の減少が進んでいます。",
        "Sejak 2015, penurunan penduduk, perubahan struktur pekerjaan, dan berkurangnya kelompok penopang jaminan sosial terus berlangsung.",
      ],
    ],
    choices: {
      1: [
        "日本の総人口は増加ではなく、減少傾向にあります。",
        "Jumlah penduduk Jepang bukan meningkat, tetapi cenderung menurun.",
      ],
      2: [
        "共働き世帯は減少ではなく、長期的には増加しています。",
        "Rumah tangga dengan pasangan sama-sama bekerja tidak menurun, tetapi meningkat dalam jangka panjang.",
      ],
      3: [
        "非正規雇用労働者は一貫して減少しているとはいえません。",
        "Pekerja nonreguler tidak dapat dikatakan terus menurun.",
      ],
      4: [
        "高齢者を支える生産年齢人口が減少しているため、正しい記述です。",
        "Pernyataan ini benar karena populasi usia produktif yang menopang lansia menurun.",
      ],
      5: [
        "日本の国民負担率は、OECD諸国の中で最も高いわけではありません。",
        "Rasio beban nasional Jepang bukan yang tertinggi di antara negara OECD.",
      ],
    },
    point: [
      "人口構造では、高齢者数だけでなく、支える側の生産年齢人口の減少にも注目します。",
      "Dalam struktur penduduk, perhatikan bukan hanya jumlah lansia, tetapi juga penurunan populasi usia produktif sebagai kelompok penopang.",
    ],
  },
  "2022-008": {
    overview: [
      [
        "正解は3です。2020年（令和2年）の社会福祉法等の改正には、医療・介護データ基盤の整備の推進が含まれます。",
        "Jawaban yang benar adalah 3. Revisi Undang-Undang Kesejahteraan Sosial dan undang-undang terkait pada 2020 mencakup pengembangan infrastruktur data medis dan perawatan.",
      ],
      [
        "改正は、地域共生社会の実現、複合的な支援ニーズへの対応、介護基盤と人材確保などを進めるものです。",
        "Revisi tersebut mendorong masyarakat inklusif berbasis komunitas, penanganan kebutuhan kompleks, penguatan layanan kaigo, dan penyediaan tenaga kerja.",
      ],
    ],
    choices: {
      1: [
        "市町村地域福祉計画を新たに初めて創設した改正ではありません。",
        "Revisi ini bukan pertama kali membentuk rencana kesejahteraan komunitas tingkat kota.",
      ],
      2: [
        "施設を中心に拡大することではなく、地域生活を包括的に支える方向が重視されています。",
        "Arah kebijakan menekankan dukungan menyeluruh bagi kehidupan di komunitas, bukan sekadar memperluas institusi.",
      ],
      3: [
        "医療・介護の情報を活用するデータ基盤の整備を推進するため、正解です。",
        "Pilihan ini benar karena revisi mendorong infrastruktur data untuk pemanfaatan informasi medis dan perawatan.",
      ],
      4: [
        "市町村が介護サービスを直接運営する範囲を拡大することが中心ではありません。",
        "Fokus revisi bukan memperluas layanan kaigo yang dioperasikan langsung oleh pemerintah kota.",
      ],
      5: [
        "介護ロボットを人の介護に置き換えて廃止するのではなく、業務効率化や負担軽減も推進されます。",
        "Revisi tidak meninggalkan robot kaigo dan menggantinya sepenuhnya dengan tenaga manusia; efisiensi kerja dan pengurangan beban juga didorong.",
      ],
    },
    point: [
      "法改正の目的は、地域での包括的支援と、持続可能な医療・介護提供体制の整備です。",
      "Tujuan revisi adalah dukungan menyeluruh di komunitas serta sistem layanan medis dan kaigo yang berkelanjutan.",
    ],
  },
  "2022-009": {
    overview: [
      [
        "正解は4です。Cさんは自立度が高く、見守りを受けながら自分らしい生活を続けられる住まいが適しています。",
        "Jawaban yang benar adalah 4. C masih cukup mandiri dan membutuhkan tempat tinggal yang memungkinkan kehidupan sesuai kebiasaannya dengan dukungan pemantauan.",
      ],
      [
        "サービス付き高齢者向け住宅は、バリアフリー構造に加え、安否確認と生活相談サービスを提供します。",
        "Perumahan lansia dengan layanan menyediakan bangunan bebas hambatan, pemeriksaan kondisi, dan konsultasi kehidupan.",
      ],
    ],
    choices: {
      1: [
        "認知症対応型共同生活介護は認知症の人が対象で、原則として要支援2以上が必要です。",
        "Group home untuk demensia ditujukan bagi penderita demensia dan pada prinsipnya membutuhkan tingkat dukungan minimal 2.",
      ],
      2: [
        "介護付有料老人ホームは、現在のCさんには介護の提供が過剰になる可能性があります。",
        "Panti lansia berbayar dengan layanan kaigo mungkin memberikan dukungan yang berlebihan bagi kondisi C saat ini.",
      ],
      3: [
        "軽費老人ホームA型は食事提供を含み、自炊を楽しみたいCさんの希望と合いにくいです。",
        "Rumah lansia berbiaya rendah tipe A menyediakan makanan sehingga kurang sesuai dengan keinginan C untuk tetap memasak sendiri.",
      ],
      4: [
        "安全な住環境と見守りを得ながら自立生活を続けられるため、最も適切です。",
        "Pilihan ini paling tepat karena C dapat tetap hidup mandiri dalam lingkungan aman dengan pemantauan.",
      ],
      5: [
        "養護老人ホームは、主に環境上・経済上の理由で在宅生活が困難な高齢者を対象とします。",
        "Panti kesejahteraan lansia terutama ditujukan bagi lansia yang sulit tinggal di rumah karena alasan lingkungan atau ekonomi.",
      ],
    },
    point: [
      "住まいの選択では、要介護度だけでなく、本人の生活能力、希望、必要な見守りを総合します。",
      "Dalam memilih tempat tinggal, pertimbangkan bukan hanya tingkat kebutuhan kaigo, tetapi juga kemampuan, keinginan, dan pemantauan yang diperlukan.",
    ],
  },
  "2022-010": {
    overview: [
      [
        "正解は5です。介護保険の保険給付費は、公費と第1号・第2号被保険者の保険料で賄われます。",
        "Jawaban yang benar adalah 5. Biaya manfaat asuransi kaigo dibiayai oleh dana publik serta premi peserta kategori 1 dan kategori 2.",
      ],
      [
        "財源は概ね公費50％、保険料50％で構成され、保険料部分を両被保険者区分が負担します。",
        "Komposisinya secara umum sekitar 50% dana publik dan 50% premi, dengan bagian premi ditanggung kedua kategori peserta.",
      ],
    ],
    choices: {
      1: [
        "保険料だけでなく、国・都道府県・市町村の公費も投入されます。",
        "Pendanaan tidak hanya berasal dari premi, tetapi juga dana publik pusat, prefektur, dan kota.",
      ],
      2: [
        "公費だけでなく、被保険者が負担する保険料も財源です。",
        "Selain dana publik, premi yang dibayar peserta juga menjadi sumber pendanaan.",
      ],
      3: [
        "現役世代の支援金という別枠ではなく、第2号被保険者の介護保険料として負担します。",
        "Beban kelompok usia kerja bukan pos bantuan terpisah, melainkan premi asuransi kaigo peserta kategori 2.",
      ],
      4: [
        "第1号被保険者だけでなく、第2号被保険者の保険料も含まれます。",
        "Pendanaan premi tidak hanya dari peserta kategori 1, tetapi juga kategori 2.",
      ],
      5: [
        "公費、第1号被保険者保険料、第2号被保険者保険料の組合せが正しいです。",
        "Kombinasi dana publik, premi kategori 1, dan premi kategori 2 adalah jawaban yang benar.",
      ],
    },
    point: [
      "第1号被保険者は65歳以上、第2号被保険者は40歳以上65歳未満の医療保険加入者です。",
      "Peserta kategori 1 berusia 65 tahun ke atas, sedangkan kategori 2 adalah peserta asuransi kesehatan berusia 40 sampai kurang dari 65 tahun.",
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
console.log(`Updated ${updated} questions for 2022 batch 001-010.`);
