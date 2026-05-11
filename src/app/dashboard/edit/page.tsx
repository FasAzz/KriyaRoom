"use client";
import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";
import Navbar from "../../components/Navbar";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function EditProfile() {
  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error', msg: string } | null>(null);
  const router = useRouter();

  useEffect(() => {
    const fetchUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (!session) {
        router.push("/login");
      } else {
        setNama(session.user.user_metadata?.nama_lengkap || "");
        setEmail(session.user.email || "");
      }
    };
    fetchUser();
  }, [router]);

  const handleUpdate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus(null);

    // 1. Siapkan data update
    const updateData: any = {
      data: { nama_lengkap: nama }
    };

    // 2. Jika password diisi, masukkan ke proses update
    if (password) {
      if (password.length < 6) {
        setStatus({ type: 'error', msg: 'Password minimal harus 6 karakter ya!' });
        setLoading(false);
        return;
      }
      updateData.password = password;
    }

    const { error } = await supabase.auth.updateUser(updateData);

    if (error) {
      setStatus({ type: 'error', msg: error.message });
    } else {
      setStatus({ type: 'success', msg: 'Profil dan keamanan berhasil diperbarui!' });
      setPassword(""); // Kosongkan field password setelah sukses
    }
    setLoading(false);
  };

  return (
    <main className="min-h-screen bg-[#F9F6F0]">
      <Navbar />
      <div className="max-w-xl mx-auto px-6 py-12">
        <Link href="/dashboard" className="text-sm font-bold text-[#4A3623] hover:underline mb-6 inline-block">
          ← Kembali ke Dashboard
        </Link>

        <div className="bg-white p-10 rounded-3xl shadow-xl border border-gray-100">
          <h2 className="text-2xl font-black text-[#4A3623] mb-2">Pengaturan Akun</h2>
          <p className="text-gray-500 text-sm mb-8">Perbarui informasi nama atau ganti password keamanan kamu.</p>
          
          {/* NOTIFIKASI ESTETIK (PENGGANTI ALERT) */}
          {status && (
            <div className={`mb-8 p-4 rounded-xl flex items-center gap-3 animate-fade-in ${
              status.type === 'success' ? 'bg-green-50 border border-green-200 text-green-700' : 'bg-red-50 border border-red-200 text-red-700'
            }`}>
              <div className={`w-6 h-6 rounded-full flex items-center justify-center font-bold ${status.type === 'success' ? 'bg-green-200' : 'bg-red-200'}`}>
                {status.type === 'success' ? '✓' : '!'}
              </div>
              <p className="text-sm font-bold">{status.msg}</p>
            </div>
          )}

          <form onSubmit={handleUpdate} className="space-y-6">
            <div>
              <label className="block text-sm font-bold text-[#4A3623] mb-2">Email</label>
              <input 
                type="text" 
                disabled 
                value={email}
                className="w-full p-4 bg-gray-50 border border-gray-100 rounded-xl text-gray-400 cursor-not-allowed italic"
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-[#4A3623] mb-2">Nama Lengkap</label>
              <input 
                type="text" 
                required
                value={nama}
                onChange={(e) => setNama(e.target.value)}
                placeholder="Masukkan nama lengkap"
                className="w-full p-4 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-[#4A3623] transition"
              />
            </div>

            <hr className="border-gray-100" />

            <div>
              <label className="block text-sm font-bold text-[#4A3623] mb-2">Ganti Password (Opsional)</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Isi jika ingin ganti password baru"
                className="w-full p-4 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-[#4A3623] transition"
              />
              <p className="text-[10px] text-gray-400 mt-2 italic">*Kosongkan jika tidak ingin mengubah password</p>
            </div>

            <button 
              type="submit"
              disabled={loading}
              className={`w-full py-4 text-white font-bold rounded-xl shadow-md transition-all active:scale-95 ${loading ? 'bg-gray-400' : 'bg-[#4A3623] hover:bg-black'}`}
            >
              {loading ? "Menyimpan Perubahan..." : "Simpan Perubahan"}
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}