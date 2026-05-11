"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { supabase } from "../lib/supabase";
import Navbar from "../components/Navbar";
import Link from "next/link";

function CheckoutContent() {
  const searchParams = useSearchParams();
  
  // State untuk mengontrol tampilan
  const [isSaved, setIsSaved] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [pesanError, setPesanError] = useState("");
  const [metodeBayar, setMetodeBayar] = useState("transfer_bca"); // Default metode

  // Tangkap data dari URL
  const item = searchParams.get('item');
  const material = searchParams.get('material');
  const price = searchParams.get('price');
  const p = searchParams.get('p') || "0";
  const l = searchParams.get('l') || "0";
  const t = searchParams.get('t') || "0";

  // FUNGSI BAYAR (Baru jalan kalau tombol diklik)
  const handleBayar = async () => {
    setIsProcessing(true);
    setPesanError("");

    try {
      const { data: { session } } = await supabase.auth.getSession();
      const namaUser = session?.user?.user_metadata?.nama_lengkap || "Pelanggan KriyaRoom";

      const { error } = await supabase
        .from('pesanan')
        .insert([
          {
            nama_produk: item,
            bahan_kayu: material,
            total_harga: price ? parseFloat(price) : 0,
            panjang: parseFloat(p),
            lebar: parseFloat(l),
            tinggi: parseFloat(t),
            status: 'Menunggu Produksi',
            nama_pemesan: namaUser
          }
        ]);

      if (error) throw error;

      // Kalau sukses simpan ke database, ganti tampilan ke halaman sukses
      setIsSaved(true);
    } catch (error: any) {
      console.error("Gagal:", error);
      setPesanError("Aduh, pembayaran gagal diproses. Coba lagi ya.");
    } finally {
      setIsProcessing(false);
    }
  };

  // --- TAMPILAN 1: HALAMAN SUKSES (Muncul setelah bayar) ---
  if (isSaved) {
    return (
      <div className="flex items-center justify-center py-20 px-6">
        <div className="bg-white p-10 rounded-3xl shadow-xl w-full max-w-lg text-center border border-gray-100">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <span className="text-4xl text-green-600">✓</span>
          </div>
          <h2 className="text-2xl font-black text-[#4A3623] mb-2">Pesanan Berhasil Dibuat! 🎉</h2>
          <p className="text-gray-500 mb-8">
            Terima kasih! Pesanan <b>{item} ({material})</b> kustom kamu sudah kami terima dan akan segera diproses.
          </p>
          <Link href="/dashboard/pesanan">
            <button className="w-full px-8 py-4 bg-[#4A3623] text-white font-bold rounded-xl shadow-md hover:bg-black transition">
              Lihat Pesanan Saya
            </button>
          </Link>
        </div>
      </div>
    );
  }

  // --- TAMPILAN 2: HALAMAN CHECKOUT & PEMBAYARAN (Muncul pertama kali) ---
  return (
    <div className="max-w-3xl mx-auto px-6 py-12">
      <Link href="/custom" className="text-sm font-bold text-[#4A3623] hover:underline mb-4 inline-block">← Batal & Kembali</Link>
      <h1 className="text-3xl font-black text-[#4A3623] mb-8">Konfirmasi Pembayaran</h1>

      {pesanError && (
        <div className="bg-red-100 text-red-700 p-4 rounded-xl mb-6 font-bold text-sm">
          {pesanError}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Rincian Pesanan */}
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 h-fit">
          <h2 className="text-xl font-bold text-[#4A3623] mb-6">Rincian Pesanan</h2>
          
          <div className="space-y-4 mb-6">
            <div className="flex justify-between border-b border-gray-100 pb-2">
              <span className="text-gray-500">Produk</span>
              <span className="font-bold text-[#4A3623] capitalize">{item}</span>
            </div>
            <div className="flex justify-between border-b border-gray-100 pb-2">
              <span className="text-gray-500">Bahan Kayu</span>
              <span className="font-bold text-[#4A3623] capitalize">{material}</span>
            </div>
            <div className="flex justify-between border-b border-gray-100 pb-2">
              <span className="text-gray-500">Dimensi (P x L x T)</span>
              <span className="font-bold text-[#4A3623]">{p} x {l} x {t} cm</span>
            </div>
          </div>

          <div className="bg-[#F9F6F0] p-4 rounded-xl text-center border border-[#e8dfd5]">
            <p className="text-xs text-gray-500 uppercase font-bold mb-1">Total Tagihan</p>
            <p className="text-2xl font-black text-green-700">Rp {price ? parseFloat(price).toLocaleString('id-ID') : 0}</p>
          </div>
        </div>

        {/* Metode Pembayaran */}
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 h-fit">
          <h2 className="text-xl font-bold text-[#4A3623] mb-6">Metode Pembayaran</h2>
          
          <div className="space-y-3 mb-8">
            <label className={`flex items-center p-4 border rounded-xl cursor-pointer transition ${metodeBayar === 'transfer_bca' ? 'border-[#4A3623] bg-[#F9F6F0]' : 'border-gray-200'}`}>
              <input type="radio" name="metode" value="transfer_bca" checked={metodeBayar === 'transfer_bca'} onChange={(e) => setMetodeBayar(e.target.value)} className="mr-3" />
              <span className="font-bold text-[#4A3623]">Transfer Bank BCA</span>
            </label>
            <label className={`flex items-center p-4 border rounded-xl cursor-pointer transition ${metodeBayar === 'qris' ? 'border-[#4A3623] bg-[#F9F6F0]' : 'border-gray-200'}`}>
              <input type="radio" name="metode" value="qris" checked={metodeBayar === 'qris'} onChange={(e) => setMetodeBayar(e.target.value)} className="mr-3" />
              <span className="font-bold text-[#4A3623]">QRIS (Gopay/OVO/Dana)</span>
            </label>
          </div>

          <button 
            onClick={handleBayar}
            disabled={isProcessing}
            className={`w-full py-4 text-white font-bold rounded-xl shadow-md transition-all ${isProcessing ? 'bg-gray-400' : 'bg-[#4A3623] hover:bg-black'}`}
          >
            {isProcessing ? "Memproses..." : "Bayar Sekarang"}
          </button>
        </div>
      </div>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <main className="min-h-screen bg-[#F9F6F0]">
      <Navbar />
      <Suspense fallback={<div className="text-center py-20 font-bold text-[#4A3623]">Menyiapkan Halaman Pembayaran...</div>}>
        <CheckoutContent />
      </Suspense>
    </main>
  );
}