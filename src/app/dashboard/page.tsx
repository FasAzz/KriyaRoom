"use client";

import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import { useRouter } from "next/navigation";
import Link from "next/link";
import Navbar from "../components/Navbar";

export default function Dashboard() {
  const [user, setUser] = useState<any>(null);
  const [role, setRole] = useState<string>("");
  const [loading, setLoading] = useState(true);
  const [totalPendapatan, setTotalPendapatan] = useState(0);
  const router = useRouter();

  useEffect(() => {
    const fetchUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        router.push("/login");
        return;
      }
      const currentUser = session.user;
      setUser(currentUser);
      
      const currentRole = currentUser.user_metadata?.role || "customer";
      setRole(currentRole);

      // Kalau admin, hitung total pendapatan dari tabel pesanan
      if (currentRole === "admin") {
        const { data, error } = await supabase.from('pesanan').select('total_harga');
        if (!error && data) {
          const total = data.reduce((sum, item) => sum + (item.total_harga || 0), 0);
          setTotalPendapatan(total);
        }
      }

      setLoading(false);
    };
    fetchUser();
  }, [router]);

  if (loading) {
    return <div className="min-h-screen bg-[#F9F6F0] flex items-center justify-center font-bold text-[#4A3623]">Memuat Dashboard...</div>;
  }

  return (
    <main className="min-h-screen bg-[#F9F6F0]">
      <Navbar />
      
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="mb-10">
          <span className="px-3 py-1 bg-[#4A3623] text-white text-[10px] font-black uppercase rounded-full tracking-wider">
            Akses: {role}
          </span>
          <h1 className="text-4xl font-black text-[#4A3623] mt-4 flex items-center gap-2">
            Halo, {user?.user_metadata?.nama_lengkap || "Pengguna"}!
          </h1>
          <p className="text-gray-500 mt-2">Selamat datang di KriyaRoom.</p>
        </div>

        {/* --- TAMPILAN KHUSUS ADMIN --- */}
        {role === "admin" && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-[#4A3623] p-8 rounded-3xl shadow-lg flex flex-col justify-between text-white">
              <div>
                <p className="text-sm text-[#E8DFD5] mb-2 font-bold">Total Pendapatan</p>
                <h2 className="text-4xl font-black mb-6">Rp {totalPendapatan.toLocaleString()}</h2>
              </div>
              <Link href="/dashboard/transaksi">
                <button className="px-5 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm font-bold transition">Detail Pesanan →</button>
              </Link>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold text-[#4A3623] mb-2">Kelola Pengguna</h3>
                <p className="text-gray-500 text-sm mb-6">Atur data customer dan kelola akses mitra pengrajin.</p>
              </div>
              <Link href="/dashboard/pengguna">
                <button className="w-full py-3 bg-[#4A3623] text-white font-bold rounded-xl hover:bg-black transition shadow-md">
                  Manajemen User
                </button>
              </Link>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold text-[#4A3623] mb-2">Kelola Katalog</h3>
                <p className="text-gray-500 text-sm mb-6">Tambah atau hapus produk dari halaman utama.</p>
              </div>
              <Link href="/dashboard/katalog">
                <button className="w-full py-3 bg-[#4A3623] text-white font-bold rounded-xl hover:bg-black transition shadow-md">
                  Edit Katalog
                </button>
              </Link>
            </div>
          </div>
        )}

        {/* --- TAMPILAN KHUSUS PENGRAJIN --- */}
        {role === "pengrajin" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-[#4A3623] flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold text-[#4A3623] mb-2">Daftar Pesanan Masuk</h3>
                <p className="text-gray-500 text-sm mb-6">Cek detail dimensi dan bahan pesanan klien yang siap diproduksi.</p>
              </div>
              <Link href="/dashboard/pesanan">
                <button className="w-full py-4 bg-[#4A3623] text-white font-bold rounded-xl hover:bg-black transition">
                  Lihat Antrean Produksi
                </button>
              </Link>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex flex-col justify-between">
              <div>
                <h3 className="text-xl font-bold text-[#4A3623] mb-2">Update Progres</h3>
                <p className="text-gray-500 text-sm mb-6">Kirim foto progres pengerjaan ke pelanggan.</p>
              </div>
              <Link href="/dashboard/progres">
                <button className="w-full py-4 bg-gray-100 text-[#4A3623] font-bold rounded-xl hover:bg-gray-200 transition">
                  Upload Progres
                </button>
              </Link>
            </div>
          </div>
        )}

        {/* --- TAMPILAN KHUSUS CUSTOMER --- */}
        {role === "customer" && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
              <div className="w-12 h-12 bg-amber-100 rounded-2xl flex items-center justify-center mb-4 text-amber-700 font-bold text-xl">1</div>
              <h3 className="text-xl font-bold text-[#4A3623] mb-2">Buat Custom Baru</h3>
              <p className="text-gray-500 text-sm mb-6">Rancang furnitur impianmu dengan ukuran yang presisi.</p>
              <Link href="/custom">
                <button className="w-full py-3 bg-[#4A3623] text-white font-bold rounded-xl hover:bg-black transition">
                  Mulai Kustomisasi
                </button>
              </Link>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100">
              <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center mb-4 text-blue-700 font-bold text-xl">2</div>
              <h3 className="text-xl font-bold text-[#4A3623] mb-2">Pesanan Saya</h3>
              <p className="text-gray-500 text-sm mb-6">Pantau proses pengerjaan furnitur oleh pengrajin.</p>
              <Link href="/dashboard/pesanan">
                <button className="w-full py-3 bg-[#4A3623] text-white font-bold rounded-xl hover:bg-black transition">
                  Lihat Status Pesanan
                </button>
              </Link>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center mb-4 text-green-700 font-bold text-xl">3</div>
                <h3 className="text-xl font-bold text-[#4A3623] mb-2">Pengaturan Akun</h3>
                <p className="text-gray-500 text-sm mb-6">Kelola keamanan dan profil lengkapmu.</p>
              </div>
              
              <Link href="/dashboard/profil">
                <button className="w-full py-3 bg-gray-100 text-[#4A3623] font-bold rounded-xl hover:bg-gray-200 transition">
                  Edit Profil →
                </button>
              </Link>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}