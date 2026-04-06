import { Phone, Mail, MapPin, Clock, MessageCircle } from "lucide-react";
import ScrollReveal from "@/components/ScrollReveal";

export const metadata = {
  title: "Hubungi Kami - Perizinan Indramayu",
  description: "Hubungi tim Perizinan Indramayu untuk konsultasi gratis perizinan bangunan dan usaha Anda.",
};

export default function HubungiKamiPage() {
  return (
    <>
      {/* Page Header */}
      <section className="hero-gradient text-white py-16">
        <div className="max-w-7xl mx-auto px-4">
          <p className="text-blue-300 text-sm font-medium mb-2">Beranda / Hubungi Kami</p>
          <h1 className="text-4xl md:text-5xl font-bold">Hubungi Kami</h1>
          <p className="text-gray-300 mt-3 text-lg max-w-2xl">
            Kami siap membantu Anda. Hubungi kami sekarang untuk konsultasi gratis seputar perizinan bangunan dan usaha di Indramayu.
          </p>
        </div>
      </section>

      {/* Contact Info + Form */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-2 gap-12">
          <ScrollReveal direction="left">
            <h2 className="text-2xl font-bold text-[#001a57] mb-6">Informasi Kontak</h2>
            <div className="space-y-5">
              {[
                { icon: MapPin, title: "Alamat Kantor", content: ["Jl. Gatot Subroto No. 123, Kelurahan Lemahabang,", "Kecamatan Indramayu, Kabupaten Indramayu,", "Jawa Barat 45211"] },
                { icon: Phone, title: "Telepon / WhatsApp", content: ["+62 812-3456-7890", "+62 812-9876-5432"] },
                { icon: Mail, title: "Email", content: ["info@perizinanindramayu.com", "karir@perizinanindramayu.com"] },
                { icon: Clock, title: "Jam Operasional", content: ["Senin – Jumat: 08.00 – 17.00 WIB", "Sabtu: 08.00 – 13.00 WIB"] },
              ].map(({ icon: Icon, title, content }) => (
                <div key={title} className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-[#001a57] rounded-xl flex items-center justify-center shrink-0">
                    <Icon size={22} className="text-white" />
                  </div>
                  <div>
                    <p className="font-semibold text-[#001a57]">{title}</p>
                    {content.map((line) => (
                      <p key={line} className="text-gray-600 text-sm mt-1 leading-relaxed">{line}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <a href="https://wa.me/6281234567890" target="_blank" rel="noopener noreferrer" className="mt-8 flex items-center gap-3 bg-green-500 text-white px-6 py-4 rounded-xl font-bold hover:bg-green-600 transition-colors">
              <MessageCircle size={24} />
              <div>
                <div className="text-sm">Chat via WhatsApp</div>
                <div className="text-xs font-normal opacity-80">Respon cepat, langsung ditangani tim ahli</div>
              </div>
            </a>
            <div className="mt-8 bg-gray-200 rounded-2xl h-52 flex items-center justify-center overflow-hidden">
              <div className="text-center text-gray-500">
                <MapPin size={32} className="mx-auto mb-2 opacity-40" />
                <p className="text-sm">Peta Lokasi Kantor</p>
                <p className="text-xs opacity-60">Jl. Gatot Subroto No. 123, Indramayu</p>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="right" delay={100}>
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
              <h2 className="text-2xl font-bold text-[#001a57] mb-2">Kirim Pesan</h2>
              <p className="text-gray-500 text-sm mb-6">Isi formulir di bawah ini dan tim kami akan menghubungi Anda dalam 1×24 jam kerja.</p>
              <form className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Nama Depan <span className="text-red-500">*</span></label>
                    <input type="text" placeholder="Budi" required className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-blue-400 focus:ring-1 focus:ring-blue-100" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Nama Belakang</label>
                    <input type="text" placeholder="Santoso" className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-blue-400" />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email <span className="text-red-500">*</span></label>
                  <input type="email" placeholder="email@contoh.com" required className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-blue-400" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nomor Telepon / WhatsApp <span className="text-red-500">*</span></label>
                  <input type="tel" placeholder="+62 8xx-xxxx-xxxx" required className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-blue-400" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Jenis Layanan yang Dibutuhkan</label>
                  <select className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm text-gray-600 focus:outline-none focus:border-blue-400 bg-white">
                    <option value="">— Pilih Layanan —</option>
                    <option>Izin Sebelum Pembangunan (IMB/PBG)</option>
                    <option>Izin Pendukung IMB</option>
                    <option>Izin Pasca Pembangunan (SLF)</option>
                    <option>Izin Lingkungan (UKL-UPL/AMDAL)</option>
                    <option>Izin Tata Ruang (KKPR)</option>
                    <option>Izin Menara dan Reklame</option>
                    <option>Konsultasi Umum</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Lokasi / Alamat Proyek</label>
                  <input type="text" placeholder="Kecamatan / Kelurahan di Indramayu" className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-blue-400" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Pesan / Keterangan <span className="text-red-500">*</span></label>
                  <textarea placeholder="Ceritakan kebutuhan perizinan Anda secara detail..." rows={4} required className="w-full border border-gray-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-blue-400 resize-none" />
                </div>
                <button type="submit" className="w-full bg-[#001a57] text-white font-bold py-3.5 rounded-lg hover:bg-[#273272] transition-colors">
                  Kirim Pesan Sekarang
                </button>
                <p className="text-gray-400 text-xs text-center">Dengan mengirim pesan ini, Anda menyetujui kebijakan privasi kami.</p>
              </form>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <ScrollReveal direction="up">
            <div className="text-center mb-10">
              <p className="text-blue-600 font-semibold text-sm uppercase tracking-wider mb-2">FAQ</p>
              <h2 className="text-3xl font-bold text-[#001a57]">Pertanyaan yang Sering Ditanyakan</h2>
            </div>
          </ScrollReveal>
          <div className="space-y-4">
            {[
              { q: "Berapa lama proses pengurusan IMB/PBG?", a: "Proses pengurusan IMB/PBG umumnya memakan waktu 14–30 hari kerja tergantung kelengkapan dokumen dan jenis bangunan. Kami akan memberikan estimasi waktu yang lebih akurat setelah konsultasi awal." },
              { q: "Apakah Perizinan Indramayu melayani pengurusan izin di luar kota Indramayu?", a: "Ya, kami juga melayani pengurusan perizinan di wilayah Kabupaten Cirebon, Majalengka, Subang, dan Karawang. Hubungi kami untuk informasi lebih lanjut." },
              { q: "Apakah ada biaya konsultasi awal?", a: "Tidak ada biaya untuk konsultasi awal. Kami memberikan konsultasi gratis untuk membantu Anda memahami jenis perizinan yang diperlukan dan proses pengurusannya." },
              { q: "Dokumen apa saja yang perlu saya siapkan untuk mengurus IMB/PBG?", a: "Dokumen dasar yang diperlukan meliputi: KTP pemilik, sertifikat tanah, gambar arsitektur bangunan, dan surat pernyataan kepemilikan. Dokumen lengkap akan kami sampaikan setelah konsultasi awal." },
              { q: "Bagaimana cara saya memantau progress pengurusan izin saya?", a: "Kami memberikan update berkala melalui WhatsApp atau email. Anda juga dapat menghubungi tim kami kapan saja untuk mendapatkan informasi terkini status perizinan Anda." },
            ].map((faq, i) => (
              <ScrollReveal key={i} delay={i * 80} direction="up">
                <div className="bg-gray-50 rounded-xl p-6 border border-gray-100">
                  <h3 className="font-bold text-[#001a57] mb-2">Q: {faq.q}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">A: {faq.a}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
