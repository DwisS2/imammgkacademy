'use client';

import Link from 'next/link';
import { motion, type Variants } from 'framer-motion';
import { 
  AcademicCapIcon, 
  BookOpenIcon, 
  ChatBubbleLeftRightIcon, 
  GlobeAltIcon,
  StarIcon,
  UserGroupIcon,
  CheckCircleIcon,
  ArrowRightIcon
} from '@heroicons/react/24/outline';

const landingEasing: [number, number, number, number] = [0.22, 1, 0.36, 1];

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.1, ease: landingEasing },
  }),
};

const stagger: Variants = {
  visible: { transition: { staggerChildren: 0.1 } },
};

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#FAFAF8]">
      {/* ==================== SECTION 1: HERO ==================== */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        {/* Background image with overlay */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=1920&q=80"
            alt="Japanese temple"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#111827]/90 via-[#111827]/70 to-transparent" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-12 py-20">
          <motion.div
            initial="hidden"
            animate="visible"
            variants={stagger}
            className="max-w-2xl"
          >
            <motion.div
              variants={fadeInUp}
              custom={0}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#F97316]/20 border border-[#F97316]/30 mb-8"
            >
              <span className="w-2 h-2 rounded-full bg-[#F97316] animate-pulse" />
              <span className="text-sm font-medium text-[#FBBF24] tracking-wide uppercase">
                Pendaftaran Dibuka
              </span>
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              custom={1}
              className="text-5xl md:text-7xl lg:text-8xl font-extrabold text-white leading-[0.95] tracking-tight mb-6"
            >
              Kuasai
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F97316] to-[#FBBF24]">
                Bahasa Jepang
              </span>
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              custom={2}
              className="text-lg md:text-xl text-gray-300 max-w-lg mb-10 leading-relaxed"
            >
              Belajar bahasa Jepang dari nol hingga JLPT N1 dengan metode terstruktur, 
              tutor berpengalaman, dan komunitas yang suportif.
            </motion.p>

            <motion.div variants={fadeInUp} custom={3} className="flex flex-wrap gap-4">
              <Link
                href="/register"
                className="group inline-flex items-center gap-3 px-8 py-4 bg-[#F97316] hover:bg-[#EA580C] text-white font-semibold rounded-2xl transition-all duration-300 shadow-lg shadow-[#F97316]/25 hover:shadow-xl hover:shadow-[#F97316]/30 hover:-translate-y-0.5"
              >
                Mulai Belajar
                <ArrowRightIcon className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link
                href="#levels"
                className="inline-flex items-center gap-3 px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-2xl backdrop-blur-sm border border-white/20 transition-all duration-300"
              >
                Lihat Kurikulum
              </Link>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              custom={4}
              className="flex items-center gap-8 mt-12 pt-8 border-t border-white/10"
            >
              {[
                { value: '5,000+', label: 'Siswa Aktif' },
                { value: '98%', label: 'Tingkat Kelulusan' },
                { value: 'N5–N1', label: 'Semua Level' },
              ].map((stat) => (
                <div key={stat.label}>
                  <div className="text-2xl font-bold text-white">{stat.value}</div>
                  <div className="text-sm text-gray-400">{stat.label}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ==================== SECTION 2: WHY LEARN JAPANESE ==================== */}
      <section className="py-28 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={stagger}
            className="text-center mb-20"
          >
            <motion.span
              variants={fadeInUp}
              custom={0}
              className="text-sm font-semibold text-[#F97316] tracking-widest uppercase"
            >
              Mengapa Bahasa Jepang?
            </motion.span>
            <motion.h2
              variants={fadeInUp}
              custom={1}
              className="mt-4 text-4xl md:text-5xl font-extrabold text-[#111827] tracking-tight"
            >
              Buka Peluang Tanpa Batas
            </motion.h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid md:grid-cols-3 gap-8"
          >
            {[
              {
                icon: GlobeAltIcon,
                title: 'Karier Global',
                desc: 'Perusahaan Jepang di Indonesia terus berkembang. Kemampuan bahasa Jepang membuka pintu ke karier bergengsi di berbagai industri.',
              },
              {
                icon: AcademicCapIcon,
                title: 'Studi ke Jepang',
                desc: 'Raih beasiswa MEXT atau masuk universitas top Jepang dengan sertifikat JLPT yang diakui secara internasional.',
              },
              {
                icon: ChatBubbleLeftRightIcon,
                title: 'Budaya & Komunitas',
                desc: 'Nikmati anime, manga, dan budaya Jepang dalam bahasa aslinya. Terhubung dengan komunitas penggemar di seluruh dunia.',
              },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                variants={fadeInUp}
                custom={i}
                className="group relative p-8 rounded-3xl bg-white border border-gray-100 hover:border-[#F97316]/20 transition-all duration-500 hover:shadow-xl hover:shadow-[#F97316]/5 hover:-translate-y-1"
              >
                <div className="w-14 h-14 rounded-2xl bg-[#F97316]/10 flex items-center justify-center mb-6 group-hover:bg-[#F97316]/20 transition-colors">
                  <item.icon className="w-7 h-7 text-[#F97316]" />
                </div>
                <h3 className="text-xl font-bold text-[#111827] mb-3">{item.title}</h3>
                <p className="text-gray-500 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ==================== SECTION 3: COURSE LEVELS ==================== */}
      <section id="levels" className="py-28 px-6 lg:px-12 bg-[#111827]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={stagger}
            className="mb-20"
          >
            <motion.span
              variants={fadeInUp}
              custom={0}
              className="text-sm font-semibold text-[#F97316] tracking-widest uppercase"
            >
              Kurikulum
            </motion.span>
            <motion.h2
              variants={fadeInUp}
              custom={1}
              className="mt-4 text-4xl md:text-5xl font-extrabold text-white tracking-tight"
            >
              Dari Pemula Hingga Mahir
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              custom={2}
              className="mt-4 text-gray-400 max-w-xl text-lg"
            >
              Kurikulum terstruktur mengikuti standar JLPT dengan materi yang teruji dan efektif.
            </motion.p>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid md:grid-cols-5 gap-4"
          >
            {[
              { level: 'N5', title: 'Pemula', desc: 'Hiragana, Katakana, kosakata dasar', weeks: '12 minggu' },
              { level: 'N4', title: 'Dasar', desc: 'Kanji dasar, tata bahasa sederhana', weeks: '12 minggu' },
              { level: 'N3', title: 'Menengah', desc: ' percakapan, membaca teks pendek', weeks: '16 minggu' },
              { level: 'N2', title: 'Lanjutan', desc: 'Bahasa formal, artikel berita', weeks: '16 minggu' },
              { level: 'N1', title: 'Mahir', desc: 'Pemahaman mendalam, akademik', weeks: '20 minggu' },
            ].map((item, i) => (
              <motion.div
                key={item.level}
                variants={fadeInUp}
                custom={i}
                className="group relative p-6 rounded-3xl bg-white/5 border border-white/10 hover:border-[#F97316]/50 hover:bg-white/10 transition-all duration-500"
              >
                <div className="text-5xl font-black text-[#F97316]/20 group-hover:text-[#F97316]/40 transition-colors mb-4">
                  {item.level}
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                <p className="text-sm text-gray-400 mb-4">{item.desc}</p>
                <span className="text-xs font-medium text-[#FBBF24]">{item.weeks}</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ==================== SECTION 4: WHAT YOU'LL LEARN ==================== */}
      <section className="py-28 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={stagger}
            >
              <motion.span
                variants={fadeInUp}
                custom={0}
                className="text-sm font-semibold text-[#F97316] tracking-widest uppercase"
              >
                Metode Belajar
              </motion.span>
              <motion.h2
                variants={fadeInUp}
                custom={1}
                className="mt-4 text-4xl md:text-5xl font-extrabold text-[#111827] tracking-tight"
              >
                Empat Keterampilan,
                <br />
                Satu Kurikulum
              </motion.h2>
              <motion.p
                variants={fadeInUp}
                custom={2}
                className="mt-6 text-gray-500 text-lg leading-relaxed"
              >
                Setiap level mencakup empat keterampilan utama bahasa Jepang 
                dengan pendekatan yang seimbang dan terintegrasi.
              </motion.p>

              <motion.div variants={fadeInUp} custom={3} className="mt-10 space-y-6">
                {[
                  { icon: '📖', title: 'Membaca (読解)', desc: 'Pemahaman bacaan dari teks sederhana hingga artikel kompleks' },
                  { icon: '✍️', title: 'Menulis (作文)', desc: 'Menulis esai, email, dan dokumen dalam bahasa Jepang' },
                  { icon: '🎧', title: 'Mendengarkan (聴解)', desc: 'Memahami percakapan, berita, dan ceramah' },
                  { icon: '💬', title: 'Berbicara (会話)', desc: 'Percakapan sehari-hari hingga presentasi formal' },
                ].map((skill) => (
                  <div key={skill.title} className="flex gap-4">
                    <span className="text-2xl">{skill.icon}</span>
                    <div>
                      <h4 className="font-bold text-[#111827]">{skill.title}</h4>
                      <p className="text-sm text-gray-500">{skill.desc}</p>
                    </div>
                  </div>
                ))}
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <img
                src="https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=800&q=80"
                alt="Japanese study materials"
                className="rounded-3xl shadow-2xl shadow-gray-200"
              />
              <div className="absolute -bottom-6 -left-6 bg-[#F97316] text-white p-6 rounded-2xl shadow-lg shadow-[#F97316]/25">
                <div className="text-3xl font-bold">95%</div>
                <div className="text-sm opacity-90">Tingkat Kelulusan JLPT</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ==================== SECTION 5: TEACHING APPROACH ==================== */}
      <section className="py-28 px-6 lg:px-12 bg-[#F9FAFB]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={stagger}
            className="text-center mb-20"
          >
            <motion.span
              variants={fadeInUp}
              custom={0}
              className="text-sm font-semibold text-[#F97316] tracking-widest uppercase"
            >
              Keunggulan Kami
            </motion.span>
            <motion.h2
              variants={fadeInUp}
              custom={1}
              className="mt-4 text-4xl md:text-5xl font-extrabold text-[#111827] tracking-tight"
            >
              Belajar dengan Cara yang Tepat
            </motion.h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {[
              { icon: UserGroupIcon, title: 'Kelas Kecil', desc: 'Maksimal 8 siswa per kelas untuk perhatian personal' },
              { icon: BookOpenIcon, title: 'Materi Terstruktur', desc: 'Kurikulum mengikuti standar JLPT terbaru' },
              { icon: StarIcon, title: 'Tutor Native', desc: 'Belajar langsung dari penutur asli bahasa Jepang' },
              { icon: CheckCircleIcon, title: 'Sertifikat', desc: 'Sertifikat kelulusan yang diakui' },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                variants={fadeInUp}
                custom={i}
                className="text-center p-8 rounded-3xl bg-white hover:shadow-lg transition-all duration-300"
              >
                <div className="w-16 h-16 mx-auto rounded-2xl bg-[#F97316]/10 flex items-center justify-center mb-6">
                  <item.icon className="w-8 h-8 text-[#F97316]" />
                </div>
                <h3 className="text-lg font-bold text-[#111827] mb-2">{item.title}</h3>
                <p className="text-sm text-gray-500">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ==================== SECTION 6: TESTIMONIALS ==================== */}
      <section className="py-28 px-6 lg:px-12">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={stagger}
            className="text-center mb-20"
          >
            <motion.span
              variants={fadeInUp}
              custom={0}
              className="text-sm font-semibold text-[#F97316] tracking-widest uppercase"
            >
              Testimoni
            </motion.span>
            <motion.h2
              variants={fadeInUp}
              custom={1}
              className="mt-4 text-4xl md:text-5xl font-extrabold text-[#111827] tracking-tight"
            >
              Kisah Sukses Siswa Kami
            </motion.h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid md:grid-cols-3 gap-8"
          >
            {[
              {
                name: 'Rina Wijaya',
                role: 'Lulus JLPT N2',
                text: 'Dalam 8 bulan, saya berhasil lulus JLPT N2. Metodenya sangat terstruktur dan tutor sangat sabar menjelaskan.',
                avatar: 'RW',
              },
              {
                name: 'Budi Santoso',
                role: 'Bekerja di Perusahaan Jepang',
                text: 'Berkat kursus ini, saya berhasil mendapatkan pekerjaan di perusahaan Jepang. Kemampuan bahasa Jepang sangat dihargai.',
                avatar: 'BS',
              },
              {
                name: 'Dewi Lestari',
                role: 'Penerima Beasiswa MEXT',
                text: 'Saya mendapat beasiswa MEXT untuk studi S2 di Jepang. Persiapan JLPT di sini sangat membantu.',
                avatar: 'DL',
              },
            ].map((item, i) => (
              <motion.div
                key={item.name}
                variants={fadeInUp}
                custom={i}
                className="relative p-8 rounded-3xl bg-white border border-gray-100 hover:border-[#F97316]/20 transition-all duration-300 hover:shadow-lg"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-full bg-[#F97316] text-white flex items-center justify-center font-bold">
                    {item.avatar}
                  </div>
                  <div>
                    <div className="font-bold text-[#111827]">{item.name}</div>
                    <div className="text-sm text-[#F97316]">{item.role}</div>
                  </div>
                </div>
                <p className="text-gray-500 leading-relaxed">{'"'}{item.text}{'"'}</p>
                <div className="flex gap-1 mt-4">
                  {[...Array(5)].map((_, j) => (
                    <StarIcon key={j} className="w-4 h-4 fill-[#FBBF24] text-[#FBBF24]" />
                  ))}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ==================== SECTION 7: PRICING ==================== */}
      <section className="py-28 px-6 lg:px-12 bg-[#111827]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={stagger}
            className="text-center mb-20"
          >
            <motion.span
              variants={fadeInUp}
              custom={0}
              className="text-sm font-semibold text-[#F97316] tracking-widest uppercase"
            >
              Harga
            </motion.span>
            <motion.h2
              variants={fadeInUp}
              custom={1}
              className="mt-4 text-4xl md:text-5xl font-extrabold text-white tracking-tight"
            >
              Investasi untuk Masa Depan
            </motion.h2>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
            className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto"
          >
            {[
              {
                name: 'Dasar',
                price: 'Rp 1.500.000',
                period: '/level',
                features: ['Akses materi online', 'Video pembelajaran', 'Kuis interaktif', 'Forum komunitas'],
                popular: false,
              },
              {
                name: 'Premium',
                price: 'Rp 3.500.000',
                period: '/level',
                features: ['Semua fitur Dasar', 'Kelas live 2x/minggu', 'Tutor personal', 'Latihan soal JLPT', 'Sertifikat'],
                popular: true,
              },
              {
                name: 'Intensif',
                price: 'Rp 5.500.000',
                period: '/level',
                features: ['Semua fitur Premium', 'Kelas setiap hari', 'Native speaker', 'Garansi kelulusan', 'Konsultasi karier'],
                popular: false,
              },
            ].map((plan, i) => (
              <motion.div
                key={plan.name}
                variants={fadeInUp}
                custom={i}
                className={`relative p-8 rounded-3xl border transition-all duration-300 ${
                  plan.popular
                    ? 'bg-white border-[#F97316] scale-105 shadow-xl shadow-[#F97316]/10'
                    : 'bg-white/5 border-white/10 hover:border-white/20'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-[#F97316] text-white text-sm font-semibold rounded-full">
                    Populer
                  </div>
                )}
                <h3 className={`text-xl font-bold mb-2 ${plan.popular ? 'text-[#111827]' : 'text-white'}`}>
                  {plan.name}
                </h3>
                <div className="mb-6">
                  <span className={`text-4xl font-extrabold ${plan.popular ? 'text-[#111827]' : 'text-white'}`}>
                    {plan.price}
                  </span>
                  <span className={plan.popular ? 'text-gray-500' : 'text-gray-400'}>{plan.period}</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-center gap-3">
                      <CheckCircleIcon className={`w-5 h-5 ${plan.popular ? 'text-[#F97316]' : 'text-[#F97316]/60'}`} />
                      <span className={plan.popular ? 'text-gray-600' : 'text-gray-300'}>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href="/register"
                  className={`block w-full text-center py-3 rounded-xl font-semibold transition-all duration-300 ${
                    plan.popular
                      ? 'bg-[#F97316] hover:bg-[#EA580C] text-white shadow-lg shadow-[#F97316]/25'
                      : 'bg-white/10 hover:bg-white/20 text-white'
                  }`}
                >
                  Pilih Paket
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ==================== SECTION 8: FINAL CTA ==================== */}
      <section className="relative py-32 px-6 lg:px-12 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1480796927426-f609979314bd?w=1920&q=80"
            alt="Tokyo cityscape"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#111827]/95 to-[#111827]/80" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto text-center">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={stagger}
          >
            <motion.h2
              variants={fadeInUp}
              custom={0}
              className="text-4xl md:text-6xl font-extrabold text-white tracking-tight mb-6"
            >
              Siap Memulai
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F97316] to-[#FBBF24]">
                Perjalanan Bahasa Jepangmu?
              </span>
            </motion.h2>
            <motion.p
              variants={fadeInUp}
              custom={1}
              className="text-lg text-gray-300 max-w-2xl mx-auto mb-10"
            >
              Bergabung dengan ribuan siswa yang telah berhasil menguasai bahasa Jepang. 
              Pendaftaran untuk batch baru telah dibuka.
            </motion.p>
            <motion.div variants={fadeInUp} custom={2}>
              <Link
                href="/register"
                className="group inline-flex items-center gap-3 px-10 py-5 bg-[#F97316] hover:bg-[#EA580C] text-white font-bold text-lg rounded-2xl transition-all duration-300 shadow-xl shadow-[#F97316]/30 hover:shadow-2xl hover:shadow-[#F97316]/40 hover:-translate-y-1"
              >
                Daftar Sekarang
                <ArrowRightIcon className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
