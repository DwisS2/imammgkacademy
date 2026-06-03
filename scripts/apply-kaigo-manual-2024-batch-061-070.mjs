import fs from "node:fs";

const filePath = "lib/kaigofukushi/imported-questions-kakomonn.json";

function originalExplanation(html) {
  const match = html.match(/<details class="kaigo-id-original">[\s\S]*?<summary>[\s\S]*?<\/summary>([\s\S]*?)<\/details>/);
  return match ? match[1].trim() : html;
}

function escapeHtml(value) {
  return String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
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
  "2024-061": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("痰の吸引では、実施前に吸引器が正しく作動するかを確認します。", "Pada suction dahak, sebelum tindakan perlu memastikan alat suction bekerja dengan benar."),
    sentence("吸引は陰圧によって痰を吸い出す仕組みです。", "Suction bekerja dengan tekanan negatif untuk menarik dahak keluar."),
    sentence("そのため、吸引器が陰圧になることを確認するのが最も適切です。", "Karena itu, memastikan alat menghasilkan tekanan negatif adalah yang paling tepat.")
  ])}
  ${choice("Pilihan 1", "吸引器の陰圧を確認する", "is-correct", [
    sentence("陰圧とは、内部の圧を低くして吸い込む力をつくることです。", "Tekanan negatif berarti membuat tekanan di dalam alat lebih rendah agar muncul daya hisap."),
    sentence("吸引器が陰圧にならなければ、痰を吸引できません。", "Jika alat tidak menghasilkan tekanan negatif, dahak tidak dapat disuction."),
    sentence("この選択肢が正解です。", "Pilihan ini adalah jawaban benar.")
  ])}
  ${choice("Pilihan 2", "吸引びんは滅菌したもの", "is-wrong", [
    sentence("吸引びんは、定期的に洗浄・交換します。", "Botol suction dibersihkan dan diganti secara berkala."),
    sentence("準備時に必ず滅菌したものを用意するという説明は適切ではありません。", "Tidak tepat menyatakan bahwa harus selalu menyiapkan botol yang sudah disterilkan.")
  ])}
  ${choice("Pilihan 3", "チューブサイズは痰の量で決める", "is-wrong", [
    sentence("吸引チューブのサイズは、医師の指示や利用者の体格、吸引部位に合わせます。", "Ukuran tube suction disesuaikan dengan instruksi dokter, ukuran tubuh pengguna, dan lokasi suction."),
    sentence("痰の量だけで決めるものではありません。", "Tidak ditentukan hanya dari jumlah dahak.")
  ])}
  ${choice("Pilihan 4", "洗浄水に消毒薬を入れる", "is-wrong", [
    sentence("洗浄には、水道水や滅菌精製水などを使います。", "Untuk membilas digunakan air keran atau air steril yang dimurnikan, sesuai prosedur."),
    sentence("決められた消毒薬を入れておくという説明は適切ではありません。", "Tidak tepat menyatakan bahwa air bilas harus diberi disinfektan.")
  ])}
  ${choice("Pilihan 5", "清浄綿を次亜塩素酸ナトリウムに浸す", "is-wrong", [
    sentence("清浄綿は、用途に応じた清拭のために使います。", "Kapas pembersih digunakan untuk pembersihan sesuai tujuan."),
    sentence("次亜塩素酸ナトリウムに浸して準備するものではありません。", "Bukan disiapkan dengan direndam dalam natrium hipoklorit.")
  ])}
  `),

  "2024-062": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("経管栄養では、注入速度、温度、濃度、姿勢などによってトラブルが起こります。", "Pada nutrisi enteral, masalah dapat terjadi karena kecepatan pemberian, suhu, konsentrasi, dan posisi tubuh."),
    sentence("注入速度が速すぎると、胃に負担がかかり、嘔吐を起こす可能性があります。", "Jika pemberian terlalu cepat, lambung terbebani dan dapat terjadi muntah."),
    sentence("誤嚥を防ぐためにも、注入速度には注意が必要です。", "Kecepatan pemberian harus diperhatikan untuk mencegah aspirasi.")
  ])}
  ${choice("Pilihan 1", "誤挿入で下痢", "is-wrong", [
    sentence("チューブの誤挿入では、食道や胃を傷つける、気道に入るなどの危険があります。", "Salah memasukkan tube dapat melukai esofagus atau lambung, atau masuk ke jalan napas."),
    sentence("主に下痢を起こす説明としては適切ではありません。", "Tidak tepat menjelaskan ini terutama menyebabkan diare.")
  ])}
  ${choice("Pilihan 2", "注入速度が速いと嘔吐", "is-correct", [
    sentence("栄養剤を速く注入しすぎると、胃が急に膨らみ嘔吐しやすくなります。", "Jika nutrisi diberikan terlalu cepat, lambung dapat cepat penuh dan muntah lebih mudah terjadi."),
    sentence("嘔吐は誤嚥につながる危険もあります。", "Muntah juga dapat berisiko menyebabkan aspirasi."),
    sentence("この選択肢が正解です。", "Pilihan ini adalah jawaban benar.")
  ])}
  ${choice("Pilihan 3", "温度調整不良で脱水", "is-wrong", [
    sentence("注入物が冷たすぎるなど温度が不適切な場合、下痢や腹部不快感につながることがあります。", "Jika suhu nutrisi tidak tepat, misalnya terlalu dingin, dapat menyebabkan diare atau rasa tidak nyaman di perut."),
    sentence("脱水を直接起こす説明としては適切ではありません。", "Ini tidak tepat sebagai penyebab langsung dehidrasi.")
  ])}
  ${choice("Pilihan 4", "濃度間違いで感染", "is-wrong", [
    sentence("栄養剤の濃度が高すぎると、下痢などの原因になります。", "Jika konsentrasi nutrisi terlalu tinggi, dapat menyebabkan diare."),
    sentence("感染を起こす原因としては、衛生管理不良などを考えます。", "Infeksi lebih dipikirkan akibat kebersihan yang buruk dan sejenisnya.")
  ])}
  ${choice("Pilihan 5", "姿勢不良で便秘", "is-wrong", [
    sentence("注入中の姿勢が悪いと、逆流や嘔吐、誤嚥の危険があります。", "Posisi tubuh yang buruk saat pemberian dapat menyebabkan refluks, muntah, atau aspirasi."),
    sentence("便秘を起こすという説明は適切ではありません。", "Tidak tepat menjelaskannya sebagai penyebab konstipasi.")
  ])}
  `),

  "2024-063": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("Eさんは胃ろうによる経管栄養中に、お腹が張ってきたと訴えています。", "E mengeluh perut terasa kembung saat pemberian nutrisi melalui gastrostomi."),
    sentence("意識や顔色に変化はなく、腹痛や嘔気もありません。", "Tidak ada perubahan kesadaran atau warna wajah, dan tidak ada nyeri perut atau mual."),
    sentence("まずは腹部が圧迫されていないか、姿勢や衣類などを確認します。", "Langkah pertama adalah memastikan perut tidak tertekan, termasuk posisi tubuh dan pakaian."),
    sentence("そのうえで、必要に応じて看護職員に相談します。", "Setelah itu, jika perlu konsultasikan dengan perawat.")
  ])}
  ${choice("Pilihan 1", "嘔吐していないので様子を見る", "is-wrong", [
    sentence("嘔吐していなくても、お腹が張るという訴えは確認が必要です。", "Walaupun tidak muntah, keluhan perut kembung tetap perlu diperiksa."),
    sentence("そのまま何もしないで様子を見るのは適切ではありません。", "Tidak tepat hanya menunggu tanpa melakukan pemeriksaan.")
  ])}
  ${choice("Pilihan 2", "仰臥位にする", "is-wrong", [
    sentence("経管栄養中に仰臥位にすると、逆流や嘔吐、誤嚥の危険があります。", "Jika dibuat telentang saat nutrisi enteral, risiko refluks, muntah, dan aspirasi meningkat."),
    sentence("この対応は適切ではありません。", "Tindakan ini tidak tepat.")
  ])}
  ${choice("Pilihan 3", "腹部圧迫を確認する", "is-correct", [
    sentence("腹部が圧迫されていると、お腹の張りや不快感につながります。", "Jika perut tertekan, dapat muncul kembung atau rasa tidak nyaman."),
    sentence("まず姿勢、衣類、ベルト、チューブの状態などを確認します。", "Pertama periksa posisi, pakaian, sabuk, dan kondisi tube."),
    sentence("この選択肢が最も適切です。", "Pilihan ini paling tepat.")
  ])}
  ${choice("Pilihan 4", "注入速度を速める", "is-wrong", [
    sentence("注入速度を速めると、嘔吐や下痢などの原因になります。", "Mempercepat pemberian dapat menyebabkan muntah atau diare."),
    sentence("お腹が張っているときに速めるのは不適切です。", "Tidak tepat mempercepat saat perut terasa kembung.")
  ])}
  ${choice("Pilihan 5", "注入を終了する", "is-wrong", [
    sentence("異常が強い場合は中止して看護職に報告する必要があります。", "Jika kelainan berat, pemberian perlu dihentikan dan dilaporkan ke perawat."),
    sentence("しかし、この場面ではまず腹部圧迫など確認できる点を確認します。", "Namun pada situasi ini, pertama periksa hal yang dapat dicek seperti tekanan pada perut.")
  ])}
  `),

  "2024-064": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("介護を取り巻く状況では、家族構成の変化と介護の社会化が重要です。", "Dalam situasi seputar介護, perubahan struktur keluarga dan sosialisasi介護 adalah hal penting."),
    sentence("核家族化、少子高齢化、単独世帯や夫婦のみ世帯の増加により、家族だけで介護を担うことが難しくなりました。", "Karena keluarga inti, penuaan penduduk, dan meningkatnya rumah tangga tunggal atau pasangan saja, keluarga semakin sulit menanggung介護 sendiri."),
    sentence("そのため、家族が担っていた介護を社会全体で支える必要が生じました。", "Karena itu, perawatan yang dulu ditanggung keluarga perlu didukung oleh masyarakat secara luas.")
  ])}
  ${choice("Pilihan 1", "ダブルケアは夫婦の子育て協力", "is-wrong", [
    sentence("ダブルケアとは、育児と親や親族の介護が同時期に重なる状態です。", "Double care adalah kondisi ketika pengasuhan anak dan perawatan orang tua atau kerabat terjadi pada periode yang sama."),
    sentence("夫婦が助け合って子育てすることではありません。", "Bukan berarti pasangan suami istri saling membantu membesarkan anak.")
  ])}
  ${choice("Pilihan 2", "認定者数は減少している", "is-wrong", [
    sentence("要介護・要支援の認定者数は、高齢化に伴って増加してきました。", "Jumlah orang tersertifikasi要介護・要支援 meningkat seiring penuaan penduduk."),
    sentence("年々減少しているという説明は誤りです。", "Pernyataan bahwa jumlahnya menurun dari tahun ke tahun salah.")
  ])}
  ${choice("Pilihan 3", "家制度は地域包括ケアで廃止", "is-wrong", [
    sentence("家制度は、戦後の日本国憲法施行と民法改正によって廃止されました。", "Sistem keluarga ie dihapus setelah berlakunya Konstitusi Jepang pascaperang dan revisi hukum perdata."),
    sentence("地域包括ケアシステムによって廃止されたものではありません。", "Bukan dihapus oleh sistem perawatan komunitas terpadu.")
  ])}
  ${choice("Pilihan 4", "三世代世帯は増加", "is-wrong", [
    sentence("高齢者のいる世帯では、三世代世帯は減少してきました。", "Pada rumah tangga yang memiliki lansia, rumah tangga tiga generasi menurun."),
    sentence("一方で、単独世帯や夫婦のみ世帯が増えています。", "Sebaliknya, rumah tangga tunggal dan pasangan saja meningkat.")
  ])}
  ${choice("Pilihan 5", "家族介護を社会で代替する必要", "is-correct", [
    sentence("家族機能の変化により、家族だけで介護を担うことが難しくなりました。", "Perubahan fungsi keluarga membuat介護 sulit ditanggung hanya oleh keluarga."),
    sentence("介護を社会全体で支える『介護の社会化』が求められるようになりました。", "Muncul kebutuhan untuk 'sosialisasi介護', yaitu mendukung perawatan oleh masyarakat secara luas."),
    sentence("この選択肢が正解です。", "Pilihan ini adalah jawaban benar.")
  ])}
  `),

  "2024-065": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("介護福祉士は名称独占資格であり、介護の専門職です。", "介護福祉士 adalah kualifikasi profesi介護 dengan perlindungan nama profesi."),
    sentence("介護福祉士には、信用失墜行為の禁止、秘密保持義務などがあります。", "介護福祉士 memiliki kewajiban seperti larangan tindakan yang merusak kepercayaan dan kewajiban menjaga rahasia."),
    sentence("社会福祉士及び介護福祉士法では、信用を傷つける行為が禁止されています。", "Dalam Undang-Undang Pekerja Sosial dan介護福祉士, tindakan yang merusak kepercayaan terhadap profesi dilarang.")
  ])}
  ${choice("Pilihan 1", "療養上の世話・診療の補助", "is-wrong", [
    sentence("傷病者への療養上の世話や診療の補助を業とするのは看護師です。", "Perawatan療養 dan bantuan tindakan medis bagi orang sakit adalah bidang perawat."),
    sentence("介護福祉士の定義ではありません。", "Ini bukan definisi介護福祉士.")
  ])}
  ${choice("Pilihan 2", "喀痰吸引は市町村に申請", "is-wrong", [
    sentence("喀痰吸引等に関する登録や申請は、都道府県が関係します。", "Registrasi atau permohonan terkait suction dahak berkaitan dengan prefektur."),
    sentence("市町村窓口に申請するという説明は適切ではありません。", "Pernyataan bahwa mengajukan ke loket市町村 tidak tepat.")
  ])}
  ${choice("Pilihan 3", "業務独占資格", "is-wrong", [
    sentence("業務独占資格は、その資格がないと業務を行えない資格です。", "Kualifikasi monopoli pekerjaan berarti hanya pemilik kualifikasi yang boleh melakukan pekerjaan itu."),
    sentence("介護福祉士は、名称を使うことが守られる名称独占資格です。", "介護福祉士 adalah kualifikasi monopoli nama, yaitu gelarnya dilindungi.")
  ])}
  ${choice("Pilihan 4", "5年ごとの更新研修", "is-wrong", [
    sentence("介護福祉士資格は、一度取得すると定期更新は必要ありません。", "Kualifikasi介護福祉士 tidak memerlukan pembaruan berkala setelah diperoleh."),
    sentence("5年ごとに研修を受けて更新する制度ではありません。", "Tidak ada sistem pembaruan dengan pelatihan setiap lima tahun.")
  ])}
  ${choice("Pilihan 5", "信用を傷つける行為は禁止", "is-correct", [
    sentence("介護福祉士は、信用を傷つけるような行為をしてはいけません。", "介護福祉士 tidak boleh melakukan tindakan yang merusak kepercayaan terhadap profesi."),
    sentence("これは信用失墜行為の禁止として法律に定められています。", "Hal ini ditetapkan dalam hukum sebagai larangan tindakan yang menjatuhkan kepercayaan."),
    sentence("この選択肢が正解です。", "Pilihan ini adalah jawaban benar.")
  ])}
  `),

  "2024-066": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("介護施設では、利用者の氏名、記録、音声、映像など、個人が識別できる情報を適切に管理する必要があります。", "Di fasilitas介護, informasi yang dapat mengidentifikasi pengguna seperti nama, catatan, suara, dan video harus dikelola dengan tepat."),
    sentence("個人情報保護には、職員の意識向上と継続的な教育が欠かせません。", "Perlindungan data pribadi membutuhkan peningkatan kesadaran staf dan pendidikan berkelanjutan."),
    sentence("定期的な研修会の開催は適切な対応です。", "Mengadakan pelatihan berkala adalah tindakan yang tepat.")
  ])}
  ${choice("Pilihan 1", "パスワード共有", "is-wrong", [
    sentence("パスワードを共有すると、誰が情報を見たのか管理しにくくなります。", "Jika password dibagi, sulit mengelola siapa yang mengakses informasi."),
    sentence("職員は業務に必要な範囲の情報だけを適切に閲覧すべきです。", "Staf hanya boleh mengakses informasi yang diperlukan untuk pekerjaannya.")
  ])}
  ${choice("Pilihan 2", "書類をそのまま捨てる", "is-wrong", [
    sentence("個人情報が書かれた書類は、そのまま捨ててはいけません。", "Dokumen berisi data pribadi tidak boleh dibuang begitu saja."),
    sentence("シュレッダーなどで個人が識別できない形にして破棄します。", "Dokumen harus dihancurkan, misalnya dengan shredder, agar individu tidak dapat dikenali.")
  ])}
  ${choice("Pilihan 3", "研修会を定期開催", "is-correct", [
    sentence("介護福祉職は日常的に個人情報を扱います。", "Petugas介護 sehari-hari menangani data pribadi."),
    sentence("定期的に研修を行い、職員の理解と意識を高めることが大切です。", "Penting mengadakan pelatihan berkala untuk meningkatkan pemahaman dan kesadaran staf."),
    sentence("この選択肢が正解です。", "Pilihan ini adalah jawaban benar.")
  ])}
  ${choice("Pilihan 4", "守秘義務は退職時だけ提示", "is-wrong", [
    sentence("守秘義務は、採用時から職員に明確に示す必要があります。", "Kewajiban menjaga rahasia harus dijelaskan jelas kepada staf sejak perekrutan."),
    sentence("退職時だけ書面で示せばよいわけではありません。", "Tidak cukup hanya menjelaskannya secara tertulis saat pensiun/keluar kerja.")
  ])}
  ${choice("Pilihan 5", "音声情報を同意なく使用", "is-wrong", [
    sentence("音声情報も、個人を識別できる場合は個人情報に当たります。", "Informasi suara juga termasuk data pribadi bila dapat mengidentifikasi individu."),
    sentence("同意を得ずに使用することは適切ではありません。", "Tidak tepat menggunakannya tanpa persetujuan.")
  ])}
  `),

  "2024-067": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("個別性を踏まえた介護では、その人の生活歴、生活習慣、価値観を理解することが大切です。", "Dalam perawatan yang menghormati individualitas, penting memahami riwayat hidup, kebiasaan, dan nilai orang tersebut."),
    sentence("生活習慣は、その人がどのような環境で生活してきたかと深く関係します。", "Kebiasaan hidup sangat berkaitan dengan lingkungan tempat orang itu menjalani hidupnya."),
    sentence("そのため、生活してきた環境から生活習慣を理解することが適切です。", "Karena itu, memahami kebiasaan hidup dari lingkungan kehidupannya adalah tepat.")
  ])}
  ${choice("Pilihan 1", "その人らしさを障害特性で判断", "is-wrong", [
    sentence("障害特性は大切な情報ですが、その人らしさのすべてではありません。", "Karakteristik disabilitas adalah informasi penting, tetapi bukan seluruh jati diri seseorang."),
    sentence("生活歴や価値観も含めて理解する必要があります。", "Perlu memahami juga riwayat hidup dan nilai-nilainya.")
  ])}
  ${choice("Pilihan 2", "生活習慣を環境から理解", "is-correct", [
    sentence("生活習慣は、育った環境、仕事、家族、地域、文化などの影響を受けます。", "Kebiasaan hidup dipengaruhi oleh lingkungan tumbuh, pekerjaan, keluarga, daerah, dan budaya."),
    sentence("その人の環境を知ることは、個別ケアにつながります。", "Mengetahui lingkungan hidupnya membantu memberi perawatan individual."),
    sentence("この選択肢が正解です。", "Pilihan ini adalah jawaban benar.")
  ])}
  ${choice("Pilihan 3", "生活歴は成人期以降だけ", "is-wrong", [
    sentence("生活歴は、出生から現在までの生活の歴史です。", "Riwayat hidup adalah sejarah kehidupan sejak lahir sampai sekarang."),
    sentence("成人期以降だけに限るものではありません。", "Tidak terbatas hanya sejak masa dewasa.")
  ])}
  ${choice("Pilihan 4", "生活様式を家族と同一にする", "is-wrong", [
    sentence("同じ家族でも、生活様式や好みは一人ひとり異なります。", "Walaupun satu keluarga, gaya hidup dan preferensi tiap orang berbeda."),
    sentence("家族と同じにそろえることが個別ケアではありません。", "Menyamakan dengan keluarga bukanlah perawatan individual.")
  ])}
  ${choice("Pilihan 5", "衣服を施設方針で統一", "is-wrong", [
    sentence("衣服には、その人の好みやその人らしさが表れます。", "Pakaian mencerminkan selera dan jati diri seseorang."),
    sentence("施設の方針で一律に統一するのは、個別性を尊重した対応ではありません。", "Menyeragamkan berdasarkan kebijakan fasilitas tidak menghormati individualitas.")
  ])}
  `),

  "2024-068": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("長女は母親を心配し、部活動を諦めて早く帰宅しています。", "Anak perempuan A khawatir pada ibunya, sampai mengorbankan klub sekolah dan cepat pulang."),
    sentence("さらに、状況を分かってくれる人がいないと涙を流しています。", "Ia juga menangis karena merasa tidak ada yang memahami situasinya."),
    sentence("この場合は、同じような経験をしている人と交流でき、悩みを共有できる場の情報提供が適切です。", "Dalam situasi ini, tepat memberi informasi tentang tempat untuk bertemu orang dengan pengalaman serupa dan berbagi masalah.")
  ])}
  ${choice("Pilihan 1", "掃除や洗濯を教える", "is-wrong", [
    sentence("長女の困りごとは、家事技術が分からないことではありません。", "Masalah anak perempuan bukan karena tidak tahu cara membersihkan atau mencuci."),
    sentence("相談できる相手がいないことが中心です。", "Inti masalahnya adalah tidak ada orang untuk berkonsultasi dan berbagi.")
  ])}
  ${choice("Pilihan 2", "家族でもっと頑張るよう励ます", "is-wrong", [
    sentence("家族はすでに大きな負担を抱えている可能性があります。", "Keluarga kemungkinan sudah menanggung beban besar."),
    sentence("さらに頑張るよう励ますだけでは、負担を増やすことになりかねません。", "Hanya menyemangati agar lebih berusaha dapat menambah beban.")
  ])}
  ${choice("Pilihan 3", "同じ体験の人と交流できる場を伝える", "is-correct", [
    sentence("同じような体験をしている人と話すことで、孤立感が軽くなることがあります。", "Berbicara dengan orang yang mengalami hal serupa dapat mengurangi rasa terisolasi."),
    sentence("家族会、介護者の集い、認知症カフェなどが考えられます。", "Contohnya family support group, pertemuan caregiver, atau dementia cafe."),
    sentence("この選択肢が最も適切です。", "Pilihan ini paling tepat.")
  ])}
  ${choice("Pilihan 4", "介護老人福祉施設入所を勧める", "is-wrong", [
    sentence("Aさんは家族と過ごすことを希望しています。", "A ingin menghabiskan waktu bersama keluarganya."),
    sentence("家族も入所を希望しているとは書かれていません。", "Tidak disebutkan keluarga menginginkan masuk fasilitas."),
    sentence("すぐに入所を勧めるのは適切ではありません。", "Tidak tepat langsung menyarankan masuk fasilitas.")
  ])}
  ${choice("Pilihan 5", "サービス変更を提案する", "is-wrong", [
    sentence("長女の問題は、現在の介護サービスへの不満ではありません。", "Masalah anak perempuan bukan ketidakpuasan pada layanan介護 saat ini."),
    sentence("まずは相談や共感が得られる場につなげることが適切です。", "Yang tepat adalah menghubungkannya dengan tempat untuk konsultasi dan berbagi empati.")
  ])}
  `),

  "2024-069": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("Bさんは自宅での入浴が好きで、妻の介助を受けながら毎日入浴しています。", "B menyukai mandi di rumah dan mandi setiap hari dengan bantuan istrinya."),
    sentence("相談内容は、浴槽から立ち上がるのがつらくなってきたことです。", "Masalah yang dikonsultasikan adalah mulai sulit berdiri dari bak mandi."),
    sentence("本人の力を生かして自宅での入浴を続けるには、浴槽用手すりやバスボードなどの入浴補助用具が適切です。", "Agar ia tetap mandi di rumah dengan memanfaatkan kemampuan sendiri, alat bantu mandi seperti pegangan bak atau bath board tepat digunakan."),
    sentence("入浴補助用具は、特定福祉用具販売の対象になります。", "Alat bantu mandi termasuk対象特定福祉用具販売.")
  ])}
  ${choice("Pilihan 1", "自立生活援助を勧める", "is-wrong", [
    sentence("Bさんはすでに妻の介助を受けて入浴しています。", "B sudah mandi dengan bantuan istrinya."),
    sentence("一人で入浴することを前提にする対応は適切ではありません。", "Tidak tepat memberi respons dengan asumsi ia akan mandi sendiri.")
  ])}
  ${choice("Pilihan 2", "浴室を広く改築する", "is-wrong", [
    sentence("問題は浴室の広さではなく、浴槽から立ち上がる動作です。", "Masalahnya bukan luas kamar mandi, tetapi gerakan berdiri dari bak."),
    sentence("浴室を広くしても、立ち上がりの困難が解決するとは限りません。", "Memperluas kamar mandi belum tentu menyelesaikan kesulitan berdiri.")
  ])}
  ${choice("Pilihan 3", "行動援護を勧める", "is-wrong", [
    sentence("行動援護は、知的障害や精神障害などにより行動上の困難がある人への支援です。", "行動援護 adalah dukungan bagi orang dengan kesulitan perilaku akibat disabilitas intelektual atau mental."),
    sentence("Bさんの入浴時の立ち上がり困難への支援としては適切ではありません。", "Ini tidak tepat untuk kesulitan B berdiri dari bak mandi.")
  ])}
  ${choice("Pilihan 4", "特定福祉用具販売を勧める", "is-correct", [
    sentence("浴槽用手すり、バスボード、入浴用いすなどは、入浴動作を助けます。", "Pegangan bak, bath board, dan kursi mandi membantu gerakan saat mandi."),
    sentence("本人の残っている力を生かしながら、安全に入浴しやすくなります。", "Alat ini membantu mandi lebih aman sambil memanfaatkan kemampuan yang masih dimiliki."),
    sentence("この選択肢が正解です。", "Pilihan ini adalah jawaban benar.")
  ])}
  ${choice("Pilihan 5", "デイサービス入浴を勧める", "is-wrong", [
    sentence("Bさんは自宅での入浴が好きです。", "B menyukai mandi di rumah."),
    sentence("まずは自宅での入浴を継続できる方法を考えることが望ましいです。", "Pertama, lebih baik memikirkan cara agar mandi di rumah dapat dilanjutkan."),
    sentence("すぐに通所介護での入浴へ切り替えるのは適切ではありません。", "Tidak tepat langsung mengalihkan ke mandi di day service.")
  ])}
  `),

  "2024-070": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("問題文は、民生委員の役割を説明しています。", "Kalimat soal menjelaskan peran民生委員."),
    sentence("民生委員は、社会奉仕の精神をもって、住民の立場に立ち、相談や援助を行います。", "民生委員 bekerja dengan semangat pelayanan sosial, berdiri dari sudut pandang warga, dan memberi konsultasi serta bantuan."),
    sentence("民生委員は児童委員も兼ね、地域福祉の増進に努めます。", "民生委員 juga merangkap sebagai児童委員 dan berusaha meningkatkan kesejahteraan masyarakat.")
  ])}
  ${choice("Pilihan 1", "民生委員", "is-correct", [
    sentence("民生委員は、地域住民の身近な相談相手です。", "民生委員 adalah pihak konsultasi yang dekat dengan warga setempat."),
    sentence("必要に応じて、福祉サービスなどにつなぐ役割もあります。", "Jika diperlukan, mereka juga menghubungkan warga dengan layanan kesejahteraan."),
    sentence("この選択肢が正解です。", "Pilihan ini adalah jawaban benar.")
  ])}
  ${choice("Pilihan 2", "生活相談員", "is-wrong", [
    sentence("生活相談員は、施設などで利用者や家族の相談、連絡調整を行います。", "生活相談員 menangani konsultasi dan koordinasi untuk pengguna layanan dan keluarga di fasilitas."),
    sentence("問題文の『社会奉仕の精神』『住民の立場』という説明は民生委員です。", "Frasa 'semangat pelayanan sosial' dan 'dari sudut pandang warga' menunjuk pada民生委員.")
  ])}
  ${choice("Pilihan 3", "訪問介護員", "is-wrong", [
    sentence("訪問介護員は、利用者の自宅で身体介護や生活援助を行います。", "Home helper memberikan perawatan fisik dan bantuan kehidupan di rumah pengguna."),
    sentence("民生委員の説明とは異なります。", "Ini berbeda dari penjelasan民生委員.")
  ])}
  ${choice("Pilihan 4", "通所介護職員", "is-wrong", [
    sentence("通所介護職員は、デイサービスなどで介護や機能訓練などを行います。", "Staf day service memberi介護 dan latihan fungsi di layanan通所介護."),
    sentence("地域住民の立場で相談援助を行う民生委員とは役割が違います。", "Perannya berbeda dari民生委員 yang memberi konsultasi dan bantuan dari sudut pandang warga.")
  ])}
  ${choice("Pilihan 5", "介護支援専門員", "is-wrong", [
    sentence("介護支援専門員は、ケアプランの作成や介護サービスの連絡調整を行います。", "Care manager membuat care plan dan mengoordinasikan layanan介護."),
    sentence("問題文の説明に当てはまるのは民生委員です。", "Yang sesuai dengan penjelasan soal adalah民生委員.")
  ])}
  `),
};

const data = JSON.parse(fs.readFileSync(filePath, "utf8"));
let updated = 0;

for (const question of data) {
  const apply = manual[question.id];
  if (!apply) continue;
  question.explanationHtml = apply(question);
  updated++;
}

fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
console.log(`Updated ${updated} manual 2024 explanations.`);
