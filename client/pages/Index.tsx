import { Link } from "react-router-dom";
import { useState } from "react";

export default function Index() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <Features />
      <LatestNews />
      <Announcements />
      <Gallery />
      <Footer />
    </div>
  );
}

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
