"use client";

import { useState } from "react";
import Navbar from "../../components/Navbar";
import Link from "next/link";

export default function ManajemenUser() {
  // Pakai useState agar datanya dinamis dan bisa dihapus saat demo
  const [users, setUsers] = useState([
    { id: 1, nama: "Fasha", email: "admin@kriyaroom.com", role: "admin", status: "Aktif" },
    { id: 2, nama: "Bapak Yayat", email: "yayat@kriyaroom.com", role: "pengrajin", status: "Aktif" },
    { id: 3, nama: "Asep", email: "asep@gmail.com", role: "customer", status: "Aktif" },
    { id: 4, nama: "Kamila", email: "kamila@gmail.com", role: "customer", status: "Aktif" },
  ]);

  // FUNGSI SIMULASI KLIK
  const handleHapus = (id: number, nama: string) => {
    const konfirmasi = window.confirm(`Yakin ingin menghapus akun ${nama}?`);
    if (konfirmasi) {
      setUsers(users.filter(user => user.id !== id));
      alert(`Akun ${nama} berhasil dihapus dari sistem!`);
    }
  };

  const handleEdit = () => {
    alert("Fitur Edit Pengguna sedang dalam tahap pengembangan (Versi 2.0).");
  };

  const handleTambah = () => {
    alert("Form Tambah Pengguna akan segera hadir!");
  };

  return (
    <main className="min-h-screen bg-[#F9F6F0]">
      <Navbar />
      <div className="max-w-6xl mx-auto px-6 py-12">
        <Link href="/dashboard" className="text-sm font-bold text-[#4A3623] hover:underline mb-4 inline-block">← Kembali ke Dashboard</Link>
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-black text-[#4A3623]">Manajemen Pengguna</h1>
            <p className="text-gray-500 mt-2">Kelola hak akses dan data pengguna KriyaRoom.</p>
          </div>
          <button onClick={handleTambah} className="px-6 py-3 bg-[#4A3623] text-white font-bold rounded-xl hover:bg-black transition shadow-md">
            + Tambah Pengguna
          </button>
        </div>

        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[800px]">
              <thead>
                <tr className="bg-[#4A3623] text-white">
                  <th className="p-5">Nama Pengguna</th>
                  <th className="p-5">Email</th>
                  <th className="p-5">Role Akses</th>
                  <th className="p-5">Status</th>
                  <th className="p-5 text-center">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {users.length === 0 && (
                  <tr>
                    <td colSpan={5} className="p-10 text-center text-gray-500 font-bold">Semua pengguna telah dihapus.</td>
                  </tr>
                )}
                {users.map((user) => (
                  <tr key={user.id} className="hover:bg-gray-50 transition">
                    <td className="p-5 font-bold text-[#4A3623]">{user.nama}</td>
                    <td className="p-5 text-sm text-gray-600">{user.email}</td>
                    <td className="p-5">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-wider ${
                        user.role === 'admin' ? 'bg-red-100 text-red-700' : 
                        user.role === 'pengrajin' ? 'bg-blue-100 text-blue-700' : 'bg-green-100 text-green-700'
                      }`}>
                        {user.role}
                      </span>
                    </td>
                    <td className="p-5">
                      <span className="text-sm font-bold text-green-600">● {user.status}</span>
                    </td>
                    <td className="p-5 flex justify-center gap-2">
                      <button onClick={handleEdit} className="px-3 py-2 bg-gray-100 text-[#4A3623] text-[11px] font-bold rounded-lg hover:bg-gray-200 transition">Edit</button>
                      <button onClick={() => handleHapus(user.id, user.nama)} className="px-3 py-2 bg-red-50 text-red-600 text-[11px] font-bold rounded-lg hover:bg-red-100 transition">Hapus</button>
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