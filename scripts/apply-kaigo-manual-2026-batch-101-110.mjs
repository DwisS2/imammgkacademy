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
  "2026-101": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("バイタルサイン測定では、正確に測るための方法と安全確認が大切です。", "Saat mengukur tanda vital, metode yang tepat dan pengecekan keselamatan sangat penting."),
    sentence("非接触型体温計は、周囲の温度や測定環境の影響を受けやすいです。", "Termometer non-kontak mudah dipengaruhi suhu lingkungan dan kondisi pengukuran."),
    sentence("そのため、環境温度に注意して測定する必要があります。", "Karena itu, perlu memperhatikan suhu lingkungan saat mengukur.")
  ])}
  ${choice("Pilihan 1", "Pada termometer non-kontak, perhatikan suhu lingkungan", "is-correct", [
    sentence("非接触型体温計では、環境温度によって測定値に影響が出ることがあります。", "Pada termometer non-kontak, suhu lingkungan dapat memengaruhi hasil pengukuran."),
    sentence("測定時の留意点として適切です。", "Ini tepat sebagai hal yang perlu diperhatikan saat mengukur.")
  ])}
  ${choice("Pilihan 2", "Meraba arteri radialis dengan ibu jari", "is-wrong", [
    sentence("拇指には自分の脈拍を感じやすいため、脈拍測定には使いません。", "Ibu jari tidak digunakan karena mudah merasakan denyut nadi sendiri."),
    sentence("橈骨動脈は示指・中指・薬指などで触れます。", "Arteri radialis diraba dengan telunjuk, jari tengah, atau jari manis.")
  ])}
  ${choice("Pilihan 3", "Menyuruh bernapas pelan sebelum mengukur respirasi", "is-wrong", [
    sentence("呼吸は、本人に意識させると自然な状態を測りにくくなります。", "Jika orang dibuat sadar sedang diukur napasnya, napas alami sulit dinilai."),
    sentence("普段どおりの呼吸を観察します。", "Amati pernapasan seperti biasa.")
  ])}
  ${choice("Pilihan 4", "Manset dibalut tanpa celah sama sekali", "is-wrong", [
    sentence("血圧測定では、マンシェットはきつすぎず、指が1〜2本入る程度に巻きます。", "Pada pengukuran tekanan darah, manset tidak boleh terlalu ketat; biasanya masih cukup untuk 1-2 jari."),
    sentence("隙間のないように巻くと測定値に影響することがあります。", "Membalut tanpa celah dapat memengaruhi hasil.")
  ])}
  ${choice("Pilihan 5", "Pertama mengguncang tubuh untuk melihat respons", "is-wrong", [
    sentence("意識レベルは、まず声かけなど刺激の少ない方法で反応を確認します。", "Kesadaran pertama dicek dengan cara yang lebih ringan seperti memanggil."),
    sentence("最初から身体を揺さぶるのは安全面から不適切です。", "Mengguncang tubuh sejak awal tidak tepat dari sisi keselamatan.")
  ])}
  `),

  "2026-102": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("気管カニューレは、気管切開部から気管内に挿入されます。", "Kanula trakea dimasukkan ke dalam trakea melalui lubang trakeostomi."),
    sentence("カフ付きカニューレでは、カフ上部に分泌物がたまることがあります。", "Pada kanula berkaf, sekret dapat terkumpul di bagian atas kaf."),
    sentence("サイドチューブ付きのものでは、その貯留物を吸引できる構造があります。", "Pada tipe dengan side tube, struktur ini memungkinkan sekret di atas kaf disedot.")
  ])}
  ${choice("Pilihan 1", "Kanula dimasukkan ke faring", "is-wrong", [
    sentence("気管カニューレは咽頭ではなく気管に挿入されています。", "Kanula trakea dimasukkan ke trakea, bukan faring.")
  ])}
  ${choice("Pilihan 2", "Tidak perlu diganti", "is-wrong", [
    sentence("気管カニューレは状態に応じて交換や管理が必要です。", "Kanula trakea perlu diganti dan dikelola sesuai kondisi."),
    sentence("交換の必要がないという説明は誤りです。", "Pernyataan tidak perlu diganti adalah salah.")
  ])}
  ${choice("Pilihan 3", "Kaf berada di ujung atas kanula", "is-wrong", [
    sentence("カフは気管内で気道を密閉するため、カニューレの先端側にあります。", "Kaf berada di sisi ujung kanula agar dapat menutup jalan napas di dalam trakea."),
    sentence("上端についているという説明は適切ではありません。", "Tidak tepat mengatakan kaf berada di ujung atas.")
  ])}
  ${choice("Pilihan 4", "Kaf berisi air steril", "is-wrong", [
    sentence("カフには通常、空気を入れて膨らませます。", "Kaf biasanya dikembangkan dengan udara."),
    sentence("滅菌蒸留水を入れるという説明は誤りです。", "Pernyataan bahwa kaf diisi air steril adalah salah.")
  ])}
  ${choice("Pilihan 5", "Side tube dapat menyedot sekret di atas kaf", "is-correct", [
    sentence("サイドチューブから、カフ上部にたまった分泌物を吸引できるものがあります。", "Pada beberapa kanula, sekret yang terkumpul di atas kaf dapat disedot melalui side tube."),
    sentence("誤嚥や感染予防の点でも重要な構造です。", "Struktur ini penting untuk mencegah aspirasi dan infeksi.")
  ])}
  `),

  "2026-103": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("Aさんは右肺に痰が貯留しやすいという情報があります。", "Ada informasi bahwa dahak A mudah tertahan di paru kanan."),
    sentence("痰を出しやすくするには、痰がある側を上にして排出を促す体位を考えます。", "Untuk memudahkan pengeluaran dahak, posisikan sisi yang banyak dahaknya di atas agar drainase lebih mudah."),
    sentence("右肺の痰を排出しやすくするため、左側を下にした体位が適切です。", "Agar dahak dari paru kanan lebih mudah keluar, posisi miring kiri, yaitu sisi kiri di bawah, tepat.")
  ])}
  ${choice("Pilihan 1", "Menjaga kelembapan kamar 30 persen", "is-wrong", [
    sentence("湿度30％は低く、痰が粘くなりやすい環境です。", "Kelembapan 30 persen rendah dan dapat membuat dahak lebih kental."),
    sentence("痰の排出を促す環境として適切ではありません。", "Ini tidak tepat untuk membantu pengeluaran dahak.")
  ])}
  ${choice("Pilihan 2", "Membatasi asupan cairan", "is-wrong", [
    sentence("水分摂取を控えると痰が粘くなり、出しにくくなることがあります。", "Membatasi cairan dapat membuat dahak lebih kental dan sulit keluar."),
    sentence("医療職の指示がない限り、排痰促進としては不適切です。", "Tanpa instruksi tenaga medis, ini tidak tepat untuk membantu pengeluaran dahak.")
  ])}
  ${choice("Pilihan 3", "Menganjurkan posisi sisi kiri di bawah", "is-correct", [
    sentence("右肺に痰がたまりやすい場合、右側を上にするため左側を下にします。", "Jika dahak mudah tertahan di paru kanan, sisi kanan dibuat berada di atas dengan memiringkan tubuh ke kiri."),
    sentence("体位を工夫して喀痰排出を促す対応として適切です。", "Ini tepat sebagai cara membantu pengeluaran dahak melalui pengaturan posisi.")
  ])}
  ${choice("Pilihan 4", "Mengganti ke selang suction yang lebih besar", "is-wrong", [
    sentence("吸引チューブの太さを介護福祉士の判断で変更するのは適切ではありません。", "Tidak tepat bagi care worker mengganti ukuran selang suction berdasarkan keputusan sendiri."),
    sentence("医療職と連携して対応します。", "Tindakan perlu dilakukan melalui kerja sama dengan tenaga medis.")
  ])}
  ${choice("Pilihan 5", "Menganjurkan istirahat total di tempat tidur", "is-wrong", [
    sentence("安静だけでは痰の排出が促されにくいことがあります。", "Istirahat saja tidak selalu membantu pengeluaran dahak."),
    sentence("状態に応じた体位や水分、呼吸しやすい環境を考えます。", "Perlu mempertimbangkan posisi, cairan, dan lingkungan yang memudahkan bernapas sesuai kondisi.")
  ])}
  `),

  "2026-104": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("胃は、食道から噴門を通って始まり、幽門から十二指腸へ続きます。", "Lambung dimulai dari esofagus melalui kardia dan berlanjut ke duodenum melalui pilorus."),
    sentence("胃の左上方は胃底部と呼ばれ、食べ物や空気を一時的にためる部分です。", "Bagian kiri atas lambung disebut fundus dan berfungsi menyimpan sementara makanan atau udara."),
    sentence("胃の後に続く小腸は、まず十二指腸です。", "Usus halus setelah lambung dimulai dari duodenum.")
  ])}
  ${choice("Pilihan 1", "Dimulai dari pilorus dan berakhir di kardia", "is-wrong", [
    sentence("胃は噴門から始まり、幽門で十二指腸へ続きます。", "Lambung dimulai dari kardia dan berlanjut ke duodenum melalui pilorus."),
    sentence("順番が逆です。", "Urutannya terbalik.")
  ])}
  ${choice("Pilihan 2", "Kiri atas adalah fundus dan menyimpan makanan sementara", "is-correct", [
    sentence("胃の左上方は胃底部です。", "Bagian kiri atas lambung adalah fundus."),
    sentence("食べ物を一時的にためる働きがあるため、正しい記述です。", "Karena berfungsi menyimpan makanan sementara, pernyataan ini benar.")
  ])}
  ${choice("Pilihan 3", "Tepi kiri bawah disebut kurvatura minor", "is-wrong", [
    sentence("小弯は胃の内側の短いカーブです。", "Kurvatura minor adalah lengkungan pendek di sisi dalam lambung."),
    sentence("左下方の縁という説明は適切ではありません。", "Penjelasan tepi kiri bawah tidak tepat.")
  ])}
  ${choice("Pilihan 4", "Lambung memiliki 3 penyempitan fisiologis", "is-wrong", [
    sentence("3つの生理的狭窄部は食道で問われる内容です。", "Tiga penyempitan fisiologis adalah materi tentang esofagus."),
    sentence("胃の構造としては不適切です。", "Ini tidak tepat sebagai struktur lambung.")
  ])}
  ${choice("Pilihan 5", "Usus halus setelah lambung adalah jejunum", "is-wrong", [
    sentence("胃に続く小腸は十二指腸です。", "Usus halus yang langsung setelah lambung adalah duodenum."),
    sentence("空腸は十二指腸の次に続きます。", "Jejunum berada setelah duodenum.")
  ])}
  `),

  "2026-105": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("胃ろう周囲の皮膚は、清潔を保ち、異常がないか観察することが大切です。", "Kulit sekitar gastrostomi perlu dijaga bersih dan diamati apakah ada kelainan."),
    sentence("基本的には、石けんとぬるま湯で洗浄し、清潔に保ちます。", "Prinsipnya, bersihkan dengan sabun dan air hangat lalu jaga tetap bersih."),
    sentence("発赤や異常がある場合は、自己判断で処置せず医療職へ報告します。", "Jika ada kemerahan atau kelainan, jangan menangani sendiri; laporkan ke tenaga medis.")
  ])}
  ${choice("Pilihan 1", "Jika ada kemerahan, oleskan salep", "is-wrong", [
    sentence("発赤がある場合、介護福祉士が自己判断で軟膏を塗布するのは不適切です。", "Jika ada kemerahan, tidak tepat bagi care worker mengoleskan salep atas keputusan sendiri."),
    sentence("医療職へ報告し、指示を受けます。", "Laporkan ke tenaga medis dan ikuti instruksi.")
  ])}
  ${choice("Pilihan 2", "Memutar tube 2-3 kali sehari", "is-wrong", [
    sentence("ボタン型胃ろうチューブを回転させるかどうかは、種類や医療職の指示によります。", "Apakah button gastrostomy tube diputar tergantung jenis dan instruksi tenaga medis."),
    sentence("介護福祉士が一律に行うケアとしては適切ではありません。", "Ini tidak tepat sebagai tindakan rutin care worker untuk semua kasus.")
  ])}
  ${choice("Pilihan 3", "Menghindari berjalan agar tube tidak tercabut", "is-wrong", [
    sentence("抜去予防のために歩行を避けると、活動性や生活の質が低下します。", "Menghindari berjalan demi mencegah tube tercabut dapat menurunkan aktivitas dan kualitas hidup."),
    sentence("安全に配慮しながら生活を続ける支援が大切です。", "Yang penting adalah mendukung kehidupan tetap berjalan dengan memperhatikan keselamatan.")
  ])}
  ${choice("Pilihan 4", "Membersihkan kulit sekitar gastrostomi dengan sabun dan air hangat", "is-correct", [
    sentence("胃ろう周囲は石けんとぬるま湯で洗浄し、清潔を保ちます。", "Area sekitar gastrostomi dibersihkan dengan sabun dan air hangat agar tetap bersih."),
    sentence("介護福祉士が行う日常的なケアとして適切です。", "Ini tepat sebagai perawatan harian yang dilakukan care worker.")
  ])}
  ${choice("Pilihan 5", "Mendisinfeksi gastrostomi sebelum nutrisi", "is-wrong", [
    sentence("栄養剤注入前に毎回胃ろう部を消毒する必要は基本的にありません。", "Pada dasarnya tidak perlu mendisinfeksi area gastrostomi setiap sebelum pemberian nutrisi."),
    sentence("清潔保持と観察が重要です。", "Menjaga kebersihan dan observasi adalah hal penting.")
  ])}
  `),

  "2026-106": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("介護過程では、利用者の生活課題を明らかにし、その人が望む暮らしの実現を目指します。", "Dalam proses keperawatan, masalah kehidupan pengguna diperjelas dan dukungan diarahkan untuk mewujudkan kehidupan yang diinginkan pengguna."),
    sentence("中心に置くのは介護福祉職や施設ではなく、利用者本人です。", "Yang menjadi pusat bukan care worker atau fasilitas, tetapi pengguna itu sendiri."),
    sentence("生活課題への対応は、本人の希望や生活の全体像から考えます。", "Respons terhadap masalah kehidupan dipikirkan dari harapan pengguna dan gambaran hidupnya secara menyeluruh.")
  ])}
  ${choice("Pilihan 1", "Mewujudkan dukungan yang diinginkan care worker", "is-wrong", [
    sentence("介護福祉職の希望を実現することが目的ではありません。", "Tujuannya bukan mewujudkan keinginan care worker."),
    sentence("支援の主体は利用者です。", "Subjek dukungan adalah pengguna.")
  ])}
  ${choice("Pilihan 2", "Mewujudkan kehidupan yang diinginkan pengguna", "is-correct", [
    sentence("介護過程は、利用者が望む暮らしを実現するために展開します。", "Proses keperawatan dijalankan untuk mewujudkan kehidupan yang diinginkan pengguna."),
    sentence("生活課題への対応として最も適切です。", "Ini paling tepat sebagai respons terhadap masalah kehidupan.")
  ])}
  ${choice("Pilihan 3", "Mewujudkan kolaborasi yang diinginkan profesi lain", "is-wrong", [
    sentence("多職種連携は大切ですが、目的は利用者の生活支援です。", "Kolaborasi multiprofesi penting, tetapi tujuannya adalah mendukung kehidupan pengguna."),
    sentence("他職種の希望が中心ではありません。", "Keinginan profesi lain bukan pusatnya.")
  ])}
  ${choice("Pilihan 4", "Mewujudkan kondisi ekonomi yang diinginkan keluarga", "is-wrong", [
    sentence("家族の意向も参考にしますが、介護過程の中心は利用者本人です。", "Keinginan keluarga bisa menjadi pertimbangan, tetapi pusat proses keperawatan adalah pengguna."),
    sentence("家族の経済状況を実現することが生活課題対応の目的ではありません。", "Mewujudkan kondisi ekonomi keluarga bukan tujuan respons masalah kehidupan.")
  ])}
  ${choice("Pilihan 5", "Mewujudkan operasional yang diinginkan fasilitas", "is-wrong", [
    sentence("施設運営の都合を優先する支援は、利用者本位ではありません。", "Mengutamakan kepentingan operasional fasilitas bukan dukungan yang berpusat pada pengguna."),
    sentence("介護過程では本人の暮らしを重視します。", "Dalam proses keperawatan, kehidupan pengguna yang diutamakan.")
  ])}
  `),

  "2026-107": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("短期目標は、アセスメントで明らかになった生活課題に基づいて設定します。", "Tujuan jangka pendek dibuat berdasarkan masalah kehidupan yang ditemukan melalui asesmen."),
    sentence("利用者を主体にし、具体的で達成可能な内容にします。", "Tujuannya harus berpusat pada pengguna, konkret, dan dapat dicapai."),
    sentence("介護福祉職の満足や家族主体の目標ではありません。", "Ini bukan tujuan yang berpusat pada kepuasan care worker atau keluarga.")
  ])}
  ${choice("Pilihan 1", "Menetapkan tujuan care worker", "is-wrong", [
    sentence("短期目標は介護福祉職の目標ではなく、利用者の生活目標です。", "Tujuan jangka pendek bukan tujuan care worker, tetapi tujuan kehidupan pengguna.")
  ])}
  ${choice("Pilihan 2", "Menulis kondisi pengguna 1 tahun kemudian", "is-wrong", [
    sentence("1年後の状態は長期目標に近い内容です。", "Kondisi 1 tahun kemudian lebih dekat dengan tujuan jangka panjang."),
    sentence("短期目標はより近い期間で達成を目指します。", "Tujuan jangka pendek ditargetkan untuk dicapai dalam periode lebih dekat.")
  ])}
  ${choice("Pilihan 3", "Menjadikan keluarga sebagai subjek", "is-wrong", [
    sentence("目標は利用者を主体にして表現します。", "Tujuan dinyatakan dengan pengguna sebagai subjek."),
    sentence("家族主体にするのは適切ではありません。", "Menjadikan keluarga sebagai subjek tidak tepat.")
  ])}
  ${choice("Pilihan 4", "Dipertimbangkan dari masalah kehidupan konkret berdasarkan asesmen", "is-correct", [
    sentence("短期目標はアセスメントに基づく具体的な生活課題から検討します。", "Tujuan jangka pendek dipertimbangkan dari masalah kehidupan konkret berdasarkan asesmen."),
    sentence("この説明が最も適切です。", "Penjelasan ini paling tepat.")
  ])}
  ${choice("Pilihan 5", "Menulis kepuasan care worker saat tujuan tercapai", "is-wrong", [
    sentence("目標達成時に大切なのは利用者の生活の変化です。", "Yang penting saat tujuan tercapai adalah perubahan kehidupan pengguna."),
    sentence("介護福祉職の満足度を書くものではありません。", "Bukan kepuasan care worker yang ditulis.")
  ])}
  `),

  "2026-108": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("介護計画を実施するときは、利用者に支援内容を説明し、同意を得ることが必要です。", "Saat menjalankan care plan, isi dukungan perlu dijelaskan kepada pengguna dan persetujuannya diperoleh."),
    sentence("利用者の自己決定と尊厳を守るためです。", "Ini untuk menjaga keputusan mandiri dan martabat pengguna."),
    sentence("実施状況はその都度記録し、必要に応じて見直します。", "Kondisi pelaksanaan dicatat setiap saat dan ditinjau bila perlu.")
  ])}
  ${choice("Pilihan 1", "Praktik pengguna dicatat sekaligus pada hari evaluasi", "is-wrong", [
    sentence("実践状況は評価日にまとめるのではなく、必要な時点で記録します。", "Kondisi praktik tidak dicatat sekaligus pada hari evaluasi, tetapi dicatat saat diperlukan."),
    sentence("記録は継続的な支援に必要です。", "Catatan diperlukan untuk dukungan berkelanjutan.")
  ])}
  ${choice("Pilihan 2", "Dilanjutkan sampai care worker puas", "is-wrong", [
    sentence("介護福祉職の満足が実施の基準ではありません。", "Kepuasan care worker bukan standar pelaksanaan."),
    sentence("利用者の目標達成や生活の変化を評価します。", "Yang dievaluasi adalah pencapaian tujuan pengguna dan perubahan kehidupannya.")
  ])}
  ${choice("Pilihan 3", "Tujuannya menambah pengalaman care worker", "is-wrong", [
    sentence("介護計画の実施目的は、介護福祉職の経験を積むことではありません。", "Tujuan menjalankan care plan bukan menambah pengalaman care worker."),
    sentence("利用者の生活支援が目的です。", "Tujuannya adalah mendukung kehidupan pengguna.")
  ])}
  ${choice("Pilihan 4", "Tim menjalankan care plan yang dibuat profesi lain", "is-wrong", [
    sentence("介護計画は介護福祉職が専門性をもって立案・実施します。", "Care plan dibuat dan dijalankan oleh care worker dengan keahliannya."),
    sentence("他職種が立案したものをただ実践するという説明は適切ではありません。", "Tidak tepat menjelaskan bahwa tim hanya menjalankan rencana yang dibuat profesi lain.")
  ])}
  ${choice("Pilihan 5", "Menjelaskan isi dukungan kepada pengguna dan mendapat persetujuan", "is-correct", [
    sentence("支援内容を説明して同意を得ることは、介護計画の実施に必要です。", "Menjelaskan isi dukungan dan mendapat persetujuan diperlukan saat menjalankan care plan."),
    sentence("利用者本位の支援につながります。", "Ini mengarah pada dukungan yang berpusat pada pengguna.")
  ])}
  `),

  "2026-109": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("サービス管理責任者は、個別支援計画の作成や実施状況の管理を担います。", "Service manager bertanggung jawab membuat individual support plan dan mengelola pelaksanaannya."),
    sentence("サービス担当者会議では、個別支援計画の取り組みや状況を報告します。", "Dalam service provider meeting, ia melaporkan upaya dan kondisi terkait individual support plan."),
    sentence("障害支援区分の判定や支給決定は行政の役割です。", "Penilaian disability support category dan keputusan pemberian layanan adalah peran administrasi/pemerintah.")
  ])}
  ${choice("Pilihan 1", "Melaporkan pelaksanaan individual support plan", "is-correct", [
    sentence("サービス管理責任者は、個別支援計画に基づく取り組みを報告します。", "Service manager melaporkan upaya berdasarkan individual support plan."),
    sentence("会議に出席する目的として最も適切です。", "Ini paling tepat sebagai tujuan hadir dalam rapat.")
  ])}
  ${choice("Pilihan 2", "Menilai障害支援区分", "is-wrong", [
    sentence("障害支援区分の判定はサービス管理責任者の役割ではありません。", "Menilai障害支援区分 bukan peran service manager."),
    sentence("行政の認定手続きで行われます。", "Ini dilakukan melalui prosedur penetapan administrasi.")
  ])}
  ${choice("Pilihan 3", "Menentukan perlu tidaknya pemberian layanan", "is-wrong", [
    sentence("支給決定は市町村が行います。", "Keputusan pemberian layanan dilakukan oleh pemerintah kota."),
    sentence("サービス管理責任者が決定するものではありません。", "Ini bukan keputusan service manager.")
  ])}
  ${choice("Pilihan 4", "Menjelaskan service use plan", "is-wrong", [
    sentence("サービス等利用計画を説明する中心は相談支援専門員です。", "Yang terutama menjelaskan service use plan adalah相談支援専門員."),
    sentence("サービス管理責任者の目的としては個別支援計画の報告が適切です。", "Untuk service manager, tujuan yang tepat adalah melaporkan individual support plan.")
  ])}
  ${choice("Pilihan 5", "Memberi instruksi ke相談支援専門員 untuk membuat plan", "is-wrong", [
    sentence("サービス管理責任者が相談支援専門員に個別支援計画作成を指示する立場ではありません。", "Service manager tidak berada pada posisi memberi instruksi kepada相談支援専門員 untuk membuat individual support plan."),
    sentence("それぞれの役割を連携して果たします。", "Masing-masing menjalankan perannya melalui kolaborasi.")
  ])}
  `),

  "2026-110": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("Aさんは『これからもこの家からデイサービスに通いたい』と強く話しています。", "A dengan tegas mengatakan ingin tetap pergi ke day service dari rumahnya sendiri."),
    sentence("ニーズを考えるときは、本人の言葉や望む暮らしを中心に読み取ります。", "Saat menilai kebutuhan, baca terutama dari kata-kata orang tersebut dan kehidupan yang ia inginkan."),
    sentence("Aさんのニーズは、自宅での生活を続けることです。", "Kebutuhan A adalah melanjutkan hidup di rumah sendiri.")
  ])}
  ${choice("Pilihan 1", "Tinggal bersama di rumah anak perempuan", "is-wrong", [
    sentence("娘は同居を勧めましたが、Aさん本人はそれを望んでいません。", "Anak perempuan menyarankan tinggal bersama, tetapi A sendiri tidak menginginkannya."),
    sentence("本人のニーズとしては適切ではありません。", "Ini tidak tepat sebagai kebutuhan A.")
  ])}
  ${choice("Pilihan 2", "Melanjutkan hidup di rumah sendiri", "is-correct", [
    sentence("Aさんは、自宅からデイサービスに通い続けたいと話しています。", "A mengatakan ingin terus pergi ke day service dari rumahnya."),
    sentence("本人の望む暮らしに最も合うため、正解です。", "Karena paling sesuai dengan kehidupan yang diinginkan A, ini benar.")
  ])}
  ${choice("Pilihan 3", "Bisa libur dari day service", "is-wrong", [
    sentence("Aさんは一時的にデイサービスを拒否しましたが、背景にはBさんから注意されるつらさがあります。", "A sempat menolak day service, tetapi latar belakangnya adalah rasa sedih karena terus ditegur B."),
    sentence("本質的なニーズは休むことではなく、自宅生活を続けながら安心して通うことです。", "Kebutuhan dasarnya bukan libur, tetapi bisa tetap tinggal di rumah dan pergi dengan aman/nyaman.")
  ])}
  ${choice("Pilihan 4", "Mengubah menu bento", "is-wrong", [
    sentence("弁当の容器が残っていたことは生活上の課題の一部です。", "Wadah bento yang tertinggal adalah salah satu masalah kehidupan."),
    sentence("しかしAさんの中心的なニーズとしては示されていません。", "Namun ini tidak ditunjukkan sebagai kebutuhan utama A.")
  ])}
  ${choice("Pilihan 5", "Menyerahkan pembuangan sampah kepada tetangga", "is-wrong", [
    sentence("ごみ出しの問題は支援課題ですが、近所の人に任せることが本人のニーズとはいえません。", "Masalah sampah adalah isu dukungan, tetapi menyerahkannya kepada tetangga bukan kebutuhan A."),
    sentence("本人が望む暮らしを中心に考えます。", "Pikirkan berdasarkan kehidupan yang diinginkan oleh orangnya sendiri.")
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
