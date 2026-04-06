import { Building2 } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata = {
  title: "Project - Perizinan Indramayu",
  description: "Portfolio proyek perizinan yang telah berhasil diselesaikan oleh Perizinan Indramayu.",
};

const projects = [
  { name: "Gedung Perkantoran PTPN", type: "IMB & SLF", year: "2024", location: "Indramayu Kota", area: "2.500 m²", desc: "Pengurusan IMB dan SLF untuk gedung perkantoran 5 lantai milik PTPN di pusat kota Indramayu.", category: "Komersial" },
  { name: "Hotel Grand Indramayu", type: "Izin Lingkungan & IMB", year: "2024", location: "Sindang, Indramayu", area: "5.000 m²", desc: "Pengurusan lengkap izin lingkungan (UKL-UPL) dan IMB untuk hotel bintang tiga.", category: "Perhotelan" },
  { name: "Kompleks Perumahan Harapan", type: "IPPR & IMB", year: "2023", location: "Karangampel, Indramayu", area: "15 Ha", desc: "Pengurusan IPPR dan IMB untuk kompleks perumahan 150 unit di Karangampel.", category: "Residensial" },
  { name: "Pabrik PT. Maju Jaya", type: "UKL-UPL & Izin Operasional", year: "2023", location: "Patrol, Indramayu", area: "8.000 m²", desc: "Pengurusan izin lingkungan dan operasional untuk pabrik pengolahan makanan.", category: "Industri" },
  { name: "Ruko Pasar Baru Indramayu", type: "IMB Komersial", year: "2023", location: "Indramayu Kota", area: "3.200 m²", desc: "Pengurusan IMB untuk 32 unit ruko di kawasan pasar baru Indramayu.", category: "Komersial" },
  { name: "Tower BTS Telkomsel", type: "Izin Menara", year: "2022", location: "Berbagai lokasi Indramayu", area: "— ", desc: "Pengurusan IMB menara telekomunikasi di 8 titik lokasi di wilayah Indramayu.", category: "Telekomunikasi" },
  { name: "SPBU Pertamina Jatibarang", type: "IMB & Izin Lingkungan", year: "2022", location: "Jatibarang, Indramayu", area: "1.200 m²", desc: "Pengurusan IMB dan izin lingkungan untuk SPBU baru di Jatibarang.", category: "Energi" },
  { name: "RS Umum Daerah Indramayu", type: "SLF & Perpanjangan Izin", year: "2022", location: "Indramayu Kota", area: "12.000 m²", desc: "Pengurusan perpanjangan SLF dan berbagai izin operasional rumah sakit.", category: "Kesehatan" },
  { name: "Gudang Logistik Harapan Baru", type: "IMB & KKPR", year: "2021", location: "Losarang, Indramayu", area: "6.000 m²", desc: "Pengurusan KKPR dan IMB untuk gudang logistik di kawasan industri Losarang.", category: "Industri" },
];

const categories = ["Semua", "Komersial", "Residensial", "Industri", "Perhotelan", "Telekomunikasi", "Energi", "Kesehatan"];

const categoryColors: Record<string, string> = {
  Komersial: "bg-blue-50 text-blue-700",
  Residensial: "bg-green-50 text-green-700",
  Industri: "bg-orange-50 text-orange-700",
  Perhotelan: "bg-purple-50 text-purple-700",
  Telekomunikasi: "bg-cyan-50 text-cyan-700",
  Energi: "bg-yellow-50 text-yellow-700",
  Kesehatan: "bg-red-50 text-red-700",
};

export default function ProjectPage() {
  return (
    <>
      {/* Page Header */}
      <section className="hero-gradient text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-blue-300 text-sm font-medium mb-2">Beranda / Project</p>
          <h1 className="text-4xl md:text-5xl font-bold">Project Kami</h1>
          <p className="text-gray-300 mt-3 text-lg max-w-2xl">
            Berikut adalah sebagian dari ratusan proyek perizinan yang telah berhasil kami selesaikan dengan hasil memuaskan.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-[#273272] text-white py-10">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { value: "500+", label: "Total Proyek" },
            { value: "8", label: "Kategori Proyek" },
            { value: "10+", label: "Tahun Berpengalaman" },
            { value: "98%", label: "Tingkat Sukses" },
          ].map((stat, i) => (
            <ScrollReveal key={stat.label} delay={i * 100} direction="up">
              <div className="text-3xl font-bold text-blue-300">{stat.value}</div>
              <div className="text-gray-300 text-sm mt-1">{stat.label}</div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Filter + Projects */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <ScrollReveal direction="up">
            <div className="flex flex-wrap gap-2 mb-10">
              {categories.map((cat) => (
                <button key={cat} className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${cat === "Semua" ? "bg-[#001a57] text-white" : "bg-white text-gray-600 border border-gray-200 hover:bg-[#001a57] hover:text-white"}`}>
                  {cat}
                </button>
              ))}
            </div>
          </ScrollReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, i) => (
              <ScrollReveal key={project.name} delay={i * 80} direction="up">
                <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 card-hover h-full">
                  <div className="h-44 bg-linear-to-br from-[#001a57] to-[#313d85] flex items-center justify-center relative">
                    <Building2 size={52} className="text-white/20" />
                    <span className={`absolute top-3 right-3 text-xs px-3 py-1 rounded-full font-medium ${categoryColors[project.category] || "bg-gray-100 text-gray-600"}`}>
                      {project.category}
                    </span>
                  </div>
                  <div className="p-5">
                    <div className="flex justify-between items-start mb-2">
                      <h3 className="font-bold text-[#001a57] leading-snug">{project.name}</h3>
                      <span className="text-gray-400 text-xs shrink-0 ml-2">{project.year}</span>
                    </div>
                    <span className="inline-block bg-blue-50 text-blue-700 text-xs px-3 py-1 rounded-full mb-3">{project.type}</span>
                    <p className="text-gray-500 text-sm leading-relaxed mb-3">{project.desc}</p>
                    <div className="flex gap-4 text-xs text-gray-400">
                      <span>📍 {project.location}</span>
                      {project.area !== "— " && <span>📐 {project.area}</span>}
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-[#001a57] text-white text-center">
        <ScrollReveal direction="zoom">
          <div className="max-w-3xl mx-auto px-4">
            <h2 className="text-3xl font-bold mb-4">Ingin Proyek Anda Menjadi Bagian dari Portfolio Kami?</h2>
            <p className="text-gray-300 mb-8">Percayakan perizinan proyek Anda kepada kami dan bergabunglah dengan ratusan klien yang sudah puas.</p>
            <a href="/hubungi-kami" className="bg-white text-[#001a57] px-8 py-3 rounded-lg font-bold hover:bg-blue-50 transition-colors inline-block">
              Hubungi Kami Sekarang
            </a>
          </div>
        </ScrollReveal>
      </section>
    </>
  );
}
