# Dokumentasi Alur & Fitur Latihan Ujian (Practice Test) - Riki Jepang

Dokumen ini mencatat secara detail arsitektur menu, alur (flow) interaksi, dan tata letak visual (UI/UX) dari fitur **Latihan Ujian** (`https://rikijepang.com/practice-test`) untuk direplikasi pada proyek.

---

## 1. Alur Masuk & Autentikasi (Authentication Flow)

Fitur Latihan Ujian adalah area khusus anggota (**Protected Route**).

*   **Akses Tanpa Login**:
    *   Jika pengguna mengakses URL `https://rikijepang.com/practice-test` tanpa sesi aktif, sistem akan langsung mengarahkan (**redirect**) ke halaman login `/login`.
*   **Halaman Login (`/login`)**:
    *   **Form Input**:
        *   Email/Nomor Telepon (`type="email"`, placeholder: *"Masukkan email di sini"*, id: `login_email`)
        *   Kata Sandi (`type="password"`, placeholder: *"Masukkan kata sandi di sini"*, id: `login_password`)
        *   Ingat kata sandi (`type="checkbox"`, id: `__BVID__19`)
    *   **Tombol Utama**: `Masuk` (Turquoise/Cyan Solid)
    *   **Tautan Navigasi**: `Lupa Kata Sandi` dan `Daftar sekarang`.
*   **Halaman Register (`/register`)**:
    *   **Form Input**:
        *   Nama Lengkap (`type="text"`, placeholder: *"Masukkan nama di sini"*, id: `login_user`)
        *   Pilihan Seks/Gender (`Seks` dropdown, id: `__BVID__18__BV_toggle_`)
        *   Email (`type="email"`, placeholder: *"Masukkan email di sini"*, id: `login_email`)
        *   Nomor Telepon (`type="tel"`, placeholder: *"Masukkan nomor telepon di sini"*, id: `login_phone`)
        *   Kata Sandi (`type="password"`, placeholder: *"Masukkan kata sandi di sini"*, id: `login_password`)
        *   Ulangi Kata Sandi (`type="password"`, placeholder: *"Masukkan kembali kata sandi*"*, id: `login_confirm_password`)
    *   **Tombol Utama**: `Daftar`

---

## 2. Dashboard Latihan Ujian (`/practice-test`)

Setelah berhasil login, pengguna diarahkan ke Dashboard Latihan Ujian. Halaman ini didesain minimalis dengan dominasi warna putih, abu-abu muda, dan aksen turquoise.

### Komponen Utama:
1.  **Banner Promosi & Ajakan Bertindak (CTA)**:
    *   **Headline**: *"Belajar bahasa Jepang tapi malas latihan soal? Lulus dengan keyakinan?"*
    *   **Sub-headline**: *"Latih semua soal dari ujian nyata - Acak - Tantangan - Percepatan."*
    *   **Tombol CTA**: `Mulai Latihan Sekarang` (Berwarna Turquoise/Teal dengan ikon panah ke kanan, berefek hover bayangan/shadow).
2.  **Highlight Keunggulan (Sisi Kiri)**:
    *   Kapsul beraksen kuning/emas berisi:
        *   *"Lebih dari 10.000 soal Riki dengan lebih dari 1 juta pertanyaan yang telah dikurasi"*
        *   *"Pertanyaan acak - tidak berulang"*
        *   *"Untuk semua level N5 - N1"*
        *   *"Lihat nilai, riwayat ujian, dan kemajuan Anda"*
3.  **Maskot Ilustrasi (Sisi Kanan)**:
    *   Karakter kartun riang yang memegang pom-pom pemandu sorak untuk memberikan semangat belajar.
4.  **Peringkat Skor Total (Leaderboard)**:
    *   Tabel interaktif yang menampilkan performa pengguna lain untuk memotivasi kompetisi sehat.
    *   **Dropdown Selector**: Pilihan level (N5 - N1).
    *   **Kolom Tabel**: `Peringkat` (berwarna sirkular emas, perak, perunggu untuk 3 teratas), `Nama`, `Skor Total`, `Jumlah Latihan`, `Akurasi`.
5.  **Riwayat Latihan (History)**:
    *   **Dropdown Selector**: Filter riwayat (Semua / level tertentu).
    *   **Empty State**: Ilustrasi amplop sedih dengan teks *"Saat ini tidak ada data yang tersedia."* jika pengguna belum pernah mengerjakan latihan.

---

## 3. Alur Konfigurasi Soal (Configuration Modal Flow)

Ketika pengguna mengklik tombol **`Mulai Latihan Sekarang`**, sebuah jendela modal (Pop-up) putih bersih muncul di tengah layar dengan latar belakang abu-abu transparan (`backdrop-blur`).

```mermaid
graph TD
    A[Klik Mulai Latihan Sekarang] --> B[Modal Terbuka: Pilih Level]
    B --> C{Pengguna Memilih Level N5-N1}
    C -->|Level Terpilih| D[Modal Otomatis Mengembang & Update Tata Letak]
    D --> E[Pilihan Jenis Ujian: Radio Button 'Latihan baru' Terpilih Otomatis]
    D --> F[Pilihan Bagian Ujian: Checkbox Kosakata / Tata Bahasa / Kanji Aktif]
    G[Klik Centang Bagian Ujian] --> H[Tombol 'Mulai latihan' Menjadi Aktif]
    H --> I[Klik Mulai Latihan] --> J[Navigasi ke /practice-test/quiz]
```

### Detail Interaksi Modal:
1.  **Pilih Level Pertama Kali**:
    *   Terdapat dropdown bertuliskan `Pilih Level`.
    *   Pilihan jenis ujian & bagian ujian masih dalam kondisi **disabled** dengan peringatan teks merah *"Silakan pilih level!"*.
2.  **Setelah Level Terpilih (Misalnya: JLPT N3)**:
    *   Dropdown level berubah menjadi nama level aktif (misal: `JLPT N3`).
    *   Tata letak modal langsung bergeser secara dinamis:
        *   **Pilih jenis ujian**: Di-render ulang sebagai radio button dengan opsi `Latihan baru` (tercentang secara bawaan).
        *   **Pilih bagian ujian**: Menampilkan pilihan checkbox multi-select yang bersih:
            *   `Semua bagian ujian`
            *   `Kosakata`
            *   `Tata bahasa`
            *   `Kanji`
3.  **Aktivasi Mulai**:
    *   Setelah pengguna mencentang minimal satu bagian ujian (misal: `Kosakata`), tombol **`Mulai latihan`** di bagian bawah modal berubah dari abu-abu disabled menjadi turquoise aktif.
    *   Mengklik **`Mulai latihan`** akan memuat data soal dan mengarahkan pengguna ke halaman pengerjaan soal.

---

## 4. Halaman Pengerjaan Soal (Quiz / Exam Interface)

*   **URL Halaman**: `https://rikijepang.com/practice-test/quiz` (atau format detail internal `https://rikijepang.com/practice-test/detail/:id?topics=[...]&is_doing_wrong=0`).
*   **Tata Letak (Layout) Ujian**:

### A. Panel Atas (Top Header Bar)
*   **Breadcrumbs**: `Halaman rumah` > `Latihan Ujian` > `N3` (di pojok kiri atas).
*   **Status & Tombol Kirim**:
    *   Menampilkan badge level aktif (misal: `N3`).
    *   Teks kemajuan: `Menyelesaikan: 0/20` (menunjukkan jumlah soal yang sudah diisi).
    *   Tombol **`MENGIRIM`** (Submit): Tombol turquoise solid dengan ikon pesawat kertas di pojok kanan atas untuk mengumpulkan jawaban.

### B. Bar Informasi Ujian (Sub-Header)
*   **Tab Aktif**: Menampilkan nama bagian yang sedang dikerjakan (misal: `Kosakata` dengan label status pink *"sedang melakukan"*).
*   **Timer Ujian**: Menampilkan sisa waktu pengerjaan (hitung mundur dari `00:20:00` / 20 menit) dengan ikon jam pasir/alarm di sisi kiri.
*   **Daftar Nomor Ujian (Sidebar Collapsible)**:
    *   Teks pemicu: `Runtuh (20pertanyaan)` di sebelah kanan. Ketika diklik, akan membuka laci navigasi cepat berisi nomor soal sirkular `1` sampai `20`. Nomor akan berubah warna setelah soal diisi.

### C. Area Konten Utama (Main Question Sheet)
Seluruh 20 soal di-render dalam satu halaman gulir (*scrollable sheet*) yang sangat rapi. Setiap soal dibungkus dalam kartu putih dengan bayangan tipis tanpa batas garis luar yang mencolok.

*   **Judul Bagian**: `問題 ３` (Contoh soal kosakata pilihan ganda).
*   **Instruksi Soal**: `( ) に なにを いれますか。１・２・３・４から いちばん いい ものを ひとつ えらんでください。`
*   **Struktur Soal**:
    *   Badge nomor soal berlatar belakang abu-abu terang (misal: `1`).
    *   Kalimat soal dalam huruf Jepang dengan tanda kurung kosong (misal: `先生に( ) を褒められて、嬉しかった。`).
    *   **4 Opsi Jawaban (2 Kolom x 2 Baris)**:
        *   Pilihan dibungkus dalam tombol oval putih minimalis dengan ikon radio button lingkaran kosong di sisi kiri.
        *   Ketika opsi diklik/dipilih, lingkaran terisi warna turquoise dan latar kartu opsi menjadi sedikit lebih kontras.
        *   *Contoh Opsi*: `案`, `目的`, `理由`, `努力`.

---

## 5. Rencana Penerapan (Implementation Plan for Replicating)

Untuk membuat halaman yang konsisten dengan desain sistem premium proyek, kita akan menerapkan struktur berikut:

1.  **State Management**:
    *   Gunakan React state untuk melacak `activeLevel` (N5-N1), `selectedType` (Jenis Ujian), `selectedSections` (Array pilihan checkbox), dan `isQuizStarted` (Boolean).
    *   Simpan state data jawaban ujian (`answers`) sebagai objek dengan kunci nomor soal, misalnya `{ 1: "努力", 2: "欠かさず" }`.
2.  **UI Components**:
    *   **Modal Persiapan**: Menggunakan Tailwind CSS flex/grid dengan modal transisi smooth. Sesuaikan dengan visual screenshot `flow-level-selected.png` (radio button melingkar turquoise dan checkbox kotak minimalis).
    *   **Quiz Header**: Desain sticky header yang berisi timer hitung mundur interaktif menggunakan helper function `setInterval` dan tombol `MENGIRIM` yang memicu dialog konfirmasi.
    *   **Card Soal**: Gunakan grid layout `grid-cols-1 md:grid-cols-2` untuk membungkus 4 opsi pilihan ganda agar tata letaknya seimbang dan responsif di mobile maupun desktop.
3.  **Aesthetics & Consistency Compliance**:
    *   Sesuai dengan global user rules: **Gunakan bayangan halus (`shadow-sm`) dan kontras latar belakang abu-abu terang (`bg-slate-50` / `bg-white`) untuk memisahkan kartu soal, hindari penggunaan garis pembatas border abu-abu tebal.**
    *   Gunakan font *Nunito* atau *Inter* yang konsisten dengan bobot tulisan tebal (font-bold/black) pada judul bagian ujian.
