import Header from "@/components/Header";
import Footer from "@/components/Footer";

interface PlaceholderProps {
  title: string;
}

export default function Placeholder({ title }: PlaceholderProps) {
  return (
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
      <Footer />
    </div>
  );
}
