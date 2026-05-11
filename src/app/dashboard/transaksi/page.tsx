"use client";

import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";
import Navbar from "../../components/Navbar";
import Link from "next/link";

export default function LaporanTransaksi() {
  const [transaksi, setTransaksi] = useState<any[]>([]);
  const [totalPendapatan, setTotalPendapatan] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTransaksi = async () => {
      const { data, error } = await supabase
        .from('pesanan')
        .select('*')
        .order('created_at', { ascending: false });

      if (!error && data) {
        setTransaksi(data);
        // Hitung ulang totalnya khusus untuk halaman ini
        const total = data.reduce((sum, item) => sum + (item.total_harga || 0), 0);
        setTotalPendapatan(total);
      }
      setLoading(false);
    };
    fetchTransaksi();
  }, []);

  return (
    <main className="min-h-screen bg-[#F9F6F0]">
      <Navbar />
      <div className="max-w-6xl mx-auto px-6 py-12">
        <Link href="/dashboard" className="text-sm font-bold text-[#4A3623] hover:underline mb-4 inline-block">
          ← Kembali ke Dashboard
        </Link>
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-black text-[#4A3623]">Laporan Keuangan</h1>
            <p className="text-gray-500 mt-2">Rekapitulasi seluruh transaksi masuk dari pelanggan.</p>
          </div>
          <div className="bg-[#4A3623] text-white px-6 py-3 rounded-xl shadow-md">
            <span className="text-sm text-[#E8DFD5] block mb-1">Total Omset</span>
            <span className="text-xl font-black">Rp {totalPendapatan.toLocaleString('id-ID')}</span>
          </div>
        </div>

        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[800px]">
              <thead>
                <tr className="bg-[#4A3623] text-white">
                  <th className="p-5">Tanggal</th>
                  <th className="p-5">Nama Pelanggan</th>
                  <th className="p-5">Produk Custom</th>
                  <th className="p-5">Nominal Transaksi</th>
                  <th className="p-5 text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {loading ? (
                  <tr>
                    <td colSpan={5} className="p-10 text-center text-gray-500 font-bold">Memuat data transaksi...</td>
                  </tr>
                ) : transaksi.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="p-10 text-center text-gray-500 font-bold">Belum ada transaksi masuk.</td>
                  </tr>
                ) : (
                  transaksi.map((item) => (
                    <tr key={item.id} className="hover:bg-gray-50 transition">
                      <td className="p-5 text-sm text-gray-600">
                        {new Date(item.created_at).toLocaleDateString('id-ID', {
                          day: 'numeric', month: 'long', year: 'numeric'
                        })}
                      </td>
                      <td className="p-5 font-bold text-[#4A3623]">{item.nama_pemesan || "Pelanggan Umum"}</td>
                      <td className="p-5 text-sm text-gray-600 capitalize">
                        {item.nama_produk} ({item.bahan_kayu})
                      </td>
                      <td className="p-5 font-black text-green-700">
                        Rp {item.total_harga?.toLocaleString('id-ID')}
                      </td>
                      <td className="p-5 text-center">
                        <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${
                          item.status === 'Selesai' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                        }`}>
                          {item.status || "Menunggu"}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  );
}