import postgres from "postgres";

const SOURCE_URL = "https://www.tiengnhatdongian.com/wp-content/uploads/2023/04/Dap-anScript-N1-12-2019.pdf";

const entries = [
  {
    id: "nihonez-n1-jlpt-n1-mock-test-december-2019-13621",
    answer: "C. 3（漁業の未来）",
    transcript: `男の人と女の人が漁業に関する文献について話しています。

男：僕、来月から北海道の漁業組合でシステムエンジニアとして働くんだ。漁業の知識はいらないっていうんだけど、日本の漁獲量の減少問題ぐらいは把握しときたくて。加藤さん、大学の時、海の資源を守る活動してたよね。
女：うん。
男：参考になりそうな本があったら、教えてもらえない？ 漁獲量がいつ頃からどう変わってきたか、統計データで示されてるのがいいんだけど。それと、資源を守るための国内での最近の取り組みも知りたいんだ。基礎知識のない僕でも読みやすくて、分厚くないのがいいなあ。
女：ええとね。基礎的なものっていえば、『日本の漁業』っていう本かなあ。漁獲量の減少とか、いろんなデータが図表でわかりやすく出てるし、国内の漁業についてコンパクトにまとめられてて読みやすいよ。あ、北海道なら『北海道の漁業』って本がおすすめ。北海道の漁業の歴史が詳しく記録されてて、資源量や漁獲量の変遷なんかのデータも豊富。データが多い分、本の厚みはあるけど、まあ、頑張れば読めると思うよ。
男：へえ、どっちも興味深いなあ。
女：両方とも資源を守る活動も載ってたよ。ただ、結構前の出版だから、最近の取り組みじゃないなあ。あ、そうだ。『漁業の未来』っていうのもあった。漁獲量減少と、それに対する国内各地でのここ数年の対策が中心に扱われてて、データが多くて報告書の形で書かれてるんだ。でも、かなりのページ数だから、ちょっと読むのはきついかも。
男：いろいろあるんだね。
女：読みやすさっていうなら、『新しい漁業』。漁獲量変遷のデータはなかったような気がするけど、資源保護に向けた世界各国の新しい漁業の形が紹介されてて、日本も取り上げられてる。情報も新しいよ。今紹介した本は四つとも中央図書館に置いてあるはず。
男：どれもよさそうだけど、自分が今知りたいことが網羅されてるものから読んでみるよ。やっぱり、取り組みは新しいものがいいから、分厚いのをちゃんと読めるかわからないけど、図書館で借りてみる。

質問：男の人は図書館でまずどの本を借りることにしましたか。
1．日本の漁業
2．北海道の漁業
3．漁業の未来
4．新しい漁業`,
    translation: `Seorang pria dan wanita membicarakan buku-buku mengenai industri perikanan.

Pria: Mulai bulan depan aku akan bekerja sebagai teknisi sistem di koperasi perikanan Hokkaido. Katanya aku tidak memerlukan pengetahuan perikanan, tetapi setidaknya aku ingin memahami masalah penurunan hasil tangkapan di Jepang. Kato, waktu kuliah kamu pernah ikut kegiatan perlindungan sumber daya laut, bukan?
Wanita: Ya.
Pria: Bisa rekomendasikan buku? Aku ingin buku yang menunjukkan dengan data statistik sejak kapan dan bagaimana hasil tangkapan berubah. Aku juga ingin mengetahui upaya terbaru di Jepang untuk menjaga sumber daya. Sebaiknya mudah dibaca oleh pemula dan tidak terlalu tebal.
Wanita: Untuk dasar-dasarnya ada buku "Perikanan Jepang". Data penurunan hasil tangkapan disajikan jelas dalam tabel dan diagram, lalu perikanan Jepang dirangkum dengan ringkas. Untuk Hokkaido ada "Perikanan Hokkaido". Sejarahnya dijelaskan terperinci dan datanya melimpah, tetapi bukunya cukup tebal.
Pria: Keduanya menarik.
Wanita: Keduanya juga membahas perlindungan sumber daya, tetapi diterbitkan cukup lama sehingga bukan upaya terbaru. Ada juga "Masa Depan Perikanan". Isinya berpusat pada penurunan hasil tangkapan dan langkah-langkah beberapa tahun terakhir di berbagai daerah Jepang. Datanya banyak dan ditulis seperti laporan, tetapi halamannya sangat banyak.
Pria: Ternyata banyak pilihannya.
Wanita: Kalau mengutamakan kemudahan membaca, ada "Perikanan Baru". Seingatku tidak ada data perubahan hasil tangkapan, tetapi buku itu memperkenalkan bentuk perikanan baru untuk perlindungan sumber daya di berbagai negara, termasuk Jepang. Informasinya juga baru.
Pria: Semuanya terlihat bagus, tetapi aku akan mulai dari buku yang mencakup seluruh hal yang ingin kuketahui sekarang. Upayanya memang harus yang terbaru. Walaupun belum yakin mampu membaca buku tebal, aku akan meminjamnya.

Pertanyaan: Buku mana yang pertama-tama akan dipinjam pria itu dari perpustakaan?
1. Perikanan Jepang
2. Perikanan Hokkaido
3. Masa Depan Perikanan
4. Perikanan Baru`,
    rationale: "Pria membutuhkan data perubahan hasil tangkapan sekaligus upaya terbaru di Jepang. Hanya buku ketiga, 『漁業の未来』, yang mencakup keduanya. Ia menerima kekurangannya, yaitu buku tersebut tebal.",
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-december-2019-13622",
    answer: "C. 3（カメラの一日貸出サービスを始める）",
    transcript: `家電量販店のカメラ売り場で、店長と店員二人が話しています。

店長：新発売の一眼レフカメラ「トミー」だけど、売り上げが伸び悩んでるよ。八万円台で安くはないから、そう一気に売れるものでもないけど、何かいい案ないかな。
店員（女）：購入者にプレゼントしてる黒のカメラケースですが、色やデザインの異なるおしゃれなのを数種類用意して、その中から選べるようにするとかどうですか。ファッションの一部としてカメラを持ち歩く人も増えてますし。
店長：確かに、今差し上げてるのはおしゃれとは言えないなあ。
店員（女）：それか、購入者に撮影講座を無料で受講できる特典を付けるっていうのもいいんじゃないでしょうか。プロのカメラマンに依頼して講座を開催するんです。
店員（男）：商品自体の魅力が伝わらない限り、売り上げにはつながらないんじゃないですか。
店員（女）：特典が付くって、消費者には魅力的ですよ。「トミー」ならではの機能を存分に使って講座をやってもらえば、使いこなせるようにもなって、喜ばれると思います。
店員（男）：決して安い買い物じゃないから、簡単には購入に踏み切れないんだと思います。ですから、商品を貸し出して、二十四時間自由に使ってもらうっていうのはどうでしょう。十台ほど用意して、いい製品だから、よさがわかれば納得して買ってもらえるんじゃないかと。
店員（女）：でも、壊されたりしたら。
店長：その可能性もあるけど、弁償の契約を付けるっていう手もあるか。
店員（男）：この際、思い切ってと思うんです。それが無理だとしたら、「トミー」で撮った作品を募って、入り口のところで展示会を開くのもいいかと。「トミー」は初心者でも結構うまく撮れます。宣伝になりますよ。
店長：うん。その企画は購入者がある程度増えたらやってみよう。今はまだそんなに集まらないだろう。いろんな案が出たけど、購入者に何かを付けるっていうより、性能のよさを肌で感じてもらって、欲しいと思って買ってもらうのはいいと思うから、まずはさっきの案をやってみよう。

質問：カメラの売り上げを伸ばすために、まず何をすることにしましたか。
1．おしゃれなカメラケースをプレゼントする
2．ただで講座が受けられる特典を付ける
3．カメラの一日貸出サービスを始める
4．写真の展示会を開いて宣伝する`,
    translation: `Di bagian kamera sebuah toko elektronik, manajer dan dua pegawai sedang berdiskusi.

Manajer: Penjualan kamera SLR baru "Tommy" tidak berkembang. Harganya sekitar 80 ribu yen sehingga memang tidak akan langsung laris, tetapi adakah ide yang bagus?
Pegawai wanita: Bagaimana jika pembeli dapat memilih beberapa tas kamera dengan warna dan desain yang menarik? Semakin banyak orang membawa kamera sebagai bagian dari gaya berpakaian.
Manajer: Tas hitam yang sekarang memang tidak bisa disebut modis.
Pegawai wanita: Atau, pembeli diberi kelas fotografi gratis yang diajar fotografer profesional.
Pegawai pria: Kalau daya tarik produknya sendiri tidak tersampaikan, penjualan tidak akan meningkat.
Pegawai wanita: Bonus tetap menarik. Dalam kelas, peserta juga dapat memakai sepenuhnya fitur khas Tommy dan belajar menguasainya.
Pegawai pria: Karena ini bukan pembelian murah, orang sulit memutuskan. Bagaimana kalau kita menyiapkan sekitar sepuluh kamera untuk dipinjam dan digunakan bebas selama 24 jam? Produknya bagus. Jika orang memahami keunggulannya, mereka akan yakin untuk membeli.
Pegawai wanita: Bagaimana kalau kameranya dirusakkan?
Manajer: Ada kemungkinan itu, tetapi kita bisa membuat perjanjian ganti rugi.
Pegawai pria: Menurut saya sekarang saatnya mengambil langkah berani. Jika tidak bisa, kita dapat mengumpulkan foto hasil kamera Tommy dan mengadakan pameran di pintu masuk sebagai promosi.
Manajer: Pameran itu kita lakukan setelah jumlah pembeli bertambah. Sekarang foto yang terkumpul belum cukup. Dibanding memberi sesuatu kepada pembeli, saya setuju membuat mereka merasakan sendiri kualitas produknya sehingga ingin membeli. Untuk sekarang, mari jalankan usulan tadi.

Pertanyaan: Apa yang pertama-tama diputuskan untuk meningkatkan penjualan kamera?
1. Memberikan tas kamera yang modis
2. Memberikan kelas gratis
3. Memulai layanan peminjaman kamera selama satu hari
4. Mengadakan pameran foto`,
    rationale: "Manajer memilih usulan yang membuat calon pembeli merasakan langsung kualitas kamera. Frasa 「さっきの案」 menunjuk pada peminjaman kamera selama 24 jam, bukan pameran yang baru dilakukan setelah pembeli bertambah.",
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-december-2019-13623",
    answer: "D. 黄",
    transcript: `ラジオでアナウンサーが変身ヒーロー番組について話しています。

アナウンサー：子供たちが好きな変身ヒーロー番組といえばいろいろありますが、赤、青、黄色など、若者たちがそれぞれ色別のヒーローに変身して敵を倒す戦隊シリーズは今も続き、人気は衰えることがありません。中でも、十五年前に大流行した「四レンジャー」は、メンバー四人のキャラクター設定がそれまでとは全く違う個性的なもので、当時大人気でした。「四レンジャー」以前の番組では、赤のヒーローといえば情熱的なリーダー、青のヒーローはクールで知的なタイプというのが定番でした。ところが、「四レンジャー」では、なんと赤がクールな頭脳派で少し臆病者に。そして青は明るいお調子者と、いずれもヒーローらしからぬキャラクターに。さらに、緑は身体能力こそメンバー随一だけれど、わがままで、わが道を行くタイプ。そんな三人をまとめ上げ、リードするのが情熱にあふれた黄色と、それまでの色のイメージを覆すキャラクターに子供たちは魅了されました。
男：「四レンジャー」、子供の頃見てたなあ。シリーズの中でも断トツで一番面白かったんだよ。
女：私も見てた。なんといっても、リーダーの大ファンだったなあ。情熱的でかっこよかった。知的なタイプのヒーローも好きだったけど、気が弱いのがね。
男：僕は断然、お調子者のヒーロー。あんなタイプのヒーロー、めったにいないから面白くて。周りの友達はリーダーか、運動神経抜群でアクションがかっこいいヒーローに憧れてたけどね。
女：私の周りでもそうだった。懐かしいね。

質問1：女の人は「四レンジャー」で、どの色のヒーローが一番好きでしたか。
1．赤
2．青
3．緑
4．黄`,
    translation: `Di radio, penyiar membicarakan acara pahlawan transformasi.

Penyiar: Serial kelompok pahlawan dengan warna berbeda tetap populer. Di antaranya, "Four Ranger" yang terkenal 15 tahun lalu memiliki karakter yang sangat berbeda dari kebiasaan sebelumnya. Biasanya pahlawan merah adalah pemimpin yang penuh semangat dan pahlawan biru bersifat tenang serta cerdas. Namun dalam Four Ranger, merah menjadi ahli strategi yang tenang tetapi agak penakut. Biru menjadi tokoh ceria yang suka bertingkah. Hijau memiliki kemampuan fisik terbaik, tetapi egois dan berjalan dengan caranya sendiri. Orang yang menyatukan dan memimpin ketiganya adalah pahlawan kuning yang penuh semangat.
Pria: Waktu kecil aku menonton Four Ranger. Itu yang paling menarik di antara serial lainnya.
Wanita: Aku juga. Aku sangat menyukai pemimpinnya. Dia penuh semangat dan keren. Aku juga suka tokoh yang cerdas, tetapi dia penakut.
Pria: Aku jelas paling suka tokoh yang suka bertingkah. Tokoh seperti itu jarang ada. Teman-temanku menyukai pemimpin atau tokoh yang kemampuan fisiknya hebat.
Wanita: Teman-temanku juga begitu. Jadi rindu masa itu.

Pertanyaan 1: Pahlawan warna apa yang paling disukai wanita itu?
1. Merah
2. Biru
3. Hijau
4. Kuning`,
    rationale: "Wanita menyatakan paling menyukai pemimpin. Dalam Four Ranger, pemimpin yang penuh semangat adalah pahlawan kuning. Karena itu jawaban yang benar adalah D, bukan A seperti kunci lama.",
    correctedAnswer: "D",
  },
  {
    id: "nihonez-n1-jlpt-n1-mock-test-december-2019-13624",
    answer: "B. 青",
    transcript: `ラジオでアナウンサーが変身ヒーロー番組について話しています。

アナウンサー：十五年前に大流行した「四レンジャー」は、メンバー四人のキャラクター設定がそれまでとは全く違う個性的なもので、当時大人気でした。赤はクールな頭脳派で少し臆病者、青は明るいお調子者、緑は身体能力こそメンバー随一だけれど、わがままで、わが道を行くタイプ。そんな三人をまとめ上げ、リードするのが情熱にあふれた黄色でした。
男：「四レンジャー」、子供の頃見てたなあ。シリーズの中でも断トツで一番面白かったんだよ。
女：私も見てた。なんといっても、リーダーの大ファンだったなあ。情熱的でかっこよかった。知的なタイプのヒーローも好きだったけど、気が弱いのがね。
男：僕は断然、お調子者のヒーロー。あんなタイプのヒーロー、めったにいないから面白くて。周りの友達はリーダーか、運動神経抜群でアクションがかっこいいヒーローに憧れてたけどね。
女：私の周りでもそうだった。懐かしいね。

質問2：男の人は「四レンジャー」で、どの色のヒーローが一番好きでしたか。
1．赤
2．青
3．緑
4．黄`,
    translation: `Di radio, penyiar membicarakan Four Ranger yang sangat populer 15 tahun lalu. Merah adalah ahli strategi yang tenang tetapi agak penakut. Biru adalah tokoh ceria yang suka bertingkah. Hijau memiliki kemampuan fisik terbaik, tetapi egois. Kuning adalah pemimpin yang penuh semangat.

Pria: Waktu kecil aku menonton Four Ranger. Itu yang paling menarik di antara serial lainnya.
Wanita: Aku juga. Aku sangat menyukai pemimpinnya. Dia penuh semangat dan keren. Aku juga suka tokoh yang cerdas, tetapi dia penakut.
Pria: Aku jelas paling suka tokoh yang suka bertingkah. Tokoh seperti itu jarang ada, jadi menarik. Teman-temanku menyukai pemimpin atau tokoh yang kemampuan fisiknya hebat.
Wanita: Teman-temanku juga begitu. Jadi rindu masa itu.

Pertanyaan 2: Pahlawan warna apa yang paling disukai pria itu?
1. Merah
2. Biru
3. Hijau
4. Kuning`,
    rationale: "Pria memilih 「お調子者のヒーロー」. Penjelasan penyiar menetapkan karakter yang suka bertingkah itu sebagai pahlawan biru, sehingga jawaban B benar.",
  },
];

function escapeHtml(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function paragraphs(value) {
  return value.trim().split(/\n{2,}/).map((paragraph) => (
    `<p>${escapeHtml(paragraph).replaceAll("\n", "<br />")}</p>`
  )).join("");
}

function explanationHtml(entry) {
  return [
    "<h2>Jawaban yang Benar</h2>",
    `<p><strong>${escapeHtml(entry.answer)}</strong></p>`,
    "<h2>Transkrip Audio (Jepang)</h2>",
    paragraphs(entry.transcript),
    "<h2>Terjemahan (Indonesia)</h2>",
    paragraphs(entry.translation),
    "<h2>Pembahasan</h2>",
    `<p>${escapeHtml(entry.rationale)}</p>`,
  ].join("");
}

if (!process.env.DATABASE_URL) throw new Error("DATABASE_URL is required");

const sql = postgres(process.env.DATABASE_URL, { max: 1 });

try {
  const result = await sql.begin(async (tx) => {
    let sourceUpdated = 0;
    let snapshotsUpdated = 0;

    for (const entry of entries) {
      const explanation = explanationHtml(entry);
      const sourceRows = await tx`
        update nihonez_questions
        set explanation_id = ${explanation},
            explanation_status = 'manual_transcript',
            explanation_source = ${SOURCE_URL},
            explanation_translated_at = now(),
            explanation_translation_version = 'manual-listening-transcript-id-v1',
            explanation_translation_provider = 'manual-transcription-id'
        where id = ${entry.id}
        returning id
      `;
      if (sourceRows.length !== 1) {
        throw new Error(`Expected one source row for ${entry.id}, got ${sourceRows.length}`);
      }
      sourceUpdated += sourceRows.length;

      const snapshotRows = await tx`
        update jlpt_mock_exam_attempt_questions
        set explanation = ${explanation},
            correct_answer = coalesce(${entry.correctedAnswer ?? null}, correct_answer)
        where source_question_id = ${entry.id}
        returning id
      `;
      snapshotsUpdated += snapshotRows.length;

      if (entry.correctedAnswer) {
        await tx`
          insert into jlpt_mock_exam_question_overrides (question_id, correct_answer, updated_at)
          values (${entry.id}, ${entry.correctedAnswer}, now())
          on conflict (question_id) do update
          set correct_answer = excluded.correct_answer,
              updated_at = excluded.updated_at
        `;
      }
    }

    const correctedId = entries.find((entry) => entry.correctedAnswer)?.id;
    const affectedAttempts = await tx`
      select distinct attempt_id
      from jlpt_mock_exam_attempt_questions
      where source_question_id = ${correctedId}
    `;

    if (affectedAttempts.length > 0) {
      const attemptIds = affectedAttempts.map((row) => row.attempt_id);
      await tx`
        update jlpt_mock_exam_answers answer
        set is_correct = answer.chosen_answer = question.correct_answer
        from jlpt_mock_exam_attempt_questions question
        where answer.attempt_question_id = question.id
          and question.attempt_id = any(${attemptIds})
      `;
      await tx`
        with summary as (
          select question.attempt_id,
                 count(question.id)::int as total,
                 count(answer.id)::int as answered,
                 count(answer.id) filter (where answer.is_correct)::int as correct
          from jlpt_mock_exam_attempt_questions question
          left join jlpt_mock_exam_answers answer on answer.attempt_question_id = question.id
          where question.attempt_id = any(${attemptIds})
          group by question.attempt_id
        )
        update jlpt_mock_exam_attempts attempt
        set total_questions = summary.total,
            answered = summary.answered,
            correct = summary.correct,
            score_percent = case
              when summary.total = 0 then 0
              else round(summary.correct * 100.0 / summary.total)::int
            end
        from summary
        where attempt.id = summary.attempt_id
          and attempt.status = 'completed'
      `;
    }

    return { sourceUpdated, snapshotsUpdated, rescoredAttempts: affectedAttempts.length };
  });

  const [verification] = await sql`
    select count(*)::int as total,
           count(*) filter (
             where explanation_id like '%<h2>Transkrip Audio (Jepang)</h2>%'
               and explanation_id like '%<h2>Terjemahan (Indonesia)</h2>%'
           )::int as complete,
           count(*) filter (where explanation_status = 'fallback_answer_only')::int as fallback
    from nihonez_questions
    where test_name ilike '%December 2019%'
      and level = 'N1'
      and section_code = 'listening'
  `;

  console.log(JSON.stringify({ ...result, verification }, null, 2));
} finally {
  await sql.end();
}
