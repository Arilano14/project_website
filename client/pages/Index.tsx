import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function Index() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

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

      <Footer />
    </div>
  );
}
