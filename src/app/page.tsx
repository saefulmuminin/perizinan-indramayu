import Link from "next/link";
import Image from "next/image";
import {
  Building2,
  FileCheck,
  TreePine,
  Map,
  Radio,
  ClipboardList,
  ShieldCheck,
  Users,
  Award,
  Clock,
  ArrowRight,
  CheckCircle,
} from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

const services = [
  {
    icon: Building2,
    title: "Izin Sebelum Pembangunan",
    desc: "Pengurusan IPPR, IMB, IMP, dan semua perizinan yang diperlukan sebelum memulai konstruksi bangunan.",
    slug: "izin-sebelum-pembangunan",
  },
  {
    icon: FileCheck,
    title: "Izin Pendukung IMB",
    desc: "Dokumen dan sertifikasi pendukung IMB termasuk rekomendasi teknis dan persetujuan bangunan gedung.",
    slug: "izin-pendukung-imb",
  },
  {
    icon: ClipboardList,
    title: "Izin Pasca Pembangunan",
    desc: "Pengurusan SLF, BAST, DIRWAS, dan berbagai izin operasional setelah bangunan selesai dibangun.",
    slug: "izin-pasca-pembangunan",
  },
  {
    icon: TreePine,
    title: "Izin Lingkungan",
    desc: "UKL-UPL, AMDAL, dan izin lingkungan untuk memastikan kegiatan usaha dan pembangunan ramah lingkungan.",
    slug: "izin-lingkungan",
  },
  {
    icon: Map,
    title: "Izin Tata Ruang",
    desc: "Kesesuaian kegiatan pemanfaatan ruang (KKPR), izin lokasi, dan perizinan penataan ruang lainnya.",
    slug: "izin-tata-ruang",
  },
  {
    icon: Radio,
    title: "Izin Menara dan Reklame",
    desc: "IMB menara telekomunikasi, izin reklame, dan perizinan konstruksi tower atau papan reklame.",
    slug: "izin-menara-reklame",
  },
];

const stats = [
  { value: "500+", label: "Proyek Selesai" },
  { value: "10+", label: "Tahun Pengalaman" },
  { value: "300+", label: "Klien Puas" },
  { value: "98%", label: "Tingkat Keberhasilan" },
];

const whyUs = [
  {
    icon: Award,
    title: "Berpengalaman",
    desc: "Tenaga Ahli kami telah berpengalaman mengurus perizinan bangunan sejak tahun 2011.",
    desc2:
      "Mulai dari izin bangunan rumah tinggal sampai dengan izin bangunan High-Rise yang kompleks.",
  },
  {
    icon: Users,
    title: "Dipercaya Klien",
    desc: "Kami bersyukur telah membantu developer besar dan menyelesaikan perizinan properti mereka.",
    desc2:
      "Sehingga konsep amanah yang kami jaga, dapat membawa kepercayaan bagi masyarakat dan pelaku usaha.",
  },
  {
    icon: ShieldCheck,
    title: "Garansi Pasti Beres",
    desc: "Selama owner tidak melanggar peraturan perizinan, maka kami garansi perizinan Anda pasti beres,",
    desc2:
      "diterbitkan oleh DPM PTSP maupun Lembaga Pemerintah lainnya yang berwenang menerbitkan perizinan.",
  },
  {
    icon: Clock,
    title: "Terencana & Strategis",
    desc: "Kami membantu Anda menyusun timeline perizinan sehingga tahu kapan start penjualan, kapan start konstruksi.",
    desc2:
      "Bahkan kami memberikan strategi perizinan agar properti Anda lebih profitable.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* HERO */}
      <section className="relative w-full min-h-[680px] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src="/bg-gedung.png"
            alt="Background Gedung"
            fill
            className="object-cover object-center"
            priority
          />
        </div>
        <div className="absolute inset-0 z-10 bg-linear-to-r from-white/80 via-white/50 to-transparent" />
        {/* Profile image – absolutely positioned to the bottom-right edge */}
        <div className="absolute bottom-0 right-0 z-20 hidden md:block">
          <ScrollReveal direction="left">
            <Image
              src="/profile.svg"
              alt="Profile"
              width={900}
              height={1160}
              className="object-contain object-bottom drop-shadow-2xl"
              priority
            />
          </ScrollReveal>
        </div>
        <div className="relative z-30 max-w-7xl mx-auto px-6 w-full">
          <ScrollReveal direction="right" className="max-w-xl py-20">
            <p className="text-[#0d1b3e] text-xl md:text-2xl font-normal uppercase tracking-wide mb-2">
              JASA PERIZINAN BANGUNAN
            </p>
            <h1 className="text-[#0d1b3e] text-4xl md:text-5xl lg:text-6xl font-extrabold uppercase leading-tight mb-4">
              IPPR, IMB, IMP,&nbsp;DIRWAS,
              <br />
              BAST, SLF dll.
            </h1>
            <p className="text-[#0d1b3e] text-base md:text-lg font-medium uppercase tracking-widest mb-8">
              DI INDRAMAYU DAN SEKITARNYA
            </p>
            <Link
              href="/hubungi-kami"
              className="inline-block border-2 border-[#0d1b3e] text-[#0d1b3e] bg-white/80 hover:bg-[#0d1b3e] hover:text-white px-8 py-3 rounded-full font-semibold uppercase tracking-widest text-sm transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl"
            >
              KONSULTASI DENGAN KAMI
            </Link>
          </ScrollReveal>
        </div>
      </section>

      <section className="bg-[#0d1b3e] text-white py-10">
        <ScrollReveal direction="up">
          <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {stats.map((stat) => (
              <div key={stat.label}>
                <div className="text-3xl md:text-4xl font-bold text-[#f59e0b]">
                  {stat.value}
                </div>
                <div className="text-gray-300 text-sm mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* Tentang Kami */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <ScrollReveal direction="left">
              <p className="text-[#f59e0b] font-semibold text-sm uppercase tracking-wider mb-2">
                Tentang Kami
              </p>
              <h2 className="text-2xl md:text-3xl font-bold text-[#0d1b3e] leading-snug mb-5">
                Konsultan Jasa Perizinan Bangunan Gedung SLF &amp; IMB Indramayu
              </h2>
              <p className="text-gray-600 text-sm leading-relaxed mb-4">
                Kami adalah konsultan jasa perizinan khusus bangunan, yang
                membantu developer / kontraktor / konsultan / masyarakat umum
                untuk menyelesaikan masalah izin bangunannya atau untuk
                mendapatkan izin yang terkait dengan legalitas bangunannya
                (misal IMB Indramayu), dengan tetap berpegang pada prinsip
                aturan yang ditetapkan oleh Pemda setempat.
              </p>
              <p className="text-gray-600 text-sm leading-relaxed mb-6">
                Spesialisasi kami meliputi IPPR, IMP, DIRWAS, BAST, Sertifikat
                Laik Fungsi (SLF) dan Perizinan Bangunan Gedung (PBG) atau yang
                lebih dikenal dengan Izin Mendirikan Bangunan (IMB) di Indramayu
                pada khususnya, dan sekitarnya pada umumnya.
              </p>
              <Link
                href="/tentang-kami"
                className="inline-flex items-center gap-2 bg-[#0d1b3e] text-white px-6 py-3 rounded-lg font-semibold hover:bg-[#273272] transition-colors text-sm"
              >
                Selengkapnya <ArrowRight size={16} />
              </Link>
            </ScrollReveal>
            <ScrollReveal
              direction="right"
              delay={100}
              className="grid grid-cols-2 gap-4"
            >
              {[
                {
                  value: "10+",
                  label: "Tahun Pengalaman",
                  sub: "Berpengalaman di bidang perizinan bangunan",
                },
                {
                  value: "500+",
                  label: "Proyek Selesai",
                  sub: "Dari berbagai sektor properti & usaha",
                },
                {
                  value: "300+",
                  label: "Klien Puas",
                  sub: "Dipercaya developer & kontraktor",
                },
                {
                  value: "98%",
                  label: "Tingkat Keberhasilan",
                  sub: "Dokumen terbit tepat waktu",
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="bg-[#0d1b3e] rounded-xl p-6 text-white h-full"
                >
                  <div className="text-3xl font-bold text-[#f59e0b] mb-1">
                    {item.value}
                  </div>
                  <div className="font-semibold text-sm mb-1">{item.label}</div>
                  <div className="text-gray-400 text-xs leading-relaxed">
                    {item.sub}
                  </div>
                </div>
              ))}
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <ScrollReveal direction="up">
            <div className="text-center mb-12">
              <p className="text-[#f59e0b] font-semibold text-sm uppercase tracking-wider mb-2">
                Apa yang Kami Tawarkan
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-[#0d1b3e]">
                Layanan Kami
              </h2>
              <p className="text-gray-500 mt-3 max-w-2xl mx-auto">
                Kami menyediakan berbagai layanan perizinan lengkap untuk
                kebutuhan bangunan dan usaha Anda di Indramayu.
              </p>
            </div>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={100}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((service) => {
                const Icon = service.icon;
                return (
                  <div
                    key={service.slug}
                    className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 card-hover h-full"
                  >
                    <div className="w-12 h-12 bg-blue-50 rounded-lg flex items-center justify-center mb-4">
                      <Icon size={24} className="text-[#0d1b3e]" />
                    </div>
                    <h3 className="font-bold text-[#0d1b3e] text-lg mb-2">
                      {service.title}
                    </h3>
                    <p className="text-gray-500 text-sm leading-relaxed mb-4">
                      {service.desc}
                    </p>
                    <Link
                      href={`/layanan-kami#${service.slug}`}
                      className="text-[#f59e0b] text-sm font-medium hover:text-[#0d1b3e] flex items-center gap-1 transition-colors"
                    >
                      Selengkapnya <ArrowRight size={14} />
                    </Link>
                  </div>
                );
              })}
            </div>
            <div className="text-center mt-10">
              <Link
                href="/layanan-kami"
                className="bg-[#0d1b3e] text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#273272] transition-colors inline-flex items-center gap-2"
              >
                Semua Layanan <ArrowRight size={18} />
              </Link>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <ScrollReveal direction="up">
            <div className="text-center mb-12">
              <p className="text-[#f59e0b] font-semibold text-sm uppercase tracking-wider mb-2">
                Keunggulan Kami
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-[#0d1b3e]">
                Mengapa Memilih Kami?
              </h2>
            </div>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={100}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {whyUs.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="text-center p-6 rounded-xl border border-gray-100 card-hover h-full"
                  >
                    <div className="w-16 h-16 bg-[#0d1b3e] rounded-full flex items-center justify-center mx-auto mb-4">
                      <Icon size={28} className="text-white" />
                    </div>
                    <h3 className="font-bold text-[#0d1b3e] text-lg mb-3">
                      {item.title}
                    </h3>
                    <p className="text-gray-500 text-sm leading-relaxed mb-2">
                      {item.desc}
                    </p>
                    <p className="text-gray-500 text-sm leading-relaxed">
                      {item.desc2}
                    </p>
                  </div>
                );
              })}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Process Steps */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <ScrollReveal direction="up">
            <div className="text-center mb-12">
              <p className="text-[#f59e0b] font-semibold text-sm uppercase tracking-wider mb-2">
                Cara Kerja Kami
              </p>
              <h2 className="text-3xl md:text-4xl font-bold text-[#0d1b3e]">
                Proses yang Mudah
              </h2>
            </div>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={100}>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              {[
                {
                  step: "01",
                  title: "Konsultasi",
                  desc: "Hubungi kami untuk konsultasi awal gratis mengenai kebutuhan perizinan Anda.",
                },
                {
                  step: "02",
                  title: "Analisis Dokumen",
                  desc: "Tim kami menganalisis dokumen dan menentukan jenis izin yang diperlukan.",
                },
                {
                  step: "03",
                  title: "Pengurusan",
                  desc: "Kami mengurus semua proses administrasi dan pengajuan kepada instansi terkait.",
                },
                {
                  step: "04",
                  title: "Selesai",
                  desc: "Izin diterbitkan dan diserahkan kepada Anda dengan tepat waktu dan terjamin.",
                },
              ].map((s) => (
                <div key={s.step} className="text-center">
                  <div className="w-16 h-16 bg-[#0d1b3e] text-white rounded-full flex items-center justify-center mx-auto mb-4 text-xl font-bold">
                    {s.step}
                  </div>
                  <h3 className="font-bold text-[#0d1b3e] text-lg mb-2">
                    {s.title}
                  </h3>
                  <p className="text-gray-500 text-sm">{s.desc}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 bg-[#0d1b3e] text-white text-center">
        <ScrollReveal direction="zoom">
          <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Butuh Bantuan Perizinan?
            </h2>
            <p className="text-gray-300 text-lg mb-8">
              Konsultasikan kebutuhan perizinan Anda sekarang. Tim ahli kami
              siap membantu.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/hubungi-kami"
                className="bg-[#f59e0b] text-[#0d1b3e] px-8 py-3 rounded-lg font-bold hover:bg-yellow-400 transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg"
              >
                Hubungi Kami Sekarang
              </Link>
              <Link
                href="/layanan-kami"
                className="border border-white/50 text-white px-8 py-3 rounded-lg font-semibold hover:bg-white/10 transition-all duration-300 hover:scale-105 active:scale-95"
              >
                Pelajari Layanan
              </Link>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* Benefits + Quick Form */}
      <section className="py-16 bg-[#0d1b3e] text-white">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
          <ScrollReveal direction="left">
            <p className="text-[#f59e0b] font-semibold text-sm uppercase tracking-wider mb-2">
              Keuntungan Kami
            </p>
            <h2 className="text-3xl font-bold mb-6">
              Yang Anda Dapatkan Bersama Kami
            </h2>
            <ul className="space-y-3">
              {[
                "Konsultasi awal gratis tanpa biaya",
                "Tim berpengalaman dan profesional",
                "Pengurusan dokumen lengkap dari A-Z",
                "Update progress secara berkala",
                "Jaminan legalitas dokumen",
                "Biaya transparan tanpa biaya tersembunyi",
                "Layanan purna jual dan garansi",
                "Jaringan luas ke instansi pemerintah",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-3 text-gray-200"
                >
                  <CheckCircle size={18} className="text-green-400 shrink-0" />
                  {item}
                </li>
              ))}
            </ul>
          </ScrollReveal>
          <ScrollReveal direction="right" delay={100}>
            <div className="bg-[#273272] rounded-2xl p-8">
              <h3 className="text-xl font-bold mb-6 text-center">
                Konsultasi Gratis Sekarang
              </h3>
              <form className="space-y-4">
                <input
                  type="text"
                  placeholder="Nama Lengkap"
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-[#f59e0b]"
                />
                <input
                  type="tel"
                  placeholder="Nomor Telepon / WhatsApp"
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-[#f59e0b]"
                />
                <select className="w-full bg-[#273272] border border-white/20 rounded-lg px-4 py-3 text-gray-300 focus:outline-none focus:border-[#f59e0b]">
                  <option value="">Pilih Jenis Layanan</option>
                  <option>Izin Sebelum Pembangunan</option>
                  <option>Izin Pendukung IMB</option>
                  <option>Izin Pasca Pembangunan</option>
                  <option>Izin Lingkungan</option>
                  <option>Izin Tata Ruang</option>
                  <option>Izin Menara dan Reklame</option>
                </select>
                <textarea
                  placeholder="Ceritakan kebutuhan perizinan Anda..."
                  rows={3}
                  className="w-full bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-[#f59e0b] resize-none"
                />
                <a
                  href="https://wa.me/6281234567890"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-[#25d366] text-white font-bold py-3 rounded-lg hover:bg-[#1ebe5d] transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2 shadow-md"
                >
                  <svg
                    width="20"
                    height="20"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                  </svg>
                  Konsultasi via WhatsApp
                </a>
              </form>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
