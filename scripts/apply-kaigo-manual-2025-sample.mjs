import { readFile, writeFile } from "node:fs/promises";

const INPUT_PATH = "lib/kaigofukushi/imported-questions-kakomonn.json";

function originalExplanation(html = "") {
  if (!html.includes("kaigo-id-original")) return html;
  const start = html.indexOf('<details class="kaigo-id-original">');
  const summaryEnd = html.indexOf("</summary>", start);
  const end = html.lastIndexOf("</details>");
  if (start === -1 || summaryEnd === -1 || end === -1) return html;
  return html.slice(summaryEnd + "</summary>".length, end).trim();
}

function build2025001(original) {
  return `
<div class="kaigo-id-explanation kaigo-id-manual">
  <section class="kaigo-id-card kaigo-id-summary">
    <p class="kaigo-id-kicker">Pembahasan Bahasa Indonesia</p>
    <p><strong>Terjemahan manual kalimat demi kalimat.</strong></p>
    <p><strong>Jawaban benar:</strong> 4. 希望を言い出しにくい利用者の意思をくみ取り、その実現に向けて働きかける。</p>
  </section>

  <section class="kaigo-id-card">
    <p><strong>Penjelasan utama</strong></p>
    <p><span class="kaigo-id-jp">正解は「希望を言い出しにくい利用者の意思をくみ取り、その実現に向けて働きかける。」です。</span><br />Jawaban yang benar adalah "memahami keinginan pengguna layanan yang sulit menyampaikan harapannya, lalu mengupayakan agar keinginan itu dapat terwujud."</p>
    <p><span class="kaigo-id-jp">アドボカシーとは、利用者の意思や権利をくみ取り、必要な支援や働きかけを行うことを意味します。</span><br />Advokasi berarti memahami keinginan dan hak pengguna layanan, lalu melakukan dukungan atau tindakan yang diperlukan.</p>
    <p><span class="kaigo-id-jp">とくに、自分の思いをうまく言葉にできない利用者に対しては、介護職がその気持ちを察し、代弁する姿勢が求められます。</span><br />Khususnya kepada pengguna layanan yang tidak bisa menyampaikan perasaannya dengan baik, tenaga kaigo perlu menangkap perasaan orang tersebut dan membantu menyuarakannya.</p>
    <p><span class="kaigo-id-jp">「本当はこうしたいけど、遠慮して言えない」といった場面は、現場でもよくあります。</span><br />Di lapangan, sering ada situasi seperti "sebenarnya saya ingin begini, tetapi saya sungkan untuk mengatakannya."</p>
    <p><span class="kaigo-id-jp">その気づきを行動に移すことで、利用者の尊厳や希望を大切にする支援につながります。</span><br />Jika kesadaran itu diwujudkan dalam tindakan, dukungan yang diberikan akan lebih menghargai martabat dan harapan pengguna layanan.</p>
    <p><span class="kaigo-id-jp">試験では、「意思の尊重」や「代弁」「働きかけ」といった言葉が出てきたら、アドボカシーの視点を思い出しましょう。</span><br />Dalam ujian, jika muncul kata seperti "menghormati keinginan", "mewakili suara", atau "mengupayakan", ingatlah sudut pandang advokasi.</p>
  </section>

  <section class="kaigo-id-choice is-wrong">
    <div class="kaigo-id-choice-heading">
      <span class="kaigo-id-badge">SALAH</span>
      <strong>Pilihan 1. 介護を行う前には、利用者に十分な説明をして同意を得る。</strong>
    </div>
    <p><span class="kaigo-id-jp">これはインフォームド・コンセントに基づく適切な対応です。</span><br />Ini adalah tindakan yang tepat berdasarkan informed consent.</p>
    <p><span class="kaigo-id-jp">アドボカシーは「本人の意思を代弁する姿勢」が中心であり、意味合いが異なります。</span><br />Namun, inti advokasi adalah sikap untuk mewakili keinginan orangnya sendiri, sehingga maknanya berbeda.</p>
  </section>

  <section class="kaigo-id-choice is-wrong">
    <div class="kaigo-id-choice-heading">
      <span class="kaigo-id-badge">SALAH</span>
      <strong>Pilihan 2. 利用者の介護計画を作成するときに、他職種に専門的な助言を求める。</strong>
    </div>
    <p><span class="kaigo-id-jp">他職種との連携は大切ですが、これはチームケアの視点に基づくものです。</span><br />Kerja sama dengan profesi lain memang penting, tetapi ini adalah sudut pandang team care.</p>
    <p><span class="kaigo-id-jp">アドボカシーの本質である「本人の声をくみ取る姿勢」とは異なります。</span><br />Hal itu berbeda dari inti advokasi, yaitu sikap untuk memahami suara atau keinginan orangnya sendiri.</p>
  </section>

  <section class="kaigo-id-choice is-wrong">
    <div class="kaigo-id-choice-heading">
      <span class="kaigo-id-badge">SALAH</span>
      <strong>Pilihan 3. 利用者個人の趣味を生かして、レクリエーション活動を行う。</strong>
    </div>
    <p><span class="kaigo-id-jp">趣味を活かす支援は個別ケアとして重要です。</span><br />Dukungan yang memanfaatkan hobi pengguna layanan memang penting sebagai perawatan individual.</p>
    <p><span class="kaigo-id-jp">アドボカシーに求められる「言いにくい思いを代弁する姿勢」とは異なります。</span><br />Namun, itu berbeda dari sikap yang dibutuhkan dalam advokasi, yaitu mewakili perasaan yang sulit diucapkan.</p>
  </section>

  <section class="kaigo-id-choice is-correct">
    <div class="kaigo-id-choice-heading">
      <span class="kaigo-id-badge">BENAR</span>
      <strong>Pilihan 4. 希望を言い出しにくい利用者の意思をくみ取り、その実現に向けて働きかける。</strong>
    </div>
    <p><span class="kaigo-id-jp">正解。</span><br />Ini jawaban benar.</p>
    <p><span class="kaigo-id-jp">アドボカシーとは、伝えにくい思いに気づき、代わって支援につなげることです。</span><br />Advokasi berarti menyadari perasaan yang sulit disampaikan, lalu membantu menghubungkannya dengan dukungan yang diperlukan.</p>
    <p><span class="kaigo-id-jp">介護職には強く求められる大切な姿勢です。</span><br />Ini adalah sikap penting yang sangat dibutuhkan dari tenaga kaigo.</p>
  </section>

  <section class="kaigo-id-choice is-wrong">
    <div class="kaigo-id-choice-heading">
      <span class="kaigo-id-badge">SALAH</span>
      <strong>Pilihan 5. 視覚障害者が必要とする情報を、利用しやすいようにする。</strong>
    </div>
    <p><span class="kaigo-id-jp">これは情報保障や環境整備の一環として重要です。</span><br />Ini penting sebagai bagian dari jaminan akses informasi dan penataan lingkungan.</p>
    <p><span class="kaigo-id-jp">アドボカシーの視点は「本人の意思をくみ取ること」が中心です。</span><br />Namun, sudut pandang advokasi berpusat pada memahami keinginan orangnya sendiri.</p>
  </section>

  <section class="kaigo-id-card kaigo-id-point">
    <p><strong>Kesimpulan</strong></p>
    <p><span class="kaigo-id-jp">アドボカシーとは、利用者が自分の思いや希望をうまく伝えられないときに、その意思をくみ取り、代わって伝え、実現に向けて働きかける支援のことです。</span><br />Advokasi adalah dukungan ketika pengguna layanan tidak dapat menyampaikan perasaan atau harapannya dengan baik: kita memahami keinginannya, menyampaikannya sebagai wakil, lalu mengupayakan agar hal itu terwujud.</p>
    <p><span class="kaigo-id-jp">単に説明をすることや、環境を整えることも大切ですが、「本人の代弁」という視点がなければ、アドボカシーとは言えません。</span><br />Memberi penjelasan atau menata lingkungan memang penting, tetapi tanpa sudut pandang "mewakili suara orangnya sendiri", hal itu belum bisa disebut advokasi.</p>
    <p><span class="kaigo-id-jp">似たような選択肢に迷ったときは、「これは誰の意思に寄り添っているのか？」「本人の声を代弁しているか？」を考えると見極めやすくなりますよ。</span><br />Saat bingung dengan pilihan yang mirip, pikirkan: "Pilihan ini mengikuti keinginan siapa?" dan "Apakah pilihan ini mewakili suara orangnya sendiri?" Dengan begitu, jawaban lebih mudah dibedakan.</p>
    <p><span class="kaigo-id-jp">間違えやすいのは、丁寧な説明や専門職との連携をアドボカシーと勘違いしてしまう点です。</span><br />Kesalahan yang sering terjadi adalah mengira penjelasan yang sopan atau kerja sama dengan profesi lain sebagai advokasi.</p>
    <p><span class="kaigo-id-jp">問いの意図を丁寧に読み取っていきましょう。</span><br />Bacalah maksud pertanyaan dengan teliti.</p>
  </section>

  <details class="kaigo-id-original">
    <summary>Pembahasan Jepang asli</summary>
    ${original}
  </details>
</div>`;
}

const questions = JSON.parse(await readFile(INPUT_PATH, "utf8"));
const question = questions.find((item) => item.id === "2025-001");

if (!question) {
  throw new Error("Question 2025-001 was not found.");
}

question.explanationHtml = build2025001(originalExplanation(question.explanationHtml || ""));

await writeFile(INPUT_PATH, `${JSON.stringify(questions, null, 2)}\n`, "utf8");

console.log("Updated manual sentence-by-sentence explanation for 2025-001.");
