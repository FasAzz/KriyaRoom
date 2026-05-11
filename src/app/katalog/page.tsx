"use client";
import Navbar from "../components/Navbar";
import Image from "next/image";
import { useState } from "react";

export default function Katalog() {
  const [filter, setFilter] = useState("Semua");

  const produkLokal = [
    { id: 1, nama: "Stand Tanaman / Stool", kategori: "Aksesoris", harga: "Rp 150.000", gambar: "/stand tanaman.png" },
    { id: 2, nama: "Talenan Kayu Minimalis", kategori: "Dapur", harga: "Rp 85.000", gambar: "/talenan.png" },
    { id: 3, nama: "Meja Kerja Lebar", kategori: "Meja", harga: "Rp 1.250.000", gambar: "/desk organizer.png" },
    { id: 4, nama: "Set Meja Makan Klasik", kategori: "Meja", harga: "Rp 2.500.000", gambar: "/gantungan baju.png" },
    { id: 5, nama: "Standing Hanger Kayu", kategori: "Aksesoris", harga: "Rp 250.000", gambar: "/gantungan.png" },
    { id: 6, nama: "Kursi Bambu Tradisional", kategori: "Kursi", harga: "Rp 120.000", gambar: "/kursi.png" },
    { id: 7, nama: "Nakas / Meja Tidur", kategori: "Meja", harga: "Rp 450.000", gambar: "/meja tidur.png" },
    { id: 8, nama: "Meja Plywood Kaki Besi", kategori: "Meja", harga: "Rp 550.000", gambar: "/meja.png" },
    { id: 9, nama: "Rak Dinding Custom", kategori: "Aksesoris", harga: "Rp 1.800.000", gambar: "/rak.png" }
  ];

  const kategoriList = ["Semua", "Meja", "Kursi", "Aksesoris", "Dapur"];
  const filteredProduk = filter === "Semua" ? produkLokal : produkLokal.filter(p => p.kategori === filter);

  return (
    <main className="min-h-screen bg-[#F9F6F0]">
      <Navbar />
      <div className="max-w-6xl mx-auto px-6 py-16">
        <h1 className="text-4xl font-bold text-[#4A3623] mb-8 text-center">Katalog Produk</h1>
        
        {/* Filter Kategori */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {kategoriList.map(cat => (
            <button 
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-6 py-2 rounded-full font-semibold transition ${filter === cat ? 'bg-[#4A3623] text-white' : 'bg-white text-[#4A3623] border border-gray-200'}`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {filteredProduk.map(produk => (
            <div key={produk.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition">
              <div className="relative h-64 w-full">
                <Image src={produk.gambar} alt={produk.nama} fill className="object-cover" />
              </div>
              <div className="p-6">
                <span className="text-xs font-bold text-amber-700 uppercase tracking-widest">{produk.kategori}</span>
                <h3 className="text-xl font-bold text-[#4A3623] mt-1">{produk.nama}</h3>
                <p className="text-[#2E4A3B] font-bold mt-2">{produk.harga}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}