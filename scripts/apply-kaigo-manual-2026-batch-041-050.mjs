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
  "2026-041": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("ICFの『心身機能・身体構造』は、体の働きや体の構造に関する視点です。", "Dalam ICF, fungsi tubuh dan struktur tubuh adalah sudut pandang tentang kerja tubuh dan bagian tubuh."),
    sentence("身じたくの目的の中で、体温調整は体の生理的機能に関わります。", "Dalam tujuan berpakaian dan merapikan diri, pengaturan suhu tubuh berkaitan dengan fungsi fisiologis tubuh.")
  ])}
  ${choice("Pilihan 1", "Mengatur suhu tubuh", "is-correct", [
    sentence("体温を調整することは心身機能の観点に当てはまります。", "Mengatur suhu tubuh termasuk sudut pandang fungsi tubuh."),
    sentence("そのため、この選択肢が正解です。", "Karena itu, pilihan ini benar.")
  ])}
  ${choice("Pilihan 2", "Menjaga tubuh tetap bersih", "is-wrong", [
    sentence("身体を清潔に保つことはセルフケアや活動の観点に近い内容です。", "Menjaga tubuh bersih lebih dekat dengan self-care atau aktivitas.")
  ])}
  ${choice("Pilihan 3", "Melakukan self-care", "is-wrong", [
    sentence("セルフケアはICFでは主に活動の領域として考えます。", "Self-care dalam ICF terutama dipikirkan sebagai ranah aktivitas.")
  ])}
  ${choice("Pilihan 4", "Mengekspresikan diri", "is-wrong", [
    sentence("服装で自分を表現することは心理面や参加の視点に近いです。", "Mengekspresikan diri melalui pakaian lebih dekat dengan aspek psikologis atau partisipasi.")
  ])}
  ${choice("Pilihan 5", "Menyesuaikan hubungan dengan sekitar", "is-wrong", [
    sentence("周囲との人間関係は参加や環境との関係に関わる内容です。", "Hubungan dengan sekitar berkaitan dengan partisipasi dan lingkungan.")
  ])}
  `),

  "2026-042": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("口腔ケアでは、誤嚥を防ぎながら歯垢を確実に除去することが大切です。", "Dalam perawatan mulut, penting menghilangkan plak dengan baik sambil mencegah aspirasi."),
    sentence("歯ブラシは歯を1、2本ずつ丁寧に磨くのが基本です。", "Prinsipnya, sikat gigi digunakan untuk membersihkan satu atau dua gigi secara teliti.")
  ])}
  ${choice("Pilihan 1", "Dilakukan dalam posisi telentang", "is-wrong", [
    sentence("仰臥位では唾液や水分を誤嚥しやすくなります。", "Dalam posisi telentang, saliva atau air lebih mudah teraspirasi."),
    sentence("可能なら座位や上体を起こした姿勢で行います。", "Jika memungkinkan, lakukan dalam posisi duduk atau tubuh bagian atas dinaikkan.")
  ])}
  ${choice("Pilihan 2", "Menghilangkan plak dengan berkumur", "is-wrong", [
    sentence("うがいだけでは歯垢を十分に除去できません。", "Berkumur saja tidak cukup menghilangkan plak.")
  ])}
  ${choice("Pilihan 3", "Menyikat satu atau dua gigi sekaligus", "is-correct", [
    sentence("歯ブラシで1、2本ずつ磨くと、歯垢を丁寧に除去できます。", "Dengan menyikat satu atau dua gigi sekaligus, plak dapat dibersihkan dengan teliti."),
    sentence("介護が必要な利用者への口腔ケアとして適切です。", "Ini tepat sebagai perawatan mulut untuk pengguna yang membutuhkan bantuan.")
  ])}
  ${choice("Pilihan 4", "Sponge brush digunakan dalam keadaan kering", "is-wrong", [
    sentence("乾いたスポンジブラシは粘膜を傷つける可能性があります。", "Sponge brush kering dapat melukai mukosa."),
    sentence("湿らせて使用します。", "Gunakan setelah dibasahi.")
  ])}
  ${choice("Pilihan 5", "Gigi palsu sebagian tetap dipakai", "is-wrong", [
    sentence("義歯は外して清掃し、口腔内も確認します。", "Gigi palsu perlu dilepas untuk dibersihkan dan rongga mulut juga diperiksa.")
  ])}
  `),

  "2026-043": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("片麻痺の衣服着脱では、『着るときは患側から、脱ぐときは健側から』が基本です。", "Pada berpakaian untuk hemiplegia, prinsipnya: saat memakai mulai dari sisi lumpuh, saat melepas mulai dari sisi sehat."),
    sentence("右片麻痺では、着るときに右袖を先にしっかり通します。", "Pada hemiplegia kanan, saat memakai baju, lengan kanan dimasukkan lebih dulu dengan baik.")
  ])}
  ${choice("Pilihan 1", "Melepas dari lengan kanan setelah menurunkan bahu kiri", "is-wrong", [
    sentence("脱ぐときは健側である左側から抜くのが基本です。", "Saat melepas, prinsipnya mulai dari sisi sehat, yaitu kiri.")
  ])}
  ${choice("Pilihan 2", "Melepas dari lengan kanan setelah menurunkan bahu kanan", "is-wrong", [
    sentence("患側の右から先に抜くと負担がかかりやすくなります。", "Jika sisi kanan yang lumpuh dilepas lebih dulu, beban pada sisi itu mudah bertambah.")
  ])}
  ${choice("Pilihan 3", "Meletakkan kerah menghadap depan di atas paha", "is-wrong", [
    sentence("前開き上着の着脱説明として中心となるポイントではありません。", "Ini bukan poin utama dalam penjelasan memakai/melepas baju depan terbuka.")
  ])}
  ${choice("Pilihan 4", "Saat memakai, masukkan lengan kanan sampai siku lalu lengan kiri", "is-wrong", [
    sentence("右袖は肘までではなく、肩までしっかり通す必要があります。", "Lengan kanan perlu dimasukkan sampai bahu, bukan hanya sampai siku.")
  ])}
  ${choice("Pilihan 5", "Saat memakai, masukkan lengan kanan sampai bahu lalu lengan kiri", "is-correct", [
    sentence("右片麻痺では、着るときに患側である右袖を肩まで通してから健側を通します。", "Pada hemiplegia kanan, saat memakai baju, sisi kanan yang lumpuh dimasukkan sampai bahu terlebih dahulu, lalu sisi sehat."),
    sentence("これが安全で着やすい説明です。", "Ini adalah penjelasan yang aman dan mudah dilakukan.")
  ])}
  `),

  "2026-044": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("施設での食事支援では、栄養摂取だけでなく、食事を楽しめる環境づくりも大切です。", "Dalam dukungan makan di fasilitas, bukan hanya asupan gizi yang penting, tetapi juga suasana yang membuat makan terasa menyenangkan."),
    sentence("会話や雰囲気、照明、換気などを整えます。", "Percakapan, suasana, pencahayaan, dan ventilasi perlu diperhatikan.")
  ])}
  ${choice("Pilihan 1", "Ventilasi ruang makan tidak diperlukan", "is-wrong", [
    sentence("食堂の換気は臭気対策や感染予防のために必要です。", "Ventilasi ruang makan diperlukan untuk mengurangi bau dan mencegah infeksi.")
  ])}
  ${choice("Pilihan 2", "Selama makan, percakapan dihindari", "is-wrong", [
    sentence("会話は食事の楽しさや交流につながります。", "Percakapan dapat membuat makan lebih menyenangkan dan mendukung interaksi sosial."),
    sentence("誤嚥に注意しながら、無理に控えさせる必要はありません。", "Dengan tetap memperhatikan risiko aspirasi, percakapan tidak perlu dipaksa dihentikan.")
  ])}
  ${choice("Pilihan 3", "Menciptakan suasana agar makan menyenangkan", "is-correct", [
    sentence("食事が楽しくなる雰囲気づくりは、食欲やQOLにもつながります。", "Menciptakan suasana makan yang menyenangkan berkaitan dengan nafsu makan dan QOL."),
    sentence("施設での食事支援として適切です。", "Ini tepat sebagai dukungan makan di fasilitas.")
  ])}
  ${choice("Pilihan 4", "Piring pengguna yang selesai makan langsung dibereskan", "is-wrong", [
    sentence("すぐに下膳すると、まだ食べている人が急かされる雰囲気になります。", "Jika langsung dibereskan, pengguna lain yang masih makan dapat merasa terburu-buru.")
  ])}
  ${choice("Pilihan 5", "Pencahayaan dibuat 25 lux atau kurang", "is-wrong", [
    sentence("25ルクス以下では暗すぎて、食事や食器の確認がしにくくなります。", "25 lux atau kurang terlalu gelap, sehingga makanan dan alat makan sulit dilihat.")
  ])}
  `),

  "2026-045": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("椅子で食事をするときは、安定した座位を保つことが大切です。", "Saat makan di kursi, penting menjaga posisi duduk yang stabil."),
    sentence("足底を床につけると、姿勢が安定し、嚥下もしやすくなります。", "Jika telapak kaki menapak lantai, postur menjadi stabil dan menelan lebih mudah.")
  ])}
  ${choice("Pilihan 1", "Menapak lantai dengan telapak kaki", "is-correct", [
    sentence("足底を床につけると体幹が安定します。", "Saat telapak kaki menapak lantai, batang tubuh menjadi stabil."),
    sentence("食事をしやすい姿勢として適切です。", "Ini tepat sebagai posisi yang memudahkan makan.")
  ])}
  ${choice("Pilihan 2", "Jarak meja dan tubuh 30 cm", "is-wrong", [
    sentence("テーブルが遠すぎると前かがみになり、食べにくくなります。", "Jika meja terlalu jauh, pengguna harus membungkuk ke depan dan makan menjadi sulit.")
  ])}
  ${choice("Pilihan 3", "Duduk dangkal di kursi", "is-wrong", [
    sentence("浅く座ると姿勢が不安定になります。", "Duduk dangkal membuat postur tidak stabil.")
  ])}
  ${choice("Pilihan 4", "Miringkan batang tubuh ke belakang", "is-wrong", [
    sentence("体幹を後ろに傾けると嚥下しにくく、誤嚥リスクが高まります。", "Memiringkan batang tubuh ke belakang membuat menelan lebih sulit dan meningkatkan risiko aspirasi.")
  ])}
  ${choice("Pilihan 5", "Mengangkat dagu", "is-wrong", [
    sentence("顎を上げると飲み込みにくくなり、誤嚥の危険があります。", "Mengangkat dagu membuat menelan lebih sulit dan meningkatkan bahaya aspirasi.")
  ])}
  `),

  "2026-046": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("咀嚼機能が低下している人には、一口量を少なくし、ゆっくり食べられる支援が必要です。", "Untuk orang dengan fungsi mengunyah menurun, perlu dukungan agar satu suapan kecil dan makan dilakukan perlahan."),
    sentence("一口量の目安はティースプーンに軽く一杯程度です。", "Ukuran satu suapan kira-kira satu sendok teh ringan.")
  ])}
  ${choice("Pilihan 1", "Makan seperti mengisap dengan sendok besar", "is-wrong", [
    sentence("大きいスプーンは一口量が多くなり、窒息や誤嚥のリスクがあります。", "Sendok besar membuat suapan terlalu banyak dan meningkatkan risiko tersedak atau aspirasi.")
  ])}
  ${choice("Pilihan 2", "Satu suapan sekitar satu sendok teh ringan", "is-correct", [
    sentence("少量にすると咀嚼しやすく、安全に食べやすくなります。", "Jumlah kecil lebih mudah dikunyah dan lebih aman untuk dimakan."),
    sentence("咀嚼機能が低下した人への食事介護として適切です。", "Ini tepat untuk bantuan makan pada orang dengan fungsi mengunyah menurun.")
  ])}
  ${choice("Pilihan 3", "Urutan makan ditentukan care worker", "is-wrong", [
    sentence("食べる順番は本人の希望や状態を確認しながら支援します。", "Urutan makan didukung sambil memperhatikan keinginan dan kondisi pengguna.")
  ])}
  ${choice("Pilihan 4", "Sendok diletakkan di bagian belakang lidah", "is-wrong", [
    sentence("舌の奥に入れると誤嚥や不快感につながります。", "Meletakkan sendok di bagian belakang lidah dapat menyebabkan aspirasi atau rasa tidak nyaman.")
  ])}
  ${choice("Pilihan 5", "Begitu mulai mengunyah, langsung masukkan makanan berikutnya", "is-wrong", [
    sentence("飲み込んだことを確認してから次の一口を入れます。", "Suapan berikutnya diberikan setelah memastikan makanan sebelumnya sudah ditelan.")
  ])}
  `),

  "2026-047": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("嚥下機能が低下している人が食事中に表情のこわばりや浅い呼吸を示した場合、誤嚥や窒息の可能性を考えます。", "Jika orang dengan fungsi menelan menurun menunjukkan ekspresi kaku dan napas dangkal saat makan, pikirkan kemungkinan aspirasi atau tersedak."),
    sentence("医療職へ報告しながら、まず口腔内の状況を確認します。", "Sambil melapor ke tenaga medis, langkah pertama adalah memeriksa kondisi rongga mulut.")
  ])}
  ${choice("Pilihan 1", "Mengukur tekanan darah", "is-wrong", [
    sentence("血圧測定より先に、食物が口腔内に残っていないか確認する必要があります。", "Sebelum mengukur tekanan darah, perlu memastikan apakah ada makanan tertinggal di rongga mulut.")
  ])}
  ${choice("Pilihan 2", "Mengamati kondisi rongga mulut", "is-correct", [
    sentence("口腔内に食物が残っているか、詰まりがないかを確認します。", "Periksa apakah makanan tersisa di mulut atau ada sumbatan."),
    sentence("嚥下トラブルが疑われる場面で最初に行う対応として適切です。", "Ini tepat sebagai respons pertama saat dicurigai masalah menelan.")
  ])}
  ${choice("Pilihan 3", "Mendorong pursed-lip breathing", "is-wrong", [
    sentence("口すぼめ呼吸は呼吸困難への対応の一つですが、食事中の嚥下トラブルへの最初の対応ではありません。", "Pursed-lip breathing dapat digunakan pada sesak napas, tetapi bukan respons pertama pada masalah menelan saat makan.")
  ])}
  ${choice("Pilihan 4", "Membaringkan telentang di tempat", "is-wrong", [
    sentence("仰臥位にすると誤嚥リスクが高まります。", "Posisi telentang meningkatkan risiko aspirasi.")
  ])}
  ${choice("Pilihan 5", "Segera minum obat", "is-wrong", [
    sentence("介護福祉職の判断で薬を服用させる対応ではありません。", "Care worker tidak boleh memberikan obat berdasarkan penilaian sendiri.")
  ])}
  `),

  "2026-048": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("ベッド上の陰部洗浄では、清潔保持だけでなく羞恥心への配慮と保温が大切です。", "Pada pembersihan area genital di tempat tidur, selain kebersihan, perlu memperhatikan rasa malu dan menjaga kehangatan."),
    sentence("バスタオルで両下肢を包むことで露出を少なくし、保温にもつながります。", "Membungkus kedua tungkai dengan handuk mandi mengurangi paparan tubuh dan membantu menjaga kehangatan.")
  ])}
  ${choice("Pilihan 1", "Menggunakan sarung tangan steril", "is-wrong", [
    sentence("陰部洗浄では通常、清潔な手袋を使用します。", "Pada pembersihan genital biasanya digunakan sarung tangan bersih, bukan steril."),
    sentence("滅菌手袋までは必要ありません。", "Sarung tangan steril tidak diperlukan.")
  ])}
  ${choice("Pilihan 2", "Memindahkan tubuh bagian atas ke tepi depan tempat tidur", "is-wrong", [
    sentence("転落の危険があるため、体を端に寄せすぎるのは不適切です。", "Memindahkan tubuh terlalu ke tepi tidak tepat karena ada risiko jatuh.")
  ])}
  ${choice("Pilihan 3", "Membungkus kedua tungkai dengan handuk mandi", "is-correct", [
    sentence("両下肢をバスタオルで包むと、羞恥心への配慮と保温ができます。", "Membungkus kedua tungkai dengan handuk mandi membantu menjaga privasi dan kehangatan."),
    sentence("陰部洗浄の介護として適切です。", "Ini tepat dalam bantuan pembersihan area genital.")
  ])}
  ${choice("Pilihan 4", "Menggunakan air 43 derajat saat mencuci", "is-wrong", [
    sentence("43℃は熱すぎる可能性があります。", "43 derajat dapat terlalu panas."),
    sentence("皮膚状態を確認しながら適温で行います。", "Gunakan suhu yang sesuai sambil mengecek kondisi kulit.")
  ])}
  ${choice("Pilihan 5", "Setelah selesai, mengeringkan air dengan handuk hangat", "is-wrong", [
    sentence("終了後は乾いたタオルで水分を拭き取ります。", "Setelah selesai, air dikeringkan dengan handuk kering."),
    sentence("蒸しタオルでは水分が残りやすくなります。", "Handuk hangat lembap dapat membuat air tetap tersisa.")
  ])}
  `),

  "2026-049": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("腹部の清拭では、基本的に腸の走行や皮膚への刺激を意識して、やさしく拭きます。", "Saat membersihkan abdomen dengan lap, prinsipnya mengusap dengan lembut sambil memperhatikan arah usus dan stimulasi kulit."),
    sentence("図の問題では、正しい拭く方向を示している選択肢を選びます。", "Pada soal gambar ini, pilih gambar yang menunjukkan arah usapan yang benar.")
  ])}
  ${choice("Pilihan 1", "Gambar 1", "is-wrong", [
    sentence("基本的な腹部清拭の方向としては適切ではありません。", "Ini tidak sesuai sebagai arah dasar pembersihan abdomen.")
  ])}
  ${choice("Pilihan 2", "Gambar 2", "is-correct", [
    sentence("図2は基本的な腹部清拭の方向として適切です。", "Gambar 2 menunjukkan arah dasar pembersihan abdomen yang tepat."),
    sentence("腹部は力を入れすぎず、皮膚状態を確認しながら拭くことが大切です。", "Pada abdomen, jangan menekan terlalu kuat dan bersihkan sambil mengecek kondisi kulit.")
  ])}
  ${choice("Pilihan 3", "Gambar 3", "is-wrong", [
    sentence("腹部清拭の基本的な方向とは異なります。", "Arah ini berbeda dari prinsip dasar pembersihan abdomen.")
  ])}
  ${choice("Pilihan 4", "Gambar 4", "is-wrong", [
    sentence("矢印の方向が基本的な清拭方法として適切ではありません。", "Arah panah ini tidak tepat sebagai metode pembersihan dasar.")
  ])}
  ${choice("Pilihan 5", "Gambar 5", "is-wrong", [
    sentence("基本的な腹部清拭として選ぶ図ではありません。", "Ini bukan gambar yang dipilih untuk pembersihan abdomen dasar.")
  ])}
  `),

  "2026-050": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("C5頚髄損傷では、四肢の機能に大きな制限があり、浴槽への出入りには大きな介助が必要です。", "Pada cedera medula servikal C5, fungsi anggota gerak sangat terbatas dan keluar masuk bathtub membutuhkan bantuan besar."),
    sentence("安全に浴槽へ移動するためには、入浴用リフトが適切です。", "Untuk berpindah ke bathtub dengan aman, lift mandi adalah alat yang tepat.")
  ])}
  ${choice("Pilihan 1", "Transfer board/platform", "is-wrong", [
    sentence("移乗台はある程度自分で移乗できる人に向きます。", "Transfer platform lebih cocok untuk orang yang masih dapat transfer sampai batas tertentu."),
    sentence("C5損傷で褥瘡もあるAさんには支援が不十分です。", "Untuk A dengan cedera C5 dan risiko luka tekan, dukungannya tidak cukup.")
  ])}
  ${choice("Pilihan 2", "Bath board", "is-wrong", [
    sentence("バスボードも浴槽への移乗を助けますが、上肢機能が大きく制限された人には不十分です。", "Bath board membantu transfer ke bathtub, tetapi tidak cukup untuk orang dengan fungsi lengan sangat terbatas.")
  ])}
  ${choice("Pilihan 3", "Lift mandi", "is-correct", [
    sentence("入浴用リフトは、身体を支えて浴槽へ安全に移動するための福祉用具です。", "Lift mandi adalah alat bantu untuk menopang tubuh dan memindahkan pengguna ke bathtub dengan aman."),
    sentence("C5頚髄損傷のAさんの入浴介護として最も適切です。", "Ini paling tepat untuk bantuan mandi A dengan cedera medula servikal C5.")
  ])}
  ${choice("Pilihan 4", "Pegangan bathtub", "is-wrong", [
    sentence("浴槽用手すりは握って体を支える力が必要です。", "Pegangan bathtub membutuhkan kemampuan menggenggam dan menopang tubuh."),
    sentence("Aさんの状態では十分ではありません。", "Untuk kondisi A, ini tidak cukup.")
  ])}
  ${choice("Pilihan 5", "Mat anti-slip", "is-wrong", [
    sentence("滑り止めマットは転倒予防に役立ちますが、浴槽への移動そのものを支える用具ではありません。", "Mat anti-slip membantu mencegah jatuh, tetapi tidak mendukung proses berpindah ke bathtub itu sendiri.")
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
