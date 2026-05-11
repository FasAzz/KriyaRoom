"use client";

import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";
import Navbar from "../../components/Navbar";
import Link from "next/link";

export default function UpdateProgresPage() {
  const [pesanan, setPesanan] = useState<any[]>([]);
  const [selectedId, setSelectedId] = useState("");
  const [catatan, setCatatan] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    const fetchPesananAktif = async () => {
      const { data } = await supabase
        .from('pesanan')
        .select('id, nama_produk, nama_pemesan, bahan_kayu')
        .in('status', ['Menunggu Produksi', 'Diproses']);
      setPesanan(data || []);
    };
    fetchPesananAktif();
  }, []);

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedId) return alert("Pilih pesanan siapa yang mau di-update!");

    setIsUploading(true);

    // INI YANG BARU: Kirim catatan ke database sekaligus ubah status jadi Diproses
    const { error } = await supabase
      .from('pesanan')
      .update({ 
        catatan_progres: catatan,
        status: 'Diproses' // Otomatis ubah status biar ga perlu klik 2 kali
      })
      .eq('id', selectedId);

    if (error) {
      alert("Gagal mengirim catatan: " + error.message);
      setIsUploading(false);
      return;
    }

    // SIMULASI UPLOAD FOTO
    setTimeout(() => {
      setIsUploading(false);
      setIsSuccess(true);
      setCatatan("");
      setSelectedId("");
      
      setTimeout(() => setIsSuccess(false), 3000);
    }, 2000);
  };

  return (
    <main className="min-h-screen bg-[#F9F6F0]">
      <Navbar />
      <div className="max-w-3xl mx-auto px-6 py-12">
        <Link href="/dashboard" className="text-sm font-bold text-[#4A3623] hover:underline mb-4 inline-block">← Kembali ke Dashboard</Link>
        <h1 className="text-3xl font-black text-[#4A3623] mb-8">Kirim Progres Pengerjaan</h1>

        <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100">
          {isSuccess ? (
            <div className="text-center py-10 animate-fade-in">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-4xl text-green-600">✓</span>
              </div>
              <h2 className="text-2xl font-bold text-[#4A3623] mb-2">Progres Terkirim!</h2>
              <p className="text-gray-500">Catatan progres berhasil dikirim ke pelanggan.</p>
              <button onClick={() => setIsSuccess(false)} className="mt-6 px-6 py-2 bg-gray-100 text-[#4A3623] font-bold rounded-lg hover:bg-gray-200">Update Pesanan Lain</button>
            </div>
          ) : (
            <form onSubmit={handleUpload} className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-[#4A3623] mb-2">Pilih Pesanan Klien</label>
                <select value={selectedId} onChange={(e) => setSelectedId(e.target.value)} className="w-full p-4 border border-gray-300 rounded-xl bg-white outline-none focus:border-[#4A3623]" required>
                  <option value="" disabled>-- Pilih Pesanan yang Sedang Dikerjakan --</option>
                  {pesanan.map((p) => (
                    <option key={p.id} value={p.id}>{p.nama_produk} ({p.bahan_kayu}) - Pemesan: {p.nama_pemesan || "Pelanggan"}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-[#4A3623] mb-2">Upload Foto Terbaru (Simulasi)</label>
                <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center bg-gray-50 hover:bg-gray-100 transition cursor-pointer">
                  <input type="file" accept="image/*" className="w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-[#4A3623] file:text-white hover:file:bg-black cursor-pointer" required />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-[#4A3623] mb-2">Catatan Progres Untuk Pelanggan</label>
                <textarea 
                  value={catatan}
                  onChange={(e) => setCatatan(e.target.value)}
                  placeholder="Misal: Rangka meja sudah selesai dibuat, besok masuk tahap pengamplasan dan cat..."
                  className="w-full p-4 border border-gray-300 rounded-xl outline-none focus:border-[#4A3623] h-24"
                  required
                ></textarea>
              </div>

              <button type="submit" disabled={isUploading} className={`w-full py-4 text-white font-bold rounded-xl shadow-md transition-all ${isUploading ? 'bg-gray-400' : 'bg-[#4A3623] hover:bg-black'}`}>
                {isUploading ? "Mengirim Data..." : "Kirim Progres Sekarang"}
              </button>
            </form>
          )}
        </div>
      </div>
    </main>
  );
}