import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-gray-900/95 backdrop-blur-sm border-b border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🏃‍♂️</span>
              <span className="text-xl font-bold text-orange-500">Running Gang</span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <Link href="#about" className="hover:text-orange-500 transition">About</Link>
              <Link href="#events" className="hover:text-orange-500 transition">Events</Link>
              <Link href="#gallery" className="hover:text-orange-500 transition">Gallery</Link>
              <Link href="#blog" className="hover:text-orange-500 transition">Blog</Link>
              <Link href="#join" className="bg-orange-500 hover:bg-orange-600 px-4 py-2 rounded-full font-semibold transition">
                Gabung Sekarang
              </Link>
            </div>
            <button className="md:hidden text-2xl">☰</button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-orange-600/20 via-gray-900 to-gray-900"></div>
        
        {/* Animated shapes */}
        <div className="absolute top-20 left-10 w-72 h-72 bg-orange-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-yellow-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="space-y-6">
            <div className="inline-block bg-orange-500/20 text-orange-400 px-4 py-2 rounded-full text-sm font-medium mb-4">
              🏃 Komunitas Lari Casual Indonesia
            </div>
            <h1 className="text-5xl md:text-7xl font-black leading-tight">
              <span className="text-white">LARI</span>{" "}
              <span className="text-orange-500">BARENG,</span>
              <br />
              <span className="text-white">SEHAT</span>{" "}
              <span className="text-yellow-400">BARENG</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-400 max-w-2xl mx-auto">
              Gabung bersama ribuan pelari casual di Indonesia. 
              No pressure, just fun running with friends!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
              <Link href="#join" className="bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-full text-lg font-bold transition transform hover:scale-105 shadow-lg shadow-orange-500/30">
                Gabung Sekarang →
              </Link>
              <Link href="#events" className="border-2 border-gray-600 hover:border-orange-500 text-white px-8 py-4 rounded-full text-lg font-semibold transition">
                Lihat Events
              </Link>
            </div>
          </div>
          
          {/* Stats */}
          <div className="grid grid-cols-3 gap-8 mt-20 max-w-3xl mx-auto">
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-black text-orange-500">500+</div>
              <div className="text-gray-400 mt-2">Members</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-black text-yellow-400">10K+</div>
              <div className="text-gray-400 mt-2">Total KM</div>
            </div>
            <div className="text-center">
              <div className="text-4xl md:text-5xl font-black text-green-400">50+</div>
              <div className="text-gray-400 mt-2">Events</div>
            </div>
          </div>
        </div>
        
        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-gray-600 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-orange-500 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-gray-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black mb-4">
              About <span className="text-orange-500">Running Gang</span>
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              Komunitas lari untuk semua orang. Dari pemula sampai yang sudah biasa, semua welcome!
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700 hover:border-orange-500 transition">
              <div className="text-4xl mb-4">🎉</div>
              <h3 className="text-xl font-bold mb-2">Fun First</h3>
              <p className="text-gray-400">
                Yang penting happy! Gak ada tekanan pace atau jarak. Lari santai, ngobrol bareng.
              </p>
            </div>
            <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700 hover:border-orange-500 transition">
              <div className="text-4xl mb-4">🤝</div>
              <h3 className="text-xl font-bold mb-2">Supportive Community</h3>
              <p className="text-gray-400">
                Saling support, saling motivasi. Bareng-bareng jadi versi terbaik dari diri kita.
              </p>
            </div>
            <div className="bg-gray-800 p-8 rounded-2xl border border-gray-700 hover:border-orange-500 transition">
              <div className="text-4xl mb-4">🌟</div>
              <h3 className="text-xl font-bold mb-2">No Pressure</h3>
              <p className="text-gray-400">
                Datang kalau bisa, skip kalau sibuk. Gak ada yang judge. Your pace, your race!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Events Section */}
      <section id="events" className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black mb-4">
              Upcoming <span className="text-yellow-400">Events</span>
            </h2>
            <p className="text-gray-400 text-lg">Join our weekly runs and special events!</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Event Card 1 */}
            <div className="bg-gradient-to-br from-orange-500/10 to-gray-800 p-6 rounded-2xl border border-gray-700 hover:border-orange-500 transition group">
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-orange-500 text-white px-4 py-2 rounded-lg text-center">
                  <div className="text-2xl font-black">15</div>
                  <div className="text-xs">FEB</div>
                </div>
                <div>
                  <h3 className="font-bold text-lg group-hover:text-orange-500 transition">Sunday Morning Run</h3>
                  <p className="text-gray-400 text-sm">GBK, Jakarta</p>
                </div>
              </div>
              <p className="text-gray-400 text-sm mb-4">Weekly casual run around GBK. 5-10km, semua pace welcome!</p>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">06:00 WIB</span>
                <button className="bg-orange-500/20 text-orange-400 px-4 py-1 rounded-full text-sm hover:bg-orange-500 hover:text-white transition">
                  RSVP
                </button>
              </div>
            </div>
            
            {/* Event Card 2 */}
            <div className="bg-gradient-to-br from-yellow-500/10 to-gray-800 p-6 rounded-2xl border border-gray-700 hover:border-yellow-500 transition group">
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-yellow-500 text-gray-900 px-4 py-2 rounded-lg text-center">
                  <div className="text-2xl font-black">22</div>
                  <div className="text-xs">FEB</div>
                </div>
                <div>
                  <h3 className="font-bold text-lg group-hover:text-yellow-400 transition">Fun Run & Brunch</h3>
                  <p className="text-gray-400 text-sm">BSD, Tangerang</p>
                </div>
              </div>
              <p className="text-gray-400 text-sm mb-4">Lari 5km terus brunch bareng! Networking sambil makan enak.</p>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">07:00 WIB</span>
                <button className="bg-yellow-500/20 text-yellow-400 px-4 py-1 rounded-full text-sm hover:bg-yellow-500 hover:text-gray-900 transition">
                  RSVP
                </button>
              </div>
            </div>
            
            {/* Event Card 3 */}
            <div className="bg-gradient-to-br from-green-500/10 to-gray-800 p-6 rounded-2xl border border-gray-700 hover:border-green-500 transition group">
              <div className="flex items-center gap-4 mb-4">
                <div className="bg-green-500 text-white px-4 py-2 rounded-lg text-center">
                  <div className="text-2xl font-black">01</div>
                  <div className="text-xs">MAR</div>
                </div>
                <div>
                  <h3 className="font-bold text-lg group-hover:text-green-400 transition">Night Run Challenge</h3>
                  <p className="text-gray-400 text-sm">Senayan, Jakarta</p>
                </div>
              </div>
              <p className="text-gray-400 text-sm mb-4">Special night run dengan glow sticks! 7km under the stars.</p>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-500">19:00 WIB</span>
                <button className="bg-green-500/20 text-green-400 px-4 py-1 rounded-full text-sm hover:bg-green-500 hover:text-white transition">
                  RSVP
                </button>
              </div>
            </div>
          </div>
          
          <div className="text-center mt-12">
            <Link href="/events" className="text-orange-500 hover:text-orange-400 font-semibold">
              Lihat Semua Events →
            </Link>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="py-24 bg-gray-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black mb-4">
              <span className="text-orange-500">Gallery</span>
            </h2>
            <p className="text-gray-400 text-lg">Momen-momen seru dari kegiatan Running Gang</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {/* Placeholder images */}
            {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
              <div 
                key={i} 
                className="aspect-square bg-gradient-to-br from-gray-700 to-gray-800 rounded-xl flex items-center justify-center hover:scale-105 transition cursor-pointer"
              >
                <span className="text-6xl opacity-30">🏃</span>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link href="/gallery" className="text-orange-500 hover:text-orange-400 font-semibold">
              Lihat Semua Foto →
            </Link>
          </div>
        </div>
      </section>

      {/* Blog Section */}
      <section id="blog" className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-black mb-4">
              Latest <span className="text-yellow-400">Articles</span>
            </h2>
            <p className="text-gray-400 text-lg">Tips, stories, dan insights dari komunitas</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <article className="bg-gray-800 rounded-2xl overflow-hidden border border-gray-700 hover:border-orange-500 transition group">
              <div className="h-48 bg-gradient-to-br from-orange-500/20 to-gray-800 flex items-center justify-center">
                <span className="text-6xl">👟</span>
              </div>
              <div className="p-6">
                <span className="text-orange-500 text-sm font-medium">Tips & Tricks</span>
                <h3 className="text-xl font-bold mt-2 mb-3 group-hover:text-orange-500 transition">
                  Cara Memilih Sepatu Lari untuk Pemula
                </h3>
                <p className="text-gray-400 text-sm">
                  Guide lengkap memilih sepatu lari pertama. Dari tipe kaki sampai budget...
                </p>
              </div>
            </article>
            
            <article className="bg-gray-800 rounded-2xl overflow-hidden border border-gray-700 hover:border-yellow-500 transition group">
              <div className="h-48 bg-gradient-to-br from-yellow-500/20 to-gray-800 flex items-center justify-center">
                <span className="text-6xl">🌅</span>
              </div>
              <div className="p-6">
                <span className="text-yellow-500 text-sm font-medium">Event Recap</span>
                <h3 className="text-xl font-bold mt-2 mb-3 group-hover:text-yellow-400 transition">
                  Sunrise Run at Ancol - Recap
                </h3>
                <p className="text-gray-400 text-sm">
                  50+ members berkumpul untuk menyaksikan sunrise sambil lari bareng...
                </p>
              </div>
            </article>
            
            <article className="bg-gray-800 rounded-2xl overflow-hidden border border-gray-700 hover:border-green-500 transition group">
              <div className="h-48 bg-gradient-to-br from-green-500/20 to-gray-800 flex items-center justify-center">
                <span className="text-6xl">🥗</span>
              </div>
              <div className="p-6">
                <span className="text-green-500 text-sm font-medium">Nutrition</span>
                <h3 className="text-xl font-bold mt-2 mb-3 group-hover:text-green-400 transition">
                  Apa yang Harus Dimakan Sebelum Lari?
                </h3>
                <p className="text-gray-400 text-sm">
                  Panduan nutrisi sederhana untuk persiapan lari pagi atau sore...
                </p>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Join Section */}
      <section id="join" className="py-24 bg-gradient-to-br from-orange-600/20 via-gray-800 to-gray-900">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl md:text-5xl font-black mb-4">
            Ready to <span className="text-orange-500">Run</span> With Us?
          </h2>
          <p className="text-gray-400 text-lg mb-12">
            Daftar sekarang dan join WhatsApp group untuk update event terbaru!
          </p>
          
          <form className="space-y-4 max-w-md mx-auto">
            <input 
              type="text" 
              placeholder="Nama Lengkap"
              className="w-full px-6 py-4 bg-gray-800 border border-gray-700 rounded-xl focus:border-orange-500 focus:outline-none transition"
            />
            <input 
              type="email" 
              placeholder="Email"
              className="w-full px-6 py-4 bg-gray-800 border border-gray-700 rounded-xl focus:border-orange-500 focus:outline-none transition"
            />
            <input 
              type="text" 
              placeholder="Kota (contoh: Jakarta)"
              className="w-full px-6 py-4 bg-gray-800 border border-gray-700 rounded-xl focus:border-orange-500 focus:outline-none transition"
            />
            <select className="w-full px-6 py-4 bg-gray-800 border border-gray-700 rounded-xl focus:border-orange-500 focus:outline-none transition text-gray-400">
              <option value="">Level Running</option>
              <option value="pemula">Pemula (baru mulai)</option>
              <option value="casual">Casual (1-3x seminggu)</option>
              <option value="regular">Regular (4+ seminggu)</option>
            </select>
            <button 
              type="submit"
              className="w-full bg-orange-500 hover:bg-orange-600 text-white px-8 py-4 rounded-xl text-lg font-bold transition transform hover:scale-105 shadow-lg shadow-orange-500/30"
            >
              Gabung Running Gang! 🏃‍♂️
            </button>
          </form>
          
          <p className="text-gray-500 text-sm mt-6">
            Setelah register, kamu akan dapat link WhatsApp group komunitas.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-2">
              <span className="text-2xl">🏃‍♂️</span>
              <span className="text-xl font-bold text-orange-500">Running Gang</span>
            </div>
            <div className="flex gap-6 text-gray-400">
              <a href="#" className="hover:text-orange-500 transition">Instagram</a>
              <a href="#" className="hover:text-orange-500 transition">Twitter</a>
              <a href="#" className="hover:text-orange-500 transition">Strava</a>
            </div>
            <p className="text-gray-500 text-sm">
              © 2026 Running Gang. Lari Bareng, Sehat Bareng.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
