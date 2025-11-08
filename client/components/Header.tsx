import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header className="w-full h-[110px] border-b border-planetarium-gray-200 bg-planetarium-gray-25 flex items-center justify-between px-6 lg:px-[150px]">
      <Link to="/" className="flex items-center gap-4">
        <svg
          width="37"
          height="48"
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
        <span className="text-planetarium-black-bg font-poppins text-[22px] font-semibold">
          Planetorium UIN WS
        </span>
      </Link>

      <nav className="hidden lg:flex items-center gap-6 font-inter text-base">
        <Link
          to="/"
          className="text-planetarium-text-secondary font-semibold hover:text-planetarium-green transition-colors"
        >
          Home
        </Link>
        <Link
          to="/kuota"
          className="text-planetarium-text-secondary hover:text-planetarium-green transition-colors"
        >
          Kuota
        </Link>
        <Link
          to="/pemesanan"
          className="text-planetarium-text-secondary hover:text-planetarium-green transition-colors"
        >
          Pemesanan
        </Link>
        <Link
          to="/riwayat"
          className="text-planetarium-text-secondary hover:text-planetarium-green transition-colors"
        >
          Riwayat
        </Link>
        <Link
          to="/profil"
          className="text-planetarium-text-secondary hover:text-planetarium-green transition-colors"
        >
          Profil
        </Link>
        <Link
          to="/setting"
          className="text-planetarium-text-secondary hover:text-planetarium-green transition-colors"
        >
          Setting
        </Link>
      </nav>
    </header>
  );
}
