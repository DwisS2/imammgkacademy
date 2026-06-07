import fs from "node:fs";

const filePath = "lib/kaigofukushi/imported-questions-kakomonn.json";
const escapeHtml = (value) =>
  String(value).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const sentence = ([jp, id]) => `<p><span class="kaigo-id-jp">${escapeHtml(jp)}</span><br />${escapeHtml(id)}</p>`;
const section = (title, lines, className = "kaigo-id-card") => `<section class="${className}">
    <h4>${title}</h4>
    ${lines.map(sentence).join("\n    ")}
  </section>`;
const build = (question, content) => `<div class="kaigo-id-explanation kaigo-id-manual">
  ${section("Inti Pembahasan", content.overview)}
  ${question.choices.map((choice) => section(`Pilihan ${choice.id}. ${escapeHtml(choice.html)}`, [content.choices[choice.id]], `kaigo-id-choice ${choice.id === question.correctChoiceId ? "is-correct" : "is-wrong"}`)).join("\n  ")}
  ${section("Poin Ujian", [content.point], "kaigo-id-card kaigo-id-point")}
</div>`;

const explanations = {
  "2023-041": {
    overview: [
      ["もの盗られ妄想は、記憶障害によって自分で置いた場所を忘れ、誰かに盗られたと確信する症状です。", "Delusi barang dicuri muncul ketika gangguan memori membuat seseorang lupa tempat menyimpan barang lalu yakin barangnya dicuri."],
      ["その背景には、本人の不安感、孤独感、生活歴、性格などが関係することがあります。", "Rasa cemas, kesepian, riwayat hidup, dan kepribadian dapat menjadi latar belakangnya."],
    ],
    choices: {
      1: ["妄想は本人にとって現実であるため、論理的に説明しても誤りに気づくとは限りません。", "Bagi orang tersebut delusi terasa nyata sehingga penjelasan logis belum tentu menyadarkannya."],
      2: ["記憶障害に加えて、物を失う不安や生活上の不安から生じることが多いです。", "Selain gangguan memori, delusi sering muncul dari kecemasan kehilangan barang atau rasa tidak aman."],
      3: ["犯人とされるのは、家族や介護者など身近な人であることが多いです。", "Orang yang dituduh biasanya keluarga atau caregiver yang dekat, bukan orang yang tidak nyata."],
      4: ["主な背景は記憶障害と不安であり、幻視が中心原因ではありません。", "Latar utama adalah gangguan memori dan kecemasan, bukan halusinasi visual."],
      5: ["薬物だけで予防するのではなく、安心できる環境と本人の感情への対応を優先します。", "Pencegahan tidak mengandalkan obat saja; lingkungan aman dan respons terhadap perasaan lebih diutamakan."],
    },
    point: ["介護では妄想を強く否定せず、不安を受け止め、一緒に探すなど安心につながる対応をします。", "Dalam care, jangan membantah keras; terima kecemasannya dan lakukan respons menenangkan seperti mencari bersama."],
  },
  "2023-042": {
    overview: [
      ["慢性硬膜下血腫は、硬膜と脳表の間に血液が徐々にたまる病気です。", "Chronic subdural hematoma adalah penumpukan darah perlahan di antara dura mater dan permukaan otak."],
      ["高齢者では軽い頭部打撲の後、数週間から数か月して認知機能低下や運動障害が現れることがあります。", "Pada lansia, gangguan kognitif atau gerak dapat muncul beberapa minggu hingga bulan setelah benturan kepala ringan."],
    ],
    choices: {
      1: ["血腫の部位と大きさによって、片麻痺や歩行障害などの運動障害が起こります。", "Bergantung lokasi dan ukuran hematoma, dapat terjadi hemiplegia atau gangguan berjalan."],
      2: ["頭蓋骨骨折を伴わない軽微な外傷でも発症することがあります。", "Kondisi ini dapat muncul setelah trauma ringan tanpa patah tulang tengkorak."],
      3: ["抗凝固薬は出血しやすくするため、慢性硬膜下血腫のリスクになります。", "Antikoagulan meningkatkan kecenderungan perdarahan sehingga menjadi faktor risiko."],
      4: ["症状は転倒直後ではなく、通常は数週間から1〜2か月後に現れます。", "Gejala biasanya muncul beberapa minggu sampai satu atau dua bulan, bukan dua atau tiga hari setelah jatuh."],
      5: ["症状のある血腫では、穿頭血腫洗浄ドレナージ術などの手術が基本です。", "Pada hematoma bergejala, operasi seperti drainase melalui burr hole merupakan terapi utama."],
    },
    point: ["高齢者が転倒後に認知症様症状、頭痛、歩行障害を示したら慢性硬膜下血腫を疑います。", "Curigai chronic subdural hematoma bila lansia mengalami gejala mirip demensia, sakit kepala, atau gangguan berjalan setelah jatuh."],
  },
  "2023-043": {
    overview: [
      ["日常生活自立支援事業は、判断能力が不十分な人の地域生活を契約に基づいて支援する制度です。", "Program dukungan kemandirian sehari-hari membantu kehidupan di komunitas bagi orang dengan kemampuan menilai yang kurang berdasarkan kontrak."],
      ["福祉サービス利用援助、日常的金銭管理、書類の預かりなどを社会福祉協議会が実施します。", "Dewan kesejahteraan sosial membantu penggunaan layanan, pengelolaan uang harian, dan penyimpanan dokumen."],
    ],
    choices: {
      1: ["相談と申込みの窓口は家庭裁判所ではなく、市町村などの社会福祉協議会です。", "Tempat konsultasi dan pendaftaran adalah dewan kesejahteraan sosial, bukan pengadilan keluarga."],
      2: ["年金口座を息子名義に変更する制度ではなく、本人名義の財産管理を支援します。", "Program ini tidak mengubah rekening pensiun ke nama anak, tetapi membantu mengelola harta atas nama pengguna."],
      3: ["本人が契約内容を理解できることが利用の前提で、家族が本人に代わって契約する制度ではありません。", "Pengguna harus mampu memahami kontrak; keluarga tidak otomatis dapat membuat kontrak menggantikannya."],
      4: ["生活支援員は契約内容に基づき、水道代など日常的な支払いを代行できます。", "Life support worker dapat membantu membayar tagihan harian seperti air sesuai kontrak."],
      5: ["苦情は社会福祉協議会や運営適正化委員会などに相談し、国保連が基本窓口ではありません。", "Keluhan dikonsultasikan ke dewan kesejahteraan sosial atau komite kelayakan operasional, bukan federasi asuransi kesehatan."],
    },
    point: ["成年後見制度と異なり、本人に契約内容を理解できる能力が残っていることが必要です。", "Berbeda dari perwalian dewasa, program ini memerlukan kemampuan pengguna untuk memahami kontrak."],
  },
  "2023-044": {
    overview: [
      ["ユマニチュードは、見る、話す、触れる、立つという四つの柱で人としての尊厳を伝えるケア技法です。", "Humanitude menyampaikan martabat manusia melalui empat pilar: melihat, berbicara, menyentuh, dan berdiri."],
      ["「立つ」は、本人の能力に応じて立位をとる機会をつくり、人間らしさと身体機能を支えることです。", "Berdiri berarti memberi kesempatan mengambil posisi berdiri sesuai kemampuan untuk menopang kemanusiaan dan fungsi tubuh."],
    ],
    choices: {
      1: ["「見る」では、遠くから見守るだけでなく、正面から同じ高さで長く視線を合わせます。", "Melihat berarti menatap dari depan pada ketinggian yang sama, bukan sekadar mengawasi dari jauh."],
      2: ["「話す」では、高い大声ではなく、穏やかで前向きな言葉を使います。", "Berbicara memakai suara tenang dan kata positif, bukan nada tinggi dan keras."],
      3: ["「触れる」では、指先だけでなく手のひらを広く使い、包むように触れます。", "Menyentuh memakai telapak secara luas dan lembut, bukan ujung jari saja."],
      4: ["「立つ」は、立位をとる機会を確保して身体性と尊厳を支えることです。", "Berdiri adalah menciptakan kesempatan berdiri untuk mendukung fungsi tubuh dan martabat."],
      5: ["オートフィードバックは、ケア中の行為を言葉で実況し続ける話す技法です。", "Auto-feedback adalah terus menjelaskan tindakan care dengan kata-kata, bukan menilai care."],
    },
    point: ["四つの柱を組み合わせ、本人に「あなたを大切にしている」と伝わる関わりを行います。", "Gabungkan empat pilar agar pengguna merasakan bahwa dirinya dihargai."],
  },
  "2023-045": {
    overview: [
      ["認知症サポーターは、認知症を正しく理解し、本人と家族を地域で見守る応援者です。", "Dementia supporter adalah warga yang memahami demensia dan mendukung orang serta keluarganya di masyarakat."],
      ["ステップアップ講座を受けたサポーターには、チームオレンジでより具体的に活動することが期待されます。", "Supporter yang mengikuti step-up course diharapkan beraktivitas lebih nyata melalui Team Orange."],
    ],
    choices: {
      1: ["ステップアップ講座修了者は、チームオレンジのメンバーとして早期支援に参加できます。", "Lulusan step-up course dapat ikut Team Orange untuk memberi dukungan sejak dini."],
      2: ["100万人という初期目標はすでに達成され、現在の養成目標を表す記述ではありません。", "Target awal satu juta sudah tercapai dan bukan gambaran sasaran saat ini."],
      3: ["認知症介護実践者等養成事業は専門職向け研修で、サポーター養成とは別です。", "Pelatihan praktisi care demensia ditujukan bagi tenaga profesional dan berbeda dari supporter."],
      4: ["認知症サポーターは専門職資格ではなく、地域の理解者・応援者です。", "Dementia supporter bukan kualifikasi profesional, tetapi pendukung di masyarakat."],
      5: ["養成講座は主に都道府県、市町村、全国規模の企業・団体などが実施します。", "Kursus terutama diselenggarakan pemerintah daerah atau organisasi dan perusahaan nasional, bukan pemerintah pusat langsung."],
    },
    point: ["認知症サポーターから一歩進んだ地域支援の仕組みがチームオレンジです。", "Team Orange adalah mekanisme dukungan masyarakat yang lebih aktif setelah dementia supporter."],
  },
  "2023-046": {
    overview: [
      ["認知症ケアパスは、認知症の進行状態に応じて利用できる医療・介護・生活支援の流れを示すものです。", "Dementia care path menunjukkan alur layanan medis, care, dan dukungan hidup sesuai perkembangan kondisi demensia."],
      ["本人と家族が、いつ、どこで、どのような支援を受けられるかを地域ごとに理解できます。", "Pengguna dan keluarga dapat memahami kapan, di mana, dan dukungan apa yang tersedia di wilayahnya."],
    ],
    choices: {
      1: ["認知症ケアパスは都道府県単位ではなく、主に市町村ごとに作成されます。", "Dementia care path dibuat terutama per kota/desa, bukan per prefektur."],
      2: ["介護保険のサービスそのものではなく、地域のサービスを整理した情報と流れです。", "Ini bukan layanan asuransi care, tetapi informasi terstruktur tentang layanan wilayah."],
      3: ["認知症の状態に応じた適切なサービス提供の流れをまとめたものです。", "Dokumen ini merangkum alur layanan yang tepat sesuai kondisi orang dengan demensia."],
      4: ["レスパイトケアは家族介護者が休息をとるための支援で、別の概念です。", "Respite care adalah dukungan istirahat bagi caregiver keluarga dan merupakan konsep berbeda."],
      5: ["市町村と認知症地域支援推進員などが中心となり、ケアマネジャー個人が作成するものではありません。", "Pemerintah kota dan dementia community support promoter berperan utama, bukan care manager seorang diri."],
    },
    point: ["ケアパスは診断前の相談から進行期の支援まで、地域資源を切れ目なく示します。", "Care path menunjukkan sumber daya wilayah secara berkelanjutan sejak konsultasi awal hingga tahap lanjut."],
  },
  "2023-047": {
    overview: [
      ["認知症ライフサポートモデルは、認知症の人の生活全体を本人中心に支える考え方です。", "Dementia life support model mendukung seluruh kehidupan orang dengan demensia secara berpusat pada dirinya."],
      ["自己決定、残存能力、なじみの地域での継続した生活を重視します。", "Model ini menekankan keputusan diri, kemampuan yang masih ada, dan hidup berkelanjutan di wilayah yang familiar."],
    ],
    choices: {
      1: ["各職種が別々の目標を立てるのではなく、本人の目標を共有して連携します。", "Profesi tidak membuat tujuan terpisah, tetapi berbagi tujuan pengguna dan bekerja sama."],
      2: ["終末期だけでなく、認知症の初期から人生の最終段階まで継続して支援します。", "Dukungan diberikan sejak tahap awal hingga akhir hayat, bukan hanya fase terminal."],
      3: ["本人の思いを確認し、生活上の選択と自己決定を支えます。", "Model ini memastikan keinginan pengguna dan mendukung pilihan serta keputusan dirinya."],
      4: ["生活をサービスに任せるのではなく、本人の力と地域資源を生かします。", "Kehidupan tidak diserahkan kepada layanan; kemampuan pengguna dan sumber daya wilayah dimanfaatkan."],
      5: ["施設入所を促すモデルではなく、なじみの地域での生活継続を支えます。", "Model ini tidak mendorong masuk fasilitas, tetapi mendukung hidup di wilayah yang dikenal."],
    },
    point: ["認知症があっても、本人は選択する主体であり、能力と役割をもつ生活者として支援します。", "Walaupun memiliki demensia, pengguna tetap subjek yang memilih dan memiliki kemampuan serta peran."],
  },
  "2023-048": {
    overview: [
      ["手続き記憶は、身体で覚えた技能や習慣のやり方に関する記憶です。", "Memori prosedural adalah ingatan tentang cara melakukan keterampilan atau kebiasaan yang tersimpan dalam tubuh."],
      ["長年続けた裁縫は、認知症になっても比較的保たれやすい手続き記憶として現れます。", "Menjahit yang dilakukan bertahun-tahun dapat tetap muncul sebagai memori prosedural yang relatif terjaga pada demensia."],
    ],
    choices: {
      1: ["作業記憶は、課題中に情報を一時的に保持して処理する記憶です。", "Working memory menyimpan dan mengolah informasi sementara saat melakukan tugas."],
      2: ["展望的記憶は、将来の予定や行動を覚えておく記憶です。", "Prospective memory adalah ingatan tentang rencana atau tindakan di masa depan."],
      3: ["短期記憶は、情報を短時間だけ保持する記憶です。", "Memori jangka pendek menyimpan informasi hanya sebentar."],
      4: ["陳述記憶は、事実や出来事を言葉で説明できる記憶です。", "Memori deklaratif adalah ingatan fakta atau peristiwa yang dapat dijelaskan dengan kata-kata."],
      5: ["裁縫のやり方のような技能は、手続き記憶に分類されます。", "Keterampilan seperti cara menjahit termasuk memori prosedural."],
    },
    point: ["認知症ケアでは、昔から身についた技能や習慣を活動に生かすことができます。", "Dalam care demensia, keterampilan dan kebiasaan lama dapat dimanfaatkan sebagai aktivitas."],
  },
  "2023-049": {
    overview: [
      ["ストレングスの視点は、問題や弱さだけでなく、本人の強み、能力、資源、可能性に注目します。", "Perspektif strength melihat kekuatan, kemampuan, sumber daya, dan potensi pengguna, bukan masalah saja."],
      ["見つけた強みを本人の望む生活と課題解決に生かします。", "Kekuatan tersebut digunakan untuk kehidupan yang diinginkan dan penyelesaian masalah."],
    ],
    choices: {
      1: ["個人の特性や強さを見つけ、それを生かして支援することがストレングスの視点です。", "Menemukan karakteristik dan kekuatan pribadi lalu memanfaatkannya adalah perspektif strength."],
      2: ["障害のない人と同じ生活条件を整える考え方はノーマライゼーションです。", "Menyamakan kondisi hidup dengan orang tanpa disabilitas menjelaskan normalisasi."],
      3: ["全人間的復権を目標とする考え方はリハビリテーションです。", "Pemulihan manusia secara menyeluruh adalah gagasan rehabilitasi."],
      4: ["権利を代弁・擁護する支援はアドボカシーです。", "Mewakili dan membela hak adalah advocacy."],
      5: ["抑圧された力や権利を取り戻す支援はエンパワメントです。", "Mengembalikan kekuatan dan hak yang tertindas adalah empowerment."],
    },
    point: ["「できないこと」から始めず、「できること・得意なこと・支えてくれる資源」を見つけます。", "Jangan mulai dari yang tidak bisa; cari kemampuan, kelebihan, dan sumber daya pendukung."],
  },
  "2023-050": {
    overview: [
      ["自立生活運動は、障害当事者が主体となって地域で自分らしく生活する権利を求めた運動です。", "Independent living movement dipimpin penyandang disabilitas untuk menuntut hak hidup sesuai dirinya di masyarakat."],
      ["自立とは全てを一人ですることではなく、必要な支援を受けながら自分で意思決定することです。", "Mandiri bukan melakukan semuanya sendiri, tetapi membuat keputusan sendiri sambil menerima bantuan yang diperlukan."],
    ],
    choices: {
      1: ["障害の有無にかかわらず同じ生活条件を目指す考え方はノーマライゼーションです。", "Kondisi hidup yang sama tanpa memandang disabilitas menjelaskan normalisasi."],
      2: ["失った地位や権利の回復はリハビリテーションの理念に近い説明です。", "Memulihkan kedudukan atau hak yang hilang lebih dekat dengan rehabilitasi."],
      3: ["自分の生活について自ら選択し、意思決定することがIL運動の中心です。", "Memilih dan memutuskan sendiri tentang kehidupan adalah inti IL movement."],
      4: ["医療職による機能回復訓練は医学モデルに基づくリハビリテーションです。", "Latihan pemulihan fungsi oleh tenaga medis merupakan rehabilitasi berdasarkan medical model."],
      5: ["「完全参加と平等」は1981年の国際障害者年のテーマです。", "Full participation and equality adalah tema International Year of Disabled Persons 1981."],
    },
    point: ["IL運動では「自己決定」と「自己選択」を重視し、当事者が運営する自立生活センターへ発展しました。", "IL movement menekankan keputusan dan pilihan diri lalu berkembang menjadi independent living center yang dikelola penyandang disabilitas."],
  },
};

const data = JSON.parse(fs.readFileSync(filePath, "utf8"));
let updated = 0;
for (const question of data) {
  const content = explanations[question.id];
  if (!content) continue;
  question.explanationHtml = build(question, content);
  updated += 1;
}
if (updated !== 10) throw new Error(`Expected 10 updates, received ${updated}`);
fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
console.log(`Updated ${updated} bilingual explanations.`);
