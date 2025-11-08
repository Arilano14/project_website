export default function Footer() {
  return (
    <footer className="w-full bg-black text-white py-8 lg:py-[33px] px-6 lg:px-[40px]">
      <div className="max-w-[1367px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
        <div>
          <img
            src="https://api.builder.io/api/v1/image/assets/TEMP/f9b0a77986df37562c5901f7005b079304b64f97?width=594"
            alt="Logo UIN Walisongo"
            className="w-full max-w-[297px] h-auto mb-8"
          />
          <div className="text-planetarium-text-light font-poppins text-base leading-[27.2px]">
            <p className="font-bold">Telp/Fax</p>
            <p>: (024) 7604554, 7624334 /</p>
            <p>(024) 7601293</p>
            <p className="font-bold mt-2">E-Mail</p>
            <p>: uin@walisongo.ac.id</p>
          </div>
        </div>

        <div>
          <h5 className="text-white font-poppins text-[22px] font-bold mb-6">
            Lokasi
          </h5>
          <div className="space-y-4 text-planetarium-text-light font-poppins text-base leading-[27.2px]">
            <div>
              <p className="font-bold">Kampus 1</p>
              <p className="text-planetarium-text-gray">
                Jalan Walisongo No 3-5 Semarang 50185, Jawa Tengah, Indonesia
              </p>
            </div>
            <div>
              <p className="font-bold">Kampus 2</p>
              <p className="text-planetarium-text-gray">
                Jalan Prof. Hamka, Ngaliyan, Kota Semarang 50185, Jawa Tengah,
                Indonesia
              </p>
            </div>
            <div>
              <p className="font-bold">Kampus 3</p>
              <p className="text-planetarium-text-gray">
                Jalan Prof. Hamka, Ngaliyan, Kota Semarang 50185, Jawa Tengah,
                Indonesia
              </p>
            </div>
          </div>
        </div>

        <div>
          <h5 className="text-white font-poppins text-[22px] font-bold mb-6">
            Kerjasama
          </h5>
          <div className="space-y-2 text-planetarium-text-light font-poppins text-base leading-[27.2px]">
            <p>Akademik</p>
            <p>Akademik-Pasca</p>
            <p className="text-planetarium-text-gray">Alumni</p>
            <p className="text-planetarium-text-gray">Beasiswa</p>
            <p>E-learning</p>
            <p className="text-planetarium-text-gray">
              Kerjasama Dalam Negeri
            </p>
            <p className="text-planetarium-text-gray">Kerjasama Luar Negeri</p>
            <p>MOOC</p>
            <p>Penelitian</p>
            <p>PMB</p>
            <p>Pusat Pengembangan Bahasa</p>
          </div>
        </div>

        <div>
          <h5 className="text-white font-poppins text-[22px] font-bold mb-6">
            Informasi
          </h5>
          <div className="space-y-2 text-planetarium-text-light font-poppins text-base leading-[27.2px]">
            <p>Akreditasi Institusi</p>
            <p>Bisnis</p>
            <p>Fasilitas Kampus</p>
            <p>Pejabat Pengelola Informasi dan Dokumentasi</p>
            <p>Peta Kampus</p>
            <p>Walisongo Green Campus</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
