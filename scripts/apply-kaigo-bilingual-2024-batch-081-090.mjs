import fs from "node:fs";

const filePath = "lib/kaigofukushi/imported-questions-kakomonn.json";

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function sentence(jp, id) {
  return `<p><span class="kaigo-id-jp">${escapeHtml(jp)}</span><br />${escapeHtml(id)}</p>`;
}

function section(title, lines, className = "kaigo-id-card") {
  return `<section class="${className}">
    <h4>${title}</h4>
    ${lines.map(([jp, id]) => sentence(jp, id)).join("\n    ")}
  </section>`;
}

function build(question, content) {
  const choices = question.choices.map((choice) => {
    const lines = content.choices[choice.id];
    if (!lines) throw new Error(`Missing ${question.id} choice ${choice.id}`);

    return section(
      `Pilihan ${choice.id}. ${escapeHtml(choice.html)}`,
      lines,
      `kaigo-id-choice ${choice.id === question.correctChoiceId ? "is-correct" : "is-wrong"}`,
    );
  });

  return `<div class="kaigo-id-explanation kaigo-id-manual">
  ${section("Inti Pembahasan", content.overview)}
  ${choices.join("\n  ")}
  ${section("Poin Ujian", content.point)}
</div>`;
}

const explanations = {
  "2024-081": {
    overview: [
      ["関節リウマチでは、関節の痛み、こわばり、変形が起こり、手指で強く握る動作が難しくなります。", "Pada rheumatoid arthritis terjadi nyeri, kaku, dan perubahan bentuk sendi sehingga gerakan menggenggam kuat menjadi sulit."],
      ["住環境は、関節を保護し、少ない力で安全に動けるように整えます。", "Lingkungan rumah perlu melindungi sendi dan memungkinkan gerakan aman dengan tenaga minimal."],
    ],
    choices: {
      1: [["平手すりは、強く握らなくても手のひらや前腕で体を支えられます。", "Pegangan datar dapat menopang tubuh dengan telapak tangan atau lengan tanpa genggaman kuat."], ["そのため、この選択肢が正解です。", "Karena itu, pilihan ini benar."]],
      2: [["座面が低いと、立ち上がるときに膝や股関節へ大きな負担がかかります。", "Kursi rendah memberi beban besar pada lutut dan panggul saat berdiri."]],
      3: [["床の布団から起き上がる動作は、関節への負担が大きくなります。", "Bangun dari futon di lantai memberi beban besar pada sendi."]],
      4: [["開き戸は開閉時に広い動作が必要です。引き戸のほうが少ない力で扱いやすくなります。", "Pintu ayun membutuhkan gerakan luas; pintu geser lebih mudah digunakan dengan tenaga kecil."]],
      5: [["2階の居室では階段を使う必要があり、痛みや移動の負担が増えます。", "Kamar di lantai dua mengharuskan penggunaan tangga dan menambah nyeri serta beban mobilitas."]],
    },
    point: [["関節リウマチでは、「強く握らない」「低い位置から立たない」「階段を減らす」という関節保護を考えます。", "Pada rheumatoid arthritis, pikirkan perlindungan sendi: tidak menggenggam kuat, tidak berdiri dari posisi rendah, dan mengurangi tangga."]],
  },
  "2024-082": {
    overview: [
      ["心身機能が低下した高齢者の住環境は、移動しやすさと転倒予防を重視して改善します。", "Perbaikan rumah lansia dengan penurunan fungsi berfokus pada kemudahan bergerak dan pencegahan jatuh."],
      ["車いすでは、硬く平らで抵抗の少ない床材が適しています。", "Untuk kursi roda, lantai yang keras, rata, dan hambatannya kecil lebih sesuai."],
    ],
    choices: {
      1: [["砂利道は足元や車輪が不安定になり、つまずきや移動困難につながります。", "Jalan kerikil membuat kaki dan roda tidak stabil serta meningkatkan risiko tersandung."]],
      2: [["丸いドアノブは握って回す力が必要です。レバーハンドルのほうが使いやすいです。", "Kenop bulat membutuhkan kekuatan menggenggam dan memutar; lever handle lebih mudah."]],
      3: [["階段の先端は反対色にして、段差を見分けやすくする必要があります。", "Ujung anak tangga perlu berwarna kontras agar perbedaan tinggi mudah terlihat."]],
      4: [["畳よりフローリングのほうが車輪の抵抗が少なく、安定して移動できます。", "Flooring memiliki hambatan roda lebih kecil daripada tatami sehingga kursi roda lebih stabil."], ["そのため、この選択肢が正解です。", "Karena itu, pilihan ini benar."]],
      5: [["洋式浴槽は長くて深さが浅いものが多く、出入りや姿勢保持が難しくなる場合があります。", "Bathtub gaya Barat sering panjang dan dangkal sehingga keluar-masuk serta mempertahankan posisi dapat lebih sulit."]],
    },
    point: [["住環境整備では、平らな動線、見やすい色、操作しやすい取っ手、立ち座りしやすい高さを確認します。", "Periksa jalur rata, warna yang mudah dilihat, gagang yang mudah dioperasikan, dan ketinggian yang memudahkan duduk-berdiri."]],
  },
  "2024-083": {
    overview: [
      ["ギャッチベッドで背上げをする前に、利用者の体とベッドの屈曲位置を合わせます。", "Sebelum menaikkan sandaran gatch bed, posisi tubuh pengguna disesuaikan dengan titik tekuk bed."],
      ["臀部をベッド中央の曲がる部分に合わせると、ずれや圧迫を減らせます。", "Menempatkan bokong pada bagian tengah yang menekuk mengurangi pergeseran dan tekanan."],
    ],
    choices: {
      1: [["背部の圧抜きは、背上げ後に衣類や皮膚のずれを整えるために行います。", "Mengurangi tekanan pada punggung dilakukan setelah sandaran dinaikkan untuk merapikan pergeseran pakaian dan kulit."]],
      2: [["臀部を屈曲位置に合わせることで、背上げ時の身体のずり下がりを防ぎます。", "Menyesuaikan bokong dengan titik tekuk mencegah tubuh melorot saat sandaran dinaikkan."], ["そのため、この選択肢が正解です。", "Karena itu, pilihan ini benar."]],
      3: [["介助中は介護者が安全に作業できる高さに調整し、終了後に低くします。", "Saat membantu, tinggi bed disesuaikan agar petugas bekerja aman; setelah selesai baru diturunkan."]],
      4: [["足をフットボードまで移動すると、臀部がベッドの屈曲位置から外れます。", "Menggeser kaki sampai footboard membuat bokong keluar dari titik tekuk bed."]],
      5: [["身体を斜めにすると、背上げ後の姿勢が不安定になります。", "Posisi tubuh miring membuat postur setelah sandaran dinaikkan menjadi tidak stabil."]],
    },
    point: [["「背上げ前」は臀部とベッドの屈曲点を合わせ、「背上げ後」は背部の圧抜きを行います。", "Sebelum menaikkan sandaran, sesuaikan bokong dengan titik tekuk; setelahnya, kurangi tekanan punggung."]],
  },
  "2024-084": {
    overview: [
      ["左片麻痺では、左側が麻痺側です。立ち上がり時には麻痺側の膝折れと転倒を防ぎます。", "Pada hemiplegia kiri, sisi kiri adalah sisi lumpuh. Saat berdiri, cegah lutut sisi lumpuh tertekuk dan jatuh."],
      ["利用者の残存能力を生かしながら、介護福祉職は麻痺側を支えます。", "Care worker menopang sisi lumpuh sambil memanfaatkan kemampuan yang masih dimiliki pengguna."],
    ],
    choices: {
      1: [["介護福祉職は転倒を防ぐため、基本的に麻痺側である左側に位置します。", "Untuk mencegah jatuh, care worker pada dasarnya berada di sisi lumpuh, yaitu kiri."]],
      2: [["深く座ると足が床から遠くなり、重心を前へ移して立つことが難しくなります。", "Duduk terlalu dalam menjauhkan kaki dari lantai dan menyulitkan pemindahan pusat gravitasi ke depan."]],
      3: [["真上に立つのではなく、上体を前傾して重心を足へ移してから立ち上がります。", "Bukan berdiri lurus ke atas; tubuh dicondongkan ke depan agar pusat gravitasi berpindah ke kaki."]],
      4: [["麻痺側へ荷重をかけすぎると、膝折れや転倒の危険があります。", "Memberi beban berlebihan ke sisi lumpuh meningkatkan risiko lutut tertekuk dan jatuh."]],
      5: [["左膝を保持することで、麻痺側の膝折れを防ぎ安全に立ち上がれます。", "Menahan lutut kiri mencegah lutut sisi lumpuh tertekuk sehingga pengguna dapat berdiri dengan aman."], ["そのため、この選択肢が正解です。", "Karena itu, pilihan ini benar."]],
    },
    point: [["片麻痺の立ち上がり介助では、麻痺側に立ち、足底接地、前傾、膝折れ予防を確認します。", "Dalam bantuan berdiri pada hemiplegia, berada di sisi lumpuh dan periksa telapak kaki, condong ke depan, serta pencegahan lutut tertekuk."]],
  },
  "2024-085": {
    overview: [
      ["車いす介助では、段差、坂道、溝で前輪が引っかからないようにし、利用者の恐怖感にも配慮します。", "Dalam bantuan kursi roda, cegah roda depan tersangkut di perbedaan tinggi, tanjakan, dan celah serta perhatikan rasa takut pengguna."],
      ["エレベーターには、車いすを正面からまっすぐ進めて入ります。", "Kursi roda dimasukkan ke elevator dengan maju lurus dari depan."],
    ],
    choices: {
      1: [["急な上り坂を速く進むと、利用者に恐怖を与え、介護者も制御しにくくなります。", "Mendorong cepat di tanjakan curam menakutkan pengguna dan menyulitkan petugas mengendalikan kursi roda."]],
      2: [["急な下り坂は、介護者が速度を制御できるように後ろ向きでゆっくり下ります。", "Turunan curam dilewati mundur secara perlahan agar petugas dapat mengendalikan kecepatan."]],
      3: [["踏切では前輪を溝に落とさないよう、線路に対して直角に進みます。駆動輪を上げる方法ではありません。", "Di perlintasan, lewat secara tegak lurus agar roda depan tidak masuk celah; bukan dengan mengangkat roda penggerak."]],
      4: [["正面からまっすぐ進むと、エレベーターの床の溝を安定して越えられます。", "Maju lurus dari depan membuat roda lebih stabil saat melewati celah lantai elevator."], ["そのため、この選択肢が正解です。", "Karena itu, pilihan ini benar."]],
      5: [["段差を下りるときは後ろ向きになり、駆動輪からゆっくり下ろします。", "Saat turun dari perbedaan tinggi, kursi roda dibalik dan roda penggerak diturunkan perlahan terlebih dahulu."]],
    },
    point: [["上りは前向き、急な下りと段差を下りるときは後ろ向きが基本です。", "Prinsipnya: tanjakan dilalui maju, sedangkan turunan curam dan turun dari perbedaan tinggi dilakukan mundur."]],
  },
  "2024-086": {
    overview: [
      ["高齢者の爪は乾燥して硬くなりやすいため、入浴後など爪が柔らかいときに少しずつ切ります。", "Kuku lansia cenderung kering dan keras sehingga dipotong sedikit demi sedikit saat lebih lunak, misalnya setelah mandi."],
      ["爪切り後は、切り口をやすりで滑らかにして皮膚の傷を防ぎます。", "Setelah dipotong, ujung kuku dihaluskan dengan kikir agar tidak melukai kulit."],
    ],
    choices: {
      1: [["入浴前よりも、爪が柔らかくなる入浴後のほうが安全に切りやすくなります。", "Kuku lebih aman dan mudah dipotong setelah mandi ketika lebih lunak, bukan sebelumnya."]],
      2: [["深爪を防ぐため、爪先の白い部分を少し残します。", "Sedikit bagian putih kuku disisakan untuk mencegah kuku dipotong terlalu dalam."]],
      3: [["一度に切らず、爪の形を見ながら端から少しずつ切ります。", "Kuku tidak dipotong sekaligus; potong sedikit demi sedikit dari sisi sambil melihat bentuknya."]],
      4: [["両端も整えますが、皮膚を傷つけないよう深く切り込みません。", "Kedua sisi tetap dirapikan, tetapi tidak dipotong terlalu dalam agar kulit tidak terluka."]],
      5: [["やすりで切り口を滑らかにすると、衣類への引っかかりや皮膚の傷を防げます。", "Menghaluskan ujung kuku mencegah kuku tersangkut pakaian dan melukai kulit."], ["そのため、この選択肢が正解です。", "Karena itu, pilihan ini benar."]],
    },
    point: [["医学的管理が不要な場合でも、皮膚、爪の色、厚さ、変形を観察し、異常時は医療職へ相談します。", "Walaupun tidak perlu pengelolaan medis, amati kulit, warna, ketebalan, dan perubahan bentuk kuku; konsultasikan jika ada kelainan."]],
  },
  "2024-087": {
    overview: [
      ["片麻痺の更衣は、「着るときは麻痺側から、脱ぐときは健側から」が基本です。", "Prinsip berpakaian pada hemiplegia adalah memakai dari sisi lumpuh dan melepas dari sisi sehat."],
      ["左足を右大腿の上にのせると、左足へズボンを通しやすくなります。", "Meletakkan kaki kiri di atas paha kanan memudahkan memasukkan kaki kiri ke celana."],
    ],
    choices: {
      1: [["脱ぐときは、まず動かしやすい健側である右側から外します。", "Saat melepas, mulai dari sisi sehat yang mudah digerakkan, yaitu kanan."]],
      2: [["右膝を高く上げると、麻痺側の左臀部へ荷重がかかり、姿勢が不安定になります。", "Mengangkat lutut kanan tinggi memberi beban pada bokong kiri yang lumpuh dan membuat postur tidak stabil."]],
      3: [["麻痺側の左足を右大腿にのせると、安定した姿勢で左足からズボンを通せます。", "Meletakkan kaki kiri yang lumpuh di paha kanan memungkinkan celana dipasang dari kaki kiri dengan postur stabil."], ["そのため、この選択肢が正解です。", "Karena itu, pilihan ini benar."]],
      4: [["立ち上がる前にズボンを膝より上まで上げておくと、立位時間を短くできます。", "Sebelum berdiri, celana dinaikkan melewati lutut agar waktu berdiri dapat dipersingkat."]],
      5: [["介護福祉職は、ふらつきを支えられるよう麻痺側の左側に立ちます。", "Care worker berdiri di sisi lumpuh, yaitu kiri, agar dapat menopang jika pengguna goyah."]],
    },
    point: [["更衣では自立を促しながら、端座位の安定と麻痺側の保護を優先します。", "Saat berpakaian, dorong kemandirian sambil memprioritaskan kestabilan duduk di tepi bed dan perlindungan sisi lumpuh."]],
  },
  "2024-088": {
    overview: [
      ["嚥下機能が低下した人には、まとまりやすく、滑らかで、口や喉に残りにくい食品を選びます。", "Untuk penurunan fungsi menelan, pilih makanan yang mudah menyatu, lembut, dan tidak mudah tersisa di mulut atau tenggorokan."],
      ["プリンは均一で滑らかにまとまり、比較的飲み込みやすい食品です。", "Puding memiliki tekstur seragam, lembut, dan relatif mudah ditelan."],
    ],
    choices: {
      1: [["クッキーは口の中で細かく砕け、粉が気道へ入りやすくなります。", "Cookie mudah menjadi remah halus yang dapat masuk ke jalan napas."]],
      2: [["カステラは水分が少なく、唾液を吸って口や喉に付着しやすい食品です。", "Castella relatif kering, menyerap air liur, dan mudah menempel di mulut atau tenggorokan."]],
      3: [["もなかの皮は口や上あごに付着しやすく、まとまりにくい食品です。", "Kulit monaka mudah menempel di mulut atau langit-langit dan sulit menyatu."]],
      4: [["餅は粘着性が高く、喉に詰まって窒息する危険があります。", "Mochi sangat lengket dan berisiko menyumbat tenggorokan hingga menyebabkan sesak."]],
      5: [["プリンは滑らかでまとまりやすく、嚥下機能が低下した人にも比較的安全です。", "Puding lembut dan mudah menyatu sehingga relatif aman bagi orang dengan penurunan fungsi menelan."], ["そのため、この選択肢が正解です。", "Karena itu, pilihan ini benar."]],
    },
    point: [["嚥下食では、「硬い」「ぱさつく」「粉になる」「べたつく」「水分が分離する」食品を避けます。", "Pada makanan untuk disfagia, hindari makanan keras, kering, beremah, sangat lengket, atau cairannya mudah terpisah."]],
  },
  "2024-089": {
    overview: [
      ["管理栄養士は、栄養状態、献立、食事量、食形態などを専門的に評価します。", "Ahli gizi terdaftar menilai kondisi gizi, menu, jumlah makan, dan bentuk makanan secara profesional."],
      ["食べ残しが目立つ場合は、摂取量不足や低栄養の危険があるため連携が必要です。", "Jika sisa makanan banyak, perlu kolaborasi karena ada risiko asupan kurang dan malnutrisi."],
    ],
    choices: {
      1: [["食事摂取量、嗜好、献立、食形態を見直すため、管理栄養士と連携します。", "Kolaborasi dengan ahli gizi diperlukan untuk meninjau asupan, selera, menu, dan bentuk makanan."], ["そのため、この選択肢が正解です。", "Karena itu, pilihan ini benar."]],
      2: [["経管栄養中の嘔吐は誤嚥の危険があるため、まず看護職など医療職へ報告します。", "Muntah saat nutrisi enteral berisiko aspirasi sehingga pertama-tama dilaporkan kepada perawat atau tenaga medis."]],
      3: [["食事姿勢の安定には、理学療法士や作業療法士などとの連携が適しています。", "Untuk kestabilan postur makan, kolaborasi dengan fisioterapis atau terapis okupasi lebih sesuai."]],
      4: [["義歯のぐらつきは、歯科医師や歯科衛生士へ相談します。", "Gigi palsu yang longgar dikonsultasikan kepada dokter gigi atau perawat gigi."]],
      5: [["摂食・嚥下機能の訓練は、言語聴覚士などの専門職と連携します。", "Latihan fungsi makan dan menelan dilakukan bersama tenaga profesional seperti terapis wicara."]],
    },
    point: [["多職種連携では、栄養は管理栄養士、姿勢はPT・OT、口腔は歯科、嚥下訓練はSTと整理します。", "Dalam kolaborasi: gizi kepada ahli gizi, postur kepada PT/OT, mulut kepada tenaga gigi, dan latihan menelan kepada ST."]],
  },
  "2024-090": {
    overview: [
      ["血液透析を受ける人は、腎機能低下によりカリウム、リン、塩分、水分などが体内にたまりやすくなります。", "Pada hemodialisis, penurunan fungsi ginjal membuat kalium, fosfor, garam, dan cairan mudah menumpuk."],
      ["野菜をゆでこぼすと、ゆで汁へカリウムが溶け出し、摂取量を減らせます。", "Merebus sayuran lalu membuang air rebusannya dapat mengurangi kalium karena larut ke dalam air."],
    ],
    choices: {
      1: [["塩分を多くとると口渇と水分摂取が増え、高血圧や浮腫につながります。", "Asupan garam tinggi meningkatkan rasa haus dan konsumsi cairan serta dapat menyebabkan hipertensi dan edema."]],
      2: [["野菜を小さく切ってゆで、ゆで汁を捨てるとカリウムを減らせます。", "Memotong dan merebus sayuran lalu membuang airnya dapat mengurangi kalium."], ["そのため、この選択肢が正解です。", "Karena itu, pilihan ini benar."]],
      3: [["乳製品にはリンが多く含まれるため、量を調整する必要があります。", "Produk susu mengandung banyak fosfor sehingga jumlahnya perlu diatur."]],
      4: [["透析間の体重増加や心臓への負担を防ぐため、水分は指示に従って制限します。", "Cairan dibatasi sesuai instruksi untuk mencegah kenaikan berat badan antardialisis dan beban jantung."]],
      5: [["魚や肉のたんぱく質は必要ですが、多くとるのではなく栄養指導に従って適量をとります。", "Protein ikan dan daging diperlukan, tetapi dikonsumsi secukupnya sesuai arahan gizi, bukan sebanyak mungkin."]],
    },
    point: [["透析食は一律ではありません。検査値と医師・管理栄養士の指示に従って、塩分、水分、カリウム、リンを調整します。", "Diet dialisis tidak seragam; garam, cairan, kalium, dan fosfor diatur menurut hasil pemeriksaan serta instruksi dokter dan ahli gizi."]],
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

if (updated !== Object.keys(explanations).length) {
  throw new Error(`Expected ${Object.keys(explanations).length} updates, received ${updated}`);
}

fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`, "utf8");
console.log(`Updated ${updated} bilingual explanations.`);
