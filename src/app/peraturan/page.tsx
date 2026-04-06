import { FileText, ExternalLink } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata = {
  title: "Peraturan - Perizinan Indramayu",
  description: "Referensi peraturan perundang-undangan terkait perizinan bangunan dan usaha di Indonesia.",
};

const regulations = [
  {
    category: "Undang-Undang",
    items: [
      { number: "UU No. 28 Tahun 2002", title: "Bangunan Gedung", desc: "Mengatur persyaratan, penyelenggaraan, dan fungsi bangunan gedung di Indonesia." },
      { number: "UU No. 26 Tahun 2007", title: "Penataan Ruang", desc: "Mengatur perencanaan tata ruang, pemanfaatan ruang, dan pengendalian pemanfaatan ruang." },
      { number: "UU No. 32 Tahun 2009", title: "Perlindungan dan Pengelolaan Lingkungan Hidup", desc: "Mengatur perlindungan dan pengelolaan lingkungan hidup termasuk perizinan lingkungan." },
      { number: "UU No. 11 Tahun 2020", title: "Cipta Kerja", desc: "Menyederhanakan regulasi untuk kemudahan berusaha termasuk perizinan berbasis risiko." },
    ],
  },
  {
    category: "Peraturan Pemerintah",
    items: [
      { number: "PP No. 16 Tahun 2021", title: "Peraturan Pelaksanaan UU Bangunan Gedung", desc: "Mengatur teknis pelaksanaan UU Bangunan Gedung termasuk PBG dan SLF." },
      { number: "PP No. 5 Tahun 2021", title: "Penyelenggaraan Perizinan Berusaha Berbasis Risiko", desc: "Mengatur sistem perizinan berusaha terintegrasi secara elektronik (OSS RBA)." },
      { number: "PP No. 22 Tahun 2021", title: "Penyelenggaraan Perlindungan dan Pengelolaan Lingkungan Hidup", desc: "Mengatur persetujuan lingkungan sebagai pengganti izin lingkungan lama." },
      { number: "PP No. 21 Tahun 2021", title: "Penyelenggaraan Penataan Ruang", desc: "Mengatur kesesuaian kegiatan pemanfaatan ruang (KKPR) sebagai pengganti izin lokasi." },
    ],
  },
  {
    category: "Peraturan Menteri",
    items: [
      { number: "Permen PUPR No. 1 Tahun 2022", title: "Pedoman Penyusunan Persetujuan Bangunan Gedung", desc: "Pedoman teknis pengajuan dan penerbitan Persetujuan Bangunan Gedung (PBG)." },
      { number: "Permen ATR No. 13 Tahun 2021", title: "Kesesuaian Kegiatan Pemanfaatan Ruang", desc: "Mengatur tata cara permohonan dan penerbitan KKPR secara elektronik." },
      { number: "Permen LHK No. 18 Tahun 2021", title: "Persetujuan Lingkungan", desc: "Mengatur tata cara penilaian dan penerbitan persetujuan lingkungan." },
    ],
  },
  {
    category: "Peraturan Daerah Indramayu",
    items: [
      { number: "Perda Kab. Indramayu No. 1 Tahun 2012", title: "Rencana Tata Ruang Wilayah Kabupaten Indramayu", desc: "Mengatur perencanaan tata ruang wilayah Kabupaten Indramayu 2011–2031." },
      { number: "Perda Kab. Indramayu No. 6 Tahun 2015", title: "Bangunan Gedung", desc: "Mengatur persyaratan bangunan gedung di wilayah Kabupaten Indramayu." },
      { number: "Perbup Indramayu No. 12 Tahun 2022", title: "Tata Cara Penyelenggaraan PBG dan SLF", desc: "Petunjuk teknis pengajuan PBG dan SLF di Kabupaten Indramayu." },
    ],
  },
];

export default function PeraturanPage() {
  return (
    <>
      {/* Page Header */}
      <section className="hero-gradient text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-blue-300 text-sm font-medium mb-2">Beranda / Peraturan</p>
          <h1 className="text-4xl md:text-5xl font-bold">Peraturan</h1>
          <p className="text-gray-300 mt-3 text-lg max-w-2xl">
            Referensi peraturan perundang-undangan terkait perizinan bangunan dan usaha yang berlaku di Indonesia dan Kabupaten Indramayu.
          </p>
        </div>
      </section>

      {/* Info Banner */}
      <section className="bg-blue-50 border-b border-blue-100 py-4">
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-blue-700 text-sm text-center">
            ℹ️ Informasi peraturan ini disajikan sebagai referensi. Untuk informasi terbaru dan teknis, silakan konsultasikan dengan tim ahli kami.
          </p>
        </div>
      </section>

      {/* Regulations */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 space-y-12">
          {regulations.map((group, gi) => (
            <ScrollReveal key={group.category} delay={gi * 80} direction="up">
              <div>
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-10 h-10 bg-[#001a57] rounded-lg flex items-center justify-center">
                    <FileText size={20} className="text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-[#001a57]">{group.category}</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {group.items.map((item, i) => (
                    <ScrollReveal key={item.number} delay={i * 80} direction="up">
                      <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 card-hover h-full">
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex-1">
                            <span className="inline-block bg-blue-50 text-blue-700 text-xs px-3 py-1 rounded-full font-medium mb-2">{item.number}</span>
                            <h3 className="font-bold text-[#001a57] mb-2">{item.title}</h3>
                            <p className="text-gray-500 text-sm leading-relaxed">{item.desc}</p>
                          </div>
                          <ExternalLink size={16} className="text-gray-300 shrink-0 mt-1" />
                        </div>
                      </div>
                    </ScrollReveal>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>

      {/* Disclaimer */}
      <section className="py-10 bg-white">
        <ScrollReveal direction="up">
          <div className="max-w-4xl mx-auto px-4 text-center">
            <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-6">
              <h3 className="font-bold text-yellow-800 mb-2">Catatan Penting</h3>
              <p className="text-yellow-700 text-sm leading-relaxed">
                Peraturan perizinan dapat berubah sewaktu-waktu sesuai kebijakan pemerintah. Kami selalu mengikuti perkembangan regulasi terbaru untuk memastikan setiap pengurusan perizinan sesuai dengan aturan yang berlaku. Hubungi kami untuk mendapatkan informasi terkini.
              </p>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </>
  );
}
