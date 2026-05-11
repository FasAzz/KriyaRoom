import Navbar from "./components/Navbar";
import Image from "next/image";
import Link from "next/link";

export default function Home() {
  // Data 9 Produk dengan nama file gambar yang sudah disesuaikan
  const produkLokal = [
    { id: 1, nama: "Stand Tanaman / Stool", pengrajin: "Bapak Yayat", harga: "Rp 150.000", gambar: "/stand tanaman.png" },
    { id: 2, nama: "Talenan Kayu Minimalis", pengrajin: "Ibu Sari", harga: "Rp 85.000", gambar: "/talenan.png" },
    { id: 3, nama: "Meja Kerja Lebar", pengrajin: "Bapak Usep", harga: "Rp 1.250.000", gambar: "/desk organizer.png" },
    { id: 4, nama: "Set Meja Makan Klasik", pengrajin: "Bapak Mamat", harga: "Rp 2.500.000", gambar: "/gantungan baju.png" },
    { id: 5, nama: "Standing Hanger Kayu", pengrajin: "Bapak Jaka", harga: "Rp 250.000", gambar: "/gantungan.png" },
    { id: 6, nama: "Kursi Bambu Tradisional", pengrajin: "Hj. Enok Sukaesih", harga: "Rp 120.000", gambar: "/kursi.png" },
    { id: 7, nama: "Nakas / Meja Tidur", pengrajin: "Bapak Yayat", harga: "Rp 450.000", gambar: "/meja tidur.png" },
    { id: 8, nama: "Meja Plywood Kaki Besi", pengrajin: "Pengrajin Lokal Tasik", harga: "Rp 550.000", gambar: "/meja.png" },
    { id: 9, nama: "Rak Dinding Custom", pengrajin: "Hj. Enok Sukaesih", harga: "Rp 1.800.000", gambar: "/rak.png" }
  ];

  return (
    <main className="min-h-screen bg-[#F9F6F0]">
      <Navbar />
      
      {/* Hero Section */}
      <div 
        className="relative w-full h-[500px] flex items-center justify-center text-center px-6"
        style={{ 
          backgroundImage: "url('/Section.png')",
          backgroundSize: "cover",
          backgroundPosition: "center"
        }}
      >
        <div className="absolute inset-0 bg-black/30"></div>
        <div className="relative z-10 flex flex-col items-center gap-4 mt-8">
          <h1 className="text-4xl md:text-5xl font-bold text-white tracking-wide drop-shadow-lg">
            Wujudkan Aksesoris Kamar <br /> Kayu Impianmu!
          </h1>
          <p className="text-base md:text-lg text-gray-100 max-w-2xl drop-shadow-md">
            Dibuat langsung oleh tangan-tangan ahli pengrajin lokal Tasikmalaya.
          </p>
          <div className="pt-6">
            <Link href="/custom">
              <button className="px-8 py-3 bg-[#2E4A3B] text-white font-semibold rounded-lg shadow-lg hover:bg-green-900 transition cursor-pointer">
              Mulai Custom Order
              </button>
            </Link>
          </div>
        </div>
      </div>

      {/* Section Inspirasi Karya Lokal */}
      <section className="max-w-6xl mx-auto px-6 py-20 text-center">
        <h2 className="text-3xl font-bold text-[#4A3623] mb-2">
          Inspirasi Karya Lokal
        </h2>
        <p className="text-[#6B5A4B] font-medium mb-12">
          Cek portfolio pengrajin kami
        </p>

        {/* Grid Container 9 Produk */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
          {produkLokal.map((produk) => (
            <div key={produk.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden text-left hover:shadow-xl transition-all duration-300 flex flex-col group cursor-pointer">
              
              {/* Gambar Produk */}
              <div className="relative w-full h-72 bg-gray-100 overflow-hidden">
                <Image 
                  src={produk.gambar} 
                  alt={produk.nama} 
                  fill 
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Detail Produk */}
              <div className="p-6 flex flex-col gap-1">
                <h3 className="font-bold text-lg text-[#4A3623]">
                  {produk.nama}
                </h3>
                <p className="text-sm text-gray-500 mb-3">
                  Pengrajin: {produk.pengrajin}
                </p>
                <p className="font-extrabold text-[#2E4A3B] mt-auto text-lg">
                  {produk.harga}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>
      
      {/* Footer */}
      <footer className="bg-white py-10 text-center border-t border-gray-100">
        <p className="text-[#4A3623] font-bold">KriyaRoom &copy; 2026</p>
      </footer>
    </main>
  );
}