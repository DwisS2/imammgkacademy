import fs from "node:fs";

const file = "lib/kaigofukushi/imported-questions-kakomonn.json";
const esc = (value) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
const paragraph = (jp, id, className = "") =>
  `<p${className ? ` class="${className}"` : ""}><strong>日本語：</strong>${esc(jp)}<br><strong>Indonesia:</strong> ${esc(id)}</p>`;
const explanation = (question, item) => {
  const choices = Object.entries(item.choices)
    .map(([choiceId, [jp, id]]) =>
      paragraph(
        `${choiceId}．${jp}`,
        `${choiceId}. ${id}`,
        `kaigo-id-choice${choiceId === String(question.correctChoiceId) ? " is-correct" : ""}`,
      ),
    )
    .join("");
  return `<div class="kaigo-id-explanation kaigo-id-manual">${item.overview
    .map(([jp, id]) => paragraph(jp, id))
    .join("")}${choices}${paragraph(item.point[0], item.point[1], "kaigo-id-point")}</div>`;
};

const content = {
  "2022-041": {
    overview: [
      [
        "正解は2です。ベッドを車いす座面より少し高くすると、重力を利用して滑らかに移乗できます。",
        "Jawaban yang benar adalah 2. Membuat permukaan tempat tidur sedikit lebih tinggi dari kursi roda memanfaatkan gravitasi untuk transfer yang lebih mudah.",
      ],
      [
        "スライディングボードでは、車いすを近づけ、アームサポートを外し、ゆっくり臀部を移動します。",
        "Saat memakai sliding board, dekatkan kursi roda, lepaskan sandaran lengan, dan geser bokong perlahan.",
      ],
    ],
    choices: {
      1: [
        "移乗側のアームサポートを外せる車いすを準備します。",
        "Gunakan kursi roda dengan sandaran lengan sisi transfer yang dapat dilepas.",
      ],
      2: [
        "移乗先を少し低くすると、少ない力で安全に移動できます。",
        "Permukaan tujuan yang sedikit lebih rendah memungkinkan transfer aman dengan tenaga lebih kecil.",
      ],
      3: [
        "ベッドと車いすの隙間は小さくし、ボードを安定して架けます。",
        "Jarak tempat tidur dan kursi roda dibuat kecil agar papan terpasang stabil.",
      ],
      4: [
        "臀部は素早くではなく、姿勢を確認しながら少しずつ移動します。",
        "Bokong digeser sedikit demi sedikit sambil memeriksa postur, bukan dengan cepat.",
      ],
      5: [
        "ボードを抜くときは身体を反対側へ傾け、臀部の圧を抜きます。",
        "Saat menarik papan, miringkan tubuh ke sisi berlawanan agar tekanan bokong berkurang.",
      ],
    },
    point: [
      "移乗用具は、摩擦を減らし、利用者と介護者双方の負担を軽減します。",
      "Alat transfer mengurangi gesekan serta beban pengguna dan petugas.",
    ],
  },
  "2022-042": {
    overview: [
      [
        "正解は3です。膝を立てると回転軸から離れた位置に力を加えやすくなり、トルクを利用できます。",
        "Jawaban yang benar adalah 3. Menekuk lutut memungkinkan gaya diberikan lebih jauh dari sumbu putar sehingga memanfaatkan torsi.",
      ],
      [
        "トルクは、回転軸から力を加える点までの距離が長いほど小さな力で回転させやすくなる原理です。",
        "Torsi memudahkan rotasi dengan gaya lebih kecil ketika jarak titik gaya dari sumbu putar lebih panjang.",
      ],
    ],
    choices: {
      1: [
        "接地面を広げると摩擦と安定性が増し、回転しにくくなります。",
        "Memperluas bidang kontak menambah gesekan dan kestabilan sehingga tubuh lebih sulit diputar.",
      ],
      2: [
        "下肢の交差はトルクを有効に生む基本操作ではありません。",
        "Menyilangkan tungkai bukan teknik dasar untuk menghasilkan torsi secara efektif.",
      ],
      3: [
        "膝を立てることで膝を作用点として骨盤を回しやすくなります。",
        "Dengan lutut ditekuk, lutut menjadi titik gaya yang memudahkan rotasi panggul.",
      ],
      4: [
        "滑りやすいシートは摩擦を減らしますが、これはトルクではなく摩擦軽減の応用です。",
        "Seprai licin mengurangi gesekan, tetapi merupakan penerapan pengurangan gesekan, bukan torsi.",
      ],
      5: [
        "利用者へ近づくことは介護者の支持基底面に関係しますが、利用者側のトルク操作ではありません。",
        "Mendekati pengguna berkaitan dengan dasar tumpuan petugas, bukan teknik torsi pada tubuh pengguna.",
      ],
    },
    point: [
      "ボディメカニクスでは、支持基底面、重心、摩擦、てこ、トルクを場面ごとに使い分けます。",
      "Body mechanics menggunakan dasar tumpuan, pusat gravitasi, gesekan, tuas, dan torsi sesuai situasi.",
    ],
  },
  "2022-043": {
    overview: [
      [
        "正解は1です。トイレでは便器、手すり、ペーパー、洗浄ボタン、鍵などの位置を具体的に説明します。",
        "Jawaban yang benar adalah 1. Di toilet, jelaskan secara konkret posisi kloset, pegangan, tisu, tombol bilas, dan kunci.",
      ],
      [
        "視覚障害者の外出支援では、曖昧な表現を避け、本人が周囲を把握できる情報を提供します。",
        "Saat mendampingi tunanetra, hindari ungkapan samar dan berikan informasi agar pengguna memahami lingkungan.",
      ],
    ],
    choices: {
      1: [
        "トイレ内の配置を説明することは、安全と自立した使用を支えます。",
        "Menjelaskan tata letak toilet mendukung keselamatan dan penggunaan mandiri.",
      ],
      2: [
        "利用者が支援者の肘や肩を持ち、支援者が半歩前を歩くのが基本です。",
        "Pengguna memegang siku atau bahu pendamping, dan pendamping berjalan setengah langkah di depan.",
      ],
      3: [
        "狭い場所では支援者が前に立ち、腕を背中側へ動かして一列で進みます。",
        "Di tempat sempit, pendamping tetap di depan dan menggerakkan lengannya ke belakang agar berjalan satu baris.",
      ],
      4: [
        "タクシーでは利用者に車体と座席を確認してもらい、利用者から乗車します。",
        "Saat naik taksi, bantu pengguna mengenali badan mobil dan kursi, lalu pengguna masuk terlebih dahulu.",
      ],
      5: [
        "駅では転倒リスクの低いエレベーターを優先して案内します。",
        "Di stasiun, utamakan lift yang risiko jatuhnya lebih rendah.",
      ],
    },
    point: [
      "同行支援では、支援者が引っ張るのではなく、本人が情報を得て主体的に動けるようにします。",
      "Pendampingan tidak menarik pengguna, tetapi memberi informasi agar ia dapat bergerak secara aktif.",
    ],
  },
  "2022-044": {
    overview: [
      [
        "正解は4です。嚥下障害がある場合、肉・魚・野菜を軟らかく調理してまとまりやすくします。",
        "Jawaban yang benar adalah 4. Pada gangguan menelan, daging, ikan, dan sayuran dimasak lunak agar mudah dibentuk menjadi satu bolus.",
      ],
      [
        "安全な食事には姿勢、食形態、一口量、食事前の準備運動、嚥下確認が重要です。",
        "Makan aman memerlukan postur, tekstur makanan, ukuran suapan, latihan sebelum makan, dan konfirmasi menelan.",
      ],
    ],
    choices: {
      1: [
        "いすには深く座り、足底を床につけ、顎を軽く引きます。",
        "Duduklah dalam di kursi, telapak kaki menapak lantai, dan dagu sedikit ditarik.",
      ],
      2: [
        "口に食物があるときの会話は誤嚥リスクを高めるため、嚥下後に話します。",
        "Berbicara saat makanan masih di mulut meningkatkan risiko aspirasi; berbicara setelah menelan.",
      ],
      3: [
        "嚥下体操は食後ではなく食事前に行い、口腔・嚥下機能を準備します。",
        "Latihan menelan dilakukan sebelum, bukan setelah makan, untuk mempersiapkan fungsi mulut dan menelan.",
      ],
      4: [
        "軟らかい調理は咀嚼と食塊形成を助け、安全な嚥下につながります。",
        "Makanan lunak membantu mengunyah dan membentuk bolus sehingga menelan lebih aman.",
      ],
      5: [
        "細かく刻むだけでは口の中で散らばり、かえって飲み込みにくい場合があります。",
        "Mencincang kecil saja dapat membuat makanan tersebar di mulut dan justru sulit ditelan.",
      ],
    },
    point: [
      "嚥下食は単に細かくするのではなく、軟らかさ、まとまり、滑らかさを調整します。",
      "Makanan untuk gangguan menelan tidak sekadar dicincang, tetapi diatur kelembutan, kekompakan, dan kelicinannya.",
    ],
  },
  "2022-045": {
    overview: [
      [
        "正解は2です。レモンの酸味や香辛料の香りを利用すると、塩分を減らしても風味を保てます。",
        "Jawaban yang benar adalah 2. Rasa asam lemon dan aroma rempah menjaga cita rasa walau garam dikurangi.",
      ],
      [
        "慢性腎不全では病状に応じて塩分、たんぱく質、カリウムなどを調整し、必要エネルギーを確保します。",
        "Pada gagal ginjal kronis, garam, protein, kalium, dan zat lain disesuaikan menurut kondisi sambil menjaga energi yang cukup.",
      ],
    ],
    choices: {
      1: [
        "たんぱく質制限時のエネルギー不足を防ぐため、適量の植物油を活用します。",
        "Minyak nabati secukupnya digunakan untuk mencegah kekurangan energi saat protein dibatasi.",
      ],
      2: [
        "酸味や香辛料を活用した減塩調理は、腎臓と循環器への負担を減らします。",
        "Masakan rendah garam dengan asam dan rempah mengurangi beban ginjal serta sirkulasi.",
      ],
      3: [
        "肉や魚を増やすとたんぱく質が過剰になり、腎臓へ負担をかけます。",
        "Menambah daging dan ikan dapat membuat protein berlebihan dan membebani ginjal.",
      ],
      4: [
        "必要エネルギー確保のため糖質を利用する場合があり、一律に砂糖を控えるとは限りません。",
        "Karbohidrat dapat digunakan untuk memenuhi energi, sehingga gula tidak selalu dibatasi secara seragam.",
      ],
      5: [
        "生野菜はカリウムが多い場合があり、必要に応じて切って水にさらす、ゆでこぼすなどを行います。",
        "Sayuran mentah dapat tinggi kalium; bila perlu dipotong dan direndam atau direbus lalu airnya dibuang.",
      ],
    },
    point: [
      "腎臓病食は一律ではないため、医師・管理栄養士の指示と検査値に従います。",
      "Diet penyakit ginjal tidak seragam; ikuti instruksi dokter, ahli gizi, dan hasil pemeriksaan.",
    ],
  },
  "2022-046": {
    overview: [
      [
        "正解は3です。座位保持が難しい利用者の体幹機能訓練は、理学療法士と連携します。",
        "Jawaban yang benar adalah 3. Pelatihan fungsi batang tubuh bagi pengguna yang sulit mempertahankan duduk dilakukan bersama fisioterapis.",
      ],
      [
        "食事支援では、課題に応じて医師、歯科職、管理栄養士、PT、OT、STと役割分担します。",
        "Dalam dukungan makan, bekerja sama dengan dokter, tenaga gigi, ahli gizi, PT, OT, dan ST sesuai masalah.",
      ],
    ],
    choices: {
      1: [
        "スプーンや箸の操作など食事動作は、主に作業療法士へ相談します。",
        "Penggunaan sendok dan sumpit sebagai aktivitas makan terutama dikonsultasikan kepada terapis okupasi.",
      ],
      2: [
        "義歯の調整は歯科医師や歯科技工士など歯科専門職が行います。",
        "Penyesuaian gigi palsu dilakukan tenaga profesional gigi seperti dokter gigi.",
      ],
      3: [
        "理学療法士は姿勢、筋力、体幹機能、基本動作の訓練を担当します。",
        "Fisioterapis menangani postur, kekuatan otot, fungsi batang tubuh, dan gerak dasar.",
      ],
      4: [
        "嚥下訓練は主に言語聴覚士が担当し、義肢装具士ではありません。",
        "Latihan menelan terutama ditangani terapis wicara, bukan ahli prostetik-ortotik.",
      ],
      5: [
        "献立や調理方法の調整は管理栄養士と連携します。",
        "Penyesuaian menu dan cara memasak dilakukan bersama ahli gizi.",
      ],
    },
    point: [
      "多職種連携では、各職種の専門領域を理解して適切に相談します。",
      "Kolaborasi multiprofesi memerlukan pemahaman bidang keahlian tiap profesi.",
    ],
  },
  "2022-047": {
    overview: [
      [
        "正解は2です。空腹時の入浴は低血糖や立ちくらみを起こしやすいため控えます。",
        "Jawaban yang benar adalah 2. Mandi saat perut kosong dihindari karena dapat memicu gula darah rendah dan pusing.",
      ],
      [
        "入浴前には体調、食事時間、水分、湯温を確認し、安全なタイミングを選びます。",
        "Sebelum mandi, periksa kondisi, waktu makan, cairan, dan suhu air lalu pilih waktu yang aman.",
      ],
    ],
    choices: {
      1: [
        "衣服は本人の好みと自己表現を尊重して選んでもらいます。",
        "Biarkan pengguna memilih pakaian dengan menghormati selera dan ekspresi dirinya.",
      ],
      2: [
        "空腹時は体調変化を起こしやすいため、入浴を避けます。",
        "Saat perut kosong tubuh mudah mengalami perubahan kondisi, sehingga mandi dihindari.",
      ],
      3: [
        "発汗による脱水を防ぐため、入浴前後に水分を摂取します。",
        "Minum sebelum dan sesudah mandi untuk mencegah dehidrasi akibat berkeringat.",
      ],
      4: [
        "食後すぐは消化を妨げるため、少なくとも1時間程度あけます。",
        "Mandi segera setelah makan mengganggu pencernaan; beri jeda setidaknya sekitar satu jam.",
      ],
      5: [
        "45℃は熱すぎるため、高齢者では一般に38～40℃程度を目安にします。",
        "Suhu 45°C terlalu panas; untuk lansia umumnya sekitar 38–40°C.",
      ],
    },
    point: [
      "入浴は循環動態を変化させるため、空腹、食直後、発熱、著しい血圧変動時は避けます。",
      "Mandi memengaruhi sirkulasi, sehingga dihindari saat lapar, segera setelah makan, demam, atau tekanan darah sangat berubah.",
    ],
  },
  "2022-048": {
    overview: [
      [
        "正解は4です。利用者が自分で陰部を洗うときは、介護福祉職は背部に立って安全を見守ります。",
        "Jawaban yang benar adalah 4. Saat pengguna membersihkan area genital sendiri, petugas berdiri di belakang untuk menjaga keselamatan dan privasi.",
      ],
      [
        "シャワー浴では、湯温、循環器への負担、保温、羞恥心、転倒予防に配慮します。",
        "Saat mandi shower, perhatikan suhu, beban sirkulasi, kehangatan, rasa malu, dan pencegahan jatuh.",
      ],
    ],
    choices: {
      1: [
        "湯温は介護福祉職が先に確認し、その後利用者にも確認してもらいます。",
        "Petugas memeriksa suhu terlebih dahulu, kemudian meminta pengguna memastikan kenyamanannya.",
      ],
      2: [
        "心臓への急な負担を避けるため、足元など末梢から湯をかけます。",
        "Mulai menyiram dari kaki atau bagian perifer untuk menghindari beban mendadak pada jantung.",
      ],
      3: [
        "寒くても熱湯をかけず、室温調整やタオルを使って保温します。",
        "Walau dingin, jangan gunakan air sangat panas; atur suhu ruangan dan gunakan handuk untuk menghangatkan.",
      ],
      4: [
        "背部から見守ることで、羞恥心を守りながら必要時に支援できます。",
        "Mengawasi dari belakang menjaga privasi sambil memungkinkan bantuan bila diperlukan.",
      ],
      5: [
        "浴室内で水分を拭き、足底も乾かしてから脱衣室へ移動します。",
        "Keringkan tubuh dan telapak kaki di kamar mandi sebelum pindah ke ruang ganti.",
      ],
    },
    point: [
      "見守りは放置ではなく、プライバシーを守りつつ事故時にすぐ対応できる位置で行います。",
      "Pengawasan bukan meninggalkan pengguna, tetapi berada pada posisi yang menjaga privasi dan siap membantu segera.",
    ],
  },
  "2022-049": {
    overview: [
      [
        "正解は3です。左片麻痺では右手で手すりを持ち、前傾して健側下肢を使い臀部を浮かせます。",
        "Jawaban yang benar adalah 3. Pada hemiplegia kiri, gunakan tangan kanan memegang pegangan, condong ke depan, dan gunakan tungkai sehat untuk mengangkat bokong.",
      ],
      [
        "浴槽内の立ち上がりは、残存機能と前方への重心移動を利用し、ゆっくり行います。",
        "Berdiri dari bak memanfaatkan fungsi tersisa dan pergeseran pusat gravitasi ke depan secara perlahan.",
      ],
    ],
    choices: {
      1: [
        "麻痺側の左脚ではなく、力を出せる右脚を適切な位置へ引き寄せます。",
        "Posisikan tungkai kanan yang kuat, bukan mengandalkan tungkai kiri yang lumpuh.",
      ],
      2: [
        "浴槽底へ手を置くと滑りやすく、十分な支持が得られません。",
        "Meletakkan tangan di dasar bak mudah tergelincir dan tidak memberi dukungan stabil.",
      ],
      3: [
        "健側の手すりと前傾姿勢を使うことで、安全に臀部を浮かせられます。",
        "Pegangan sisi sehat dan postur condong ke depan memungkinkan bokong terangkat dengan aman.",
      ],
      4: [
        "腋窩を持ち上げると肩関節や神経を傷めるため行いません。",
        "Mengangkat dari ketiak dapat mencederai sendi bahu dan saraf, sehingga tidak dilakukan.",
      ],
      5: [
        "急いで立つと滑りや血圧変動による転倒リスクが高まります。",
        "Berdiri cepat meningkatkan risiko tergelincir dan jatuh akibat perubahan tekanan darah.",
      ],
    },
    point: [
      "立ち上がりでは、足を引く、前傾する、健側の支持物を使うという順序を整えます。",
      "Saat berdiri, atur urutan menarik kaki, mencondongkan tubuh, dan menggunakan pegangan pada sisi sehat.",
    ],
  },
  "2022-050": {
    overview: [
      [
        "正解は1です。シャワー用車いすは車輪が小さいため、段差での引っ掛かりや転倒に注意します。",
        "Jawaban yang benar adalah 1. Kursi roda shower memiliki roda kecil sehingga perlu hati-hati terhadap undakan dan risiko terbalik.",
      ],
      [
        "入浴用具は、利用者の姿勢能力と用具の構造に合わせ、固定・高さ・ベルトを確認します。",
        "Alat mandi digunakan sesuai kemampuan postur pengguna dan strukturnya dengan memeriksa penguncian, tinggi, serta sabuk.",
      ],
    ],
    choices: {
      1: [
        "小径車輪は段差を越えにくいため、ゆっくり確認して移動します。",
        "Roda kecil sulit melewati undakan, sehingga bergeraklah perlahan sambil memeriksa.",
      ],
      2: [
        "移乗台は浴槽縁と同じ高さにし、水平な移乗面をつくります。",
        "Papan transfer disetel setinggi tepi bak agar permukaan transfer sejajar.",
      ],
      3: [
        "浴槽設置式リフトは座位保持が可能な人が座位で使用します。",
        "Lift bak digunakan dalam posisi duduk oleh pengguna yang mampu mempertahankan duduk.",
      ],
      4: [
        "入浴用介助ベルトは胸部ではなく腰部へ適切に装着します。",
        "Sabuk bantuan mandi dipasang tepat di pinggang, bukan dada.",
      ],
      5: [
        "機械浴中も安全ベルトを装着し、浮力による身体のずれを防ぎます。",
        "Sabuk keselamatan tetap dipasang saat mandi mesin untuk mencegah tubuh bergeser akibat daya apung.",
      ],
    },
    point: [
      "福祉用具は正しい選択だけでなく、取扱説明と点検に沿った使用が安全を左右します。",
      "Keselamatan alat bantu bergantung bukan hanya pada pemilihan, tetapi juga penggunaan dan pemeriksaan sesuai petunjuk.",
    ],
  },
};

const questions = JSON.parse(fs.readFileSync(file, "utf8"));
let updated = 0;

for (const question of questions) {
  const item = content[question.id];
  if (!item) continue;
  question.explanationHtml = explanation(question, item);
  updated += 1;
}

if (updated !== Object.keys(content).length || updated !== 10) {
  throw new Error(`Expected to update 10 questions, updated ${updated}`);
}

fs.writeFileSync(file, `${JSON.stringify(questions, null, 2)}\n`);
console.log(`Updated ${updated} questions for 2022 batch 041-050.`);
