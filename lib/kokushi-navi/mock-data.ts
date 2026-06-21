export type KokushiSubject = {
  id: string;
  name: string;
  nameId: string;
  description: string;
  color: string;
  bgColor: string;
  textColor: string;
  borderColor: string;
  iconPath: string;
  pdfCount: number;
};

export type KokushiPdf = {
  id: string;
  subjectId: string;
  title: string;
  titleId: string;
  description: string;
  pageCount: number;
  updatedAt: string;
};

export const KOKUSHI_SUBJECTS: KokushiSubject[] = [
  {
    id: "seikatsu-shien",
    name: "生活支援技術",
    nameId: "Teknik Dukungan Kehidupan",
    description: "Teknik membantu aktivitas sehari-hari: makan, mandi, berpakaian, mobilisasi.",
    color: "#F97316",
    bgColor: "bg-orange-50",
    textColor: "text-orange-500",
    borderColor: "border-orange-100",
    iconPath: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6",
    pdfCount: 5,
  },
  {
    id: "ninchisho",
    name: "認知症の理解",
    nameId: "Memahami Demensia",
    description: "Jenis, gejala, diagnosis, dan pendekatan perawatan demensia.",
    color: "#8B5CF6",
    bgColor: "bg-violet-50",
    textColor: "text-violet-500",
    borderColor: "border-violet-100",
    iconPath: "M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z",
    pdfCount: 4,
  },
  {
    id: "kokoro-karada",
    name: "こころとからだのしくみ",
    nameId: "Mekanisme Jiwa dan Raga",
    description: "Anatomi, fisiologi, psikologi dasar yang relevan untuk kaigo.",
    color: "#EC4899",
    bgColor: "bg-pink-50",
    textColor: "text-pink-500",
    borderColor: "border-pink-100",
    iconPath: "M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z",
    pdfCount: 6,
  },
  {
    id: "kaigo-kihon",
    name: "介護の基本",
    nameId: "Dasar-Dasar Perawatan",
    description: "Filosofi, etika, prinsip dasar, dan hak-hak pengguna layanan kaigo.",
    color: "#10B981",
    bgColor: "bg-emerald-50",
    textColor: "text-emerald-500",
    borderColor: "border-emerald-100",
    iconPath: "M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z",
    pdfCount: 4,
  },
  {
    id: "shakai-rikai",
    name: "社会の理解",
    nameId: "Pemahaman Sosial",
    description: "Sistem jaminan sosial, layanan kesejahteraan, dan struktur masyarakat Jepang.",
    color: "#3B82F6",
    bgColor: "bg-blue-50",
    textColor: "text-blue-500",
    borderColor: "border-blue-100",
    iconPath: "M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4",
    pdfCount: 5,
  },
  {
    id: "kaigo-katei",
    name: "介護過程",
    nameId: "Proses Perawatan",
    description: "Asesmen, perencanaan, pelaksanaan, dan evaluasi layanan perawatan individual.",
    color: "#F59E0B",
    bgColor: "bg-amber-50",
    textColor: "text-amber-500",
    borderColor: "border-amber-100",
    iconPath: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01",
    pdfCount: 3,
  },
  {
    id: "iryoteki-kea",
    name: "医療的ケア",
    nameId: "Perawatan Medis",
    description: "Tindakan medis yang boleh dilakukan kaigofukushi-shi: suction, tube feeding, dll.",
    color: "#EF4444",
    bgColor: "bg-red-50",
    textColor: "text-red-500",
    borderColor: "border-red-100",
    iconPath: "M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z",
    pdfCount: 3,
  },
  {
    id: "shougai-rikai",
    name: "障害の理解",
    nameId: "Memahami Disabilitas",
    description: "Jenis-jenis disabilitas fisik, mental, dan intelektual serta pendekatan layanan.",
    color: "#06B6D4",
    bgColor: "bg-cyan-50",
    textColor: "text-cyan-500",
    borderColor: "border-cyan-100",
    iconPath: "M13 10V3L4 14h7v7l9-11h-7z",
    pdfCount: 4,
  },
  {
    id: "hattatsu-rouka",
    name: "発達と老化の理解",
    nameId: "Memahami Perkembangan dan Penuaan",
    description: "Psikologi perkembangan sepanjang hayat dan proses penuaan manusia.",
    color: "#84CC16",
    bgColor: "bg-lime-50",
    textColor: "text-lime-600",
    borderColor: "border-lime-100",
    iconPath: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z",
    pdfCount: 4,
  },
  {
    id: "ningen-songen",
    name: "人間の尊厳と自立",
    nameId: "Martabat dan Kemandirian Manusia",
    description: "Landasan filosofis kaigo: menghormati martabat dan mendorong kemandirian.",
    color: "#D97706",
    bgColor: "bg-yellow-50",
    textColor: "text-yellow-600",
    borderColor: "border-yellow-100",
    iconPath: "M11.049 2.927c.3-.921 1.603-.921 1.902 0l1.519 4.674a1 1 0 00.95.69h4.915c.969 0 1.371 1.24.588 1.81l-3.976 2.888a1 1 0 00-.363 1.118l1.518 4.674c.3.922-.755 1.688-1.538 1.118l-3.976-2.888a1 1 0 00-1.176 0l-3.976 2.888c-.783.57-1.838-.197-1.538-1.118l1.518-4.674a1 1 0 00-.363-1.118l-3.976-2.888c-.784-.57-.38-1.81.588-1.81h4.914a1 1 0 00.951-.69l1.519-4.674z",
    pdfCount: 2,
  },
  {
    id: "communication-gijutsu",
    name: "コミュニケーション技術",
    nameId: "Teknik Komunikasi",
    description: "Komunikasi verbal, non-verbal, dan teknik wawancara dengan pengguna layanan.",
    color: "#7C3AED",
    bgColor: "bg-purple-50",
    textColor: "text-purple-500",
    borderColor: "border-purple-100",
    iconPath: "M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z",
    pdfCount: 3,
  },
  {
    id: "ningen-kankei",
    name: "人間関係とコミュニケーション",
    nameId: "Hubungan Manusia dan Komunikasi",
    description: "Dinamika interpersonal, kerja tim, dan komunikasi dalam organisasi layanan.",
    color: "#059669",
    bgColor: "bg-teal-50",
    textColor: "text-teal-600",
    borderColor: "border-teal-100",
    iconPath: "M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z",
    pdfCount: 2,
  },
  {
    id: "sogo-mondai",
    name: "総合問題",
    nameId: "Soal Terpadu",
    description: "Soal-soal yang menggabungkan berbagai bidang kaigo dalam satu kasus.",
    color: "#DC2626",
    bgColor: "bg-rose-50",
    textColor: "text-rose-500",
    borderColor: "border-rose-100",
    iconPath: "M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z",
    pdfCount: 4,
  },
];

const MOCK_PDFS: Record<string, KokushiPdf[]> = {
  "seikatsu-shien": [
    { id: "ss-01", subjectId: "seikatsu-shien", title: "食事介助の基本技術", titleId: "Teknik Dasar Bantuan Makan", description: "Prosedur, posisi aman, dan pencegahan tersedak saat membantu makan.", pageCount: 18, updatedAt: "2025-10-01" },
    { id: "ss-02", subjectId: "seikatsu-shien", title: "入浴・清潔保持の技術", titleId: "Teknik Mandi dan Kebersihan", description: "Panduan bantuan mandi, lap badan, dan perawatan kulit.", pageCount: 24, updatedAt: "2025-10-05" },
    { id: "ss-03", subjectId: "seikatsu-shien", title: "移動・移乗の技術", titleId: "Teknik Mobilisasi dan Transfer", description: "Cara memindahkan pengguna layanan dari kursi ke tempat tidur, dll.", pageCount: 20, updatedAt: "2025-10-10" },
    { id: "ss-04", subjectId: "seikatsu-shien", title: "排泄介助の技術", titleId: "Teknik Bantuan Eliminasi", description: "Bantuan ke toilet, penggunaan bedpan, dan perawatan inkontinensia.", pageCount: 16, updatedAt: "2025-10-15" },
    { id: "ss-05", subjectId: "seikatsu-shien", title: "着脱衣・整容の技術", titleId: "Teknik Berpakaian dan Penataan Diri", description: "Bantuan berpakaian, melepas baju, dan perawatan penampilan.", pageCount: 14, updatedAt: "2025-10-20" },
  ],
  "ninchisho": [
    { id: "nc-01", subjectId: "ninchisho", title: "認知症の定義と種類", titleId: "Definisi dan Jenis Demensia", description: "Alzheimer, Lewy body, vaskular, frontotemporal — perbedaan gejala.", pageCount: 20, updatedAt: "2025-09-01" },
    { id: "nc-02", subjectId: "ninchisho", title: "認知症のアセスメント", titleId: "Asesmen Demensia", description: "Alat ukur MMSE, HDS-R, dan cara penggunaannya.", pageCount: 15, updatedAt: "2025-09-10" },
    { id: "nc-03", subjectId: "ninchisho", title: "認知症ケアの実践", titleId: "Praktik Perawatan Demensia", description: "Pendekatan person-centered, validasi, dan reminiscence therapy.", pageCount: 22, updatedAt: "2025-09-20" },
    { id: "nc-04", subjectId: "ninchisho", title: "BPSD（行動・心理症状）", titleId: "Gejala Perilaku dan Psikologis (BPSD)", description: "Agitasi, wandering, delusi — penyebab dan strategi intervensi.", pageCount: 18, updatedAt: "2025-09-28" },
  ],
  "kokoro-karada": [
    { id: "kk-01", subjectId: "kokoro-karada", title: "人体の構造と機能①", titleId: "Struktur dan Fungsi Tubuh Manusia ①", description: "Sistem muskuloskeletal, kardiovaskular, dan pernapasan.", pageCount: 28, updatedAt: "2025-08-01" },
    { id: "kk-02", subjectId: "kokoro-karada", title: "人体の構造と機能②", titleId: "Struktur dan Fungsi Tubuh Manusia ②", description: "Sistem pencernaan, saraf, endokrin, dan urin.", pageCount: 26, updatedAt: "2025-08-10" },
    { id: "kk-03", subjectId: "kokoro-karada", title: "こころの仕組みと心理", titleId: "Mekanisme Psikologis", description: "Teori kebutuhan Maslow, motivasi, stres, dan koping.", pageCount: 20, updatedAt: "2025-08-20" },
    { id: "kk-04", subjectId: "kokoro-karada", title: "睡眠・休息のしくみ", titleId: "Mekanisme Tidur dan Istirahat", description: "Siklus tidur, gangguan tidur pada lansia, dan intervensi kaigo.", pageCount: 14, updatedAt: "2025-08-25" },
    { id: "kk-05", subjectId: "kokoro-karada", title: "栄養と食事のしくみ", titleId: "Mekanisme Nutrisi dan Makan", description: "Kebutuhan gizi lansia, disfagia, dan diet terapeutik.", pageCount: 18, updatedAt: "2025-09-01" },
    { id: "kk-06", subjectId: "kokoro-karada", title: "排泄のしくみ", titleId: "Mekanisme Eliminasi", description: "Fisiologi eliminasi normal dan gangguan eliminasi pada lansia.", pageCount: 12, updatedAt: "2025-09-05" },
  ],
  "kaigo-kihon": [
    { id: "kb-01", subjectId: "kaigo-kihon", title: "介護福祉士の役割と倫理", titleId: "Peran dan Etika Kaigofukushi-shi", description: "Kode etik, tanggung jawab profesional, dan batasan peran.", pageCount: 16, updatedAt: "2025-07-01" },
    { id: "kb-02", subjectId: "kaigo-kihon", title: "ICF（国際生活機能分類）", titleId: "ICF - Klasifikasi Fungsi Kehidupan Internasional", description: "Model ICF, komponen, dan aplikasinya dalam perencanaan kaigo.", pageCount: 18, updatedAt: "2025-07-15" },
    { id: "kb-03", subjectId: "kaigo-kihon", title: "チームケアと多職種連携", titleId: "Kerja Tim dan Kolaborasi Multidisiplin", description: "Peran masing-masing profesi dalam tim perawatan terpadu.", pageCount: 14, updatedAt: "2025-07-25" },
    { id: "kb-04", subjectId: "kaigo-kihon", title: "感染予防と安全管理", titleId: "Pencegahan Infeksi dan Keselamatan", description: "Standar kebersihan, PPE, dan manajemen risiko di fasilitas kaigo.", pageCount: 20, updatedAt: "2025-08-01" },
  ],
  "shakai-rikai": [
    { id: "sr-01", subjectId: "shakai-rikai", title: "社会保障制度の概要", titleId: "Gambaran Sistem Jaminan Sosial", description: "Struktur asuransi sosial, kesehatan, pensiun, dan ketenagakerjaan.", pageCount: 22, updatedAt: "2025-06-01" },
    { id: "sr-02", subjectId: "shakai-rikai", title: "介護保険制度", titleId: "Sistem Asuransi Perawatan (Kaigo Hoken)", description: "Cara kerja, kategori layanan, dan proses asesmen kebutuhan.", pageCount: 28, updatedAt: "2025-06-15" },
    { id: "sr-03", subjectId: "shakai-rikai", title: "障害者総合支援法", titleId: "UU Dukungan Komprehensif Penyandang Disabilitas", description: "Layanan dukungan berdasarkan undang-undang penyandang disabilitas.", pageCount: 20, updatedAt: "2025-06-25" },
    { id: "sr-04", subjectId: "shakai-rikai", title: "地域包括ケアシステム", titleId: "Sistem Perawatan Komprehensif Berbasis Komunitas", description: "Model perawatan komunitas terintegrasi untuk masyarakat lansia.", pageCount: 16, updatedAt: "2025-07-01" },
    { id: "sr-05", subjectId: "shakai-rikai", title: "成年後見制度", titleId: "Sistem Wali Dewasa", description: "Mekanisme perlindungan hukum bagi lansia dan penyandang disabilitas.", pageCount: 12, updatedAt: "2025-07-10" },
  ],
  "kaigo-katei": [
    { id: "kk2-01", subjectId: "kaigo-katei", title: "介護過程の展開①アセスメント", titleId: "Proses Kaigo ① Asesmen", description: "Cara mengumpulkan data, mengidentifikasi kebutuhan, dan menetapkan prioritas.", pageCount: 20, updatedAt: "2025-05-01" },
    { id: "kk2-02", subjectId: "kaigo-katei", title: "介護過程の展開②計画立案", titleId: "Proses Kaigo ② Perencanaan", description: "Menyusun tujuan jangka pendek/panjang dan rencana intervensi.", pageCount: 18, updatedAt: "2025-05-15" },
    { id: "kk2-03", subjectId: "kaigo-katei", title: "介護過程の展開③実施と評価", titleId: "Proses Kaigo ③ Implementasi dan Evaluasi", description: "Pelaksanaan rencana dan evaluasi hasil terhadap tujuan.", pageCount: 16, updatedAt: "2025-05-25" },
  ],
  "iryoteki-kea": [
    { id: "ik-01", subjectId: "iryoteki-kea", title: "喀痰吸引の基礎知識", titleId: "Pengetahuan Dasar Suction Dahak", description: "Indikasi, kontraindikasi, peralatan, dan prosedur suction.", pageCount: 22, updatedAt: "2025-04-01" },
    { id: "ik-02", subjectId: "iryoteki-kea", title: "経管栄養の基礎知識", titleId: "Pengetahuan Dasar Pemberian Nutrisi via Selang", description: "Jenis selang, prosedur, dan pemantauan komplikasi.", pageCount: 20, updatedAt: "2025-04-15" },
    { id: "ik-03", subjectId: "iryoteki-kea", title: "医療的ケアの法的根拠と安全管理", titleId: "Dasar Hukum dan Manajemen Keselamatan", description: "Regulasi yang mengizinkan kaigofukushi-shi melakukan tindakan medis.", pageCount: 14, updatedAt: "2025-04-25" },
  ],
  "shougai-rikai": [
    { id: "sh-01", subjectId: "shougai-rikai", title: "障害の概念とICF", titleId: "Konsep Disabilitas dan ICF", description: "Model sosial vs medis, definisi ICF, dan implikasinya.", pageCount: 16, updatedAt: "2025-03-01" },
    { id: "sh-02", subjectId: "shougai-rikai", title: "身体障害の理解", titleId: "Memahami Disabilitas Fisik", description: "Gangguan gerak, penglihatan, pendengaran, dan wicara.", pageCount: 20, updatedAt: "2025-03-15" },
    { id: "sh-03", subjectId: "shougai-rikai", title: "知的・精神障害の理解", titleId: "Memahami Disabilitas Intelektual dan Mental", description: "Jenis-jenis gangguan intelektual, autisme, skizofrenia, depresi.", pageCount: 18, updatedAt: "2025-03-25" },
    { id: "sh-04", subjectId: "shougai-rikai", title: "難病・発達障害の理解", titleId: "Memahami Penyakit Sulit Disembuhkan dan Gangguan Perkembangan", description: "ALS, Parkinson, ADHD, LD — karakteristik dan pendekatan dukungan.", pageCount: 16, updatedAt: "2025-04-01" },
  ],
  "hattatsu-rouka": [
    { id: "hr-01", subjectId: "hattatsu-rouka", title: "人間の発達段階", titleId: "Tahapan Perkembangan Manusia", description: "Teori Erikson, Piaget, Havighurst — perkembangan sepanjang hayat.", pageCount: 20, updatedAt: "2025-02-01" },
    { id: "hr-02", subjectId: "hattatsu-rouka", title: "老化の生理的変化", titleId: "Perubahan Fisiologis Akibat Penuaan", description: "Perubahan pada tiap sistem organ seiring bertambahnya usia.", pageCount: 22, updatedAt: "2025-02-15" },
    { id: "hr-03", subjectId: "hattatsu-rouka", title: "老化に伴う心理的変化", titleId: "Perubahan Psikologis Akibat Penuaan", description: "Adaptasi psikologis terhadap kehilangan, pensiun, dan kematian.", pageCount: 16, updatedAt: "2025-02-25" },
    { id: "hr-04", subjectId: "hattatsu-rouka", title: "高齢者に多い疾患", titleId: "Penyakit Umum pada Lansia", description: "Hipertensi, diabetes, osteoporosis, stroke — gejala dan implikasi kaigo.", pageCount: 24, updatedAt: "2025-03-01" },
  ],
  "ningen-songen": [
    { id: "ns-01", subjectId: "ningen-songen", title: "人間の尊厳と介護", titleId: "Martabat Manusia dalam Konteks Kaigo", description: "Dasar etis kaigo: autonomi, beneficence, non-maleficence, justice.", pageCount: 16, updatedAt: "2025-01-10" },
    { id: "ns-02", subjectId: "ningen-songen", title: "自立支援と権利擁護", titleId: "Dukungan Kemandirian dan Advokasi Hak", description: "Prinsip normalisasi, empowerment, dan perlindungan hak pengguna layanan.", pageCount: 14, updatedAt: "2025-01-20" },
  ],
  "communication-gijutsu": [
    { id: "cg-01", subjectId: "communication-gijutsu", title: "コミュニケーションの基本", titleId: "Dasar-Dasar Komunikasi", description: "Komunikasi verbal dan non-verbal, mendengar aktif, dan empati.", pageCount: 18, updatedAt: "2025-01-05" },
    { id: "cg-02", subjectId: "communication-gijutsu", title: "介護記録の書き方", titleId: "Cara Menulis Catatan Kaigo", description: "Prinsip penulisan rekam kaigo yang objektif, akurat, dan tepat waktu.", pageCount: 14, updatedAt: "2025-01-15" },
    { id: "cg-03", subjectId: "communication-gijutsu", title: "特別な状況でのコミュニケーション", titleId: "Komunikasi dalam Situasi Khusus", description: "Berkomunikasi dengan pengguna demensia, disabilitas, dan menjelang ajal.", pageCount: 20, updatedAt: "2025-01-25" },
  ],
  "ningen-kankei": [
    { id: "nk-01", subjectId: "ningen-kankei", title: "人間関係の形成と発展", titleId: "Pembentukan dan Pengembangan Hubungan Manusia", description: "Dinamika kelompok, kepercayaan, dan konflik dalam relasi profesional.", pageCount: 16, updatedAt: "2024-12-15" },
    { id: "nk-02", subjectId: "ningen-kankei", title: "自己覚知と感情管理", titleId: "Kesadaran Diri dan Manajemen Emosi", description: "Mengenali reaksi diri, burnout, dan menjaga kesehatan mental perawat.", pageCount: 14, updatedAt: "2024-12-25" },
  ],
  "sogo-mondai": [
    { id: "sm-01", subjectId: "sogo-mondai", title: "総合問題①（在宅ケア事例）", titleId: "Soal Terpadu ① (Kasus Perawatan di Rumah)", description: "Studi kasus lansia dengan multi-morbiditas yang dirawat di rumah.", pageCount: 20, updatedAt: "2025-11-01" },
    { id: "sm-02", subjectId: "sogo-mondai", title: "総合問題②（施設ケア事例）", titleId: "Soal Terpadu ② (Kasus Perawatan di Fasilitas)", description: "Studi kasus pengguna layanan di panti jompo dengan demensia berat.", pageCount: 20, updatedAt: "2025-11-05" },
    { id: "sm-03", subjectId: "sogo-mondai", title: "総合問題③（障害者支援事例）", titleId: "Soal Terpadu ③ (Kasus Dukungan Disabilitas)", description: "Kasus integrasi layanan untuk penyandang disabilitas fisik usia muda.", pageCount: 18, updatedAt: "2025-11-10" },
    { id: "sm-04", subjectId: "sogo-mondai", title: "過去問分析とポイントまとめ", titleId: "Analisis Soal Masa Lalu dan Ringkasan Poin Kunci", description: "Pola soal 5 tahun terakhir dan strategi menjawab soal terpadu.", pageCount: 24, updatedAt: "2025-11-15" },
  ],
};

export function getSubject(id: string): KokushiSubject | undefined {
  return KOKUSHI_SUBJECTS.find((s) => s.id === id);
}

export function getPdfsForSubject(subjectId: string): KokushiPdf[] {
  return MOCK_PDFS[subjectId] ?? [];
}

export function getPdf(subjectId: string, pdfId: string): KokushiPdf | undefined {
  return MOCK_PDFS[subjectId]?.find((p) => p.id === pdfId);
}
