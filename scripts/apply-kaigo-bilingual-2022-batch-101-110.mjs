import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const file = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "lib", "kaigofukushi", "imported-questions-kakomonn.json");
const esc = (v) => v.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const p = ([ja, id], c = "") => `<p${c ? ` class="${c}"` : ""}><strong>日本語：</strong>${esc(ja)}<br><strong>Indonesia:</strong> ${esc(id)}</p>`;
const C = {
  "2022-101": [
    ["骨は無機質とコラーゲンなどのたんぱく質から構成され、常に形成と吸収を繰り返します。", "Tulang tersusun dari mineral dan protein seperti kolagen serta terus mengalami pembentukan dan resorpsi."],
    ["骨芽細胞が骨を作り、破骨細胞が骨を壊し、ビタミンDがカルシウム吸収を促します。", "Osteoblas membentuk tulang, osteoklas meresorpsi tulang, dan vitamin D membantu penyerapan kalsium."],
    ["選択肢1：適切です。骨にはコラーゲンなどのたんぱく質が含まれます。", "Pilihan 1: Tepat. Tulang mengandung protein seperti kolagen."],
    ["選択肢2：加齢で骨量と骨内カルシウムは減少します。", "Pilihan 2: Massa dan kalsium tulang menurun seiring usia."],
    ["選択肢3：適度な荷重は骨形成を促し、骨を強くします。", "Pilihan 3: Beban yang tepat merangsang pembentukan dan memperkuat tulang."],
    ["選択肢4：骨芽細胞は形成し、破骨細胞が吸収します。", "Pilihan 4: Osteoblas membentuk; osteoklas meresorpsi."],
    ["選択肢5：吸収を促進するのは主にビタミンDです。", "Pilihan 5: Penyerapan terutama dibantu vitamin D."],
    ["ポイント：骨芽細胞＝形成、破骨細胞＝吸収、ビタミンD＝カルシウム吸収です。", "Poin penting: Osteoblas = pembentukan, osteoklas = resorpsi, vitamin D = penyerapan kalsium."],
  ],
  "2022-102": [
    ["ボディメカニクスは身体の力学を利用し、介護者と利用者双方の負担を減らす技術です。", "Body mechanics memakai prinsip mekanika tubuh untuk mengurangi beban petugas dan pengguna."],
    ["支持基底面を広げ、重心を低く近づけ、腰をひねらず、摩擦を減らします。", "Perlebar dasar tumpuan, rendahkan dan dekatkan pusat gravitasi, hindari memutar pinggang, dan kurangi gesekan."],
    ["選択肢1：適切です。足を開くと支持基底面が広がり安定します。", "Pilihan 1: Tepat. Membuka kaki memperlebar dasar tumpuan dan meningkatkan stabilitas."],
    ["選択肢2：利用者の重心は介護者に近づけます。", "Pilihan 2: Pusat gravitasi pengguna didekatkan ke petugas."],
    ["選択肢3：腰をねじる姿勢は腰痛リスクを高めます。", "Pilihan 3: Memutar pinggang meningkatkan risiko nyeri punggung."],
    ["選択肢4：膝を曲げて重心を低くします。", "Pilihan 4: Tekuk lutut untuk merendahkan pusat gravitasi."],
    ["選択肢5：摩擦面を小さくすると移動しやすくなります。", "Pilihan 5: Memperkecil permukaan gesekan memudahkan perpindahan."],
    ["ポイント：広い支持基底面・低い重心・重心を近づけることが基本です。", "Poin penting: Dasar tumpuan lebar, pusat gravitasi rendah, dan pusat gravitasi saling dekat adalah dasar."],
  ],
  "2022-103": [
    ["三大栄養素は炭水化物、脂質、たんぱく質で、主にエネルギーと身体材料になります。", "Tiga zat gizi makro adalah karbohidrat, lemak, dan protein yang menjadi energi serta bahan tubuh."],
    ["ビタミンとミネラルを加えると五大栄養素になります。", "Jika vitamin dan mineral ditambahkan, terbentuk lima kelompok zat gizi."],
    ["選択肢1：水分は生命維持に必須ですが三大栄養素には含めません。", "Pilihan 1: Air penting bagi hidup tetapi bukan bagian tiga makronutrien."],
    ["選択肢2：適切です。炭水化物は主要なエネルギー源です。", "Pilihan 2: Tepat. Karbohidrat adalah sumber energi utama."],
    ["選択肢3：ビタミンは微量栄養素です。", "Pilihan 3: Vitamin adalah mikronutrien."],
    ["選択肢4：ナトリウムはミネラルです。", "Pilihan 4: Natrium adalah mineral."],
    ["選択肢5：カルシウムもミネラルです。", "Pilihan 5: Kalsium juga mineral."],
    ["ポイント：三大栄養素は糖質・脂質・たんぱく質です。", "Poin penting: Tiga makronutrien adalah karbohidrat, lemak, dan protein."],
  ],
  "2022-104": [
    ["高血糖では尿中へ糖が排出され、浸透圧利尿による多尿と脱水が起こります。", "Pada hiperglikemia, glukosa keluar lewat urin dan menyebabkan poliuria serta dehidrasi melalui diuresis osmotik."],
    ["その結果、口渇、多飲、多尿、体重減少などがみられます。", "Akibatnya muncul haus, banyak minum, banyak kencing, dan penurunan berat badan."],
    ["選択肢1：振戦は低血糖でみられやすい症状です。", "Pilihan 1: Tremor lebih khas pada hipoglikemia."],
    ["選択肢2：冷汗も低血糖の交感神経症状です。", "Pilihan 2: Keringat dingin juga gejala simpatis hipoglikemia."],
    ["選択肢3：適切です。多尿による脱水で強い口渇が生じます。", "Pilihan 3: Tepat. Dehidrasi akibat poliuria menimbulkan haus kuat."],
    ["選択肢4：高血糖では乏尿より多尿が特徴です。", "Pilihan 4: Hiperglikemia lebih khas dengan poliuria daripada oliguria."],
    ["選択肢5：動悸は低血糖で起こりやすい症状です。", "Pilihan 5: Palpitasi lebih sering terjadi pada hipoglikemia."],
    ["ポイント：高血糖＝口渇・多飲・多尿、低血糖＝冷汗・振戦・動悸です。", "Poin penting: Hiperglikemia = haus, polidipsia, poliuria; hipoglikemia = keringat dingin, tremor, palpitasi."],
  ],
  "2022-105": [
    ["長時間の入浴では末梢血管が拡張し、浴槽から急に立つと静脈還流と血圧が低下します。", "Mandi lama melebarkan pembuluh perifer; berdiri mendadak menurunkan aliran balik vena dan tekanan darah."],
    ["脳血流が一時的に減少して立ちくらみやふらつきが起こります。", "Aliran darah otak sementara menurun sehingga timbul pusing dan goyah."],
    ["選択肢1：体温上昇だけが急なふらつきの直接原因ではありません。", "Pilihan 1: Kenaikan suhu saja bukan penyebab langsung goyah mendadak."],
    ["選択肢2：呼吸数増加を示す事例ではありません。", "Pilihan 2: Kasus tidak menunjukkan peningkatan laju napas."],
    ["選択肢3：心拍増加より血圧変化が中心です。", "Pilihan 3: Perubahan tekanan darah lebih utama daripada kenaikan denyut."],
    ["選択肢4：酸素飽和度低下を示す情報はありません。", "Pilihan 4: Tidak ada tanda penurunan saturasi oksigen."],
    ["選択肢5：適切です。血管拡張と急な立位で血圧が低下しました。", "Pilihan 5: Tepat. Vasodilatasi dan berdiri mendadak menurunkan tekanan darah."],
    ["ポイント：入浴後はゆっくり立ち、血圧低下と転倒を予防します。", "Poin penting: Setelah mandi, berdirilah perlahan untuk mencegah hipotensi dan jatuh."],
  ],
  "2022-106": [
    ["ブリストル便性状スケールは便を1型から7型に分類し、3～5型が概ね普通便です。", "Skala Bristol membagi feses tipe 1–7; tipe 3–5 umumnya normal."],
    ["1・2型は便秘傾向、6・7型は下痢傾向を示します。", "Tipe 1–2 menunjukkan kecenderungan konstipasi, tipe 6–7 diare."],
    ["選択肢1：水様便は7型です。", "Pilihan 1: Feses cair adalah tipe 7."],
    ["選択肢2：硬い便は便秘傾向です。", "Pilihan 2: Feses keras menunjukkan konstipasi."],
    ["選択肢3：泥状便は6型で下痢傾向です。", "Pilihan 3: Feses lembek seperti lumpur adalah tipe 6."],
    ["選択肢4：コロコロ便は1型で便秘を示します。", "Pilihan 4: Butiran keras adalah tipe 1 dan menunjukkan konstipasi."],
    ["選択肢5：適切です。やや軟らかく滑らかな便は普通便に該当します。", "Pilihan 5: Tepat. Feses agak lunak dan halus termasuk feses normal."],
    ["ポイント：普通便は形があり、硬すぎず水様でもない状態です。", "Poin penting: Feses normal berbentuk, tidak terlalu keras, dan tidak cair."],
  ],
  "2022-107": [
    ["良い睡眠には規則的な起床、日中活動、短い昼寝、就寝前のリラックスが有効です。", "Tidur baik dibantu waktu bangun teratur, aktivitas siang, tidur siang singkat, dan relaksasi sebelum tidur."],
    ["就寝直前の満腹な夜食は消化活動を高め、睡眠を妨げます。", "Makan malam tambahan sampai kenyang tepat sebelum tidur meningkatkan pencernaan dan mengganggu tidur."],
    ["選択肢1：朝のコーヒー1杯は夜の睡眠への影響が比較的小さいです。", "Pilihan 1: Secangkir kopi pagi relatif sedikit memengaruhi tidur malam."],
    ["選択肢2：14時の20分程度の昼寝は適切です。", "Pilihan 2: Tidur siang sekitar 20 menit pukul 14 cukup tepat."],
    ["選択肢3：夕方の適度な散歩は睡眠を促します。", "Pilihan 3: Jalan kaki ringan sore hari membantu tidur."],
    ["選択肢4：好きな音楽はリラックスにつながります。", "Pilihan 4: Musik yang disukai membantu relaksasi."],
    ["選択肢5：適切です。就寝直前の満腹な夜食を改善します。", "Pilihan 5: Tepat. Kebiasaan makan sampai kenyang tepat sebelum tidur perlu diperbaiki."],
    ["ポイント：就寝前は大量の食事、カフェイン、強い刺激を避けます。", "Poin penting: Hindari makan banyak, kafein, dan rangsangan kuat sebelum tidur."],
  ],
  "2022-108": [
    ["尊厳死は、回復不能な終末期に過度な延命治療を望まず、人間としての尊厳を保って自然な死を迎える考えです。", "Kematian bermartabat berarti tidak menginginkan terapi perpanjangan hidup berlebihan pada fase terminal yang tidak dapat pulih dan menjalani kematian alami dengan martabat."],
    ["積極的安楽死のように死を直接引き起こす行為とは異なります。", "Ini berbeda dari eutanasia aktif yang secara langsung menyebabkan kematian."],
    ["選択肢1：脳死は脳幹を含む全脳機能の不可逆的停止です。", "Pilihan 1: Mati otak adalah berhentinya seluruh fungsi otak secara ireversibel."],
    ["選択肢2：突然死は予期せず短時間に死亡することです。", "Pilihan 2: Kematian mendadak terjadi tak terduga dalam waktu singkat."],
    ["選択肢3：適切です。延命のみを目的とする治療を避け自然な最期を望むのは尊厳死です。", "Pilihan 3: Tepat. Menolak terapi yang hanya memperpanjang hidup dan memilih akhir alami adalah kematian bermartabat."],
    ["選択肢4：積極的安楽死は薬物などで意図的に死を早める行為です。", "Pilihan 4: Eutanasia aktif sengaja mempercepat kematian, misalnya dengan obat."],
    ["選択肢5：心臓死は心拍と呼吸の不可逆的停止による死の判定です。", "Pilihan 5: Mati jantung adalah kematian berdasarkan berhentinya denyut dan napas secara ireversibel."],
    ["ポイント：延命治療を控えて自然な死を望む考えは尊厳死です。", "Poin penting: Memilih kematian alami tanpa terapi perpanjangan hidup disebut kematian bermartabat."],
  ],
  "2022-109": [
    ["研修を修了し認定された介護福祉士は、医師・看護職との連携と指示の下で経管栄養を実施できます。", "介護福祉士 yang terlatih dan diakui dapat melakukan pemberian nutrisi enteral di bawah instruksi serta koordinasi dokter dan perawat."],
    ["種類・速度の決定、チューブ留置、カテーテル交換は医療職が行います。", "Penentuan jenis dan kecepatan, pemasangan selang, serta penggantian kateter dilakukan tenaga medis."],
    ["選択肢1：栄養剤の種類は医師が決定します。", "Pilihan 1: Jenis formula ditentukan dokter."],
    ["選択肢2：注入速度は医師の指示に従います。", "Pilihan 2: Kecepatan mengikuti instruksi dokter."],
    ["選択肢3：経鼻チューブの胃内留置確認は医師・看護職が行います。", "Pilihan 3: Pemasangan dan konfirmasi selang nasogastrik dilakukan dokter/perawat."],
    ["選択肢4：適切です。条件を満たす介護福祉士は栄養剤を注入できます。", "Pilihan 4: Tepat. 介護福祉士 yang memenuhi syarat dapat memasukkan formula."],
    ["選択肢5：胃ろうカテーテル交換は医療行為です。", "Pilihan 5: Penggantian kateter gastrostomi adalah tindakan medis."],
    ["ポイント：介護福祉士は指示された注入を行い、医療的判断やチューブ交換は行いません。", "Poin penting: 介護福祉士 melakukan pemberian sesuai instruksi, bukan keputusan medis atau penggantian selang."],
  ],
  "2022-110": [
    ["喀痰吸引中は気道から空気も吸引されるため、時間が長いと低酸素血症を起こします。", "Saat suction dahak, udara juga terisap dari jalan napas; durasi terlalu lama dapat menyebabkan hipoksemia."],
    ["吸引後は呼吸状態、顔色、意識、動脈血酸素飽和度を確認します。", "Setelah suction, periksa napas, warna kulit, kesadaran, dan saturasi oksigen arteri."],
    ["選択肢1：体温は吸引時間超過による急性低酸素の直接指標ではありません。", "Pilihan 1: Suhu bukan indikator langsung hipoksia akut akibat suction lama."],
    ["選択肢2：血糖値も直接関係しません。", "Pilihan 2: Gula darah juga tidak berkaitan langsung."],
    ["選択肢3：適切です。SpO2低下がないか直ちに確認します。", "Pilihan 3: Tepat. Segera periksa apakah SpO2 menurun."],
    ["選択肢4：痰の色は感染評価に重要ですが、時間超過後の最優先ではありません。", "Pilihan 4: Warna dahak penting untuk infeksi tetapi bukan prioritas setelah suction terlalu lama."],
    ["選択肢5：唾液量は低酸素評価になりません。", "Pilihan 5: Jumlah air liur tidak menilai hipoksia."],
    ["ポイント：吸引は指示時間を守り、長引いた場合はまず低酸素徴候を観察します。", "Poin penting: Patuhi durasi suction; bila terlalu lama, utamakan pengamatan tanda hipoksia."],
  ],
};
const questions = JSON.parse(fs.readFileSync(file, "utf8"));
let n = 0;
for (const q of questions) {
  const rows = C[q.id];
  if (!rows) continue;
  const a = q.choices.findIndex((x) => x.id === q.correctChoiceId);
  if (a < 0) throw new Error(`Correct choice not found for ${q.id}`);
  q.explanationHtml = `<div class="kaigo-id-explanation kaigo-id-manual">${rows.map((r, i) => p(r, i >= 2 && i <= 6 ? `kaigo-id-choice${i === a + 2 ? " is-correct" : ""}` : i === 7 ? "kaigo-id-point" : "")).join("\n")}</div>`;
  n += 1;
}
if (n !== 10) throw new Error(`Expected 10 updates, received ${n}`);
fs.writeFileSync(file, `${JSON.stringify(questions, null, 2)}\n`);
console.log(`Updated ${n} questions for 2022 batch 101-110.`);
