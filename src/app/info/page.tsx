import Link from "next/link";
import { Calendar, ArrowRight, Tag } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata = {
  title: "Info & Artikel - Perizinan Indramayu",
  description: "Informasi terbaru seputar perizinan bangunan, regulasi, dan tips mengurus izin di Indramayu.",
};

const articles = [
  { slug: "panduan-pbg-2024", title: "Panduan Lengkap Mengurus Persetujuan Bangunan Gedung (PBG) di Indramayu 2024", category: "Panduan", date: "15 Maret 2024", excerpt: "PBG menggantikan IMB sebagai izin mendirikan bangunan sesuai PP No. 16 Tahun 2021. Pelajari langkah-langkah mengurus PBG di Indramayu dengan mudah." },
  { slug: "apa-itu-slf", title: "Apa Itu SLF (Sertifikat Laik Fungsi) dan Mengapa Penting?", category: "Edukasi", date: "28 Februari 2024", excerpt: "SLF adalah dokumen wajib yang membuktikan bangunan Anda aman dan memenuhi standar teknis. Tanpa SLF, bangunan tidak dapat dioperasikan secara legal." },
  { slug: "oss-rba-perizinan-usaha", title: "Mengenal OSS RBA: Sistem Perizinan Usaha Online Terintegrasi", category: "Regulasi", date: "10 Februari 2024", excerpt: "Online Single Submission Risk Based Approach (OSS RBA) mempermudah proses perizinan usaha berbasis risiko. Simak cara mendaftar dan menggunakannya." },
  { slug: "izin-lingkungan-sppl-ukl-upl", title: "Perbedaan SPPL, UKL-UPL, dan AMDAL: Mana yang Perlu Anda Urus?", category: "Panduan", date: "5 Januari 2024", excerpt: "Jenis dokumen lingkungan yang diperlukan bergantung pada skala kegiatan usaha Anda. Pelajari perbedaan dan cara memilih dokumen yang tepat." },
  { slug: "tips-cepat-imb", title: "5 Tips Mempercepat Proses Pengurusan IMB / PBG", category: "Tips", date: "20 Desember 2023", excerpt: "Proses perizinan tidak harus lama. Dengan persiapan dokumen yang tepat dan strategi yang benar, IMB/PBG bisa selesai lebih cepat." },
  { slug: "kkpr-menggantikan-izin-lokasi", title: "KKPR: Pengganti Izin Lokasi yang Perlu Anda Ketahui", category: "Regulasi", date: "5 Desember 2023", excerpt: "Kesesuaian Kegiatan Pemanfaatan Ruang (KKPR) kini menggantikan izin lokasi sesuai UU Cipta Kerja. Ini yang perlu Anda ketahui." },
  { slug: "biaya-imb-indramayu", title: "Berapa Biaya Mengurus IMB/PBG di Kabupaten Indramayu?", category: "Info", date: "15 November 2023", excerpt: "Biaya pengurusan IMB/PBG di Indramayu dihitung berdasarkan luas bangunan dan fungsi bangunan. Simak rincian perhitungannya." },
  { slug: "dokumen-imb-yang-diperlukan", title: "Dokumen yang Diperlukan untuk Mengurus IMB/PBG di Indramayu", category: "Panduan", date: "1 November 2023", excerpt: "Kelengkapan dokumen adalah kunci keberhasilan pengurusan IMB/PBG. Berikut daftar lengkap dokumen yang perlu Anda siapkan." },
  { slug: "perda-tata-ruang-indramayu", title: "Memahami Perda Tata Ruang Kabupaten Indramayu untuk Pengembang", category: "Regulasi", date: "10 Oktober 2023", excerpt: "RTRW Kabupaten Indramayu mengatur zonasi dan peruntukan lahan. Pahami aturannya sebelum mengajukan perizinan bangunan atau usaha." },
];

const categories = ["Semua", "Panduan", "Edukasi", "Regulasi", "Tips", "Info"];
const categoryColors: Record<string, string> = {
  Panduan: "bg-blue-100 text-blue-700",
  Edukasi: "bg-green-100 text-green-700",
  Regulasi: "bg-orange-100 text-orange-700",
  Tips: "bg-purple-100 text-purple-700",
  Info: "bg-gray-100 text-gray-700",
};

export default function InfoPage() {
  return (
    <>
      {/* Page Header */}
      <section className="hero-gradient text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-blue-300 text-sm font-medium mb-2">Beranda / Info</p>
          <h1 className="text-4xl md:text-5xl font-bold">Info & Artikel</h1>
          <p className="text-gray-300 mt-3 text-lg max-w-2xl">
            Informasi terbaru, panduan praktis, dan update regulasi seputar perizinan bangunan dan usaha di Indramayu.
          </p>
        </div>
      </section>

      {/* Filter */}
      <section className="bg-white border-b border-gray-100 py-4 sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button key={cat} className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${cat === "Semua" ? "bg-[#001a57] text-white" : "bg-gray-100 text-gray-600 hover:bg-[#001a57] hover:text-white"}`}>
              {cat}
            </button>
          ))}
        </div>
      </section>

      {/* Articles */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          {/* Featured */}
          <ScrollReveal direction="up" className="mb-12">
            <div className="bg-white rounded-2xl overflow-hidden shadow-sm border border-gray-100 md:flex card-hover">
              <div className="md:w-2/5 bg-linear-to-br from-[#001a57] to-[#313d85] flex items-center justify-center p-12 min-h-52">
                <div className="text-center text-white">
                  <div className="text-6xl font-bold opacity-20">01</div>
                  <div className="text-sm opacity-60 mt-2">Artikel Unggulan</div>
                </div>
              </div>
              <div className="p-8 flex flex-col justify-center">
                <span className={`inline-block text-xs px-3 py-1 rounded-full font-medium mb-3 w-fit ${categoryColors["Panduan"]}`}>Panduan</span>
                <h2 className="text-2xl font-bold text-[#001a57] mb-3">{articles[0].title}</h2>
                <p className="text-gray-500 text-sm leading-relaxed mb-4">{articles[0].excerpt}</p>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-gray-400 text-xs"><Calendar size={12} /> {articles[0].date}</span>
                  <Link href={`/info/${articles[0].slug}`} className="text-blue-600 text-sm font-medium flex items-center gap-1 hover:text-[#001a57]">
                    Baca Selengkapnya <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </div>
          </ScrollReveal>

          {/* Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {articles.slice(1).map((article, i) => (
              <ScrollReveal key={article.slug} delay={i * 80} direction="up">
                <div className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 card-hover flex flex-col h-full">
                  <div className="h-36 bg-linear-to-br from-[#273272] to-[#313d85] flex items-center justify-center">
                    <Tag size={32} className="text-white/20" />
                  </div>
                  <div className="p-5 flex flex-col flex-1">
                    <span className={`inline-block text-xs px-3 py-1 rounded-full font-medium mb-2 w-fit ${categoryColors[article.category] || categoryColors["Info"]}`}>{article.category}</span>
                    <h3 className="font-bold text-[#001a57] mb-2 leading-snug flex-1">{article.title}</h3>
                    <p className="text-gray-500 text-sm leading-relaxed mb-4 line-clamp-2">{article.excerpt}</p>
                    <div className="flex items-center justify-between mt-auto">
                      <span className="flex items-center gap-1.5 text-gray-400 text-xs"><Calendar size={12} /> {article.date}</span>
                      <Link href={`/info/${article.slug}`} className="text-blue-600 text-xs font-medium flex items-center gap-1 hover:text-[#001a57]">
                        Baca <ArrowRight size={12} />
                      </Link>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-16 bg-[#001a57] text-white text-center">
        <ScrollReveal direction="zoom">
          <div className="max-w-2xl mx-auto px-4">
            <h2 className="text-3xl font-bold mb-3">Dapatkan Update Terbaru</h2>
            <p className="text-gray-300 mb-8">Daftarkan email Anda untuk mendapatkan informasi terbaru seputar perizinan dan regulasi.</p>
            <form className="flex gap-3 max-w-md mx-auto">
              <input type="email" placeholder="Masukkan email Anda" className="flex-1 bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-blue-400" />
              <button type="submit" className="bg-white text-[#001a57] px-6 py-3 rounded-lg font-bold hover:bg-blue-50 transition-colors shrink-0">Daftar</button>
            </form>
          </div>
        </ScrollReveal>
      </section>
    </>
  );
}
