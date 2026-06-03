import fs from "node:fs";

const filePath = "lib/kaigofukushi/imported-questions-kakomonn.json";

function originalExplanation(html) {
  const match = html.match(/<details class="kaigo-id-original">[\s\S]*?<summary>[\s\S]*?<\/summary>([\s\S]*?)<\/details>/);
  return match ? match[1].trim() : html;
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function sentence(jp, id) {
  return `<p><span class="kaigo-id-jp">${escapeHtml(jp)}</span><br />${id}</p>`;
}

function section(title, lines, className = "kaigo-id-card") {
  return `<section class="${className}">
    <h4>${title}</h4>
    ${lines.join("\n    ")}
  </section>`;
}

function choice(label, heading, status, lines) {
  return section(`${label}. ${heading}`, lines, `kaigo-id-choice ${status}`);
}

function buildManual(question, bodyHtml) {
  const original = originalExplanation(question.explanationHtml);
  return `<div class="kaigo-id-explanation kaigo-id-manual">
  ${bodyHtml}
  <details class="kaigo-id-original">
    <summary>Pembahasan Jepang asli</summary>
    ${original}
  </details>
</div>`;
}

const manual = {
  "2026-011": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("レジオネラ菌は水回り、とくに循環式浴槽や加湿器などで増殖しやすい菌です。", "Legionella adalah bakteri yang mudah berkembang di area air, terutama bathtub sirkulasi dan humidifier."),
    sentence("介護現場では浴槽水の管理と消毒が重要です。", "Di tempat perawatan, pengelolaan dan desinfeksi air bathtub sangat penting.")
  ])}
  ${choice("Pilihan 1", "Merebus pakaian orang yang terinfeksi", "is-wrong", [
    sentence("レジオネラ菌は主に汚染された水しぶきの吸入で感染します。", "Legionella terutama menular melalui menghirup percikan air yang terkontaminasi."),
    sentence("衣類の煮沸消毒が中心対策ではありません。", "Merebus pakaian bukan tindakan pencegahan utama.")
  ])}
  ${choice("Pilihan 2", "Memasak makanan sampai matang", "is-wrong", [
    sentence("食品由来の感染対策ではなく、水回りの管理が重要です。", "Ini bukan pencegahan infeksi lewat makanan; yang penting adalah manajemen air.")
  ])}
  ${choice("Pilihan 3", "Mendisinfeksi bathtub sirkulasi dengan bahan klorin", "is-correct", [
    sentence("循環式浴槽はレジオネラ菌対策として塩素系薬剤で消毒します。", "Bathtub sirkulasi didisinfeksi dengan bahan klorin sebagai pencegahan Legionella."),
    sentence("浴槽水の衛生管理として適切です。", "Ini tepat sebagai pengelolaan kebersihan air bathtub.")
  ])}
  ${choice("Pilihan 4", "Mendisinfeksi gagang pintu dengan natrium hipoklorit", "is-wrong", [
    sentence("ドアノブ消毒は接触感染対策としてはありますが、レジオネラ菌対策の中心ではありません。", "Desinfeksi gagang pintu dapat menjadi pencegahan kontak, tetapi bukan inti pencegahan Legionella.")
  ])}
  ${choice("Pilihan 5", "Air tangki humidifier rumah tangga selalu dibiarkan penuh", "is-wrong", [
    sentence("加湿器の水をためたままにすると菌が増殖しやすくなります。", "Jika air humidifier dibiarkan menggenang, bakteri mudah berkembang."),
    sentence("水はこまめに交換し、清潔に保つ必要があります。", "Air perlu sering diganti dan dijaga bersih.")
  ])}
  `),

  "2026-012": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("ストレスチェック制度は、労働者の心理的負担を把握し、メンタルヘルス不調を予防するための制度です。", "Sistem stress check adalah sistem untuk memahami beban psikologis pekerja dan mencegah gangguan kesehatan mental."),
    sentence("結果の扱いには個人情報保護の配慮が必要です。", "Pengelolaan hasilnya harus memperhatikan perlindungan data pribadi.")
  ])}
  ${choice("Pilihan 1", "Dilakukan wajib setiap 3 tahun", "is-wrong", [
    sentence("ストレスチェックは原則として毎年1回実施します。", "Stress check pada prinsipnya dilakukan sekali setiap tahun.")
  ])}
  ${choice("Pilihan 2", "Tempat kerja dengan 100 pekerja dibebaskan", "is-wrong", [
    sentence("常時50人以上の労働者がいる事業場では実施義務があります。", "Tempat kerja dengan 50 pekerja atau lebih memiliki kewajiban melaksanakan stress check."),
    sentence("100人だから免除されるわけではありません。", "Jumlah 100 orang bukan alasan untuk dibebaskan.")
  ])}
  ${choice("Pilihan 3", "Hasil diberikan ke kepala care untuk manajemen tenaga kerja", "is-wrong", [
    sentence("結果は本人の同意なく事業者側へ提供できません。", "Hasil tidak boleh diberikan kepada pihak perusahaan tanpa persetujuan pekerja."),
    sentence("労務管理者へ当然に提供されるものではありません。", "Hasil tidak otomatis diberikan kepada manajer tenaga kerja.")
  ])}
  ${choice("Pilihan 4", "Untuk mengetahui tingkat beban psikologis", "is-correct", [
    sentence("ストレスチェックは心理的な負担の程度を把握するためのものです。", "Stress check digunakan untuk mengetahui tingkat beban psikologis."),
    sentence("これにより、メンタルヘルス不調の早期対応につなげます。", "Dengan ini, respons dini terhadap masalah kesehatan mental dapat dilakukan.")
  ])}
  ${choice("Pilihan 5", "Jika stres tinggi, pengobatan oleh dokter industri wajib", "is-wrong", [
    sentence("高ストレス者には面接指導の勧奨などがあります。", "Untuk pekerja dengan stres tinggi, dapat dianjurkan wawancara pembinaan."),
    sentence("ただし、産業医による治療が必須という制度ではありません。", "Namun sistem ini tidak mewajibkan pengobatan oleh dokter industri.")
  ])}
  `),

  "2026-013": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("民法では、親族の範囲や親族間の助け合いについて規定があります。", "Dalam Hukum Perdata Jepang, terdapat ketentuan tentang cakupan kerabat dan saling membantu antar kerabat."),
    sentence("この問題では『同居の親族は互いに扶け合う』という規定がポイントです。", "Poin soal ini adalah ketentuan bahwa kerabat yang tinggal bersama harus saling membantu.")
  ])}
  ${choice("Pilihan 1", "Keluarga adalah sedarah sampai derajat ketiga", "is-wrong", [
    sentence("民法は三親等内の血族を家族と規定しているわけではありません。", "Hukum Perdata tidak menetapkan sedarah sampai derajat ketiga sebagai 'keluarga'.")
  ])}
  ${choice("Pilihan 2", "Kerabat adalah ipar sampai derajat keenam", "is-wrong", [
    sentence("親族には六親等内の血族、配偶者、三親等内の姻族が含まれます。", "Kerabat mencakup sedarah sampai derajat keenam, pasangan, dan kerabat ipar sampai derajat ketiga."),
    sentence("六親等内の姻族ではありません。", "Bukan kerabat ipar sampai derajat keenam.")
  ])}
  ${choice("Pilihan 3", "Sepupu wajib saling menafkahi", "is-wrong", [
    sentence("扶養義務は直系血族や兄弟姉妹などが中心です。", "Kewajiban menafkahi terutama pada keluarga sedarah garis lurus dan saudara kandung."),
    sentence("いとこ同士に当然の扶養義務があるわけではありません。", "Sepupu tidak otomatis memiliki kewajiban saling menafkahi.")
  ])}
  ${choice("Pilihan 4", "Kerabat yang tinggal bersama harus saling membantu", "is-correct", [
    sentence("民法には、同居の親族は互いに扶け合わなければならないという規定があります。", "Dalam Hukum Perdata ada ketentuan bahwa kerabat yang tinggal bersama harus saling membantu."),
    sentence("そのため、この選択肢が正しいです。", "Karena itu, pilihan ini benar.")
  ])}
  ${choice("Pilihan 5", "Anak angkat dan orang tua angkat tidak memiliki hubungan kerabat", "is-wrong", [
    sentence("養子縁組によって、養子と養親の間には親族関係が生じます。", "Melalui adopsi, hubungan kerabat muncul antara anak angkat dan orang tua angkat.")
  ])}
  `),

  "2026-014": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("令和4年国民生活基礎調査の高齢者に関する結果を問う問題です。", "Soal ini menanyakan hasil survei Comprehensive Survey of Living Conditions tahun 2022 tentang lansia."),
    sentence("同居の主な介護者と要介護者等の年齢の組合せでは、65歳以上同士が多いことがポイントです。", "Poinnya adalah pada pasangan usia antara orang yang membutuhkan care dan caregiver utama yang tinggal bersama, kombinasi sama-sama 65 tahun ke atas cukup banyak.")
  ])}
  ${choice("Pilihan 1", "Struktur rumah tangga terbanyak adalah orang tua dan anak belum menikah", "is-wrong", [
    sentence("65歳以上の者のいる世帯で最も多いのは、単独世帯や夫婦のみ世帯などです。", "Pada rumah tangga dengan anggota 65 tahun ke atas, yang banyak adalah rumah tangga tunggal atau pasangan suami istri saja, bukan orang tua dengan anak belum menikah.")
  ])}
  ${choice("Pilihan 2", "Rumah tangga lansia mencapai 50 persen lebih", "is-wrong", [
    sentence("高齢者世帯が全世帯の5割以上を占めるわけではありません。", "Rumah tangga lansia tidak mencapai lebih dari 50 persen dari seluruh rumah tangga.")
  ])}
  ${choice("Pilihan 3", "Caregiver utama dan penerima care yang tinggal bersama, sama-sama 65 tahun ke atas sekitar 60 persen", "is-correct", [
    sentence("要介護者等と同居する主な介護者の年齢の組合せでは、65歳以上同士が約6割を占めます。", "Pada kombinasi usia penerima care dan caregiver utama yang tinggal bersama, pasangan sama-sama 65 tahun ke atas sekitar 60 persen."),
    sentence("いわゆる老老介護の状況を示す重要なデータです。", "Ini adalah data penting yang menunjukkan situasi care oleh sesama lansia.")
  ])}
  ${choice("Pilihan 4", "Penyebab perlu care nomor satu adalah patah tulang/jatuh", "is-wrong", [
    sentence("介護が必要となった主な原因の上位には認知症などがあります。", "Penyebab utama kebutuhan care di peringkat atas termasuk demensia."),
    sentence("骨折・転倒が第1位ではありません。", "Patah tulang/jatuh bukan peringkat pertama.")
  ])}
  ${choice("Pilihan 5", "Rata-rata pendapatan rumah tangga lansia melebihi 6 juta yen", "is-wrong", [
    sentence("高齢者世帯の平均所得金額は600万円を超えていません。", "Rata-rata pendapatan rumah tangga lansia tidak melebihi 6 juta yen.")
  ])}
  `),

  "2026-015": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("自助・互助・共助・公助の区別を問う問題です。", "Soal ini menanyakan perbedaan self-help, mutual help, social insurance help, dan public help."),
    sentence("自助は、自分でできることを自分で行うことです。", "Self-help berarti melakukan sendiri hal yang masih bisa dilakukan.")
  ])}
  ${choice("Pilihan 1", "A melakukan urusan dirinya sendiri walaupun butuh waktu", "is-correct", [
    sentence("時間がかかっても自分で家事や買物に取り組むことは自助にあたります。", "Meskipun membutuhkan waktu, A berusaha melakukan pekerjaan rumah dan belanja sendiri; ini termasuk self-help.")
  ])}
  ${choice("Pilihan 2", "Menggunakan layanan publik untuk panggilan darurat", "is-wrong", [
    sentence("公共サービスの利用は公助に近い支援です。", "Menggunakan layanan publik lebih dekat dengan public help.")
  ])}
  ${choice("Pilihan 3", "Pegawai loket kota menerima konsultasi", "is-wrong", [
    sentence("市の窓口による相談支援は公的な支援です。", "Konsultasi di loket kota adalah dukungan publik.")
  ])}
  ${choice("Pilihan 4", "地域包括支援センター menerima konsultasi", "is-wrong", [
    sentence("地域包括支援センターの相談も公的・制度的な支援です。", "Konsultasi di地域包括支援センター juga merupakan dukungan publik atau institusional.")
  ])}
  ${choice("Pilihan 5", "Teman jalan saling menyapa dan mengecek", "is-wrong", [
    sentence("近所や友人同士の支え合いは互助にあたります。", "Saling membantu antar tetangga atau teman termasuk mutual help.")
  ])}
  `),

  "2026-016": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("介護保険サービスの利用には、給付の範囲や支給限度額の理解が必要です。", "Dalam penggunaan layanan asuransi perawatan, perlu memahami cakupan manfaat dan batas jumlah yang ditanggung."),
    sentence("居宅サービスなどには支給限度額が設定されています。", "Untuk layanan rumah dan sejenisnya, terdapat batas jumlah manfaat.")
  ])}
  ${choice("Pilihan 1", "Orang di bawah 65 tahun tidak termasuk manfaat", "is-wrong", [
    sentence("40歳以上65歳未満の第2号被保険者も、特定疾病による場合は給付対象になります。", "Peserta golongan kedua usia 40 sampai di bawah 65 tahun juga dapat menerima manfaat jika disebabkan penyakit tertentu.")
  ])}
  ${choice("Pilihan 2", "Manfaat asuransi memiliki batas jumlah", "is-correct", [
    sentence("介護保険の保険給付には支給限度額があります。", "Manfaat asuransi perawatan memiliki batas jumlah yang dapat diberikan."),
    sentence("限度額を超えた部分は自己負担になります。", "Bagian yang melebihi batas menjadi tanggungan sendiri.")
  ])}
  ${choice("Pilihan 3", "Masa berlaku sertifikasi prinsipnya 3 bulan", "is-wrong", [
    sentence("要介護認定の有効期間は原則3か月ではありません。", "Masa berlaku sertifikasi要介護 pada prinsipnya bukan 3 bulan."),
    sentence("新規や更新などで期間が設定されます。", "Masa berlaku ditetapkan menurut pengajuan baru, pembaruan, dan kondisi lainnya.")
  ])}
  ${choice("Pilihan 4", "Peminjaman alat bantu hanya untuk要介護3 ke atas", "is-wrong", [
    sentence("福祉用具貸与は要介護3以上だけに限定されるものではありません。", "Peminjaman alat bantu tidak terbatas hanya untuk要介護3 ke atas."),
    sentence("用具の種類や状態によって扱いが異なります。", "Ketentuannya berbeda menurut jenis alat dan kondisi pengguna.")
  ])}
  ${choice("Pilihan 5", "Harus mendapat sertifikasi sebelum konsultasi ke地域包括支援センター", "is-wrong", [
    sentence("地域包括支援センターには認定前でも相談できます。", "Konsultasi ke地域包括支援センター dapat dilakukan bahkan sebelum sertifikasi."),
    sentence("相談が制度利用の入口になることもあります。", "Konsultasi sering menjadi pintu masuk untuk menggunakan sistem.")
  ])}
  `),

  "2026-017": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("障害者福祉の歴史では、障害者権利条約や障害者基本法の改正が重要です。", "Dalam sejarah kesejahteraan penyandang disabilitas, Convention on the Rights of Persons with Disabilities dan revisi Basic Act for Persons with Disabilities penting."),
    sentence("社会的障壁の除去という考え方は、障害を社会との関係で捉える視点につながります。", "Konsep menghapus hambatan sosial berkaitan dengan sudut pandang bahwa disabilitas muncul dalam hubungan dengan masyarakat.")
  ])}
  ${choice("Pilihan 1", "Pengaruh Konvensi Hak Penyandang Disabilitas membuat Basic Act memuat penghapusan hambatan sosial", "is-correct", [
    sentence("障害者権利条約の影響を受け、障害者基本法には社会的障壁の除去が規定されました。", "Dipengaruhi oleh Konvensi Hak Penyandang Disabilitas, Basic Act for Persons with Disabilities memuat penghapusan hambatan sosial."),
    sentence("そのため、この選択肢が適切です。", "Karena itu, pilihan ini tepat.")
  ])}
  ${choice("Pilihan 2", "Eugenic Protection Act dihapus dalam 5 tahun setelah perang dunia kedua", "is-wrong", [
    sentence("優生保護法は戦後5年以内に廃止されたわけではありません。", "Eugenic Protection Act tidak dihapus dalam 5 tahun setelah Perang Dunia II.")
  ])}
  ${choice("Pilihan 3", "Undang-undang disabilitas intelektual mendorong transisi dari fasilitas ke komunitas", "is-wrong", [
    sentence("制定当時の精神薄弱者福祉法は、地域移行推進を主目的とした制度ではありません。", "Pada masa pembentukannya, undang-undang tersebut bukan sistem yang tujuan utamanya mendorong transisi dari fasilitas ke komunitas.")
  ])}
  ${choice("Pilihan 4", "Disabilitas lebih dulu menjadi sistem kontrak daripada lansia", "is-wrong", [
    sentence("利用契約制度への移行は、高齢者分野では介護保険制度が先行しました。", "Peralihan ke sistem kontrak penggunaan layanan lebih dahulu jelas terlihat pada bidang lansia melalui sistem asuransi perawatan.")
  ])}
  ${choice("Pilihan 5", "Hukum kesejahteraan paling awal adalah untuk disabilitas intelektual", "is-wrong", [
    sentence("身体障害者福祉法の制定が知的障害者福祉法より早いです。", "Undang-undang kesejahteraan penyandang disabilitas fisik dibuat lebih awal daripada undang-undang untuk disabilitas intelektual.")
  ])}
  `),

  "2026-018": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("障害者福祉の機関では、設置主体や役割を区別することが重要です。", "Dalam lembaga kesejahteraan disabilitas, penting membedakan siapa yang wajib membentuk dan apa perannya."),
    sentence("身体障害者更生相談所は都道府県が設置する機関です。", "Physical Disability Rehabilitation Consultation Office adalah lembaga yang wajib dibentuk oleh prefektur.")
  ])}
  ${choice("Pilihan 1", "地域活動支援センター menentukan alat prostetik/orthotik", "is-wrong", [
    sentence("補装具の判定は更生相談所など専門機関が関わります。", "Penilaian alat bantu/prostetik melibatkan lembaga khusus seperti rehabilitation consultation office."),
    sentence("地域活動支援センターの役割ではありません。", "Ini bukan peran地域活動支援センター.")
  ])}
  ${choice("Pilihan 2", "基幹相談支援センター wajib menempatkan care worker", "is-wrong", [
    sentence("基幹相談支援センターに介護福祉士配置が義務づけられているわけではありません。", "Tidak ada kewajiban bahwa基幹相談支援センター harus menempatkan care worker.")
  ])}
  ${choice("Pilihan 3", "Prefektur wajib membentuk身体障害者更生相談所", "is-correct", [
    sentence("都道府県は身体障害者更生相談所を設置しなければなりません。", "Prefektur wajib membentuk身体障害者更生相談所."),
    sentence("そのため、この選択肢が正解です。", "Karena itu, pilihan ini benar.")
  ])}
  ${choice("Pilihan 4", "Prefektur menentukan disability support category", "is-wrong", [
    sentence("障害支援区分の認定は市町村が行います。", "Penentuan kategori dukungan disabilitas dilakukan oleh pemerintah kota/kabupaten.")
  ])}
  ${choice("Pilihan 5", "Biaya pengguna ditentukan oleh municipal disability welfare plan", "is-wrong", [
    sentence("利用者負担は所得などに基づく制度で決まります。", "Beban biaya pengguna ditentukan oleh sistem berdasarkan pendapatan dan ketentuan lainnya."),
    sentence("市町村障害福祉計画で個別の負担額を決めるわけではありません。", "Municipal disability welfare plan tidak menentukan jumlah beban biaya individu.")
  ])}
  `),

  "2026-019": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("障害者虐待防止では、虐待を発見したときの通報義務と守秘義務の関係が重要です。", "Dalam pencegahan kekerasan terhadap penyandang disabilitas, penting memahami kewajiban melapor dan hubungannya dengan kewajiban menjaga rahasia."),
    sentence("虐待を通報することは、守秘義務違反にはなりません。", "Melaporkan kekerasan tidak dianggap pelanggaran kewajiban menjaga rahasia.")
  ])}
  ${choice("Pilihan 1", "Melapor ke prefektur jika menemukan dugaan虐待 oleh caregiver keluarga", "is-wrong", [
    sentence("養護者による虐待が疑われる場合の通報先は市町村です。", "Jika dicurigai kekerasan oleh caregiver keluarga, laporan ditujukan ke pemerintah kota/kabupaten."),
    sentence("都道府県ではありません。", "Bukan ke prefektur.")
  ])}
  ${choice("Pilihan 2", "Respons sangat menolak termasuk kekerasan fisik", "is-wrong", [
    sentence("著しく拒絶的な対応は心理的虐待に当てはまります。", "Respons yang sangat menolak termasuk kekerasan psikologis."),
    sentence("身体的虐待ではありません。", "Bukan kekerasan fisik.")
  ])}
  ${choice("Pilihan 3", "Kekerasan oleh pemberi kerja tidak termasuk", "is-wrong", [
    sentence("障害者虐待には使用者による虐待も含まれます。", "Kekerasan terhadap penyandang disabilitas juga mencakup kekerasan oleh pemberi kerja.")
  ])}
  ${choice("Pilihan 4", "Pejabat administrasi tidak boleh inspeksi masuk fasilitas", "is-wrong", [
    sentence("必要に応じて行政職員が立ち入り調査を行うことがあります。", "Jika diperlukan, pejabat administrasi dapat melakukan inspeksi masuk.")
  ])}
  ${choice("Pilihan 5", "Jika staf fasilitas melapor kekerasan yang ditemukan, itu bukan pelanggaran rahasia kerja", "is-correct", [
    sentence("虐待を発見した施設従事者が通報しても、業務上の守秘義務違反にはなりません。", "Jika staf fasilitas yang menemukan kekerasan melapor, itu tidak dianggap pelanggaran kewajiban menjaga rahasia dalam pekerjaan."),
    sentence("虐待防止では早期通報が重要です。", "Dalam pencegahan kekerasan, pelaporan dini sangat penting.")
  ])}
  `),

  "2026-020": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("地域包括支援センターは、個別支援だけでなく地域課題の把握と解決にも関わります。", "地域包括支援センター tidak hanya menangani dukungan individu, tetapi juga memahami dan memecahkan masalah wilayah."),
    sentence("閉じこもりがちな要介護者が増えているという相談は、個人だけでなく地域課題として考える必要があります。", "Konsultasi bahwa semakin banyak orang berstatus要介護 yang cenderung mengurung diri perlu dipikirkan sebagai masalah wilayah, bukan hanya masalah individu.")
  ])}
  ${choice("Pilihan 1", "Meminta A datang sendiri karena konsultasi harus dari lansia本人", "is-wrong", [
    sentence("地域包括支援センターは本人だけでなく、家族や地域関係者からの相談にも対応します。", "地域包括支援センター menerima konsultasi bukan hanya dari orangnya sendiri, tetapi juga dari keluarga dan pihak terkait di wilayah.")
  ])}
  ${choice("Pilihan 2", "Membuat care plan A agar memakai layanan care", "is-wrong", [
    sentence("この相談はAさん個人のケアプラン作成だけで解決する内容ではありません。", "Konsultasi ini tidak cukup diselesaikan hanya dengan membuat care plan individu untuk A.")
  ])}
  ${choice("Pilihan 3", "Membatasi keterlibatan民生委員 dan mengutamakan sumber formal", "is-wrong", [
    sentence("地域支援ではフォーマル・インフォーマルな資源を組み合わせることが大切です。", "Dalam dukungan wilayah, penting menggabungkan sumber formal dan informal."),
    sentence("民生委員の関わりを制限するのは適切ではありません。", "Membatasi keterlibatan民生委員 tidak tepat.")
  ])}
  ${choice("Pilihan 4", "Membahas masalah wilayah dengan pihak terkait dalam地域ケア会議", "is-correct", [
    sentence("地域ケア会議では、関係者が集まり個別課題や地域課題を話し合います。", "Dalam地域ケア会議, pihak terkait berkumpul untuk membahas masalah individu dan masalah wilayah."),
    sentence("閉じこもりがちな要介護者の増加は地域課題として検討するのが適切です。", "Meningkatnya orang berstatus要介護 yang cenderung mengurung diri tepat dibahas sebagai masalah wilayah.")
  ])}
  ${choice("Pilihan 5", "Membentuk介護保険審査会 untuk memahami kondisi要介護者", "is-wrong", [
    sentence("介護保険審査会は不服申立てなどに関わる機関です。", "介護保険審査会 adalah lembaga yang berkaitan dengan keberatan atau banding dalam asuransi perawatan."),
    sentence("地域課題を話し合う場ではありません。", "Ini bukan forum untuk membahas masalah wilayah.")
  ])}
  `)
};

const data = JSON.parse(fs.readFileSync(filePath, "utf8"));
let updated = 0;
for (const question of data) {
  const apply = manual[question.id];
  if (!apply) continue;
  question.explanationHtml = apply(question);
  updated += 1;
}

fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
console.log(`Updated ${updated} manual 2026 explanations.`);
