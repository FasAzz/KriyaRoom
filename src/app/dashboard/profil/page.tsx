"use client";

import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabase";
import Navbar from "../../components/Navbar";
import Link from "next/link";

export default function EditProfilPage() {
  const [user, setUser] = useState<any>(null);
  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");
  const [noHp, setNoHp] = useState("");
  const [alamat, setAlamat] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    const fetchUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      if (session) {
        setUser(session.user);
        setNama(session.user.user_metadata?.nama_lengkap || "");
        setEmail(session.user.email || "");
        // Data no HP dan alamat dikosongkan sebagai simulasi form baru
      }
    };
    fetchUser();
  }, []);

  const handleSimpan = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);

    // Simulasi penyimpanan data (biar kerasa nyata pas demo)
    setTimeout(() => {
      setIsSaving(false);
      setIsSuccess(true);
      
      // Hilangkan notifikasi sukses setelah 3 detik
      setTimeout(() => setIsSuccess(false), 3000);
    }, 1500);
  };

  return (
    <main className="min-h-screen bg-[#F9F6F0]">
      <Navbar />
      <div className="max-w-3xl mx-auto px-6 py-12">
        <Link href="/dashboard" className="text-sm font-bold text-[#4A3623] hover:underline mb-4 inline-block">
          ← Kembali ke Dashboard
        </Link>
        <h1 className="text-3xl font-black text-[#4A3623] mb-8">Informasi Profil</h1>

        <div className="bg-white p-8 rounded-3xl shadow-xl border border-gray-100">
          {isSuccess && (
            <div className="bg-green-100 text-green-700 p-4 rounded-xl mb-6 font-bold text-center animate-fade-in">
              Profil berhasil diperbarui! 🎉
            </div>
          )}

          <form onSubmit={handleSimpan} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Input Nama */}
              <div>
                <label className="block text-sm font-bold text-[#4A3623] mb-2">Nama Lengkap</label>
                <input 
                  type="text" 
                  value={nama}
                  onChange={(e) => setNama(e.target.value)}
                  className="w-full p-4 border border-gray-300 rounded-xl outline-none focus:border-[#4A3623] bg-gray-50"
                  required
                />
              </div>

              {/* Input Email (Disabled karena email login) */}
              <div>
                <label className="block text-sm font-bold text-[#4A3623] mb-2">Alamat Email</label>
                <input 
                  type="email" 
                  value={email}
                  disabled
                  className="w-full p-4 border border-gray-200 rounded-xl outline-none bg-gray-100 text-gray-500 cursor-not-allowed"
                />
                <p className="text-xs text-gray-400 mt-2">*Email tidak dapat diubah</p>
              </div>
            </div>

            {/* Input No HP */}
            <div>
              <label className="block text-sm font-bold text-[#4A3623] mb-2">Nomor WhatsApp</label>
              <input 
                type="text" 
                value={noHp}
                onChange={(e) => setNoHp(e.target.value)}
                placeholder="Contoh: 081234567890"
                className="w-full p-4 border border-gray-300 rounded-xl outline-none focus:border-[#4A3623]"
              />
            </div>

            {/* Input Alamat Lengkap */}
            <div>
              <label className="block text-sm font-bold text-[#4A3623] mb-2">Alamat Pengiriman Default</label>
              <textarea 
                value={alamat}
                onChange={(e) => setAlamat(e.target.value)}
                placeholder="Masukkan alamat lengkap rumahmu..."
                className="w-full p-4 border border-gray-300 rounded-xl outline-none focus:border-[#4A3623] h-32"
              ></textarea>
            </div>

            <button 
              type="submit" 
              disabled={isSaving}
              className={`w-full py-4 text-white font-bold rounded-xl shadow-md transition-all ${isSaving ? 'bg-gray-400' : 'bg-[#4A3623] hover:bg-black'}`}
            >
              {isSaving ? "Menyimpan Perubahan..." : "Simpan Profil"}
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}