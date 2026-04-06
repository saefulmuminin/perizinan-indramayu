import Link from "next/link";
import { Building2, FileCheck, ClipboardList, TreePine, Map, Radio, CheckCircle, ArrowRight } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata = {
  title: "Layanan Kami - Perizinan Indramayu",
  description: "Layanan perizinan lengkap: IMB, SLF, izin lingkungan, izin tata ruang, dan lebih banyak lagi di Indramayu.",
};

const services = [
  {
    id: "izin-sebelum-pembangunan", icon: Building2, title: "Izin Sebelum Pembangunan",
    desc: "Pengurusan semua perizinan yang diperlukan sebelum memulai konstruksi bangunan.",
    details: ["Izin Prinsip Pembangunan (IPPR)", "Izin Mendirikan Bangunan (IMB)", "Izin Mendirikan Prasarana (IMP)", "Persetujuan Bangunan Gedung (PBG)", "Kesesuaian Kegiatan Pemanfaatan Ruang (KKPR)", "Rekomendasi Teknis Bangunan"],
  },
  {
    id: "izin-pendukung-imb", icon: FileCheck, title: "Izin Pendukung IMB",
    desc: "Dokumen dan sertifikasi pendukung yang diperlukan untuk kelengkapan IMB.",
    details: ["Sertifikat Laik Fungsi (SLF)", "Sertifikat Keandalan Bangunan", "Rekomendasi BPBD (Bencana)", "Rekomendasi PLN", "Rekomendasi PDAM", "Analisis Dampak Lalu Lintas (ANDALALIN)"],
  },
  {
    id: "izin-pasca-pembangunan", icon: ClipboardList, title: "Izin Pasca Pembangunan",
    desc: "Pengurusan berbagai izin operasional setelah bangunan selesai dibangun.",
    details: ["Sertifikat Laik Fungsi (SLF)", "Berita Acara Serah Terima (BAST)", "Direktorat Waspadai (DIRWAS)", "Izin Operasional Bangunan", "Sertifikat Keamanan Bangunan", "Perpanjangan SLF"],
  },
  {
    id: "izin-lingkungan", icon: TreePine, title: "Izin Lingkungan",
    desc: "Pengurusan dokumen lingkungan untuk kegiatan usaha dan pembangunan.",
    details: ["Analisis Mengenai Dampak Lingkungan (AMDAL)", "Upaya Pengelolaan Lingkungan (UKL)", "Upaya Pemantauan Lingkungan (UPL)", "Surat Pernyataan Kesanggupan Pengelolaan (SPPL)", "Persetujuan Lingkungan", "Izin Pembuangan Limbah"],
  },
  {
    id: "izin-tata-ruang", icon: Map, title: "Izin Tata Ruang",
    desc: "Pengurusan perizinan terkait pemanfaatan dan penataan ruang.",
    details: ["Kesesuaian Kegiatan Pemanfaatan Ruang (KKPR)", "Izin Lokasi", "Izin Peruntukan Penggunaan Tanah (IPPT)", "Rekomendasi Tata Ruang", "Perubahan Fungsi Lahan", "Sertifikasi Tata Ruang"],
  },
  {
    id: "izin-menara-reklame", icon: Radio, title: "Izin Menara dan Reklame",
    desc: "Pengurusan IMB menara telekomunikasi, reklame, dan konstruksi tower.",
    details: ["IMB Menara Telekomunikasi", "Izin Reklame / Billboard", "Izin Menara BTS", "Perpanjangan Izin Menara", "Izin Papan Nama Usaha", "Sertifikasi Keamanan Menara"],
  },
];

export default function LayananKamiPage() {
  return (
    <>
      {/* Page Header */}
      <section className="hero-gradient text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-blue-300 text-sm font-medium mb-2">Beranda / Layanan Kami</p>
          <h1 className="text-4xl md:text-5xl font-bold">Layanan Kami</h1>
          <p className="text-gray-300 mt-3 text-lg max-w-2xl">
            Kami menyediakan layanan perizinan lengkap dan profesional untuk semua kebutuhan bangunan dan usaha Anda di Indramayu.
          </p>
        </div>
      </section>

      <section className="py-16 bg-gray-50">
        <ScrollReveal direction="up" delay={100} className="max-w-7xl mx-auto px-4 space-y-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            const isEven = index % 2 === 0;
            return (
              <div key={service.id} id={service.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <div className={`grid md:grid-cols-2 ${isEven ? "" : "md:[&>*:first-child]:order-last"}`}>
                  <div className="p-8 md:p-10">
                    <div className="w-14 h-14 bg-blue-50 rounded-xl flex items-center justify-center mb-6">
                      <Icon size={28} className="text-[#001a57]" />
                    </div>
                    <h2 className="text-2xl font-bold text-[#001a57] mb-3">{service.title}</h2>
                    <p className="text-gray-500 mb-6 leading-relaxed">{service.desc}</p>
                    <ul className="space-y-2">
                      {service.details.map((detail) => (
                        <li key={detail} className="flex items-center gap-3 text-gray-600 text-sm">
                          <CheckCircle size={16} className="text-green-500 shrink-0" />{detail}
                        </li>
                      ))}
                    </ul>
                    <Link href="/hubungi-kami" className="mt-6 inline-flex items-center gap-2 bg-[#001a57] text-white px-6 py-2.5 rounded-lg text-sm font-semibold hover:bg-[#273272] transition-all duration-300 hover:scale-105 active:scale-95 shadow-md">
                      Konsultasi Sekarang <ArrowRight size={16} />
                    </Link>
                  </div>
                  <div className="bg-linear-to-br from-[#001a57] to-[#313d85] flex items-center justify-center min-h-48 md:min-h-full p-12">
                    <Icon size={80} className="text-white/20" />
                  </div>
                </div>
              </div>
            );
          })}
        </ScrollReveal>
      </section>

      {/* CTA */}
      <section className="py-16 bg-[#001a57] text-white text-center">
        <ScrollReveal direction="zoom">
          <div className="max-w-3xl mx-auto px-4">
            <h2 className="text-3xl font-bold mb-4">Tidak Menemukan Layanan yang Anda Cari?</h2>
            <p className="text-gray-300 mb-8">Hubungi kami untuk konsultasi gratis. Tim ahli kami siap membantu menentukan jenis perizinan yang Anda butuhkan.</p>
            <Link href="/hubungi-kami" className="bg-white text-[#001a57] px-8 py-3 rounded-lg font-bold hover:bg-blue-50 transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg inline-flex items-center gap-2">
              Hubungi Kami <ArrowRight size={18} />
            </Link>
          </div>
        </ScrollReveal>
      </section>
    </>
  );
}
