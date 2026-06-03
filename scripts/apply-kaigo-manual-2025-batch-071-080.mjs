import fs from "node:fs";

const filePath = "lib/kaigofukushi/imported-questions-kakomonn.json";

function originalExplanation(html) {
  const match = html.match(/<details class="kaigo-id-original">[\s\S]*?<summary>[\s\S]*?<\/summary>([\s\S]*?)<\/details>/);
  return match ? match[1].trim() : html;
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function sentence(jp, id) {
  return `<p><span class="kaigo-id-jp">${escapeHtml(jp)}</span><br />${id}</p>`;
}

function section(title, lines, className = "kaigo-id-card") {
  return `<section class="${className}">
    <p><strong>${title}</strong></p>
    ${lines.join("\n    ")}
  </section>`;
}

function choice(label, heading, status, lines) {
  return section(`${label}. ${heading}`, lines, `kaigo-id-choice ${status}`);
}

function buildManual(question, bodyHtml) {
  const original = originalExplanation(question.explanationHtml);
  return `<div class="kaigo-id-explanation kaigo-id-manual">
  ${bodyHtml}
  <details class="kaigo-id-original">
    <summary>Pembahasan Jepang asli</summary>
    ${original}
  </details>
</div>`;
}

const manual = {
  "2025-071": (q) => buildManual(q, `
  <section class="kaigo-id-card kaigo-id-summary">
    <p class="kaigo-id-kicker">Pembahasan Bahasa Indonesia</p>
    <p><strong>Terjemahan manual kalimat demi kalimat.</strong></p>
    <p><strong>Jawaban benar:</strong> 3. Beberapa profesi bekerja sama menuju tujuan bersama untuk menyelesaikan masalah.</p>
  </section>
  ${section("Penjelasan utama", [
    sentence("チームアプローチとは、複数の専門職が連携し、利用者様の課題解決に向けて協同する方法です。", "Team approach adalah metode ketika beberapa profesi bekerja sama dan berkolaborasi untuk menyelesaikan masalah pengguna."),
    sentence("専門職同士が情報を共有し、利用者様の意思を尊重したケアを提供するのが目的です。", "Tujuannya adalah para profesional saling berbagi informasi dan memberikan care yang menghormati kehendak pengguna.")
  ])}
  ${choice("Pilihan 1", "介護福祉職が利用者のところに行って、相談、支援を行う。", "is-wrong", [
    sentence("チームアプローチは1人の職種の単独行動ではなく、複数の専門職による連携です。", "Team approach bukan tindakan tunggal satu profesi, melainkan kerja sama beberapa profesi.")
  ])}
  ${choice("Pilihan 2", "障害者が、地域の資源を活用して、共生社会の実現を目指す。", "is-wrong", [
    sentence("これは「障害者の地域共生・自立支援」に関する記述であり、チームアプローチそのものではありません。", "Ini adalah penjelasan tentang hidup berdampingan di wilayah dan dukungan kemandirian penyandang disabilitas, bukan team approach itu sendiri.")
  ])}
  ${choice("Pilihan 3", "複数の専門職が共通の目標に向かって協働し、課題解決に取り組む。", "is-correct", [
    sentence("ここでのポイントは、", "Poinnya di sini adalah sebagai berikut."),
    sentence("・複数の専門職", "Beberapa profesi."),
    sentence("・共通の目標", "Tujuan bersama."),
    sentence("・協働", "Kolaborasi."),
    sentence("・課題解決に向けた取り組み", "Upaya menuju penyelesaian masalah."),
    sentence("です。", "Itulah poinnya."),
    sentence("まさにチームアプローチの核心を表しています。", "Ini benar-benar menunjukkan inti team approach.")
  ])}
  ${choice("Pilihan 4", "利用者に代わって、専門職がサービスを決定する。", "is-wrong", [
    sentence("専門職が一方的に決定するのではなく、利用者・家族も意思決定に参加し、課題解決に向けてチームが支援します。", "Profesional tidak memutuskan sepihak; pengguna dan keluarga juga ikut dalam pengambilan keputusan, lalu tim mendukung penyelesaian masalah.")
  ])}
  ${choice("Pilihan 5", "当事者が集まって体験談を話し、共に支えあう。", "is-wrong", [
    sentence("これはピアサポート（当事者同士の支え合い）に該当します。", "Ini termasuk peer support, yaitu saling mendukung antar pihak yang mengalami hal serupa."),
    sentence("当事者同士の活動は直接的にはチームアプローチとは言えません。", "Kegiatan antar pihak yang mengalami hal serupa tidak secara langsung disebut team approach.")
  ])}
  ${section("Kesimpulan", [
    sentence("チームアプローチとは、多職種連携・情報共有・共通の目標・協働・課題解決の役割を担っています。", "Team approach memuat peran kerja sama lintas profesi, berbagi informasi, tujuan bersama, kolaborasi, dan penyelesaian masalah."),
    sentence("それぞれの専門職の役割も把握しておくと良いでしょう。", "Sebaiknya pahami juga peran masing-masing profesi.")
  ], "kaigo-id-card kaigo-id-point")}
  `),

  "2025-072": (q) => buildManual(q, `
  <section class="kaigo-id-card kaigo-id-summary">
    <p class="kaigo-id-kicker">Pembahasan Bahasa Indonesia</p>
    <p><strong>Terjemahan manual kalimat demi kalimat.</strong></p>
    <p><strong>Jawaban benar:</strong> 5. Penyusunan BCP diwajibkan untuk persiapan bencana dan keadaan darurat.</p>
  </section>
  ${section("Penjelasan utama", [
    sentence("2024年4月から、すべての介護施設にBCP計画（事業継続計画）の作成が義務化されました。", "Mulai April 2024, semua fasilitas care diwajibkan membuat BCP atau rencana kelanjutan usaha."),
    sentence("持続的な福祉サービスの提供をするためにも、防災対策について、確実な知識を持っておきましょう。", "Agar layanan kesejahteraan dapat terus diberikan, milikilah pengetahuan yang pasti tentang tindakan pencegahan bencana.")
  ])}
  ${choice("Pilihan 1", "介護福祉士は、災害派遣福祉チームで活動することが義務づけられている。", "is-wrong", [
    sentence("DWATという災害時の福祉支援を担う民間のチームは存在しますが、参加が義務化されてはいません。", "Ada tim swasta bernama DWAT yang menangani dukungan kesejahteraan saat bencana, tetapi partisipasi di dalamnya tidak diwajibkan.")
  ])}
  ${choice("Pilihan 2", "介護福祉士は、防災スキル向上のために、防災士の資格取得が義務づけられている。", "is-wrong", [
    sentence("防災士は、防災に対する一定の意識や知識、技能を持っている人に与えられる資格ですが、介護福祉士にその取得は義務付けられてはいません。", "Bousaishi adalah kualifikasi untuk orang yang memiliki kesadaran, pengetahuan, dan keterampilan tertentu tentang pencegahan bencana, tetapi care worker tidak diwajibkan memperolehnya.")
  ])}
  ${choice("Pilihan 3", "災害対策基本法に基づき、個別避難計画の作成が施設長に義務づけられている。", "is-wrong", [
    sentence("令和3年5月の災害対策基本法改正により、避難行動要支援者に係る個別避難計画の作成が市町村の努力義務とされています。", "Melalui revisi Undang-Undang Dasar Penanggulangan Bencana pada Mei 2021, penyusunan rencana evakuasi individual untuk orang yang membutuhkan dukungan evakuasi menjadi kewajiban upaya pemerintah kota/kabupaten."),
    sentence("『施設長に義務付け』という項目が誤りで、『市町村の努力義務』です。", "Bagian yang salah adalah diwajibkan kepada kepala fasilitas; yang benar adalah kewajiban upaya kota/kabupaten.")
  ])}
  ${choice("Pilihan 4", "一般的に、飲料水と非常食は1日分の備蓄が義務づけられている。", "is-wrong", [
    sentence("介護施設・事業所における自然災害発生時の業務継続ガイドラインにて、『行政支援開始の目安である被災後3日目まで、自力で業務継続するため備蓄を行う。』と明記されています。", "Dalam pedoman kelanjutan usaha saat bencana alam untuk fasilitas dan kantor care, tertulis bahwa persediaan disiapkan agar dapat melanjutkan usaha secara mandiri sampai hari ketiga setelah bencana, yaitu patokan awal dukungan administratif.")
  ])}
  ${choice("Pilihan 5", "災害時等に備えて、業務継続計画（BCP：Business Continuity Plan）の策定が義務づけられている。", "is-correct", [
    sentence("冒頭の解説の通りで、2024年4月から、すべての介護施設にBCP計画（事業継続計画）の作成が義務化されました。", "Seperti penjelasan awal, mulai April 2024 semua fasilitas care diwajibkan membuat BCP atau rencana kelanjutan usaha.")
  ])}
  `),

  "2025-073": (q) => buildManual(q, `
  <section class="kaigo-id-card kaigo-id-summary">
    <p class="kaigo-id-kicker">Pembahasan Bahasa Indonesia</p>
    <p><strong>Terjemahan manual kalimat demi kalimat.</strong></p>
    <p><strong>Jawaban benar:</strong> 4. Pemeriksaan rontgen dada setahun sekali.</p>
  </section>
  ${section("Penjelasan utama", [
    sentence("結核は結核球菌によって引き起こされる感染症で、主に空気感染によって人から人へ広がります。", "Tuberkulosis adalah penyakit infeksi yang disebabkan bakteri tuberkulosis dan menyebar antar manusia terutama melalui infeksi udara."),
    sentence("結核の対応策としては、おもに以下の通りです。", "Tindakan untuk tuberkulosis terutama sebagai berikut."),
    sentence("・早期発見・治療", "Penemuan dan pengobatan dini."),
    sentence("・感染源対策", "Tindakan terhadap sumber infeksi."),
    sentence("・定期的な健康診断", "Pemeriksaan kesehatan berkala.")
  ])}
  ${choice("Pilihan 1", "便座のアルコール消毒", "is-wrong", [
    sentence("結核は空気感染する病気であり、便座や物品を介して感染することは基本的にあまりありません。", "Tuberkulosis adalah penyakit yang menular lewat udara, dan pada dasarnya jarang menular melalui dudukan toilet atau barang."),
    sentence("また、アルコール消毒は結核菌に対してあまり効果はありません。", "Selain itu, disinfeksi alkohol tidak terlalu efektif terhadap bakteri tuberkulosis.")
  ])}
  ${choice("Pilihan 2", "肺炎球菌ワクチンの接種", "is-wrong", [
    sentence("肺炎球菌ワクチンは肺炎球菌という別の細菌による肺炎を予防するためのものです。", "Vaksin pneumokokus digunakan untuk mencegah pneumonia akibat bakteri lain bernama pneumokokus.")
  ])}
  ${choice("Pilihan 3", "紫外線を避けた生活", "is-wrong", [
    sentence("紫外線を避ける生活と結核の予防は関係がありません。", "Hidup dengan menghindari sinar ultraviolet tidak berkaitan dengan pencegahan tuberkulosis.")
  ])}
  ${choice("Pilihan 4", "年に1回の胸部X線検査", "is-correct", [
    sentence("結核の早期発見のために、定期的な健康診断として胸部X線検査が推奨されています。", "Untuk menemukan tuberkulosis sejak dini, pemeriksaan rontgen dada dianjurkan sebagai pemeriksaan kesehatan berkala."),
    sentence("早期発見することで、発病初期に治療を開始でき、周囲への感染拡大を防ぐことができます。", "Dengan penemuan dini, pengobatan dapat dimulai pada awal penyakit dan penyebaran infeksi ke sekitar dapat dicegah.")
  ])}
  ${choice("Pilihan 5", "50℃以上の温水によるリネン類の洗濯", "is-wrong", [
    sentence("結核菌は熱に弱い性質ではありますが、結核予防としてリネン類の高温洗濯が義務付けられていません。", "Bakteri tuberkulosis memang lemah terhadap panas, tetapi pencucian linen bersuhu tinggi tidak diwajibkan sebagai pencegahan tuberkulosis."),
    sentence("通常は空気感染です。", "Biasanya penularannya melalui udara.")
  ])}
  ${section("Kesimpulan", [
    sentence("結核の予防策を問う問題では、「感染経路」と「早期発見・治療」が基本的な考えとなります。", "Dalam soal pencegahan tuberkulosis, dasar pikirnya adalah rute infeksi serta penemuan dan pengobatan dini."),
    sentence("他の感染症の対応策、予防対策と混同しないようにしましょう。", "Jangan mencampuradukkan dengan tindakan atau pencegahan infeksi lain.")
  ], "kaigo-id-card kaigo-id-point")}
  `),

  "2025-074": (q) => buildManual(q, `
  <section class="kaigo-id-card kaigo-id-summary">
    <p class="kaigo-id-kicker">Pembahasan Bahasa Indonesia</p>
    <p><strong>Terjemahan manual kalimat demi kalimat.</strong></p>
    <p><strong>Jawaban benar:</strong> 4. Merangkum isi pembicaraan secara menyeluruh dan mengembalikannya kepada pengguna.</p>
  </section>
  ${section("Penjelasan utama", [
    sentence("要約とは、相手の話しの内容や感情を整理してまとめ、それを相手に伝える技法です。", "Merangkum adalah teknik menyusun dan merangkum isi pembicaraan serta perasaan lawan bicara, lalu menyampaikannya kembali."),
    sentence("・話し手に自分の話した内容や気持ちを客観的に捉えなおせる。", "Teknik ini membantu pembicara melihat kembali isi dan perasaannya secara objektif."),
    sentence("・話し手の気持ちや意図が伝わっているか確認できる", "Teknik ini memungkinkan kita memastikan apakah perasaan dan maksud pembicara tersampaikan."),
    sentence("・話の流れを整理し、次の支援へつなげやすくする", "Teknik ini menyusun alur cerita dan memudahkan menghubungkan ke dukungan berikutnya."),
    sentence("などの効果が期待できます。", "Efek-efek seperti itu dapat diharapkan.")
  ])}
  ${choice("Pilihan 1", "開かれた質問をして、利用者の気持ちを明らかにした。", "is-wrong", [
    sentence("開かれた質問は、利用者様の考えや気持ちを引き出すための技法です。", "Pertanyaan terbuka adalah teknik untuk menarik keluar pikiran dan perasaan pengguna.")
  ])}
  ${choice("Pilihan 2", "共感しながら話を聞き、利用者の気持ちを受け止めた。", "is-wrong", [
    sentence("共感的に話を聞くことは、介護職にとって大切な基本姿勢です。", "Mendengarkan dengan empati adalah sikap dasar yang penting bagi care worker."),
    sentence("しかし、これは要約の技法そのものではありません。", "Namun ini bukan teknik merangkum itu sendiri.")
  ])}
  ${choice("Pilihan 3", "話の途中でうなずき、利用者の気持ちに同意した。", "is-wrong", [
    sentence("要約は、話の流れや内容、感情をまとめる行為であり、話しの途中でうなずくことや同意することとは異なる技法です。", "Merangkum adalah tindakan menyusun alur, isi, dan perasaan dalam cerita; ini berbeda dari mengangguk di tengah pembicaraan atau menyetujui perasaan pengguna.")
  ])}
  ${choice("Pilihan 4", "話の内容を総合的にまとめて返し、利用者の気持ちを整理した。", "is-correct", [
    sentence("要約では、利用者様の話しの内容だけでなく、話の中に含まれる感情や思いも含めてまとめます。", "Dalam ringkasan, bukan hanya isi pembicaraan pengguna, tetapi juga perasaan dan pikiran yang terkandung di dalamnya ikut dirangkum."),
    sentence("これにより、利用者様自身が気持ちを整理したり、次に話したいことを見つけやすくなります。", "Dengan ini, pengguna sendiri lebih mudah menyusun perasaannya dan menemukan hal yang ingin dibicarakan berikutnya.")
  ])}
  ${choice("Pilihan 5", "自己覚知を図り、利用者との人間関係の形成に努めた。", "is-wrong", [
    sentence("自己覚知とは、介護職が自分自身の価値観や感情の癖、偏見に気付くことです。", "Self-awareness berarti care worker menyadari nilai pribadi, kebiasaan emosi, dan prasangkanya sendiri."),
    sentence("良好な人間関係を築くための重要な姿勢ですが、要約の技法そのものではありません。", "Ini adalah sikap penting untuk membangun hubungan yang baik, tetapi bukan teknik merangkum itu sendiri.")
  ])}
  ${section("Kesimpulan", [
    sentence("要約技法のポイント", "Poin teknik merangkum adalah sebagai berikut."),
    sentence("・利用者様の話したことを整理して返す", "Menyusun dan mengembalikan hal yang dikatakan pengguna."),
    sentence("・利用者様の感情や思いも含めてまとめる", "Merangkum juga emosi dan pikiran pengguna."),
    sentence("・話の流れを確認し、次に進める足がかりにする", "Memastikan alur pembicaraan dan menjadikannya pijakan untuk lanjut."),
    sentence("利用者様との信頼関係をさらに深め、的確な支援につなげることができます。", "Ini dapat memperdalam hubungan percaya dengan pengguna dan menghubungkan pada dukungan yang tepat.")
  ], "kaigo-id-card kaigo-id-point")}
  `),

  "2025-075": (q) => buildManual(q, `
  <section class="kaigo-id-card kaigo-id-summary">
    <p class="kaigo-id-kicker">Pembahasan Bahasa Indonesia</p>
    <p><strong>Terjemahan manual kalimat demi kalimat.</strong></p>
    <p><strong>Jawaban benar:</strong> 3. Menyediakan kesempatan terpisah untuk berbicara dengan keluarga.</p>
  </section>
  ${section("Penjelasan utama", [
    sentence("介護の現場では、利用者様本人と家族の意向が一致しないことが少なくありません。", "Di lapangan care, kehendak pengguna本人 dan keluarga tidak jarang berbeda."),
    sentence("家族との関わり方では、家族の意向を押し付けたり、家族にすべて決めさせたりするのではなく、話し合いや調整を行う場を持つことが大切です。", "Dalam hubungan dengan keluarga, penting menyediakan tempat untuk berdiskusi dan menyesuaikan, bukan memaksakan kehendak keluarga atau membiarkan keluarga memutuskan semuanya.")
  ])}
  ${choice("Pilihan 1", "家族に支援方針を決めてもらう。", "is-wrong", [
    sentence("支援方針を家族に決められることは、利用者様本人の意思を軽視する結果につながりかねません。", "Membiarkan keluarga menentukan arah dukungan dapat berujung pada mengabaikan kehendak pengguna本人."),
    sentence("介護職の役割は、利用者の自己決定を尊重し、専門的立場から支援方法を検討・提案することです。", "Peran care worker adalah menghormati penentuan diri pengguna dan mempertimbangkan serta mengusulkan metode dukungan dari posisi profesional.")
  ])}
  ${choice("Pilihan 2", "家族を通して利用者の意向を聴き取る。", "is-wrong", [
    sentence("利用者様の意向はできる限り直接本人から確認することが基本です。", "Pada dasarnya, kehendak pengguna harus dikonfirmasi langsung dari本人 sebisa mungkin.")
  ])}
  ${choice("Pilihan 3", "家族と話す機会を別に設ける。", "is-correct", [
    sentence("話す機会を別に設けることで、家族の思いや不安、意見をじっくり聴くことができます。", "Dengan menyediakan kesempatan terpisah untuk berbicara, care worker dapat mendengarkan pikiran, kecemasan, dan pendapat keluarga dengan tenang."),
    sentence("家族にとっても安心感が生まれ、支援チームとして一緒に考えていく姿勢を示すことになります。", "Ini juga memberi rasa aman bagi keluarga dan menunjukkan sikap tim dukungan untuk berpikir bersama.")
  ])}
  ${choice("Pilihan 4", "家族にカウンセリングを行うことを意識する。", "is-wrong", [
    sentence("介護職はカウンセラーではなく、家族にカウンセリングを行う専門的な立場にはありません。", "Care worker bukan konselor dan tidak berada pada posisi profesional untuk melakukan konseling kepada keluarga."),
    sentence("不安や悩みを傾聴することは大切ですが、カウンセリングを意識するという表現は介護職の役割を逸脱しています。", "Mendengarkan kecemasan dan kekhawatiran memang penting, tetapi ungkapan melakukan konseling melampaui peran care worker.")
  ])}
  ${choice("Pilihan 5", "家族を説得する。", "is-wrong", [
    sentence("説得は、家族の考えを変えさせようとする一方的な態度であり、相互理解を深めるコミュニケーションではありません。", "Membujuk adalah sikap sepihak untuk mengubah pemikiran keluarga, bukan komunikasi untuk memperdalam saling memahami."),
    sentence("家族の意向や背景を理解し、協力的な関係を築くためには、話し合いや調整の姿勢が必要です。", "Untuk memahami kehendak dan latar belakang keluarga serta membangun hubungan kerja sama, diperlukan sikap berdiskusi dan menyesuaikan.")
  ])}
  ${section("Kesimpulan", [
    sentence("利用者様と家族の意向が異なるとき、介護職が留意すべきなのは、どちらかの意向に偏らず、冷静かつ誠実に話し合いの場を持ち、相互理解を図ることです。", "Saat kehendak pengguna dan keluarga berbeda, care worker perlu tidak condong ke salah satu, tetapi menyediakan ruang diskusi dengan tenang dan jujur untuk mencapai saling memahami."),
    sentence("家族と個別に話すことで、以降の背景にある不安や事情を理解し、調整の糸口を見つけることができます。", "Dengan berbicara secara individual dengan keluarga, care worker dapat memahami kecemasan dan kondisi di balik kehendak mereka serta menemukan awal penyesuaian.")
  ], "kaigo-id-card kaigo-id-point")}
  `),

  "2025-076": (q) => buildManual(q, `
  <section class="kaigo-id-card kaigo-id-summary">
    <p class="kaigo-id-kicker">Pembahasan Bahasa Indonesia</p>
    <p><strong>Terjemahan manual kalimat demi kalimat.</strong></p>
    <p><strong>Jawaban benar:</strong> 3. Merespons seolah-olah itu situasi membayar di restoran.</p>
  </section>
  ${section("Penjelasan utama", [
    sentence("アルツハイマー型認知症は、記憶障害や見当識障害（時間や場所、人が分からなくなること）、さらに状況判断の低下がみられます。", "Demensia Alzheimer menunjukkan gangguan memori, gangguan orientasi seperti tidak memahami waktu, tempat, atau orang, serta penurunan penilaian situasi."),
    sentence("つまり、この場合は時間や場所の見当識障害の一例です。", "Dengan kata lain, kasus ini adalah contoh gangguan orientasi waktu dan tempat."),
    sentence("このようなときは、Aさんが安心して食事ができるように支援することが求められます。", "Dalam situasi seperti ini, dibutuhkan dukungan agar A dapat makan dengan tenang."),
    sentence("ポイントとしては、", "Poinnya adalah sebagai berikut."),
    sentence("・現実を押し付けない", "Tidak memaksakan realitas."),
    sentence("・安心感を与える対応を心がける", "Berusaha memberi respons yang memberikan rasa aman."),
    sentence("・本人の立場や思いを尊重する", "Menghormati posisi dan pikiran本人.")
  ])}
  ${choice("Pilihan 1", "ティッシュペーパーは、口の周りが汚れたら拭くものだと伝える。", "is-wrong", [
    sentence("現実をつきつける対応は、Aさんの不安を解消するどころか混乱や不快感を招く可能性があります。", "Respons yang menekankan realitas dapat menimbulkan kebingungan atau rasa tidak nyaman, bukan menghilangkan kecemasan A."),
    sentence("認知症ケアでは、現実を強調するよりも本人の思いを受け止める対応が重要です。", "Dalam care demensia, lebih penting menerima pikiran本人 daripada menekankan realitas.")
  ])}
  ${choice("Pilihan 2", "ティッシュペーパーが不足しているサインとして受け止める。", "is-wrong", [
    sentence("Aさんはティッシュが足りないと訴えているわけではなく、ティッシュをお金と認識して渡しています。", "A tidak mengeluh tisu kurang, tetapi menyerahkan tisu karena menganggapnya sebagai uang.")
  ])}
  ${choice("Pilihan 3", "飲食店での会計の場面であると認識して対応する。", "is-correct", [
    sentence("Aさんは、自分が飲食店で食事をしていると誤認し、「お金を払う必要がある」と不安を抱えている状況です。", "A salah mengenali situasi sebagai sedang makan di restoran dan merasa cemas karena perlu membayar."),
    sentence("本人の世界観を尊重し、不安を軽減するアプローチが求められます。", "Dibutuhkan pendekatan yang menghormati dunia yang dirasakan本人 dan mengurangi kecemasannya.")
  ])}
  ${choice("Pilihan 4", "食事に集中するように促す。", "is-wrong", [
    sentence("不安を抱えている状態では食事の声掛けをしても、食事がすすまないことがあります。", "Saat sedang cemas, walaupun diajak fokus makan, makan bisa tidak berjalan."),
    sentence("まずはAさんの不安を解消し、安心できる状況を作ることが優先です。", "Prioritasnya adalah mengurangi kecemasan A dan membuat situasi yang aman.")
  ])}
  ${choice("Pilihan 5", "小遣いの増額を家族に相談する。", "is-wrong", [
    sentence("実際の経済的な問題ではなく、見当識障害によるものです。", "Ini bukan masalah ekonomi nyata, melainkan akibat gangguan orientasi."),
    sentence("そのために根本的な解決にならず、適切な対応とはいえません。", "Karena itu, ini tidak menjadi penyelesaian mendasar dan bukan respons yang tepat.")
  ])}
  ${section("Kesimpulan", [
    sentence("この問題は、認知症支援の姿勢を問うものです。", "Soal ini menanyakan sikap dalam dukungan demensia."),
    sentence("見当識障害により現実と異なる状況を認識して不安を感じることがあります。", "Karena gangguan orientasi, seseorang dapat memahami situasi berbeda dari realitas dan merasa cemas."),
    sentence("本人の感じている世界観に合わせ、不安を和らげる声掛けや対応を行うことがもとめられます。", "Dibutuhkan ucapan dan respons yang menyesuaikan dengan dunia yang dirasakan本人 dan meredakan kecemasannya.")
  ], "kaigo-id-card kaigo-id-point")}
  `),

  "2025-077": (q) => buildManual(q, `
  <section class="kaigo-id-card kaigo-id-summary">
    <p class="kaigo-id-kicker">Pembahasan Bahasa Indonesia</p>
    <p><strong>Terjemahan manual kalimat demi kalimat.</strong></p>
    <p><strong>Jawaban benar:</strong> 2. Karena sulit melafalkan, perlu berbicara pelan dengan kata pendek.</p>
  </section>
  ${section("Penjelasan utama", [
    sentence("正解は「発音が苦手なため、短い言葉でゆっくり話してもらう必要がある」です。", "Jawaban yang benar adalah \"Karena sulit melafalkan, perlu meminta berbicara pelan dengan kata-kata pendek.\""),
    sentence("構音障害は、唇や舌、あごなどの発音に欠かせない器官がうまく動かせない状態です。", "Gangguan artikulasi adalah kondisi organ penting untuk pelafalan seperti bibir, lidah, dan rahang tidak dapat bergerak dengan baik."),
    sentence("Bさんは発語の訓練中であり、喋ろうとする気持ちがあるので、介護職はゆとりをもった対応をしましょう。", "B sedang latihan berbicara dan memiliki keinginan untuk berbicara, jadi care worker perlu merespons dengan sabar.")
  ])}
  ${choice("Pilihan 1", "Bさんは言葉の意味の理解に支障があるため、会話の継続は困難である。", "is-wrong", [
    sentence("Bさんは発語の訓練中でもあるので、会話の継続が困難だと決めるのは早いです。", "Karena B sedang latihan bicara, terlalu cepat menyimpulkan percakapan sulit dilanjutkan.")
  ])}
  ${choice("Pilihan 2", "発音が苦手なため、短い言葉でゆっくり話してもらう必要がある。", "is-correct", [
    sentence("ゆっくりであれば聞き取れる可能性があります。", "Jika pelan, ada kemungkinan bisa dipahami."),
    sentence("Bさんは会話ができた達成感で今後の訓練のモチベーションにも繋がるでしょう。", "Rasa berhasil karena bisa bercakap dapat terhubung pada motivasi B untuk latihan berikutnya.")
  ])}
  ${choice("Pilihan 3", "話す意欲があるため、開かれた質問が有効である。", "is-wrong", [
    sentence("開かれた質問とは、「あなたの目標は？」というような、「はい」か「いいえ」で答えられないものです。", "Pertanyaan terbuka adalah pertanyaan yang tidak bisa dijawab hanya ya atau tidak, misalnya apa tujuan Anda."),
    sentence("構音障害は発語が困難なので、開かれた質問は答えにくさを感じてしまいます。", "Karena gangguan artikulasi membuat bicara sulit, pertanyaan terbuka dapat terasa sulit dijawab.")
  ])}
  ${choice("Pilihan 4", "発語訓練の効果がみられないため、訓練を中止する必要がある。", "is-wrong", [
    sentence("基本的に訓練の中止は、言語聴覚士（ST）と主治医が連携して決めます。", "Pada dasarnya, penghentian latihan diputuskan oleh terapis wicara dan dokter utama melalui kerja sama.")
  ])}
  ${choice("Pilihan 5", "Bさんの言葉が聞き取れないため、会話を中断する必要がある。", "is-wrong", [
    sentence("会話の中断は、Bさんの思いが伝わらないということです。", "Menghentikan percakapan berarti pikiran B tidak tersampaikan."),
    sentence("ストレスや訓練のモチベーションが下がってしまいます。", "Ini dapat menimbulkan stres dan menurunkan motivasi latihan.")
  ])}
  ${section("Kesimpulan", [
    sentence("今回の問題は、構音障害の方に対する介護職の対応の仕方でした。", "Soal ini membahas cara respons care worker kepada orang dengan gangguan artikulasi."),
    sentence("言葉が出づらいものには、「失語症」と「構音障害」があります。", "Kondisi sulit mengeluarkan kata dapat berupa afasia atau gangguan artikulasi."),
    sentence("失語症は脳の言語中枢の損傷が原因で、構音障害は発声器官の障害です。", "Afasia disebabkan kerusakan pusat bahasa di otak, sedangkan gangguan artikulasi disebabkan gangguan organ penghasil suara."),
    sentence("混合して覚えないようにしましょう。", "Jangan mengingat keduanya secara tertukar.")
  ], "kaigo-id-card kaigo-id-point")}
  `),

  "2025-078": (q) => buildManual(q, `
  <section class="kaigo-id-card kaigo-id-summary">
    <p class="kaigo-id-kicker">Pembahasan Bahasa Indonesia</p>
    <p><strong>Terjemahan manual kalimat demi kalimat.</strong></p>
    <p><strong>Jawaban benar:</strong> 5. Mengakui bahwa membuang sampah itu sulit dan memikirkan bersama apa yang bisa dilakukan.</p>
  </section>
  ${section("Penjelasan utama", [
    sentence("この問題は、知的障害のある方への介護職の適切な声掛けや支援姿勢を問うものです。", "Soal ini menanyakan ucapan dan sikap dukungan care worker yang tepat kepada orang dengan disabilitas intelektual."),
    sentence("知的障害のある方の場合、説明を受けただけでは生活スキルが定着しにくいことがあります。", "Pada orang dengan disabilitas intelektual, keterampilan hidup kadang sulit menetap hanya dengan menerima penjelasan."),
    sentence("また、文字情報や視覚情報だけでなく、実際の行動を一緒に確認したり、具体的な支援を合わせることが重要です。", "Selain informasi tulisan atau visual, penting juga mengecek tindakan nyata bersama dan menggabungkannya dengan dukungan konkret.")
  ])}
  ${choice("Pilihan 1", "「ゴミでいっぱいになる前に、適切に捨てられるようになりましょう」", "is-wrong", [
    sentence("一見前向きな提案に見えますが、Cさんが難しいと感じて努力している状況で、課題だけを強調するような言い方になっています。", "Sekilas tampak sebagai usulan positif, tetapi dalam situasi C sudah berusaha dan merasa sulit, ucapan ini hanya menekankan masalah."),
    sentence("これは本人の努力や気持ちの配慮が薄く、プレッシャーを与えてしまう可能性があります。", "Ini kurang mempertimbangkan usaha dan perasaan本人, serta dapat memberi tekanan.")
  ])}
  ${choice("Pilihan 2", "「説明書とカレンダーをよく見てください」", "is-wrong", [
    sentence("Cさんはすでに説明書とカレンダーが用意されており、分別がうまくできていない状態です。", "C sudah memiliki panduan dan kalender, tetapi pemilahan sampah tetap belum berhasil."),
    sentence("そのために伝えるだけでは根本的な解決にはなりません。", "Karena itu, hanya menyuruh melihatnya tidak menjadi solusi mendasar.")
  ])}
  ${choice("Pilihan 3", "「ゴミが増えてきて、気持ち悪いですね」", "is-wrong", [
    sentence("Cさんの状況を指摘する形になり、本人の努力や気持ちを否定的に捉えてしまうリスクがあります。", "Ini menjadi bentuk menunjuk kondisi C, dan berisiko memandang negatif usaha serta perasaan本人."),
    sentence("共感ではなく、ごみの増加という結果だけを取り上げる言い方は不適切です。", "Ini bukan empati, melainkan hanya mengambil hasil berupa sampah bertambah, sehingga tidak tepat.")
  ])}
  ${choice("Pilihan 4", "「がんばっていれば、上手にできるようになりますよ」", "is-wrong", [
    sentence("一見励ましのようですが、Cさんはすでに頑張っているのに難しいと感じている状態です。", "Sekilas tampak menyemangati, tetapi C sudah berusaha dan tetap merasa sulit."),
    sentence("この言葉はCさんの困難を軽視し、誤ったメッセージになりかねません。", "Ucapan ini dapat meremehkan kesulitan C dan menjadi pesan yang keliru.")
  ])}
  ${choice("Pilihan 5", "「ゴミ捨ては難しいですよね。できることをいっしょに考えましょう」", "is-correct", [
    sentence("Cさんの感じている難しさに共感し、否定せずに受け止めています。", "Ucapan ini berempati pada kesulitan yang dirasakan C dan menerimanya tanpa menyangkal."),
    sentence("そして一緒にできることを考えていこうという前向きな協働的姿勢を示しています。", "Selain itu, ucapan ini menunjukkan sikap kolaboratif positif untuk memikirkan bersama apa yang bisa dilakukan."),
    sentence("一緒に課題を整理し、解決策を探す姿勢が大切です。", "Sikap menyusun masalah bersama dan mencari solusi itu penting.")
  ])}
  ${section("Kesimpulan", [
    sentence("知的障害のある方が生活上の困りごとに直面したとき、介護職がどのように寄り添い、ともに解決策を考えていけることが問われています。", "Saat orang dengan disabilitas intelektual menghadapi masalah hidup, soal ini menanyakan bagaimana care worker mendampingi dan memikirkan solusi bersama."),
    sentence("本人の努力や気持ちを否定せずに、具体的な支援方法を工夫する姿勢が大切です。", "Penting untuk tidak menyangkal usaha dan perasaan本人, serta mencari cara dukungan yang konkret.")
  ], "kaigo-id-card kaigo-id-point")}
  `),

  "2025-079": (q) => buildManual(q, `
  <section class="kaigo-id-card kaigo-id-summary">
    <p class="kaigo-id-kicker">Pembahasan Bahasa Indonesia</p>
    <p><strong>Terjemahan manual kalimat demi kalimat.</strong></p>
    <p><strong>Jawaban benar:</strong> 5. Pengguna dapat meminta melihat catatannya.</p>
  </section>
  ${section("Penjelasan utama", [
    sentence("この問題は、介護保険サービスにおける記録の基本的なルールや留意点について問うものです。", "Soal ini menanyakan aturan dasar dan poin perhatian tentang pencatatan dalam layanan asuransi keperawatan."),
    sentence("介護現場の記録は、", "Catatan di lapangan care memiliki peran berikut."),
    sentence("・利用者様の生活やケアの質の向上", "Meningkatkan kehidupan pengguna dan kualitas care."),
    sentence("・チームケアの情報共有", "Berbagi informasi dalam team care."),
    sentence("・法律上の根拠の明示", "Menunjukkan dasar hukum."),
    sentence("などの役割を担っています。", "Itulah beberapa perannya.")
  ])}
  ${choice("Pilihan 1", "記録に含まれないものとして食事チェック表がある。", "is-wrong", [
    sentence("食事チェック表は、栄養状態や生活状況の確認する記録であり、介護記録の一部です。", "Form cek makan adalah catatan untuk memastikan status gizi dan kondisi生活, sehingga merupakan bagian dari catatan care."),
    sentence("食生活の状況はケアの質を左右します。", "Kondisi pola makan memengaruhi kualitas care.")
  ])}
  ${choice("Pilihan 2", "介護記録は介護福祉職の意見を中心に記録する。", "is-wrong", [
    sentence("介護記録は、事実に基づく客観的な情報が基本です。", "Catatan care dasarnya adalah informasi objektif berdasarkan fakta."),
    sentence("意見や主観は必要に応じて記載することもありますが、それが中心ではありません。", "Pendapat dan subjektivitas dapat ditulis bila perlu, tetapi bukan pusat catatan.")
  ])}
  ${choice("Pilihan 3", "調査・研究目的で記録を利用することは避ける。", "is-wrong", [
    sentence("記録は調査・研究目的で利用することも可能です。", "Catatan dapat digunakan untuk tujuan survei atau penelitian."),
    sentence("ただし、その場合は個人情報保護やプライバシーに十分配慮し、適切な手続きや同意が必要です。", "Namun dalam hal itu perlu mempertimbangkan perlindungan informasi pribadi dan privasi secara cukup, serta prosedur dan persetujuan yang tepat.")
  ])}
  ${choice("Pilihan 4", "主観的情報と客観的事実は区別しないで記録する。", "is-wrong", [
    sentence("主観と客観を明確に区別する必要があります。", "Subjektif dan objektif perlu dibedakan dengan jelas."),
    sentence("これにより、第三者が見てもケアの状況や必要な対応が正確にわかるようになります。", "Dengan begitu, pihak ketiga pun dapat memahami kondisi care dan respons yang dibutuhkan secara tepat.")
  ])}
  ${choice("Pilihan 5", "利用者は記録の閲覧を請求することができる。", "is-correct", [
    sentence("介護保険サービスにおける記録は、個人情報や自己決定権の観点から、利用者が自分の記録の閲覧を求める権利が保障されています。", "Dalam catatan layanan asuransi keperawatan, dari sudut informasi pribadi dan hak menentukan diri, pengguna dijamin haknya untuk meminta melihat catatannya sendiri.")
  ])}
  ${section("Kesimpulan", [
    sentence("介護現場での記録のあり方や、個人情報保護の姿勢を問われるテーマです。", "Tema ini menanyakan cara pencatatan di lapangan care dan sikap perlindungan informasi pribadi."),
    sentence("客観的な事実を中心に記録し、主観と区別し記録をとりましょう。", "Catatlah dengan berpusat pada fakta objektif dan bedakan dari hal subjektif.")
  ], "kaigo-id-card kaigo-id-point")}
  `),

  "2025-080": (q) => buildManual(q, `
  <section class="kaigo-id-card kaigo-id-summary">
    <p class="kaigo-id-kicker">Pembahasan Bahasa Indonesia</p>
    <p><strong>Terjemahan manual kalimat demi kalimat.</strong></p>
    <p><strong>Jawaban benar:</strong> 5. Pada musim dingin, suhu toilet didekatkan dengan suhu kamar.</p>
  </section>
  ${section("Penjelasan utama", [
    sentence("この問題は、高齢者にとって安全で快適な居室環境の整え方を問うものです。", "Soal ini menanyakan cara menata lingkungan kamar yang aman dan nyaman bagi lansia."),
    sentence("高齢者は、加齢に伴い次のような特徴があります。", "Lansia memiliki ciri berikut seiring penuaan."),
    sentence("・体温調整機能が低下し、寒暖差を感じにくい", "Fungsi pengaturan suhu tubuh menurun dan perbedaan panas-dingin sulit dirasakan."),
    sentence("・発汗や血流調節の反応が鈍く、熱中症や低体温症のリスクが高い", "Respons berkeringat dan pengaturan aliran darah menjadi lambat, sehingga risiko heatstroke dan hipotermia tinggi."),
    sentence("・環境の急激な温暖差が身体に大きな負担をかける", "Perbedaan suhu lingkungan yang mendadak memberi beban besar pada tubuh."),
    sentence("そのため、この特性に応じた対応が求めます。", "Karena itu, diperlukan respons sesuai ciri tersebut.")
  ])}
  ${choice("Pilihan 1", "夏は高齢者が発汗してから冷房を使用する。", "is-wrong", [
    sentence("高齢者は発汗機能が低下しており、発汗を待って冷房を使うのは危険です。", "Lansia mengalami penurunan fungsi berkeringat, sehingga berbahaya jika menunggu berkeringat baru memakai pendingin."),
    sentence("そのため、つねに室温を調整する必要があります。", "Karena itu, suhu kamar perlu selalu diatur.")
  ])}
  ${choice("Pilihan 2", "暖房を使用するときは除湿機を併用する。", "is-wrong", [
    sentence("暖房を使うと室内の湿度は低下し、乾燥します。", "Saat pemanas digunakan, kelembapan ruangan turun dan udara menjadi kering."),
    sentence("除湿器を併用すると、のどや皮膚の乾燥、感染リスクを高める可能性があるため不適切です。", "Jika memakai dehumidifier bersama pemanas, tenggorokan dan kulit bisa lebih kering serta risiko infeksi meningkat, sehingga tidak tepat.")
  ])}
  ${choice("Pilihan 3", "冷房を使用するときは換気を控える。", "is-wrong", [
    sentence("冷房中も、室内の空気を清潔に保つために定期的な換気が必要です。", "Saat pendingin digunakan pun, ventilasi berkala tetap diperlukan agar udara dalam ruangan bersih."),
    sentence("特に感染症予防のためにも換気は重要です。", "Ventilasi sangat penting khususnya untuk pencegahan infeksi.")
  ])}
  ${choice("Pilihan 4", "温度は介護福祉職の感覚で調整する。", "is-wrong", [
    sentence("温度調整は、高齢者本人の感覚や快適さ、健康状態を基準に行う必要があります。", "Pengaturan suhu harus berdasarkan sensasi, kenyamanan, dan kondisi kesehatan lansia本人.")
  ])}
  ${choice("Pilihan 5", "冬はトイレの温度を居室の温度に近づける。", "is-correct", [
    sentence("冬場は居室とトイレ・脱衣所・浴室などの温度差が大きいと、急激な血圧変動によるヒートショックのリスクが高まります。", "Pada musim dingin, jika perbedaan suhu antara kamar dan toilet, ruang ganti, atau kamar mandi besar, risiko heat shock akibat perubahan tekanan darah mendadak meningkat.")
  ])}
  ${section("Kesimpulan", [
    sentence("体温調整機能の低下や血圧変動のリスクを理解し、室温・湿度・換気を適切に管理しましょう。", "Pahami penurunan fungsi pengaturan suhu tubuh dan risiko perubahan tekanan darah, lalu kelola suhu, kelembapan, dan ventilasi dengan tepat."),
    sentence("特に冬場はヒートショックを予防し、寒暖差を小さくすることが求められます。", "Khususnya pada musim dingin, perlu mencegah heat shock dan memperkecil perbedaan suhu.")
  ], "kaigo-id-card kaigo-id-point")}
  `)
};

const data = JSON.parse(fs.readFileSync(filePath, "utf8"));
let updated = 0;

for (const question of data) {
  const apply = manual[question.id];
  if (!apply) continue;
  question.explanationHtml = apply(question);
  updated++;
}

fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
console.log(`Updated ${updated} manual 2025 explanations.`);
