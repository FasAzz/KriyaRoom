"use client";
import Link from "next/link";
import Navbar from "../components/Navbar";
import { useState } from "react";
import { supabase } from "../lib/supabase";

export default function RegisterPage() {
  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false); // State baru untuk notif sukses

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    const { error } = await supabase.auth.signUp({
      email: email,
      password: password,
      options: { 
        data: { 
          nama_lengkap: nama,
          role: "customer" // <-- BARIS INI YANG DITAMBAHIN
        } 
      }
    });

    setIsLoading(false);

    if (error) {
      alert("Error: " + error.message);
    } else {
      setIsSuccess(true); // Ganti alert dengan tampilan sukses
    }
  };

  if (isSuccess) {
  return (
    <main className="min-h-screen bg-[#F9F6F0]">
      <Navbar />
      <div className="flex items-center justify-center py-20 px-6">
        <div className="bg-white p-10 rounded-3xl shadow-xl w-full max-w-md text-center border-2 border-[#2E4A3B] animate-fade-in">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-[#2E4A3B]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path>
            </svg>
          </div>
          <h2 className="text-2xl font-black text-[#4A3623] mb-2">Pendaftaran Berhasil!</h2>
          <p className="text-gray-600 mb-8 text-sm leading-relaxed">
            Akun kamu sudah siap digunakan. Tidak perlu verifikasi email, kamu bisa langsung masuk ke Dashboard KriyaRoom.
          </p>
          <Link href="/login">
            <button className="w-full py-4 bg-[#4A3623] text-white font-bold rounded-xl shadow-md hover:bg-black transition-all">
              Masuk Sekarang
            </button>
          </Link>
        </div>
      </div>
    </main>
  );
}

  return (
    <main className="min-h-screen bg-[#F9F6F0]">
      <Navbar />
      <div className="flex items-center justify-center py-20 px-6">
        <div className="bg-white p-10 rounded-3xl shadow-xl w-full max-w-md border border-gray-100">
          <div className="text-center mb-10">
            <h1 className="text-3xl font-black text-[#4A3623] mb-2">Daftar Akun</h1>
            <p className="text-gray-500 text-sm">Gabung jadi bagian dari KriyaRoom</p>
          </div>
          <form onSubmit={handleRegister} className="space-y-5">
            <div>
              <label className="block text-sm font-bold text-[#4A3623] mb-2">Nama Lengkap</label>
              <input type="text" required value={nama} onChange={(e) => setNama(e.target.value)} placeholder="Nama Lengkap" className="w-full p-4 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-[#4A3623]" />
            </div>
            <div>
              <label className="block text-sm font-bold text-[#4A3623] mb-2">Email</label>
              <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="email@gmail.com" className="w-full p-4 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-[#4A3623]" />
            </div>
            <div>
              <label className="block text-sm font-bold text-[#4A3623] mb-2">Password</label>
              <input type="password" required minLength={6} value={password} onChange={(e) => setPassword(e.target.value)} placeholder="Minimal 6 karakter" className="w-full p-4 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-[#4A3623]" />
            </div>
            <button type="submit" disabled={isLoading} className={`w-full py-4 text-white font-bold rounded-xl shadow-lg mt-4 transition ${isLoading ? 'bg-gray-400' : 'bg-[#2E4A3B] hover:bg-green-900'}`}>
              {isLoading ? "Memproses..." : "Buat Akun Sekarang"}
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}