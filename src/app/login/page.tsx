"use client";
import Link from "next/link";
import Navbar from "../components/Navbar";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "../lib/supabase";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState(""); // State buat nampilin pesan error estetik
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");

    const { error } = await supabase.auth.signInWithPassword({ email, password });

    if (error) {
      // Ubah pesan error bahasa inggris jadi bahasa indonesia yang santai
      if (error.message === "Invalid login credentials") {
        setErrorMsg("Email atau Password kamu kurang tepat nih.");
      } else {
        setErrorMsg(error.message);
      }
      setLoading(false);
    } else {
      router.push("/");
    }
  };

  return (
    <main className="min-h-screen bg-[#F9F6F0]">
      <Navbar />
      <div className="flex items-center justify-center py-20 px-6">
        <div className="bg-white p-10 rounded-3xl shadow-xl w-full max-w-md border border-gray-100">
          <div className="text-center mb-10">
            <h1 className="text-3xl font-black text-[#4A3623] mb-2">Selamat Datang</h1>
            <p className="text-gray-500 text-sm">Masuk ke akun KriyaRoom milikmu</p>
          </div>

          {/* Muncul kalau ada error pas login */}
          {errorMsg && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 text-red-600 rounded-xl text-sm text-center font-medium animate-fade-in">
              {errorMsg}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-sm font-bold text-[#4A3623] mb-2">Email</label>
              <input 
                type="email" 
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="email@gmail.com" 
                className="w-full p-4 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-[#4A3623] transition"
              />
            </div>
            <div>
              <label className="block text-sm font-bold text-[#4A3623] mb-2">Password</label>
              <input 
                type="password" 
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••" 
                className="w-full p-4 border border-gray-200 rounded-xl outline-none focus:ring-2 focus:ring-[#4A3623] transition"
              />
            </div>

            <button 
              type="submit" 
              disabled={loading}
              className={`w-full py-4 text-white font-bold rounded-xl shadow-lg mt-4 transition flex justify-center items-center ${loading ? 'bg-gray-400' : 'bg-[#4A3623] hover:bg-black'}`}
            >
              {loading ? "Memverifikasi..." : "Masuk Sekarang"}
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-sm text-gray-500">
              Belum punya akun?{" "}
              <Link href="/register" className="text-[#4A3623] font-bold hover:underline">
                Daftar di sini
              </Link>
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}