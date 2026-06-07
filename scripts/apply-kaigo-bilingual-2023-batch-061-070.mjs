import fs from "node:fs";

const filePath = "lib/kaigofukushi/imported-questions-kakomonn.json";
const esc = (v) => String(v).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const para = ([jp, id]) => `<p><span class="kaigo-id-jp">${esc(jp)}</span><br />${esc(id)}</p>`;
const section = (title, lines, cls = "kaigo-id-card") => `<section class="${cls}">
    <h4>${title}</h4>
    ${lines.map(para).join("\n    ")}
  </section>`;
const build = (q, c) => `<div class="kaigo-id-explanation kaigo-id-manual">
  ${section("Inti Pembahasan", c.overview)}
  ${q.choices.map((x) => section(`Pilihan ${x.id}. ${esc(x.html)}`, [c.choices[x.id]], `kaigo-id-choice ${x.id === q.correctChoiceId ? "is-correct" : "is-wrong"}`)).join("\n  ")}
  ${section("Poin Ujian", [c.point], "kaigo-id-card kaigo-id-point")}
</div>`;

const explanations = {
  "2023-061": {
    overview: [
      ["喀痰吸引は身体への侵襲と苦痛を伴う医療的ケアであり、毎回安全確認が必要です。", "Suction dahak adalah medical care yang invasif dan tidak nyaman sehingga keamanan harus diperiksa setiap kali."],
      ["吸引のたびに本人へ分かりやすく説明し、同意と協力を得てから実施します。", "Setiap suction harus dijelaskan dengan jelas dan dilakukan setelah memperoleh persetujuan serta kerja sama pengguna."],
    ],
    choices: {
      1: ["医師・看護職の指示と注意事項は、状態変化もあるため実施前に毎回確認します。", "Instruksi dokter atau perawat diperiksa setiap sebelum tindakan karena kondisi dapat berubah."],
      2: ["不安と苦痛を軽減するため、吸引の目的と方法を毎回説明します。", "Tujuan dan cara suction dijelaskan setiap kali untuk mengurangi cemas dan ketidaknyamanan."],
      3: ["腹臥位に固定せず、呼吸しやすく安全な姿勢を本人の状態に合わせます。", "Posisi tidak harus tengkurap; pilih posisi aman dan mudah bernapas sesuai kondisi."],
      4: ["カーテンや仕切りを使い、同室者から見えないようプライバシーを守ります。", "Gunakan tirai atau partisi agar privasi terjaga dari pengguna lain."],
      5: ["実施者である介護福祉職が手指衛生を行い、感染を予防します。", "Care worker sebagai pelaksana harus melakukan hand hygiene untuk mencegah infeksi."],
    },
    point: ["実施前に指示、本人確認、説明と同意、体調、姿勢、物品、プライバシー、手指衛生を確認します。", "Sebelum suction periksa instruksi, identitas, penjelasan dan persetujuan, kondisi, posisi, alat, privasi, dan kebersihan tangan."],
  },
  "2023-062": {
    overview: [
      ["胃ろうから栄養を摂取していても、口腔内では細菌が増殖し、唾液を誤嚥する危険があります。", "Walaupun nutrisi melalui gastrostomy, bakteri tetap berkembang di mulut dan saliva dapat teraspirasi."],
      ["口腔ケアは口腔内の清潔、感染予防、誤嚥性肺炎予防のために必要です。", "Oral care diperlukan untuk kebersihan mulut serta pencegahan infeksi dan pneumonia aspirasi."],
    ],
    choices: {
      1: ["胃ろうがあっても、状態に応じて離床し日中活動を行います。", "Pengguna gastrostomy tetap bangun dari tempat tidur dan beraktivitas sesuai kondisi."],
      2: ["注入後は上半身を起こしますが、一晩中その姿勢で寝る必要はありません。", "Tubuh atas ditinggikan setelah pemberian, tetapi tidak selalu harus demikian sepanjang malam."],
      3: ["水分、食物繊維、活動量の不足などで便秘になることがあります。", "Konstipasi tetap dapat terjadi akibat kurang cairan, serat, atau aktivitas."],
      4: ["経口摂取がなくても、口腔ケアは毎日必要です。", "Walaupun tidak makan lewat mulut, oral care tetap diperlukan setiap hari."],
      5: ["胃ろう部を観察して清潔にすれば、シャワーや入浴も可能です。", "Mandi atau shower tetap dapat dilakukan bila area gastrostomy diamati dan dijaga bersih."],
    },
    point: ["胃ろうは生活を制限するためのものではなく、口腔、皮膚、排便、活動を含む生活全体を支援します。", "Gastrostomy bukan untuk membatasi hidup; dukung seluruh kehidupan termasuk mulut, kulit, eliminasi, dan aktivitas."],
  },
  "2023-063": {
    overview: [
      ["経管栄養中の嘔吐では、注入を止めて看護職へ連絡し、まず気道を守ります。", "Saat muntah selama tube feeding, hentikan pemberian, panggil perawat, dan pertama lindungi jalan napas."],
      ["顔を横に向けると、嘔吐物が気道へ流れ込む誤嚥を防ぎやすくなります。", "Memiringkan wajah membantu mencegah muntahan masuk ke jalan napas."],
    ],
    choices: {
      1: ["換気より先に、生命に関わる誤嚥防止を行います。", "Pencegahan aspirasi yang mengancam nyawa lebih prioritas daripada ventilasi ruangan."],
      2: ["寝具の清掃は安全を確保し、状態が落ち着いてから行います。", "Membersihkan tempat tidur dilakukan setelah keselamatan dan kondisi stabil."],
      3: ["酸素投与は医師・看護職の指示と状態評価に基づいて行います。", "Oksigen diberikan berdasarkan penilaian kondisi dan instruksi tenaga medis."],
      4: ["心臓マッサージは心停止時に行い、意識があるFさんには不要です。", "Pijat jantung untuk henti jantung dan tidak diperlukan karena F masih sadar."],
      5: ["顔を横に向け、嘔吐物による窒息と誤嚥を防ぐことが最優先です。", "Memiringkan wajah untuk mencegah tersedak dan aspirasi adalah prioritas utama."],
    },
    point: ["嘔吐時は注入中止、側方への顔・体位調整、気道確保、観察、看護職への報告を行います。", "Saat muntah: hentikan pemberian, miringkan wajah atau tubuh, jaga jalan napas, observasi, dan lapor perawat."],
  },
  "2023-064": {
    overview: [
      ["利用者主体の介護では、本人の価値観、好み、選択を確認し、できることを生かします。", "Care berpusat pada pengguna memastikan nilai, selera, dan pilihannya serta memanfaatkan kemampuan yang masih ada."],
      ["調理では切り方や味付けを本人に確認することで、生活習慣と自己決定を尊重できます。", "Dalam memasak, menanyakan potongan dan rasa menghormati kebiasaan hidup dan keputusan diri."],
    ],
    choices: {
      1: ["トイレでは換気より本人の羞恥心とプライバシーを優先します。", "Di toilet, rasa malu dan privasi pengguna lebih utama daripada ventilasi."],
      2: ["認知症だけを理由に調理を全て奪わず、安全を確保して参加を支えます。", "Jangan mengambil alih semua masak hanya karena demensia; dukung partisipasi dengan aman."],
      3: ["好みの切り方を本人に確認することは、利用者主体の対応です。", "Menanyakan potongan yang disukai merupakan respons berpusat pada pengguna."],
      4: ["糖尿病でも購入を一方的に拒否せず、計画と本人の選択を踏まえて説明・相談します。", "Pada diabetes, jangan menolak pembelian sepihak; jelaskan dan diskusikan sesuai rencana serta pilihan pengguna."],
      5: ["掃除機は訪問介護員ではなく、利用者が使いやすい場所へ戻します。", "Penyedot debu diletakkan di tempat yang mudah bagi pengguna, bukan helper."],
    },
    point: ["本人の希望を聴き、情報を伝え、安全と計画を踏まえて本人と共に選びます。", "Dengarkan harapan, berikan informasi, dan pilih bersama pengguna dengan mempertimbangkan keamanan serta rencana."],
  },
  "2023-065": {
    overview: [
      ["求められる介護福祉士像は、社会の変化に対応できる専門職の役割を示しています。", "Gambaran care worker yang dibutuhkan menunjukkan peran profesional yang mampu menjawab perubahan masyarakat."],
      ["介護福祉士には、介護職チームの中で中核的役割を担い、ケアの質を高めることが期待されます。", "Care worker bersertifikat diharapkan menjadi inti tim care dan meningkatkan kualitas layanan."],
    ],
    choices: {
      1: ["地域・社会のニーズを把握し、本人と地域に応じた支援を行います。", "Profesional harus memahami kebutuhan wilayah dan masyarakat serta memberi dukungan yang sesuai."],
      2: ["身体、心理、社会の一面だけでなく、生活全体を総合的に支援します。", "Dukungan mencakup fisik, psikologis, dan sosial secara menyeluruh, bukan mengutamakan satu saja."],
      3: ["支援の中心は家族の希望ではなく、利用者本人が望む生活です。", "Pusat dukungan adalah kehidupan yang diinginkan pengguna, bukan keluarga saja."],
      4: ["専門職として自律的に判断し、根拠をもって介護過程を展開します。", "Sebagai profesional, care worker mengembangkan proses care secara mandiri dan berbasis alasan."],
      5: ["介護職の中で中核となり、指導、連携、ケアの質向上を担います。", "Ia menjadi inti tenaga care dalam bimbingan, kolaborasi, dan peningkatan kualitas."],
    },
    point: ["本人中心、多様なニーズ、根拠ある介護、多職種連携、チームの中核が重要な要素です。", "Unsur pentingnya adalah berpusat pada pengguna, kebutuhan beragam, care berbasis alasan, kolaborasi, dan peran inti tim."],
  },
  "2023-066": {
    overview: [
      ["社会福祉士及び介護福祉士法は、介護福祉士の専門職としての責務を定めています。", "UU Pekerja Sosial dan Care Worker menetapkan tanggung jawab profesional care worker."],
      ["介護に関する知識と技能を継続して向上させる資質向上の責務があります。", "Salah satu tanggung jawabnya adalah terus meningkatkan pengetahuan dan keterampilan care."],
    ],
    choices: {
      1: ["地域生活支援事業を総合的に行う主体は市町村や都道府県です。", "Pelaksana program dukungan hidup wilayah adalah pemerintah kota atau prefektur."],
      2: ["介護福祉士は介護等に関する知識・技能の向上に努めなければなりません。", "Care worker wajib berusaha meningkatkan pengetahuan dan keterampilan tentang care."],
      3: ["身体機能訓練は主に理学療法士などリハビリ専門職の役割です。", "Latihan fungsi tubuh terutama merupakan peran fisioterapis dan tenaga rehabilitasi."],
      4: ["介護保険費用の公平な負担は制度運営の原則で、個々の介護福祉士の責務ではありません。", "Pembagian biaya asuransi care adalah prinsip administrasi sistem, bukan tanggung jawab tiap care worker."],
      5: ["心身の健康保持と社会参加の努力は、高齢者福祉法の理念に関する記述です。", "Menjaga kesehatan dan ikut kegiatan sosial merupakan ketentuan terkait kesejahteraan lansia."],
    },
    point: ["誠実義務、信用失墜行為の禁止、秘密保持、連携、資質向上を整理します。", "Ingat kewajiban jujur, larangan merusak kepercayaan, kerahasiaan, kolaborasi, dan peningkatan kompetensi."],
  },
  "2023-067": {
    overview: [
      ["意思決定支援では、本人の言葉をすぐ結論として扱わず、理由、気持ち、理解の程度を丁寧に確認します。", "Dalam dukungan keputusan, jangan langsung menganggap ucapan sebagai kesimpulan; pastikan alasan, perasaan, dan pemahamannya."],
      ["Aさんが安心して話せる環境で、サービスを変えたい背景を聴くことが最初の対応です。", "Tindakan pertama adalah mendengar latar keinginan mengganti layanan dalam suasana aman."],
    ],
    choices: {
      1: ["夫と話したくないという意思があるため、最初から同席させると自由に話せません。", "Karena A tidak ingin berbicara dengan suami, menghadirkannya sejak awal menghambat keterbukaan."],
      2: ["理解力が低下している人に決断を急がせず、必要な時間と情報を提供します。", "Jangan mendesak orang dengan pemahaman menurun; beri waktu dan informasi."],
      3: ["本人の同意なく先に夫へ相談内容を伝えることは、意思と秘密を尊重していません。", "Menyampaikan isi konsultasi kepada suami tanpa persetujuan tidak menghormati kehendak dan kerahasiaan."],
      4: ["変更したい理由を本人に確認し、本当のニーズと不安を理解します。", "Konfirmasi alasan perubahan untuk memahami kebutuhan dan kecemasan sebenarnya."],
      5: ["訪問介護員が一人で決定せず、本人を中心にケアマネジャーなどと検討します。", "Helper tidak memutuskan sendiri; bahas bersama care manager dengan pengguna sebagai pusat."],
    },
    point: ["意思決定支援は、意思形成、意思表明、意思実現の各段階を本人中心に支えます。", "Dukungan keputusan membantu pembentukan, penyampaian, dan pelaksanaan kehendak secara berpusat pada pengguna."],
  },
  "2023-068": {
    overview: [
      ["ユニバーサルデザインは、年齢、障害、言語などに関係なく、できるだけ多くの人が使いやすい設計です。", "Universal design adalah rancangan yang mudah dipakai sebanyak mungkin orang tanpa memandang usia, disabilitas, atau bahasa."],
      ["「どこでも、だれでも、自由に、使いやすく」はユニバーサルデザインの考え方を表します。", "Ungkapan di mana saja, siapa saja, bebas, dan mudah digunakan menggambarkan universal design."],
    ],
    choices: {
      1: ["全ての人が利用しやすい社会と製品を目指す考え方がユニバーサルデザインです。", "Universal design bertujuan membuat masyarakat dan produk mudah digunakan semua orang."],
      2: ["インフォームドコンセントは、十分な説明を受けて本人が同意することです。", "Informed consent adalah persetujuan setelah memperoleh penjelasan yang cukup."],
      3: ["ACPは、将来の医療・ケアについて本人、家族、専門職が繰り返し話し合う過程です。", "ACP adalah proses diskusi berulang tentang perawatan masa depan antara pengguna, keluarga, dan profesional."],
      4: ["リビングウィルは、将来の医療や延命治療に関する事前の意思表示です。", "Living will adalah pernyataan kehendak sebelumnya tentang medis atau perpanjangan hidup."],
      5: ["エンパワメントは、本人が力と権利を取り戻すことを支える考え方です。", "Empowerment mendukung seseorang memperoleh kembali kekuatan dan haknya."],
    },
    point: ["特定の人への後付け対応ではなく、最初から多様な人が利用できるよう設計します。", "Bukan penyesuaian tambahan untuk kelompok tertentu; desain dibuat sejak awal agar beragam orang dapat menggunakannya."],
  },
  "2023-069": {
    overview: [
      ["Bさんの「家に帰りたい」という言葉には、家族を支え家を守ってきた生活歴と責任感が表れています。", "Ucapan B ingin pulang mencerminkan riwayat hidup dan tanggung jawabnya menjaga keluarga serta rumah."],
      ["現実を否定して訂正する前に、家を気にする感情を受け止めます。", "Sebelum menyangkal atau mengoreksi kenyataan, terima perasaannya yang memikirkan rumah."],
    ],
    choices: {
      1: ["仕事がないと否定しても、帰りたい気持ちと不安は軽減しません。", "Mengatakan tidak ada pekerjaan tidak mengurangi keinginan pulang dan kecemasan."],
      2: ["本人にとっての家は過去の自宅であり、現在地を訂正すると混乱や反発を招きます。", "Bagi pengguna, rumah berarti rumah lamanya; koreksi lokasi dapat menambah bingung atau penolakan."],
      3: ["散歩への誘いは後の対応として使えますが、まず感情を受け止めます。", "Mengajak jalan dapat dilakukan kemudian, tetapi pertama terima perasaannya."],
      4: ["「家のことが気になるんですね」は、Bさんの思いを肯定し共感する声かけです。", "Ucapan 'Ibu memikirkan rumah, ya' menerima dan berempati pada perasaan B."],
      5: ["子どもの言葉を使って引き止めると、罪悪感や混乱を強める可能性があります。", "Menahan dengan ucapan anak dapat menambah rasa bersalah atau kebingungan."],
    },
    point: ["BPSDへの対応では、行動を止める前に生活歴と感情から意味を理解し、安心につなげます。", "Dalam BPSD, pahami makna perilaku dari riwayat hidup dan emosi sebelum menghentikannya lalu arahkan pada rasa aman."],
  },
  "2023-070": {
    overview: [
      ["聴覚障害者標識は、聴覚に障害のある運転者が車に表示するマークです。", "Tanda pengemudi gangguan pendengaran dipasang pada kendaraan pengemudi dengan disabilitas pendengaran."],
      ["援助を求めている人には、手話、筆談、身振りなど視覚的な方法で話しかけます。", "Gunakan cara visual seperti bahasa isyarat, tulisan, atau gestur saat menawarkan bantuan."],
    ],
    choices: {
      1: ["手話や筆談は、聴覚障害者と情報を確実にやり取りする方法です。", "Bahasa isyarat dan tulisan membantu pertukaran informasi yang jelas dengan orang gangguan pendengaran."],
      2: ["杖は歩行障害や視覚障害への支援用具で、聴覚の情報保障ではありません。", "Tongkat untuk gangguan berjalan atau penglihatan, bukan akses informasi pendengaran."],
      3: ["拡大読書器は弱視など視覚障害者が文字を読むための機器です。", "Pembesar bacaan digunakan orang dengan gangguan penglihatan."],
      4: ["移動用リフトは移乗困難な人のための用具で、このマークとは関係しません。", "Lift transfer untuk orang yang sulit berpindah dan tidak terkait tanda ini."],
      5: ["携帯用点字器は視覚障害者が点字を記録するための用具です。", "Alat braille portabel digunakan orang dengan gangguan penglihatan."],
    },
    point: ["障害者に関する標識の意味を理解し、障害特性に合ったコミュニケーション方法を選びます。", "Pahami arti tanda disabilitas dan pilih komunikasi sesuai karakteristik disabilitas."],
  },
};

const data = JSON.parse(fs.readFileSync(filePath, "utf8"));
let updated = 0;
for (const q of data) {
  const content = explanations[q.id];
  if (!content) continue;
  q.explanationHtml = build(q, content);
  updated += 1;
}
if (updated !== 10) throw new Error(`Expected 10 updates, received ${updated}`);
fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
console.log(`Updated ${updated} bilingual explanations.`);
