import fs from "node:fs";

const file = "lib/kaigofukushi/imported-questions-kakomonn.json";
const esc = (value) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
const paragraph = ([ja, id], className = "") =>
  `<p${className ? ` class="${className}"` : ""}><strong>日本語：</strong>${esc(ja)}<br><strong>Indonesia:</strong> ${esc(id)}</p>`;

const content = {
  "2021-001": [
    ["正解は1です。リッチモンドは『ソーシャル・ケース・ワークとは何か』をまとめ、現代の社会福祉に影響を与えました。", "Jawaban benar adalah 1. Richmond merangkum “What is Social Case Work?” dan memengaruhi kesejahteraan sosial modern."],
    ["人物と著作を正しく組み合わせて判断する問題です。", "Soal ini dinilai dengan memasangkan tokoh dan karya secara benar."],
    ["選択肢1：適切です。リッチモンドはケースワークの基礎を築きました。", "Pilihan 1: Tepat. Richmond meletakkan dasar case work."],
    ["選択肢2：『種の起源』はフロイトではなくダーウィンの著作です。", "Pilihan 2: “The Origin of Species” adalah karya Darwin, bukan Freud."],
    ["選択肢3：『精神分析学入門』はマルサスではなくフロイトの著作です。", "Pilihan 3: “Introductory Lectures on Psychoanalysis” adalah karya Freud, bukan Malthus."],
    ["選択肢4：『看護覚え書』はヘレン・ケラーではなくナイチンゲールの著作です。", "Pilihan 4: “Notes on Nursing” ditulis Nightingale, bukan Helen Keller."],
    ["選択肢5：『人口論』はダーウィンではなくマルサスの著作です。", "Pilihan 5: “Essay on the Principle of Population” adalah karya Malthus, bukan Darwin."],
    ["ポイント：リッチモンドとソーシャル・ケース・ワークの組合せを覚えます。", "Poin penting: Ingat pasangan Richmond dan social case work."],
  ],
  "2021-002": [
    ["正解は3です。胃ろうの選択はAさん自身の生活と尊厳に関わるため、まず本人の意思を確認します。", "Jawaban benar adalah 3. Pilihan gastrostomi menyangkut hidup dan martabat A, sehingga kehendaknya harus dipastikan lebih dahulu."],
    ["介護福祉職は医療判断をしませんが、本人中心の意思決定を支援します。", "介護福祉職 tidak membuat keputusan medis, tetapi mendukung pengambilan keputusan yang berpusat pada pengguna."],
    ["選択肢1：医療行為を決めなくても、意思決定過程への支援はできます。", "Pilihan 1: Walau tidak menentukan tindakan medis, petugas tetap dapat mendukung proses keputusan."],
    ["選択肢2：医師の判断だけでなく、本人の希望を尊重する必要があります。", "Pilihan 2: Selain keputusan dokter, harapan pengguna harus dihormati."],
    ["選択肢3：適切です。家族より先にAさん自身の考えを確認します。", "Pilihan 3: Tepat. Pikiran A sendiri dipastikan sebelum pendapat keluarga."],
    ["選択肢4：妻と長男のどちらかではなく、本人の意思が中心です。", "Pilihan 4: Pusatnya bukan memilih istri atau anak, melainkan kehendak pengguna."],
    ["選択肢5：医師の説明を聞くことも有効ですが、まず本人の意思を確認します。", "Pilihan 5: Mendengar dokter berguna, tetapi kehendak pengguna harus dipastikan dahulu."],
    ["ポイント：倫理的な支援では、本人の自己決定と尊厳を最優先します。", "Poin penting: Dukungan etis mengutamakan penentuan diri dan martabat pengguna."],
  ],
  "2021-003": [
    ["正解は2です。役割葛藤とは、複数の役割から相反する期待を受けて悩む状態です。", "Jawaban benar adalah 2. Konflik peran terjadi saat tuntutan dari beberapa peran saling bertentangan."],
    ["仕事と家族介護を同時に果たそうとする場面は代表的な役割葛藤です。", "Upaya memenuhi pekerjaan sekaligus merawat keluarga adalah contoh utama konflik peran."],
    ["選択肢1：他者の期待に合わせた行動であり、役割期待に近いです。", "Pilihan 1: Ini perilaku memenuhi harapan orang lain dan lebih dekat dengan role expectation."],
    ["選択肢2：適切です。労働者と家族介護者という二つの役割が衝突しています。", "Pilihan 2: Tepat. Peran pekerja dan caregiver keluarga saling bertabrakan."],
    ["選択肢3：楽しむ利用者を演じることはロールプレイです。", "Pilihan 3: Memainkan pengguna yang menikmati kegiatan adalah role playing."],
    ["選択肢4：訓練中にふざけることは役割から距離をとる役割距離です。", "Pilihan 4: Bercanda saat latihan menunjukkan role distance."],
    ["選択肢5：孫の遊び相手という新しい役割を担っている例です。", "Pilihan 5: Ini contoh mengambil peran baru sebagai teman bermain cucu."],
    ["ポイント：二つ以上の役割の要求が両立しにくい状態が役割葛藤です。", "Poin penting: Konflik peran adalah keadaan ketika tuntutan dua peran atau lebih sulit dipenuhi bersamaan."],
  ],
  "2021-004": [
    ["正解は4です。Bさんの「大丈夫」という言葉と不安そうな表情は矛盾しています。", "Jawaban benar adalah 4. Ucapan B “tidak apa-apa” bertentangan dengan ekspresi wajahnya yang cemas."],
    ["介護福祉職は言葉だけでなく、表情、声の調子、姿勢などの非言語情報も観察します。", "介護福祉職 mengamati bukan hanya kata, tetapi juga ekspresi, nada suara, dan postur."],
    ["選択肢1：非言語メッセージは言葉と同じ内容を強調していません。", "Pilihan 1: Pesan nonverbal tidak menegaskan isi yang sama dengan ucapan."],
    ["選択肢2：不安な表情は「大丈夫」という言葉を補強していません。", "Pilihan 2: Ekspresi cemas tidak memperkuat ucapan “tidak apa-apa.”"],
    ["選択肢3：Bさんは言葉も使っており、非言語だけではありません。", "Pilihan 3: B juga memakai kata-kata, bukan hanya pesan nonverbal."],
    ["選択肢4：適切です。言語と非言語の内容が一致していません。", "Pilihan 4: Tepat. Isi pesan verbal dan nonverbal tidak sesuai."],
    ["選択肢5：表情は会話の順番を調整するためのものではありません。", "Pilihan 5: Ekspresi tersebut bukan untuk mengatur alur percakapan."],
    ["ポイント：言葉と表情が異なる場合、背景にある本当の気持ちを丁寧に確認します。", "Poin penting: Bila kata dan ekspresi berbeda, periksa perasaan sebenarnya dengan hati-hati."],
  ],
  "2021-005": [
    ["正解は2です。核家族の中で、ひとり親と未婚の子からなる世帯が増加しています。", "Jawaban benar adalah 2. Dalam keluarga inti, rumah tangga orang tua tunggal dengan anak belum menikah meningkat."],
    ["家族変容は世帯人数、未婚率、高齢者世帯、離婚などの統計から捉えます。", "Perubahan keluarga dilihat dari jumlah anggota, proporsi belum menikah, rumah tangga lansia, dan perceraian."],
    ["選択肢1：1世帯当たり人数は全国平均で3.5人を下回ります。", "Pilihan 1: Rata-rata anggota per rumah tangga nasional di bawah 3,5 orang."],
    ["選択肢2：適切です。ひとり親と未婚の子の世帯は増加傾向です。", "Pilihan 2: Tepat. Rumah tangga orang tua tunggal dan anak belum menikah meningkat."],
    ["選択肢3：50歳時未婚割合は女性より男性のほうが高いです。", "Pilihan 3: Proporsi belum menikah pada usia 50 lebih tinggi pada pria."],
    ["選択肢4：65歳以上がいる世帯で単独世帯が最も多いとはいえません。", "Pilihan 4: Rumah tangga tunggal bukan bentuk terbanyak pada data rumah tangga dengan lansia."],
    ["選択肢5：長期間結婚した夫婦の離婚は減少ではなく増加傾向です。", "Pilihan 5: Perceraian pasangan yang lama menikah cenderung meningkat, bukan menurun."],
    ["ポイント：近年は世帯規模の縮小と家族形態の多様化が進んでいます。", "Poin penting: Belakangan ini ukuran rumah tangga mengecil dan bentuk keluarga makin beragam."],
  ],
  "2021-006": [
    ["正解は3です。セルフヘルプグループは、同じ問題や経験をもつ当事者が相互に支え合う集団です。", "Jawaban benar adalah 3. Self-help group adalah kelompok orang dengan masalah atau pengalaman sama yang saling mendukung."],
    ["患者会では、同じ疾患をもつ人が経験や情報を共有します。", "Dalam kelompok pasien, orang dengan penyakit sama berbagi pengalaman dan informasi."],
    ["選択肢1：町内会は地域住民による自治組織です。", "Pilihan 1: Asosiasi lingkungan adalah organisasi warga setempat."],
    ["選択肢2：学生自治会は学校や大学の学生組織です。", "Pilihan 2: Organisasi mahasiswa adalah organisasi siswa atau mahasiswa."],
    ["選択肢3：適切です。患者会は同じ課題をもつ当事者の相互援助です。", "Pilihan 3: Tepat. Kelompok pasien merupakan bantuan timbal balik antarorang dengan masalah sama."],
    ["選択肢4：専門職団体は資格や職業を共通とする組織です。", "Pilihan 4: Organisasi profesi beranggotakan orang dengan profesi atau kualifikasi sama."],
    ["選択肢5：ボランティア団体は他者支援を目的とし、当事者集団とは限りません。", "Pilihan 5: Kelompok relawan membantu orang lain dan tidak selalu beranggotakan pihak yang mengalami masalah sama."],
    ["ポイント：セルフヘルプは「同じ経験をもつ当事者同士の相互援助」です。", "Poin penting: Self-help berarti bantuan timbal balik antarorang dengan pengalaman sama."],
  ],
  "2021-007": [
    ["正解は4です。福祉三法に三つの法律が加わり、福祉六法となりました。", "Jawaban benar adalah 4. Tiga undang-undang ditambahkan pada tiga hukum kesejahteraan sehingga menjadi enam hukum."],
    ["追加された法律には老人福祉法、精神薄弱者福祉法、母子福祉法があります。", "Hukum tambahan mencakup Undang-Undang Kesejahteraan Lansia, disabilitas intelektual, dan ibu-anak."],
    ["選択肢1：社会福祉法は福祉六法の一つではありません。", "Pilihan 1: Undang-Undang Kesejahteraan Sosial bukan bagian enam hukum tersebut."],
    ["選択肢2：地域保健法は保健分野の法律です。", "Pilihan 2: Undang-Undang Kesehatan Daerah adalah hukum bidang kesehatan."],
    ["選択肢3：介護保険法は後に制定され、福祉六法には含まれません。", "Pilihan 3: Undang-Undang Asuransi Perawatan dibuat kemudian dan bukan bagian enam hukum."],
    ["選択肢4：適切です。老人福祉法は福祉六法に含まれます。", "Pilihan 4: Tepat. Undang-Undang Kesejahteraan Lansia termasuk enam hukum kesejahteraan."],
    ["選択肢5：障害者基本法は福祉六法に含まれません。", "Pilihan 5: Undang-Undang Dasar Penyandang Disabilitas tidak termasuk enam hukum."],
    ["ポイント：福祉六法のうち後から加わった法律として老人福祉法を押さえます。", "Poin penting: Ingat Undang-Undang Kesejahteraan Lansia sebagai hukum yang ditambahkan kemudian."],
  ],
  "2021-008": [
    ["正解は3です。2017年度の社会保障給付費では年金関係が全体の40％を超えています。", "Jawaban benar adalah 3. Pada 2017, manfaat pensiun melebihi 40% pengeluaran jaminan sosial."],
    ["給付費の構成では年金が最も大きく、次に医療が続きます。", "Dalam komposisi manfaat, pensiun paling besar dan diikuti medis."],
    ["選択肢1：社会保障給付費は国の一般会計当初予算を上回ります。", "Pilihan 1: Pengeluaran jaminan sosial melampaui anggaran awal akun umum negara."],
    ["選択肢2：介護対策給付費は全体の30％を超えていません。", "Pilihan 2: Manfaat perawatan tidak melebihi 30% total."],
    ["選択肢3：適切です。年金関係給付費は全体の40％超です。", "Pilihan 3: Tepat. Manfaat pensiun lebih dari 40% total."],
    ["選択肢4：医療関係給付費は前年度より減少していません。", "Pilihan 4: Manfaat medis tidak menurun dari tahun sebelumnya."],
    ["選択肢5：福祉その他の給付費も前年度より減少していません。", "Pilihan 5: Manfaat kesejahteraan dan lainnya juga tidak menurun."],
    ["ポイント：社会保障給付費では年金の割合が最も大きいことを覚えます。", "Poin penting: Ingat bahwa pensiun mengambil porsi terbesar pengeluaran jaminan sosial."],
  ],
  "2021-009": [
    ["正解は2です。介護保険の保険者は市町村及び特別区です。", "Jawaban benar adalah 2. Penanggung asuransi perawatan adalah pemerintah kota/desa dan distrik khusus."],
    ["介護保険は住民に身近な地方自治体が運営主体となります。", "Asuransi perawatan diselenggarakan pemerintah daerah yang dekat dengan warga."],
    ["選択肢1：社会保険診療報酬支払基金は診療報酬等の支払業務を担います。", "Pilihan 1: Dana pembayaran asuransi sosial menangani pembayaran klaim medis."],
    ["選択肢2：適切です。市町村と特別区が介護保険者です。", "Pilihan 2: Tepat. Kota/desa dan distrik khusus adalah insurer asuransi perawatan."],
    ["選択肢3：国保連は介護給付費の審査や苦情処理を行います。", "Pilihan 3: Federasi asuransi kesehatan nasional memeriksa klaim dan menangani keluhan."],
    ["選択肢4：厚生労働省は国の制度や政策を所管します。", "Pilihan 4: Kementerian Kesehatan mengelola kebijakan nasional."],
    ["選択肢5：日本年金機構は公的年金を運営します。", "Pilihan 5: Japan Pension Service mengelola pensiun publik."],
    ["ポイント：介護保険の保険者は「市町村及び特別区」です。", "Poin penting: Insurer asuransi perawatan adalah “kota/desa dan distrik khusus.”"],
  ],
  "2021-010": [
    ["正解は4です。居宅サービス計画は原則として要介護認定後に作成します。", "Jawaban benar adalah 4. Rencana layanan rumah pada prinsipnya dibuat setelah penetapan tingkat kebutuhan perawatan."],
    ["認定結果に基づいて利用者の課題と必要なサービスを具体化します。", "Berdasarkan hasil penetapan, masalah pengguna dan layanan yang dibutuhkan dibuat konkret."],
    ["選択肢1：被保険者証は資格を示し、要介護認定より前に交付されます。", "Pilihan 1: Kartu peserta menunjukkan status peserta dan diterbitkan sebelum penetapan care level."],
    ["選択肢2：要介護認定には主治医意見書が必要です。", "Pilihan 2: Penetapan care level memerlukan pendapat dokter utama."],
    ["選択肢3：審査・判定は市町村の介護認定審査会が行います。", "Pilihan 3: Pemeriksaan dan keputusan dilakukan dewan penetapan perawatan pemerintah daerah."],
    ["選択肢4：適切です。認定された区分を踏まえて居宅サービス計画を作成します。", "Pilihan 4: Tepat. Rencana layanan rumah dibuat berdasarkan care level yang ditetapkan."],
    ["選択肢5：施設サービス計画は施設の介護支援専門員が作成します。", "Pilihan 5: Rencana layanan fasilitas dibuat care manager di fasilitas."],
    ["ポイント：申請、認定調査・主治医意見書、審査判定、認定、ケアプランの順です。", "Poin penting: Urutannya adalah pengajuan, asesmen dan pendapat dokter, keputusan, penetapan, lalu care plan."],
  ],
};

const questions = JSON.parse(fs.readFileSync(file, "utf8"));
let updated = 0;
for (const question of questions) {
  const rows = content[question.id];
  if (!rows) continue;
  const correctIndex =
    question.choices.findIndex(
      (choice) => String(choice.id) === String(question.correctChoiceId),
    ) + 1;
  if (correctIndex < 1) {
    throw new Error(`Correct choice not found for ${question.id}`);
  }
  question.explanationHtml =
    `<div class="kaigo-id-explanation kaigo-id-manual">${rows
      .map((row, index) =>
        paragraph(
          row,
          index >= 2 && index <= 6
            ? `kaigo-id-choice${index === correctIndex + 1 ? " is-correct" : ""}`
            : index === 7
              ? "kaigo-id-point"
              : "",
        ),
      )
      .join("\n")}</div>`;
  updated += 1;
}

if (updated !== 10) {
  throw new Error(`Expected 10 updates, received ${updated}`);
}
fs.writeFileSync(file, `${JSON.stringify(questions, null, 2)}\n`);
console.log(`Updated ${updated} questions for 2021 batch 001-010.`);
