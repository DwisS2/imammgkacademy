import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const root = path.dirname(fileURLToPath(import.meta.url));
const file = path.join(root, "..", "lib", "kaigofukushi", "imported-questions-kakomonn.json");
const esc = (v) => v.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");
const para = ([ja, id], c = "") => `<p${c ? ` class="${c}"` : ""}><strong>日本語：</strong>${esc(ja)}<br><strong>Indonesia:</strong> ${esc(id)}</p>`;
const content = {
  "2022-091": [
    ["Fさんは突然の障害による混乱期にあり、怒りの背景にある喪失感を受け止める必要があります。", "F berada dalam fase kebingungan setelah disabilitas mendadak; rasa kehilangan di balik kemarahannya perlu diterima."],
    ["支援は残存能力に目を向け、本人なりの自立と将来像を再構築できるように行います。", "Dukungan diarahkan pada kemampuan tersisa agar ia membangun kembali kemandirian dan gambaran masa depan."],
    ["選択肢1：歩行への過度な期待や訓練の強要は混乱を強めます。", "Pilihan 1: Harapan berjalan yang berlebihan dan paksaan latihan memperkuat kebingungan."],
    ["選択肢2：距離を置いて孤立させず、感情を受け止めます。", "Pilihan 2: Jangan mengisolasi dengan menjauh; terimalah perasaannya."],
    ["選択肢3：厳しい注意は障害受容を促さず、信頼を損ねます。", "Pilihan 3: Teguran keras tidak membantu penerimaan disabilitas dan merusak kepercayaan."],
    ["選択肢4：適切です。自分でできることを確認し、生活に生かせるよう支えます。", "Pilihan 4: Tepat. Kenali hal yang masih mampu dilakukan dan dukung pemanfaatannya dalam hidup."],
    ["選択肢5：できることまで代行すると自立と意欲を妨げます。", "Pilihan 5: Mengambil alih hal yang masih mampu dilakukan menghambat kemandirian dan motivasi."],
    ["ポイント：混乱期には感情を受容し、残存能力に基づく現実的な自立を支援します。", "Poin penting: Pada fase kebingungan, terima emosi dan dukung kemandirian realistis berdasarkan kemampuan tersisa."],
  ],
  "2022-092": [
    ["パーキンソン病の四大症状は振戦、筋固縮、無動・寡動、姿勢保持障害です。", "Empat gejala utama Parkinson adalah tremor, rigiditas, akinesia/bradikinesia, dan gangguan postur."],
    ["重心が傾き、停止や方向転換が困難なのは姿勢反射の低下を示します。", "Pusat gravitasi miring serta sulit berhenti atau berbalik menunjukkan penurunan refleks postural."],
    ["選択肢1：安静時振戦は安静時の手足の震えです。", "Pilihan 1: Tremor istirahat adalah gemetar anggota tubuh saat diam."],
    ["選択肢2：筋固縮は筋肉がこわばり、他動運動への抵抗が生じます。", "Pilihan 2: Rigiditas adalah kekakuan otot dan tahanan terhadap gerak pasif."],
    ["選択肢3：無動は動作開始や素早い動作が困難な状態です。", "Pilihan 3: Akinesia adalah sulit memulai dan melakukan gerakan cepat."],
    ["選択肢4：寡動では動作や歩幅が小さくなります。", "Pilihan 4: Bradikinesia membuat gerakan dan langkah mengecil."],
    ["選択肢5：適切です。重心を保てず方向転換や停止が困難なのは姿勢保持障害です。", "Pilihan 5: Tepat. Sulit menjaga pusat gravitasi, berbalik, dan berhenti adalah gangguan postur."],
    ["ポイント：バランス・停止・方向転換の問題は姿勢保持障害と判断します。", "Poin penting: Masalah keseimbangan, berhenti, dan berbalik menunjukkan gangguan postur."],
  ],
  "2022-093": [
    ["エコマップは本人・家族と、友人、地域、学校、職場、サービスなど社会資源との関係を図示します。", "Ecomap menggambarkan hubungan pengguna dan keluarga dengan teman, komunitas, sekolah, pekerjaan, serta sumber sosial."],
    ["関係の強さ、葛藤、支援の流れを把握し、活用できる資源を検討します。", "Alat ini menunjukkan kekuatan hubungan, konflik, aliran dukungan, dan sumber yang dapat dimanfaatkan."],
    ["選択肢1：家族構成や世代関係を示すのはジェノグラムです。", "Pilihan 1: Struktur keluarga dan hubungan antargenerasi digambarkan dengan genogram."],
    ["選択肢2：適切です。エコマップは本人と社会環境の相関関係を表します。", "Pilihan 2: Tepat. Ecomap menunjukkan hubungan pengguna dengan lingkungan sosial."],
    ["選択肢3：認知機能は認知機能検査などで評価します。", "Pilihan 3: Fungsi kognitif dinilai dengan tes kognitif."],
    ["選択肢4：機能的自立度はFIMなどで評価します。", "Pilihan 4: Kemandirian fungsional dinilai antara lain dengan FIM."],
    ["選択肢5：ADLはバーセルインデックスなどで評価します。", "Pilihan 5: ADL dinilai antara lain dengan Indeks Barthel."],
    ["ポイント：家族図はジェノグラム、社会関係図はエコマップです。", "Poin penting: Bagan keluarga adalah genogram; bagan hubungan sosial adalah ecomap."],
  ],
  "2022-094": [
    ["障害者総合支援法の協議会は、地域の関係者が課題を共有し支援体制を整える場です。", "Dewan menurut hukum dukungan disabilitas adalah forum pemangku kepentingan lokal untuk berbagi masalah dan membangun sistem dukungan."],
    ["当事者・家族、福祉、医療、教育、雇用などが地域の実情に応じて協議します。", "Pengguna, keluarga, bidang kesejahteraan, medis, pendidikan, dan pekerjaan berdiskusi sesuai kondisi daerah."],
    ["選択肢1：当事者と家族も構成員に含まれます。", "Pilihan 1: Pengguna dan keluarga juga termasuk anggota."],
    ["選択肢2：協議会は療育手帳を交付する機関ではありません。", "Pilihan 2: Dewan bukan lembaga penerbit kartu rehabilitasi."],
    ["選択肢3：相談支援専門員の配置は協議会の必須要件ではありません。", "Pilihan 3: Penempatan konsultan dukungan bukan syarat wajib dewan."],
    ["選択肢4：国ではなく地方公共団体が設置します。", "Pilihan 4: Dewan dibentuk pemerintah daerah, bukan pemerintah pusat."],
    ["選択肢5：適切です。地域の実情に応じた支援体制整備を協議します。", "Pilihan 5: Tepat. Dewan membahas pembangunan sistem dukungan sesuai keadaan daerah."],
    ["ポイント：協議会は地域課題を共有し、関係機関のネットワークを整える場です。", "Poin penting: Dewan berbagi masalah lokal dan membangun jaringan antarlembaga."],
  ],
  "2022-095": [
    ["サービス等利用計画は、本人の希望と課題に基づき利用する障害福祉サービスをまとめる計画です。", "Rencana penggunaan layanan merangkum layanan disabilitas berdasarkan harapan dan masalah pengguna."],
    ["相談支援専門員が作成し、サービス事業所はそれを踏まえて個別支援計画を作ります。", "Konsultan dukungan menyusunnya, lalu penyedia layanan membuat rencana dukungan individual berdasarkan rencana tersebut."],
    ["選択肢1：地域福祉計画は自治体の地域福祉施策に関する計画です。", "Pilihan 1: Rencana kesejahteraan daerah adalah rencana kebijakan komunitas pemerintah lokal."],
    ["選択肢2：個別支援計画は各サービス事業所が作成します。", "Pilihan 2: Rencana dukungan individual dibuat oleh tiap penyedia layanan."],
    ["選択肢3：適切です。相談支援専門員がサービス等利用計画を作成します。", "Pilihan 3: Tepat. Konsultan dukungan menyusun rencana penggunaan layanan."],
    ["選択肢4：障害福祉計画は自治体がサービス基盤の目標を定める計画です。", "Pilihan 4: Rencana kesejahteraan disabilitas menetapkan target infrastruktur layanan daerah."],
    ["選択肢5：介護サービス計画は介護保険のケアマネジャーが作成します。", "Pilihan 5: Rencana layanan perawatan dibuat care manager dalam asuransi perawatan."],
    ["ポイント：相談支援専門員＝サービス等利用計画、事業所＝個別支援計画です。", "Poin penting: Konsultan dukungan membuat rencana penggunaan layanan; penyedia membuat rencana dukungan individual."],
  ],
  "2022-096": [
    ["家族支援では、家族の不安や負担を受け止めつつ、本人の意思も尊重して課題を整理します。", "Dalam dukungan keluarga, terima kecemasan dan beban keluarga sambil tetap menghormati kehendak pengguna."],
    ["専門職が結論を決めず、本人・家族と一緒に今後の生活を考えます。", "Profesional tidak memutuskan sendiri, tetapi memikirkan kehidupan ke depan bersama pengguna dan keluarga."],
    ["選択肢1：適切です。不安に寄り添い、現在の課題を一緒に整理します。", "Pilihan 1: Tepat. Dampingi kecemasan dan susun masalah saat ini bersama."],
    ["選択肢2：妻だけでなくHさん本人の意思も尊重します。", "Pilihan 2: Hormati juga kehendak H, bukan hanya istrinya."],
    ["選択肢3：頻繁な来所を求めると仕事・育児中の家族の負担になります。", "Pilihan 3: Meminta kunjungan sering membebani keluarga yang bekerja dan mengasuh anak."],
    ["選択肢4：専門職主導でなく共同意思決定を行います。", "Pilihan 4: Gunakan keputusan bersama, bukan dominasi profesional."],
    ["選択肢5：Hさんは施設入所中で、在宅介護者向けレスパイトが中心課題ではありません。", "Pilihan 5: H tinggal di fasilitas sehingga respite bagi perawat keluarga di rumah bukan masalah utama."],
    ["ポイント：家族の感情を受容し、本人を含めて課題と選択肢を共有します。", "Poin penting: Terima emosi keluarga dan bagikan masalah serta pilihan bersama pengguna."],
  ],
  "2022-097": [
    ["記憶障害で通帳の管理状況を理解できず、身近な人に盗られたと確信するのはもの盗られ妄想です。", "Akibat gangguan ingatan, tidak memahami pengelolaan buku tabungan lalu yakin dicuri orang dekat adalah waham kehilangan barang."],
    ["妄想の内容によって心気・貧困・罪業・嫉妬妄想と区別します。", "Bedakan dari waham hipokondriakal, kemiskinan, rasa bersalah, dan cemburu berdasarkan isinya."],
    ["選択肢1：適切です。所有物を他者に盗られたという訴えです。", "Pilihan 1: Tepat. Keluhannya adalah barang miliknya dicuri orang lain."],
    ["選択肢2：心気妄想は重い病気だと確信する妄想です。", "Pilihan 2: Waham hipokondriakal adalah keyakinan menderita penyakit berat."],
    ["選択肢3：貧困妄想は財産がなく生活できないと確信します。", "Pilihan 3: Waham kemiskinan adalah keyakinan tidak punya harta untuk hidup."],
    ["選択肢4：罪業妄想は自分が重大な罪を犯したと確信します。", "Pilihan 4: Waham rasa bersalah adalah keyakinan telah melakukan dosa berat."],
    ["選択肢5：嫉妬妄想は配偶者の不貞などを確信します。", "Pilihan 5: Waham cemburu adalah keyakinan pasangan tidak setia."],
    ["ポイント：「物がない＋誰かが盗った」という訴えはもの盗られ妄想です。", "Poin penting: Keluhan “barang hilang + seseorang mencurinya” adalah waham kehilangan barang."],
  ],
  "2022-098": [
    ["暑い室内で厚い布団を掛けると放熱が妨げられ、体内に熱がこもります。", "Selimut tebal di ruangan panas menghambat pelepasan panas sehingga panas menumpuk dalam tubuh."],
    ["大量発汗と水分中心の摂取は脱水リスクも示し、熱中症として迅速な対応が必要です。", "Keringat banyak dan asupan terutama cairan juga menunjukkan risiko dehidrasi dan memerlukan respons cepat sebagai sengatan panas."],
    ["選択肢1：適切です。厚手の布団が熱放散を妨げ、体温上昇を招きました。", "Pilihan 1: Tepat. Selimut tebal menghambat pelepasan panas dan menaikkan suhu tubuh."],
    ["選択肢2：発汗は本来、気化熱で体温を下げる反応です。", "Pilihan 2: Berkeringat pada dasarnya menurunkan suhu melalui penguapan."],
    ["選択肢3：空腹だけで38.5℃の体温上昇は説明できません。", "Pilihan 3: Lapar saja tidak menjelaskan suhu 38,5°C."],
    ["選択肢4：不眠は直接の急激な高体温原因ではありません。", "Pilihan 4: Insomnia bukan penyebab langsung hipertermia akut."],
    ["選択肢5：便秘は不快感を生じますが、この高体温の主因ではありません。", "Pilihan 5: Konstipasi menimbulkan tidak nyaman, tetapi bukan penyebab utama suhu tinggi ini."],
    ["ポイント：環境熱、厚着・寝具、脱水、発汗状態から熱中症を疑います。", "Poin penting: Curigai sengatan panas dari panas lingkungan, pakaian atau selimut tebal, dehidrasi, dan kondisi keringat."],
  ],
  "2022-099": [
    ["加齢により水晶体と毛様体の調節力、瞳孔反応、涙液分泌が低下します。", "Penuaan menurunkan akomodasi lensa dan otot siliaris, respons pupil, serta produksi air mata."],
    ["明るさが変わったときの順応が遅れ、暗所で特に見えにくくなります。", "Adaptasi saat pencahayaan berubah melambat dan penglihatan terutama memburuk di tempat gelap."],
    ["選択肢1：水晶体は白濁し、白内障を生じやすくなります。", "Pilihan 1: Lensa menjadi keruh dan mudah mengalami katarak."],
    ["選択肢2：遠近とも見えやすくなるのではなく、視力と調節力が低下します。", "Pilihan 2: Penglihatan jauh maupun dekat tidak membaik; ketajaman dan akomodasi menurun."],
    ["選択肢3：適切です。瞳孔反応が遅くなり、明暗順応に時間がかかります。", "Pilihan 3: Tepat. Respons pupil melambat sehingga adaptasi terang-gelap memerlukan waktu."],
    ["選択肢4：ピント調節は速くならず遅くなります。", "Pilihan 4: Penyesuaian fokus melambat, bukan menjadi cepat."],
    ["選択肢5：涙液は減少し、ドライアイになりやすくなります。", "Pilihan 5: Air mata berkurang sehingga mata kering lebih mudah terjadi."],
    ["ポイント：高齢者は照度差の大きい場所で立ち止まり、目が慣れる時間を確保します。", "Poin penting: Lansia perlu berhenti sejenak saat berpindah tempat dengan perbedaan cahaya besar agar mata beradaptasi."],
  ],
  "2022-100": [
    ["明瞭な発音には呼吸、声帯、舌、口唇、口蓋、歯や義歯の協調が必要です。", "Artikulasi jelas memerlukan koordinasi napas, pita suara, lidah, bibir, langit-langit, gigi, dan gigi palsu."],
    ["口唇が閉じにくいと、唇で作る音や口腔内圧が不十分になり発音が不明瞭になります。", "Jika bibir sulit menutup, bunyi labial dan tekanan dalam mulut tidak cukup sehingga ucapan menjadi tidak jelas."],
    ["選択肢1：適度な唾液は舌の動きを助け、発音をしやすくします。", "Pilihan 1: Air liur yang cukup membantu gerak lidah dan memudahkan bicara."],
    ["選択肢2：舌運動が良好なら構音は明瞭になります。", "Pilihan 2: Gerak lidah yang baik membuat artikulasi lebih jelas."],
    ["選択肢3：口角が適切に動くことは発音を助けます。", "Pilihan 3: Gerak sudut bibir yang baik membantu pengucapan."],
    ["選択肢4：適合した義歯は咀嚼と発音を支えます。", "Pilihan 4: Gigi palsu yang pas mendukung mengunyah dan bicara."],
    ["選択肢5：適切です。口唇閉鎖不全は音を正しく作れず発音不明瞭の原因になります。", "Pilihan 5: Tepat. Ketidakmampuan menutup bibir menghambat pembentukan bunyi dan menyebabkan ucapan tidak jelas."],
    ["ポイント：発音障害では舌・口唇の動き、唾液、義歯、呼吸を総合的に観察します。", "Poin penting: Pada gangguan bicara, amati gerak lidah dan bibir, air liur, gigi palsu, dan napas secara menyeluruh."],
  ],
};
const questions = JSON.parse(fs.readFileSync(file, "utf8"));
let count = 0;
for (const q of questions) {
  const rows = content[q.id];
  if (!rows) continue;
  const answer = q.choices.findIndex((x) => x.id === q.correctChoiceId);
  if (answer < 0) throw new Error(`Correct choice not found for ${q.id}`);
  q.explanationHtml = `<div class="kaigo-id-explanation kaigo-id-manual">${rows.map((row, i) => para(row, i >= 2 && i <= 6 ? `kaigo-id-choice${i === answer + 2 ? " is-correct" : ""}` : i === 7 ? "kaigo-id-point" : "")).join("\n")}</div>`;
  count += 1;
}
if (count !== 10) throw new Error(`Expected 10 updates, received ${count}`);
fs.writeFileSync(file, `${JSON.stringify(questions, null, 2)}\n`);
console.log(`Updated ${count} questions for 2022 batch 091-100.`);
