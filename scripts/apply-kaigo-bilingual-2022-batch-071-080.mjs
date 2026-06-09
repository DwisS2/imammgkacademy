import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataPath = path.join(__dirname, "..", "lib", "kaigofukushi", "imported-questions-kakomonn.json");
const esc = (value) => value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const paragraph = ([ja, id], className = "") => `<p${className ? ` class="${className}"` : ""}><strong>日本語：</strong>${esc(ja)}<br><strong>Indonesia:</strong> ${esc(id)}</p>`;
const explanation = (entry, correctIndex) => `<div class="kaigo-id-explanation kaigo-id-manual">${[
  ...entry.overview.map((pair) => paragraph(pair)),
  ...entry.choices.map((pair, index) => paragraph(pair, `kaigo-id-choice${index + 1 === correctIndex ? " is-correct" : ""}`)),
  paragraph(entry.point, "kaigo-id-point"),
].join("\n")}</div>`;

const content = {
  "2022-071": {
    overview: [
      ["平均寿命は出生時の平均余命、健康寿命は健康上の制限なく生活できる期間であり、健康寿命のほうが短くなります。", "Harapan hidup rata-rata adalah sisa usia rata-rata sejak lahir, sedangkan usia hidup sehat adalah masa hidup tanpa keterbatasan kesehatan; karena itu usia hidup sehat lebih pendek."],
      ["2019年の死因第1位は悪性新生物で、男女とも平均寿命は80歳を超え、90歳女性にも数年以上の平均余命があります。", "Pada 2019 penyebab kematian pertama adalah neoplasma ganas, harapan hidup pria dan wanita melampaui 80 tahun, dan perempuan usia 90 tahun masih memiliki sisa harapan hidup beberapa tahun."],
    ],
    choices: [
      ["選択肢1：健康上の制限がある期間を含む平均寿命のほうが、健康寿命より長くなります。", "Pilihan 1: Harapan hidup rata-rata mencakup masa dengan keterbatasan kesehatan sehingga lebih panjang daripada usia hidup sehat."],
      ["選択肢2：人口全体では悪性新生物が老衰より上位の死因です。", "Pilihan 2: Pada seluruh penduduk, neoplasma ganas berada di atas usia lanjut sebagai penyebab kematian."],
      ["選択肢3：最も多い死因は脳血管障害ではなく悪性新生物です。", "Pilihan 3: Penyebab kematian terbanyak bukan gangguan serebrovaskular, melainkan neoplasma ganas."],
      ["選択肢4：平均寿命は男性約81歳、女性約87歳で、男女とも75歳以上です。", "Pilihan 4: Harapan hidup rata-rata sekitar 81 tahun untuk pria dan 87 tahun untuk wanita, keduanya di atas 75 tahun."],
      ["選択肢5：適切です。90歳女性の平均余命は5年を超えています。", "Pilihan 5: Tepat. Sisa harapan hidup perempuan usia 90 tahun melebihi lima tahun."],
    ],
    point: ["ポイント：平均寿命・健康寿命・平均余命を区別し、統計は設問で指定された年の値で判断します。", "Poin penting: Bedakan harapan hidup rata-rata, usia hidup sehat, dan sisa harapan hidup, lalu gunakan statistik sesuai tahun yang disebut dalam soal."],
  },
  "2022-072": {
    overview: [
      ["防衛機制は、不安や葛藤から自分を守るために無意識に働く心理的な仕組みです。", "Mekanisme pertahanan adalah proses psikologis tidak sadar untuk melindungi diri dari kecemasan dan konflik."],
      ["Aさんは過度に行動を制限された後、自分でできる着替えまで他者に依存しており、より未熟な行動へ戻る退行がみられます。", "Setelah aktivitasnya terlalu dibatasi, A menjadi bergantung pada orang lain bahkan untuk berpakaian yang sebenarnya mampu dilakukan; ini menunjukkan regresi ke perilaku yang lebih tidak matang."],
    ],
    choices: [
      ["選択肢1：投影は、自分の認めがたい感情や欲求を他者のものとして捉えることです。", "Pilihan 1: Proyeksi adalah menganggap perasaan atau dorongan diri yang tidak dapat diterima sebagai milik orang lain."],
      ["選択肢2：適切です。退行は困難な状況で甘えや依存など以前の発達段階の行動に戻ることです。", "Pilihan 2: Tepat. Regresi adalah kembali pada perilaku tahap perkembangan sebelumnya, seperti manja atau bergantung, saat menghadapi kesulitan."],
      ["選択肢3：攻撃は欲求不満を他者への反抗や攻撃行動として表すことです。", "Pilihan 3: Agresi adalah mengekspresikan frustrasi sebagai perlawanan atau serangan terhadap orang lain."],
      ["選択肢4：抑圧は受け入れがたい感情や記憶を無意識に押し込めることです。", "Pilihan 4: Represi adalah menekan perasaan atau ingatan yang tidak dapat diterima ke alam bawah sadar."],
      ["選択肢5：昇華は社会的に認めにくい欲求を、仕事や芸術など認められる活動に転換することです。", "Pilihan 5: Sublimasi mengalihkan dorongan yang tidak dapat diterima secara sosial menjadi kegiatan yang diterima seperti pekerjaan atau seni."],
    ],
    point: ["ポイント：できることまで他者に任せ、甘えや依存が強くなる事例は退行と判断します。", "Poin penting: Kasus ketika seseorang menyerahkan hal yang masih mampu dilakukan dan makin manja atau bergantung menunjukkan regresi."],
  },
  "2022-073": {
    overview: [
      ["長期記憶には、出来事を覚えるエピソード記憶、知識を覚える意味記憶、技能を覚える手続き記憶があります。", "Memori jangka panjang mencakup memori episodik untuk peristiwa, memori semantik untuk pengetahuan, dan memori prosedural untuk keterampilan."],
      ["加齢では新しい出来事のエピソード記憶が低下しやすい一方、知識や技能に関する記憶は比較的保たれます。", "Dalam penuaan, memori episodik untuk peristiwa baru mudah menurun, sedangkan memori pengetahuan dan keterampilan relatif bertahan."],
    ],
    choices: [
      ["選択肢1：エピソード記憶は個人的な出来事に関する長期記憶です。", "Pilihan 1: Memori episodik adalah memori jangka panjang tentang peristiwa pribadi."],
      ["選択肢2：適切です。意味記憶は言葉の意味、概念、一般知識などの記憶です。", "Pilihan 2: Tepat. Memori semantik adalah ingatan tentang arti kata, konsep, dan pengetahuan umum."],
      ["選択肢3：手続き記憶は運転や着衣など、練習で身についた動作・技能の記憶です。", "Pilihan 3: Memori prosedural adalah ingatan gerakan atau keterampilan yang diperoleh lewat latihan, seperti mengemudi atau berpakaian."],
      ["選択肢4：エピソード記憶は加齢の影響を受けやすい記憶です。", "Pilihan 4: Memori episodik termasuk jenis memori yang mudah dipengaruhi penuaan."],
      ["選択肢5：意味記憶は結晶性知能と関係し、加齢の影響を比較的受けにくいです。", "Pilihan 5: Memori semantik berkaitan dengan kecerdasan terkristalisasi dan relatif tidak mudah terpengaruh penuaan."],
    ],
    point: ["ポイント：「出来事＝エピソード、知識＝意味、技能＝手続き」と整理します。", "Poin penting: Ingat pembagian “peristiwa = episodik, pengetahuan = semantik, keterampilan = prosedural.”"],
  },
  "2022-074": {
    overview: [
      ["加齢性難聴では高音域が聞き取りにくくなり、音量を上げすぎると響きや音割れでかえって理解しにくくなることがあります。", "Pada gangguan pendengaran terkait usia, nada tinggi sulit terdengar dan volume yang terlalu besar dapat bergema atau pecah sehingga justru makin sulit dipahami."],
      ["視覚では暗順応や明暗差への対応が低下し、注意を分配する二重課題も難しくなります。", "Pada penglihatan, adaptasi terhadap gelap dan perbedaan terang-gelap menurun, dan tugas ganda yang membagi perhatian juga menjadi lebih sulit."],
    ],
    choices: [
      ["選択肢1：適切です。大声は音がひずむ場合があり、低めの落ち着いた声でゆっくり明瞭に話すほうが有効です。", "Pilihan 1: Tepat. Suara keras dapat terdistorsi; berbicara perlahan, jelas, dan dengan nada lebih rendah lebih efektif."],
      ["選択肢2：会話しながらの運転は注意を分散させ、事故の危険を高めます。", "Pilihan 2: Mengemudi sambil bercakap membagi perhatian dan meningkatkan risiko kecelakaan."],
      ["選択肢3：加齢では白と黄色など近い明度の色が区別しにくく、白と赤は比較的区別しやすいです。", "Pilihan 3: Pada penuaan, warna dengan kecerahan mirip seperti putih dan kuning lebih sulit dibedakan; putih dan merah relatif lebih mudah."],
      ["選択肢4：高い声より低い声のほうが聞き取りやすくなります。", "Pilihan 4: Nada rendah lebih mudah didengar daripada nada tinggi."],
      ["選択肢5：細かい作業には十分な明るさが必要で、薄暗い環境は見えにくさを増します。", "Pilihan 5: Pekerjaan rinci membutuhkan pencahayaan cukup; ruangan redup menambah kesulitan melihat."],
    ],
    point: ["ポイント：高齢者への声かけは単に大きくせず、正面から低めの声で、ゆっくり区切って話します。", "Poin penting: Saat berbicara kepada lansia, jangan sekadar memperkeras suara; hadapilah dari depan dengan nada rendah, perlahan, dan terpotong jelas."],
  },
  "2022-075": {
    overview: [
      ["高齢者では体内時計が前進して早寝早起きになりやすく、深い睡眠が減って中途覚醒や早朝覚醒が増えます。", "Pada lansia, jam biologis cenderung maju sehingga tidur dan bangun lebih awal; tidur dalam berkurang, sedangkan terbangun malam dan dini hari meningkat."],
      ["睡眠を促すメラトニンの分泌低下、活動量や日光 exposure の減少、疾患などが不眠に関係します。", "Penurunan sekresi melatonin yang mendorong tidur, berkurangnya aktivitas dan paparan cahaya matahari, serta penyakit berhubungan dengan insomnia."],
    ],
    choices: [
      ["選択肢1：高齢者は朝遅くまで眠るより、早朝に目覚めやすくなります。", "Pilihan 1: Lansia lebih mudah bangun dini hari daripada tidur sampai larut pagi."],
      ["選択肢2：深い睡眠は減り、刺激で目覚めやすい浅い睡眠が増えます。", "Pilihan 2: Tidur dalam berkurang dan tidur dangkal yang mudah terbangun meningkat."],
      ["選択肢3：中途覚醒や早朝覚醒などの睡眠障害を自覚する人は増えます。", "Pilihan 3: Makin banyak lansia menyadari gangguan tidur seperti terbangun malam atau dini hari."],
      ["選択肢4：適切です。加齢によるメラトニン分泌の減少は不眠の一因です。", "Pilihan 4: Tepat. Penurunan sekresi melatonin akibat usia merupakan salah satu penyebab insomnia."],
      ["選択肢5：睡眠時無呼吸症候群の頻度は若年者より高齢者で高くなります。", "Pilihan 5: Frekuensi sindrom apnea tidur lebih tinggi pada lansia daripada orang muda."],
    ],
    point: ["ポイント：高齢者の睡眠は「早寝早起き・浅い・途中で目覚める・メラトニン減少」が特徴です。", "Poin penting: Tidur lansia dicirikan oleh tidur dan bangun lebih awal, lebih dangkal, sering terbangun, dan penurunan melatonin."],
  },
  "2022-076": {
    overview: [
      ["高齢者は嚥下反射や咳反射、免疫力が低下し、口腔内の細菌などを誤嚥して肺炎を起こしやすくなります。", "Pada lansia, refleks menelan, refleks batuk, dan imunitas menurun sehingga mudah terjadi pneumonia akibat aspirasi bakteri dari rongga mulut."],
      ["発熱や強い咳が目立たず、食欲低下、元気消失、頻呼吸、意識変化など非典型的な症状だけの場合もあります。", "Demam atau batuk kuat dapat tidak menonjol; kadang hanya muncul gejala tidak khas seperti nafsu makan turun, lemas, napas cepat, atau perubahan kesadaran."],
    ],
    choices: [
      ["選択肢1：重症化や低酸素によって意識障害が起こることがあります。", "Pilihan 1: Gangguan kesadaran dapat terjadi akibat kondisi berat atau kekurangan oksigen."],
      ["選択肢2：高齢者は高熱が出ない肺炎もあり、37.5℃未満だけでは否定できません。", "Pilihan 2: Pneumonia pada lansia dapat terjadi tanpa demam tinggi; suhu di bawah 37,5°C tidak menyingkirkannya."],
      ["選択肢3：頻呼吸は肺炎を疑う重要な徴候であり、まれではありません。", "Pilihan 3: Napas cepat adalah tanda penting untuk mencurigai pneumonia dan bukan kejadian langka."],
      ["選択肢4：適切です。嚥下機能と防御反射の低下により誤嚥性肺炎を起こしやすくなります。", "Pilihan 4: Tepat. Penurunan fungsi menelan dan refleks perlindungan membuat pneumonia aspirasi mudah terjadi."],
      ["選択肢5：咳や痰は代表的な症状ですが、高齢者では弱く目立たないこともあります。", "Pilihan 5: Batuk dan dahak adalah gejala umum, walaupun pada lansia dapat lemah dan tidak mencolok."],
    ],
    point: ["ポイント：高齢者の肺炎は典型症状が弱くても、誤嚥、呼吸数、食欲、活気、意識の変化を観察します。", "Poin penting: Walau gejala klasik lemah, amati aspirasi, laju napas, nafsu makan, vitalitas, dan perubahan kesadaran pada pneumonia lansia."],
  },
  "2022-077": {
    overview: [
      ["ひもときシートは、介護者が困っている言動を本人の立場から捉え直し、背景要因とニーズを理解するための認知症ケアのツールです。", "Himotoki Sheet adalah alat perawatan demensia untuk melihat kembali perilaku yang menyulitkan petugas dari sudut pandang pengguna serta memahami faktor latar dan kebutuhannya."],
      ["評価的理解、8要因による分析的理解、本人の気持ちに近づく共感的理解の順に進めます。", "Prosesnya berjalan dari pemahaman evaluatif, pemahaman analitis berdasarkan delapan faktor, lalu pemahaman empatik yang mendekati perasaan pengguna."],
    ],
    choices: [
      ["選択肢1：最初は介護者自身の見方を振り返る評価的理解であり、分析的理解は次の段階です。", "Pilihan 1: Tahap pertama adalah pemahaman evaluatif untuk meninjau pandangan petugas sendiri; pemahaman analitis berada setelahnya."],
      ["選択肢2：介護者本位ではなく、本人の視点と気持ちに沿って言動を捉えます。", "Pilihan 2: Perilaku dipahami dari sudut pandang dan perasaan pengguna, bukan berpusat pada petugas."],
      ["選択肢3：適切です。言動の背景にある身体、心理、環境、人間関係などを分析して本人を理解します。", "Pilihan 3: Tepat. Pengguna dipahami dengan menganalisis faktor fisik, psikologis, lingkungan, hubungan, dan latar lain di balik perilaku."],
      ["選択肢4：評価的理解では、まず介護者が問題と感じることや自分の感情・対応を振り返ります。", "Pilihan 4: Pada pemahaman evaluatif, petugas terlebih dahulu meninjau hal yang dianggap masalah, perasaan sendiri, dan responsnya."],
      ["選択肢5：8つの要因で整理するのは分析的理解で、共感的理解では本人の気持ちとニーズを考えます。", "Pilihan 5: Pengorganisasian berdasarkan delapan faktor dilakukan pada pemahaman analitis; tahap empatik memikirkan perasaan dan kebutuhan pengguna."],
    ],
    point: ["ポイント：ひもときシートは「介護者の困り事」から「本人の困り事」へ視点を転換するために使います。", "Poin penting: Himotoki Sheet digunakan untuk mengubah sudut pandang dari “kesulitan petugas” menjadi “kesulitan yang dialami pengguna.”"],
  },
  "2022-078": {
    overview: [
      ["レビー小体型認知症の幻視は、人や動物などが実在するように見える具体的で鮮明な内容が多く、認知機能の変動もみられます。", "Halusinasi visual pada demensia Lewy body sering konkret dan jelas, seperti melihat orang atau hewan seolah nyata, serta disertai fluktuasi fungsi kognitif."],
      ["薄暗さや物の影は見間違いを誘発するため、照明を整え、否定せず安心できる対応を行います。", "Keremangan dan bayangan benda dapat memicu salah lihat; perbaiki pencahayaan dan berikan respons menenangkan tanpa menyangkal keras."],
    ],
    choices: [
      ["選択肢1：幻視はあいまいではなく、現実と区別しにくいほど鮮明で具体的なことが多いです。", "Pilihan 1: Halusinasi visual sering jelas dan konkret sampai sulit dibedakan dari kenyataan, bukan samar."],
      ["選択肢2：睡眠中の異常行動はレム睡眠行動障害であり、覚醒時の幻視とは区別します。", "Pilihan 2: Perilaku abnormal saat tidur adalah gangguan perilaku tidur REM dan dibedakan dari halusinasi visual saat terjaga."],
      ["選択肢3：説明や一緒の確認で幻視だと気づき、安心できる場合もあります。", "Pilihan 3: Dengan penjelasan atau pengecekan bersama, pengguna kadang dapat menyadari halusinasi dan merasa tenang."],
      ["選択肢4：適切です。部屋を明るくし、見間違えやすい物を除くと幻視が軽減することがあります。", "Pilihan 4: Tepat. Menerangkan ruangan dan menyingkirkan benda yang mudah disalahlihat dapat mengurangi halusinasi."],
      ["選択肢5：抗精神病薬への過敏性があり重い副作用を起こしうるため、使用には慎重な判断が必要です。", "Pilihan 5: Ada hipersensitivitas terhadap antipsikotik dan risiko efek samping berat sehingga penggunaannya harus sangat hati-hati."],
    ],
    point: ["ポイント：レビー小体型認知症の幻視には、否定より安心、環境調整、薬剤への慎重な対応が重要です。", "Poin penting: Untuk halusinasi pada demensia Lewy body, utamakan ketenangan, penyesuaian lingkungan, dan kehati-hatian terhadap obat daripada menyangkal."],
  },
  "2022-079": {
    overview: [
      ["軽度認知障害（MCI）は、認知機能の低下が客観的にみられる一方、基本的な日常生活はおおむね自立している状態です。", "Gangguan kognitif ringan (MCI) adalah keadaan dengan penurunan kognitif yang dapat dinilai, tetapi aktivitas dasar sehari-hari umumnya masih mandiri."],
      ["本人や家族が物忘れを訴えることが多く、認知症へ進行する場合も正常域へ戻る場合もあります。", "Pengguna atau keluarga sering mengeluhkan pelupa; kondisi ini dapat berkembang menjadi demensia atau kembali ke rentang normal."],
    ],
    choices: [
      ["選択肢1：適切です。本人または家族による記憶低下の訴えはMCIの特徴の一つです。", "Pilihan 1: Tepat. Keluhan penurunan ingatan dari pengguna atau keluarga merupakan salah satu ciri MCI."],
      ["選択肢2：1年間に認知症へ移行する割合は約10～15％で、約半数ではありません。", "Pilihan 2: Proporsi yang berkembang menjadi demensia dalam satu tahun sekitar 10–15%, bukan sekitar setengah."],
      ["選択肢3：CDR 0.5がMCIの目安で、2は中等度認知症に相当します。", "Pilihan 3: CDR 0,5 menjadi patokan MCI, sedangkan skor 2 sesuai dengan demensia sedang."],
      ["選択肢4：複雑な活動に変化があっても、基本的な日常生活能力は保たれています。", "Pilihan 4: Walau aktivitas kompleks dapat berubah, kemampuan dasar sehari-hari masih dipertahankan."],
      ["選択肢5：抗認知症薬が主な治療ではなく、運動、生活習慣改善、認知刺激などを行います。", "Pilihan 5: Antidemensia bukan terapi utama; dilakukan olahraga, perbaikan gaya hidup, dan stimulasi kognitif."],
    ],
    point: ["ポイント：MCIは「認知機能低下あり、日常生活は自立、認知症ではない」という境界状態です。", "Poin penting: MCI adalah keadaan batas: ada penurunan kognitif, kehidupan sehari-hari masih mandiri, dan belum merupakan demensia."],
  },
  "2022-080": {
    overview: [
      ["若年性認知症は65歳未満で発症する認知症の総称で、就労、子育て、家計など現役世代特有の問題を伴います。", "Demensia onset dini adalah istilah umum untuk demensia yang muncul sebelum usia 65 tahun dan disertai masalah khas usia produktif seperti pekerjaan, pengasuhan anak, dan ekonomi."],
      ["年齢から認知症を疑われにくく診断が遅れやすいうえ、能力低下への葛藤から不安や抑うつが生じることがあります。", "Karena usia muda, demensia sering tidak dicurigai dan diagnosis terlambat; konflik akibat penurunan kemampuan juga dapat menimbulkan kecemasan dan depresi."],
    ],
    choices: [
      ["選択肢1：若年性認知症は75歳未満ではなく、65歳未満で発症した認知症です。", "Pilihan 1: Demensia onset dini adalah demensia yang muncul sebelum usia 65 tahun, bukan 75 tahun."],
      ["選択肢2：高齢発症より進行が速い場合が多いとされています。", "Pilihan 2: Perkembangannya sering dianggap lebih cepat daripada demensia yang muncul pada usia lanjut."],
      ["選択肢3：うつ病や更年期障害などと誤認され、早期発見が難しいことがあります。", "Pilihan 3: Kondisi ini dapat disangka depresi atau gangguan menopause sehingga deteksi dini sering sulit."],
      ["選択肢4：原因として最も多いのはアルツハイマー型認知症です。", "Pilihan 4: Penyebab terbanyak adalah demensia tipe Alzheimer."],
      ["選択肢5：適切です。仕事や家庭で役割を担う年代に能力低下を自覚し、不安や抑うつを伴うことが多くあります。", "Pilihan 5: Tepat. Penurunan kemampuan disadari saat masih memegang peran kerja dan keluarga sehingga kecemasan serta depresi sering menyertai."],
    ],
    point: ["ポイント：若年性認知症では症状だけでなく、就労継続、家族、経済、心理面を含む総合的支援が必要です。", "Poin penting: Demensia onset dini memerlukan dukungan menyeluruh yang mencakup bukan hanya gejala, tetapi juga pekerjaan, keluarga, ekonomi, dan kondisi psikologis."],
  },
};

const questions = JSON.parse(fs.readFileSync(dataPath, "utf8"));
const targetIds = Object.keys(content);
let updated = 0;
for (const question of questions) {
  const entry = content[question.id];
  if (!entry) continue;
  const correctIndex = question.choices.findIndex((choice) => choice.id === question.correctChoiceId) + 1;
  if (correctIndex < 1) throw new Error(`Correct choice not found for ${question.id}`);
  question.explanationHtml = explanation(entry, correctIndex);
  updated += 1;
}
if (updated !== targetIds.length) throw new Error(`Expected ${targetIds.length} updates, received ${updated}`);
fs.writeFileSync(dataPath, `${JSON.stringify(questions, null, 2)}\n`);
console.log(`Updated ${updated} questions for 2022 batch 071-080.`);
