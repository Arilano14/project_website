<<<<<<< HEAD
import Header from "@/components/Header";
import Footer from "@/components/Footer";
=======
import { Link } from "react-router-dom";
import { useState } from "react";
>>>>>>> d0b5e8e40a54010bdf1c3705fd2946c3a7a55200

interface PlaceholderProps {
  title: string;
}

export default function Placeholder({ title }: PlaceholderProps) {
  return (
<<<<<<< HEAD
    <div className="min-h-screen bg-white flex flex-col">
      <Header />
      <main className="flex-1 flex items-center justify-center px-4">
        <div className="text-center max-w-2xl">
          <h1 className="text-planetarium-text-dark font-poppins text-4xl font-bold mb-4">
            {title}
          </h1>
          <p className="text-planetarium-text-muted font-asap text-lg mb-8">
            Halaman ini sedang dalam pengembangan. Silakan hubungi kami untuk
            informasi lebih lanjut atau kembali ke halaman utama.
          </p>
          <a
            href="/"
            className="inline-block bg-planetarium-green text-white font-poppins px-8 py-3 rounded-lg hover:bg-opacity-90 transition-all"
          >
            Kembali ke Beranda
          </a>
        </div>
      </main>
=======
    <div className="min-h-screen bg-white">
      <Header />
      <div className="flex flex-col items-center justify-center py-20 px-4">
        <div className="max-w-2xl text-center">
          <h1 className="font-poppins font-bold text-4xl md:text-5xl text-planet-dark mb-6">
            {title}
          </h1>
          <p className="font-asap text-xl text-planet-gray mb-8">
            Halaman ini sedang dalam pengembangan. Silakan kembali ke halaman utama atau hubungi kami untuk informasi lebih lanjut.
          </p>
          <Link
            to="/"
            className="inline-flex items-center justify-center px-8 py-3 bg-planet-green text-white rounded-lg font-poppins font-semibold hover:bg-planet-green/90 transition-colors"
          >
            Kembali ke Beranda
          </Link>
        </div>
      </div>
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
    { label: "Home", href: "/" },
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
              className="font-inter text-[16px] leading-none font-normal text-[#414F58] hover:font-semibold"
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
                className="font-inter text-[16px] px-6 py-4 border-b border-planet-border/50 font-normal text-[#414F58]"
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

function Footer() {
  return (
    <footer className="w-full bg-black py-12 sm:py-16 lg:py-[33px] mt-20">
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
