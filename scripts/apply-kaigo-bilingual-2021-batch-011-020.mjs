import fs from "node:fs";

const file = "lib/kaigofukushi/imported-questions-kakomonn.json";
const esc = (value) => value.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const p = ([ja, id], c = "") => `<p${c ? ` class="${c}"` : ""}><strong>日本語：</strong>${esc(ja)}<br><strong>Indonesia:</strong> ${esc(id)}</p>`;
const C = {
  "2021-011": [
    ["正解は2です。認知症対応型共同生活介護では、事業所の介護支援専門員が入居時に計画を作成します。", "Jawaban benar adalah 2. Dalam group home demensia, care manager fasilitas membuat rencana saat pengguna masuk."],
    ["計画は本人の状態と希望に応じた共同生活上の支援の基礎になります。", "Rencana menjadi dasar dukungan hidup bersama sesuai kondisi dan harapan pengguna."],
    ["選択肢1：入居後の主な支援はグループホーム内で提供されます。", "Pilihan 1: Setelah masuk, dukungan utama diberikan di dalam group home."],
    ["選択肢2：適切です。Uグループホームの介護支援専門員が計画を作成します。", "Pilihan 2: Tepat. Care manager U group home membuat rencana layanan."],
    ["選択肢3：外部の居宅介護支援事業所へ作成を依頼しません。", "Pilihan 3: Rencana tidak diminta dari penyedia care management luar."],
    ["選択肢4：認知症があっても、理解力に応じた説明と同意が必要です。", "Pilihan 4: Meski demensia, penjelasan dan persetujuan sesuai kemampuan tetap diperlukan."],
    ["選択肢5：地域の通所介護を組み合わせるサービスではありません。", "Pilihan 5: Layanan ini tidak menggabungkan day service daerah sebagai layanan utama."],
    ["ポイント：グループホームの計画は、その事業所の介護支援専門員が作成します。", "Poin penting: Rencana group home dibuat care manager di fasilitas tersebut."],
  ],
  "2021-012": [
    ["正解は4です。ノーマライゼーションは、障害があっても地域で普通に生活できる社会を目指す考えです。", "Jawaban benar adalah 4. Normalisasi bertujuan agar orang dengan disabilitas dapat hidup wajar di masyarakat."],
    ["本人を隔離するのではなく、地域社会の一員として暮らせる条件を整えます。", "Bukan memisahkan pengguna, melainkan menata kondisi agar hidup sebagai anggota masyarakat."],
    ["選択肢1：サービスを総合的に計画することはケアマネジメントです。", "Pilihan 1: Perencanaan layanan menyeluruh adalah care management."],
    ["選択肢2：家族や近隣による支援はインフォーマルサポートです。", "Pilihan 2: Dukungan keluarga dan tetangga adalah dukungan informal."],
    ["選択肢3：問題解決力を得ることはエンパワメントです。", "Pilihan 3: Memperoleh kekuatan memecahkan masalah adalah empowerment."],
    ["選択肢4：適切です。障害があっても地域生活を送れる条件を整備します。", "Pilihan 4: Tepat. Kondisi ditata agar orang dengan disabilitas dapat hidup di komunitas."],
    ["選択肢5：状態やニーズの把握はアセスメントです。", "Pilihan 5: Memahami kondisi dan kebutuhan adalah asesmen."],
    ["ポイント：ノーマライゼーションの中心は「地域で当たり前に暮らす権利」です。", "Poin penting: Inti normalisasi adalah hak untuk hidup wajar di masyarakat."],
  ],
  "2021-013": [
    ["正解は3です。共生型サービスは、65歳以降もなじみの事業所を継続利用しやすくする仕組みです。", "Jawaban benar adalah 3. Layanan共生型 memudahkan pengguna tetap memakai penyedia yang sudah dikenal setelah usia 65."],
    ["障害福祉から介護保険への移行で支援が途切れないことを目的とします。", "Tujuannya mencegah dukungan terputus saat beralih dari layanan disabilitas ke asuransi perawatan."],
    ["選択肢1：障害者でも要件を満たせば介護保険が優先されます。", "Pilihan 1: Penyandang disabilitas tetap memakai asuransi perawatan bila memenuhi syarat."],
    ["選択肢2：介護保険への移行基準は75歳ではなく原則65歳です。", "Pilihan 2: Peralihan pada prinsipnya terkait usia 65, bukan 75."],
    ["選択肢3：適切です。共生型の指定により現在の事業所を継続利用できます。", "Pilihan 3: Tepat. Penetapan共生型 memungkinkan layanan sekarang dilanjutkan."],
    ["選択肢4：65歳になる前から移行支援と説明を行います。", "Pilihan 4: Dukungan transisi dan penjelasan dilakukan sebelum usia 65."],
    ["選択肢5：必ず通所介護へ変更されるわけではありません。", "Pilihan 5: Pengguna tidak otomatis harus beralih ke day service."],
    ["ポイント：共生型サービスは制度を越えた継続利用を支えます。", "Poin penting: Layanan共生型 mendukung kesinambungan layanan lintas sistem."],
  ],
  "2021-014": [
    ["正解は1です。障害者総合支援法の「障害者」は原則として18歳以上です。", "Jawaban benar adalah 1. “Penyandang disabilitas” dalam hukum dukungan komprehensif pada prinsipnya berusia 18 tahun ke atas."],
    ["身体・知的・精神・発達障害や対象となる難病患者などを含みます。", "Cakupannya meliputi disabilitas fisik, intelektual, mental, perkembangan, dan penyakit langka tertentu."],
    ["選択肢1：適切です。18歳以上が障害者の年齢要件です。", "Pilihan 1: Tepat. Usia 18 tahun ke atas adalah syarat usia."],
    ["選択肢2：65歳未満に限定する定義ではありません。", "Pilihan 2: Definisi tidak dibatasi hanya di bawah 65 tahun."],
    ["選択肢3：対象となる難病患者も含まれます。", "Pilihan 3: Pasien penyakit langka tertentu juga termasuk."],
    ["選択肢4：発達障害者も対象に含まれます。", "Pilihan 4: Penyandang gangguan perkembangan juga termasuk."],
    ["選択肢5：精神作用物質による依存症も精神障害に含まれ得ます。", "Pilihan 5: Ketergantungan zat psikoaktif dapat termasuk gangguan mental."],
    ["ポイント：障害児は18歳未満、障害者は原則18歳以上です。", "Poin penting: Anak disabilitas berusia di bawah 18; penyandang disabilitas dewasa pada prinsipnya 18 tahun ke atas."],
  ],
  "2021-015": [
    ["正解は5です。障害支援区分の審査判定は市町村審査会が行います。", "Jawaban benar adalah 5. Penilaian kategori kebutuhan dukungan dilakukan dewan pemeriksaan kota/desa."],
    ["認定調査や医師意見書などを基に、必要な支援の程度を審査します。", "Tingkat kebutuhan dukungan dinilai dari survei penetapan dan pendapat dokter."],
    ["選択肢1：身体障害者更生相談所は専門相談や判定を行います。", "Pilihan 1: Pusat konsultasi rehabilitasi fisik memberi konsultasi dan penilaian khusus."],
    ["選択肢2：協議会は地域課題と連携体制を協議します。", "Pilihan 2: Dewan koordinasi membahas masalah dan jaringan dukungan daerah."],
    ["選択肢3：基幹相談支援センターは地域の相談支援を担います。", "Pilihan 3: Pusat konsultasi utama menangani dukungan konsultasi daerah."],
    ["選択肢4：居宅介護事業所は決定された内容に基づきサービスを提供します。", "Pilihan 4: Penyedia home care memberi layanan berdasarkan keputusan."],
    ["選択肢5：適切です。市町村審査会が障害支援区分を審査判定します。", "Pilihan 5: Tepat. Dewan kota/desa menilai kategori kebutuhan dukungan."],
    ["ポイント：障害支援区分の判定機関は市町村審査会です。", "Poin penting: Lembaga penilai kategori dukungan adalah dewan pemeriksaan kota/desa."],
  ],
  "2021-016": [
    ["正解は1です。高齢者虐待防止法は養護者と養介護施設従事者等による虐待を対象にします。", "Jawaban benar adalah 1. Hukum pencegahan kekerasan lansia mencakup tindakan caregiver dan petugas fasilitas perawatan."],
    ["虐待が疑われる段階で市町村へ通報し、早期保護につなげます。", "Saat kekerasan dicurigai, laporkan ke pemerintah daerah untuk perlindungan dini."],
    ["選択肢1：適切です。家庭と施設・事業所の両方が対象です。", "Pilihan 1: Tepat. Kekerasan di rumah maupun fasilitas termasuk cakupan."],
    ["選択肢2：身体・心理・経済だけでなく、性的虐待と放棄もあります。", "Pilihan 2: Jenisnya juga mencakup seksual dan penelantaran."],
    ["選択肢3：通報先は施設長だけでなく市町村です。", "Pilihan 3: Tujuan laporan adalah pemerintah daerah, bukan hanya kepala fasilitas."],
    ["選択肢4：警察官の同行は必要時に求められ、常に義務ではありません。", "Pilihan 4: Pendampingan polisi diminta bila perlu, tidak selalu wajib."],
    ["選択肢5：事実確定前でも虐待の疑いがあれば通報します。", "Pilihan 5: Laporan dilakukan saat ada dugaan, tidak perlu menunggu kepastian penuh."],
    ["ポイント：虐待は疑いの段階で通報し、本人の安全を優先します。", "Poin penting: Laporkan pada tahap dugaan dan utamakan keselamatan pengguna."],
  ],
  "2021-017": [
    ["正解は1です。同居する主な介護者の悩みやストレス原因で最も多いのは家族の病気や介護です。", "Jawaban benar adalah 1. Penyebab stres terbanyak caregiver serumah adalah penyakit dan perawatan keluarga."],
    ["介護者支援では、介護負担そのものと家族の健康状態を把握します。", "Dukungan caregiver perlu memahami beban perawatan dan kondisi kesehatan keluarga."],
    ["選択肢1：適切です。家族の病気や介護が最も多い原因です。", "Pilihan 1: Tepat. Penyakit dan perawatan keluarga adalah penyebab terbanyak."],
    ["選択肢2：自分自身の病気や介護も負担ですが最多ではありません。", "Pilihan 2: Penyakit diri sendiri juga membebani tetapi bukan yang terbanyak."],
    ["選択肢3：家族関係の問題は最多項目ではありません。", "Pilihan 3: Masalah hubungan keluarga bukan kategori terbanyak."],
    ["選択肢4：収入や家計も原因ですが、最も多くありません。", "Pilihan 4: Masalah ekonomi juga menjadi penyebab tetapi bukan yang terbesar."],
    ["選択肢5：自由時間の不足もありますが、調査上の最多ではありません。", "Pilihan 5: Kurang waktu bebas juga terjadi tetapi bukan hasil tertinggi."],
    ["ポイント：同居介護者の最大のストレスは、家族の病気と介護に直接関係します。", "Poin penting: Stres terbesar caregiver serumah berkaitan langsung dengan penyakit dan perawatan keluarga."],
  ],
  "2021-018": [
    ["正解は2です。ソーシャルロール・バロリゼーションを提唱したのはヴォルフェンスベルガーです。", "Jawaban benar adalah 2. Social Role Valorization dikemukakan Wolfensberger."],
    ["社会的に価値ある役割を得られるよう支援し、低い評価や排除を防ぐ考えです。", "Konsep ini mendukung peran sosial yang dihargai dan mencegah penilaian rendah serta pengucilan."],
    ["選択肢1：バンク・ミケルセンはノーマライゼーションの提唱者です。", "Pilihan 1: Bank-Mikkelsen dikenal dengan normalisasi."],
    ["選択肢2：適切です。ヴォルフェンスベルガーが理論を発展させました。", "Pilihan 2: Tepat. Wolfensberger mengembangkan teori tersebut."],
    ["選択肢3：メイヤロフはケアリングの概念で知られます。", "Pilihan 3: Mayeroff dikenal dengan konsep caring."],
    ["選択肢4：キットウッドは認知症のパーソン・センタード・ケアで知られます。", "Pilihan 4: Kitwood dikenal dengan person-centered care pada demensia."],
    ["選択肢5：ニィリエはノーマライゼーションの8原理を示しました。", "Pilihan 5: Nirje merumuskan delapan prinsip normalisasi."],
    ["ポイント：Social Role Valorizationはヴォルフェンスベルガーです。", "Poin penting: Social Role Valorization = Wolfensberger."],
  ],
  "2021-019": [
    ["正解は5です。ICFの環境因子は、本人を取り巻く人的・物的・制度的環境です。", "Jawaban benar adalah 5. Faktor lingkungan ICF mencakup lingkungan manusia, fisik, dan sistem di sekitar pengguna."],
    ["近隣に住み毎日訪問する娘は、生活に影響する家族支援です。", "Anak perempuan yang tinggal dekat dan berkunjung setiap hari adalah dukungan keluarga yang memengaruhi hidup."],
    ["選択肢1：アルツハイマー型認知症は健康状態です。", "Pilihan 1: Demensia Alzheimer adalah kondisi kesehatan."],
    ["選択肢2：糖尿病と服薬は健康状態や治療に関する情報です。", "Pilihan 2: Diabetes dan obat adalah informasi kondisi kesehatan serta terapi."],
    ["選択肢3：医者嫌いは個人因子です。", "Pilihan 3: Tidak suka dokter adalah faktor pribadi."],
    ["選択肢4：町内会長の経験は生活歴・個人因子です。", "Pilihan 4: Pengalaman menjadi ketua lingkungan adalah riwayat hidup atau faktor pribadi."],
    ["選択肢5：適切です。娘の訪問は本人を支える環境因子です。", "Pilihan 5: Tepat. Kunjungan anak adalah faktor lingkungan yang mendukung pengguna."],
    ["ポイント：家族、支援者、住宅、制度、福祉用具などは環境因子です。", "Poin penting: Keluarga, petugas, rumah, sistem, dan alat bantu termasuk faktor lingkungan."],
  ],
  "2021-020": [
    ["正解は4です。見守り的援助は本人の行動を奪わず、声かけや確認で自立を支えます。", "Jawaban benar adalah 4. Bantuan pengawasan mendukung kemandirian lewat pengingat dan konfirmasi tanpa mengambil alih."],
    ["服薬を促してそばで確認する方法では、本人が主な動作を行います。", "Saat diingatkan minum obat dan diawasi, pengguna tetap melakukan tindakan utama."],
    ["選択肢1：介護職がごみを分別すると本人の行動を代行しています。", "Pilihan 1: Petugas yang memilah sampah mengambil alih tindakan pengguna."],
    ["選択肢2：冷蔵庫を介護職だけで整理するのは代行です。", "Pilihan 2: Petugas merapikan kulkas sendiri merupakan pengambilalihan."],
    ["選択肢3：無言で交換せず、本人へ説明して参加を促します。", "Pilihan 3: Jangan mengganti diam-diam; jelaskan dan libatkan pengguna."],
    ["選択肢4：適切です。服薬を促し、安全にできたかを確認します。", "Pilihan 4: Tepat. Ingatkan minum obat dan pastikan dilakukan dengan aman."],
    ["選択肢5：洗濯物を介護職が畳むだけでは自立支援になりません。", "Pilihan 5: Petugas melipat cucian sendiri tidak mendukung kemandirian."],
    ["ポイント：見守り的援助では「本人が行い、介護職は必要な時だけ支える」ことが基本です。", "Poin penting: Dalam bantuan pengawasan, pengguna melakukan sendiri dan petugas membantu hanya saat diperlukan."],
  ],
};

const questions = JSON.parse(fs.readFileSync(file, "utf8"));
let n = 0;
for (const q of questions) {
  const rows = C[q.id];
  if (!rows) continue;
  const answer = q.choices.findIndex((choice) => String(choice.id) === String(q.correctChoiceId));
  if (answer < 0) throw new Error(`Correct choice not found for ${q.id}`);
  q.explanationHtml = `<div class="kaigo-id-explanation kaigo-id-manual">${rows
    .map((row, i) => p(row, i >= 2 && i <= 6 ? `kaigo-id-choice${i === answer + 2 ? " is-correct" : ""}` : i === 7 ? "kaigo-id-point" : ""))
    .join("\n")}</div>`;
  n += 1;
}
if (n !== 10) throw new Error(`Expected 10 updates, received ${n}`);
fs.writeFileSync(file, `${JSON.stringify(questions, null, 2)}\n`);
console.log(`Updated ${n} questions for 2021 batch 011-020.`);
