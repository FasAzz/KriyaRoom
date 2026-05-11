"use client";

import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";
import Navbar from "../../components/Navbar";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function DaftarPesanan() {
  const [pesanan, setPesanan] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [role, setRole] = useState("");
  const router = useRouter();

  const ambilData = async (userEmail: string, userRole: string) => {
    setLoading(true);
    let query = supabase.from('pesanan').select('*').order('created_at', { ascending: false });

    // JIKA CUSTOMER: Cuma boleh liat pesanan dia sendiri (Opsional, tergantung setting Supabase kamu)
    // if (userRole === "customer") {
    //   query = query.eq('email_pemesan', userEmail); 
    // }

    const { data, error } = await query;
    if (!error) setPesanan(data || []);
    setLoading(false);
  };

  useEffect(() => {
    const init = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) return router.push("/login");
      
      const currentRole = session.user.user_metadata?.role || "customer";
      setRole(currentRole);
      ambilData(session.user.email || "", currentRole);
    };
    init();
  }, [router]);

  const updateStatus = async (id: string, statusBaru: string) => {
    const { error } = await supabase.from('pesanan').update({ status: statusBaru }).eq('id', id);
    if (!error) ambilData("", role);
  };

  return (
    <main className="min-h-screen bg-[#F9F6F0]">
      <Navbar />
      <div className="max-w-6xl mx-auto px-6 py-12">
        <Link href="/dashboard" className="text-sm font-bold text-[#4A3623] hover:underline mb-4 inline-block">← Kembali</Link>
        
        <h1 className="text-3xl font-black text-[#4A3623] mb-8">
          {role === "customer" ? "Daftar Pesanan Saya" : "Manajemen Produksi"}
        </h1>

        <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden text-sm md:text-base">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[800px]">
              <thead>
                <tr className="bg-[#4A3623] text-white">
                  <th className="p-5 whitespace-nowrap">Produk</th>
                  <th className="p-5 whitespace-nowrap">Dimensi</th>
                  <th className="p-5 whitespace-nowrap">Harga</th>
                  <th className="p-5 whitespace-nowrap">Status Saat Ini</th>
                  
                  {/* SEMBUNYIKAN JUDUL KOLOM "AKSI" DARI CUSTOMER */}
                  {role !== "customer" && (
                    <th className="p-5 text-center whitespace-nowrap">Aksi (Update)</th>
                  )}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {pesanan.length === 0 && !loading && (
                  <tr>
                    <td colSpan={5} className="p-10 text-center text-gray-500 font-bold">
                      Belum ada data pesanan saat ini.
                    </td>
                  </tr>
                )}
                
                {pesanan.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50 transition">
                    <td className="p-5">
                      <div className="font-bold text-[#4A3623] capitalize">{item.nama_produk} ({item.bahan_kayu})</div>
                      <div className="text-[11px] text-gray-400 font-normal italic mt-1">
                        Pemesan: {item.nama_pemesan || 'Pelanggan Umum'}
                      </div>
                    </td>
                    <td className="p-5 text-sm text-gray-600 whitespace-nowrap">
                      {item.panjang}x{item.lebar}x{item.tinggi} cm
                    </td>
                    <td className="p-5 font-bold text-green-700 whitespace-nowrap">
                      Rp {item.total_harga?.toLocaleString()}
                    </td>
                    <td className="p-5 min-w-[250px]">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase ${
                        item.status === 'Selesai' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                      }`}>
                        {item.status || "Menunggu"}
                      </span>
                      
                      {/* --- KOTAK PESAN PENGRAJIN (MUNCUL KALAU ADA CATATAN) --- */}
                      {item.catatan_progres && (
                        <div className="mt-3 text-[11px] text-[#4A3623] bg-[#F9F6F0] p-3 rounded-lg border border-[#e8dfd5] leading-relaxed">
                          <span className="font-bold block mb-1">Pesan Pengrajin:</span>
                          {item.catatan_progres}
                        </div>
                      )}
                    </td>
                    
                    {/* SEMBUNYIKAN TOMBOL "PROSES" & "SELESAI" DARI CUSTOMER */}
                    {role !== "customer" && (
                      <td className="p-5 flex justify-center gap-2">
                        <button 
                          onClick={() => updateStatus(item.id, "Diproses")}
                          className="px-3 py-2 bg-blue-600 text-white text-[10px] font-bold rounded-lg hover:bg-blue-800 transition"
                        >
                          Proses
                        </button>
                        <button 
                          onClick={() => updateStatus(item.id, "Selesai")}
                          className="px-3 py-2 bg-green-600 text-white text-[10px] font-bold rounded-lg hover:bg-green-800 transition"
                        >
                          Selesai
                        </button>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </main>
  );
}