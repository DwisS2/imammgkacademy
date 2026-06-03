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
  "2025-091": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("上肢の震えはあるものの、自力で食事を摂ることができる状態です。", "Walaupun ada tremor pada anggota gerak atas, orang ini masih dapat makan sendiri."),
    sentence("そのため、震えによる食べづらさを補い、自立した食事を支援する工夫が求められています。", "Karena itu, diperlukan penyesuaian alat dan lingkungan agar kesulitan akibat tremor berkurang dan makan mandiri tetap dapat dipertahankan.")
  ])}
  ${choice("Pilihan 1", "Melakukan ice massage di rongga mulut setelah makan", "is-wrong", [
    sentence("アイスマッサージは、嚥下機能の低下がある場合に、感覚刺激として用いられることがあります。", "Ice massage kadang digunakan sebagai rangsangan sensorik ketika fungsi menelan menurun."),
    sentence("この問題では、嚥下機能の低下ではなく、上肢の震えによる食べづらさへの支援が問われています。", "Pada soal ini, masalah utamanya bukan penurunan fungsi menelan, tetapi dukungan untuk makan akibat tremor pada tangan atau lengan.")
  ])}
  ${choice("Pilihan 2", "Menyiapkan piring dengan salah satu sisi tepinya lebih tinggi", "is-correct", [
    sentence("片側の縁が高い皿は、食べ物をすくい易くし、上肢の震えや動きの不自由さがある人の自力摂取を助けるための有効な福祉用具です。", "Piring dengan satu sisi tepi yang tinggi memudahkan makanan disendok dan merupakan alat bantu yang efektif untuk orang dengan tremor atau keterbatasan gerak pada tangan."),
    sentence("食べ物をすくう際にスプーンやフォークが皿の縁に引っかかることで、食べ物をこぼすことを減らします。", "Saat menyendok, sendok atau garpu dapat tertahan oleh tepi piring sehingga makanan tidak mudah tumpah.")
  ])}
  ${choice("Pilihan 3", "Menyuruh tubuh bagian atas dimiringkan ke belakang sekitar 20 derajat", "is-wrong", [
    sentence("上半身を後ろに倒す姿勢は、嚥下のメカニズムを乱し、嚥下のリスクを高めます。", "Posisi tubuh bagian atas yang condong ke belakang dapat mengganggu mekanisme menelan dan meningkatkan risiko tersedak atau aspirasi."),
    sentence("正しい姿勢は、基本的に上半身をやや前屈にし、顎を引いた姿勢です。", "Posisi yang benar pada dasarnya adalah tubuh sedikit condong ke depan dengan dagu agak ditarik.")
  ])}
  ${choice("Pilihan 4", "Menjelaskan posisi alat makan", "is-wrong", [
    sentence("視覚障害がある利用者様に適した対応です。", "Ini adalah respons yang cocok untuk pengguna dengan gangguan penglihatan."),
    sentence("この問題では、視覚障害ではなく上肢の震えへの対応が必要です。", "Pada soal ini yang perlu ditangani adalah tremor pada tangan atau lengan, bukan gangguan penglihatan.")
  ])}
  ${choice("Pilihan 5", "Menyuruh tumit diangkat dari lantai", "is-wrong", [
    sentence("踵を床から浮かせると、姿勢が不安定になり、食事動作が難しくなります。", "Jika tumit diangkat dari lantai, posisi tubuh menjadi tidak stabil dan gerakan makan menjadi lebih sulit.")
  ])}
  ${section("Kesimpulan", [
    sentence("パーキンソン病の方には、できるだけ自力で食事を続けられるように環境を整え、安心して食べれるような配慮が求められます。", "Pada orang dengan penyakit Parkinson, lingkungan perlu diatur agar mereka sebisa mungkin tetap dapat makan sendiri dengan aman dan nyaman."),
    sentence("本人の自立した食事を支援するために、適した福祉用具を選びましょう。", "Pilih alat bantu yang sesuai untuk mendukung makan mandiri orang tersebut.")
  ])}
  `),

  "2025-092": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("入浴介護は、身体の清潔保持だけでなく、入浴の様々な作用を活かした心身の健康維持・増進が目的となります。", "Bantuan mandi bukan hanya untuk menjaga kebersihan tubuh, tetapi juga untuk menjaga dan meningkatkan kesehatan fisik serta mental dengan memanfaatkan berbagai efek mandi."),
    sentence("入浴には以下のような作用があります。", "Mandi memiliki beberapa efek berikut."),
    sentence("温熱作用", "Efek panas: menghangatkan tubuh dan membantu relaksasi."),
    sentence("静水圧作用（水の圧力でむくむを軽減する）", "Efek tekanan air: tekanan air membantu mengurangi bengkak."),
    sentence("浮力作用（身体が軽くなり、関節や筋肉の負担が減る）", "Efek daya apung: tubuh terasa lebih ringan sehingga beban pada sendi dan otot berkurang."),
    sentence("清浄作用", "Efek pembersihan: membantu membersihkan tubuh."),
    sentence("これらの作用をうまく生かすことで、高齢者の安全で快適な入浴介助を実現できます。", "Dengan memanfaatkan efek-efek ini dengan tepat, bantuan mandi untuk lansia dapat dilakukan secara aman dan nyaman.")
  ])}
  ${choice("Pilihan 1", "Makan tepat sebelum mandi", "is-wrong", [
    sentence("入浴直前に食事を摂ると、消化器への血流が増加する一方、入浴による血管拡張で全身の血流が変動し、消化不良や気分不良、さらには失神を招く危険があります。", "Jika makan tepat sebelum mandi, aliran darah ke organ pencernaan meningkat, sementara pembuluh darah melebar karena mandi sehingga aliran darah seluruh tubuh berubah; ini dapat menyebabkan gangguan pencernaan, rasa tidak enak badan, bahkan pingsan.")
  ])}
  ${choice("Pilihan 2", "Orang dengan hipertensi diminta berendam di air 42 derajat atau lebih", "is-wrong", [
    sentence("おおむね３８～４０℃程度が適しています。", "Suhu yang sesuai umumnya sekitar 38 sampai 40 derajat Celsius.")
  ])}
  ${choice("Pilihan 3", "Mendorong gerakan sendi di dalam bathtub", "is-correct", [
    sentence("浴槽内では、浮力作用が働き、身体が軽く感じられるため、関節への負担が減り、関節可動域を広げる運動がしやすくなります。", "Di dalam bathtub, efek daya apung membuat tubuh terasa lebih ringan, beban pada sendi berkurang, dan latihan untuk memperluas rentang gerak sendi menjadi lebih mudah."),
    sentence("特に高齢者では、関節のこわばりや筋力低下の予防・改善に役立ちます。", "Khususnya pada lansia, ini membantu mencegah atau memperbaiki kekakuan sendi dan penurunan kekuatan otot.")
  ])}
  ${choice("Pilihan 4", "Orang dengan penyakit jantung diminta berendam sampai bahu", "is-wrong", [
    sentence("肩までお湯につかると、胸部への静水圧が高まり、心臓に負担がかかります。", "Jika berendam sampai bahu, tekanan air pada dada meningkat dan memberi beban pada jantung."),
    sentence("心疾患のある高齢者では、この負担が大きなリスクとなるため、半身浴が推奨されています。", "Pada lansia dengan penyakit jantung, beban ini menjadi risiko besar, sehingga mandi setengah badan lebih dianjurkan.")
  ])}
  ${choice("Pilihan 5", "Di bathtub pribadi, kaki diminta mengambang", "is-wrong", [
    sentence("浴槽内で足を浮かせると、身体のバランスを保つことが難しくなり、転倒や溺水の危険性があります。", "Jika kaki dibuat mengambang di dalam bathtub, keseimbangan tubuh sulit dipertahankan dan risiko jatuh atau tenggelam meningkat."),
    sentence("足をしっかりと浴槽底につけ、安定した姿勢を保つことが安全の基本です。", "Dasar keselamatan adalah menapak kuat di dasar bathtub dan menjaga posisi yang stabil.")
  ])}
  ${section("Kesimpulan", [
    sentence("入浴中の関節運動は、転倒防止や日常生活動作の維持・向上にもつながる大切な取り組みです。", "Gerakan sendi saat mandi adalah tindakan penting karena dapat membantu mencegah jatuh serta mempertahankan dan meningkatkan aktivitas kehidupan sehari-hari.")
  ])}
  `),

  "2025-093": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("正解は「浴槽への出入りのために、水平および垂直の手すりを設置する」です。", "Jawaban yang benar adalah memasang pegangan horizontal dan vertikal untuk keluar masuk bathtub."),
    sentence("下肢筋力が低下した人は、入浴時の環境を整えておく必要があります。", "Orang yang kekuatan otot tungkai bawahnya menurun perlu memiliki lingkungan mandi yang sudah disiapkan dengan aman."),
    sentence("介助者も、環境に対してのリスクを考慮しながら介助することが求められます。", "Pemberi bantuan juga harus membantu sambil mempertimbangkan risiko yang ada pada lingkungan.")
  ])}
  ${choice("Pilihan 1", "Pintu masuk kamar mandi dibuat pintu ayun", "is-wrong", [
    sentence("開き戸よりも引き戸が推奨されています。", "Pintu geser lebih dianjurkan daripada pintu ayun."),
    sentence("引き戸のほうがスペースを取らないので、介助が必要な場合でもスムーズな介助が行えます。", "Pintu geser tidak memakan banyak ruang, sehingga bantuan tetap dapat dilakukan dengan lancar ketika pengguna membutuhkan pendampingan.")
  ])}
  ${choice("Pilihan 2", "Tinggi dari lantai sampai tepi bathtub dibuat 20 cm", "is-wrong", [
    sentence("20cmではなく、40～45cm程度が推奨されています。", "Yang dianjurkan bukan 20 cm, melainkan sekitar 40 sampai 45 cm."),
    sentence("ただ、半埋め込み型の浴槽の場合は、30～40cm程度です。", "Namun, untuk bathtub tipe setengah tertanam, tingginya sekitar 30 sampai 40 cm.")
  ])}
  ${choice("Pilihan 3", "Bathtub gaya Barat yang panjang vertikal dan dangkal", "is-wrong", [
    sentence("浅めの浴槽の場合、肩まで浸かろうとするとバランスを崩してしまいます。", "Jika bathtub terlalu dangkal, orang dapat kehilangan keseimbangan ketika mencoba berendam sampai bahu."),
    sentence("50～55cm程度の深さは確保するようにしましょう。", "Sebaiknya kedalaman sekitar 50 sampai 55 cm tetap dipastikan.")
  ])}
  ${choice("Pilihan 4", "Lebar tepi bathtub dibuat 20 cm", "is-wrong", [
    sentence("縁の幅は4.5～12cmが推奨されています。", "Lebar tepi bathtub yang dianjurkan adalah 4,5 sampai 12 cm."),
    sentence("幅が広すぎるとグリップしづらくなり、不安定な状態になります。", "Jika terlalu lebar, tepi sulit digenggam dan posisi menjadi tidak stabil.")
  ])}
  ${choice("Pilihan 5", "Memasang pegangan horizontal dan vertikal untuk keluar masuk bathtub", "is-correct", [
    sentence("水平および垂直方向の手すりがあると、下肢筋力が低下した人でも安全に浴槽の出入りができます。", "Dengan pegangan horizontal dan vertikal, orang dengan penurunan kekuatan tungkai bawah dapat keluar masuk bathtub dengan lebih aman."),
    sentence("水平は移乗や姿勢保持に、垂直は立ち座りや体重移動のサポートに適しています。", "Pegangan horizontal cocok untuk pindah posisi dan mempertahankan postur, sedangkan pegangan vertikal cocok untuk membantu berdiri, duduk, dan memindahkan berat badan.")
  ])}
  ${section("Kesimpulan", [
    sentence("今回は、下肢筋力が低下して介護を必要とする人の入浴に適した環境に関する問題でした。", "Soal ini membahas lingkungan mandi yang sesuai untuk orang yang membutuhkan bantuan karena kekuatan otot tungkai bawahnya menurun."),
    sentence("浴槽での転倒は、高齢者にとって特に危険な事故です。", "Jatuh di area bathtub adalah kecelakaan yang sangat berbahaya bagi lansia."),
    sentence("入浴環境を整えることで転倒しづらい浴室環境にしましょう。", "Dengan menata lingkungan mandi, buatlah kamar mandi yang lebih aman dan tidak mudah menyebabkan jatuh.")
  ])}
  `),

  "2025-094": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("清拭は、入浴ができない場合に身体の清潔保持や皮膚の健康維持のために行う大切なケアです。", "Membersihkan tubuh dengan lap basah adalah perawatan penting untuk menjaga kebersihan tubuh dan kesehatan kulit ketika mandi tidak dapat dilakukan."),
    sentence("また、体調が優れない利用者様に対しては、清拭中の安全性・保温・快適性を守ることもポイントとなります。", "Untuk pengguna yang kondisi tubuhnya kurang baik, keselamatan, kehangatan tubuh, dan kenyamanan selama proses pembersihan juga harus dijaga.")
  ])}
  ${choice("Pilihan 1", "Membuka jendela saat membersihkan tubuh", "is-wrong", [
    sentence("体調不良の方の体温維持をする必要があります。", "Pada orang yang sedang kurang sehat, suhu tubuh perlu dipertahankan."),
    sentence("窓を開けると、室温が下がり、体が冷える可能性があります。", "Jika jendela dibuka, suhu ruangan dapat turun dan tubuh bisa menjadi dingin.")
  ])}
  ${choice("Pilihan 2", "Menyiapkan air sekitar 40 derajat di baskom", "is-wrong", [
    sentence("皮膚にあたるときの最適温度は４０～４２℃とされています。", "Suhu yang optimal saat menyentuh kulit adalah sekitar 40 sampai 42 derajat Celsius."),
    sentence("洗面器のお湯は６０℃程度が望ましいです。", "Air di baskom sebaiknya sekitar 60 derajat Celsius karena suhunya akan turun saat digunakan pada handuk.")
  ])}
  ${choice("Pilihan 3", "Mulai membersihkan dari perut", "is-wrong", [
    sentence("清拭は、清潔な部位からはじめるのが基本です。", "Prinsip dasarnya, pembersihan tubuh dimulai dari bagian yang lebih bersih.")
  ])}
  ${choice("Pilihan 4", "Membersihkan punggung dengan posisi miring dan sisi lumpuh di bawah", "is-wrong", [
    sentence("片麻痺の方では、患側を下にすると圧迫され、褥瘡のリスクが高まるため、清拭や体位変換際は健側を下にするのが基本です。", "Pada orang dengan hemiplegia, jika sisi yang lumpuh berada di bawah, bagian itu tertekan dan risiko luka tekan meningkat; karena itu saat membersihkan tubuh atau mengubah posisi, prinsipnya sisi yang sehat diletakkan di bawah.")
  ])}
  ${choice("Pilihan 5", "Setelah dilap dengan handuk hangat, keringkan air dengan handuk kering", "is-correct", [
    sentence("皮膚に残った水分を乾いたタオルでふき取るのは適切です。", "Mengeringkan sisa air di kulit dengan handuk kering adalah tindakan yang tepat."),
    sentence("これにより皮膚が冷えるのを防ぎ、清潔も保たれます。", "Dengan begitu, kulit tidak menjadi dingin dan kebersihan tetap terjaga.")
  ])}
  ${section("Kesimpulan", [
    sentence("清拭は、清潔保持だけでなく、皮膚の状態観察や血行促進の機会でもあります。", "Membersihkan tubuh dengan lap bukan hanya untuk menjaga kebersihan, tetapi juga menjadi kesempatan untuk mengamati kondisi kulit dan membantu melancarkan peredaran darah."),
    sentence("利用者様の体調に応じて、安心できるケアを行うことが求められます。", "Perawatan perlu dilakukan dengan aman dan menenangkan sesuai kondisi tubuh pengguna.")
  ])}
  `),

  "2025-095": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("おむつは排泄介護の1つの手段ですが、使用にあたっては以下のような視点が大切です。", "Popok adalah salah satu cara dalam bantuan eliminasi, tetapi saat menggunakannya ada beberapa sudut pandang penting."),
    sentence("本人の尊厳や羞恥心への配慮", "Perlu memperhatikan martabat dan rasa malu orang yang menggunakannya."),
    sentence("適切な排泄パターンの把握と活用", "Perlu memahami dan memanfaatkan pola eliminasi yang tepat."),
    sentence("可能な限り自立排泄を支援する姿勢", "Perlu tetap mendukung eliminasi mandiri sejauh mungkin.")
  ])}
  ${choice("Pilihan 1", "Mari perhatikan rasa malu orang yang menggunakan popok", "is-correct", [
    sentence("おむつの使用は、本人にとって羞恥心やプライドに関わるデリケートな問題です。", "Penggunaan popok adalah hal sensitif bagi orang tersebut karena berkaitan dengan rasa malu dan harga diri."),
    sentence("そのため、介護者が本人の気持ちに配慮し、できるだけ本人の尊厳を保つように対応することが大切です。", "Karena itu, pemberi perawatan harus memperhatikan perasaan orang tersebut dan sebisa mungkin menjaga martabatnya.")
  ])}
  ${choice("Pilihan 2", "Popok dapat mencegah inkontinensia urine", "is-wrong", [
    sentence("おむつは尿失禁そのものを防ぐものではありません。", "Popok tidak mencegah inkontinensia urine itu sendiri.")
  ])}
  ${choice("Pilihan 3", "Satu popok bisa dipakai seharian tanpa memperhatikan jumlah urine", "is-wrong", [
    sentence("尿量や排泄の状態に応じて適宜交換しなければ、皮膚トラブル、感染リスクにつながります。", "Jika popok tidak diganti sesuai jumlah urine dan kondisi eliminasi, hal itu dapat menyebabkan masalah kulit dan risiko infeksi.")
  ])}
  ${choice("Pilihan 4", "Dengan memakai popok, orang dapat buang air dengan tenang", "is-wrong", [
    sentence("おむつの使用が排泄の安心感や自立排泄への意欲低下につながるリスクがあります。", "Penggunaan popok berisiko membuat orang terlalu merasa aman untuk buang air di popok dan menurunkan motivasi untuk eliminasi mandiri.")
  ])}
  ${choice("Pilihan 5", "Gunakan popok sesuai kenyamanan keluarga", "is-wrong", [
    sentence("介護は介護者の負担軽減も重要ですが、基本は本人の尊厳・自立支援が第一です。", "Dalam perawatan, mengurangi beban keluarga memang penting, tetapi prinsip utamanya tetap martabat orang tersebut dan dukungan kemandirian.")
  ])}
  ${section("Kesimpulan", [
    sentence("おむつの使用は、介護する側の負担軽減という面だけでなく、本人の尊厳やプライドを守る視点が大切です。", "Penggunaan popok tidak boleh dilihat hanya dari sisi meringankan beban caregiver; menjaga martabat dan harga diri pengguna juga sangat penting."),
    sentence("そのため、家族に対しても羞恥心への配慮を呼びかけ、できるだけ本人の気持ちに寄り添ったケアを行うことが求められます。", "Karena itu, keluarga juga perlu diingatkan agar memperhatikan rasa malu pengguna dan memberikan perawatan yang sedekat mungkin dengan perasaan orang tersebut.")
  ])}
  `),

  "2025-096": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("ポータブルトイレを使用する際の排泄介護の適切な方法を問うものです。", "Soal ini menanyakan cara bantuan eliminasi yang tepat saat menggunakan portable toilet."),
    sentence("ポータブルトイレは、主に移動が困難な方などに使われ、自立支援や快適な排泄を助けるための福祉用具です。", "Portable toilet terutama digunakan untuk orang yang sulit berpindah tempat, dan merupakan alat bantu kesejahteraan untuk mendukung kemandirian serta eliminasi yang nyaman."),
    sentence("排泄介助においては、利用者様の尊厳・プライバシーの尊重、安全性と安楽の確保、自立支援の観点が重要とされています。", "Dalam bantuan eliminasi, hal penting adalah menghormati martabat dan privasi pengguna, memastikan keselamatan dan kenyamanan, serta tetap mendukung kemandirian.")
  ])}
  ${choice("Pilihan 1", "Meletakkan koran di bawah portable toilet", "is-wrong", [
    sentence("ポータブルトイレは安定した床面に設置することが重要です。", "Portable toilet penting diletakkan di permukaan lantai yang stabil."),
    sentence("新聞紙を敷くと、トレイ自体が滑って転倒の原因になる可能性があるだけではなく、衛生面でも適切とはいえません。", "Jika diberi alas koran, toilet bisa bergeser dan menyebabkan jatuh; dari sisi kebersihan juga tidak tepat.")
  ])}
  ${choice("Pilihan 2", "Menurunkan celana dan pakaian dalam saat masih berbaring di tempat tidur", "is-wrong", [
    sentence("ポータブルトイレを使用する際は、基本的に利用者様がベットから起き上がり、座位を取ることが前提です。", "Saat menggunakan portable toilet, prinsipnya pengguna bangun dari tempat tidur dan mengambil posisi duduk."),
    sentence("臥床の状態で衣類をおろすのは、オムツ交換や差し込み便器などの介護です。", "Menurunkan pakaian saat masih berbaring lebih sesuai untuk penggantian popok atau penggunaan pispot sisip, bukan penggunaan portable toilet.")
  ])}
  ${choice("Pilihan 3", "Duduk di portable toilet dengan posisi condong ke depan", "is-correct", [
    sentence("ポータブルトイレに座る際、前かがみになる姿勢は安定性が高く、腹圧がかかりやすくなり、排泄がしやすくなります。", "Saat duduk di portable toilet, posisi condong ke depan membuat tubuh lebih stabil, tekanan perut lebih mudah muncul, dan eliminasi menjadi lebih mudah."),
    sentence("この姿勢は自然な排泄動作を促し、転倒防止の点でも有効です。", "Posisi ini mendorong gerakan eliminasi yang alami dan juga efektif untuk mencegah jatuh.")
  ])}
  ${choice("Pilihan 4", "Berdiri di belakang portable toilet sampai eliminasi selesai", "is-wrong", [
    sentence("利用者様のプライバシーを守ることが大切です。", "Privasi pengguna harus dijaga."),
    sentence("排泄中は利用者様の希望を確認し、そばで待つ必要がある場合は見えない位置で待機するなどの配慮が必要です。", "Saat eliminasi, tanyakan keinginan pengguna; jika memang perlu menunggu di dekatnya, tunggulah di posisi yang tidak terlihat dan tetap menjaga privasi.")
  ])}
  ${choice("Pilihan 5", "Membersihkan area genital setelah eliminasi di atas tempat tidur", "is-wrong", [
    sentence("基本的には、排泄後できるだけポータブルトイレに座ったままで陰部の清拭を行うほうがスムーズです。", "Pada dasarnya, setelah eliminasi, lebih lancar jika area genital dibersihkan saat pengguna masih duduk di portable toilet sejauh memungkinkan.")
  ])}
  ${section("Kesimpulan", [
    sentence("前かがみの姿勢は排泄しやすい姿勢であり、安定感があり安全です。", "Posisi condong ke depan adalah posisi yang memudahkan eliminasi, stabil, dan aman."),
    sentence("ポータブルトイレ使用時の姿勢や環境を整えることで、利用者様が安心して排泄できるよう支援することが求められます。", "Dengan mengatur posisi dan lingkungan saat menggunakan portable toilet, kita mendukung pengguna agar dapat buang air dengan aman dan tenang.")
  ])}
  `),

  "2025-097": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("介護職が行うことのできる座薬を用いた介護方法として最も適切なものを選ぶ問題です。", "Soal ini meminta pilihan paling tepat tentang cara perawatan menggunakan suppositoria yang boleh dilakukan oleh care worker."),
    sentence("座薬の正しい使用法、保管法、安全、安楽への配慮を理解し適切に対応することが求められます。", "Kita perlu memahami cara penggunaan, cara penyimpanan, keselamatan, dan kenyamanan suppositoria agar dapat merespons dengan tepat."),
    sentence("また、使用の際は、医師や看護師の指示・連携の下で行いましょう。", "Saat menggunakannya, lakukan berdasarkan instruksi serta kerja sama dengan dokter atau perawat.")
  ])}
  ${choice("Pilihan 1", "Care worker dapat menangani suppositoria yang dimasukkan melalui vagina", "is-wrong", [
    sentence("膣座薬の挿入は、医療行為に該当し介護職は行えません。", "Memasukkan suppositoria vagina termasuk tindakan medis dan tidak boleh dilakukan oleh care worker.")
  ])}
  ${choice("Pilihan 2", "Suppositoria disimpan di tempat hangat", "is-wrong", [
    sentence("座薬は溶けやすい性質を持っているため、涼しい場所で保管する必要があります。", "Suppositoria mudah meleleh, sehingga perlu disimpan di tempat yang sejuk."),
    sentence("高温下やあたたかな場所に置くと、成分が変質したり、形が崩れて挿入しにくくなったりします。", "Jika diletakkan di suhu tinggi atau tempat hangat, kandungannya dapat berubah atau bentuknya rusak sehingga sulit dimasukkan.")
  ])}
  ${choice("Pilihan 3", "Suppositoria dimasukkan dari sisi yang tidak runcing", "is-wrong", [
    sentence("座薬はとがっている方を先に挿入するのが正しい方法です。", "Cara yang benar adalah memasukkan bagian yang runcing terlebih dahulu."),
    sentence("とがった方が挿入しやすく、肛門内に自然に入っていく形状になっています。", "Bagian yang runcing lebih mudah dimasukkan dan bentuknya dibuat agar masuk secara alami ke dalam anus.")
  ])}
  ${choice("Pilihan 4", "Meminta pengguna mengencangkan perut saat suppositoria dimasukkan", "is-wrong", [
    sentence("腹部に力が入ると、肛門括約筋が締まり、挿入しづらくなることがあります。", "Jika perut ditegangkan, sfingter anus dapat mengencang sehingga suppositoria lebih sulit dimasukkan.")
  ])}
  ${choice("Pilihan 5", "Suppositoria selain pencahar dimasukkan setelah eliminasi selesai", "is-correct", [
    sentence("下剤以外の座薬（たとえば解熱鎮痛剤など）は、排泄後に挿入するのが望ましいとされています。", "Suppositoria selain pencahar, misalnya obat penurun panas atau pereda nyeri, sebaiknya dimasukkan setelah eliminasi."),
    sentence("これは、排便の際に薬剤が排出されてしまうのを防ぐためです。", "Tujuannya agar obat tidak ikut keluar saat buang air besar.")
  ])}
  ${section("Kesimpulan", [
    sentence("座薬が排便で押し出されるのを防ぐため、排泄後に挿入するのが原則です。", "Prinsipnya, suppositoria dimasukkan setelah eliminasi agar tidak terdorong keluar saat buang air besar."),
    sentence("これにより、薬の効果が発揮されます。", "Dengan begitu, efek obat dapat bekerja."),
    sentence("挿入後は体調観察を行いましょう。", "Setelah dimasukkan, lakukan observasi kondisi tubuh pengguna.")
  ])}
  `),

  "2025-098": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("調理における基本調味料の効果や使い方に関する知識を問うものです。", "Soal ini menanyakan pengetahuan tentang efek dan cara penggunaan bumbu dasar dalam memasak."),
    sentence("介護現場の調理では、高齢者の嗜好や健康状態に配慮しながら、基本的な調理の知識を正しく用いることが求められます。", "Dalam memasak di tempat perawatan, pengetahuan dasar memasak harus digunakan dengan benar sambil memperhatikan selera dan kondisi kesehatan lansia.")
  ])}
  ${choice("Pilihan 1", "Gula dimasukkan sebelum garam agar rasa manis lebih mudah meresap ke makanan", "is-correct", [
    sentence("砂糖は食材の表面に甘みがつきやすいですが、内部まで浸透するには時間がかかります。", "Gula mudah memberi rasa manis pada permukaan bahan makanan, tetapi membutuhkan waktu untuk meresap sampai bagian dalam."),
    sentence("塩を先に入れると、浸透圧の関係で塩分が先に食材に入り、砂糖の浸透を妨げてしまいます。", "Jika garam dimasukkan lebih dulu, karena pengaruh tekanan osmotik, garam masuk lebih dulu ke bahan makanan dan menghambat gula meresap."),
    sentence("そのため、砂糖は塩よりも先に入れることで、甘みをしっかりしみ込ませることができます。", "Karena itu, dengan memasukkan gula sebelum garam, rasa manis dapat meresap dengan lebih baik.")
  ])}
  ${choice("Pilihan 2", "Garam meningkatkan umami makanan dan memberi kilap", "is-wrong", [
    sentence("塩は素材のうま味を出す効果がありますが、照りを出す役割はありません。", "Garam memang dapat menonjolkan rasa umami bahan makanan, tetapi tidak berfungsi memberi kilap."),
    sentence("照りを出す効果があるのは主に砂糖やみりん、しょうゆであり、糖分が加熱によってカラメル化し、照りがでます。", "Yang terutama memberi kilap adalah gula, mirin, dan kecap Jepang; kandungan gula mengalami karamelisasi saat dipanaskan sehingga muncul kilap.")
  ])}
  ${choice("Pilihan 3", "Cuka menarik keluar air dari makanan dan meningkatkan daya simpan", "is-wrong", [
    sentence("酢には殺菌作用や防腐効果があり、保存性を高めますが食べ物の水分を引き出すという効果は主目的ではありません。", "Cuka memiliki efek antibakteri dan pengawet sehingga meningkatkan daya simpan, tetapi menarik air dari makanan bukan fungsi utamanya.")
  ])}
  ${choice("Pilihan 4", "Kecap Jepang menghilangkan bau makanan dan melembutkan daging", "is-wrong", [
    sentence("しょうゆには香りがあり、食材のくさみを和らげる効果はあります。", "Kecap Jepang memiliki aroma dan dapat mengurangi bau kurang sedap pada bahan makanan."),
    sentence("しかし、肉を柔らかくする作用は主な効果ではありません。", "Namun, melembutkan daging bukan efek utamanya."),
    sentence("肉を柔らかくするには、酢や酒、みりんなどが一般的です。", "Untuk melembutkan daging, umumnya digunakan cuka, sake, atau mirin.")
  ])}
  ${choice("Pilihan 5", "Miso dimasukkan di awal agar aroma khasnya tidak hilang", "is-wrong", [
    sentence("みそは、長く煮込むと香りが飛びやすくなるため、味付けの最後の方で入れるのが基本です。", "Miso mudah kehilangan aromanya jika dimasak terlalu lama, sehingga prinsipnya dimasukkan menjelang akhir proses pemberian rasa.")
  ])}
  ${section("Kesimpulan", [
    sentence("砂糖は調理の基本です。", "Gula adalah salah satu dasar dalam memasak."),
    sentence("砂糖を塩より先に入れることで、甘みがしっかり食材にしみ込み、全体の味が整いやすくなります。", "Dengan memasukkan gula sebelum garam, rasa manis lebih meresap ke bahan makanan dan rasa keseluruhan lebih mudah seimbang.")
  ])}
  `),

  "2025-099": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("食品の保存に関する正しい知識を問う問題です。", "Soal ini menanyakan pengetahuan yang benar tentang penyimpanan makanan."),
    sentence("食品の安全な保存は、食中毒を防ぎ、栄養を損なわずに食品をおいしく食べるために重要です。", "Penyimpanan makanan yang aman penting untuk mencegah keracunan makanan, menjaga nutrisi, dan tetap menikmati makanan dengan baik."),
    sentence("特に高齢者や抵抗力の弱い人が食べる食品については、正しい保存方法や消費期限・賞味期限の意味を理解する必要があります。", "Khususnya untuk makanan yang dikonsumsi lansia atau orang dengan daya tahan tubuh lemah, kita perlu memahami cara penyimpanan yang benar serta arti batas konsumsi dan batas kualitas.")
  ])}
  ${choice("Pilihan 1", "Makanan kaleng belum dibuka yang melewati賞味期限 langsung dibuang", "is-wrong", [
    sentence("賞味期限は美味しく食べられる目安の期限であり、この日を過ぎてもすぐに食べられなくなるわけではありません。", "賞味期限 adalah batas perkiraan makanan masih enak dimakan; setelah tanggal ini lewat, makanan tidak otomatis langsung tidak bisa dimakan.")
  ])}
  ${choice("Pilihan 2", "Pada sosis tertulis 消費期限", "is-wrong", [
    sentence("通常賞味期限が記載されています。", "Biasanya yang tertulis adalah 賞味期限 atau batas kualitas."),
    sentence("これは比較的長く保存が可能で、日持ちする食品だからです。", "Alasannya, makanan ini relatif dapat disimpan cukup lama dan tahan beberapa waktu.")
  ])}
  ${choice("Pilihan 3", "Kari daging yang dimasak sehari sebelumnya dan disimpan suhu ruang cukup dipanaskan ulang", "is-wrong", [
    sentence("前日調理したカレーは冷蔵保存しましょう。", "Kari yang dimasak sehari sebelumnya harus disimpan di kulkas.")
  ])}
  ${choice("Pilihan 4", "Saat apel disimpan di kulkas, masukkan ke kantong plastik dan tutup rapat", "is-correct", [
    sentence("リンゴはエチレンガスを放出し、周囲の果実や野菜の熟成を促す作用があります。", "Apel mengeluarkan gas etilen yang dapat mempercepat pematangan buah dan sayur di sekitarnya."),
    sentence("また、乾燥をふせぐためにビニール袋に入れて密封し、冷蔵庫で保存するのが適切です。", "Selain itu, untuk mencegah kekeringan, apel sebaiknya dimasukkan ke kantong plastik, ditutup rapat, dan disimpan di kulkas.")
  ])}
  ${choice("Pilihan 5", "Makanan beku yang sudah dicairkan dapat disimpan lama jika dibekukan kembali", "is-wrong", [
    sentence("一度解凍した冷凍食品を再冷凍するのは、品質が劣化し、食中毒のリスクが高まるため適切ではありません。", "Membekukan kembali makanan beku yang sudah dicairkan tidak tepat karena kualitasnya menurun dan risiko keracunan makanan meningkat.")
  ])}
  ${section("Kesimpulan", [
    sentence("食品保存では、消費期限と賞味期限の違い、食中毒菌の特性、保存場所とその方法を正しく理解し、衛生的な調理・保存を徹底することが大切です。", "Dalam penyimpanan makanan, penting memahami perbedaan 消費期限 dan 賞味期限, karakteristik bakteri penyebab keracunan makanan, serta tempat dan cara penyimpanan yang benar, lalu menerapkan pengolahan dan penyimpanan yang higienis.")
  ])}
  `),

  "2025-100": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("介護現場では、高齢者の衣類の保管も衛生管理の一環です。", "Di tempat perawatan, penyimpanan pakaian lansia juga merupakan bagian dari manajemen kebersihan."),
    sentence("正しい保管方法を知っておくことで、衣類を清潔で長持ちさせ、カビや虫害を防ぐことができます。", "Dengan mengetahui cara penyimpanan yang benar, pakaian dapat tetap bersih, lebih awet, serta terhindar dari jamur dan kerusakan akibat serangga."),
    sentence("特に高齢者は、衣類の衛生状態が皮膚トラブルや感染症のリスクに直結することもあるため、適切な対応が求められます。", "Khususnya pada lansia, kondisi kebersihan pakaian dapat langsung berkaitan dengan masalah kulit dan risiko infeksi, sehingga respons yang tepat diperlukan.")
  ])}
  ${choice("Pilihan 1", "Saat disimpan di kotak pakaian, kapur anti serangga diletakkan di bawah pakaian yang dilipat", "is-wrong", [
    sentence("防虫剤は揮発した成分がケース内に満遍なく広がることで効果を発揮します。", "Obat anti serangga bekerja ketika komponennya menguap dan menyebar merata di dalam kotak."),
    sentence("そのため、衣類の上部に置くのが正しい方法です。", "Karena itu, cara yang benar adalah meletakkannya di bagian atas pakaian.")
  ])}
  ${choice("Pilihan 2", "Pakaian setelah dry cleaning disimpan tanpa melepas plastiknya", "is-wrong", [
    sentence("ドライクリーニングの後のビニールカバーは、輸送中の汚れ防止用です。", "Plastik penutup setelah dry cleaning digunakan untuk mencegah kotor saat pengangkutan."),
    sentence("ビニールをかけたまま保管すると通気性が悪くなり、湿気がこもりカビや変色の原因になります。", "Jika disimpan tetap memakai plastik, sirkulasi udara buruk, kelembapan terperangkap, dan dapat menyebabkan jamur atau perubahan warna.")
  ])}
  ${choice("Pilihan 3", "Pakaian yang sangat kotor dibuang berdasarkan keputusan care worker", "is-wrong", [
    sentence("衣類の破棄は、利用者本人または家族の同意が必要です。", "Membuang pakaian memerlukan persetujuan pengguna sendiri atau keluarganya."),
    sentence("介護職の独自の判断で破棄することは、本人の尊厳や財産権を侵害する可能性があり、適切ではありません。", "Membuang pakaian berdasarkan keputusan care worker sendiri tidak tepat karena dapat melanggar martabat dan hak milik orang tersebut.")
  ])}
  ${choice("Pilihan 4", "Pakaian yang lembap dilipat dan disimpan di laci", "is-wrong", [
    sentence("湿気を含んだまま保管すると、カビや臭いの原因になります。", "Jika pakaian disimpan dalam keadaan lembap, hal itu dapat menyebabkan jamur dan bau."),
    sentence("衣類は十分に乾燥させてからたたみ、引き出しやケースにしまうことが大切です。", "Pakaian harus dikeringkan dengan cukup terlebih dahulu, baru dilipat dan disimpan di laci atau kotak.")
  ])}
  ${choice("Pilihan 5", "Produk sutra disimpan di bagian atas lemari", "is-correct", [
    sentence("絹製品は湿気に弱く、また害虫の被害を受けやすいため、比較的湿気の少ない箪笥の上段に保管するのが適切です。", "Produk sutra lemah terhadap kelembapan dan mudah terkena serangga, sehingga tepat disimpan di bagian atas lemari yang relatif lebih sedikit lembap."),
    sentence("箪笥の下部は湿気がたまりやすいため、デリケートな衣類の保管は向きません。", "Bagian bawah lemari mudah menumpuk kelembapan, sehingga tidak cocok untuk menyimpan pakaian yang halus.")
  ])}
  ${section("Kesimpulan", [
    sentence("衣類の保管で注意したいポイントは、湿気対策、防虫対策、利用者様の財産権と意思の尊重、保管場所の湿度や通気性を考えるなどが挙げられます。", "Hal yang perlu diperhatikan dalam penyimpanan pakaian antara lain pencegahan lembap, pencegahan serangga, penghormatan terhadap hak milik dan kehendak pengguna, serta mempertimbangkan kelembapan dan sirkulasi udara tempat penyimpanan.")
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
