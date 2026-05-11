"use client";

import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import Link from "next/link";
import { supabase } from "../lib/supabase"; 

export default function CustomOrder() {
  const [isAuthChecking, setIsAuthChecking] = useState(true); 
  const [needsLogin, setNeedsLogin] = useState(false); // State baru buat nampilin gembok

  const [kategori, setKategori] = useState("meja");
  const [bahan, setBahan] = useState("pinus");
  const [panjang, setPanjang] = useState("");
  const [lebar, setLebar] = useState("");
  const [tinggi, setTinggi] = useState("");
  const [totalHarga, setTotalHarga] = useState(0);
  
  useEffect(() => {
    const cekStatusLogin = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      
      if (!session) {
        setNeedsLogin(true); // Tampilkan halaman gembok
        setIsAuthChecking(false);
      } else {
        setIsAuthChecking(false);
      }
    };

    cekStatusLogin();
  }, []);

  const hitungHarga = () => {
    const p = parseFloat(panjang) || 0;
    const l = parseFloat(lebar) || 0;
    const t = parseFloat(tinggi) || 0;

    let multiplierBahan = 1;
    if (bahan === "pinus") multiplierBahan = 0.8;    
    if (bahan === "mahoni") multiplierBahan = 1.3;
    if (bahan === "jati") multiplierBahan = 2.2;     

    let hitungTotal = 0;

    if (kategori === "meja") {
      const luas = p * l;
      hitungTotal = ((luas * 60) + 150000) * multiplierBahan;
    } 
    else if (kategori === "lemari") {
      hitungTotal = (p * l * t) * 1.8 * multiplierBahan; 
    } 
    else if (kategori === "rak") {
      hitungTotal = (p * l * t) * 0.8 * multiplierBahan; 
    } 
    else if (kategori === "kursi") {
      hitungTotal = (75000 + ((p * l * t) * 0.5)) * multiplierBahan;
    }

    setTotalHarga(hitungTotal);
  };

  if (isAuthChecking) {
    return (
      <main className="min-h-screen bg-[#F9F6F0] flex items-center justify-center">
        <div className="flex flex-col items-center">
          <svg className="animate-spin h-10 w-10 text-[#4A3623] mb-4" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          <p className="text-[#4A3623] font-bold animate-pulse">Mengecek akses akun...</p>
        </div>
      </main>
    );
  }

  // --- TAMPILAN KALAU BELUM LOGIN (MENGGANTIKAN ALERT) ---
  if (needsLogin) {
    return (
      <main className="min-h-screen bg-[#F9F6F0]">
        <Navbar />
        <div className="flex items-center justify-center py-20 px-6">
          <div className="bg-white p-10 rounded-3xl shadow-xl w-full max-w-lg text-center border-2 border-[#4A3623] border-dashed">
            <div className="w-20 h-20 bg-amber-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-10 h-10 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"></path>
              </svg>
            </div>
            <h2 className="text-2xl font-black text-[#4A3623] mb-2">Halaman Terkunci</h2>
            <p className="text-gray-500 mb-8 leading-relaxed">
              Ups! Fitur KriyaRoom ini eksklusif untuk pelanggan terdaftar. Yuk, masuk ke akunmu dulu buat mulai kustomisasi furnitur idaman!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/login">
                <button className="w-full sm:w-auto px-8 py-4 bg-[#4A3623] text-white font-bold rounded-xl shadow-md hover:bg-black transition">
                  Masuk Akun
                </button>
              </Link>
              <Link href="/register">
                <button className="w-full sm:w-auto px-8 py-4 bg-white border-2 border-[#4A3623] text-[#4A3623] font-bold rounded-xl hover:bg-[#F9F6F0] transition">
                  Daftar Baru
                </button>
              </Link>
            </div>
          </div>
        </div>
      </main>
    );
  }

  // --- TAMPILAN UTAMA KALAU SUDAH LOGIN ---
  return (
    <main className="min-h-screen bg-[#F9F6F0]">
      <Navbar />
      <div className="max-w-3xl mx-auto px-6 py-16">
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
          <h1 className="text-3xl font-bold text-[#4A3623] mb-2 text-center">Kalkulator KriyaRoom</h1>
          <p className="text-gray-500 mb-8 text-center text-sm">Hitung estimasi biaya kustomisasi furnitur kayu Anda secara otomatis.</p>

          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-[#4A3623] mb-2">Jenis Furnitur</label>
                <select 
                  value={kategori}
                  onChange={(e) => setKategori(e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2E4A3B] bg-white outline-none"
                >
                  <option value="meja">Meja Kerja / Makan</option>
                  <option value="kursi">Kursi / Stool</option>
                  <option value="rak">Rak / Ambalan Dinding</option>
                  <option value="lemari">Lemari Kecil / Nakas</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-[#4A3623] mb-2">Pilihan Bahan</label>
                <select 
                  value={bahan}
                  onChange={(e) => setBahan(e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[#2E4A3B] bg-white outline-none"
                >
                  <option value="pinus">Kayu Pinus (Best Seller)</option>
                  <option value="mahoni">Kayu Mahoni</option>
                  <option value="jati">Kayu Jati Premium</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div>
                <label className="block text-sm font-bold text-[#4A3623] mb-1">Panjang (cm)</label>
                <input 
                  type="number" 
                  value={panjang}
                  onChange={(e) => setPanjang(e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-lg outline-none focus:border-[#2E4A3B]"
                  placeholder="0"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-[#4A3623] mb-1">Lebar (cm)</label>
                <input 
                  type="number" 
                  value={lebar}
                  onChange={(e) => setLebar(e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-lg outline-none focus:border-[#2E4A3B]"
                  placeholder="0"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-[#4A3623] mb-1">Tinggi (cm)</label>
                <input 
                  type="number" 
                  value={tinggi}
                  onChange={(e) => setTinggi(e.target.value)}
                  className="w-full p-3 border border-gray-300 rounded-lg outline-none focus:border-[#2E4A3B]"
                  placeholder="0"
                />
              </div>
            </div>

            <button 
              onClick={hitungHarga}
              className="w-full py-4 mt-4 bg-[#2E4A3B] text-white font-bold rounded-xl shadow-lg hover:bg-green-900 transition-all active:scale-95"
            >
              Cek Harga Sekarang
            </button>

            {totalHarga > 0 && (
              <div className="mt-8 p-8 bg-[#FDFBF7] border-2 border-[#4A3623] border-dashed rounded-2xl text-center shadow-inner animate-fade-in">
                <p className="text-xs font-bold text-[#6B5A4B] uppercase tracking-widest mb-2">Estimasi Biaya Produksi</p>
                <p className="text-5xl font-black text-[#4A3623] mb-4">
                  {new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 }).format(totalHarga)}
                </p>
                <div className="bg-[#E8DCC8] px-4 py-2 rounded-full inline-block mb-6">
                  <p className="text-[10px] text-[#4A3623] font-bold italic">Sudah termasuk jasa pengrajin lokal Tasikmalaya</p>
                </div>
                
              <Link href={`/checkout?item=${kategori}&material=${bahan}&price=${totalHarga}&p=${panjang}&l=${lebar}&t=${tinggi}`}>
                <button className="w-full py-4 bg-[#4A3623] text-white font-bold rounded-xl hover:bg-black transition-all shadow-md">
                Lanjut ke Pesanan
                </button>
              </Link>
            </div>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}