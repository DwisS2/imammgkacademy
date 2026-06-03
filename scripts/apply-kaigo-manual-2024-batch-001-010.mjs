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
  "2024-001": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("Aさんの個別支援に関する問題です。", "Ini adalah soal tentang dukungan individual untuk A."),
    sentence("Aさんは膝の痛み、友人の入院、麻雀ができなくなったことから、今後の生活に不安を感じています。", "A merasa cemas tentang kehidupan ke depan karena nyeri lutut, temannya masuk rumah sakit, dan tidak bisa lagi menikmati mahjong."),
    sentence("まず必要なのは、サービスや検査を勧めることではなく、Aさんが生活についてどう思っているかを聞くことです。", "Yang pertama diperlukan bukan langsung menyarankan layanan atau pemeriksaan, tetapi mendengarkan bagaimana A memandang kehidupannya.")
  ])}
  ${choice("Pilihan 1", "Menganjurkan pengajuan sertifikasi要介護", "is-wrong", [
    sentence("相手の意向を聞かないで、いきなり要介護認定を勧めると思わぬトラブルになります。", "Jika langsung menyarankan sertifikasi要介護 tanpa mendengar keinginan orangnya, bisa muncul masalah yang tidak terduga."),
    sentence("相手は困っていても介護保険を使いたくないかもしれません。", "Walaupun sedang kesulitan, orang tersebut mungkin tidak ingin memakai asuransi perawatan."),
    sentence("まずは、本人の意向を聞いてから申請するように心がけましょう。", "Pertama, dengarkan dulu keinginan orangnya sebelum mendorong pengajuan.")
  ])}
  ${choice("Pilihan 2", "Menganjurkan menjenguk teman", "is-wrong", [
    sentence("友人のお見舞いとAさんの今後の生活に対する不安は別の事です。", "Menjenguk teman dan kecemasan A tentang kehidupan ke depan adalah hal yang berbeda."),
    sentence("まずは、Aさんの思いや悩みを傾聴する姿勢で聞きましょう。", "Pertama, dengarkan perasaan dan kekhawatiran A dengan sikap empatik.")
  ])}
  ${choice("Pilihan 3", "Menganjurkan pemeriksaan lutut secara detail", "is-wrong", [
    sentence("膝の検査を受けたので、変形性膝関節症と診断されています。", "A sudah menjalani pemeriksaan lutut dan didiagnosis osteoartritis lutut."),
    sentence("それ以上の検査を望むのであれば精密検査もよいかもしれませんが、決めるのは担当医です。", "Jika A menginginkan pemeriksaan lanjutan, pemeriksaan detail mungkin bisa dipertimbangkan, tetapi yang menentukan adalah dokter."),
    sentence("問いに対する答えとして適切ではありません。", "Ini tidak tepat sebagai jawaban atas pertanyaan.")
  ])}
  ${choice("Pilihan 4", "Menanyakan keinginan aktivitas hobi lain", "is-wrong", [
    sentence("Aさんが不安に思うことは、膝の痛み以外にもあるはずです。", "Kecemasan A kemungkinan bukan hanya tentang nyeri lutut."),
    sentence("何に悩み、何が課題となるのか支援者としてアセスメントする力が必要になります。", "Sebagai pendukung, perlu mengasesmen apa yang membuat A khawatir dan apa masalahnya."),
    sentence("いきなり別の趣味に向けるより、まず生活への思いを聞きます。", "Daripada langsung mengarahkan ke hobi lain, dengarkan dulu perasaannya tentang kehidupan.")
  ])}
  ${choice("Pilihan 5", "Mendengarkan perasaan tentang kehidupan", "is-correct", [
    sentence("まずはAさんの悩みや思いを傾聴する姿勢が求められます。", "Yang pertama dibutuhkan adalah sikap mendengarkan kekhawatiran dan perasaan A."),
    sentence("その上で、どのような介護サービスを使うか考えましょう。", "Setelah itu, barulah pikirkan layanan perawatan seperti apa yang akan digunakan."),
    sentence("この選択肢が最も適切です。", "Pilihan ini paling tepat.")
  ])}
  `),

  "2024-002": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("自立とは、他者の支援をまったく受けないことだけを意味しません。", "Mandiri tidak berarti sama sekali tidak menerima bantuan orang lain."),
    sentence("福祉の視点では、支援を受けながらでも自分で選び、決定し、主体的に生活することも自立です。", "Dalam sudut pandang kesejahteraan, walaupun menerima bantuan, seseorang tetap mandiri jika dapat memilih, memutuskan, dan menjalani hidup secara aktif."),
    sentence("精神的自立は、生活の目標をもち、自分が主体となって物事を進めることです。", "Kemandirian mental berarti memiliki tujuan hidup dan menjalankan sesuatu dengan diri sendiri sebagai subjek.")
  ])}
  ${choice("Pilihan 1", "Mandiri berarti tidak menerima bantuan orang lain", "is-wrong", [
    sentence("自立＝他者の支援を受けても成り立ちます。", "Kemandirian tetap dapat terbentuk meskipun menerima bantuan orang lain."),
    sentence("自分が選んだ服を介護者の力を借りて着替えることも、自立と判断できます。", "Misalnya, memilih pakaian sendiri lalu dibantu caregiver untuk memakainya juga dapat dinilai sebagai kemandirian."),
    sentence("よって設問は誤りです。", "Karena itu, pernyataan ini salah.")
  ])}
  ${choice("Pilihan 2", "Kemandirian mental adalah punya tujuan hidup dan menjalankan sesuatu secara aktif", "is-correct", [
    sentence("記述の通りです。", "Pernyataan ini benar."),
    sentence("手足が動かず全介助になっても、自分の意志で決めたことは自立していると考えます。", "Walaupun tubuh tidak dapat bergerak dan membutuhkan bantuan penuh, keputusan yang dibuat berdasarkan kehendak sendiri tetap menunjukkan kemandirian."),
    sentence("本人が主体となることが大切です。", "Yang penting adalah orang tersebut menjadi subjek utama.")
  ])}
  ${choice("Pilihan 3", "Kemandirian sosial berarti bebas dari peran sosial", "is-wrong", [
    sentence("社会的自立は、社会の中で役割やつながりをもちながら生活することです。", "Kemandirian sosial berarti hidup dengan peran dan hubungan dalam masyarakat."),
    sentence("社会的な役割から離れることではありません。", "Bukan berarti menjauh dari peran sosial.")
  ])}
  ${choice("Pilihan 4", "Kemandirian fisik berarti mengurangi beban fisik caregiver", "is-wrong", [
    sentence("身体的自立は、本人が身体機能を使って生活動作を行うことに関係します。", "Kemandirian fisik berkaitan dengan orang tersebut memakai fungsi tubuhnya untuk aktivitas hidup."),
    sentence("介護者の負担軽減そのものを指す言葉ではありません。", "Ini bukan istilah yang berarti mengurangi beban caregiver.")
  ])}
  ${choice("Pilihan 5", "Kemandirian ekonomi berarti hidup tanpa ikut kegiatan ekonomi/sosial", "is-wrong", [
    sentence("経済的自立は、収入や資産などによって生活を成り立たせることです。", "Kemandirian ekonomi berarti dapat menopang kehidupan melalui pendapatan atau aset."),
    sentence("経済活動や社会活動に参加しないことではありません。", "Bukan berarti tidak ikut kegiatan ekonomi atau sosial.")
  ])}
  `),

  "2024-003": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("施設では、担当者だけでなくチーム全体で利用者の目標を共有することが大切です。", "Di fasilitas, penting agar tujuan pengguna dibagikan bukan hanya oleh penanggung jawab, tetapi oleh seluruh tim."),
    sentence("担当以外の職員もカンファレンスに参加することで、情報共有とチームのまとまりが高まります。", "Dengan melibatkan anggota selain penanggung jawab dalam conference, berbagi informasi dan kekompakan tim meningkat."),
    sentence("このようなチームのまとまりを集団凝集性といいます。", "Kekompakan tim seperti ini disebut kohesi kelompok.")
  ])}
  ${choice("Pilihan 1", "Manajemen memberi peringatan untuk membentuk norma kelompok", "is-wrong", [
    sentence("管理職が注意喚起しても、管理職の意見が反映された介護目標になる可能性があります。", "Jika manajemen hanya memberi peringatan, tujuan perawatan bisa lebih mencerminkan pendapat manajemen."),
    sentence("チーム全員で個別目標を共有する課題の解決には不十分です。", "Ini tidak cukup menyelesaikan masalah berbagi tujuan individual dalam tim.")
  ])}
  ${choice("Pilihan 2", "Mengutamakan pendapat staf berpengalaman dan mendorong konformitas", "is-wrong", [
    sentence("経験の長い職員の意見だけを優先すると、他の職員が意見を言いにくくなります。", "Jika hanya mengutamakan staf berpengalaman, staf lain bisa sulit menyampaikan pendapat."),
    sentence("利用者本位のよい介護目標につながりにくいです。", "Ini sulit mengarah pada tujuan perawatan yang baik dan berpusat pada pengguna.")
  ])}
  ${choice("Pilihan 3", "Mengadakan pertemuan santai dan memperkuat in-group bias", "is-wrong", [
    sentence("内集団バイアスは、自分たちの集団を過度に良く見たり外部を低く見たりする偏りです。", "In-group bias adalah kecenderungan menilai kelompok sendiri terlalu baik dan pihak luar lebih rendah."),
    sentence("強化すべきものではありません。", "Ini bukan sesuatu yang perlu diperkuat.")
  ])}
  ${choice("Pilihan 4", "Memakai tekanan kelompok untuk menyatukan ke pendapat mayoritas", "is-wrong", [
    sentence("集団圧力で多数派に合わせると、必要な意見が出にくくなります。", "Jika memakai tekanan kelompok agar mengikuti mayoritas, pendapat penting bisa tidak muncul."),
    sentence("個別支援の質を高める方法として不適切です。", "Ini tidak tepat untuk meningkatkan kualitas dukungan individual.")
  ])}
  ${choice("Pilihan 5", "Anggota selain penanggung jawab ikut conference dan meningkatkan kohesi kelompok", "is-correct", [
    sentence("担当以外のチームメンバーもカンファレンスに参加すると、利用者の目標を共有しやすくなります。", "Jika anggota tim selain penanggung jawab ikut conference, tujuan pengguna lebih mudah dibagikan."),
    sentence("チームで支援するための集団凝集性を高める取り組みとして適切です。", "Ini tepat sebagai upaya meningkatkan kohesi kelompok untuk dukungan tim.")
  ])}
  `),

  "2024-004": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("準言語とは、声の大きさ、話す速さ、抑揚、間の取り方など、言葉に付随する要素です。", "Paralanguage adalah unsur yang menyertai kata-kata, seperti volume suara, kecepatan bicara, intonasi, dan jeda."),
    sentence("Bさんは説明がわからず困っているため、聞き取りやすいように大きな声でゆっくり伝えることが適切です。", "Karena B tampak bingung dan tidak memahami penjelasan, menyampaikan dengan suara lebih besar dan perlahan adalah tepat."),
    sentence("強い口調や早口は、相手をさらに困惑させます。", "Nada keras atau bicara cepat justru membuat orang semakin bingung.")
  ])}
  ${choice("Pilihan 1", "Menyampaikan dengan nada kuat", "is-wrong", [
    sentence("強い口調で伝えても、利用者が困惑するだけです。", "Menyampaikan dengan nada kuat hanya akan membuat pengguna bingung."),
    sentence("相手に伝わるように工夫する必要があります。", "Perlu menyesuaikan cara bicara agar pesan tersampaikan.")
  ])}
  ${choice("Pilihan 2", "Menyampaikan tanpa intonasi", "is-wrong", [
    sentence("抑揚をつけない話し方は、重要な情報が伝わりにくくなることがあります。", "Bicara tanpa intonasi dapat membuat informasi penting sulit dipahami."),
    sentence("準言語を活用した対応としては不十分です。", "Ini kurang tepat sebagai pemanfaatan paralanguage.")
  ])}
  ${choice("Pilihan 3", "Menyampaikan dengan suara besar dan perlahan", "is-correct", [
    sentence("大きな声でゆっくり伝えることは、聞き取りにくさや理解しにくさに配慮した対応です。", "Menyampaikan dengan suara cukup besar dan perlahan adalah respons yang mempertimbangkan kesulitan mendengar atau memahami."),
    sentence("準言語を活用した対応として最も適切です。", "Ini paling tepat sebagai penggunaan paralanguage.")
  ])}
  ${choice("Pilihan 4", "Menyampaikan seperti mendesak", "is-wrong", [
    sentence("急かすように伝えると、Bさんの不安や混乱が強くなります。", "Mendesak B saat berbicara dapat meningkatkan kecemasan dan kebingungan."),
    sentence("介護場面では落ち着いた伝え方が必要です。", "Dalam situasi perawatan, cara bicara yang tenang diperlukan.")
  ])}
  ${choice("Pilihan 5", "Menyampaikan dengan cepat", "is-wrong", [
    sentence("早口では、内容を聞き取ったり理解したりすることが難しくなります。", "Bicara cepat membuat isi pesan lebih sulit didengar dan dipahami."),
    sentence("困っているBさんへの対応として不適切です。", "Ini tidak tepat untuk B yang sedang bingung.")
  ])}
  `),

  "2024-005": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("問題では、介護福祉職の精神的健康を守るための組織的マネジメントが問われています。", "Soal menanyakan manajemen organisasi untuk menjaga kesehatan mental care worker."),
    sentence("感染症流行時の緊急体制では、職員の疲労やストレスが高まり、燃え尽き症候群の危険があります。", "Dalam kondisi darurat saat infeksi menyebar, kelelahan dan stres staf meningkat sehingga risiko burnout muncul."),
    sentence("そのため、介護福祉職のバーンアウトを防止する取り組みが該当します。", "Karena itu, upaya mencegah burnout care worker adalah jawaban yang sesuai.")
  ])}
  ${choice("Pilihan 1", "Memperkuat pencegahan infeksi", "is-wrong", [
    sentence("感染防止対策は重要ですが、これは感染そのものへの対策です。", "Pencegahan infeksi penting, tetapi ini adalah tindakan terhadap infeksi itu sendiri."),
    sentence("精神的健康を守るマネジメントとしては中心ではありません。", "Ini bukan inti manajemen untuk menjaga kesehatan mental.")
  ])}
  ${choice("Pilihan 2", "Memperkuat kerja sama multiprofesi", "is-wrong", [
    sentence("多職種連携はケアの質を高めるために重要です。", "Kolaborasi multiprofesi penting untuk meningkatkan kualitas perawatan."),
    sentence("しかし問題の焦点は介護福祉職の精神的健康です。", "Namun fokus soal adalah kesehatan mental care worker.")
  ])}
  ${choice("Pilihan 3", "Mengontrol stres pengguna", "is-wrong", [
    sentence("利用者のストレス支援も大切です。", "Dukungan terhadap stres pengguna juga penting."),
    sentence("ただし、ここでは職員の精神的健康を守る組織的マネジメントが問われています。", "Tetapi di sini yang ditanyakan adalah manajemen organisasi untuk menjaga kesehatan mental staf.")
  ])}
  ${choice("Pilihan 4", "Mencegah burnout care worker", "is-correct", [
    sentence("燃え尽き症候群の防止は、介護福祉職の精神的健康を守る取り組みです。", "Mencegah burnout adalah upaya menjaga kesehatan mental care worker."),
    sentence("労務管理として最も適切です。", "Ini paling tepat sebagai manajemen ketenagakerjaan.")
  ])}
  ${choice("Pilihan 5", "Meninjau metode kunjungan keluarga pengguna", "is-wrong", [
    sentence("面会方法の見直しは感染対策や利用者家族への対応に関係します。", "Meninjau kunjungan keluarga berkaitan dengan pencegahan infeksi dan respons terhadap keluarga pengguna."),
    sentence("職員の精神的健康を守るマネジメントの中心ではありません。", "Ini bukan inti manajemen untuk menjaga kesehatan mental staf.")
  ])}
  `),

  "2024-006": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("指揮命令系統を把握するには、組織の役職や上下関係がわかる資料が必要です。", "Untuk memahami rantai komando, diperlukan dokumen yang menunjukkan jabatan dan hubungan hierarki organisasi."),
    sentence("そのために使うのが組織図です。", "Dokumen yang digunakan untuk itu adalah bagan organisasi."),
    sentence("勤務表や経営理念は別の目的で使われます。", "Jadwal kerja dan filosofi manajemen digunakan untuk tujuan lain.")
  ])}
  ${choice("Pilihan 1", "Bagan organisasi", "is-correct", [
    sentence("組織図には、部署、役職、指揮命令系統が示されます。", "Bagan organisasi menunjukkan departemen, jabatan, dan rantai komando."),
    sentence("全体の指揮命令系統を把握するために最も適切です。", "Ini paling tepat untuk memahami keseluruhan rantai komando.")
  ])}
  ${choice("Pilihan 2", "Jadwal kerja", "is-wrong", [
    sentence("勤務表は、職員の勤務日や時間を把握するためのものです。", "Jadwal kerja digunakan untuk mengetahui hari dan jam kerja staf."),
    sentence("指揮命令系統を示すものではありません。", "Ini bukan dokumen yang menunjukkan rantai komando.")
  ])}
  ${choice("Pilihan 3", "Filosofi manajemen", "is-wrong", [
    sentence("経営理念は、施設運営の基本的な考え方を示すものです。", "Filosofi manajemen menunjukkan prinsip dasar operasional fasilitas."),
    sentence("誰が誰に指示するかを把握する資料ではありません。", "Ini bukan dokumen untuk memahami siapa memberi instruksi kepada siapa.")
  ])}
  ${choice("Pilihan 4", "Sejarah fasilitas", "is-wrong", [
    sentence("施設の歴史は、施設の歩みを知る情報です。", "Sejarah fasilitas adalah informasi tentang perjalanan fasilitas."),
    sentence("指揮命令系統の把握には直接関係しません。", "Ini tidak berkaitan langsung dengan pemahaman rantai komando.")
  ])}
  ${choice("Pilihan 5", "Jumlah pemegang kualifikasi", "is-wrong", [
    sentence("資格保有者数は、職員配置や加算などに関係する情報です。", "Jumlah pemegang kualifikasi berkaitan dengan penempatan staf atau tambahan remunerasi/insentif sistem."),
    sentence("指揮命令系統を把握する資料ではありません。", "Ini bukan dokumen untuk memahami rantai komando.")
  ])}
  `),

  "2024-007": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("セルフヘルプグループは、共通の悩みや問題をもつ人や家族が自ら運営するグループです。", "Self-help group adalah kelompok yang dijalankan sendiri oleh orang atau keluarga yang memiliki masalah/kekhawatiran serupa."),
    sentence("断酒会は、飲酒問題を抱える人が互いに支え合う代表的なセルフヘルプグループです。", "Kelompok berhenti minum alkohol adalah contoh khas self-help group tempat orang dengan masalah alkohol saling mendukung."),
    sentence("専門職が一方的に支援する場ではなく、当事者同士の支え合いが特徴です。", "Ciri utamanya bukan bantuan sepihak dari profesional, tetapi saling dukung antar pihak yang mengalami.")
  ])}
  ${choice("Pilihan 1", "Kelompok berhenti minum alkohol", "is-correct", [
    sentence("断酒会はセルフヘルプグループの具体例です。", "Kelompok berhenti minum alkohol adalah contoh self-help group."),
    sentence("入会することで飲酒行為との関わりを見直す契機になります。", "Dengan ikut kelompok ini, orang dapat meninjau kembali hubungannya dengan kebiasaan minum alkohol.")
  ])}
  ${choice("Pilihan 2", "Kegiatan kontribusi sosial fasilitas", "is-wrong", [
    sentence("施設の社会貢献活動は、施設や法人が地域に対して行う活動です。", "Kegiatan kontribusi sosial fasilitas adalah kegiatan fasilitas atau badan hukum untuk masyarakat."),
    sentence("当事者が共通課題で支え合うセルフヘルプグループではありません。", "Ini bukan self-help group tempat pihak yang mengalami masalah serupa saling mendukung.")
  ])}
  ${choice("Pilihan 3", "Operasional kantin anak", "is-wrong", [
    sentence("子ども食堂は地域の子どもや家庭を支える活動です。", "Kantin anak adalah kegiatan yang mendukung anak dan keluarga di komunitas."),
    sentence("セルフヘルプグループの代表例ではありません。", "Ini bukan contoh khas self-help group.")
  ])}
  ${choice("Pilihan 4", "Volunteer mendengarkan", "is-wrong", [
    sentence("傾聴ボランティアは、話を聴く支援活動です。", "Volunteer mendengarkan adalah kegiatan dukungan dengan mendengarkan cerita."),
    sentence("当事者同士が自主的に運営するグループとは異なります。", "Ini berbeda dari kelompok yang dijalankan mandiri oleh pihak yang mengalami.")
  ])}
  ${choice("Pilihan 5", "Perkumpulan lingkungan", "is-wrong", [
    sentence("町内会は地域住民の自治組織です。", "Perkumpulan lingkungan adalah organisasi warga setempat."),
    sentence("共通の悩みをもつ当事者の自助グループではありません。", "Ini bukan kelompok swadaya pihak yang memiliki masalah serupa.")
  ])}
  `),

  "2024-008": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("NPO法人は、特定非営利活動促進法に基づく法人です。", "Badan hukum NPO didasarkan pada Undang-Undang Promosi Kegiatan Non-Profit Tertentu."),
    sentence("活動分野としては、保健、医療又は福祉の増進を図る活動が多いです。", "Bidang kegiatan yang banyak adalah kegiatan untuk meningkatkan kesehatan, medis, atau kesejahteraan."),
    sentence("非営利とは、利益を構成員に分配しないという意味で、収益活動がすべて禁止という意味ではありません。", "Non-profit berarti laba tidak dibagikan kepada anggota, bukan berarti semua kegiatan menghasilkan pendapatan dilarang.")
  ])}
  ${choice("Pilihan 1", "Didirikan berdasarkan Social Welfare Act", "is-wrong", [
    sentence("NPO法人は社会福祉法ではなく、特定非営利活動促進法に基づきます。", "NPO bukan berdasarkan Social Welfare Act, tetapi berdasarkan UU Promosi Kegiatan Non-Profit Tertentu.")
  ])}
  ${choice("Pilihan 2", "Disertifikasi oleh pemerintah kota", "is-wrong", [
    sentence("NPO法人の認証は所轄庁が行います。", "Sertifikasi badan hukum NPO dilakukan oleh otoritas yurisdiksi."),
    sentence("市町村が一律に認証するという説明は適切ではありません。", "Tidak tepat mengatakan selalu disertifikasi oleh pemerintah kota.")
  ])}
  ${choice("Pilihan 3", "Kegiatan kesehatan, medis, atau kesejahteraan paling banyak", "is-correct", [
    sentence("保健、医療又は福祉の増進を図る活動は、NPO法人の活動分野の中でも多い分野です。", "Kegiatan peningkatan kesehatan, medis, atau kesejahteraan termasuk bidang yang banyak pada badan hukum NPO."),
    sentence("この記述が最も適切です。", "Pernyataan ini paling tepat.")
  ])}
  ${choice("Pilihan 4", "Kegiatan profit dilarang", "is-wrong", [
    sentence("NPO法人は収益活動を行うことができます。", "NPO dapat melakukan kegiatan yang menghasilkan pendapatan."),
    sentence("ただし、利益を構成員に分配することを目的にしません。", "Namun tujuannya bukan membagikan laba kepada anggota.")
  ])}
  ${choice("Pilihan 5", "Ada organisasi yang tujuan utamanya kegiatan agama", "is-wrong", [
    sentence("宗教活動を主たる目的とする団体は、NPO法人としては認められません。", "Organisasi yang tujuan utamanya kegiatan agama tidak diakui sebagai badan hukum NPO."),
    sentence("政治活動や宗教活動を主目的とすることはできません。", "Kegiatan politik atau agama tidak boleh menjadi tujuan utama.")
  ])}
  `),

  "2024-009": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("セツルメントは、19世紀後半に始まった地域福祉の原点とされる活動です。", "Settlement adalah kegiatan yang dimulai pada akhir abad ke-19 dan dianggap sebagai asal mula kesejahteraan komunitas."),
    sentence("貧困地域に住み込み、実態調査をしながら、教育や生活援助を行いました。", "Pelakunya tinggal di daerah miskin, melakukan survei kondisi nyata, sambil memberi pendidikan dan bantuan kehidupan."),
    sentence("設問の説明に最も合うのはセツルメントです。", "Yang paling sesuai dengan penjelasan soal adalah settlement.")
  ])}
  ${choice("Pilihan 1", "WHO", "is-wrong", [
    sentence("WHOは1948年に設立された国際連合の専門機関です。", "WHO adalah badan khusus PBB yang didirikan pada 1948."),
    sentence("19世紀後半の貧困地域での住み込み活動ではありません。", "Ini bukan kegiatan tinggal di daerah miskin pada akhir abad ke-19.")
  ])}
  ${choice("Pilihan 2", "Kantor kesejahteraan", "is-wrong", [
    sentence("福祉事務所は生活保護などの相談や申請を扱う行政機関です。", "Kantor kesejahteraan adalah lembaga administrasi yang menangani konsultasi dan pengajuan bantuan hidup."),
    sentence("セツルメント活動とは異なります。", "Ini berbeda dari kegiatan settlement.")
  ])}
  ${choice("Pilihan 3", "Pusat dukungan komprehensif komunitas", "is-wrong", [
    sentence("地域包括支援センターは高齢者の総合相談や支援を行う機関です。", "Pusat dukungan komprehensif komunitas memberikan konsultasi dan dukungan komprehensif untuk lansia."),
    sentence("19世紀後半に始まった活動ではありません。", "Ini bukan kegiatan yang dimulai pada akhir abad ke-19.")
  ])}
  ${choice("Pilihan 4", "Koperasi konsumen", "is-wrong", [
    sentence("生活協同組合は、組合員の生活向上を目的とする協同組織です。", "Koperasi konsumen adalah organisasi koperasi untuk meningkatkan kehidupan anggotanya."),
    sentence("貧困地域に住み込んで援助した活動ではありません。", "Ini bukan kegiatan tinggal di daerah miskin dan memberi bantuan.")
  ])}
  ${choice("Pilihan 5", "Settlement", "is-correct", [
    sentence("セツルメントは、貧困地域に住み込んで調査、教育、生活援助を行った活動です。", "Settlement adalah kegiatan tinggal di daerah miskin untuk melakukan survei, pendidikan, dan bantuan kehidupan."),
    sentence("地域福祉の歴史で重要な用語です。", "Ini istilah penting dalam sejarah kesejahteraan komunitas.")
  ])}
  `),

  "2024-010": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("社会福祉基礎構造改革は、2000年（平成12年）ごろに進められた社会福祉制度の大きな改革です。", "Reformasi struktur dasar kesejahteraan sosial adalah reformasi besar sistem kesejahteraan sosial sekitar tahun 2000."),
    sentence("措置制度から利用者が選んで契約する制度へ移行する流れが重要です。", "Poin pentingnya adalah peralihan dari sistem措置 ke sistem kontrak yang dipilih oleh pengguna."),
    sentence("判断能力が不十分な人を支える地域福祉権利擁護事業も創設されました。", "Program advokasi hak kesejahteraan komunitas untuk mendukung orang dengan kemampuan mengambil keputusan yang tidak memadai juga dibentuk.")
  ])}
  ${choice("Pilihan 1", "Social Welfare Act diubah menjadi Social Welfare Service Act", "is-wrong", [
    sentence("実際には、社会福祉事業法が社会福祉法へ改正されました。", "Yang benar adalah Social Welfare Service Act diubah menjadi Social Welfare Act."),
    sentence("選択肢は逆の説明です。", "Pilihan ini menjelaskan kebalikannya.")
  ])}
  ${choice("Pilihan 2", "Dari sistem kontrak menjadi sistem措置", "is-wrong", [
    sentence("社会福祉基礎構造改革では、措置制度から契約制度へ変更されました。", "Dalam reformasi ini, sistem berubah dari措置 ke sistem kontrak."),
    sentence("選択肢は逆です。", "Pilihan ini terbalik.")
  ])}
  ${choice("Pilihan 3", "Penyedia layanan dibatasi hanya badan sosial welfare", "is-wrong", [
    sentence("改革では、多様な事業者の参入が進められました。", "Reformasi mendorong masuknya berbagai penyedia layanan."),
    sentence("社会福祉法人に限定されたわけではありません。", "Tidak dibatasi hanya badan hukum kesejahteraan sosial.")
  ])}
  ${choice("Pilihan 4", "Reformasi bidang disabilitas ditunda", "is-wrong", [
    sentence("障害福祉分野でも制度改正が進められました。", "Reformasi sistem juga berjalan di bidang kesejahteraan disabilitas."),
    sentence("見送られたという説明は適切ではありません。", "Tidak tepat mengatakan reformasi ditunda.")
  ])}
  ${choice("Pilihan 5", "Dibentuk program advokasi hak kesejahteraan komunitas", "is-correct", [
    sentence("判断能力が不十分な人に対する地域福祉権利擁護事業が創設されました。", "Program advokasi hak kesejahteraan komunitas untuk orang dengan kemampuan menilai yang tidak memadai dibentuk."),
    sentence("社会福祉基礎構造改革に関する記述として適切です。", "Ini tepat sebagai pernyataan tentang reformasi struktur dasar kesejahteraan sosial.")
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
console.log(`Updated ${updated} manual 2024 explanations.`);
