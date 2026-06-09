import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const file = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "lib", "kaigofukushi", "imported-questions-kakomonn.json");
const e = (v) => v.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const p = ([j, i], c = "") => `<p${c ? ` class="${c}"` : ""}><strong>日本語：</strong>${e(j)}<br><strong>Indonesia:</strong> ${e(i)}</p>`;
const C = {
  "2022-111": [
    ["換気は空気を出し入れする働き、ガス交換は酸素と二酸化炭素を交換する働きです。", "Ventilasi adalah keluar-masuk udara; pertukaran gas adalah pertukaran oksigen dan karbon dioksida."],
    ["外呼吸は肺胞と毛細血管、内呼吸は血液と組織の間で行われます。", "Respirasi eksternal terjadi antara alveolus dan kapiler; respirasi internal antara darah dan jaringan."],
    ["選択肢1：換気は酸素を吸い二酸化炭素を吐く空気の移動です。", "Pilihan 1: Ventilasi menggerakkan udara masuk kaya oksigen dan keluar kaya karbon dioksida."],
    ["選択肢2：安静呼吸の主な筋は横隔膜です。", "Pilihan 2: Otot utama napas tenang adalah diafragma."],
    ["選択肢3：一回換気量や肺活量は加齢で低下します。", "Pilihan 3: Volume tidal dan kapasitas vital menurun seiring usia."],
    ["選択肢4：適切です。肺胞内空気と血液の間でガス交換します。", "Pilihan 4: Tepat. Pertukaran gas terjadi antara udara alveolus dan darah."],
    ["選択肢5：ALSでは肺胞より呼吸筋による換気が低下します。", "Pilihan 5: Pada ALS, ventilasi akibat kelemahan otot napas yang terutama menurun."],
    ["ポイント：換気＝空気の移動、ガス交換＝肺胞と血液の酸素・二酸化炭素交換です。", "Poin penting: Ventilasi = gerak udara; pertukaran gas = pertukaran O2/CO2 antara alveolus dan darah."],
  ],
  "2022-112": [
    ["半固形栄養剤は粘度が高く、主に胃ろうから短時間で注入します。", "Formula semipadat memiliki viskositas tinggi dan terutama diberikan melalui gastrostomi dalam waktu singkat."],
    ["胃内に保持されやすく、食道逆流や誤嚥、下痢の軽減が期待されます。", "Formula lebih mudah tertahan di lambung sehingga dapat mengurangi refluks, aspirasi, dan diare."],
    ["選択肢1：細い経鼻チューブより胃ろうで用いられます。", "Pilihan 1: Lebih digunakan lewat gastrostomi daripada selang nasogastrik kecil."],
    ["選択肢2：液状タイプより粘度が高いです。", "Pilihan 2: Viskositasnya lebih tinggi daripada formula cair."],
    ["選択肢3：適切です。高い粘度で食道への逆流軽減が期待できます。", "Pilihan 3: Tepat. Viskositas tinggi diharapkan mengurangi refluks ke esofagus."],
    ["選択肢4：必ず仰臥位で注入するものではなく、適切な上体挙上を行います。", "Pilihan 4: Tidak harus diberikan telentang; posisi tubuh bagian atas diatur dengan tepat."],
    ["選択肢5：液状タイプより短時間で注入できます。", "Pilihan 5: Dapat diberikan lebih singkat daripada formula cair."],
    ["ポイント：半固形＝高粘度・胃ろう・逆流軽減・短時間注入です。", "Poin penting: Semipadat = viskositas tinggi, gastrostomi, refluks berkurang, pemberian singkat."],
  ],
  "2022-113": [
    ["栄養剤はチューブ内に残ると固着し、閉塞や細菌繁殖の原因になります。", "Sisa formula dalam selang dapat melekat, menyumbat, dan menjadi tempat pertumbuhan bakteri."],
    ["注入後に指示量の白湯でフラッシュして、チューブ内を洗浄します。", "Setelah pemberian, bilas dengan air hangat sesuai jumlah instruksi untuk membersihkan selang."],
    ["選択肢1：白湯にはチューブを消毒する作用はありません。", "Pilihan 1: Air hangat tidak mensterilkan selang."],
    ["選択肢2：適切です。残った栄養剤を洗い流し閉塞を予防します。", "Pilihan 2: Tepat. Bilas sisa formula untuk mencegah sumbatan."],
    ["選択肢3：水分補給効果はあっても主目的はチューブ洗浄です。", "Pilihan 3: Walau menambah cairan, tujuan utama adalah membilas selang."],
    ["選択肢4：胃を温めることが目的ではありません。", "Pilihan 4: Tujuannya bukan menghangatkan lambung."],
    ["選択肢5：胃内の栄養剤濃度調整が目的ではありません。", "Pilihan 5: Tujuannya bukan mengatur konsentrasi formula di lambung."],
    ["ポイント：注入後の白湯はチューブ閉塞予防のフラッシュです。", "Poin penting: Air hangat setelah pemberian adalah flush untuk mencegah sumbatan selang."],
  ],
  "2022-114": [
    ["短期目標は長期目標につながり、本人の能力で達成可能な具体的状態を表します。", "Tujuan jangka pendek harus menuju tujuan jangka panjang dan menyatakan kondisi konkret yang realistis bagi pengguna."],
    ["Cさんの長期目標は衛生的生活なので、支援を受けながら掃除に参加する目標が適切です。", "Tujuan panjang C adalah hidup higienis sehingga berpartisipasi membersihkan dengan dukungan adalah tepat."],
    ["選択肢1：認知症の状態から一人で全て掃除する目標は高すぎます。", "Pilihan 1: Membersihkan semuanya sendiri terlalu tinggi bagi kondisi C."],
    ["選択肢2：お茶を入れることは衛生的生活の目標に直接つながりません。", "Pilihan 2: Membuat teh tidak langsung menuju tujuan hidup higienis."],
    ["選択肢3：支援方針であり、達成状態を示す具体的目標ではありません。", "Pilihan 3: Ini prinsip dukungan, bukan tujuan konkret yang menunjukkan hasil."],
    ["選択肢4：息子の行動をCさんの短期目標にはできません。", "Pilihan 4: Perilaku putra tidak dapat menjadi tujuan jangka pendek C."],
    ["選択肢5：適切です。訪問介護員と一緒に掃除することは具体的で実現可能です。", "Pilihan 5: Tepat. Membersihkan bersama petugas konkret dan realistis."],
    ["ポイント：短期目標は本人主体・具体的・実現可能で、長期目標につなげます。", "Poin penting: Tujuan pendek berpusat pada pengguna, konkret, realistis, dan menuju tujuan panjang."],
  ],
  "2022-115": [
    ["遂行機能障害では、目的に向けて手順を組み立て、順序よく実行することが困難になります。", "Gangguan fungsi eksekutif membuat sulit menyusun langkah dan menjalankannya berurutan menuju tujuan."],
    ["ポット操作やお茶の準備の順序が分からない事例は遂行機能障害です。", "Tidak memahami urutan memakai ketel dan membuat teh menunjukkan gangguan fungsi eksekutif."],
    ["選択肢1：空間認知障害は位置・距離・方向の把握が困難です。", "Pilihan 1: Gangguan persepsi ruang menyulitkan memahami posisi, jarak, dan arah."],
    ["選択肢2：視覚認知障害は見た情報の処理が困難です。", "Pilihan 2: Gangguan kognisi visual menyulitkan pemrosesan informasi yang dilihat."],
    ["選択肢3：適切です。複数の手順を段取りよく行えない遂行機能障害です。", "Pilihan 3: Tepat. Sulit menjalankan beberapa langkah secara teratur adalah gangguan fungsi eksekutif."],
    ["選択肢4：失認は感覚が保たれていても対象を認識できない状態です。", "Pilihan 4: Agnosia adalah tidak mengenali objek meski fungsi sensorik terjaga."],
    ["選択肢5：観念運動失行は指示された習熟動作を再現できない状態です。", "Pilihan 5: Apraksia ideomotor adalah tidak mampu melakukan gerak terlatih sesuai perintah."],
    ["ポイント：家事の順序や段取りが崩れる症状は遂行機能障害です。", "Poin penting: Rusaknya urutan dan perencanaan pekerjaan rumah menunjukkan gangguan fungsi eksekutif."],
  ],
  "2022-116": [
    ["訪問介護はケアプランに基づき、本人の日常生活に必要な身体介護と生活援助を提供します。", "Home help menyediakan perawatan fisik dan bantuan hidup yang diperlukan pengguna berdasarkan care plan."],
    ["本人不在時、娯楽、住宅改修、来客へのサービスは原則対象外です。", "Layanan saat pengguna tidak ada, rekreasi, renovasi rumah, dan pelayanan tamu pada prinsipnya tidak ditanggung."],
    ["選択肢1：本人不在時には訪問介護を提供できません。", "Pilihan 1: Home help tidak diberikan saat pengguna tidak berada di rumah."],
    ["選択肢2：適切です。処方薬の受け取りは本人の日常生活に必要な買い物支援です。", "Pilihan 2: Tepat. Mengambil obat resep adalah bantuan belanja yang diperlukan pengguna."],
    ["選択肢3：祭りへの同行は日常生活上不可欠な外出支援ではありません。", "Pilihan 3: Mendampingi ke festival bukan bantuan keluar rumah yang esensial."],
    ["選択肢4：壁紙張り替えは日常的な掃除の範囲外です。", "Pilihan 4: Mengganti wallpaper berada di luar pembersihan rutin."],
    ["選択肢5：親戚への接待は本人へのサービスではありません。", "Pilihan 5: Menjamu kerabat bukan layanan bagi pengguna."],
    ["ポイント：訪問介護は本人の生活維持に直接必要な支援に限定されます。", "Poin penting: Home help terbatas pada dukungan yang langsung diperlukan untuk kehidupan pengguna."],
  ],
  "2022-117": [
    ["精神科入院は、本人同意、指定医の判断、自傷他害リスク、家族等同意の有無で制度が異なります。", "Jenis rawat inap psikiatri berbeda menurut persetujuan pasien, keputusan dokter yang ditunjuk, risiko melukai, dan persetujuan keluarga."],
    ["医療保護入院は本人の同意が得られない場合に、指定医1名の診察と家族等の同意で行います。", "Rawat inap perlindungan medis dilakukan tanpa persetujuan pasien berdasarkan pemeriksaan satu dokter yang ditunjuk dan persetujuan keluarga."],
    ["選択肢1：本人同意による入院は任意入院です。", "Pilihan 1: Rawat inap dengan persetujuan pasien adalah rawat inap sukarela."],
    ["選択肢2：指定医2名と自傷他害のおそれによるのは措置入院です。", "Pilihan 2: Dua dokter dan risiko melukai diri/orang lain menunjukkan rawat inap wajib."],
    ["選択肢3：指定医1名で72時間以内は緊急措置入院です。", "Pilihan 3: Satu dokter dan maksimal 72 jam adalah rawat inap wajib darurat."],
    ["選択肢4：適切です。指定医1名の診察、本人同意なし、家族等1名の同意が要件です。", "Pilihan 4: Tepat. Syaratnya satu dokter, tanpa persetujuan pasien, dan persetujuan satu keluarga."],
    ["選択肢5：家族等同意を得られない72時間以内の制度は応急入院です。", "Pilihan 5: Tanpa persetujuan keluarga dan maksimal 72 jam adalah rawat inap sementara darurat."],
    ["ポイント：医療保護入院は「指定医1名＋本人同意なし＋家族等同意」です。", "Poin penting: Rawat inap perlindungan medis = satu dokter + tanpa persetujuan pasien + persetujuan keluarga."],
  ],
  "2022-118": [
    ["退院先は年齢、心身状態、生活能力、経済状況、必要な見守りを総合して選びます。", "Tempat setelah keluar dipilih dari usia, kondisi, kemampuan hidup, ekonomi, dan kebutuhan pengawasan."],
    ["Dさんは70歳、要介護1で、見守りにより生活でき、経済的事情もあります。", "D berusia 70 tahun, care level 1, mampu hidup dengan pengawasan, dan memiliki kondisi ekonomi tertentu."],
    ["選択肢1：適切です。養護老人ホームは環境・経済上の理由で在宅生活が困難な高齢者を対象にします。", "Pilihan 1: Tepat. Panti lansia kesejahteraan ditujukan bagi lansia yang sulit hidup di rumah karena lingkungan dan ekonomi."],
    ["選択肢2：老人福祉センターは相談・健康・交流の通所施設です。", "Pilihan 2: Pusat kesejahteraan lansia adalah fasilitas kunjungan untuk konsultasi, kesehatan, dan interaksi."],
    ["選択肢3：更生施設は生活保護法上、生活指導等が必要な人の施設です。", "Pilihan 3: Fasilitas rehabilitasi menurut bantuan publik ditujukan bagi yang memerlukan bimbingan hidup khusus."],
    ["選択肢4：地域生活定着支援センターは矯正施設退所者等を支援します。", "Pilihan 4: Pusat dukungan pemukiman komunitas membantu orang keluar dari lembaga koreksi."],
    ["選択肢5：介護老人福祉施設は原則要介護3以上が対象です。", "Pilihan 5: Panti perawatan lansia pada prinsipnya untuk care level 3 ke atas."],
    ["ポイント：Dさんには低所得高齢者の生活を支える養護老人ホームが候補です。", "Poin penting: Panti lansia kesejahteraan menjadi kandidat bagi D sebagai lansia berpenghasilan rendah."],
  ],
  "2022-119": [
    ["繰り返しは、相手の重要な言葉をそのまま返し、聴いていることと理解を示す技法です。", "Pengulangan mengembalikan kata penting lawan bicara apa adanya untuk menunjukkan mendengar dan memahami."],
    ["Dさんの「早く準備がしたかった」を同じ表現で返しています。", "Petugas mengembalikan ungkapan D “ingin segera mempersiapkan” dengan kata yang sama."],
    ["選択肢1：あいづちは「はい」やうなずきで話を促します。", "Pilihan 1: Respons singkat seperti “ya” dan anggukan mendorong pembicaraan."],
    ["選択肢2：言い換えは意味を自分の別の言葉で返します。", "Pilihan 2: Parafrasa mengembalikan makna dengan kata petugas sendiri."],
    ["選択肢3：要約は内容を整理して短くまとめます。", "Pilihan 3: Ringkasan menata isi dan memadatkannya."],
    ["選択肢4：適切です。本人の言葉の一部をそのまま繰り返しています。", "Pilihan 4: Tepat. Sebagian ucapan pengguna diulang apa adanya."],
    ["選択肢5：閉じられた質問は「はい・いいえ」など限定回答を求めます。", "Pilihan 5: Pertanyaan tertutup meminta jawaban terbatas seperti ya/tidak."],
    ["ポイント：同じ言葉で返す＝繰り返し、別の言葉＝言い換えです。", "Poin penting: Kata yang sama = pengulangan; kata berbeda = parafrasa."],
  ],
  "2022-120": [
    ["ALSの球麻痺では、舌・咽頭・喉頭などの筋力が低下し、構音障害と嚥下障害が生じます。", "Pada palsi bulbar ALS, kelemahan otot lidah, faring, dan laring menyebabkan disartria dan disfagia."],
    ["Eさんのろれつ困難、飲み込み低下、体重減少は球麻痺に一致します。", "Bicara pelo, sulit menelan, dan berat badan turun pada E sesuai palsi bulbar."],
    ["選択肢1：対麻痺は主に両下肢の麻痺です。", "Pilihan 1: Paraplegia terutama kelumpuhan kedua tungkai."],
    ["選択肢2：単麻痺は一肢だけの麻痺です。", "Pilihan 2: Monoplegia adalah kelumpuhan satu anggota tubuh."],
    ["選択肢3：適切です。構音・嚥下障害は球麻痺の代表症状です。", "Pilihan 3: Tepat. Disartria dan disfagia adalah gejala khas palsi bulbar."],
    ["選択肢4：安静時振戦はパーキンソン病で代表的です。", "Pilihan 4: Tremor istirahat khas pada Parkinson."],
    ["選択肢5：間欠性跛行は歩行で下肢痛が出て休むと軽快します。", "Pilihan 5: Klaudikasio intermiten menimbulkan nyeri tungkai saat berjalan dan membaik saat istirahat."],
    ["ポイント：ALSで「話しにくい・飲み込みにくい」は球麻痺を示します。", "Poin penting: Pada ALS, sulit bicara dan menelan menunjukkan palsi bulbar."],
  ],
};
const qs = JSON.parse(fs.readFileSync(file, "utf8"));
let n = 0;
for (const q of qs) {
  const rows = C[q.id];
  if (!rows) continue;
  const a = q.choices.findIndex((x) => x.id === q.correctChoiceId);
  if (a < 0) throw new Error(`Correct choice not found for ${q.id}`);
  q.explanationHtml = `<div class="kaigo-id-explanation kaigo-id-manual">${rows.map((r, i) => p(r, i >= 2 && i <= 6 ? `kaigo-id-choice${i === a + 2 ? " is-correct" : ""}` : i === 7 ? "kaigo-id-point" : "")).join("\n")}</div>`;
  n += 1;
}
if (n !== 10) throw new Error(`Expected 10 updates, received ${n}`);
fs.writeFileSync(file, `${JSON.stringify(qs, null, 2)}\n`);
console.log(`Updated ${n} questions for 2022 batch 111-120.`);
