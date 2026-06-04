import fs from 'node:fs';

const file = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const questions = JSON.parse(fs.readFileSync(file, 'utf8'));

const explanations = {
  '2020-121': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. "Itu pasti membuat Anda merasa cemas ya."</strong></p>
  <p>Bさん percaya kepada C介護福祉職 dan menceritakan bahwa orang lain menjelekkan dirinya serta mengawasinya dengan gelombang radio. Selain itu, ditemukan obat 2 minggu tidak diminum.</p>
  <p>Saat menerima cerita seperti ini, langkah pertama adalah menerima dan memahami perasaan takut Bさん, bukan langsung membantah, menyalahkan, atau memaksa minum obat.</p>
  <p><strong>Opsi 1 salah.</strong> Langsung menyuruh minum obat dapat membuat Bさん merasa disalahkan atau tidak dipahami.</p>
  <p><strong>Opsi 2 salah.</strong> Menggali detail delusi dapat memperkuat isi delusi dan bukan langkah awal yang tepat.</p>
  <p><strong>Opsi 3 salah.</strong> Mengatakan "karena tidak minum obat" terdengar menyalahkan dan dapat merusak kepercayaan.</p>
  <p><strong>Opsi 4 salah.</strong> Informasi memang perlu dibagikan ke tim medis, tetapi menyampaikan langsung "akan saya ceritakan ke dokter" sebagai respons pertama bisa membuat Bさん tidak aman.</p>
  <p><strong>Opsi 5 benar.</strong> Mengakui perasaan cemas Bさん adalah respons pertama yang paling tepat.</p>
  <p><strong>Intinya:</strong> saat pengguna mengalami ketakutan atau delusi, tanggapi dulu perasaannya. Setelah itu, informasi penting seperti lupa obat dibagikan ke tim terkait dengan hati-hati.</p>
</section>`,

  '2020-122': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. Mencari kelebihan bersama dan memikirkan pekerjaan apa yang cocok.</strong></p>
  <p>Bさん mulai minum obat teratur, hidup sendiri dengan dukungan yang sama, dan mulai ikut kelompok day care yang menargetkan pekerjaan.</p>
  <p>Ia ingin mencoba bekerja, tetapi merasa tidak percaya diri setelah mendengar pengalaman gagal anggota lain. Dukungan yang tepat adalah memperkuat harapan dan kepercayaan dirinya.</p>
  <p><strong>Opsi 1 salah.</strong> Bさん sedang membicarakan keinginan bekerja. Mengalihkan ke masak dan bersih-bersih tidak mengikuti harapannya.</p>
  <p><strong>Opsi 2 salah.</strong> Mengungkit kembali kegagalan minum obat dapat melukai perasaan dan menurunkan motivasi.</p>
  <p><strong>Opsi 3 salah.</strong> Mengatakan agar cukup mempertahankan hidup sekarang berarti mendorong Bさん menyerah pada keinginan bekerja.</p>
  <p><strong>Opsi 4 benar.</strong> Mencari kelebihan dan pekerjaan yang cocok bersama dapat membantu Bさん membangun rasa percaya diri menuju pekerjaan.</p>
  <p><strong>Opsi 5 salah.</strong> Kegagalan anggota lain belum tentu relevan dengan Bさん. Fokus sebaiknya pada kekuatan dan kondisi Bさん sendiri.</p>
  <p><strong>Intinya:</strong> dukungan rehabilitasi sosial harus berangkat dari harapan pengguna dan membantu menemukan langkah realistis menuju tujuan itu.</p>
</section>`,

  '2020-123': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. Peradangan sendi.</strong></p>
  <p>Dさん memiliki rheumatoid arthritis selama 30 tahun. Ia mengalami gerakan tangan buruk dan nyeri pada pagi hari.</p>
  <p>Rheumatoid arthritis adalah penyakit dengan peradangan pada banyak sendi. Salah satu ciri khasnya adalah nyeri dan kekakuan sendi pada pagi hari.</p>
  <p><strong>Opsi 1 salah.</strong> Kurang tidur dapat memengaruhi kondisi umum, tetapi bukan penyebab paling khas nyeri dan kaku pagi pada rheumatoid arthritis.</p>
  <p><strong>Opsi 2 salah.</strong> Malnutrisi dapat melemahkan tubuh, tetapi gejala pagi hari pada sendi lebih sesuai dengan peradangan sendi.</p>
  <p><strong>Opsi 3 salah.</strong> Penurunan keseimbangan tidak menjelaskan nyeri dan kaku tangan pada pagi hari.</p>
  <p><strong>Opsi 4 salah.</strong> Penurunan kekuatan otot bukan penyebab utama nyeri dan kaku pagi yang khas rheumatoid arthritis.</p>
  <p><strong>Opsi 5 benar.</strong> Peradangan sendi menyebabkan nyeri, bengkak, kekakuan, dan keterbatasan gerak, terutama terasa pada pagi hari.</p>
  <p><strong>Intinya:</strong> rheumatoid arthritis = peradangan sendi; kata kunci yang sering muncul adalah nyeri, bengkak, dan morning stiffness.</p>
</section>`,

  '2020-124': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. 補装具費.</strong></p>
  <p>Dさん sulit mengoperasikan kursi roda sendiri karena nyeri tangan makin kuat. Ia ingin membeli kursi roda listrik berdasarkan障害者総合支援法.</p>
  <p>Biaya pembelian atau perbaikan alat bantu seperti kursi roda, tongkat putih, alat bantu dengar, prostesis, dan alat ostomi dapat dibantu melalui補装具費 jika memenuhi syarat.</p>
  <p><strong>Opsi 1 salah.</strong>介護給付費 digunakan untuk layanan seperti居宅介護,重度訪問介護,同行援護,短期入所,生活介護, dan施設入所.</p>
  <p><strong>Opsi 2 benar.</strong> Kursi roda termasuk補装具, sehingga pembelian kursi roda listrik dapat terkait dengan補装具費.</p>
  <p><strong>Opsi 3 salah.</strong>自立支援医療費 membantu biaya medis untuk mengurangi atau mengatasi disabilitas, bukan membeli kursi roda.</p>
  <p><strong>Opsi 4 salah.</strong>訓練等給付費 digunakan untuk layanan seperti自立訓練,就労移行支援,就労継続支援, dan共同生活援助.</p>
  <p><strong>Opsi 5 salah.</strong>相談支援給付費 berkaitan dengan pembuatan rencana penggunaan layanan dan koordinasi oleh相談支援事業所.</p>
  <p><strong>Intinya:</strong> alat bantu fisik seperti kursi roda masuk kategori補装具, jadi gunakan補装具費.</p>
</section>`,

  '2020-125': `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. Menahan diri dari latihan menggerakkan sendi untuk sementara.</strong></p>
  <p>Pada rheumatoid arthritis, latihan sendi penting untuk mencegah kontraktur, deformitas, dan atrofi otot.</p>
  <p>Namun Dさん mengeluh beberapa hari ini nyeri tangan dan kaki kuat sepanjang hari meskipun tidak melakukan apa-apa. Ini menunjukkan peradangan sedang menguat.</p>
  <p>Jika nyeri, bengkak, atau peradangan sedang berat, prioritas sementara adalah istirahat dan menghindari latihan sendi yang memperparah kondisi.</p>
  <p><strong>Opsi 1 salah.</strong> Pakaian pullover lebih sulit dipakai saat sendi tangan nyeri. Pakaian depan terbuka biasanya lebih mudah.</p>
  <p><strong>Opsi 2 salah.</strong> Kasur terlalu lembut dapat membuat postur tidak stabil dan menyulitkan gerak.</p>
  <p><strong>Opsi 3 benar.</strong> Saat peradangan sendi sedang kuat, latihan menggerakkan sendi sebaiknya dikurangi atau dihentikan sementara sesuai kondisi.</p>
  <p><strong>Opsi 4 salah.</strong> Kursi terlalu rendah membuat berdiri lebih sulit dan membebani sendi.</p>
  <p><strong>Opsi 5 salah.</strong> Bantal tinggi yang membuat leher fleksi tidak baik untuk postur dan dapat menambah beban.</p>
  <p><strong>Intinya:</strong> rheumatoid arthritis perlu latihan saat kondisi stabil, tetapi saat nyeri/peradangan berat, istirahat sementara lebih penting.</p>
</section>`,
};

let updated = 0;
for (const question of questions) {
  if (Object.hasOwn(explanations, question.id)) {
    question.explanationHtml = explanations[question.id];
    updated += 1;
  }
}

if (updated !== Object.keys(explanations).length) {
  throw new Error(`Expected ${Object.keys(explanations).length} updates, got ${updated}`);
}

fs.writeFileSync(file, `${JSON.stringify(questions, null, 2)}\n`);
console.log(`Updated ${updated} explanations for 2020 batch 121-125.`);
