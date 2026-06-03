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
  "2026-031": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("利用者の家族は、利用者支援に関わる大切な協働相手です。", "Keluarga pengguna adalah mitra kerja sama yang penting dalam dukungan kepada pengguna."),
    sentence("介護福祉職は家族を一方的に指導するのではなく、協働するパートナーとして関係をつくります。", "Care worker tidak hanya mengarahkan keluarga secara sepihak, tetapi membangun hubungan sebagai partner kolaborasi.")
  ])}
  ${choice("Pilihan 1", "Diam menunggu sampai ketegangan hilang", "is-wrong", [
    sentence("関係づくりでは、ただ待つだけでなく、適切に声をかけて信頼関係をつくることが必要です。", "Dalam membangun hubungan, tidak cukup hanya menunggu; perlu menyapa dengan tepat dan membangun kepercayaan.")
  ])}
  ${choice("Pilihan 2", "Membawa pembicaraan dengan tempo care worker", "is-wrong", [
    sentence("介護福祉職のペースで進めると、家族の思いや不安を十分に聞けません。", "Jika mengikuti tempo care worker, perasaan dan kecemasan keluarga tidak cukup didengar.")
  ])}
  ${choice("Pilihan 3", "Mengutamakan keinginan keluarga daripada pengguna", "is-wrong", [
    sentence("家族の意向は大切ですが、支援の中心は利用者本人の意向です。", "Keinginan keluarga penting, tetapi pusat dukungan adalah keinginan pengguna sendiri.")
  ])}
  ${choice("Pilihan 4", "Kontak dengan keluarga dibuat seminimal mungkin", "is-wrong", [
    sentence("必要な情報共有や相談を減らしすぎると、協働した支援が難しくなります。", "Jika berbagi informasi dan konsultasi terlalu dikurangi, dukungan kolaboratif menjadi sulit.")
  ])}
  ${choice("Pilihan 5", "Memperlakukan keluarga sebagai partner kolaborasi dalam dukungan pengguna", "is-correct", [
    sentence("家族を利用者支援で協働するパートナーとして接することが基本姿勢です。", "Sikap dasar yang tepat adalah memperlakukan keluarga sebagai partner kolaborasi dalam dukungan kepada pengguna.")
  ])}
  `),

  "2026-032": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("全盲のAさんは、誰に向けて話しているのかを視覚的に確認できません。", "A yang buta total tidak dapat memastikan secara visual kepada siapa pembicaraan diarahkan."),
    sentence("話す相手の名前を呼んでから話すことで、Aさんも会話の向きが分かりやすくなります。", "Dengan menyebut nama orang yang diajak bicara terlebih dahulu, A lebih mudah memahami arah percakapan.")
  ])}
  ${choice("Pilihan 1", "Meminta A istirahat di kamar karena lelah", "is-wrong", [
    sentence("Aさんが疲れているという根拠はありません。", "Tidak ada dasar bahwa A sedang lelah."),
    sentence("会話の分かりにくさへの支援になっていません。", "Ini tidak membantu kesulitan memahami percakapan.")
  ])}
  ${choice("Pilihan 2", "Memegang tangan A dengan lembut karena ia cemas", "is-wrong", [
    sentence("同意なく身体に触れることは適切ではありません。", "Menyentuh tubuh tanpa persetujuan tidak tepat."),
    sentence("会話の対象を明確にする支援でもありません。", "Ini juga tidak memperjelas siapa yang diajak bicara.")
  ])}
  ${choice("Pilihan 3", "Memanggil nama lawan bicara sebelum berbicara agar A juga paham", "is-correct", [
    sentence("名前を呼んでから話すと、誰に向けた発言かがAさんにも分かります。", "Jika nama dipanggil sebelum berbicara, A dapat memahami kepada siapa ucapan itu ditujukan."),
    sentence("全盲の人への会話支援として適切です。", "Ini tepat sebagai dukungan komunikasi bagi orang yang buta total.")
  ])}
  ${choice("Pilihan 4", "Mengurangi percakapan di ruang makan", "is-wrong", [
    sentence("会話を控えさせると、Aさんの社会参加の機会も減ってしまいます。", "Jika percakapan dikurangi, kesempatan A untuk berpartisipasi sosial juga berkurang.")
  ])}
  ${choice("Pilihan 5", "Memberi tahu bahwa sekarang waktunya makan", "is-wrong", [
    sentence("問題は予定が分からないことではなく、会話の相手が分からないことです。", "Masalahnya bukan tidak tahu jadwal, tetapi tidak tahu siapa yang menjadi lawan bicara.")
  ])}
  `),

  "2026-033": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("Aさんは最初に『お願いがある』と言っていますが、話がそれて何を言いたかったか分からなくなっています。", "A awalnya mengatakan ada permintaan, tetapi pembicaraan melebar sehingga ia lupa apa yang ingin dikatakan."),
    sentence("発言を促すには、最初の目的に戻れるように支援することが大切です。", "Untuk mendorong ucapannya, penting membantu A kembali ke tujuan awal pembicaraan.")
  ])}
  ${choice("Pilihan 1", "Anda sebenarnya tidak ingin menutup restoran ya", "is-wrong", [
    sentence("店を閉めた話題に焦点が移ってしまい、お願いの内容に戻れません。", "Ini memindahkan fokus ke cerita menutup restoran dan tidak membantu kembali ke permintaan awal.")
  ])}
  ${choice("Pilihan 2", "Masakan apa yang Anda kuasai?", "is-wrong", [
    sentence("得意料理の話に広がり、さらに本題から離れてしまいます。", "Pertanyaan ini memperluas pembicaraan ke masakan favorit dan makin menjauh dari inti.")
  ])}
  ${choice("Pilihan 3", "Tidak usah memikirkan juru masak", "is-wrong", [
    sentence("Aさんの気持ちを否定的に流す表現であり、発言を促す対応ではありません。", "Ini mengalihkan perasaan A secara kurang menerima dan tidak mendorong pembicaraan.")
  ])}
  ${choice("Pilihan 4", "Apakah ada bagian tubuh yang tidak enak?", "is-wrong", [
    sentence("体調不良の確認に話が変わり、最初のお願いを確認できません。", "Pembicaraan berubah menjadi pengecekan kondisi tubuh dan tidak mengonfirmasi permintaan awal.")
  ])}
  ${choice("Pilihan 5", "Bukankah ada sesuatu yang ingin Anda minta?", "is-correct", [
    sentence("最初の『お願いがある』という発言に戻る声かけです。", "Ini mengembalikan pembicaraan ke ucapan awal bahwa A memiliki permintaan."),
    sentence("記憶障害のある人が話の目的を思い出す助けになります。", "Ini membantu orang dengan gangguan memori mengingat tujuan pembicaraan.")
  ])}
  `),

  "2026-034": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("客観的事実とは、見たり測ったりして確認できる事実です。", "Fakta objektif adalah hal yang dapat dilihat, diukur, atau dikonfirmasi."),
    sentence("気持ちの推測や印象は客観的事実ではありません。", "Dugaan perasaan atau kesan bukan fakta objektif.")
  ])}
  ${choice("Pilihan 1", "A pasti senang", "is-wrong", [
    sentence("楽しかったかどうかは推測です。", "Apakah A senang adalah dugaan."),
    sentence("客観的事実ではありません。", "Itu bukan fakta objektif.")
  ])}
  ${choice("Pilihan 2", "A menyisakan roti sarapan", "is-correct", [
    sentence("パンを残したことは観察できる事実です。", "Menyisakan roti adalah fakta yang dapat diamati."),
    sentence("そのため、客観的事実に該当します。", "Karena itu, ini termasuk fakta objektif.")
  ])}
  ${choice("Pilihan 3", "A tampak ingin mengatakan sesuatu", "is-wrong", [
    sentence("何か言いたそうという表現は観察者の印象です。", "Ungkapan tampak ingin mengatakan sesuatu adalah kesan pengamat.")
  ])}
  ${choice("Pilihan 4", "Saya pikir A cemas", "is-wrong", [
    sentence("不安だったと思う、は気持ちの推測です。", "Saya pikir cemas adalah dugaan perasaan.")
  ])}
  ${choice("Pilihan 5", "A terlihat bosan", "is-wrong", [
    sentence("退屈そうという表現は主観的な判断です。", "Terlihat bosan adalah penilaian subjektif.")
  ])}
  `),

  "2026-035": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("生活支援では、利用者の身体面だけでなく、心理面、生活歴、環境、希望など全体像をとらえます。", "Dalam dukungan hidup, care worker melihat gambaran menyeluruh: fisik, psikologis, riwayat hidup, lingkungan, dan harapan pengguna."),
    sentence("できないことを単に代行するのではなく、その人らしい生活を支えることが大切です。", "Yang penting bukan sekadar menggantikan hal yang tidak bisa dilakukan, tetapi mendukung kehidupan yang sesuai dengan orang tersebut.")
  ])}
  ${choice("Pilihan 1", "Fokus menggantikan hal yang tidak bisa dilakukan", "is-wrong", [
    sentence("代行だけに重点を置くと、自立支援につながりにくくなります。", "Jika hanya fokus menggantikan, dukungan kemandirian menjadi sulit.")
  ])}
  ${choice("Pilihan 2", "Memahami gambaran utuh pengguna dan mendukungnya", "is-correct", [
    sentence("利用者の全体像をとらえることは生活支援の基本です。", "Memahami gambaran utuh pengguna adalah dasar dukungan hidup."),
    sentence("その人に合った支援につながります。", "Ini mengarah pada dukungan yang sesuai dengan orang tersebut.")
  ])}
  ${choice("Pilihan 3", "Membuat pengguna bisa melakukan semuanya sendiri", "is-wrong", [
    sentence("すべてを一人でできるようにすることが現実的・適切とは限りません。", "Membuat pengguna melakukan semuanya sendiri tidak selalu realistis atau tepat.")
  ])}
  ${choice("Pilihan 4", "Menjadikan efisiensi hidup sebagai tujuan", "is-wrong", [
    sentence("効率だけを目標にすると、本人の思いや生活の質が軽視されます。", "Jika hanya efisiensi yang menjadi tujuan, perasaan dan kualitas hidup pengguna dapat terabaikan.")
  ])}
  ${choice("Pilihan 5", "Mendampingi dengan rasa kasihan", "is-wrong", [
    sentence("同情ではなく、尊厳を尊重した専門的な支援が必要です。", "Yang diperlukan bukan rasa kasihan, tetapi dukungan profesional yang menghormati martabat.")
  ])}
  `),

  "2026-036": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("快適な室内環境では、換気、温湿度、照明、音、色の見やすさなどを整えます。", "Lingkungan kamar yang nyaman perlu mengatur ventilasi, suhu dan kelembapan, pencahayaan, suara, serta keterlihatan warna."),
    sentence("換気は感染予防や臭気対策にも大切です。", "Ventilasi penting untuk pencegahan infeksi dan mengurangi bau.")
  ])}
  ${choice("Pilihan 1", "Membuat jalur angin dan melakukan ventilasi", "is-correct", [
    sentence("風の通り道をつくると、効率よく換気できます。", "Membuat jalur angin membuat ventilasi lebih efektif."),
    sentence("室内環境を快適に保つ対応として適切です。", "Ini tepat untuk menjaga lingkungan kamar tetap nyaman.")
  ])}
  ${choice("Pilihan 2", "Pegangan dibuat warna sama dengan wallpaper", "is-wrong", [
    sentence("手すりは壁と区別しやすい色にするほうが安全です。", "Pegangan lebih aman jika warnanya mudah dibedakan dari dinding.")
  ])}
  ${choice("Pilihan 3", "Sumber cahaya lampu tidur langsung mengenai mata pengguna", "is-wrong", [
    sentence("光が直接目に当たるとまぶしく、不快や睡眠妨害につながります。", "Cahaya langsung ke mata membuat silau dan dapat mengganggu kenyamanan serta tidur.")
  ])}
  ${choice("Pilihan 4", "Kelembapan dijaga tinggi untuk mencegah jamur", "is-wrong", [
    sentence("湿度が高すぎるとカビが発生しやすくなります。", "Kelembapan yang terlalu tinggi justru memudahkan jamur tumbuh.")
  ])}
  ${choice("Pilihan 5", "Memakai lantai keras agar suara sepatu kecil", "is-wrong", [
    sentence("硬い床材は音が響きやすく、転倒時の衝撃も強くなります。", "Lantai keras cenderung memantulkan suara dan memberi benturan lebih kuat saat jatuh.")
  ])}
  `),

  "2026-037": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("パーキンソン病では、小刻み歩行やすくみ足がみられることがあります。", "Pada penyakit Parkinson, dapat muncul langkah kecil-kecil dan freezing gait."),
    sentence("床に歩幅の目印をつけると、歩き出しや歩行リズムを助けることがあります。", "Memberi tanda langkah di lantai dapat membantu mulai berjalan dan menjaga ritme langkah.")
  ])}
  ${choice("Pilihan 1", "Memasang ramp di perbedaan tinggi pintu masuk", "is-wrong", [
    sentence("スロープが必要な場合もありますが、パーキンソン病のすくみ足への代表的対応ではありません。", "Ramp bisa diperlukan dalam kondisi tertentu, tetapi bukan respons khas untuk freezing gait pada Parkinson.")
  ])}
  ${choice("Pilihan 2", "Memberi tanda di lantai koridor sesuai panjang langkah", "is-correct", [
    sentence("目印は足を出すきっかけになり、歩行を助けます。", "Tanda di lantai menjadi pemicu untuk melangkah dan membantu berjalan."),
    sentence("パーキンソン病の住環境の工夫として適切です。", "Ini tepat sebagai penyesuaian lingkungan rumah bagi orang dengan Parkinson.")
  ])}
  ${choice("Pilihan 3", "Menumpuk karpet berbeda ukuran di ruang tamu", "is-wrong", [
    sentence("カーペットの段差やめくれは転倒リスクになります。", "Perbedaan tinggi atau lipatan karpet meningkatkan risiko jatuh.")
  ])}
  ${choice("Pilihan 4", "Menata furnitur agar ruang gerak sempit", "is-wrong", [
    sentence("移動空間が狭いと転倒や接触の危険が高まります。", "Ruang gerak yang sempit meningkatkan risiko jatuh atau terbentur.")
  ])}
  ${choice("Pilihan 5", "Ruang tamu di lantai 1 dan kamar mandi di lantai 2", "is-wrong", [
    sentence("階段移動が増えると転倒リスクが高まります。", "Jika harus sering naik turun tangga, risiko jatuh meningkat.")
  ])}
  `),

  "2026-038": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("歩行が不安定で意欲が低下している人には、安全に成功体験を積める支援が大切です。", "Untuk orang dengan jalan tidak stabil dan motivasi bergerak menurun, penting memberi dukungan agar ia dapat merasakan keberhasilan dengan aman."),
    sentence("達成可能な目標を設定すると、自信と意欲につながります。", "Menetapkan target yang dapat dicapai membantu membangun percaya diri dan motivasi.")
  ])}
  ${choice("Pilihan 1", "Menghindari alat bantu dan mendorong jalan mandiri", "is-wrong", [
    sentence("福祉用具は安全な移動を支えるために活用します。", "Alat bantu kesejahteraan digunakan untuk mendukung mobilitas yang aman."),
    sentence("避けることが自立支援とは限りません。", "Menghindarinya tidak selalu berarti mendukung kemandirian.")
  ])}
  ${choice("Pilihan 2", "Memprioritaskan fungsi berjalan daripada menjelaskan tujuan bergerak", "is-wrong", [
    sentence("移動の目的を理解することは意欲につながります。", "Memahami tujuan bergerak dapat meningkatkan motivasi.")
  ])}
  ${choice("Pilihan 3", "Menetapkan jarak target berjalan yang dapat dicapai agar mendapat pengalaman berhasil", "is-correct", [
    sentence("小さな成功体験を重ねることで、移動への不安を減らし意欲を高められます。", "Dengan mengulang pengalaman berhasil kecil, kecemasan bergerak dapat berkurang dan motivasi meningkat."),
    sentence("達成可能な目標設定は適切です。", "Menetapkan target yang dapat dicapai adalah tepat.")
  ])}
  ${choice("Pilihan 4", "Mengurangi area gerak sesuai ketidakstabilan berjalan", "is-wrong", [
    sentence("過度に範囲を縮小すると廃用や意欲低下につながります。", "Membatasi area terlalu banyak dapat menyebabkan disuse dan penurunan motivasi.")
  ])}
  ${choice("Pilihan 5", "Care worker menetapkan target berjalan setiap hari walau pengguna tidak berharap", "is-wrong", [
    sentence("本人の希望や状態を無視して目標を決めるのは適切ではありません。", "Menetapkan target tanpa memperhatikan keinginan dan kondisi pengguna tidak tepat.")
  ])}
  `),

  "2026-039": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("移乗では、前傾姿勢をとることで重心が前に移り、立ち上がりやすくなります。", "Saat transfer, posisi condong ke depan memindahkan pusat berat tubuh ke depan sehingga lebih mudah berdiri."),
    sentence("右片麻痺では安全確認と患側への配慮が必要です。", "Pada hemiplegia kanan, perlu memastikan keselamatan dan memperhatikan sisi yang lumpuh.")
  ])}
  ${choice("Pilihan 1", "Bangun melalui posisi miring kanan", "is-wrong", [
    sentence("右片麻痺では患側である右側を下にすると負担がかかります。", "Pada hemiplegia kanan, jika sisi kanan yang lumpuh berada di bawah, beban pada sisi itu meningkat.")
  ])}
  ${choice("Pilihan 2", "Berdiri di sisi kiri pengguna saat duduk di tepi tempat tidur", "is-wrong", [
    sentence("介助者は基本的に不安定な側、つまり麻痺側に配慮して位置を取ります。", "Pemberi bantuan pada prinsipnya memperhatikan sisi yang tidak stabil, yaitu sisi lumpuh.")
  ])}
  ${choice("Pilihan 3", "Meletakkan kursi roda di sisi kanan pengguna", "is-wrong", [
    sentence("移乗では健側を活用できる位置に車いすを置くのが基本です。", "Dalam transfer, kursi roda pada dasarnya ditempatkan agar sisi sehat dapat dimanfaatkan.")
  ])}
  ${choice("Pilihan 4", "Foot support kursi roda dibiarkan turun", "is-wrong", [
    sentence("移乗時はフットサポートを上げて、足が引っかからないようにします。", "Saat transfer, foot support dinaikkan agar kaki tidak tersangkut.")
  ])}
  ${choice("Pilihan 5", "Saat transfer, mendorong pengguna mengambil posisi condong ke depan", "is-correct", [
    sentence("前傾姿勢にすると重心移動がしやすく、立ち上がりや移乗が安定します。", "Posisi condong ke depan memudahkan perpindahan pusat berat dan membuat berdiri serta transfer lebih stabil."),
    sentence("そのため、この選択肢が適切です。", "Karena itu, pilihan ini tepat.")
  ])}
  `),

  "2026-040": (q) => buildManual(q, `
  ${section("Inti Pembahasan", [
    sentence("視覚障害者を誘導するときは、介護福祉職が半歩前を歩き、利用者に腕を持ってもらうのが基本です。", "Saat menuntun orang dengan gangguan penglihatan, prinsipnya care worker berjalan setengah langkah di depan dan pengguna memegang lengan care worker."),
    sentence("階段では事前に声をかけ、段差の前で一度止まることが安全につながります。", "Di tangga, memberi tahu sebelumnya dan berhenti di depan tangga membantu keselamatan.")
  ])}
  ${choice("Pilihan 1", "Care worker berjalan setengah langkah di belakang sambil menopang punggung", "is-wrong", [
    sentence("誘導者は利用者の半歩前を歩くのが基本です。", "Pemandu pada dasarnya berjalan setengah langkah di depan pengguna.")
  ])}
  ${choice("Pilihan 2", "Care worker berjalan sambil menyentuh tongkat putih", "is-wrong", [
    sentence("白杖は利用者にとって大切な確認手段なので、介護福祉職が触れて妨げてはいけません。", "Tongkat putih adalah alat penting bagi pengguna untuk mengecek lingkungan, sehingga care worker tidak boleh menyentuh dan mengganggunya.")
  ])}
  ${choice("Pilihan 3", "Di lorong sempit, care worker berjalan di belakang pengguna", "is-wrong", [
    sentence("狭い通路では誘導者が腕を後ろに回すなどして前を歩き、利用者を導きます。", "Di lorong sempit, pemandu tetap di depan dengan menyesuaikan posisi lengan untuk menuntun pengguna.")
  ])}
  ${choice("Pilihan 4", "Saat memakai tangga, care worker memberi tahu dan berhenti di depan tangga", "is-correct", [
    sentence("階段の前で声かけして止まることで、利用者は段差を予測できます。", "Dengan memberi tahu dan berhenti di depan tangga, pengguna dapat memprediksi adanya tangga."),
    sentence("安全な誘導として適切です。", "Ini tepat sebagai tuntunan yang aman.")
  ])}
  ${choice("Pilihan 5", "Mengayunkan lengan yang dipegang pengguna saat berjalan", "is-wrong", [
    sentence("利用者が握っている上肢を振ると、姿勢が不安定になり危険です。", "Mengayunkan lengan yang dipegang pengguna dapat membuat postur tidak stabil dan berbahaya.")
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
