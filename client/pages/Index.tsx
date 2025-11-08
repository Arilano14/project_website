<<<<<<< HEAD
import Header from "@/components/Header";
import Footer from "@/components/Footer";
=======
import { Link } from "react-router-dom";
import { useState } from "react";
>>>>>>> d0b5e8e40a54010bdf1c3705fd2946c3a7a55200

export default function Index() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
<<<<<<< HEAD

      <section className="relative h-[553px] w-full overflow-hidden">
        <img
          src="https://api.builder.io/api/v1/image/assets/TEMP/fc873d7828efc827c7e0c95739a7b4bb4e1862c1?width=2910"
          alt="Planetarium"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ filter: "blur(2px)" }}
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center px-4">
          <h1 className="text-white text-center font-poppins text-3xl md:text-4xl lg:text-[58px] font-bold leading-tight lg:leading-[78.3px] max-w-[800px] mb-8">
            Selamat Datang di Website Planetorium Obsrvatorium UIN WS
          </h1>
          <button className="bg-planetarium-green-light text-black font-asap text-sm uppercase px-5 py-3 rounded-3xl hover:bg-opacity-90 transition-all">
            Pesan tiket sekarang
          </button>
        </div>
      </section>

      <section className="bg-planetarium-gray-bg py-20 px-4 lg:px-24">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          <div className="bg-planetarium-card rounded-xl p-8 flex flex-col items-center text-center">
            <img
              src="https://api.builder.io/api/v1/image/assets/TEMP/8c20ea685e7d10164fc89e9646e369a05c333665?width=84"
              alt="Icon"
              className="w-[42px] h-[42px] mb-4"
            />
            <h3 className="text-planetarium-text-dark font-poppins text-lg font-bold leading-[23.4px] mb-3">
              Lihat Kuota dan Jadwal Tayang
            </h3>
            <p className="text-planetarium-text-muted font-asap text-[15px] leading-[19.5px]">
              Sebelum Booking para peserta harus melihat jadwal tayang dahulu
            </p>
          </div>

          <div className="bg-planetarium-card rounded-xl p-8 flex flex-col items-center text-center">
            <img
              src="https://api.builder.io/api/v1/image/assets/TEMP/8c20ea685e7d10164fc89e9646e369a05c333665?width=84"
              alt="Icon"
              className="w-[42px] h-[42px] mb-4"
            />
            <h3 className="text-planetarium-text-dark font-poppins text-lg font-bold leading-[23.4px] mb-3">
              Berita Planetarium Observatorium
            </h3>
            <p className="text-planetarium-text-muted font-asap text-[15px] leading-[19.5px]">
              Temukan berita terkini terkait planetarium dan observatorium UIN
              WS
            </p>
          </div>

          <div className="bg-planetarium-card rounded-xl p-8 flex flex-col items-center text-center">
            <img
              src="https://api.builder.io/api/v1/image/assets/TEMP/8c20ea685e7d10164fc89e9646e369a05c333665?width=84"
              alt="Icon"
              className="w-[42px] h-[42px] mb-4"
            />
            <h3 className="text-planetarium-text-dark font-poppins text-lg font-bold leading-[23.4px] mb-3">
              Notifikasi dan Pengumuman
            </h3>
            <p className="text-planetarium-text-muted font-asap text-[15px] leading-[19.5px]">
              Mari lihat notifikasi dan pengumuman terkini
            </p>
          </div>

          <div className="bg-planetarium-card rounded-xl p-8 flex flex-col items-center text-center">
            <img
              src="https://api.builder.io/api/v1/image/assets/TEMP/8c20ea685e7d10164fc89e9646e369a05c333665?width=84"
              alt="Icon"
              className="w-[42px] h-[42px] mb-4"
            />
            <h3 className="text-planetarium-text-dark font-poppins text-lg font-bold leading-[23.4px] mb-3">
              Foto, Vidio, dan Dokumentasi
            </h3>
            <p className="text-planetarium-text-muted font-asap text-[15px] leading-[19.5px]">
              Mari lihat foto, vidio, dan dokumentasi planetorium observatorium
              UIN WS
            </p>
          </div>
        </div>
      </section>

      <section className="bg-planetarium-gray-bg-alt py-20 px-4 lg:px-24">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-planetarium-text-dark text-center font-poppins text-[32px] font-bold leading-[41.6px] mb-2">
            Berita Terbaru
          </h2>
          <p className="text-planetarium-text-muted text-center font-asap text-base mb-12">
            Informasi seputar pengelolaan Planetorium Observatorium UIN WS
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
            <div className="bg-white rounded-xl overflow-hidden shadow-sm">
              <img
                src="https://api.builder.io/api/v1/image/assets/TEMP/3772c942f17c102920a0e61b0e2c04f671bc45f4?width=748"
                alt="News 1"
                className="w-full h-[249px] object-cover"
              />
              <div className="p-5">
                <h3 className="text-planetarium-text-dark font-poppins text-[17px] font-bold leading-[22.1px] mb-2">
                  Merti Tuk Pakis dan Bersih Desa di Dusun Genting: Wujud
                  Syukur… Pelestarian Alam, dan Budaya
                </h3>
                <div className="flex items-center gap-2 text-planetarium-text-muted font-asap text-[15px]">
                  <span>admin</span>
                  <div className="w-1 h-1 rounded-full bg-planetarium-green"></div>
                  <span>October 1, 2025</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl overflow-hidden shadow-sm">
              <img
                src="https://api.builder.io/api/v1/image/assets/TEMP/026e7827b76753bbf396c705a271e67d51a26273?width=748"
                alt="News 2"
                className="w-full h-[249px] object-cover"
              />
              <div className="p-5">
                <h3 className="text-planetarium-text-dark font-poppins text-[17px] font-bold leading-[22.1px] mb-2">
                  Penyelamatan dan Translokasi Anakan Elang Hitam di TN… Gunung
                  Merbabu
                </h3>
                <div className="flex items-center gap-2 text-planetarium-text-muted font-asap text-[15px]">
                  <span>admin</span>
                  <div className="w-1 h-1 rounded-full bg-planetarium-green"></div>
                  <span>September 11, 2025</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl overflow-hidden shadow-sm">
              <img
                src="https://api.builder.io/api/v1/image/assets/TEMP/1452a04ca43a8fcac120f9dc324e4bc3d74d9965?width=748"
                alt="News 3"
                className="w-full h-[249px] object-cover"
              />
              <div className="p-5">
                <h3 className="text-planetarium-text-dark font-poppins text-[17px] font-bold leading-[22.1px] mb-2">
                  Upacara Bendera HUT ke-80 RI di Sabana 2 Gunung Merbabu:…
                  Nasionalisme dan Konservasi
                </h3>
                <div className="flex items-center gap-2 text-planetarium-text-muted font-asap text-[15px]">
                  <span>admin</span>
                  <div className="w-1 h-1 rounded-full bg-planetarium-green"></div>
                  <span>August 18, 2025</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-planetarium-gray-bg py-20 px-4 lg:px-24">
        <div className="max-w-7xl mx-auto">
          <div className="border-b border-black border-opacity-10 pb-6 mb-10">
            <h2 className="text-planetarium-text-dark font-poppins text-[32px] font-bold leading-[41.6px] mb-2">
              Pengumuman
            </h2>
            <p className="text-planetarium-text-muted font-asap text-base mb-4">
              Informasi penting
            </p>
            <div className="w-10 h-1 bg-planetarium-green"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
            <div>
              <h3 className="text-planetarium-text-dark font-poppins text-[17px] font-bold leading-[22.1px] mb-2">
                Penutupan Jalur Pendakian Gunung Merbabu
              </h3>
              <div className="flex items-center gap-2 text-planetarium-text-muted font-asap text-[15px]">
                <span>admin</span>
                <div className="w-1 h-1 rounded-full bg-planetarium-green"></div>
                <span>August 26, 2025</span>
              </div>
            </div>

            <div>
              <h3 className="text-planetarium-text-dark font-poppins text-[17px] font-bold leading-[22.1px] mb-2">
                Kompetisi Desain Smart Toilet: Wujudkan Toilet Ramah Lingkungan
                di Jalur… Pendakian Taman Nasional
              </h3>
              <div className="flex items-center gap-2 text-planetarium-text-muted font-asap text-[15px]">
                <span>admin</span>
                <div className="w-1 h-1 rounded-full bg-planetarium-green"></div>
                <span>June 13, 2025</span>
              </div>
            </div>

            <div>
              <h3 className="text-planetarium-text-dark font-poppins text-[17px] font-bold leading-[22.1px] mb-2">
                Pembukaan Obyek Wisata Pendakian Taman Nasional Gunung Merbabu
              </h3>
              <div className="flex items-center gap-2 text-planetarium-text-muted font-asap text-[15px]">
                <span>admin</span>
                <div className="w-1 h-1 rounded-full bg-planetarium-green"></div>
                <span>February 17, 2025</span>
              </div>
            </div>

            <div className="lg:col-span-3">
              <h3 className="text-planetarium-text-dark font-poppins text-[17px] font-bold leading-[22.1px] mb-2">
                SIARAN PERS Nomor : SP.03 /T.35/TU/HMS/10/2024 Penutupan Obyek…
                Wisata Pendakian Taman Nasional
              </h3>
              <div className="flex items-center gap-2 text-planetarium-text-muted font-asap text-[15px]">
                <span>admin</span>
                <div className="w-1 h-1 rounded-full bg-planetarium-green"></div>
                <span>October 21, 2024</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-planetarium-gray-bg-alt py-20 px-4 lg:px-24">
        <div className="max-w-7xl mx-auto">
          <p className="text-planetarium-green text-center font-poppins text-[17px] font-bold mb-2">
            Galeri
          </p>
          <h2 className="text-planetarium-text-dark text-center font-poppins text-[32px] font-bold leading-[41.6px] mb-12">
            Foto & Video
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
            {[
              "https://api.builder.io/api/v1/image/assets/TEMP/3b6c3f057209a6b5df53eca26aa533603c9682f5?width=747",
              "https://api.builder.io/api/v1/image/assets/TEMP/f463922f2ab4ab38242e23278891bf8ff9a347ad?width=747",
              "https://api.builder.io/api/v1/image/assets/TEMP/326aca263836b74a130bfae0380eb21c5c135d9b?width=747",
              "https://api.builder.io/api/v1/image/assets/TEMP/dd8a699c407c8ed711bb650a07003b320952274c?width=747",
              "https://api.builder.io/api/v1/image/assets/TEMP/7281dc01a9dca51c1a9bc7e2fa103b36fd62b15e?width=747",
            ].map((src, index) => (
              <div key={index} className="relative group cursor-pointer">
                <img
                  src={src}
                  alt={`Gallery ${index + 1}`}
                  className="w-full h-[249px] object-cover rounded-t-lg"
                />
                <div className="absolute top-[45px] right-[45px] w-[22px] h-[22px] border-t-2 border-r-2 border-planetarium-green"></div>
                <div className="absolute bottom-[67px] left-[45px] w-[22px] h-[22px] border-b-2 border-l-2 border-planetarium-green"></div>
                <div className="bg-planetarium-green text-white text-center py-2 text-sm font-asap">
                  More
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

=======
      <Hero />
      <Features />
      <LatestNews />
      <Announcements />
      <Gallery />
>>>>>>> d0b5e8e40a54010bdf1c3705fd2946c3a7a55200
      <Footer />
    </div>
  );
}
<<<<<<< HEAD
=======

function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const menuItems = [
    { label: "Home", href: "/", active: true },
    { label: "Kuota", href: "/kuota" },
    { label: "Pemesanan", href: "/pemesanan" },
    { label: "Riwayat", href: "/riwayat" },
    { label: "Profil", href: "/profil" },
    { label: "Setting", href: "/setting" },
  ];

  return (
    <header className="w-full h-[110px] border-b border-planet-border bg-planet-bg relative">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-[100px] h-full flex items-center justify-between">
        <Link to="/" className="flex items-center gap-4">
          <LogoSVG />
          <span className="font-poppins font-semibold text-[22px] text-planet-dark">
            Planetorium UIN WS
          </span>
        </Link>

        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="lg:hidden p-2"
          aria-label="Toggle menu"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            {mobileMenuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>

        <nav className="hidden lg:flex items-center gap-6">
          {menuItems.map((item) => (
            <Link
              key={item.label}
              to={item.href}
              className={`font-inter text-[16px] leading-none ${
                item.active
                  ? "font-semibold text-[#414F58]"
                  : "font-normal text-[#414F58]"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>

      {mobileMenuOpen && (
        <div className="lg:hidden absolute top-[110px] left-0 right-0 bg-planet-bg border-b border-planet-border shadow-lg z-50">
          <nav className="flex flex-col">
            {menuItems.map((item) => (
              <Link
                key={item.label}
                to={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`font-inter text-[16px] px-6 py-4 border-b border-planet-border/50 ${
                  item.active
                    ? "font-semibold text-[#414F58] bg-white"
                    : "font-normal text-[#414F58]"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}

function LogoSVG() {
  return (
    <svg
      width="37"
      height="49"
      viewBox="0 0 37 49"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M37 37L37 18.5C37 8.28274 28.7173 1.41726e-05 18.5 1.28328e-05C8.28274 1.1493e-05 1.13952e-05 8.28274 1.00554e-05 18.5L7.62939e-06 37L37 37Z"
        fill="#7A5AF8"
      />
      <path
        d="M7.78945 36.9999C7.78945 30.9054 12.73 25.9648 18.8245 25.9648C24.919 25.9648 29.8596 30.9054 29.8596 36.9999L7.78945 36.9999Z"
        fill="#FE3278"
      />
      <path
        d="M7.78945 37.0001C7.78945 43.0946 12.73 48.0352 18.8245 48.0352C24.919 48.0352 29.8596 43.0946 29.8596 37.0001L7.78945 37.0001Z"
        fill="#FCD451"
      />
      <path
        d="M18.5 22.0703C21.5473 22.0703 24.0176 19.6 24.0176 16.5528C24.0176 13.5055 21.5473 11.0352 18.5 11.0352C15.4528 11.0352 12.9825 13.5055 12.9825 16.5528C12.9825 19.6 15.4528 22.0703 18.5 22.0703Z"
        fill="#FAFAFF"
      />
    </svg>
  );
}

function Hero() {
  return (
    <section className="relative w-full h-[553px] overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url('/images/hero-bg.svg')`,
          filter: "blur(2px)",
        }}
      />
      <div className="absolute inset-0 bg-black/30" />
      <div className="relative z-10 max-w-[800px] mx-auto px-4 h-full flex flex-col items-center justify-center text-center">
        <h1 className="font-poppins font-bold text-white text-3xl sm:text-4xl md:text-5xl lg:text-[58px] leading-tight mb-8 px-4">
          Selamat Datang di Website Planetorium Obsrvatorium UIN WS
        </h1>
        <Link
          to="/booking"
          className="inline-flex items-center justify-center px-5 py-3 bg-planet-green-light rounded-[24px] text-black font-asap text-[14px] uppercase hover:bg-planet-green-light/90 transition-colors"
        >
          Pesan tiket sekarang
        </Link>
      </div>
    </section>
  );
}

function Features() {
  const features = [
    {
      icon: "🌍",
      title: "Lihat Kuota dan Jadwal Tayang",
      description:
        "Sebelum Booking para peserta harus melihat jadwal tayang dahulu",
    },
    {
      icon: "🌍",
      title: "Berita Planetarium Observatorium",
      description:
        "Temukan berita terkini terkait planetarium dan observatorium UIN WS",
    },
    {
      icon: "🌍",
      title: "Notifikasi dan Pengumuman",
      description: "Mari lihat notifikasi dan pengumuman terkini",
    },
    {
      icon: "🌍",
      title: "Foto, Vidio, dan Dokumentasi",
      description:
        "Mari lihat foto, vidio, dan dokumentasi planetorium observatorium UIN WS",
    },
  ];

  return (
    <section className="w-full bg-[#E5E5E5] py-16 sm:py-20 lg:py-[82px]">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-[97px]">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-12">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-[#F5F5F5] rounded-xl p-10 flex flex-col items-center text-center h-[230px]"
            >
              <img
                src="/images/icon-earth.svg"
                alt=""
                className="w-[42px] h-[42px] mb-4"
              />
              <h3 className="font-poppins font-bold text-planet-dark text-[18px] leading-[23.4px] mb-3">
                {feature.title}
              </h3>
              <p className="font-asap text-planet-gray text-[15px] leading-[19.5px]">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function LatestNews() {
  const news = [
    {
      title:
        "Merti Tuk Pakis dan Bersih Desa di Dusun Genting: Wujud Syukur… Pelestarian Alam, dan Budaya",
      image: "/images/news-1.svg",
      author: "admin",
      date: "October 1, 2025",
    },
    {
      title:
        "Penyelamatan dan Translokasi Anakan Elang Hitam di TN… Gunung Merbabu",
      image: "/images/news-2.svg",
      author: "admin",
      date: "September 11, 2025",
    },
    {
      title:
        "Upacara Bendera HUT ke-80 RI di Sabana 2 Gunung Merbabu:… Nasionalisme dan Konservasi",
      image: "/images/news-3.svg",
      author: "admin",
      date: "August 18, 2025",
    },
  ];

  return (
    <section className="w-full bg-[#F1F2F3] py-16 sm:py-20 lg:py-[100px]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-8">
        <h2 className="font-poppins font-bold text-planet-dark text-[32px] leading-[41.6px] text-center mb-2">
          Berita Terbaru
        </h2>
        <p className="font-asap text-planet-gray text-[16px] text-center mb-12 lg:mb-[62px]">
          Informasi seputar pengelolaan Planetorium Observatorium UIN WS
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {news.map((item, index) => (
            <div key={index} className="bg-white rounded-xl overflow-hidden">
              <img
                src={item.image}
                alt=""
                className="w-full h-[249px] object-cover"
              />
              <div className="p-5">
                <h3 className="font-poppins font-bold text-planet-dark text-[17px] leading-[22.1px] mb-3">
                  {item.title}
                </h3>
                <div className="flex items-center gap-2 text-planet-gray font-asap text-[15px]">
                  <span>{item.author}</span>
                  <span className="w-[5px] h-[5px] rounded-full bg-planet-green" />
                  <span>{item.date}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Announcements() {
  const announcements = [
    {
      title: "Penutupan Jalur Pendakian Gunung Merbabu",
      author: "admin",
      date: "August 26, 2025",
    },
    {
      title:
        "Kompetisi Desain Smart Toilet: Wujudkan Toilet Ramah Lingkungan di Jalur… Pendakian Taman Nasional",
      author: "admin",
      date: "June 13, 2025",
    },
    {
      title:
        "Pembukaan Obyek Wisata Pendakian Taman Nasional Gunung Merbabu",
      author: "admin",
      date: "February 17, 2025",
    },
    {
      title:
        "SIARAN PERS Nomor : SP.03 /T.35/TU/HMS/10/2024 Penutupan Obyek… Wisata Pendakian Taman Nasional",
      author: "admin",
      date: "October 21, 2024",
    },
  ];

  return (
    <section className="w-full bg-[#E5E5E5] py-16 sm:py-20 lg:py-[100px]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-8">
        <div className="border-b border-black/6 pb-12 mb-10">
          <h2 className="font-poppins font-bold text-planet-dark text-[32px] leading-[41.6px] mb-2">
            Pengumuman
          </h2>
          <p className="font-asap text-planet-gray text-[16px] mb-4">
            Informasi penting
          </p>
          <div className="w-[40px] h-[3px] bg-planet-green" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-x-10 lg:gap-y-12">
          {announcements.map((item, index) => (
            <div key={index}>
              <h3 className="font-poppins font-bold text-planet-dark text-[17px] leading-[22.1px] mb-2">
                {item.title}
              </h3>
              <div className="flex items-center gap-2 text-planet-gray font-asap text-[15px]">
                <span>{item.author}</span>
                <span className="w-[5px] h-[5px] rounded-full bg-planet-green" />
                <span>{item.date}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Gallery() {
  const galleryItems = [
    {
      image: "/images/gallery-1.svg",
      alt: "Thekelan",
    },
    {
      image: "/images/gallery-2.svg",
      alt: "Suwanting",
    },
    {
      image: "/images/gallery-3.svg",
      alt: "Spektra",
    },
    {
      image: "/images/gallery-4.svg",
      alt: "Kalipasang",
    },
    {
      image: "/images/gallery-5.svg",
      alt: "Thekelan",
    },
  ];

  return (
    <section className="w-full bg-[#F1F2F3] py-16 sm:py-20 lg:py-[100px]">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-8">
        <p className="font-poppins font-bold text-planet-green text-[17px] text-center mb-2">
          Galeri
        </p>
        <h2 className="font-poppins font-bold text-planet-dark text-[32px] leading-[41.6px] text-center mb-12 lg:mb-16">
          Foto & Video
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {galleryItems.map((item, index) => (
            <div key={index} className="relative group">
              <div className="relative overflow-hidden">
                <img
                  src={item.image}
                  alt={item.alt}
                  className="w-full h-[249px] object-cover"
                />
                <div className="absolute top-[45px] right-[45px] w-[22px] h-[22px] border-t-2 border-r-2 border-planet-green" />
                <div className="absolute bottom-[67px] left-[45px] w-[22px] h-[22px] border-b-2 border-l-2 border-planet-green" />
              </div>
              <button className="w-full h-[36px] bg-planet-green text-white font-asap text-[14px] hover:bg-planet-green/90 transition-colors">
                More
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="w-full bg-black py-12 sm:py-16 lg:py-[33px]">
      <div className="max-w-[1367px] mx-auto px-4 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          <div>
            <img
              src="/images/logo-uin-walisongo.svg"
              alt="Logo UIN Walisongo"
              className="w-[297px] h-[158px] mb-8"
            />
            <div className="font-poppins text-[#ABABAB] text-[16px] leading-[27.2px]">
              <p className="font-bold">Telp/Fax</p>
              <p>: (024) 7604554, 7624334 /</p>
              <p>(024) 7601293</p>
              <p className="font-bold mt-2">E-Mail</p>
              <p>: uin@walisongo.ac.id</p>
            </div>
          </div>

          <div>
            <h3 className="font-poppins font-bold text-white text-[22px] leading-[26.4px] mb-6">
              Lokasi
            </h3>
            <div className="space-y-4 font-poppins text-[16px] leading-[27.2px]">
              <div>
                <p className="font-bold text-[#ABABAB]">Kampus 1</p>
                <p className="text-[#8D8D8D]">
                  Jalan Walisongo No 3-5 Semarang 50185, Jawa Tengah, Indonesia
                </p>
              </div>
              <div>
                <p className="font-bold text-[#ABABAB]">Kampus 2</p>
                <p className="text-[#8D8D8D]">
                  Jalan Prof. Hamka, Ngaliyan, Kota Semarang 50185, Jawa Tengah,
                  Indonesia
                </p>
              </div>
              <div>
                <p className="font-bold text-[#ABABAB]">Kampus 3</p>
                <p className="text-[#8D8D8D]">
                  Jalan Prof. Hamka, Ngaliyan, Kota Semarang 50185, Jawa Tengah,
                  Indonesia
                </p>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-poppins font-bold text-white text-[22px] leading-[26.4px] mb-6">
              Kerjasama
            </h3>
            <div className="font-poppins text-[16px] leading-[27.2px] space-y-1">
              <p className="text-[#ABABAB]">Akademik</p>
              <p className="text-[#ABABAB]">Akademik-Pasca</p>
              <p className="text-[#8D8D8D]">Alumni</p>
              <p className="text-[#8D8D8D]">Beasiswa</p>
              <p className="text-[#ABABAB]">E-learning</p>
              <p className="text-[#8D8D8D]">Kerjasama Dalam Negeri</p>
              <p className="text-[#8D8D8D]">Kerjasama Luar Negeri</p>
              <p className="text-[#ABABAB]">MOOC</p>
              <p className="text-[#ABABAB]">Penelitian</p>
              <p className="text-[#ABABAB]">PMB</p>
              <p className="text-[#ABABAB]">Pusat Pengembangan Bahasa</p>
            </div>
          </div>

          <div>
            <h3 className="font-poppins font-bold text-white text-[22px] leading-[26.4px] mb-6">
              Informasi
            </h3>
            <div className="font-poppins text-[#ABABAB] text-[16px] leading-[27.2px] space-y-1">
              <p>Akreditasi Institusi</p>
              <p>Bisnis</p>
              <p>Fasilitas Kampus</p>
              <p>Pejabat Pengelola Informasi dan Dokumentasi</p>
              <p>Peta Kampus</p>
              <p>Walisongo Green Campus</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
>>>>>>> d0b5e8e40a54010bdf1c3705fd2946c3a7a55200
