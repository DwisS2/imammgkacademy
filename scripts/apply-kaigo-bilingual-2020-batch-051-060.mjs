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
  "2020-051": {
    overview: [
      [
        "膀胱留置カテーテルを使用している利用者への対応では、尿流の遮断による尿路感染症や膀胱への尿貯留を防ぐため、カテーテルの折れやねじれの有無をこまめに確認することが極めて重要です。",
        "Dalam asuhan pengguna kateter urine menetap, sangat penting untuk rutin memeriksa apakah selang kateter terlipat atau tertekuk guna mencegah infeksi saluran kemih serta penyumbatan aliran urine yang masuk ke kantong urine."
      ]
    ],
    choices: {
      1: [
        "水分摂取を控えると、尿が濃縮されて尿路感染症を起こしやすくなるため不適切です。十分な水分摂取を促します。",
        "Membatasi asupan air minum memicu konsentrasi urine dan meningkatkan risiko infeksi saluran kemih; pengguna justru harus cukup minum."
      ],
      2: [
        "カテーテルが折れていないことを確認することは、尿流閉塞を防ぐための最も基本的かつ適切な対応です。",
        "Memastikan selang kateter tidak terlipat adalah tindakan pemeliharaan yang paling mendasar dan tepat."
      ],
      3: [
        "採尿バッグは、尿の逆流による感染を防ぐため、常に膀胱（下腹部）よりも低い位置に設置します。同じ高さではありません。",
        "Kantong urine wajib diposisikan lebih rendah dari kandung kemih (lower abdomen) untuk mencegah aliran balik urine; tidak boleh sejajar."
      ],
      4: [
        "尿漏れが見られた場合は、カテーテル屈曲や閉塞、カフの破損等が疑われますが、カテーテルの抜去は医療行為であり介護職が行ってはなりません。",
        "Jika terjadi kebocoran urine, kemungkinan terjadi lipatan/sumbatan. Namun, mencabut kateter adalah tindakan medis dan dilarang dilakukan oleh staf kaigo."
      ],
      5: [
        "尿量や尿の色の観察・記録は、介護福祉職の重要な業務であり、看護師にのみ依頼する対応は不適切です。",
        "Memeriksa dan mencatat volume serta warna urine adalah tugas penting staf kaigo, tidak perlu menyerahkannya hanya kepada perawat."
      ]
    },
    point: [
      "カテーテル管理の基本：①バッグは膀胱より低く置く（逆流感染の防止）、②折れ・ねじれ・圧迫がないかの確認（尿閉の防止）、③十分な水分補給の維持。",
      "Dasar perawatan kateter: 1. Kantong urine selalu di bawah kandung kemih, 2. Cek lipatan/sumbatan selang, 3. Pastikan hidrasi yang cukup."
    ]
  },
  "2020-052": {
    overview: [
      [
        "解熱用坐薬（ suppositoria ）の挿入では、挿入後に薬が括約筋の力で押し出されて肛門外に排出されないよう、確実に直腸内に留まっていることを確認することが重要です。",
        "Dalam pemberian obat suppositoria (坐薬) penurun panas melalui anus, sangat penting untuk memastikan obat tersebut tetap berada di dalam rektum dan tidak terdorong keluar kembali oleh otot sfingter setelah dimasukkan."
      ]
    ],
    choices: {
      1: [
        "坐薬を挿入する際は、仰臥位ではなく、左側臥位（または右側臥位）になり、両膝を軽く曲げた姿勢（シムス位に近い姿勢）をとってもらうのが挿入しやすく適切です。",
        "Saat memasukkan suppositoria, posisikan pengguna berbaring miring (posisi Sims) dengan lutut ditekuk agar lebih mudah dimasukkan, bukan telentang."
      ],
      2: [
        "挿入時は、腹圧がかかって挿入しにくくなる腹式呼吸ではなく、口を開けてゆっくり息を吐いてもらう（口呼吸）ことで肛門括約筋の緊張を緩めます。",
        "Saat obat masuk, anjurkan bernapas santai lewat mulut (bukan napas perut) untuk merilekskan otot anus agar obat mudah masuk."
      ],
      3: [
        "坐薬は、体温で溶けて滑りやすく、かつ挿入しやすいように、丸くとがっている先端側から挿入します。とがっていない方からではありません。",
        "Suppositoria dimasukkan mulai dari ujung yang runcing/bulat terlebih dahulu agar licin dan mudah masuk, bukan bagian yang rata."
      ],
      4: [
        "挿入直後は、括約筋の反射で坐薬が排出されることがあるため、排出されないよう清潔なガーゼ等で肛門部をしばらく押さえ、排出がないことを確認することが最も適切です。",
        "Setelah dimasukkan, pastikan suppositoria tidak keluar kembali dengan menekan anus perlahan menggunakan kasa steril selama beberapa saat."
      ],
      5: [
        "衣服を整えるのは、汚染された手袋を外した（あるいは新しい手袋に替えた）後に行います。汚れた手袋のまま衣服に触れると汚染を広げるため不適切です。",
        "Sarung tangan kotor wajib dilepas terlebih dahulu sebelum merapikan pakaian pengguna agar tidak menularkan kuman ke pakaian."
      ]
    },
    point: [
      "坐薬挿入の介助：①体位は側臥位、②とがった先端から挿入、③挿入後の確実な保持と排出確認、④手袋の適切な着脱による感染予防。",
      "Prosedur suppositoria: 1. Posisi miring (lateral), 2. Masukkan ujung runcing dulu, 3. Tahan anus sejenak untuk cegah keluar, 4. Lepas sarung tangan sebelum merapikan baju."
    ]
  },
  "2020-053": {
    overview: [
      [
        "肉入りのカレーやシチューなど、粘度が高く酸素が少ない煮込み料理を大釜等で調理し、常温で保存すると、熱に強い「ウエルシュ菌（ Clostridium perfringens ）」が急速に増殖し、食中毒を引き起こします。",
        "Masakan berkuah kental seperti kari daging atau stew yang disimpan pada suhu ruangan semalaman sangat rentan memicu perkembangbiakan bakteri anaerob \"Clostridium perfringens\" (ウエルシュ菌) yang membentuk spora tahan panas."
      ]
    ],
    choices: {
      1: [
        "ウエルシュ菌は熱に強い芽胞（がほう）を形成するため、翌日の通常の再加熱では死滅せず、カレーの常温保存において最も注意すべき原因菌であり、正解です。",
        "Clostridium perfringens membentuk spora yang tahan panas dan berkembang biak cepat saat kari dibiarkan di suhu ruang, sehingga paling perlu diwaspadai."
      ],
      2: [
        "カンピロバクターは主に鶏肉の生食等で発生し、加熱調理によって死滅するため、翌日再加熱したカレーの原因菌としては一般的ではありません。",
        "Campylobacter biasanya berasal dari daging ayam mentah dan mudah mati oleh pemanasan, bukan penyebab utama kasus kari semalam."
      ],
      3: [
        "サルモネラ菌は卵や食肉などから発生し、十分な加熱で予防できるため、翌日加熱したカレーでの発生リスクはウエルシュ菌より低いです。",
        "Salmonella umumnya terkait kontaminasi telur atau daging mentah dan mati dengan pemanasan standar."
      ],
      4: [
        "腸炎ビブリオは海水中に存在し、生の魚介類を介して発生する食中毒原因菌です。カレーでの増殖は考えにくいです。",
        "Vibrio parahaemolyticus hidup di air laut dan menular melalui seafood mentah, bukan pada masakan kari."
      ],
      5: [
        "黄色ブドウ球菌は手指の化膿創などから食品に移行し、熱に強い毒素を作りますが、煮込み料理の大量保存において爆発的に増殖するのはウエルシュ菌です。",
        "Staphylococcus aureus menghasilkan racun tahan panas akibat kontaminasi luka di tangan, tetapi bakteri utama pada stew/kari yang disimpan suhu ruang adalah Clostridium perfringens."
      ]
    },
    point: [
      "ウエルシュ菌の特徴：嫌気性（酸素を嫌う）、芽胞形成（熱に極めて強い）。対策は「調理後速やかに冷却し、冷蔵・冷凍保存する」ことです。",
      "Karakteristik Welchii: Bersifat anaerob (tidak butuh oksigen) dan membentuk spora (tahan panas). Pencegahan: dinginkan masakan dengan cepat lalu simpan di kulkas."
    ]
  },
  "2020-054": {
    overview: [
      [
        "ノロウイルス（ Norovirus ）は非常に感染力が強く、乾燥すると空気中に舞い上がって飛沫・空気感染を引き起こします。処理にあたっては、アルコールが効きにくいため「次亜塩素酸ナトリウム」による消毒を行い、ウイルスを飛散させない手順を遵守します。",
        "Norovirus memiliki daya penularan sangat kuat dan dapat menyebar lewat udara jika muntahan kering. Penanganannya memerlukan disinfektan \"natrium hipoklorit\" (pemutih klorin) karena norovirus kebal terhadap alkohol. Proses pembersihan harus dilakukan tanpa memicu penyebaran partikel virus."
      ]
    ],
    choices: {
      1: [
        "汚物を拭き取ったペーパータオルをごみ箱にそのまま捨てると、ゴミ箱内で乾燥してウイルスが舞い上がるため不適切です。ビニール袋に入れて密閉して廃棄します。",
        "Membuang tisu bekas muntah langsung ke tong sampah akan memicu virus kering terbang di udara. Seharusnya segel rapat di dalam kantong plastik."
      ],
      2: [
        "ノロウイルスはノンエンベロープウイルスのためアルコールに対する耐性が強く、アルコールの噴霧だけでは消毒効果が不十分です。",
        "Norovirus tidak memiliki selubung lipid (non-enveloped), membuatnya kebal terhadap alkohol medis biasa."
      ],
      3: [
        "汚染された衣服を強くもみ洗いすると、水しぶきと共にウイルスが空気中に飛散し、介護者が吸入感染するリスクが高まるため不適切です。",
        "Mengucek kuat pakaian yang tercemar memicu cipratan air bermuatan virus melayang di udara, meningkatkan risiko staf kaigo menghirup virus."
      ],
      4: [
        "嘔吐物を静かに取り除いた後、衣服を次亜塩素酸ナトリウム溶液（適切な濃度：通常0.02%〜0.1%）に浸漬して消毒することは最も適切です。",
        "Membuang muntahan perlahan lalu merendam pakaian dalam larutan natrium hipoklorit (disinfektan klorin) adalah langkah yang paling tepat."
      ],
      5: [
        "40℃の温水洗濯ではノロウイルスは失活しません。失活には85℃以上で1分以上の加熱が必要です。",
        "Mencuci dengan air hangat 40 derajat tidak membunuh norovirus; virus baru mati pada suhu minimal 85 derajat Celsius selama 1 menit."
      ]
    },
    point: [
      "ノロウイルス嘔吐物処理の鉄則：①次亜塩素酸ナトリウムを使用、②使い捨て手袋・マスク・エプロンの着用、③もみ洗い厳禁、④汚物は密閉廃棄。",
      "Aturan emas norovirus: 1. Gunakan natrium hipoklorit, 2. Pakai APD lengkap (masker, sarung tangan, celemek), 3. Dilarang mengucek baju, 4. Segel rapat sampah infeksius."
    ]
  },
  "2020-055": {
    overview: [
      [
        "認知症により判断能力が低下している高齢者が訪問販売で不必要な契約を結んでしまった場合、一定期間内であれば無条件で契約解除ができる「クーリング・オフ」の適用について、迅速かつ専門的なアドバイスを受けられる行政の専門窓口は「消費生活センター」です。",
        "Jika lansia dengan penurunan daya keputusan akibat demensia menandatangani kontrak penjualan pintu-ke-pintu (door-to-door), permohonan pembatalan tanpa syarat (cooling-off) dapat dikonsultasikan secara cepat dan gratis ke lembaga resmi pemerintah bernama \"消費生活センター\" (Pusat Layanan Konsumen)."
      ]
    ],
    choices: {
      1: [
        "行政書士は書類作成等の専門家ですが、クーリング・オフに関する迅速かつ無料の公的相談窓口としては最優先されません。",
        "Gyoseishoshi adalah pembuat dokumen hukum profesional, tetapi bukan merupakan pos rujukan gratis utama untuk komplain konsumen."
      ],
      2: [
        "消費生活センター（消費者ホットライン）は、悪質商法や契約トラブル、クーリング・オフの手続きについての専門窓口であり、相談相手として最も適切です。",
        "Syohiseikatsu Center adalah lembaga resmi pemerintah untuk menangani masalah kontrak konsumen dan prosedur cooling-off, sehingga paling tepat dituju."
      ],
      3: [
        "家庭裁判所は、成年後見人の選任や申立てを行う機関であり、クーリング・オフの相談を迅速に行う窓口ではありません。",
        "Pengadilan Keluarga bertugas menangani perwalian dewasa (Koken), bukan tempat konsultasi instan pembatalan kontrak dagang."
      ],
      4: [
        "保健所は地域住民の健康増進や感染症対策を行う機関であり、契約トラブルは管轄外です。",
        "Kantor Kesehatan (Hokenjo) menangani kesehatan masyarakat dan pencegahan penyakit, tidak menangani sengketa jual beli."
      ],
      5: [
        "相談支援事業所は障害福祉サービス等の利用相談を行う機関であり、消費者トラブルの専門窓口ではありません。",
        "Kantor asisten layanan disabilitas bertugas menyusun rencana kesejahteraan disabilitas, bukan konflik transaksi niaga."
      ]
    },
    point: [
      "消費者保護支援：高齢者の契約被害・訪問販売トラブルの初期対応では「消費生活センター（消費者ホットライン：電話番号188）」に迅速に相談します。",
      "Perlindungan konsumen: Untuk kasus penipuan atau klaim pembatalan (cooling-off) lansia, hubungi segera Pusat Layanan Konsumen (hotline 188)."
    ]
  },
  "2020-056": {
    overview: [
      [
        "高齢者の不眠の訴えに対しては、睡眠薬に頼る前に生活リズム（サーカディアンリズム）を整えるアプローチが有効です。起床時に日光（強い光）を浴びることで、脳内時計がリセットされ、夜間のスムーズなメラトニン分泌による眠気が促されます。",
        "Dalam mendampingi lansia yang mengeluh tidak bisa tidur, pendekatan terbaik sebelum obat tidur adalah merapikan ritme sirkadian harian. Paparan cahaya matahari di pagi hari mereset jam biologis otak dan memicu rasa kantuk alami di malam hari melalui hormon melatonin."
      ]
    ],
    choices: {
      1: [
        "起床時に日光を浴びることは、体内時計の同調（リセット）を促し、夜間の質の高い睡眠を促す助言として最も適切です。",
        "Menganjurkan terkena cahaya matahari saat bangun tidur pagi mereset jam tubuh dan memicu tidur lelap di malam hari, sehingga paling tepat."
      ],
      2: [
        "日中の長い昼寝（30分以上）は、夜間の睡眠への欲求（睡眠圧）を低下させ、夜間の不眠を悪化させるため不適切です。昼寝は20〜30分程度にとどめます。",
        "Tidur siang yang terlalu lama justru menurunkan rasa kantuk malam dan memperburuk insomnia; batasi tidur siang maksimal 20-30 menit."
      ],
      3: [
        "夕食後2時間以内に就寝すると、胃腸の消化活動が睡眠中に活発になり、浅い眠り（中途覚醒）の原因となるため避けるべきです。",
        "Tidur dalam 2 jam setelah makan mengganggu pencernaan saat tidur dan memicu tidur dangkal, sehingga perlu dihindari."
      ],
      4: [
        "緑茶にはカフェインが含まれており、中枢神経を興奮させ入眠を妨げるため、就寝前の摂取を勧めるのは不適切です。",
        "Teh hijau mengandung kafein tinggi yang memicu terjaga, sehingga tidak boleh disarankan diminum sebelum tidur."
      ],
      5: [
        "眠気がないのに決まった時間に就床すると、ベッドの中で焦りが生じて自律神経が緊張し、かえって眠れなくなるため不適切です。「眠くなってから寝床に入る」よう助言します。",
        "Memaksa tidur pada jam yang sama saat belum mengantuk memicu stres dan ketegangan saraf. Anjurkan tidur hanya saat mata sudah mengantuk."
      ]
    },
    point: [
      "高齢者の不眠対策：①朝の光を浴びる、②規則正しい起床時間、③日中の適度な活動・運動、④就寝前のカフェイン・アルコール制限。",
      "Asuhan insomnia lansia: 1. Berjemur matahari pagi, 2. Bangun tidur konsisten, 3. Aktivitas aktif di siang hari, 4. Batasi kafein/alkohol sebelum tidur."
    ]
  },
  "2020-057": {
    overview: [
      [
        "施設における夜間の睡眠環境の整備では、温度、湿度、照明、衣類、および騒音（音環境）の管理が大切です。特に夜間勤務中の介護職員の話し声や足音は、利用者の安眠を妨げる大きな要因となるため、防音・消音への配慮が求められます。",
        "Menciptakan lingkungan tidur yang baik di fasilitas lansia memerlukan pengaturan suhu, kelembapan, pencahayaan, pakaian, dan pengendalian bising. Khususnya suara obrolan atau langkah kaki staf jaga malam yang berisiko mengganggu tidur lansia."
      ]
    ],
    choices: {
      1: [
        "湿度は50%〜60%が適切であり、20%以下は乾燥しすぎて口腔や気道の粘膜を痛め、感染症や咳嗽の原因になるため不適切です。",
        "Kelembapan tidur ideal adalah 50% hingga 60%. Di bawah 20% terlalu kering dan melukai mukosa pernapasan."
      ],
      2: [
        "寝衣（パジャマ）は、寝返りを妨げないように、締め付けが少なく吸湿性・通気性に優れたゆったりした形のものを選びます。",
        "Pakaian tidur harus longgar dan fleksibel agar tidak menghalangi gerakan membalikkan badan saat tidur."
      ],
      3: [
        "冷暖房の風が体に直接当たると、過度な体温変化や乾燥を引き起こし、体調不良や安眠妨害につながるため不適切です。",
        "Angin dari AC/pemanas tidak boleh langsung mengenai tubuh karena memicu kedinginan atau kulit kering."
      ],
      4: [
        "夜間の照明は、はっきり見える明るさにするのではなく、ホルモン分泌や睡眠を妨げないように間接照明や足元灯（照度約0.5〜1ルクス）を使用します。",
        "Lampu kamar malam hari harus redup (footlight) untuk menjaga sekresi hormon tidur, bukan menyalakan lampu utama yang terang."
      ],
      5: [
        "静かな夜間環境を保つために、介護福祉職同士の会話が利用者の居室に響かないように配慮することは極めて適切です。",
        "Menjaga agar obrolan sesama staf kaigo tidak bergema di lorong dekat kamar lansia sangat tepat demi menjamin tidur yang tenang."
      ]
    },
    point: [
      "睡眠環境の条件：室温（夏25〜28℃、冬15〜18℃）、湿度（50〜60%）、照度（消灯時はほぼ暗闇、移動用に足元灯）、静穏性の確保。",
      "Kondisi lingkungan tidur: Suhu (panas 25-28C, dingin 15-18C), kelembapan (50-60%), cahaya redup di lantai, dan suasana yang senyap."
    ]
  },
  "2020-058": {
    overview: [
      [
        "睡眠薬（睡眠導入剤）を服用している高齢者では、薬の作用（筋弛緩作用や持ち越し効果）によって、翌朝や日中に「ふらつき」「強い眠気」が生じやすく、転倒・骨折の重大なリスクとなります。このような随伴症状（副作用）がみられた場合は、医師への報告・相談が最優先されます。",
        "Lansia pengguna obat tidur sangat rentan mengalami efek samping seperti lemas otot (muscle relaxation) dan kantuk sisa obat (hangover effect) pada siang hari yang memicu risiko jatuh. Jika ditemukan gejala limbung/goyang, wajib segera melaporkannya ke dokter."
      ]
    ],
    choices: {
      1: [
        "睡眠薬をアルコールと一緒に服用すると、中枢神経抑制作用が過剰に強まり、呼吸抑制や意識障害などの生命の危険が生じるため絶対に避けます。",
        "Minum obat tidur bersama alkohol sangat dilarang karena memperkuat efek penekanan saraf pusat secara berlebih dan membahayakan nyawa."
      ],
      2: [
        "多くの睡眠薬は服用後短時間で効果が現れるため、服用後は起きておかず、すぐにベッドに入って就寝するよう伝えます。",
        "Obat tidur bereaksi cepat; pengguna harus langsung berbaring di tempat tidur setelah minum obat, bukan disuruh terjaga selama 1 jam."
      ],
      3: [
        "日中のふらつきは、睡眠薬の副作用（筋弛緩作用や持ち越し効果）の可能性が高く、転倒防止の観点からも速やかに医師に伝えて連携することは最も適切です。",
        "Mendapati pengguna limbung pada siang hari adalah tanda efek samping; melaporkannya langsung ke dokter adalah tindakan paling tepat."
      ],
      4: [
        "薬の追加や用量変更は医師のみが判断するものであり、介護福祉職の判断で追加服用を勧めることは違法かつ危険です。",
        "Menyarankan penambahan dosis obat di luar instruksi medis adalah tindakan ilegal dan sangat berbahaya."
      ],
      5: [
        "服薬時間は処方箋や医師の指示（就寝前等）に従うべきであり、介護福祉職の判断で服薬時間を勝手に変更してはなりません。",
        "Waktu minum obat diatur oleh resep dokter, staf kaigo tidak boleh mengubah jadwal minum obat secara sepihak."
      ]
    },
    point: [
      "睡眠薬の副作用への介護：高齢者における副作用（ふらつき、ふらつきによる転倒、持ち越し効果、せん妄）の出現に留意し、多職種（医師・薬剤師・看護師）と情報共有します。",
      "Pemantauan obat tidur: Amati efek samping obat (limbung, kantuk di siang hari, disorientasi/delirium) dan komunikasikan dengan tim medis."
    ]
  },
  "2020-059": {
    overview: [
      [
        "看取り期（終末期）にみられる「死前喘鳴（しぜんぜんめい：death rattle）」は、喉元の唾液や分泌物が呼吸に伴って「ゴロゴロ」と鳴る現象です。本人は意識レベルの低下により苦痛を感じていないことが多いですが、周囲の家族は苦しそうに見えて強い不安や悲しみを抱きます。介護職は、これが自然な経過であることを穏やかに説明し、体位変換（側臥位）等で音を軽減させながら、家族の気持ちに寄り添うことが適切です。",
        "Dalam fase akhir hayat (terminal), suara napas berbunyi \"grog-grog\" (death rattle / 死前喘鳴) umum terjadi karena penumpukan lendir/sekresi di tenggorokan. Lansia umumnya tidak merasa sesak akibat penurunan kesadaran, tetapi keluarga merasa cemas. Staf kaigo harus menjelaskan secara lembut bahwa ini proses alami, merubah posisi tubuh miring untuk meredakan bunyi, dan menemani keluarga."
      ]
    ],
    choices: {
      1: [
        "死前喘鳴は旅立ちの自然なプロセスであることを説明し、側臥位への体位変換など体位の工夫を提案して、家族と共に静かに見守る対応は最も適切です。",
        "Menjelaskan bahwa ini proses alami akhir hayat, mengatur posisi tubuh miring untuk meringankan suara lendir, dan mendampingi keluarga adalah langkah paling tepat."
      ],
      2: [
        "「意識がないから心配ない」と伝えるのは、家族の「苦しそう」という不安な感情を否定し、突き放すような対応となるため不適切です。",
        "Mengatakan \"pasien tidak sadar jadi tidak usah cemas\" mengabaikan empati dan meremehkan ketakutan keluarga."
      ],
      3: [
        "看取り期における咽頭吸引は、本人の咽頭粘膜を傷つけて刺激し、余計に分泌物を増やして本人に強い苦痛を与えるため、原則として死前喘鳴に対しては行いません。",
        "Penyedotan lendir (suction) aktif pada tenggorokan saat fase terminal justru melukai mukosa, menambah lendir, dan memicu rasa sakit bagi pasien."
      ],
      4: [
        "「励まして」と家族に求めることは、死を前にして精神的に追い詰められている家族に対して、さらなる心理的負担（プレッシャー）を与えるため不適切です。",
        "Mendesak keluarga untuk menyemangati pasien akan menumpuk beban emosional mereka yang sedang berduka."
      ],
      5: [
        "本人の希望および家族の同意のもとで施設での看取り介護を行っている段階であり、死前喘鳴を理由に救急車を呼ぶ対応は適切ではありません。",
        "Memanggil ambulans tidak sesuai karena pasien berada dalam program perawatan akhir hayat di fasilitas (not for resuscitation)."
      ]
    },
    point: [
      "死前喘鳴への看護・介護：①側臥位（または頭部挙上）にすることで分泌物が喉元に溜まるのを防ぎ、喘鳴音を和らげます。②家族への説明（苦痛はないこと）とグリーフケア（寄り添い）に注力します。",
      "Asuhan death rattle: 1. Posisikan miring (atau naikkan kepala) untuk meredakan bunyi lendir, 2. Edukasi keluarga bahwa pasien tidak merasa sakit, dan berikan dukungan emosional."
    ]
  },
  "2020-060": {
    overview: [
      [
        "施設での死後の介護（エンゼルケア）は、故人の尊厳を守るだけでなく、遺された家族が死を受け入れ、グリーフワーク（悲嘆作業）を始めるための重要なプロセスです。介護福祉職は、家族の心情に配慮し、一緒に最後のお世話を行うかどうかの意向を確認することが推奨されます。",
        "Perawatan setelah kematian (angel care / エンゼルケア) di fasilitas tidak hanya menjaga kehormatan mendiang, tetapi juga membantu keluarga memulai proses berkabung (grief work). Sangat dianjurkan bagi staf kaigo untuk mengonfirmasi apakah keluarga ingin ikut berpartisipasi merawat jenazah demi kedamaian batin mereka."
      ]
    ],
    choices: {
      1: [
        "ペースメーカーは体内に埋め込まれた医療機器であり、その取り外しは医師が行うべき医療行為です。介護職が行うことはできません。",
        "Pelepasan alat pacu jantung (pacemaker) adalah tindakan bedah medis dan wajib dilakukan oleh dokter, bukan staf kaigo."
      ],
      2: [
        "死亡後に口が開いている場合、紐等で顎をきつく縛るのは遺体の尊厳を損ねるため避けます。枕を高めにするか、丸めたタオルを顎の下に当てて口を閉じさせます。",
        "Mengikat dagu jenazah dengan tali sangat tidak dianjurkan karena melukai martabat fisik jenazah. Gunakan topangan handuk di bawah dagu."
      ],
      3: [
        "衣服は単に着せやすさだけで選ぶのではなく、故人が生前に好んでいた服や、家族が故人に着せたいと希望する服を選びます。",
        "Pakaian dipilih bukan berdasarkan kemudahan memakaikannya, melainkan pakaian yang disukai mendiang semasa hidup atau pilihan keluarga."
      ],
      4: [
        "死後の清拭には、アルコール液やぬるま湯などを使用し、皮膚の湿潤状態や感染防止に配慮して行います。単なる水だけを使用するとは限りません。",
        "Seka jenazah dilakukan dengan air hangat atau alkohol medis untuk kebersihan dan disinfeksi, tidak terbatas pada air biasa."
      ],
      5: [
        "家族が故人との最期のケアに関わることは、大切なグリーフケア（悲嘆の受容）となるため、家族の参加の意向を確認することは最も適切です。",
        "Mengonfirmasi keinginan keluarga untuk ikut merawat jenazah (seperti menyeka wajah/tangan) sangat tepat untuk membantu proses penerimaan duka mereka."
      ]
    },
    point: [
      "エンゼルケア（死後の介護）の意義：①遺体の尊厳保持と感染予防（排泄物等の処理）、②家族に対するグリーフケア（ケアへの参加の確認など、最期の時間を大切にする）。",
      "Makna angel care: 1. Menjaga martabat jenazah dan pencegahan infeksi (tutup lubang tubuh), 2. Memberikan dukungan duka (grief care) bagi keluarga."
    ]
  }
};

const questions = JSON.parse(fs.readFileSync(file, "utf8"));
let updated = 0;

for (const question of questions) {
  const item = content[question.id];
  if (!item) continue;
  question.explanationHtml = explanation(question, item);
  updated += 1;
}

if (updated !== Object.keys(content).length) {
  throw new Error(`Expected to update ${Object.keys(content).length} questions, updated ${updated}`);
}

fs.writeFileSync(file, `${JSON.stringify(questions, null, 2)}\n`);
console.log(`Updated ${updated} questions for 2020 batch 051-060.`);
