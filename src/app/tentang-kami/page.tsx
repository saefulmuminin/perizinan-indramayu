import { Award, Users, Target, Eye, CheckCircle } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata = {
  title: "Tentang Kami - Perizinan Indramayu",
  description: "Kenali lebih dekat Perizinan Indramayu, konsultan perizinan bangunan dan usaha terpercaya di Indramayu sejak 2014.",
};

const team = [
  { name: "Ir. Hendra Wijaya", role: "Direktur Utama", exp: "15 tahun pengalaman" },
  { name: "Dewi Susilawati, S.T.", role: "Kepala Tim Teknis", exp: "12 tahun pengalaman" },
  { name: "Rudi Hartono, S.H.", role: "Konsultan Hukum", exp: "10 tahun pengalaman" },
  { name: "Rina Kusumawati", role: "Manajer Operasional", exp: "8 tahun pengalaman" },
];

export default function TentangKamiPage() {
  return (
    <>
      {/* Page Header */}
      <section className="hero-gradient text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-blue-300 text-sm font-medium mb-2">Beranda / Tentang Kami</p>
          <h1 className="text-4xl md:text-5xl font-bold">Tentang Kami</h1>
          <p className="text-gray-300 mt-3 text-lg max-w-2xl">
            Kenali lebih dekat siapa kami dan apa yang kami perjuangkan untuk klien kami.
          </p>
        </div>
      </section>

      {/* About Intro */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
          <ScrollReveal direction="left">
            <p className="text-blue-600 font-semibold text-sm uppercase tracking-wider mb-2">Siapa Kami</p>
            <h2 className="text-3xl font-bold text-[#001a57] mb-4">Konsultan Perizinan Terpercaya di Indramayu</h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              Perizinan Indramayu adalah perusahaan konsultan perizinan yang berdiri sejak tahun 2014. Kami bergerak di bidang pengurusan izin bangunan, izin usaha, izin lingkungan, dan berbagai perizinan lainnya untuk wilayah Indramayu dan Jawa Barat.
            </p>
            <p className="text-gray-600 leading-relaxed mb-4">
              Didirikan oleh para profesional berpengalaman di bidang konstruksi dan hukum, kami hadir untuk memberikan solusi perizinan yang mudah, cepat, dan terpercaya bagi masyarakat dan pelaku usaha di Indramayu.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Dengan lebih dari 500 proyek yang berhasil diselesaikan dan ratusan klien yang puas, kami terus berkomitmen untuk memberikan pelayanan terbaik dalam setiap pengurusan perizinan.
            </p>
          </ScrollReveal>
          <ScrollReveal direction="right" delay={100} className="bg-gray-50 rounded-2xl p-8">
            <div className="grid grid-cols-2 gap-6">
              {[
                { value: "2014", label: "Tahun Berdiri" },
                { value: "500+", label: "Proyek Selesai" },
                { value: "300+", label: "Klien Puas" },
                { value: "98%", label: "Tingkat Keberhasilan" },
              ].map((stat) => (
                <div key={stat.label} className="text-center p-4 bg-white rounded-xl shadow-sm">
                  <div className="text-3xl font-bold text-[#001a57]">{stat.value}</div>
                  <div className="text-gray-500 text-sm mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Visi Misi */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            <ScrollReveal direction="left">
              <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 h-full">
                <div className="w-12 h-12 bg-[#001a57] rounded-lg flex items-center justify-center mb-4">
                  <Eye size={24} className="text-white" />
                </div>
                <h3 className="text-2xl font-bold text-[#001a57] mb-4">Visi</h3>
                <p className="text-gray-600 leading-relaxed">
                  Menjadi perusahaan konsultan perizinan terdepan dan terpercaya di Kabupaten Indramayu dan Jawa Barat, yang memberikan solusi perizinan berkualitas tinggi dengan standar layanan terbaik.
                </p>
              </div>
            </ScrollReveal>
            <ScrollReveal direction="right" delay={100}>
              <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 h-full">
                <div className="w-12 h-12 bg-[#001a57] rounded-lg flex items-center justify-center mb-4">
                  <Target size={24} className="text-white" />
                </div>
                <h3 className="text-2xl font-bold text-[#001a57] mb-4">Misi</h3>
                <ul className="space-y-3">
                  {[
                    "Memberikan pelayanan perizinan yang profesional, cepat, dan akurat",
                    "Memastikan setiap proses perizinan sesuai dengan peraturan yang berlaku",
                    "Membangun kepercayaan klien melalui transparansi dan integritas",
                    "Terus berinovasi dalam meningkatkan kualitas layanan perizinan",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3 text-gray-600 text-sm">
                      <CheckCircle size={16} className="text-green-500 mt-0.5 shrink-0" />{item}
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <ScrollReveal direction="up">
            <div className="text-center mb-12">
              <p className="text-blue-600 font-semibold text-sm uppercase tracking-wider mb-2">Nilai Kami</p>
              <h2 className="text-3xl font-bold text-[#001a57]">Nilai-Nilai Perusahaan</h2>
            </div>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={100} className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { icon: Award, title: "Profesionalisme", desc: "Kami bekerja dengan standar profesional tertinggi dalam setiap aspek layanan perizinan." },
              { icon: Users, title: "Kepercayaan", desc: "Membangun hubungan jangka panjang berdasarkan kepercayaan dan transparansi dengan klien." },
              { icon: Target, title: "Komitmen", desc: "Berkomitmen penuh untuk menyelesaikan setiap perizinan dengan hasil terbaik dan tepat waktu." },
            ].map((val) => {
              const Icon = val.icon;
              return (
                <div key={val.title} className="text-center p-8 rounded-xl border border-gray-100 card-hover h-full">
                  <div className="w-16 h-16 bg-blue-50 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon size={28} className="text-[#001a57]" />
                  </div>
                  <h3 className="font-bold text-[#001a57] text-xl mb-3">{val.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{val.desc}</p>
                </div>
              );
            })}
          </ScrollReveal>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <ScrollReveal direction="up">
            <div className="text-center mb-12">
              <p className="text-blue-600 font-semibold text-sm uppercase tracking-wider mb-2">Tim Kami</p>
              <h2 className="text-3xl font-bold text-[#001a57]">Tim Profesional Kami</h2>
              <p className="text-gray-500 mt-3">Didukung oleh tim ahli berpengalaman di bidang perizinan, hukum, dan konstruksi.</p>
            </div>
          </ScrollReveal>
          <ScrollReveal direction="up" delay={100} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {team.map((member) => (
              <div key={member.name} className="bg-white rounded-xl overflow-hidden shadow-sm border border-gray-100 card-hover text-center h-full">
                <div className="h-40 bg-linear-to-br from-[#001a57] to-[#313d85] flex items-center justify-center">
                  <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center">
                    <Users size={32} className="text-white" />
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-[#001a57]">{member.name}</h3>
                  <p className="text-blue-600 text-sm font-medium">{member.role}</p>
                  <p className="text-gray-400 text-xs mt-1">{member.exp}</p>
                </div>
              </div>
            ))}
          </ScrollReveal>
        </div>
      </section>

      {/* Legal */}
      <section className="py-16 bg-[#001a57] text-white">
        <ScrollReveal direction="up">
          <div className="max-w-7xl mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold mb-6">Legalitas Perusahaan</h2>
            <ScrollReveal direction="zoom" delay={100} className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { label: "Nomor SIUP", value: "503/SIUP/2014/0312" },
                { label: "NPWP", value: "12.345.678.9-432.000" },
                { label: "NIB / TDP", value: "1234567890123" },
                { label: "Terdaftar di", value: "Kemenkumham RI" },
              ].map((item) => (
                <div key={item.label} className="bg-[#273272] rounded-xl p-5">
                  <div className="text-gray-400 text-xs mb-1">{item.label}</div>
                  <div className="font-semibold text-sm">{item.value}</div>
                </div>
              ))}
            </ScrollReveal>
          </div>
        </ScrollReveal>
      </section>
    </>
  );
}
