import Link from "next/link";
import { Briefcase, MapPin, Clock, ArrowRight } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata = {
  title: "Karir - Perizinan Indramayu",
  description: "Bergabunglah dengan tim Perizinan Indramayu. Cek lowongan kerja terbaru kami.",
};

const jobs = [
  {
    title: "Konsultan Perizinan", type: "Full-time", location: "Indramayu", deadline: "30 April 2026",
    requirements: ["S1 Teknik Sipil / Arsitektur / Hukum", "Pengalaman min. 2 tahun di bidang perizinan", "Memahami regulasi bangunan dan tata ruang", "Kemampuan komunikasi yang baik", "Mampu bekerja secara tim maupun mandiri"],
    desc: "Kami mencari konsultan perizinan yang berpengalaman untuk bergabung dalam tim kami. Anda akan bertanggung jawab dalam pengurusan berbagai izin bangunan dan usaha.",
  },
  {
    title: "Staff Administrasi", type: "Full-time", location: "Indramayu", deadline: "30 April 2026",
    requirements: ["Min. D3 semua jurusan", "Menguasai Microsoft Office (Word, Excel)", "Teliti, rapi, dan bertanggung jawab", "Pengalaman administrasi min. 1 tahun", "Mampu multitasking"],
    desc: "Staff administrasi dibutuhkan untuk membantu kelancaran operasional kantor, pengarsipan dokumen, dan koordinasi dengan klien dan instansi pemerintah.",
  },
  {
    title: "Drafter / CAD Operator", type: "Full-time", location: "Indramayu", deadline: "15 Mei 2026",
    requirements: ["S1/D3 Teknik Sipil / Arsitektur", "Menguasai AutoCAD dan SketchUp", "Pengalaman min. 1 tahun", "Mampu membaca gambar teknik", "Memahami standar gambar bangunan"],
    desc: "Drafter dibutuhkan untuk membuat gambar teknik bangunan sesuai standar perizinan, termasuk denah, tampak, potongan, dan site plan.",
  },
  {
    title: "Marketing & Business Development", type: "Full-time", location: "Indramayu", deadline: "15 Mei 2026",
    requirements: ["S1 semua jurusan (Marketing/Komunikasi lebih diutamakan)", "Pengalaman marketing min. 2 tahun", "Kemampuan presentasi yang baik", "Memiliki jaringan relasi yang luas", "Target oriented dan komunikatif"],
    desc: "Mencari marketing yang dinamis untuk mengembangkan bisnis kami, membangun hubungan dengan klien baru, dan mempertahankan klien yang ada.",
  },
];

const benefits = [
  "Gaji kompetitif sesuai pengalaman", "Tunjangan kesehatan BPJS", "Bonus kinerja tahunan",
  "Training dan pengembangan profesional", "Lingkungan kerja yang kondusif", "Jenjang karir yang jelas",
  "Fasilitas kantor modern", "Reimbursement transportasi",
];

export default function KarirPage() {
  return (
    <>
      {/* Page Header */}
      <section className="hero-gradient text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-blue-300 text-sm font-medium mb-2">Beranda / Karir</p>
          <h1 className="text-4xl md:text-5xl font-bold">Karir</h1>
          <p className="text-gray-300 mt-3 text-lg max-w-2xl">
            Bergabunglah dengan tim kami dan bangun karir profesional di bidang perizinan bersama Perizinan Indramayu.
          </p>
        </div>
      </section>

      {/* Why Join Us */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <ScrollReveal direction="up">
            <div className="text-center mb-12">
              <p className="text-blue-600 font-semibold text-sm uppercase tracking-wider mb-2">Keuntungan</p>
              <h2 className="text-3xl font-bold text-[#001a57]">Mengapa Bergabung Bersama Kami?</h2>
            </div>
          </ScrollReveal>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {benefits.map((benefit, i) => (
              <ScrollReveal key={benefit} delay={i * 60} direction="up">
                <div className="bg-gray-50 rounded-xl p-4 text-center card-hover border border-gray-100 h-full">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-2">
                    <span className="text-green-600 text-sm font-bold">✓</span>
                  </div>
                  <p className="text-gray-600 text-sm font-medium">{benefit}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Job Listings */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <ScrollReveal direction="up">
            <div className="text-center mb-12">
              <p className="text-blue-600 font-semibold text-sm uppercase tracking-wider mb-2">Lowongan</p>
              <h2 className="text-3xl font-bold text-[#001a57]">Posisi yang Tersedia</h2>
            </div>
          </ScrollReveal>
          <div className="space-y-6">
            {jobs.map((job, i) => (
              <ScrollReveal key={job.title} delay={i * 80} direction="up">
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8 card-hover">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                    <div>
                      <div className="flex items-center gap-3 mb-2">
                        <div className="w-10 h-10 bg-blue-50 rounded-lg flex items-center justify-center">
                          <Briefcase size={20} className="text-[#001a57]" />
                        </div>
                        <h3 className="text-xl font-bold text-[#001a57]">{job.title}</h3>
                      </div>
                      <div className="flex flex-wrap gap-3 text-sm text-gray-500">
                        <span className="flex items-center gap-1"><Briefcase size={14} /> {job.type}</span>
                        <span className="flex items-center gap-1"><MapPin size={14} /> {job.location}</span>
                        <span className="flex items-center gap-1"><Clock size={14} /> Deadline: {job.deadline}</span>
                      </div>
                    </div>
                    <Link href="/hubungi-kami" className="shrink-0 bg-[#001a57] text-white px-6 py-2.5 rounded-lg text-sm font-semibold hover:bg-[#273272] transition-colors flex items-center gap-2">
                      Lamar Sekarang <ArrowRight size={16} />
                    </Link>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed mb-4">{job.desc}</p>
                  <div>
                    <p className="font-semibold text-[#001a57] text-sm mb-2">Persyaratan:</p>
                    <ul className="grid grid-cols-1 md:grid-cols-2 gap-1">
                      {job.requirements.map((req) => (
                        <li key={req} className="flex items-center gap-2 text-gray-500 text-sm">
                          <span className="w-1.5 h-1.5 bg-blue-400 rounded-full shrink-0" />{req}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* How to Apply */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <ScrollReveal direction="up">
            <p className="text-blue-600 font-semibold text-sm uppercase tracking-wider mb-2">Cara Melamar</p>
            <h2 className="text-3xl font-bold text-[#001a57] mb-8">Cara Melamar Pekerjaan</h2>
          </ScrollReveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { step: "1", title: "Kirim CV", desc: "Kirimkan CV dan surat lamaran ke email karir@perizinanindramayu.com" },
              { step: "2", title: "Seleksi Berkas", desc: "Tim HR kami akan menyeleksi berkas lamaran Anda dalam 3-5 hari kerja." },
              { step: "3", title: "Interview", desc: "Pelamar yang lolos seleksi akan dihubungi untuk jadwal wawancara." },
            ].map((s, i) => (
              <ScrollReveal key={s.step} delay={i * 100} direction="up">
                <div className="p-6 rounded-xl border border-gray-100 card-hover h-full">
                  <div className="w-12 h-12 bg-[#001a57] text-white rounded-full flex items-center justify-center mx-auto mb-3 text-xl font-bold">{s.step}</div>
                  <h3 className="font-bold text-[#001a57] mb-2">{s.title}</h3>
                  <p className="text-gray-500 text-sm">{s.desc}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
          <ScrollReveal direction="up" delay={200}>
            <div className="mt-8 bg-blue-50 rounded-xl p-6">
              <p className="text-[#001a57] font-medium mb-1">Kirim lamaran ke:</p>
              <p className="text-blue-600 font-bold text-lg">karir@perizinanindramayu.com</p>
              <p className="text-gray-500 text-sm mt-2">
                Subject email: <span className="font-medium">[Nama Posisi] – [Nama Lengkap]</span>
              </p>
            </div>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
