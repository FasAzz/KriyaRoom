"use client";

import { useState } from "react";
import Navbar from "../../components/Navbar";
import Link from "next/link";

export default function KelolaKatalog() {
  const [katalog, setKatalog] = useState([
    { id: 1, nama: "Meja Kerja Minimalis", kategori: "Meja", bahan: "Pinus / Mahoni / Jati", harga: "Mulai Rp 696.000" },
    { id: 2, nama: "Kursi Kayu Klasik", kategori: "Kursi", bahan: "Mahoni / Jati", harga: "Mulai Rp 450.000" },
    { id: 3, nama: "Lemari Pakaian 2 Pintu", kategori: "Lemari", bahan: "Pinus / Jati", harga: "Mulai Rp 1.500.000" },
  ]);

  // FUNGSI SIMULASI KLIK
  const handleHapus = (id: number, nama: string) => {
    const konfirmasi = window.confirm(`Hapus ${nama} dari katalog beranda?`);
    if (konfirmasi) {
      setKatalog(katalog.filter(item => item.id !== id));
      alert(`Produk ${nama} berhasil dihapus dari katalog!`);
    }
  };

  const handleEdit = () => {
    alert("Fitur Edit Produk sedang dalam tahap pengembangan.");
  };

  const handleTambah = () => {
    alert("Form Tambah Produk Baru akan segera hadir!");
  };

  return (
    <main className="min-h-screen bg-[#F9F6F0]">
      <Navbar />
      <div className="max-w-6xl mx-auto px-6 py-12">
        <Link href="/dashboard" className="text-sm font-bold text-[#4A3623] hover:underline mb-4 inline-block">← Kembali ke Dashboard</Link>
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-black text-[#4A3623]">Kelola Katalog Produk</h1>
            <p className="text-gray-500 mt-2">Atur daftar produk dasar yang muncul di halaman beranda.</p>
          </div>
          <button onClick={handleTambah} className="px-6 py-3 bg-[#4A3623] text-white font-bold rounded-xl hover:bg-black transition shadow-md">
            + Tambah Produk
          </button>
        </div>

        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[800px]">
              <thead>
                <tr className="bg-[#4A3623] text-white">
                  <th className="p-5">Nama Produk</th>
                  <th className="p-5">Kategori</th>
                  <th className="p-5">Opsi Bahan Kayu</th>
                  <th className="p-5">Estimasi Harga</th>
                  <th className="p-5 text-center">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {katalog.length === 0 && (
                  <tr>
                    <td colSpan={5} className="p-10 text-center text-gray-500 font-bold">Katalog saat ini kosong.</td>
                  </tr>
                )}
                {katalog.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50 transition">
                    <td className="p-5 font-bold text-[#4A3623]">{item.nama}</td>
                    <td className="p-5 text-sm text-gray-600">{item.kategori}</td>
                    <td className="p-5 text-sm text-gray-600">{item.bahan}</td>
                    <td className="p-5 font-bold text-green-700">{item.harga}</td>
                    <td className="p-5 flex justify-center gap-2">
                      <button onClick={handleEdit} className="px-3 py-2 bg-gray-100 text-[#4A3623] text-[11px] font-bold rounded-lg hover:bg-gray-200 transition">Edit</button>
                      <button onClick={() => handleHapus(item.id, item.nama)} className="px-3 py-2 bg-red-50 text-red-600 text-[11px] font-bold rounded-lg hover:bg-red-100 transition">Hapus</button>
                    </td>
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