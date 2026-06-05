import fs from 'node:fs';

const filePath = 'lib/kaigofukushi/imported-questions-kakomonn.json';
const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

const explanations = new Map([
  ['2014-031', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. 腰痛予防の体操として静的ストレッチングが効果的である</strong></p>
  <p>Untuk mencegah nyeri pinggang pada介護職, peregangan yang aman dan teratur penting dilakukan. <strong>静的ストレッチング</strong> adalah peregangan pelan tanpa pantulan, lalu posisi ditahan beberapa saat.</p>
  <p>Jenis peregangan ini aman dan membantu mengurangi ketegangan otot, sehingga sesuai untuk pencegahan腰痛.</p>
  <p>Pilihan 1 salah karena posisi membungkuk setengah jongkok atau前傾中腰 justru membebani pinggang.</p>
  <p>Pilihan 2 salah karena duduk lama juga dapat memberi beban pada pinggang, apalagi jika postur buruk.</p>
  <p>Pilihan 4 salah karena saat mengganti seprai, tinggi tempat tidur sebaiknya disesuaikan agar介護職 tidak membungkuk terlalu dalam. Jika lebih rendah dari pinggang, beban pinggang meningkat.</p>
  <p>Pilihan 5 salah karena memutar badan sekitar 45 derajat saat介護 dapat membebani pinggang. Sebaiknya tubuh menghadap arah kerja dan menggunakan posisi kaki yang stabil.</p>
  <p>Jadi, pilihan yang tepat untuk pencegahan腰痛 adalah melakukan <strong>静的ストレッチング</strong>.</p>
</section>`],

  ['2014-032', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. 絵や写真など視覚化された情報を用いる</strong></p>
  <p><strong>運動性失語症</strong> adalah kondisi ketika orang relatif dapat memahami kata-kata, tetapi sulit mengucapkan kata. Jadi, masalah utamanya bukan pemahaman, melainkan ekspresi verbal.</p>
  <p>Karena itu, penggunaan gambar, foto, atau informasi visual dapat membantu orang menunjukkan maksudnya tanpa harus mengucapkan kata yang sulit keluar.</p>
  <p>Pilihan 1, menulis dengan hiragana, belum tentu tepat untuk失語症 berat. Kemampuan menulis juga bisa terganggu.</p>
  <p>Pilihan 2, mendorong agar berbicara dengan kata-kata, dapat membuat orang merasa tertekan karena memang sulit berbicara.</p>
  <p>Pilihan 4 kurang tepat karena alat input suara dengan tombol masih membutuhkan kemampuan memilih dan mengoperasikan alat; untuk重度 kasus, cara visual sederhana lebih sesuai sebagai dasar.</p>
  <p>Pilihan 5 salah karena pertanyaan dua pilihan justru bisa membantu komunikasi jika digunakan dengan baik, misalnya “air atau teh?”</p>
  <p>Jadi, cara paling tepat adalah memakai <strong>gambar atau foto</strong> sebagai dukungan komunikasi.</p>
</section>`],

  ['2014-033', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. ウイルス対策ソフトを用いても情報は漏れることがある</strong></p>
  <p>Dalam pengelolaan catatan介護 dengan ICT, keamanan informasi harus sangat diperhatikan. Walaupun memakai antivirus, risiko kebocoran informasi tetap ada.</p>
  <p>Antivirus tidak selalu bisa mendeteksi semua virus atau semua cara serangan baru. Selain itu, kebocoran juga bisa terjadi karena kesalahan manusia, seperti salah kirim, kehilangan perangkat, atau kata sandi bocor.</p>
  <p>Pilihan 1 salah karena USB flash memory justru mudah hilang atau dicuri. Karena itu penggunaannya harus sangat dibatasi.</p>
  <p>Pilihan 2 salah karena data tidak boleh diubah sembarang oleh orang selain pencatat atau pihak yang berwenang. Perubahan data harus jelas siapa dan kapan melakukannya.</p>
  <p>Pilihan 3 salah karena backup harus dilakukan secara teratur sesuai aturan, bukan hanya saat teringat.</p>
  <p>Pilihan 5 salah karena password perlu diatur dengan aman dan diganti bila diperlukan sesuai kebijakan keamanan.</p>
  <p>Jadi, poin pentingnya adalah ICT membantu, tetapi tetap memiliki risiko kebocoran informasi.</p>
</section>`],

  ['2014-034', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 1. 事故の予防</strong></p>
  <p><strong>ヒヤリ・ハット</strong> adalah kejadian hampir celaka. Belum terjadi kecelakaan, tetapi situasinya bisa saja berkembang menjadi事故 jika tidak diperbaiki.</p>
  <p>Tujuan membagikan kasusヒヤリ・ハット adalah mencegah kecelakaan sebelum terjadi. Dengan berbagi contoh, semua staf dapat belajar titik risiko dan memperbaiki cara kerja.</p>
  <p>Pilihan 2, analisis事故, terdengar dekat, tetapi事故 berarti kecelakaan sudah terjadi.ヒヤリ・ハット berada sebelum事故.</p>
  <p>Pilihan 3,公開 informasi, bukan tujuan utama. Informasi memang bisa dibagikan secara internal, tetapi tujuannya tetap pencegahan.</p>
  <p>Pilihan 4,対応 keluhan, berbeda dariヒヤリ・ハット.</p>
  <p>Pilihan 5, laporan ke pengelola, mungkin menjadi bagian proses, tetapi bukan tujuan paling utama.</p>
  <p>Jadi, tujuan utama berbagiヒヤリ・ハット adalah <strong>pencegahan kecelakaan</strong>.</p>
</section>`],

  ['2014-035', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. カンファレンスの場を職員のスーパービジョンの機会としてよい</strong></p>
  <p>カンファレンス adalah pertemuan untuk membahas dukungan pengguna bersama berbagai職種. Dalam proses ini, staf dapat belajar dari sudut pandang profesi lain, menerima arahan, dan memperbaiki praktik.</p>
  <p>Karena itu,カンファレンス juga dapat menjadi kesempatan <strong>スーパービジョン</strong>, yaitu pembimbingan, pendidikan, dan evaluasi praktik profesional.</p>
  <p>Pilihan 1 salah karena agendaカンファレンス tidak harus terbatas hanya pada確認 isi dukungan. Bisa juga membahas masalah, peran職種, evaluasi, dan rencana lanjutan.</p>
  <p>Pilihan 2 salah karena bahan rapat sebaiknya dibagikan sebelumnya jika diperlukan agar peserta dapat mempersiapkan diri.</p>
  <p>Pilihan 3 salah karena司会者 tidak selalu harus介護支援専門員. Tergantung tujuan dan aturan fasilitas.</p>
  <p>Pilihan 5 salah karena rapat sebaiknya diatur agar dapat diikuti dalam waktu kerja sebisa mungkin. Menjadwalkannya di luar jam kerja bukan prinsip yang tepat.</p>
  <p>Jadi,カンファレンス dapat dimanfaatkan sebagai kesempatan belajar danスーパービジョン untuk staf.</p>
</section>`],

  ['2014-036', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. 「おにく」と自分が聞き取れた通りに繰り返す</strong></p>
  <p>Fさん memiliki構音障害, sehingga ucapannya tidak jelas. Namun, ia sedang berusaha menyampaikan “お肉を食べたい”. Dalam situasi ini,介護職 harus membantu memastikan maksudnya tanpa membuatnya malu.</p>
  <p>Mengulangi bagian yang terdengar, seperti “おにく?”, menunjukkan bahwa介護職 berusaha memahami. Ini juga memberi kesempatan kepada Fさん untuk mengonfirmasi.</p>
  <p>Pilihan 1 salah karena menyuruh “ucapkan dengan benar” dapat menyakiti perasaan Fさん. Ia bukan tidak mau, tetapi memang sulit berbicara jelas.</p>
  <p>Pilihan 3, mengajak latihan mulut, tidak tepat sebagai respons langsung terhadap ucapan Fさん. Pertama, pahami dulu maksudnya.</p>
  <p>Pilihan 4, memberikan handuk untuk air liur, mengalihkan fokus dari pesan yang sedang ia sampaikan.</p>
  <p>Pilihan 5, menyuruh menulis semua yang ingin dikatakan, terlalu membebani dan belum tentu bisa dilakukan.</p>
  <p>Jadi, respons terbaik adalah mengulangi bagian yang tertangkap untuk確認 dengan empati.</p>
</section>`],

  ['2014-037', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 2. メニューを説明する程度の声かけにとどめる</strong></p>
  <p>Fさん memiliki嚥下障害 dan seringむせる. Saat makan, ia perlu berkonsentrasi agar tidak tersedak atau mengalami誤嚥.</p>
  <p>Karena itu, komunikasi saat makan sebaiknya dibatasi pada hal yang diperlukan, seperti menjelaskan menu atau memberi arahan sederhana.</p>
  <p>Pilihan 1 salah karena terus-menerus mengajak bicara dapat mengganggu konsentrasi makan dan meningkatkan risikoむせ.</p>
  <p>Pilihan 3 salah karena makan atau menelan dengan terburu-buru sangat berbahaya, apalagi pada orang dengan嚥下障害.</p>
  <p>Pilihan 4 salah karena menanyakan kenangan makan panjang dapat membuat Fさん berbicara saat makan, sehingga risiko誤嚥 meningkat.</p>
  <p>Pilihan 5 salah karena minum air setiap suapan tidak selalu aman. Cairan justru dapat lebih mudah masuk ke saluran napas jika fungsi menelan terganggu.</p>
  <p>Jadi, suara pendamping saat makan perlu seperlunya saja agar Fさん dapat makan dengan aman.</p>
</section>`],

  ['2014-038', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 5. 時々うなづいたりあいづちを打ちながら聴く</strong></p>
  <p>Gさん sangat lelah karena ibunya berjalan-jalan pada tengah malam dan ia tidak bisa tidur. Ia juga merasa kakaknya dan staf tidak memahami kesulitannya. Jadi, yang dibutuhkan adalah傾聴 yang terasa nyata.</p>
  <p>Cara paling mudah menunjukkan bahwa kita mendengarkan adalah mengangguk dan memberiあいづち seperti “そうだったんですね” atau “大変でしたね” pada waktu yang tepat.</p>
  <p>Pilihan 1 salah karena menyuruh Gさん duduk tetapi介護職 berdiri dapat membuat posisi tidak seimbang dan terasa tidak nyaman.</p>
  <p>Pilihan 2 salah karena mendengarkan dengan mata tertutup bisa tampak tidak memperhatikan.</p>
  <p>Pilihan 3 salah karena terlalu fokus mencatat dapat membuat lawan bicara merasa tidak didengar secara emosional.</p>
  <p>Pilihan 4 salah karena menatap lurus terus-menerus bisa terasa menekan atau mengintimidasi.</p>
  <p>Jadi, cara yang paling tepat adalah mendengarkan sambil sesekali mengangguk dan memberi respons singkat.</p>
</section>`],

  ['2014-039', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 4. 介護の大変さからくる感情に共感し，そのことを伝える</strong></p>
  <p>Gさん sedang kelelahan, kurang tidur, dan merasa tidak ada yang memahami beban介護-nya. Dalam situasi ini,介護職 perlu menunjukkan empati terhadap perasaannya.</p>
  <p>Yang tepat adalah menyampaikan bahwa perasaan marah, sedih, atau lelah itu dapat dipahami karena介護 yang dijalani memang berat.</p>
  <p>Pilihan 1, diam saja tanpa membantah, belum cukup. Mendengar memang penting, tetapi Gさん perlu merasa dipahami.</p>
  <p>Pilihan 2 salah karena ikut menyalahkan kakaknya bukan sikap profesional dan bisa memperbesar konflik keluarga.</p>
  <p>Pilihan 3 salah karena setelah mengakui usaha Gさん, menyuruhnya lebih berusaha dapat membuatnya merasa makin terbebani.</p>
  <p>Pilihan 5, menggali detail kesulitan, bisa dilakukan nanti, tetapi respons pertama yang paling tepat adalah menerima emosi dan menunjukkan共感.</p>
  <p>Jadi,介護職 perlu menyampaikan empati terhadap perasaan Gさん yang muncul karena beratnya介護.</p>
</section>`],

  ['2014-040', `<section class="kaigo-id-manual">
  <p><strong>Jawaban benar: 3. 利用者の生活歴を理解して行う</strong></p>
  <p>生活支援 harus dilakukan dengan memahami kehidupan pengguna. Setiap orang memiliki kebiasaan, ritme, nilai, dan cara hidup yang berbeda.</p>
  <p>Karena itu,介護職 perlu memahami <strong>生活歴</strong>, yaitu riwayat hidup dan kebiasaan hidup pengguna. Dukungan yang baik bukan memaksakan cara介護職, tetapi menyesuaikan dengan orang tersebut.</p>
  <p>Pilihan 1 salah karena pengalaman memang penting, tetapi pengetahuan profesional juga diperlukan. Tidak boleh hanya mengandalkan pengalaman.</p>
  <p>Pilihan 2 salah karena dukungan tidak boleh hanya fokus pada hal yang tidak bisa dilakukan. Harus juga melihat kekuatan dan kemampuan yang masih ada.</p>
  <p>Pilihan 4 salah karena tujuan生活支援 bukan selalu membuat pengguna melakukan semua sendiri. Yang penting adalah hidup sesuai kemampuan dan keinginannya dengan dukungan yang tepat.</p>
  <p>Pilihan 5 salah karena seksualitas juga bagian dari kehidupan manusia. Informasi ini tidak boleh diabaikan jika berkaitan dengan dukungan dan martabat pengguna.</p>
  <p>Jadi, sudut pandang paling tepat dalam生活支援 adalah memahami <strong>生活歴 pengguna</strong>.</p>
</section>`],
]);

let updated = 0;
for (const question of data) {
  const explanation = explanations.get(question.id);
  if (!explanation) continue;
  question.explanationHtml = explanation;
  updated += 1;
}

if (updated !== explanations.size) {
  throw new Error(`Expected ${explanations.size} updates, got ${updated}`);
}

fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`);
console.log(`Updated ${updated} explanations for 2014 batch 031-040.`);
