Konsep yang saya sarankan: Kaigo AI Tutor

Bayangkan panel kanan seperti Tencent:

┌─────────────────────────────────────┐
│ 👩🏻 Kaigo AI Tutor                 × │
│                                     │
│ Hi, Ilham 👋                        │
│ Mau belajar apa hari ini?           │
│                                     │
│ ✨ Lanjutkan materi N4 terakhir   → │
│                                     │
│ ✨ Latih 8 kosakata yang lemah    → │
│                                     │
│ ✨ Review kesalahan tryout        → │
│                                     │
│ ─────────────────────────────────── │
│                                     │
│ Tanya apa saja tentang Jepang...    │
│                                     │
│ 📎  [ Tutor Mode ▼ ]            ➤  │
└─────────────────────────────────────┘

Tapi yang membuatnya menarik bukan tampilannya.

AI-nya harus tahu user sedang berada di mana.

1. Context-Aware Tutor

Misalnya user sedang membuka materi:

JLPT N4 → Tata Bahasa → ～なければならない

User cukup mengetik:

saya masih bingung

AI tidak perlu bertanya "bingung tentang apa?" karena context yang dikirim ke AI:

{
  "page": "lesson",
  "program": "JLPT",
  "level": "N4",
  "category": "grammar",
  "lesson": "～なければならない",
  "progress": 65
}

AI langsung menjawab:

～なければならない berarti "harus..."

Contoh:
毎日勉強しなければなりません。
Mainichi benkyou shinakereba narimasen.
= Saya harus belajar setiap hari.

Mau saya jelaskan kenapa bentuk ない berubah menjadi なければ?

Ini jauh lebih natural daripada chatbot biasa.

2. Suggested Actions seperti Tencent

Ini fitur Tencent yang menurut saya paling layak Anda tiru.

Tencent:

Renew instance
Resize disk
Create snapshot

KaigoLearn:

✨ Lanjutkan materi terakhir
   N4 → Tata Bahasa → ～そうです
                                →

✨ Kamu salah 6 soal partikel
   Latihan partikel lagi
                                →

✨ 12 kosakata hampir terlupakan
   Mulai review flashcard
                                →

Dan suggestion ini harus dinamis berdasarkan user.

Misalnya AI mendeteksi:

Kanji       ██████████ 82%
Kosakata    ███████░░░ 68%
Grammar     █████░░░░░ 51%
Reading     ███████░░░ 72%

Maka jangan merekomendasikan:

Belajar Kanji lagi.

Tetapi:

Grammar kamu paling lemah. Latihan 10 soal Grammar N4?

Inilah bedanya assistant pintar dengan tombol shortcut.

3. AI jangan hanya menjawab — AI harus bisa melakukan action

Ini bagian penting.

Kalau AI hanya:

"Sebaiknya kamu latihan grammar."

itu sebenarnya cuma ChatGPT yang ditempel di website.

Lebih bagus:

USER
Grammar saya jelek ya?

AI
Dari 3 latihan terakhir, akurasi grammar kamu
58%, paling rendah dibanding kategori lain.

Saya sarankan fokus pada:
• Partikel は / が
• ～ながら
• ～なければならない

[ ✨ Buat latihan 10 soal ]

Ketika tombol diklik:

AI
↓
createPracticeSession()
↓
database
↓
buat sesi soal
↓
navigate:
/practice/session/abc123

Jadi AI mengoperasikan KaigoLearn.

Itulah padanan sebenarnya dari Tencent Cloud Assistant.

4. Tool yang sebaiknya dimiliki AI

Arsitektur jangan:

User
↓
LLM
↓
Jawaban

Tetapi:

                    User
                      │
                Kaigo AI Tutor
                      │
                      ▼
                     LLM
                      │
                 Tool Calling
                      │
       ┌──────────────┼───────────────┐
       ▼              ▼               ▼
    Progress       Learning        Content
      Tool           Tool            Tool

Misalnya tools:

getCurrentLesson()

getUserProgress()

getWeakTopics()

getRecentMistakes()

getVocabularyProgress()

getJLPTProgress()

searchLearningContent()

explainGrammar()

explainKanji()

createPracticeSession()

createFlashcardReview()

addVocabularyToReview()

startConversationPractice()

navigateToLesson()

Contoh user:

Buat latihan dari materi yang sering saya salah.

LLM melakukan:

1. getRecentMistakes()
        ↓
2. menemukan:
   Partikel      8 salah
   Grammar       6 salah
   Vocabulary    2 salah
        ↓
3. createPracticeSession({
     topics: ["particle", "grammar"],
     questions: 10
   })
        ↓
4. membuka sesi latihan

Itu sudah masuk kategori AI Agent.

5. Mode AI

Dropdown UI Mode Tencent bisa Anda adaptasi menjadi:

Tutor Mode

Untuk belajar materi.

Jelaskan grammar ini
Apa bedanya は dan が
Kenapa jawaban ini salah?
Kasih contoh lain
Practice Mode

AI aktif menguji.

AI:
日本へ＿＿行きます。

A. を
B. に
C. が
D. は

User:
B

AI:
✅ Benar.

日本へ行きます。
へ menunjukkan arah tujuan.
Conversation Mode

AI menjadi orang Jepang.

AI 🇯🇵
こんにちは！
今日は何をしましたか？

User:
今日はカフェに行きます

AI:
いいですね！

Sedikit koreksi:
Jika maksudnya "tadi pergi":

今日はカフェに行きました。
Review Mode

AI fokus kepada weakness user.

Saya melihat kamu beberapa kali salah pada:

1. は vs が
2. に vs で
3. bentuk て

Mari kita review dari yang paling lemah.

Menurut saya empat mode itu sudah cukup. Jangan membuat 8–10 mode karena malah membingungkan.

6. AI pada halaman materi

Ini akan sangat powerful.

Misalnya user membaca:

私は毎日日本語を勉強しています。

Di samping materi:

✨ Ask Kaigo AI

Klik.

AI sudah menerima teks yang sedang dibaca.

User:

jelaskan

AI:

私は
→ saya / kalau berbicara tentang saya

毎日
→ setiap hari

日本語を
→ bahasa Jepang + object marker を

勉強しています
→ sedang / rutin belajar

Kalimat lengkap:

"Saya belajar bahasa Jepang setiap hari."

Kemudian:

[ Jelaskan grammar ]
[ Buat contoh lain ]
[ Quiz saya ]

Ini UX yang sangat bagus karena user tidak perlu copy paste.

7. AI pada soal — di sini perlu hati-hati

Ada asumsi yang perlu kita hindari:

AI makin banyak memberi jawaban = fitur makin bagus.

Untuk platform pendidikan justru bisa merusak proses belajar.

Saat soal BELUM dijawab:

User:
Jawabannya apa?

Jangan langsung:

B.

Lebih baik:

AI:
Saya tidak akan membocorkan jawabannya dulu. 😊

Petunjuk:
Perhatikan bahwa 学校 menunjukkan
tempat terjadinya aktivitas.

Coba lihat perbedaan fungsi に dan で.

Tombol:

[ Beri hint lagi ]

Setelah user submit:

❌ Jawaban kamu: に
✅ Jawaban benar: で

AI boleh menjelaskan penuh:

学校で勉強します。

で digunakan karena 学校 adalah tempat aktivitas 勉強します dilakukan.

Sedangkan に biasanya menunjukkan tujuan atau keberadaan.

Ini menjaga AI sebagai tutor, bukan mesin contekan.

8. AI setelah Tryout

Ini malah menurut saya bisa menjadi killer feature KaigoLearn.

User selesai JLPT mock test.

Saat ini website belajar biasanya cuma:

Score: 72/100

Kaigo AI bisa mengatakan:

JLPT N4 Tryout Analysis

Score
72 / 100

Kekuatan kamu
✓ Kanji       87%
✓ Vocabulary  81%

Perlu diperbaiki
⚠ Grammar     58%
⚠ Reading     62%

Saya menemukan pola kesalahan:

1. は vs が       → 5 salah
2. に vs で       → 4 salah
3. ～ながら       → 3 salah

Lalu:

✨ Saya sarankan latihan:

Grammar Weakness Training
10 soal · ±8 menit

[ Mulai latihan ]

Ini jauh lebih bernilai daripada sekadar "chat dengan AI".

9. Proactive AI

Bahkan user tidak perlu bertanya.

Ketika membuka dashboard:

👩🏻 Kaigo AI

おかえりなさい！Ilhamさん 👋

Saya melihat kamu belum belajar selama 3 hari.

N4 Grammar kamu saat ini 64%.

Kalau punya 10 menit, saya sarankan:
「Particle Review」

[ Mulai 10 menit belajar ]

Atau:

Besok target belajar kamu:
20 kosakata

Hari ini masih tersisa:
8 kosakata

[ Lanjutkan ]

Ini padanan KaigoLearn dari:

Lighthouse instance nearing expiration.

10. Bisa lebih spesifik untuk Kaigofukushi

Karena KaigoLearn bukan sekadar JLPT; Anda juga memiliki program 介護福祉士.

AI bahkan bisa punya scenario training:

🏥 Kaigo Conversation Simulation

AI:
田中さんはベッドから起きようとしています。

利用者に何と言いますか？

User:
大丈夫ですか？

AI:
Baik, tetapi dalam situasi介護,
lebih natural:

「ゆっくり起きましょうか。」

Sekarang coba bantu pasien berdiri.

Kemudian bisa berkembang ke:

percakapan caregiver
terminology quiz
situational questions
敬語
komunikasi dengan lansia
soal 介護福祉士国家試験

Ini justru bisa menjadi diferensiasi besar dari aplikasi JLPT biasa.

11. Tampilan yang saya sarankan

Desktop:

┌──────────────────────────────────────────────────────────┐
│ Navbar                                                   │
├─────────────────────────────────────┬────────────────────┤
│                                     │ 👩🏻 Kaigo AI      │
│                                     │                    │
│       Materi / Quiz / Dashboard     │ Belajar bareng AI  │
│                                     │                    │
│                                     │ ✨ Review kesalahan│
│                                     │                  → │
│                                     │                    │
│                                     │ ✨ Latihan grammar │
│                                     │                  → │
│                                     │                    │
│                                     │                    │
│                                     │ ┌───────────────┐  │
│                                     │ │ Tanya AI...   │  │
│                                     │ └───────────────┘  │
└─────────────────────────────────────┴────────────────────┘
                                      ±400–440px

Mobile:

Materi

                 ✨ AI

klik →

┌────────────────────────────┐
│        Kaigo AI Tutor      │
│                            │
│                            │
│                            │
│                            │
│ Ask anything...            │
└────────────────────────────┘

Gunakan bottom sheet, bukan sidebar sempit.

12. Jangan langsung bangun semuanya

Saya justru akan menantang satu asumsi: kalau melihat Tencent, mudah tergoda membangun agent besar sekaligus.

Menurut saya itu salah untuk versi pertama.

Mulai dengan MVP AI Tutor:

V1
────────────────────────────

✓ Floating AI button
✓ Desktop side panel
✓ Mobile bottom sheet

✓ Current page context
✓ Current lesson context

✓ Tanya materi
✓ Jelaskan grammar
✓ Jelaskan kosakata
✓ Jelaskan Kanji

✓ Hint soal
✓ Explain wrong answer

✓ User progress context

✓ Suggested actions:
  - Continue learning
  - Review mistakes
  - Practice weak topic

✓ createPracticeSession()

Jangan dulu:

✗ voice conversation
✗ realtime pronunciation analysis
✗ complex autonomous agent
✗ 20+ AI tools
✗ automatic curriculum generation

Kita validasi dulu apakah user benar-benar menggunakan AI dalam proses belajar.

Target akhirnya

Saya akan membedakan seperti ini:

Chatbot biasa
User
↓
"apa arti 食べます?"
↓
AI
↓
"makan"
Kaigo AI Tutor
                 User
                   │
                   ▼
              Kaigo AI
                   │
        ┌──────────┼──────────┐
        │          │          │
        ▼          ▼          ▼
     Context    Progress    History
        │          │          │
        └──────────┼──────────┘
                   ▼
                  AI
                   │
             Learning Plan
                   │
      ┌────────────┼────────────┐
      ▼            ▼            ▼
    Explain      Practice     Review
      │            │            │
      └────────────┼────────────┘
                   ▼
             Update Progress

Di situlah menurut saya fitur ini mulai layak disebut "AI Tutor", bukan sekadar chatbot.

Dan homepage KaigoLearn sendiri menjanjikan pengalaman belajar yang mencakup materi JLPT N5–N1, flashcard, tryout/mock test, serta progress otomatis. AI ini bisa menjadi orchestrator di atas semua fitur tersebut, bukan modul terpisah yang terasa ditempel.

Kalau saya yang menentukan langkah berikutnya, jangan coding dulu. Berikutnya kita buat PRD + user flow + daftar tool/function AI + desain UI panel Kaigo AI terlebih dahulu. Setelah itu baru kita turunkan ke implementasi frontend/backend supaya agent-nya tidak berantakan.

jadi ai nya juga bisa kita nanya seputar bahasa jepang? tidak hanya berdasarkan materi yang sudah ada?

Bisa, dan menurut saya memang seharusnya begitu. Kalau AI hanya boleh menjawab berdasarkan materi yang sudah tersimpan di KaigoLearn, fungsinya terlalu dekat dengan fitur pencarian materi + RAG, belum benar-benar menjadi tutor AI.

Arsitektur yang lebih tepat adalah hybrid:

                Kaigo AI Tutor
                      │
           ┌──────────┴──────────┐
           │                     │
     KaigoLearn Context     Pengetahuan AI
           │                Bahasa Jepang
           │                     │
     Materi website        Grammar umum
     Progress user         Kosakata
     Soal & jawaban        Kanji
     Kesalahan user        Percakapan
     Lesson aktif          Keigo
           │               Nuansa bahasa
           └──────────┬──────────┘
                      ▼
                   Jawaban

Jadi user bebas bertanya seperti:

Apa bedanya は dan が?

「お疲れ様です」dipakai kapan?

Bahasa Jepangnya "saya sedang menunggu kereta" apa?

Kenapa 食べる berubah menjadi 食べなかった?

Bikin percakapan saya jadi pegawai konbini.

Kalau ketemu orang Jepang pertama kali ngomong apa?

Tolong koreksi: 私は昨日学校に行きます。

Apa perbedaan から dan ので?

Semua itu tetap bisa dijawab meskipun belum ada materinya di database KaigoLearn.

Tapi konteks KaigoLearn tetap punya prioritas

Misalnya user sedang belajar materi:

N4 → ～なければならない

Kemudian dia mengetik:

Kalau bentuk casual-nya gimana?

AI tidak perlu melakukan pencarian seluruh database dulu. Sistem sudah memberikan:

{
  "page": "lesson",
  "level": "N4",
  "topic": "なければならない"
}

AI memahami pertanyaannya sebagai:

"Apa bentuk casual dari ～なければならない?"

Sedangkan kalau user tiba-tiba bertanya:

Apa bedanya かわいい dan きれい?

Walaupun materi itu tidak ada di halaman aktif, AI tetap menjawab menggunakan pengetahuan bahasa Jepangnya.

Jadi context membantu AI, bukan membatasi AI.

Saya akan buat urutan sumber seperti ini
1. Current Page Context
        ↓
2. Data belajar user
        ↓
3. Materi KaigoLearn
        ↓
4. General Japanese Knowledge
        ↓
5. Jawaban AI

Contohnya user bertanya:

Kenapa jawaban saya tadi salah?

AI harus memakai nomor 1–3, karena pertanyaannya berhubungan dengan KaigoLearn.

Tetapi:

Apa bahasa Jepangnya "saya seorang programmer"?

Tidak perlu mencari database KaigoLearn.

AI langsung bisa menjawab:

私はプログラマーです。
Watashi wa puroguramā desu.
Saya seorang programmer.

Bahkan bisa menjelaskan:

私      = saya
は      = penanda topik
プログラマー = programmer
です    = adalah / bentuk sopan
Bahkan sebaiknya AI bisa mengajar di luar kurikulum

Misalnya user N5 bertanya:

Orang Jepang sering ngomong めっちゃ itu apa?

Walaupun mungkin belum ada dalam kurikulum N5 KaigoLearn, jangan jawab:

"Materi tidak tersedia."

AI seharusnya bisa bilang:

めっちゃ adalah ungkapan kasual yang berarti "sangat/banget".

めっちゃおいしい
= Enak banget.

Tetapi ini termasuk bahasa percakapan informal, jadi jangan digunakan sembarangan dalam situasi formal.

Justru nilai AI ada di sini.

Kita bahkan bisa membuat AI menyesuaikan tingkat user

Ini yang menurut saya lebih menarik daripada sekadar "AI bisa menjawab semua".

Misalnya data user menunjukkan:

Current Level: N5

User bertanya:

Jelaskan てしまう.

Jangan langsung memberikan penjelasan linguistik berat.

AI bisa menyesuaikan:

～てしまう mempunyai dua penggunaan yang sering muncul:

① sesuatu selesai sepenuhnya
② sesuatu terjadi dan kita menyesal

Contoh sederhana:

ケーキを食べてしまいました。

Saya akhirnya menghabiskan kuenya / tidak sengaja menghabiskan kuenya.

Kemudian:

Untuk level kamu sekarang, ingat dulu pola Vて + しまいます. Bentuk kasual seperti ちゃう bisa kita pelajari nanti.

Kalau user N2, penjelasannya boleh lebih dalam.

Jadi Kaigo AI mengetahui:

Apa yang ditanyakan
+
Sedang membuka apa
+
Level user
+
Riwayat belajar
+
Kesalahan sebelumnya

Itulah keunggulannya dibanding membuka ChatGPT biasa.

Bahkan pertanyaan bebas seperti ini juga boleh

Saya akan membolehkan setidaknya area:

Pertanyaan	AI
Grammar Jepang	✅
Kosakata	✅
Kanji	✅
Terjemahan	✅
Koreksi kalimat	✅
Percakapan	✅
Keigo	✅
Bahasa casual/slang	✅
JLPT	✅
Bahasa Jepang kerja	✅
Bahasa Jepang Kaigo	✅
Budaya terkait penggunaan bahasa	✅
Buat contoh kalimat	✅
Buat latihan	✅
Tanya materi KaigoLearn	✅

Jadi placeholder Tencent:

Ask me anything about Tencent Cloud

bisa Anda adaptasi menjadi:

Tanya apa saja tentang bahasa Jepang...

atau

何でも聞いてください ✨
Tanya apa saja tentang bahasa Jepang

Tapi jangan dibuat benar-benar "bebas apa saja"

Ini batas yang menurut saya penting.

Misalnya user bertanya:

Buatkan kode Laravel authentication.

Kaigo AI sebaiknya mengatakan secara singkat:

Saya khusus membantu pembelajaran bahasa Jepang. Kalau ada yang ingin ditanyakan tentang bahasa Jepang, JLPT, percakapan, atau Kaigo, silakan tanya.

Karena kalau AI menjawab segala macam topik, Anda akhirnya cuma membuat ChatGPT mini di KaigoLearn.

Scope-nya lebih baik:

             JAPANESE LANGUAGE
                    │
    ┌───────────────┼────────────────┐
    │               │                │
 Japanese        JLPT             Kaigo
    │               │                │
Grammar         N5–N1         Terminology
Vocabulary      Questions      Conversation
Kanji           Reading        Workplace
Conversation    Listening      Caregiving
Keigo
Culture
Ada satu perbedaan penting

Saya akan membedakan dua jenis pertanyaan secara otomatis.

Pertanyaan umum

Apa perbedaan 見る dan 観る?

AI menggunakan pengetahuan bahasa Jepang secara umum.

Pertanyaan terkait KaigoLearn

Kenapa nomor 7 tadi salah?

AI melakukan:

getCurrentQuestion()
        ↓
getUserAnswer()
        ↓
getCorrectAnswer()
        ↓
getLessonContext()
        ↓
AI explanation

Hasil:

Kamu memilih に, sedangkan jawaban yang benar で.

Pada kalimat ini tempat tersebut merupakan tempat berlangsungnya aktivitas, sehingga menggunakan で.

Tidak perlu user screenshot soal atau copy paste.

Dan ini yang paling powerful

User bahkan bisa mengatakan:

Saya masih sering bingung partikel.

AI bisa mengecek data:

getUserMistakes()

Menemukan:

は vs が       9 salah
に vs で       7 salah
へ vs に       2 salah

Kemudian menjawab:

Benar, dari latihanmu masalah terbesar bukan semua partikel. Yang paling sering salah justru:

1. は vs が — akurasi 52%
2. に vs で — akurasi 61%

Kita sebaiknya fokus dua itu dulu.

[Latihan は vs が]
[Jelaskan に vs で]

Di titik ini AI sudah lebih berguna daripada ChatGPT biasa karena ChatGPT tidak punya data proses belajar user tersebut.

Jadi konsep yang saya sarankan untuk KaigoLearn adalah:

bukan:

KaigoLearn Material
        ↓
       RAG
        ↓
       Chat

tetapi:

             Kaigo AI Tutor
                   │
       ┌───────────┼────────────┐
       │           │            │
 General Japanese │       KaigoLearn Data
   Knowledge      │
                  │
            User Context
                  │
       Progress / Mistakes
                  │
                  ▼
            Personalized
              Answer
                  │
                  ▼
       Explain / Practice /
        Navigate / Review

Jadi ya, pengguna bebas tanya bahasa Jepang di luar materi yang tersedia. Materi KaigoLearn berfungsi sebagai grounding dan konteks tambahan, bukan pagar yang membatasi pengetahuan AI. Dan menurut saya keputusan desain ini penting: kalau dibatasi hanya ke materi database, Anda kehilangan sebagian besar keuntungan memakai LLM.