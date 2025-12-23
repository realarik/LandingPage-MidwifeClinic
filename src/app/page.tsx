'use client';

import { useState } from 'react';

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  const services = [
    {
      title: 'Pemeriksaan Kehamilan',
      description: 'Pemeriksaan kehamilan rutin dengan peralatan modern dan tenaga profesional berpengalaman',
      icon: '🤰'
    },
    {
      title: 'Persalinan',
      description: 'Layanan persalinan yang aman dan nyaman dengan pendampingan profesional',
      icon: '👶'
    },
    {
      title: 'Perawatan Nifas',
      description: 'Perawatan pasca persalinan untuk ibu dan bayi dengan standar kesehatan tinggi',
      icon: '💪'
    },
    {
      title: 'Konsultasi Kesehatan',
      description: 'Konsultasi kesehatan reproduksi dan perencanaan keluarga',
      icon: '💬'
    },
    {
      title: 'Vaksinasi Bayi',
      description: 'Program vaksinasi lengkap untuk kesehatan optimal bayi',
      icon: '💉'
    },
    {
      title: 'Kelas Ibu Hamil',
      description: 'Edukasi dan persiapan ibu hamil menghadapi persalinan',
      icon: '📚'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-white to-pink-50">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm shadow-lg border-b border-rose-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-rose-500 to-pink-600 rounded-xl flex items-center justify-center text-white text-xl font-bold shadow-xl hover:scale-105 transition-transform duration-300">
              S
            </div>
            <div>
              <div className="text-xl font-bold text-gray-900">Bidan Srikandi</div>
              <div className="text-xs text-gray-600">P. Weni</div>
            </div>
          </div>
          <button
            className="md:hidden text-2xl text-gray-700 hover:text-rose-600 transition-colors duration-300"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? '✕' : '☰'}
          </button>
          <div className={`${menuOpen ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'} md:translate-x-0 md:opacity-100 fixed md:relative top-16 md:top-0 right-0 md:right-auto w-64 md:w-auto h-screen md:h-auto bg-white/95 md:bg-transparent backdrop-blur-md md:backdrop-blur-none shadow-2xl md:shadow-none p-6 md:p-0 transition-all duration-500 ease-in-out`}>
            <ul className="flex flex-col md:flex-row gap-6 md:gap-8">
              <li><a href="#home" className="block text-gray-700 hover:text-rose-600 font-medium transition-colors duration-300 hover:scale-105" onClick={() => setMenuOpen(false)}>Beranda</a></li>
              <li><a href="#services" className="block text-gray-700 hover:text-rose-600 font-medium transition-colors duration-300 hover:scale-105" onClick={() => setMenuOpen(false)}>Layanan</a></li>
              <li><a href="#about" className="block text-gray-700 hover:text-rose-600 font-medium transition-colors duration-300 hover:scale-105" onClick={() => setMenuOpen(false)}>Tentang</a></li>
              <li><a href="#contact" className="block text-gray-700 hover:text-rose-600 font-medium transition-colors duration-300 hover:scale-105" onClick={() => setMenuOpen(false)}>Kontak</a></li>
            </ul>
            <a
              href="#contact"
              className="mt-6 md:hidden block bg-gradient-to-r from-rose-500 to-pink-600 text-white px-6 py-3 rounded-full font-semibold text-center shadow-lg hover:shadow-xl hover:scale-105 transition-all duration-300"
              onClick={() => setMenuOpen(false)}
            >
              Hubungi Kami
            </a>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="pt-32 pb-20 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-rose-100/30 via-transparent to-pink-100/30"></div>
        <div className="absolute top-20 right-0 w-96 h-96 bg-rose-200 rounded-full blur-3xl opacity-20 animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-pink-200 rounded-full blur-3xl opacity-20 animate-pulse"></div>

        <div className="max-w-7xl mx-auto relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left space-y-6 animate-fade-in-up">
              <div className="inline-block bg-gradient-to-r from-rose-100 to-pink-100 text-rose-700 px-6 py-3 rounded-full text-sm font-semibold shadow-md hover:shadow-lg transition-shadow duration-300">
                ✨ Klinik Bidan Terpercaya
              </div>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-gray-900 leading-tight">
                Bidan Srikandi
                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-rose-500 to-pink-600 mt-2 drop-shadow-lg">
                  P. Weni
                </span>
              </h1>
              <p className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-xl mx-auto lg:mx-0">
                Memberikan pelayanan kesehatan ibu dan bayi dengan kasih sayang, profesional, dan penuh dedikasi untuk keluarga Indonesia
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
                <a
                  href="#services"
                  className="group bg-gradient-to-r from-rose-500 to-pink-600 text-white px-8 py-4 rounded-full font-bold hover:shadow-2xl hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2 shadow-lg"
                >
                  Lihat Layanan
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </a>
                <a
                  href="#contact"
                  className="border-2 border-rose-500 text-rose-600 px-8 py-4 rounded-full font-bold hover:bg-rose-50 hover:scale-105 transition-all duration-300 shadow-md hover:shadow-lg"
                >
                  Hubungi Kami
                </a>
              </div>
              <div className="flex flex-wrap gap-8 justify-center lg:justify-start pt-8">
                <div className="text-center bg-white/70 backdrop-blur-sm rounded-xl p-4 shadow-md hover:shadow-lg transition-shadow duration-300">
                  <div className="text-3xl font-bold text-gray-900">15+</div>
                  <div className="text-sm text-gray-600">Tahun Pengalaman</div>
                </div>
                <div className="text-center bg-white/70 backdrop-blur-sm rounded-xl p-4 shadow-md hover:shadow-lg transition-shadow duration-300">
                  <div className="text-3xl font-bold text-gray-900">2000+</div>
                  <div className="text-sm text-gray-600">Ibu Terbantu</div>
                </div>
                <div className="text-center bg-white/70 backdrop-blur-sm rounded-xl p-4 shadow-md hover:shadow-lg transition-shadow duration-300">
                  <div className="text-3xl font-bold text-gray-900">24/7</div>
                  <div className="text-sm text-gray-600">Layanan Darurat</div>
                </div>
              </div>
            </div>
            <div className="relative hidden lg:block animate-fade-in-right">
              <div className="relative w-full h-96 bg-gradient-to-br from-rose-200 to-pink-300 rounded-3xl shadow-2xl overflow-hidden hover:shadow-3xl transition-shadow duration-500">
                <div className="absolute inset-0 bg-gradient-to-t from-rose-500/20 to-transparent"></div>
                <div className="absolute bottom-8 left-8 right-8 bg-white/95 backdrop-blur-sm rounded-2xl p-6 shadow-xl">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-rose-500 to-pink-600 rounded-full flex items-center justify-center text-white text-2xl shadow-lg">
                      ✓
                    </div>
                    <div>
                      <div className="font-bold text-gray-900">Pelayanan Berkualitas</div>
                      <div className="text-sm text-gray-600">Dengan standar kesehatan profesional</div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full opacity-60 blur-2xl animate-bounce"></div>
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-br from-purple-400 to-pink-500 rounded-full opacity-60 blur-2xl animate-bounce"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 px-4 bg-gradient-to-b from-white to-rose-50/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-block bg-gradient-to-r from-rose-100 to-pink-100 text-rose-700 px-6 py-3 rounded-full text-sm font-semibold mb-4 shadow-md">
              Layanan Kami
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
              Pelayanan Kesehatan Terbaik
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Kami menyediakan berbagai layanan kesehatan ibu dan bayi dengan standar tinggi
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="group bg-white border border-gray-100 rounded-3xl p-8 hover:shadow-2xl hover:border-rose-200 transition-all duration-500 hover:-translate-y-3 cursor-pointer backdrop-blur-sm hover:bg-gradient-to-br hover:from-white hover:to-rose-50/50"
              >
                <div className="w-16 h-16 bg-gradient-to-br from-rose-500 to-pink-600 rounded-2xl flex items-center justify-center text-3xl mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg group-hover:shadow-xl">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-rose-600 transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-gray-600 leading-relaxed group-hover:text-gray-700 transition-colors duration-300">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 px-4 bg-gradient-to-br from-gray-50 to-rose-50/50 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-rose-200 rounded-full blur-3xl opacity-15 animate-pulse"></div>
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-pink-200 rounded-full blur-3xl opacity-15 animate-pulse"></div>
        <div className="max-w-7xl mx-auto relative">
          <div className="text-center mb-16">
            <div className="inline-block bg-gradient-to-r from-rose-100 to-pink-100 text-rose-700 px-6 py-3 rounded-full text-sm font-semibold mb-4 shadow-md">
              Tentang Kami
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
              Komitmen untuk Kesehatan Anda
            </h2>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-1 border border-white/20">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-rose-500 to-pink-600 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg">
                    <span className="text-white text-2xl">🎯</span>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">Visi Kami</h3>
                    <p className="text-gray-600 leading-relaxed">
                      Menjadi klinik mandiri bidan terpercaya yang memberikan pelayanan kesehatan ibu dan bayi berkualitas tinggi dengan pendekatan profesional dan penuh empati.
                    </p>
                  </div>
                </div>
              </div>
              <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-1 border border-white/20">
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-rose-500 to-pink-600 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg">
                    <span className="text-white text-2xl">🚀</span>
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold text-gray-900 mb-3">Misi Kami</h3>
                    <p className="text-gray-600 leading-relaxed">
                      Memberikan pelayanan kesehatan ibu hamil, persalinan, nifas, dan bayi dengan standar kesehatan profesional serta edukasi kesehatan yang komprehensif kepada masyarakat.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="bg-white/80 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/20">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 bg-gradient-to-br from-rose-500 to-pink-600 rounded-2xl flex items-center justify-center shadow-lg">
                  <span className="text-white text-xl">⭐</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900">Keunggulan Kami</h3>
              </div>
              <ul className="space-y-6">
                <li className="flex items-start gap-4 group">
                  <div className="w-10 h-10 bg-gradient-to-r from-rose-100 to-pink-100 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-all duration-300 shadow-md">
                    <span className="text-rose-600 text-lg font-bold">✓</span>
                  </div>
                  <span className="text-gray-700 pt-1 group-hover:text-rose-600 transition-colors duration-300">Bidan berpengalaman dan profesional</span>
                </li>
                <li className="flex items-start gap-4 group">
                  <div className="w-10 h-10 bg-gradient-to-r from-rose-100 to-pink-100 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-all duration-300 shadow-md">
                    <span className="text-rose-600 text-lg font-bold">✓</span>
                  </div>
                  <span className="text-gray-700 pt-1 group-hover:text-rose-600 transition-colors duration-300">Fasilitas modern dan terawat</span>
                </li>
                <li className="flex items-start gap-4 group">
                  <div className="w-10 h-10 bg-gradient-to-r from-rose-100 to-pink-100 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-all duration-300 shadow-md">
                    <span className="text-rose-600 text-lg font-bold">✓</span>
                  </div>
                  <span className="text-gray-700 pt-1 group-hover:text-rose-600 transition-colors duration-300">Layanan 24 jam untuk persalinan</span>
                </li>
                <li className="flex items-start gap-4 group">
                  <div className="w-10 h-10 bg-gradient-to-r from-rose-100 to-pink-100 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-all duration-300 shadow-md">
                    <span className="text-rose-600 text-lg font-bold">✓</span>
                  </div>
                  <span className="text-gray-700 pt-1 group-hover:text-rose-600 transition-colors duration-300">Harga terjangkau dan kompetitif</span>
                </li>
                <li className="flex items-start gap-4 group">
                  <div className="w-10 h-10 bg-gradient-to-r from-rose-100 to-pink-100 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-all duration-300 shadow-md">
                    <span className="text-rose-600 text-lg font-bold">✓</span>
                  </div>
                  <span className="text-gray-700 pt-1 group-hover:text-rose-600 transition-colors duration-300">Pelayanan ramah dan nyaman</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 px-4 bg-gradient-to-b from-white to-rose-50/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-block bg-gradient-to-r from-rose-100 to-pink-100 text-rose-700 px-6 py-3 rounded-full text-sm font-semibold mb-4 shadow-md">
              Hubungi Kami
            </div>
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4">
              Mari Berkonsultasi
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Tim kami siap membantu Anda setiap saat
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            <div className="group bg-white/80 backdrop-blur-sm rounded-3xl p-8 text-center hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-white/20">
              <div className="w-16 h-16 bg-gradient-to-br from-rose-500 to-pink-600 rounded-2xl flex items-center justify-center text-3xl mb-4 mx-auto group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg">
                📍
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Alamat</h3>
              <p className="text-gray-600 leading-relaxed">
                Jl. [Alamat Lengkap]<br />
                [Kota], [Provinsi]
              </p>
            </div>
            <div className="group bg-white/80 backdrop-blur-sm rounded-3xl p-8 text-center hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-white/20">
              <div className="w-16 h-16 bg-gradient-to-br from-rose-500 to-pink-600 rounded-2xl flex items-center justify-center text-3xl mb-4 mx-auto group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg">
                📞
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Telepon</h3>
              <p className="text-gray-600">
                <a href="tel:+62" className="hover:text-rose-600 transition-colors font-medium">
                  +62 [Nomor Telepon]
                </a><br />
                <span className="text-sm text-rose-600 font-semibold">(24 Jam)</span>
              </p>
            </div>
            <div className="group bg-white/80 backdrop-blur-sm rounded-3xl p-8 text-center hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-white/20">
              <div className="w-16 h-16 bg-gradient-to-br from-rose-500 to-pink-600 rounded-2xl flex items-center justify-center text-3xl mb-4 mx-auto group-hover:scale-110 group-hover:rotate-6 transition-all duration-300 shadow-lg">
                ✉️
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">Email</h3>
              <p className="text-gray-600">
                <a href="mailto:info@bidansrikandi.com" className="hover:text-rose-600 transition-colors font-medium">
                  info@bidansrikandi.com
                </a>
              </p>
            </div>
          </div>
          <div id="jam-operasional" className="bg-gradient-to-br from-rose-500 to-pink-600 rounded-3xl p-8 md:p-12 shadow-2xl text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-rose-600/20 to-pink-600/20"></div>
            <div className="relative">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center text-2xl">
                  ⏰
                </div>
                <h3 className="text-3xl font-bold">Jam Operasional</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 hover:bg-white/20 transition-all duration-300 shadow-md border border-white/20">
                  <p className="font-bold text-lg mb-2 text-white">Senin - Jumat</p>
                  <p className="text-white/90">07:00 pagi - 12:00 malam WIB</p>
                </div>
                <div className="bg-white/20 backdrop-blur-sm rounded-xl p-6 border-2 border-white/30 shadow-md hover:bg-white/30 transition-all duration-300">
                  <p className="font-bold text-lg mb-2 text-white">Persalinan</p>
                  <p className="text-white font-semibold">24 Jam Siaga ⚡</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white py-16 px-4 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-rose-900/10 to-pink-900/10"></div>
        <div className="max-w-7xl mx-auto relative">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-rose-500 to-pink-600 rounded-xl flex items-center justify-center text-white text-xl font-bold shadow-lg">
                  S
                </div>
                <div>
                  <div className="text-xl font-bold">Bidan Srikandi</div>
                  <div className="text-sm text-gray-400">P. Weni</div>
                </div>
              </div>
              <p className="text-gray-300 text-sm leading-relaxed">
                Kesehatan ibu dan bayi adalah prioritas kami. Dengan dedikasi penuh, kami hadir untuk keluarga Indonesia.
              </p>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-6 text-white">Layanan Cepat</h4>
              <ul className="space-y-3 text-gray-300 text-sm">
                <li><a href="#services" className="hover:text-rose-400 transition-colors duration-300 flex items-center gap-2 group">
                  <span className="w-1.5 h-1.5 bg-rose-400 rounded-full group-hover:scale-150 transition-transform"></span>
                  Pemeriksaan Kehamilan
                </a></li>
                <li><a href="#services" className="hover:text-rose-400 transition-colors duration-300 flex items-center gap-2 group">
                  <span className="w-1.5 h-1.5 bg-rose-400 rounded-full group-hover:scale-150 transition-transform"></span>
                  Persalinan
                </a></li>
                <li><a href="#services" className="hover:text-rose-400 transition-colors duration-300 flex items-center gap-2 group">
                  <span className="w-1.5 h-1.5 bg-rose-400 rounded-full group-hover:scale-150 transition-transform"></span>
                  Perawatan Nifas
                </a></li>
                <li><a href="#services" className="hover:text-rose-400 transition-colors duration-300 flex items-center gap-2 group">
                  <span className="w-1.5 h-1.5 bg-rose-400 rounded-full group-hover:scale-150 transition-transform"></span>
                  Konsultasi
                </a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-6 text-white">Kontak Darurat</h4>
              <div className="space-y-4 text-gray-300 text-sm">
                <div className="flex items-center gap-3">
                  <span className="text-rose-400 text-lg">📞</span>
                  <span>+62 [Nomor Telepon]</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-rose-400 text-lg">✉️</span>
                  <span>info@bidansrikandi.com</span>
                </div>
              </div>
            </div>
          </div>
          <div className="border-t border-gray-700 pt-8 text-center text-gray-400 text-sm">
            <p>© 2025 Klinik Bidan Srikandi P. Weni. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}