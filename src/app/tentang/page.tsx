import Navbar from "../components/Navbar";

export default function Tentang() {
  return (
    <main className="min-h-screen bg-[#F9F6F0]">
      <Navbar />
      <div className="max-w-4xl mx-auto px-6 py-20">
        <div className="bg-white p-12 rounded-3xl shadow-sm text-center">
          <h1 className="text-4xl font-bold text-[#4A3623] mb-6">Cerita KriyaRoom</h1>
          <p className="text-lg text-gray-600 leading-relaxed mb-8">
            KriyaRoom lahir dari sebuah keinginan sederhana: menjembatani kesenjangan antara keahlian tangan pengrajin kayu Tasikmalaya dengan kebutuhan furniture modern. 
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
            <div className="p-6 bg-[#F9F6F0] rounded-xl">
              <h3 className="font-bold text-[#4A3623] mb-2">Kearifan Lokal</h3>
              <p className="text-sm text-gray-500">Memberdayakan tangan-tangan ahli lokal.</p>
            </div>
            <div className="p-6 bg-[#F9F6F0] rounded-xl">
              <h3 className="font-bold text-[#4A3623] mb-2">Transparansi</h3>
              <p className="text-sm text-gray-500">Harga jujur berdasarkan dimensi dan bahan.</p>
            </div>
            <div className="p-6 bg-[#F9F6F0] rounded-xl">
              <h3 className="font-bold text-[#4A3623] mb-2">Kustomisasi</h3>
              <p className="text-sm text-gray-500">Furnitur yang benar-benar mewakili diri Anda.</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}