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
  "2025-101": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("介護現場でのベッドメイキングは利用者の快適に過ごすための環境づくり、感染症や褥瘡の予防などといった清潔を保つことを目的としています。", "Bed making di tempat perawatan bertujuan menciptakan lingkungan yang nyaman bagi pengguna, menjaga kebersihan, serta mencegah infeksi dan luka tekan."),
    sentence("通常業務でも行われるため、正しい手順や対応を身に付けておく必要があります。", "Karena ini juga dilakukan dalam pekerjaan sehari-hari, care worker perlu menguasai prosedur dan respons yang benar.")
  ])}
  ${choice("Pilihan 1", "Jendela kamar ditutup saat bed making", "is-wrong", [
    sentence("ベッドメイキングを行うとホコリなどが舞うため、居室の窓を開けて換気をしながら行います。", "Saat bed making, debu dapat beterbangan, sehingga jendela kamar dibuka dan pekerjaan dilakukan sambil ventilasi ruangan.")
  ])}
  ${choice("Pilihan 2", "Pada tempat tidur beroda, stopper dilepas", "is-wrong", [
    sentence("キャスターのあるベッドのストッパーを外すとベッドが動いてしまうため、シーツを掛ける際にたるみやズレなどが出やすくなります。", "Jika stopper tempat tidur beroda dilepas, tempat tidur dapat bergerak sehingga seprai mudah kendur atau bergeser saat dipasang."),
    sentence("シーツのたるみなどは褥瘡の原因にもなるため注意が必要です。", "Seprai yang kendur dapat menjadi penyebab luka tekan, sehingga perlu diperhatikan.")
  ])}
  ${choice("Pilihan 3", "Garis tengah seprai disesuaikan dengan tepi matras", "is-wrong", [
    sentence("シーツの中心線はマットレスの中央に合わせ、左右対称にシーツを広げます。", "Garis tengah seprai disesuaikan dengan bagian tengah matras, lalu seprai dibentangkan secara simetris ke kiri dan kanan."),
    sentence("マットレスの端に合わせるとシーツがマットレスからはみ出したり、シーツがずれやすくなるので適切ではありません。", "Jika disesuaikan dengan tepi matras, seprai dapat keluar dari matras atau mudah bergeser, sehingga tidak tepat.")
  ])}
  ${choice("Pilihan 4", "Saat memasukkan seprai ke bawah matras, telapak tangan menghadap ke bawah", "is-correct", [
    sentence("マットレスの下にシーツを入れるときに手掌を下にすることで、入れ込んだシーツから手を抜き出すときにシーツがずれにくくなるといった効果があります。", "Saat memasukkan seprai ke bawah matras, telapak tangan menghadap ke bawah agar ketika tangan ditarik keluar, seprai tidak mudah ikut bergeser.")
  ])}
  ${choice("Pilihan 5", "Mengganti seprai dengan kedua lutut tetap lurus", "is-wrong", [
    sentence("シーツ交換はベッドの高さに合わせて膝を曲げ、体の重心を下げて行います。", "Saat mengganti seprai, lutut ditekuk sesuai tinggi tempat tidur dan pusat berat tubuh diturunkan."),
    sentence("両膝を伸ばしたままで行うと、余計な力が入るなど体に負担がかかったり、腰痛の原因にもなります。", "Jika dilakukan dengan kedua lutut tetap lurus, tubuh mendapat beban berlebih dan dapat menyebabkan nyeri pinggang.")
  ])}
  `),

  "2025-102": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("アルツハイマー型認知症では脳の変化によって生活リズムの乱れや不安感といったことから不眠の症状がみられることがあります。", "Pada demensia tipe Alzheimer, perubahan pada otak dapat menyebabkan gangguan ritme hidup dan rasa cemas, sehingga gejala insomnia dapat muncul."),
    sentence("介護福祉士として状況の把握と周知、生活リズムを調整するために日常でできることを行うなど必要に応じた対応が求められます。", "Sebagai care worker, kita perlu memahami situasi, membagikan informasi yang diperlukan, dan melakukan dukungan sehari-hari untuk menata ritme hidup sesuai kebutuhan.")
  ])}
  ${choice("Pilihan 1", "Menganjurkan terkena sinar matahari pada pagi hari", "is-correct", [
    sentence("午前中に太陽の光を浴びることで体内時計がリセットされます。", "Terkena sinar matahari pada pagi hari membantu mengatur ulang jam biologis tubuh."),
    sentence("居室内など窓越しでも太陽の光を浴びたことになるので無理なく行えます。", "Cahaya matahari dari balik jendela di dalam kamar pun dapat membantu, sehingga dapat dilakukan tanpa memaksa.")
  ])}
  ${choice("Pilihan 2", "Jika mengantuk siang hari, menganjurkan tidur siang lebih dari 1 jam", "is-wrong", [
    sentence("1時間以上の昼寝は長く、昼夜逆転になりやすくなるため適切ではありません。", "Tidur siang lebih dari 1 jam terlalu lama dan mudah menyebabkan pola siang-malam terbalik, sehingga tidak tepat."),
    sentence("日中はできるだけ昼寝を避けて過ごせるよう工夫することが適切な対応となります。", "Respons yang tepat adalah membuat penyesuaian agar siang hari sebisa mungkin dapat dilewati tanpa tidur siang panjang.")
  ])}
  ${choice("Pilihan 3", "Menganjurkan tidur segera setelah makan malam", "is-wrong", [
    sentence("夕食後すぐは消化活動が行われているため、眠ってしまうと胃腸が休めず睡眠の質が低下する原因となります。", "Segera setelah makan malam, proses pencernaan masih berlangsung; jika langsung tidur, lambung dan usus tidak dapat beristirahat baik dan kualitas tidur dapat menurun."),
    sentence("夕食後すぐに眠ってしまわないよう気をつけることも安眠を促すための対応となります。", "Menjaga agar tidak langsung tidur setelah makan malam juga merupakan dukungan untuk tidur lebih nyenyak.")
  ])}
  ${choice("Pilihan 4", "Sebelum tidur, care worker menganjurkan obat tidur berdasarkan penilaiannya sendiri", "is-wrong", [
    sentence("薬の処方、睡眠薬服用の判断は介護福祉職がしてはいけない行為です。", "Meresepkan obat atau menentukan penggunaan obat tidur bukan tindakan yang boleh dilakukan oleh care worker."),
    sentence("薬の服用や不眠症状で気になることがあるときは医療従事者に相談することが適切です。", "Jika ada kekhawatiran tentang obat atau gejala insomnia, respons yang tepat adalah berkonsultasi dengan tenaga medis.")
  ])}
  ${choice("Pilihan 5", "Jika malam tidak bisa tidur, menganjurkan menonton TV di kamar", "is-wrong", [
    sentence("眠れないときにテレビを見ることで脳を刺激し、覚醒してしまうこともあります。", "Menonton TV saat tidak bisa tidur dapat merangsang otak dan membuat orang semakin terjaga."),
    sentence("また、習慣になってしまうと不眠の症状を悪化させる原因にもなるため不適切です。", "Jika menjadi kebiasaan, hal itu juga dapat memperburuk insomnia, sehingga tidak tepat.")
  ])}
  `),

  "2025-103": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("終末期の介護は、利用者が残された時間を穏やかに過ごせるように支援することが大切になります。", "Dalam perawatan akhir hayat, hal penting adalah mendukung pengguna agar dapat menjalani waktu yang tersisa dengan tenang."),
    sentence("終末期の日常生活における食事や排泄といった身体的ケアや、コミュニケーションなどによる精神的ケアを適切に行うために正しい知識を身に付けておきましょう。", "Kita perlu memiliki pengetahuan yang benar agar dapat memberi perawatan fisik seperti makan dan eliminasi, serta perawatan psikologis melalui komunikasi dengan tepat.")
  ])}
  ${choice("Pilihan 1", "Menyediakan makanan pada jam yang selalu tetap", "is-wrong", [
    sentence("終末期では食事摂取量が減ってきたり、食欲がなくなるといった症状が出やすくなります。", "Pada masa akhir hayat, jumlah makan sering menurun dan nafsu makan mudah hilang."),
    sentence("また、終末期の介護では医療従事者等と連携し、本人の希望に沿いながら、決まった時間に食事を提供するのではなく柔軟に対応することが適切です。", "Dalam perawatan akhir hayat, respons yang tepat adalah bekerja sama dengan tenaga medis dan menyesuaikan secara fleksibel dengan keinginan pengguna, bukan memaksa makan pada jam tetap.")
  ])}
  ${choice("Pilihan 2", "Menghindari ventilasi kamar", "is-wrong", [
    sentence("穏やかに過ごすためには部屋の環境を整えることも必要です。", "Agar pengguna dapat hidup tenang, lingkungan kamar juga perlu diatur."),
    sentence("掃除や換気を行うことで清潔を保つこと、感染症などの予防といったことにも繋がります。", "Membersihkan dan melakukan ventilasi membantu menjaga kebersihan serta mencegah infeksi.")
  ])}
  ${choice("Pilihan 3", "Jika tidak merespons, melakukan perawatan diam-diam tanpa bicara", "is-wrong", [
    sentence("無反応だからといって無言で介護を行うことは失礼です。", "Walaupun pengguna tidak merespons, melakukan perawatan tanpa bicara adalah sikap yang tidak menghormati."),
    sentence("無反応であっても、ケアを行うときに声掛けを行うことで安心感を与えるといった精神的ケアにも繋がります。", "Meskipun tidak ada respons, menyapa saat melakukan perawatan dapat memberi rasa aman dan menjadi bentuk perawatan psikologis.")
  ])}
  ${choice("Pilihan 4", "Saat sesak napas, posisi telentang dengan dagu turun dan kepala fleksi ke depan", "is-wrong", [
    sentence("呼吸困難時は頭部が前屈した状態にならないように気をつけ、体位はベッドの上部を上げた起座位や座位、側臥位をとることが基本となります。", "Saat sesak napas, hindari posisi kepala menunduk ke depan; prinsipnya gunakan posisi duduk dengan bagian atas tempat tidur dinaikkan, posisi duduk, atau posisi miring.")
  ])}
  ${choice("Pilihan 5", "Saat pembicaraan tidak nyambung karena delirium, terima tanpa menyangkal", "is-correct", [
    sentence("終末期では疾患や環境の変化、脳の機能低下など色々な原因によってせん妄の症状がみられることがあります。", "Pada masa akhir hayat, gejala delirium dapat muncul karena berbagai penyebab, seperti penyakit, perubahan lingkungan, atau penurunan fungsi otak."),
    sentence("会話が続かないといったことも症状のひとつとされ、聞き手は否定せず受け止めることが安心感を与える適切な対応となります。", "Percakapan yang tidak berlanjut atau tidak nyambung juga merupakan salah satu gejalanya; pendengar sebaiknya menerima tanpa menyangkal agar pengguna merasa aman.")
  ])}
  `),

  "2025-104": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("キューブラー・ロス：死の受容過程", "Kubler-Ross menjelaskan proses penerimaan kematian."),
    sentence("第１段階：否認……自分自身に死が迫っていることを「間違いだ」「ありえない」などと否定する", "Tahap 1 adalah penyangkalan: menolak kenyataan bahwa kematian sedang mendekat, misalnya merasa itu salah atau tidak mungkin."),
    sentence("第２段階：怒り……「なぜ自分が！」という怒りの感情が湧きおこり、周囲に向かって発散する", "Tahap 2 adalah marah: muncul perasaan marah seperti 'mengapa harus saya' dan kemarahan itu diarahkan ke sekitar."),
    sentence("第３段階：取り引き……善い行いをすることによって、命を助けてもらえるのではないかと考える", "Tahap 3 adalah tawar-menawar: berpikir bahwa dengan melakukan hal baik, mungkin nyawanya dapat diselamatkan."),
    sentence("第４段階：抑うつ……何をしても死から逃れられないことを知り、喪失感から抑うつ状態に陥る", "Tahap 4 adalah depresi: menyadari bahwa apa pun yang dilakukan tidak dapat menghindari kematian, lalu jatuh ke keadaan depresi karena rasa kehilangan."),
    sentence("第５段階：受容……ほとんどの感情がなくなり、近づきつつある死を受容するようになる", "Tahap 5 adalah penerimaan: sebagian besar gejolak emosi mereda dan orang mulai menerima kematian yang semakin dekat.")
  ])}
  ${choice("Pilihan 1", "Penyangkalan", "is-wrong", [
    sentence("「死」について、受け入れることができない否定的な感情です。", "Ini adalah perasaan menolak karena belum dapat menerima kematian.")
  ])}
  ${choice("Pilihan 2", "Marah", "is-wrong", [
    sentence("「死」について、受け入れることを反発する感情です。", "Ini adalah perasaan menentang penerimaan terhadap kematian.")
  ])}
  ${choice("Pilihan 3", "Tawar-menawar", "is-wrong", [
    sentence("「死」を受け入れられず、何かの見返りで救いを求める感情です。", "Ini adalah perasaan belum dapat menerima kematian dan mencari keselamatan sebagai imbalan atas sesuatu.")
  ])}
  ${choice("Pilihan 4", "Depresi", "is-correct", [
    sentence("「死」を受け入れることで、虚無感を感じる状態です。", "Ini adalah keadaan merasakan kekosongan setelah mulai menerima kematian.")
  ])}
  ${choice("Pilihan 5", "Penerimaan", "is-wrong", [
    sentence("「死」を受け入れ、その時を静かに待つ状態です。", "Ini adalah keadaan menerima kematian dan menunggu waktunya dengan tenang.")
  ])}
  `),

  "2025-105": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("頸髄損傷や脳性麻痺では、四肢麻痺が起こりやすいのが特徴です。", "Pada cedera medula servikal dan cerebral palsy, ciri yang sering muncul adalah kelumpuhan pada keempat anggota gerak."),
    sentence("Cさんのように、「音の聞き取りができるが発音は難しい」病状に対する支援用具を選択しましょう。", "Untuk kondisi seperti C, yaitu dapat mendengar suara tetapi sulit mengucapkan kata, pilih alat bantu komunikasi yang sesuai.")
  ])}
  ${choice("Pilihan 1", "Telepon kesejahteraan", "is-wrong", [
    sentence("聴力に不安がある方が、音量調整やワンダイヤルで機能する携帯電話です。", "Ini adalah telepon untuk orang yang memiliki kekhawatiran pada pendengaran, dengan fungsi seperti pengaturan volume dan one-dial."),
    sentence("Cさんは聴力に問題はないので、適切ではありません。", "C tidak memiliki masalah pendengaran, sehingga tidak tepat.")
  ])}
  ${choice("Pilihan 2", "Alat bantu percakapan portabel", "is-correct", [
    sentence("発声した言語を文字に変換し、会話をサポートする装置です。", "Ini adalah alat yang mengubah bahasa yang ingin diucapkan menjadi teks dan membantu percakapan."),
    sentence("Cさんの場合は言語の発音が困難であるため、こちらが適切です。", "Karena C sulit melafalkan kata, alat ini tepat.")
  ])}
  ${choice("Pilihan 3", "Laring buatan", "is-wrong", [
    sentence("気管切開などで発声自体が困難な方が身につける装置です。", "Ini adalah alat untuk orang yang sulit menghasilkan suara itu sendiri, misalnya setelah trakeostomi."),
    sentence("Cさんは発声は自立でできるので適切ではありません。", "C masih dapat menghasilkan suara sendiri, sehingga tidak tepat.")
  ])}
  ${choice("Pilihan 4", "Alat bantu dengar", "is-wrong", [
    sentence("難聴の方が音を聞き取りやすいように音量調節する装置です。", "Ini adalah alat yang mengatur volume agar orang dengan gangguan pendengaran lebih mudah mendengar."),
    sentence("Cさんは聴力に問題がないため、適切ではありません。", "Karena C tidak memiliki masalah pendengaran, alat ini tidak tepat.")
  ])}
  ${choice("Pilihan 5", "Alat tulis braille", "is-wrong", [
    sentence("視力に不安のある方が、文字を読むのに必要な装置です。", "Ini adalah alat yang diperlukan orang dengan gangguan penglihatan untuk membaca tulisan."),
    sentence("Cさんの視力については問題文で触れられていないので、適切ではありません。", "Pada soal tidak disebutkan masalah penglihatan pada C, sehingga tidak tepat.")
  ])}
  `),

  "2025-106": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("介護過程の展開は、アセスメント・計画立案・実施・評価の４つの段階をプロセスとしています。", "Pengembangan proses keperawatan terdiri dari empat tahap: asesmen, perencanaan, pelaksanaan, dan evaluasi."),
    sentence("このプロセスを繰り返すことから介護の質の向上を図り、利用者にとっての課題の改善や自立、生活の質を向上するといった目的達成へと繋げられていきます。", "Dengan mengulang proses ini, kualitas perawatan ditingkatkan dan diarahkan pada perbaikan masalah pengguna, kemandirian, serta peningkatan kualitas hidup.")
  ])}
  ${choice("Pilihan 1", "Menyelesaikan masalah hidup yang dimiliki keluarga", "is-wrong", [
    sentence("介護過程は利用者本人を対象としており、家族自身が抱える課題の解決は目的として適切ではありません。", "Proses keperawatan berfokus pada pengguna itu sendiri, sehingga menyelesaikan masalah keluarga bukan tujuan yang tepat.")
  ])}
  ${choice("Pilihan 2", "Mendukung kemandirian pengguna berdasarkan care individual", "is-correct", [
    sentence("個々の利用者の状況や課題の把握などから介護過程を展開し、利用者の自立を支援することを目的としているため正解となります。", "Jawaban ini benar karena proses keperawatan dikembangkan dari pemahaman kondisi dan masalah setiap pengguna, lalu bertujuan mendukung kemandirian pengguna.")
  ])}
  ${choice("Pilihan 3", "Meningkatkan etika profesi care worker", "is-wrong", [
    sentence("介護福祉の職業倫理の向上は、介護福祉士個人が専門職としての理解を深めたり、倫理的な問題について考えたりといった取り組みをいい介護過程の展開とは関係ありません。", "Peningkatan etika profesi adalah usaha individu care worker untuk memperdalam pemahaman sebagai profesional dan memikirkan masalah etis; hal ini tidak langsung berkaitan dengan pengembangan proses keperawatan.")
  ])}
  ${choice("Pilihan 4", "Membangun hubungan percaya antara pengguna dan keluarga", "is-wrong", [
    sentence("利用者と家族の信頼関係の構築は、利用者が安心してサービスを受けられることや、家族が安心して介護を任せられることで、より効果的なケアを提供することを目的としています。", "Membangun hubungan percaya antara pengguna dan keluarga bertujuan membuat pengguna merasa aman menerima layanan dan keluarga tenang mempercayakan perawatan, sehingga care lebih efektif."),
    sentence("しかし、介護過程の中心目的は利用者本人の生活課題を改善し、自立を支援することです。", "Namun, tujuan utama proses keperawatan adalah memperbaiki masalah hidup pengguna dan mendukung kemandiriannya.")
  ])}
  ${choice("Pilihan 5", "Mendorong kerja sama care worker dengan profesi lain", "is-wrong", [
    sentence("介護福祉士と他職種の連携の促進は、質の高い包括的なケアを提供することの目的にあたります。", "Mendorong kerja sama care worker dengan profesi lain merupakan tujuan untuk menyediakan care komprehensif yang berkualitas."),
    sentence("ただし、介護過程そのものの目的として最も中心になるのは、利用者の自立支援です。", "Tetapi sebagai tujuan inti proses keperawatan, yang paling utama adalah dukungan kemandirian pengguna.")
  ])}
  `),

  "2025-107": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("健康・経済・家族関係など本人を取り巻く状況がどのように構築されているか、またその現状に問題がある際に「生活課題」と呼ばれます。", "Masalah hidup atau生活課題 adalah masalah pada situasi yang mengelilingi orang tersebut, seperti kesehatan, ekonomi, dan hubungan keluarga."),
    sentence("生活課題には様々な種類が挙げられます。", "Masalah hidup memiliki berbagai jenis."),
    sentence("病気や怪我による健康上の問題。", "Contohnya masalah kesehatan akibat penyakit atau cedera."),
    sentence("住居環境が悪いなどの居住上の問題。", "Contohnya masalah tempat tinggal seperti lingkungan hunian yang buruk."),
    sentence("収入がない、借金があるなどの経済上の問題。", "Contohnya masalah ekonomi seperti tidak ada penghasilan atau memiliki utang."),
    sentence("近くに頼れる人がいない、家族仲が悪いなどの人間関係上の問題。", "Contohnya masalah hubungan manusia seperti tidak ada orang dekat yang bisa diandalkan atau hubungan keluarga yang buruk.")
  ])}
  ${choice("Pilihan 1", "Dipertimbangkan dari sudut pandang keluarga", "is-wrong", [
    sentence("本人から見た生活環境に問題がある場合を生活課題とするので、適切ではありません。", "Masalah hidup adalah masalah pada lingkungan hidup yang dilihat dari sudut pandang orang tersebut, sehingga sudut pandang keluarga saja tidak tepat.")
  ])}
  ${choice("Pilihan 2", "Menjadikan kebutuhan pengguna sebagai dasar penilaian", "is-correct", [
    sentence("本人が苦労していたり、悩みだと思うことが生活課題になりうるため、こちらが適切です。", "Hal yang dirasakan sulit atau menjadi kekhawatiran oleh orang tersebut dapat menjadi masalah hidup, sehingga pilihan ini tepat.")
  ])}
  ${choice("Pilihan 3", "Menggabungkan semua keinginan pengguna menjadi satu", "is-wrong", [
    sentence("生活課題は通常多岐に渡るので、１つに集約するのは難しいです。", "Masalah hidup biasanya beragam, sehingga sulit dan tidak tepat jika dipaksa diringkas menjadi satu saja.")
  ])}
  ${choice("Pilihan 4", "Menghormati subjektivitas care worker", "is-wrong", [
    sentence("介護福祉士目線ではなく、本人目線で課題解決を目指すのが最適です。", "Yang paling tepat adalah menyelesaikan masalah dari sudut pandang orang tersebut, bukan dari sudut pandang care worker.")
  ])}
  `),

  "2025-108": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("介護過程とは、「アセスメント」「計画立案」「実施」「評価」の４つで構成されています。", "Proses keperawatan terdiri dari empat bagian: asesmen, perencanaan, pelaksanaan, dan evaluasi."),
    sentence("介護過程を展開にすることで、現状の利用者本人の生活課題を発見し、それを落とし込むことで解決させるとともに、生活の質を向上させることを目的としています。", "Dengan mengembangkan proses keperawatan, masalah hidup pengguna saat ini ditemukan, dituangkan ke dalam rencana, diselesaikan, dan kualitas hidupnya ditingkatkan.")
  ])}
  ${choice("Pilihan 1", "Mengevaluasi dengan membandingkan pengguna lain", "is-wrong", [
    sentence("他の利用者と比較するのではなく、利用者本人と向き合うことが重要です。", "Yang penting bukan membandingkan dengan pengguna lain, tetapi berhadapan dengan kondisi pengguna itu sendiri.")
  ])}
  ${choice("Pilihan 2", "Mengakhiri proses keperawatan setelah evaluasi tujuan jangka pendek", "is-wrong", [
    sentence("短期目標、長期目標それぞれの視点で生活課題を発見し解決に導きます。", "Masalah hidup ditemukan dan diarahkan pada solusi dari sudut pandang tujuan jangka pendek maupun jangka panjang.")
  ])}
  ${choice("Pilihan 3", "Mengevaluasi tingkat pencapaian tujuan", "is-correct", [
    sentence("目標に対し実施した後は必ず評価を行い、フィードバックが必要になってきます。", "Setelah pelaksanaan terhadap tujuan, evaluasi harus dilakukan dan umpan balik diperlukan.")
  ])}
  ${choice("Pilihan 4", "Menentukan tanggal evaluasi setelah rencana perawatan dilaksanakan", "is-wrong", [
    sentence("計画立案の段階で、実施日と評価日はセットで検討しておきます。", "Pada tahap perencanaan, tanggal pelaksanaan dan tanggal evaluasi harus dipertimbangkan sebagai satu paket.")
  ])}
  ${choice("Pilihan 5", "Jika rencana perawatan diperbaiki, evaluasi dilewati", "is-wrong", [
    sentence("計画を修正した場合でも、それに対する評価を必ず行います。", "Walaupun rencana diperbaiki, evaluasi terhadap rencana tersebut tetap harus dilakukan.")
  ])}
  `),

  "2025-109": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("サービス担当者会議とは、ケアプランを作成する居宅介護支援事業所のケアマネージャー主催で、利用者に必要なサービスを実施する人たちと本人を交えて定期的に会議を行い、ケアプランの見直しや評価を行います。", "Rapat petugas layanan adalah rapat berkala yang dipimpin care manager dari kantor dukungan perawatan rumah; pengguna dan pihak-pihak yang menjalankan layanan yang diperlukan hadir untuk meninjau dan mengevaluasi care plan."),
    sentence("サービス提供責任者とは、ケアマネージャーの作成したケアプランに則ったサービス（主に訪問介護）の責任者で、サービスに対する評価や意見を伝える人たちです。", "Service provision manager adalah penanggung jawab layanan, terutama home care, yang dijalankan berdasarkan care plan dari care manager; ia menyampaikan evaluasi dan pendapat tentang layanan."),
    sentence("デイサービスの場合は生活相談員などと呼ばれます。", "Pada day service, peran sejenis sering disebut生活相談員 atau konselor kehidupan.")
  ])}
  ${choice("Pilihan 1", "Memimpin rapat", "is-wrong", [
    sentence("会議の主催はケアマネージャーでサービス提供責任者ではありません。", "Yang memimpin rapat adalah care manager, bukan service provision manager.")
  ])}
  ${choice("Pilihan 2", "Menjelaskan draf rencana layanan rumah", "is-wrong", [
    sentence("居宅サービス計画はケアマネージャーが作成するものなのでサービス提供責任者ではありません。", "Rencana layanan rumah dibuat oleh care manager, bukan service provision manager.")
  ])}
  ${choice("Pilihan 3", "Mengevaluasi isi layanan yang dilakukan profesi lain", "is-wrong", [
    sentence("他職種のサービスについては、そのサービスの責任者が実施・評価を行います。", "Layanan dari profesi lain dilaksanakan dan dievaluasi oleh penanggung jawab layanan tersebut.")
  ])}
  ${choice("Pilihan 4", "Melaporkan waktu yang diperlukan untuk membuat rencana home-visit care", "is-wrong", [
    sentence("計画書作成に伴う時間の報告は義務付けされていません。", "Tidak ada kewajiban melaporkan waktu yang dibutuhkan untuk membuat dokumen rencana.")
  ])}
  ${choice("Pilihan 5", "Memastikan informasi yang diperlukan untuk membuat rencana home-visit care", "is-correct", [
    sentence("訪問介護を行うにあたり、ケアマネージャーや本人に確認すべき事項などがあれば、サービス担当者会議時にすり合わせを行います。", "Saat akan melakukan home-visit care, jika ada hal yang perlu dikonfirmasi kepada care manager atau pengguna, penyesuaian dilakukan dalam rapat petugas layanan.")
  ])}
  `),

  "2025-110": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("脳梗塞によって利き手（右手）に麻痺が残ったAさんの、自宅での調理の自立を目的とした介護サービス利用の様子が詳しく記述されています。", "Soal ini menjelaskan secara rinci penggunaan layanan perawatan oleh A, yang mengalami kelumpuhan pada tangan dominan kanan akibat infark serebral, dengan tujuan agar ia mandiri memasak di rumah."),
    sentence("この問題はしっかりと記述を読むことで解答にふさわしい情報を得ることができます。", "Jawaban yang tepat dapat ditemukan jika deskripsi kasus dibaca dengan teliti.")
  ])}
  ${choice("Pilihan 1", "Beristirahat karena kondisi tubuh buruk", "is-wrong", [
    sentence("調理を中断したAさんを心配した訪問介護員（ホームヘルパー）が声掛けとバイタルサインの確認をしたところ変化はなかったこと、不調についての訴えはみられないことから不正解となります。", "Home helper khawatir karena A berhenti memasak, lalu menyapa dan memeriksa tanda vital, tetapi tidak ada perubahan dan tidak ada keluhan kondisi buruk; karena itu pilihan ini salah.")
  ])}
  ${choice("Pilihan 2", "Tidak puas terhadap bahan makanan", "is-wrong", [
    sentence("好物の牛肉を使って調理していたこと、食材に対する気持ちを読み取る言葉がみられないことから不正解となります。", "A memasak menggunakan daging sapi yang ia sukai, dan tidak ada kata-kata yang menunjukkan perasaan tidak puas terhadap bahan makanan; karena itu pilihan ini salah.")
  ])}
  ${choice("Pilihan 3", "Kehilangan minat terhadap memasak", "is-wrong", [
    sentence("調理を中断した後に「もう一度ひとりで作れるようになりたい」と話していることから調理に対する興味の喪失はみられないため不正解となります。", "Setelah berhenti memasak, A mengatakan ingin bisa membuatnya sendiri lagi; ini menunjukkan ia tidak kehilangan minat terhadap memasak, sehingga pilihan ini salah.")
  ])}
  ${choice("Pilihan 4", "Tidak puas terhadap pisau", "is-wrong", [
    sentence("切れ味や持ち手など包丁に対する不満を感じさせる言葉や表現はみられないため不正解となります。", "Tidak ada kata atau ekspresi yang menunjukkan ketidakpuasan terhadap pisau, seperti ketajaman atau pegangannya; karena itu pilihan ini salah.")
  ])}
  ${choice("Pilihan 5", "Kesal karena tidak dapat memasak dengan baik", "is-correct", [
    sentence("「右手が思うように動いてくれない。悔しい。」といった発言から、調理がうまくできないことに対する苛立ちが感じられるため正解となります。", "Dari ucapan seperti 'tangan kanan saya tidak bergerak seperti yang saya inginkan, saya kesal', terlihat bahwa A merasa frustrasi karena tidak dapat memasak dengan baik; karena itu ini jawaban benar.")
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
console.log(`Updated ${updated} manual 2025 explanations.`);
