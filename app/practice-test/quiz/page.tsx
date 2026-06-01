"use client";

import React, { useState, useEffect, useMemo } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { jlptQuestions } from "@/lib/jlpt/questions";

interface Question {
  id: string;
  level: string;
  text: string;
  options: string[];
  correctAnswer: string;
  explanation: string;
  section: string;
  course?: string;
  sourceUrl?: string;
  audioUrl?: string;
  imageUrls?: string[];
  source?: string;
}

const QUESTIONS_PER_SECTION = 5;

function shuffleQuestions<T>(items: T[]): T[] {
  return [...items].sort(() => Math.random() - 0.5);
}

export default function QuizPage() {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  
  // Quiz parameters from state/localstorage
  const [level, setLevel] = useState("JLPT N3");
  const [sections, setSections] = useState<string[]>(["Kosakata"]);
  const [quizType, setQuizType] = useState("Latihan baru");
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [userEmail, setUserEmail] = useState("user@domain.com");

  // Timer state (adjusted dynamically based on selected sections)
  const [timeLeft, setTimeLeft] = useState(1200);
  const [isTimeUp, setIsTimeUp] = useState(false);

  // Selected Answers: Map of question ID -> chosen option
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>({});
  
  // Navigation
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [confirmSubmitOpen, setConfirmSubmitOpen] = useState(false);
  const [resultsOpen, setResultsOpen] = useState(false);
  const [isWindowBlurred, setIsWindowBlurred] = useState(false);

  // 40 Authentic JLPT N3 Questions partitioned across sections
  const legacyQuestions = [
    // --- SECTION 1: KOSAKATA (Vocabulary - 20 Questions) ---
    {
      id: 1,
      text: "先生に( ) を褒められて、嬉しかった。",
      options: ["案", "目的", "理由", "努力"],
      correctAnswer: "努力",
      explanation: "努力 (doryoku) berarti 'usaha/kerja keras'. Kalimat: 'Saya senang dipuji oleh guru atas usaha keras saya.'",
      section: "Kosakata"
    },
    {
      id: 2,
      text: "彼は( ) 毎日ジョギングを続けている。",
      options: ["欠かさず", "たまたま", "多少", "案外"],
      correctAnswer: "欠かさず",
      explanation: "欠かさず (kakasazu) berarti 'tanpa absen/selalu'. Kalimat: 'Dia terus melakukan jogging setiap hari tanpa absen.'",
      section: "Kosakata"
    },
    {
      id: 3,
      text: "部屋を( ) にして、客を迎える。",
      options: ["正直", "意外", "清潔", "相当"],
      correctAnswer: "清潔",
      explanation: "清潔 (seiketsu) berarti 'bersih/higienis'. Kalimat: 'Menjadikan kamar bersih lalu menyambut tamu.'",
      section: "Kosakata"
    },
    {
      id: 4,
      text: "暗いので、部屋の( ) をつけましょう。",
      options: ["穴", "嵐", "明かり", "跡"],
      correctAnswer: "明かり",
      explanation: "明かり (akari) berarti 'cahaya/lampu'. Kalimat: 'Karena gelap, mari nyalakan lampu kamar.'",
      section: "Kosakata"
    },
    {
      id: 5,
      text: "階段を急いで登ったので、( ) が切れた。",
      options: ["胃", "息", "明かり", "汗"],
      correctAnswer: "息",
      explanation: "息 (iki) berarti 'nafas'. Iki ga kireru berarti 'nafas terengah-engah'. Kalimat: 'Karena naik tangga dengan tergesa-gesa, nafas saya terengah-engah.'",
      section: "Kosakata"
    },
    {
      id: 6,
      text: "昔の( ) を大切にしている。",
      options: ["思い出", "恩", "笑顔", "おなか"],
      correctAnswer: "思い出",
      explanation: "思い出 (omoide) berarti 'kenangan'. Kalimat: 'Saya sangat menghargai kenangan masa lalu.'",
      section: "Kosakata"
    },
    {
      id: 7,
      text: "プロの( ) になるのが私の夢です。",
      options: ["学者", "画家", "会計", "歌手"],
      correctAnswer: "歌手",
      explanation: "歌手 (kashu) berarti 'penyanyi'. Kalimat: 'Mimpi saya adalah menjadi penyanyi profesional.'",
      section: "Kosakata"
    },
    {
      id: 8,
      text: "彼はしけんで素晴らしい( ) を収めた。",
      options: ["精神", "正式", "成績", "成功"],
      correctAnswer: "成績",
      explanation: "成績 (seiseki) berarti 'nilai/prestasi'. Kalimat: 'Dia memperoleh nilai luar biasa di ujian.'",
      section: "Kosakata"
    },
    {
      id: 9,
      text: "私は大学で日本の経済を( ) しています。",
      options: ["選択", "専攻", "専門", "選挙"],
      correctAnswer: "専攻",
      explanation: "専攻 (senkou) berarti 'jurusan/mengambil spesialisasi'. Kalimat: 'Saya mengambil jurusan ekonomi Jepang di universitas.'",
      section: "Kosakata"
    },
    {
      id: 10,
      text: "自分の( ) 外のことは、よくわかりません。",
      options: ["専用", "専攻", "専門", "専念"],
      correctAnswer: "専門",
      explanation: "専門 (senmon) berarti 'keahlian/bidang spesialisasi'. Kalimat: 'Saya kurang paham hal-hal di luar bidang spesialisasi saya.'",
      section: "Kosakata"
    },
    {
      id: 11,
      text: "将来の( ) について、先生と面談した。",
      options: ["進路", "線路", "通路", "道路"],
      correctAnswer: "進路",
      explanation: "進路 (shinro) berarti 'jalur masa depan/pilihan karier'. Kalimat: 'Saya berdiskusi dengan guru mengenai pilihan karier masa depan.'",
      section: "Kosakata"
    },
    {
      id: 12,
      text: "レストランで( ) を払ってから店を出た。",
      options: ["資金", "代金", "借金", "費用"],
      correctAnswer: "代金",
      explanation: "代金 (daikin) berarti 'biaya/harga pembayaran'. Kalimat: 'Setelah membayar biaya makanan di restoran, saya keluar dari toko.'",
      section: "Kosakata"
    },
    {
      id: 13,
      text: "彼の新しい作品は、今世界中から( ) されている。",
      options: ["宣伝", "調査", "注文", "注目"],
      correctAnswer: "注目",
      explanation: "注目 (chuumoku) berarti 'perhatian/sorotan'. Kalimat: 'Karya terbarunya kini sedang mendapatkan perhatian dari seluruh dunia.'",
      section: "Kosakata"
    },
    {
      id: 14,
      text: "彼は( ) に自分の意見を曲げない性格だ。",
      options: ["伝統的", "徹底的", "適度的", "典型的"],
      correctAnswer: "徹底的",
      explanation: "徹底的 (tetteiteki) berarti 'konsisten/menyeluruh/keras kepala'. Kalimat: 'Dia memiliki kepribadian yang keras kepala tidak mau mengubah opininya secara konsisten.'",
      section: "Kosakata"
    },
    {
      id: 15,
      text: "台風の影響で農作物に大きな( ) が出た。",
      options: ["犯罪", "否定", "犯人", "被害"],
      correctAnswer: "被害",
      explanation: "被害 (higai) berarti 'kerusakan/kerugian'. Kalimat: 'Akibat badai topan, kerugian besar terjadi pada hasil pertanian.'",
      section: "Kosakata"
    },
    {
      id: 16,
      text: "彼は( ) から勉強熱心で、成績も良かった。",
      options: ["不安", "平等", "普通", "普段"],
      correctAnswer: "普段",
      explanation: "普段 (fudan) berarti 'sehari-hari/biasanya'. Kalimat: 'Biasanya dia sangat rajin belajar, makanya nilainya bagus.'",
      section: "Kosakata"
    },
    {
      id: 17,
      text: "弟は今、新しいゲームに( ) になっている。",
      options: ["夢中", "無理", "勇気", "無駄"],
      correctAnswer: "夢中",
      explanation: "夢中 (muchuu) berarti 'tergila-gila/sangat menyukai'. Kalimat: 'Adik saya saat ini sedang tergila-gila dengan game baru.'",
      section: "Kosakata"
    },
    {
      id: 18,
      text: "大雨の影響で、川の水が( ) ている。",
      options: ["流して", "零れて", "汚れて", "流れて"],
      correctAnswer: "汚れて",
      explanation: "汚れて (yogorete) berarti 'menjadi kotor'. Kalimat: 'Akibat hujan deras, air sungai menjadi kotor.'",
      section: "Kosakata"
    },
    {
      id: 19,
      text: "この薬は頭痛によく( ) 。",
      options: ["気付きます", "聴きます", "訊きます", "効きます"],
      correctAnswer: "効きます",
      explanation: "効きます (kikimasu) berarti 'mujarab/berkhasiat'. Kalimat: 'Obat ini sangat berkhasiat untuk sakit kepala.'",
      section: "Kosakata"
    },
    {
      id: 20,
      text: "事故の状況を( ) に警察に伝えた。",
      options: ["慎重", "適切", "正確", "豪華"],
      correctAnswer: "正確",
      explanation: "正確 (seikaku) berarti 'akurat/tepat'. Kalimat: 'Saya menyampaikan situasi kecelakaan secara akurat kepada polisi.'",
      section: "Kosakata"
    },

    // --- SECTION 2: TATA BAHASA (Grammar - 10 Questions) ---
    {
      id: 21,
      text: "旅行に( ) なら、カメラを持っていったほうがいい。",
      options: ["行く", "行ったら", "行くの", "行けば"],
      correctAnswer: "行くの",
      explanation: "行くのなら (ikuno nara) berarti 'jika akan pergi...'. Menunjukkan pengandaian bersyarat. Kalimat: 'Jika Anda akan pergi berwisata, sebaiknya membawa kamera.'",
      section: "Tata bahasa"
    },
    {
      id: 22,
      text: "彼は病気( ) 、学校を休んだ。",
      options: ["のために", "のに", "からには", "ついでに"],
      correctAnswer: "のために",
      explanation: "のために (no tame ni) menyatakan sebab/alasan terjadinya suatu hal yang bersifat objektif/negatif. Kalimat: 'Dia tidak masuk sekolah karena sakit.'",
      section: "Tata bahasa"
    },
    {
      id: 23,
      text: "この本は子供( ) 書かれたものです。",
      options: ["にとって", "にむけて", "によって", "にたいして"],
      correctAnswer: "にむけて",
      explanation: "に向けて (ni mukete) berarti 'ditujukan/ditargetkan untuk'. Kalimat: 'Buku ini ditulis dan ditujukan untuk anak-anak.'",
      section: "Tata bahasa"
    },
    {
      id: 24,
      text: "日本語が上手になる( ) 、毎日練習しています。",
      options: ["ように", "ために", "つもりで", "はずで"],
      correctAnswer: "ように",
      explanation: "ように (youni) menyatakan tujuan/harapan 'supaya' (biasanya diikuti kata kerja potensial/kondisional). Kalimat: 'Agar mahir berbahasa Jepang, saya berlatih setiap hari.'",
      section: "Tata bahasa"
    },
    {
      id: 25,
      text: "雨が降り( ) だから、傘を持っていこう。",
      options: ["やすい", "そう", "がち", "みたい"],
      correctAnswer: "そう",
      explanation: "そう (sou) dilekatkan pada akar kata kerja (furi-sou) menyatakan perkiraan subjektif 'kelihatannya akan'. Kalimat: 'Karena kelihatannya akan turun hujan, mari bawa payung.'",
      section: "Tata bahasa"
    },
    {
      id: 26,
      text: "先輩にお酒を( ) 。",
      options: ["飲ませました", "飲まれました", "飲ませられました", "飲めました"],
      correctAnswer: "飲ませられました",
      explanation: "飲ませられました (nomaseraremashita) adalah bentuk kausatif-pasif yang menyatakan keterpaksaan 'dipaksa minum'. Kalimat: 'Saya dipaksa minum alkohol oleh senior.'",
      section: "Tata bahasa"
    },
    {
      id: 27,
      text: "先生に作文を( ) 。",
      options: ["直していただきました", "直してあげました", "直してくれました", "直してもらいました"],
      correctAnswer: "直していただきました",
      explanation: "直していただきました (naoshite itadakimashita) bentuk sopan merendahkan diri atas kebaikan atasan. Kalimat: 'Karangan saya telah dikoreksi oleh guru.'",
      section: "Tata bahasa"
    },
    {
      id: 28,
      text: "いくら練習( ) 、なかなか上手にならない。",
      options: ["しても", "すれば", "したら", "するなら"],
      correctAnswer: "しても",
      explanation: "いくら ... ても (ikura ... temo) bermakna 'meskipun seberapa keras pun ...'. Kalimat: 'Meski seberapa sering pun berlatih, saya tidak kunjung mahir.'",
      section: "Tata bahasa"
    },
    {
      id: 29,
      text: "会議は午後３時から行われる( ) になっています。",
      options: ["こと", "よう", "もの", "わけ"],
      correctAnswer: "こと",
      explanation: "ことになっている (koto ni natte iru) menyatakan ketentuan, jadwal, aturan, atau kesepakatan formal. Kalimat: 'Rapat dijadwalkan untuk dilaksanakan mulai jam 3 sore.'",
      section: "Tata bahasa"
    },
    {
      id: 30,
      text: "窓を( ) まま、寝てしまった。",
      options: ["開ける", "開けた", "開けて", "開けたら"],
      correctAnswer: "開けた",
      explanation: "たまま (ta mama) bermakna membiarkan kondisi sesuatu dalam keadaan tersebut tanpa perubahan. Kalimat: 'Saya tertidur dengan membiarkan jendela terbuka.'",
      section: "Tata bahasa"
    },

    // --- SECTION 3: KANJI (Kanji & Reading - 10 Questions) ---
    {
      id: 31,
      text: "昨日は友達と 映画 を見ました。 (Kanji: 映画)",
      options: ["えいが", "えいか", "えが", "えい画"],
      correctAnswer: "えいが",
      explanation: "映画 dibaca えいが (eiga) yang berarti film.",
      section: "Kanji"
    },
    {
      id: 32,
      text: "この料理はとても 辛い です。 (Kanji: 辛い)",
      options: ["あまい", "からい", "しおからい", "にがい"],
      correctAnswer: "からい",
      explanation: "辛い dibaca からい (karai) yang berarti pedas.",
      section: "Kanji"
    },
    {
      id: 33,
      text: "彼女は 英語 の先生です。 (Kanji: 英語)",
      options: ["えいご", "えいごう", "えご", "えい語"],
      correctAnswer: "えいご",
      explanation: "英語 dibaca えいご (eigo) yang berarti bahasa Inggris.",
      section: "Kanji"
    },
    {
      id: 34,
      text: "健康のために毎日 歩いて います。 (Kanji: 歩いて)",
      options: ["はしって", "あるいて", "およいで", "のぼって"],
      correctAnswer: "あるいて",
      explanation: "歩いて dibaca あるいて (aruite) dari kata 歩く (aruku) yang berarti berjalan kaki.",
      section: "Kanji"
    },
    {
      id: 35,
      text: "駅の近くに新しい 図書館 ができました。 (Kanji: 図書館)",
      options: ["とうしょかん", "としょかん", "としょけん", "どうしょかん"],
      correctAnswer: "としょかん",
      explanation: "図書館 dibaca としょかん (toshokan) yang berarti perpustakaan.",
      section: "Kanji"
    },
    {
      id: 36,
      text: "日本語の 漢字 は難しいですね。 (Kanji: 漢字)",
      options: ["かんじ", "かな", "かたかな", "かんし"],
      correctAnswer: "かんじ",
      explanation: "漢字 dibaca かんじ (kanji) yang berarti huruf Kanji.",
      section: "Kanji"
    },
    {
      id: 37,
      text: "来週から新しい 授業 が始まります。 (Kanji: 授業)",
      options: ["じゅぎょう", "じゅぎょ", "じゅうぎょう", "じょぎょう"],
      correctAnswer: "じゅぎょう",
      explanation: "授業 dibaca じゅぎょう (jugyou) yang berarti pelajaran atau perkuliahan.",
      section: "Kanji"
    },
    {
      id: 38,
      text: "先生に日本語で 手紙 を書きました。 (Kanji: 手紙)",
      options: ["てがみ", "てかみ", "しゅし", "てがみ紙"],
      correctAnswer: "てがみ",
      explanation: "手紙 dibaca てがみ (tegami) yang berarti surat.",
      section: "Kanji"
    },
    {
      id: 39,
      text: "日本の料理は 世界 で人気があります。 (Kanji: 世界)",
      options: ["せかい", "せいかい", "せがい", "せいがい"],
      correctAnswer: "せかい",
      explanation: "世界 dibaca せかい (sekai) yang berarti dunia.",
      section: "Kanji"
    },
    {
      id: 40,
      text: "この建物には大きな 窓 があります。 (Kanji: 窓)",
      options: ["まど", "かべ", "ドア", "ゆか"],
      correctAnswer: "まど",
      explanation: "窓 dibaca まど (mado) yang berarti jendela.",
      section: "Kanji"
    }
  ];

  const questions: Question[] = useMemo(() => {
    return sections.flatMap((section) => {
      const sectionQuestions = jlptQuestions.filter(
        (question) => question.level === level && question.section === section
      );

      return shuffleQuestions(sectionQuestions).slice(0, QUESTIONS_PER_SECTION);
    });
  }, [level, sections]);

  // Auth and state loading
  useEffect(() => {
    const isLoggedIn = localStorage.getItem("isLoggedIn");
    if (isLoggedIn !== "true") {
      router.push("/login");
    } else {
      setIsAuthenticated(true);
      
      // Load configuration from localStorage
      const savedLevel = localStorage.getItem("quizLevel");
      const savedSections = localStorage.getItem("quizSections");
      const savedType = localStorage.getItem("quizType");
      
      if (savedLevel) setLevel(savedLevel);
      if (savedSections) {
        const parsed = JSON.parse(savedSections);
        setSections(parsed);
        // Calculate timer dynamically: 20 minutes per checked section
        setTimeLeft(parsed.length * 1200);
      }
      if (savedType) setQuizType(savedType);
      
      const email = localStorage.getItem("userEmail");
      if (email) setUserEmail(email);
      
      // Close sidebar by default on mobile screens (width < 768)
      if (typeof window !== "undefined" && window.innerWidth < 768) {
        setIsSidebarOpen(false);
      }
    }
  }, [router]);

  // Timer countdown hook
  useEffect(() => {
    if (!isAuthenticated || resultsOpen) return;

    if (timeLeft <= 0) {
      setIsTimeUp(true);
      handleForceSubmit(); // Auto-submit when time is up
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, isAuthenticated, resultsOpen]);

  // Security Protections Hook (Disable Copy, Paste, Print, Save, Screenshot on focus loss)
  useEffect(() => {
    if (!isAuthenticated || resultsOpen) return;

    // 1. Disable Context Menu (Right Click)
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault();
      alert("Peringatan Keamanan: Klik kanan dinonaktifkan untuk melindungi kerahasiaan soal ujian.");
    };

    // 2. Disable Clipboard actions (Copy, Cut, Paste, Drag)
    const handleClipboard = (e: ClipboardEvent) => {
      e.preventDefault();
    };

    const handleDragStart = (e: DragEvent) => {
      e.preventDefault();
    };

    // 3. Disable Keyboard Shortcuts (Ctrl+C, V, X, P, S, U, F12, PrintScreen)
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "PrintScreen") {
        e.preventDefault();
        if (typeof navigator !== "undefined" && navigator.clipboard) {
          navigator.clipboard.writeText(""); // Clear clipboard to prevent screenshot leaking
        }
        alert("Peringatan Keamanan: Tangkapan layar (Screenshot) dilarang selama ujian.");
      }

      const isCtrlOrCmd = e.ctrlKey || e.metaKey;
      if (isCtrlOrCmd) {
        // Copy, Paste, Cut
        if (["c", "v", "x", "C", "V", "X"].includes(e.key)) {
          e.preventDefault();
          return;
        }
        // Print (Ctrl+P)
        if (e.key === "p" || e.key === "P") {
          e.preventDefault();
          alert("Peringatan Keamanan: Pencetakan lembar ujian (Print) dinonaktifkan.");
          return;
        }
        // Save/Download (Ctrl+S)
        if (e.key === "s" || e.key === "S") {
          e.preventDefault();
          alert("Peringatan Keamanan: Pengunduhan halaman kuis (Save/Download) dinonaktifkan.");
          return;
        }
        // View Source (Ctrl+U)
        if (e.key === "u" || e.key === "U") {
          e.preventDefault();
          return;
        }
      }

      // DevTools (F12)
      if (e.key === "F12") {
        e.preventDefault();
        return;
      }
    };

    // 4. Blur & Lock Screen on window focus loss (Anti-Screenshot Snipper tool / multi-tab)
    const handleBlur = () => {
      setIsWindowBlurred(true);
    };

    const handleFocus = () => {
      setIsWindowBlurred(false);
    };

    // 5. Inject media query print blocker
    const printBlockerStyle = document.createElement("style");
    printBlockerStyle.id = "quiz-print-blocker";
    printBlockerStyle.innerHTML = `
      @media print {
        body { display: none !important; }
        html { display: none !important; }
      }
    `;
    document.head.appendChild(printBlockerStyle);

    // Register all listeners
    document.addEventListener("contextmenu", handleContextMenu);
    document.addEventListener("copy", handleClipboard);
    document.addEventListener("cut", handleClipboard);
    document.addEventListener("paste", handleClipboard);
    document.addEventListener("dragstart", handleDragStart);
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("blur", handleBlur);
    window.addEventListener("focus", handleFocus);

    return () => {
      document.removeEventListener("contextmenu", handleContextMenu);
      document.removeEventListener("copy", handleClipboard);
      document.removeEventListener("cut", handleClipboard);
      document.removeEventListener("paste", handleClipboard);
      document.removeEventListener("dragstart", handleDragStart);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("blur", handleBlur);
      window.removeEventListener("focus", handleFocus);
      
      const injectedStyle = document.getElementById("quiz-print-blocker");
      if (injectedStyle) {
        injectedStyle.remove();
      }
    };
  }, [isAuthenticated, resultsOpen]);

  if (!isAuthenticated) {
    return <div className="min-h-screen bg-slate-50" />;
  }

  // Format Timer
  const formatTime = (seconds: number) => {
    const min = Math.floor(seconds / 60);
    const sec = seconds % 60;
    return `${min.toString().padStart(2, "0")}:${sec.toString().padStart(2, "0")}`;
  };

  // Option selection
  const handleSelectOption = (questionId: string, option: string) => {
    setSelectedAnswers(prev => ({
      ...prev,
      [questionId]: option
    }));
  };

  // Active section data
  const activeSection = sections[currentStepIndex] || "Kosakata";
  const currentQuestions = questions.filter(q => q.section === activeSection);
  const answeredCount = currentQuestions.filter(q => !!selectedAnswers[q.id]).length;
  const progressPercent = currentQuestions.length > 0
    ? Math.round((answeredCount / currentQuestions.length) * 100)
    : 0;
  const sectionTitles: Record<string, string> = {
    Kosakata: "問題 １: 語彙 (Kosakata)",
    Huruf: "問題 ２: 文字 (Huruf)",
    "Tata bahasa": "問題 ３: 文法 (Tata Bahasa)",
    Tantangan: "チャレンジ (Tantangan)",
    "Pemahaman Mendengar": "聴解 (Pemahaman Mendengar)",
    "Pemahaman Membaca": "読解 (Pemahaman Membaca)",
  };
  const sectionTitle = sectionTitles[activeSection] || activeSection;

  // Confirm Submit click handler
  const handleSubmitStep = () => {
    setConfirmSubmitOpen(false);
    
    if (currentStepIndex < sections.length - 1) {
      // Move to the next step
      setCurrentStepIndex(prev => prev + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      // Final step submit -> process history and show results overlay
      handleFinalizeQuiz();
    }
  };

  // Force submit (e.g. on timeout)
  const handleForceSubmit = () => {
    handleFinalizeQuiz();
  };

  // Process history log and finalize
  const handleFinalizeQuiz = () => {
    // Only calculate score for questions that belong to selected sections
    const activeTestQuestions = questions.filter(q => sections.includes(q.section));
    
    let correctCount = 0;
    activeTestQuestions.forEach(q => {
      if (selectedAnswers[q.id] === q.correctAnswer) {
        correctCount++;
      }
    });

    const scorePercentage = activeTestQuestions.length > 0
      ? Math.round((correctCount / activeTestQuestions.length) * 100)
      : 0;
    
    // Save to local quizHistory
    const savedHistory = localStorage.getItem("quizHistory");
    const historyList = savedHistory ? JSON.parse(savedHistory) : [];
    
    const newEntry = {
      level: level,
      sections: sections,
      type: quizType,
      score: scorePercentage,
      date: new Date().toLocaleDateString("id-ID", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric"
      })
    };
    
    localStorage.setItem("quizHistory", JSON.stringify([newEntry, ...historyList]));
    
    // Toggle Results Screen
    setResultsOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans select-none text-[#1C1C1C] relative">
      
      {/* ==================== 1. TOP HEADER (BREADCRUMBS & TIMER) ==================== */}
      <header className="sticky top-0 bg-white border-b border-slate-100/80 shadow-md z-30 py-3 sm:py-3.5">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col gap-2.5 sm:gap-3">
          
          {/* Breadcrumbs (Sleek typographic look, hidden on very small screens to save space) */}
          <div className="hidden sm:flex items-center gap-1.5 text-[9px] font-bold text-slate-400">
            <Link href="/practice-test" className="hover:text-[#F97316] transition-colors">Halaman rumah</Link>
            <span>&gt;</span>
            <Link href="/practice-test" className="hover:text-[#F97316] transition-colors">Latihan Ujian</Link>
            <span>&gt;</span>
            <span className="text-slate-600">{level.split(" ")[1] || level}</span>
          </div>

          {/* Main Header Action Row */}
          <div className="flex items-center justify-between gap-3">
            
            {/* Left: Level and Subtest Title */}
            <div className="flex flex-col gap-0.5">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 bg-[#F97316]/10 text-[#F97316] rounded-md text-[10px] font-black uppercase tracking-wider">
                  {level}
                </span>
                <span className="text-xs sm:text-sm font-black text-slate-800">
                  {activeSection}
                </span>
              </div>
              <span className="text-[10px] font-semibold text-slate-400">
                Bagian {currentStepIndex + 1} dari {sections.length} • Terjawab {answeredCount}/{currentQuestions.length}
              </span>
            </div>

            {/* Right: Timer Capsule & Submit CTA Button */}
            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              {/* Timer Capsule */}
              <div className="px-2.5 py-1.5 sm:px-3.5 sm:py-2 rounded-xl bg-orange-50 border border-orange-100 flex items-center gap-1.5 sm:gap-2 font-black text-xs sm:text-sm text-[#EA580C]">
                <svg className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 animate-pulse" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span>{formatTime(timeLeft)}</span>
              </div>

              {/* Submit / Next Button */}
              <button
                onClick={() => setConfirmSubmitOpen(true)}
                className="px-4 py-2 sm:px-5 sm:py-2.5 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white font-extrabold text-[10px] sm:text-xs uppercase tracking-widest shadow-md shadow-orange-500/10 hover:scale-103 active:scale-98 transition-all flex items-center gap-1.5 cursor-pointer shrink-0"
              >
                <span>{currentStepIndex < sections.length - 1 ? "LANJUT" : "KIRIM"}</span>
                <svg className="w-3 h-3 sm:w-3.5 sm:h-3.5" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                </svg>
              </button>
            </div>

          </div>

          {/* Stepper Visual Timeline (Positioned inside an elegant separate row, wrapping perfectly on mobile) */}
          <div className="flex items-center gap-2 py-1.5 border-t border-slate-100/50 justify-between sm:justify-start w-full overflow-x-auto no-scrollbar select-none">
            <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest mr-2 shrink-0">
              Tahapan:
            </span>
            <div className="flex items-center gap-1.5 sm:gap-2.5">
              {sections.map((sectionName, idx) => {
                const isActive = idx === currentStepIndex;
                const isCompleted = idx < currentStepIndex;
                
                let stepStyle = "border-slate-200 text-slate-400 bg-white";
                if (isActive) stepStyle = "border-[#F97316] text-[#F97316] bg-orange-50/50 shadow-xs shadow-orange-500/10";
                else if (isCompleted) stepStyle = "bg-[#F97316] border-[#F97316] text-white";

                return (
                  <React.Fragment key={sectionName}>
                    {idx > 0 && (
                      <div className={`w-3.5 sm:w-6 h-0.5 rounded-full shrink-0 ${idx <= currentStepIndex ? 'bg-[#F97316]' : 'bg-slate-200'}`} />
                    )}
                    <div className="flex items-center gap-1 sm:gap-2 shrink-0">
                      <span className={`w-5 h-5 sm:w-5.5 sm:h-5.5 rounded-full border flex items-center justify-center text-[9px] sm:text-[10px] font-black shrink-0 ${stepStyle}`}>
                        {isCompleted ? "✓" : idx + 1}
                      </span>
                      <span className={`text-[9px] sm:text-xs shrink-0 ${isActive ? "text-[#F97316] font-black" : isCompleted ? "text-slate-700" : "text-slate-400"} ${isActive ? "inline" : "hidden sm:inline"}`}>
                        {sectionName}
                      </span>
                    </div>
                  </React.Fragment>
                );
              })}
            </div>
          </div>

          {/* HUD Progress Bar */}
          <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden relative">
            <div 
              className="bg-gradient-to-r from-[#F97316] to-[#F59E0B] h-full rounded-full transition-all duration-500"
              style={{ width: `${Math.max(4, progressPercent)}%` }}
            />
          </div>

        </div>
      </header>

      {/* ==================== 2. TWO-COLUMN LAYOUT ==================== */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 w-full flex-grow flex flex-col md:flex-row gap-8 items-start relative z-10 pb-28">
        
        {/* Left Column Sidebar (Multi-Section Exam Tracker & Numbered Navigation) */}
        {isSidebarOpen && (
          <aside className="w-full md:w-64 bg-white border border-slate-100/60 rounded-2xl p-5 shadow-xs shrink-0 md:sticky md:top-24 flex flex-col gap-5 self-start">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h4 className="text-[11px] font-black text-slate-800 uppercase tracking-widest">
                Peta Ujian
              </h4>
              <button 
                onClick={() => setIsSidebarOpen(false)}
                className="text-[10px] font-black text-slate-400 hover:text-slate-600 tracking-wider uppercase transition-colors hidden md:block cursor-pointer"
              >
                Sembunyikan
              </button>
            </div>

            {/* Render all sections selected by user */}
            <div className="flex flex-col gap-4">
              {sections.map((sectionName, idx) => {
                const isActive = idx === currentStepIndex;
                const isCompleted = idx < currentStepIndex;
                const isLocked = idx > currentStepIndex;
                
                const sectionQuestions = questions.filter(q => q.section === sectionName);
                const sectionAnswered = sectionQuestions.filter(q => !!selectedAnswers[q.id]).length;

                return (
                  <div 
                    key={sectionName} 
                    className={`p-3 rounded-xl border transition-all ${
                      isActive 
                        ? "border-orange-200 bg-orange-50/10 shadow-xs" 
                        : isCompleted 
                          ? "border-slate-100 bg-slate-50/20" 
                          : "border-slate-100/50 bg-slate-50/10 opacity-70"
                    }`}
                  >
                    {/* Section Title & Status Badge */}
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className={`text-[11px] font-black tracking-tight ${isActive ? "text-[#F97316]" : "text-slate-700"}`}>
                        {sectionName}
                      </span>
                      
                      {isActive && (
                        <span className="px-1.5 py-0.5 bg-[#F97316]/10 text-[#F97316] rounded text-[8px] font-black uppercase tracking-wider animate-pulse">
                          Aktif
                        </span>
                      )}
                      {isCompleted && (
                        <span className="px-1.5 py-0.5 bg-emerald-50 text-emerald-600 rounded text-[8px] font-black uppercase tracking-wider flex items-center gap-0.5">
                          Selesai ✓
                        </span>
                      )}
                      {isLocked && (
                        <span className="px-1.5 py-0.5 bg-slate-100 text-slate-400 rounded text-[8px] font-black uppercase tracking-wider flex items-center gap-0.5">
                          Terkunci 🔒
                        </span>
                      )}
                    </div>

                    {/* Section stats / descriptions */}
                    <div className="text-[10px] font-bold text-slate-400 flex items-center justify-between">
                      <span>Progress:</span>
                      <span className={isActive ? "text-[#F97316] font-black" : "text-slate-600"}>
                        {sectionAnswered} / {sectionQuestions.length} Soal
                      </span>
                    </div>

                    {/* Render question numbers grid ONLY for active section */}
                    {isActive && (
                      <div className="mt-3.5 pt-3 border-t border-slate-100/80">
                        <div className="grid grid-cols-5 gap-1.5">
                          {sectionQuestions.map((q, qIdx) => {
                            const isAnswered = !!selectedAnswers[q.id];
                            return (
                              <a
                                key={q.id}
                                href={`#q-${q.id}`}
                                className={`w-8.5 h-8.5 rounded-lg flex items-center justify-center text-[11px] font-black transition-all hover:scale-105 active:scale-95 ${
                                  isAnswered
                                    ? "bg-[#F97316] text-white shadow-sm border border-[#F97316]"
                                    : "bg-slate-50 border border-slate-100 text-slate-500 hover:bg-slate-100"
                                }`}
                              >
                                {qIdx + 1}
                              </a>
                            );
                          })}
                        </div>
                      </div>
                    )}
                    
                    {/* Small locked helper text */}
                    {isLocked && (
                      <p className="text-[8px] text-slate-400 mt-1 font-semibold leading-relaxed">
                        Terbuka setelah menyelesaikan bagian sebelumnya
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </aside>
        )}

        {/* Right Column (Question Sheet area) */}
        <section className="flex-grow flex flex-col gap-8 w-full">
          {/* Drawer trigger button if sidebar is hidden */}
          {!isSidebarOpen && (
            <button
              onClick={() => setIsSidebarOpen(true)}
              className="px-4 py-2.5 rounded-xl bg-white border border-slate-100 text-xs font-black text-slate-700 hover:bg-slate-50 transition-all flex items-center gap-2 shadow-xs cursor-pointer max-w-max"
            >
              <svg className="w-4 h-4 text-[#F97316]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
              <span>Tampilkan Daftar Soal</span>
            </button>
          )}

          {/* Section Japanese Title Card */}
          <div className="bg-white rounded-2xl p-5 border border-slate-100/60 shadow-xs flex flex-col gap-3">
            <h2 className="text-xl font-black text-slate-800 tracking-tight">
              {sectionTitle}
            </h2>
            <p className="text-xs font-semibold text-slate-600 leading-relaxed text-balance">
              ( ) に なにを いれますか。１・２・３・４から いちばん いい ものを ひとつ えらんでください。
            </p>
          </div>

          {/* List of active step Question Cards */}
          <div className="flex flex-col gap-6 w-full">
            {currentQuestions.map((q, idx) => (
              <div
                key={q.id}
                id={`q-${q.id}`}
                className="bg-white rounded-3xl p-6 md:p-8 border border-slate-100/50 shadow-sm flex flex-col gap-5 scroll-mt-28 transition-all hover:shadow-md relative overflow-hidden group/card"
              >
                {/* Dynamic Diagonal Email Watermark Grid (Protects content when unblurred) */}
                <div className="absolute inset-0 pointer-events-none opacity-[0.02] overflow-hidden select-none z-0 flex flex-wrap gap-8 items-center justify-center rotate-[-15deg] scale-110">
                  {Array.from({ length: 16 }).map((_, i) => (
                    <span key={i} className="text-[9px] font-black tracking-widest uppercase shrink-0">
                      {userEmail} • DILARANG MENYALIN
                    </span>
                  ))}
                </div>

                {/* Question text & index header */}
                <div className="flex items-start gap-4 relative z-10">
                  <span className="w-7 h-7 rounded-lg bg-slate-50 border border-slate-100 flex items-center justify-center font-black text-slate-600 shrink-0 text-sm">
                    {idx + 1}
                  </span>
                  <p className="text-base sm:text-lg font-bold text-slate-800 leading-relaxed text-balance select-none flex-grow">
                    {q.text}
                  </p>
                </div>

                {(q.audioUrl || (q.imageUrls && q.imageUrls.length > 0)) && (
                  <div className="relative z-10 flex flex-col gap-4 rounded-2xl border border-slate-100 bg-slate-50/60 p-4">
                    {q.imageUrls && q.imageUrls.length > 0 && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {q.imageUrls.map((imageUrl) => (
                          <img
                            key={imageUrl}
                            src={imageUrl}
                            alt=""
                            className="w-full max-h-80 rounded-xl object-contain bg-white border border-slate-100"
                            draggable={false}
                          />
                        ))}
                      </div>
                    )}
                    {q.audioUrl && (
                      <audio
                        controls
                        preload="metadata"
                        src={q.audioUrl}
                        className="w-full"
                      />
                    )}
                  </div>
                )}

                {/* 4 Ovals Options (2 Columns x 2 Rows Grid Layout) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 relative z-10">
                  {q.options.map((opt, optIdx) => {
                    const isSelected = selectedAnswers[q.id] === opt;
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => handleSelectOption(q.id, opt)}
                        className={`px-5 py-3.5 rounded-xl flex items-center gap-3.5 text-xs sm:text-sm font-semibold text-slate-700 text-left border cursor-pointer select-none transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xs active:scale-99 ${
                          isSelected
                            ? "border-2 border-[#F97316] bg-[#F97316]/5 font-extrabold text-slate-800 shadow-xs"
                            : "border-slate-100 bg-white hover:bg-slate-50/50 hover:border-slate-200"
                        }`}
                      >
                        {/* Authentic JLPT Option Badge (1, 2, 3, 4) */}
                        <div className={`w-6 h-6 rounded-full border flex items-center justify-center shrink-0 transition-all font-black text-[10px] ${
                          isSelected 
                            ? "border-[#F97316] bg-[#F97316] text-white shadow-xs" 
                            : "border-slate-200 bg-slate-50 text-slate-500"
                        }`}>
                          {optIdx + 1}
                        </div>
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Sticky Bottom Glassmorphic HUD Bar */}
          <div className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-md border-t border-slate-100 shadow-[0_-8px_30px_rgba(0,0,0,0.04)] z-40">
            <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
              {/* Left side: Progress details */}
              <div className="flex flex-col gap-0.5 text-center sm:text-left">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                  Progress Pengisian
                </span>
                <div className="flex items-center gap-2 justify-center sm:justify-start">
                  <span className="text-xs font-black text-slate-800">
                    {activeSection}: {answeredCount} dari {currentQuestions.length} Terjawab
                  </span>
                  <span className="text-[10px] px-1.5 py-0.5 bg-orange-50 text-[#F97316] rounded-md font-bold">
                    {progressPercent}%
                  </span>
                </div>
              </div>

              {/* Right side: Navigation actions */}
              <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end">
                {/* Left: Kembali Button */}
                {currentStepIndex > 0 ? (
                  <button
                    type="button"
                    onClick={() => {
                      setCurrentStepIndex(prev => prev - 1);
                      window.scrollTo({ top: 0, behavior: "smooth" });
                    }}
                    className="px-5 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-600 font-extrabold text-xs uppercase tracking-wider flex items-center gap-2 cursor-pointer transition-all active:scale-98"
                  >
                    <span>← Kembali</span>
                  </button>
                ) : (
                  <div />
                )}

                {/* Right: Lanjut / Kumpulkan Button */}
                <button
                  type="button"
                  onClick={() => setConfirmSubmitOpen(true)}
                  className="px-6 py-3 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white font-extrabold text-xs uppercase tracking-wider shadow-lg shadow-orange-500/15 flex items-center gap-2 cursor-pointer transition-all active:scale-98"
                >
                  <span>
                    {currentStepIndex < sections.length - 1 
                      ? `Lanjut ke ${sections[currentStepIndex + 1]} →` 
                      : "Kumpulkan Ujian ✓"}
                  </span>
                </button>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* ==================== 3. CONFIRM SUBMIT / STEP STEP TRANSITION MODAL ==================== */}
      {confirmSubmitOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div 
            onClick={() => setConfirmSubmitOpen(false)} 
            className="absolute inset-0 bg-[#111827]/60 backdrop-blur-xs transition-all duration-300 animate-fadeIn" 
          />
          <div className="bg-white rounded-3xl w-full max-w-sm p-6 sm:p-8 shadow-2xl relative z-10 animate-scaleUp flex flex-col gap-5 text-center items-center">
            {/* Alert Circle Icon */}
            <div className="w-12 h-12 rounded-full bg-[#F97316]/10 text-[#F97316] flex items-center justify-center animate-bounce">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
            
            <div className="flex flex-col gap-1.5">
              <h3 className="text-base font-black text-slate-800 tracking-tight">
                {currentStepIndex < sections.length - 1 ? "Kumpulkan & Lanjut?" : "Kumpulkan Semua Jawaban?"}
              </h3>
              <p className="text-xs text-slate-400 font-semibold leading-relaxed">
                {currentStepIndex < sections.length - 1 ? (
                  <>
                    Anda telah mengisi <strong className="text-slate-800">{answeredCount}/{currentQuestions.length}</strong> pertanyaan pada bagian <strong>{activeSection}</strong>. Apakah Anda ingin melanjutkan ke bagian berikutnya: <strong>{sections[currentStepIndex + 1]}</strong>?
                  </>
                ) : (
                  <>
                    Anda telah menyelesaikan bagian terakhir kuis. Apakah Anda yakin ingin mengumpulkan seluruh lembar jawaban Anda dan memproses hasil simulasi ujian?
                  </>
                )}
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex items-center gap-3.5 w-full mt-2">
              <button
                onClick={() => setConfirmSubmitOpen(false)}
                className="w-1/2 py-2.5 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-500 font-extrabold text-xs uppercase tracking-wider transition-colors cursor-pointer"
              >
                Kembali
              </button>
              <button
                onClick={handleSubmitStep}
                className="w-1/2 py-2.5 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white font-extrabold text-xs uppercase tracking-wider shadow-sm transition-colors cursor-pointer"
              >
                {currentStepIndex < sections.length - 1 ? "Lanjut" : "Kumpulkan"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================== 4. COMPREHENSIVE SUMMARY RESULTS OVERLAY ==================== */}
      {resultsOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-[#111827]/75 backdrop-blur-xs transition-all duration-300 animate-fadeIn" />
          
          <div className="bg-white rounded-3xl w-full max-w-2xl max-h-[85vh] overflow-y-auto shadow-2xl relative z-10 animate-scaleUp flex flex-col">
            
            {/* Modal Results Header */}
            <div className="sticky top-0 bg-white/95 backdrop-blur-xs px-6 py-5 border-b border-slate-100 flex items-center justify-between z-10">
              <h3 className="text-base sm:text-lg font-black text-slate-800 tracking-tight">
                Hasil Evaluasi Ujian Kuis
              </h3>
              <button
                onClick={() => router.push("/practice-test")}
                className="px-3.5 py-1.5 rounded-xl bg-slate-50 hover:bg-slate-100 text-slate-500 font-extrabold text-[10px] uppercase tracking-wider transition-colors cursor-pointer"
              >
                Kembali ke Dasbor
              </button>
            </div>

            {/* Modal Results Body */}
            <div className="p-6 sm:p-8 space-y-8 flex-grow">
              
              {/* Score Display Card */}
              {(() => {
                const totalActiveQuestions = questions.filter(q => sections.includes(q.section));
                const totalCorrect = totalActiveQuestions.filter(q => selectedAnswers[q.id] === q.correctAnswer).length;
                const scorePercent = totalActiveQuestions.length > 0
                  ? Math.round((totalCorrect / totalActiveQuestions.length) * 100)
                  : 0;
                const isPassed = scorePercent >= 60; // 60% Passing mark

                return (
                  <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100/60 flex flex-col sm:flex-row items-center justify-around gap-6 text-center sm:text-left">
                    {/* Large circular accuracy indicator */}
                    <div className="relative w-28 h-28 flex flex-col items-center justify-center rounded-full border-8 border-slate-200 bg-white">
                      <span className="text-2xl font-black text-[#F97316]">{scorePercent}%</span>
                      <span className="text-[8px] font-extrabold text-slate-400 uppercase tracking-widest mt-0.5">Akurasi</span>
                    </div>
                    
                    <div className="flex flex-col gap-2">
                      <div className="flex items-center justify-center sm:justify-start gap-2">
                        <h4 className="text-base font-black text-slate-800">{level}</h4>
                        <span className={`px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-widest ${
                          isPassed ? "bg-emerald-50 text-emerald-600" : "bg-rose-50 text-rose-600"
                        }`}>
                          {isPassed ? "LULUS" : "TIDAK LULUS"}
                        </span>
                      </div>
                      <p className="text-xs text-slate-400 font-semibold leading-relaxed max-w-sm">
                        Selamat! Anda telah menyelesaikan evaluasi ujian bertahap. Sistem merekam bahwa Anda menjawab benar sebanyak <strong className="text-slate-700">{totalCorrect}</strong> dari <strong className="text-slate-700">{totalActiveQuestions.length}</strong> total pertanyaan dari bagian kuis (<strong>{sections.join(", ")}</strong>).
                      </p>
                    </div>
                  </div>
                );
              })()}

              {/* Questions Breakdown List grouped by Section */}
              <div className="space-y-6">
                <h4 className="text-xs font-black text-slate-700 uppercase tracking-widest border-b border-slate-100 pb-2">
                  Detail Jawaban & Pembahasan
                </h4>

                {sections.map((sectionName) => {
                  const sectionQuestions = questions.filter(q => q.section === sectionName);
                  return (
                    <div key={sectionName} className="space-y-4">
                      <h5 className="text-xs font-black text-[#F97316] uppercase tracking-wider px-2.5 py-1 bg-orange-50 rounded-lg inline-block">
                        Bagian: {sectionName}
                      </h5>
                      
                      <div className="space-y-4.5">
                        {sectionQuestions.map((q, idx) => {
                          const isCorrect = selectedAnswers[q.id] === q.correctAnswer;
                          return (
                            <div 
                              key={q.id}
                              className={`p-4.5 rounded-xl border flex flex-col gap-3 transition-colors ${
                                isCorrect 
                                  ? "bg-emerald-50/20 border-emerald-100/40" 
                                  : "bg-red-50/20 border-red-100/40"
                              }`}
                            >
                              {/* Question Text */}
                              <div className="flex items-start gap-2.5">
                                <span className={`w-5 h-5 rounded flex items-center justify-center text-[10px] font-black shrink-0 ${
                                  isCorrect 
                                    ? "bg-emerald-500 text-white" 
                                    : "bg-red-500 text-white"
                                }`}>
                                  {idx + 1}
                                </span>
                                <span className="text-xs font-bold text-slate-800 leading-relaxed text-balance">{q.text}</span>
                              </div>

                              {/* Selected & Correct Answers */}
                              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] font-bold">
                                <div className="flex items-center gap-1.5">
                                  <span className="text-slate-400">Jawaban Anda:</span>
                                  <span className={isCorrect ? "text-emerald-600 font-black" : "text-red-500 font-black"}>
                                    {selectedAnswers[q.id] || "(Belum dijawab)"}
                                  </span>
                                </div>
                                {!isCorrect && (
                                  <div className="flex items-center gap-1.5">
                                    <span className="text-slate-400">Jawaban Benar:</span>
                                    <span className="text-emerald-600 font-black">{q.correctAnswer}</span>
                                  </div>
                                )}
                              </div>

                              {/* Description/Explanation */}
                              <div className="whitespace-pre-line text-[10px] font-semibold text-slate-500 bg-white/60 p-2.5 rounded-lg border border-slate-100/50 leading-relaxed text-balance">
                                <strong className="text-slate-700 font-black block mb-0.5">Pembahasan:</strong>
                                {q.explanation}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Modal Results Footer */}
            <div className="sticky bottom-0 bg-slate-50 border-t border-slate-100 px-6 py-4.5 flex justify-end gap-3.5 z-10">
              <button
                onClick={() => {
                  setSelectedAnswers({});
                  setCurrentStepIndex(0);
                  // Recalculate timer duration
                  setTimeLeft(sections.length * 1200);
                  setIsTimeUp(false);
                  setResultsOpen(false);
                }}
                className="px-5 py-2.5 rounded-xl border border-slate-200/80 bg-white hover:bg-slate-50 text-slate-600 font-extrabold text-xs uppercase tracking-wider transition-colors cursor-pointer"
              >
                Ulangi Latihan
              </button>
              <button
                onClick={() => router.push("/practice-test")}
                className="px-6 py-2.5 rounded-xl bg-[#F97316] hover:bg-[#EA580C] text-white font-extrabold text-xs uppercase tracking-wider shadow-sm transition-colors cursor-pointer"
              >
                Kembali ke Dasbor
              </button>
            </div>
          </div>
        </div>
      )}
      {/* ==================== 5. SECURITY BLUR OVERLAY (LOCK SCREEN ON FOCUS LOSS) ==================== */}
      {isWindowBlurred && (
        <div 
          onClick={() => setIsWindowBlurred(false)}
          className="fixed inset-0 z-[100] bg-[#111827]/85 backdrop-blur-md flex flex-col items-center justify-center p-6 text-center select-none text-white cursor-pointer animate-fadeIn"
        >
          <div className="w-16 h-16 rounded-full bg-orange-500/20 text-[#F97316] flex items-center justify-center mb-4 animate-pulse">
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <h3 className="text-lg font-black tracking-tight">Ujian Ditangguhkan Sementara</h3>
          <p className="text-xs text-slate-400 font-semibold max-w-sm mt-2 leading-relaxed text-balance">
            Layar dikunci untuk mencegah kecurangan dan melindungi hak cipta soal kuis. Klik di mana saja pada layar ini untuk melanjutkan ujian kembali.
          </p>
        </div>
      )}
    </div>
  );
}
