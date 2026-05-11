"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { supabase } from "../lib/supabase";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [user, setUser] = useState<any>(null);

  const navLinks = [
    { name: "Beranda", path: "/" },
    { name: "Katalog", path: "/katalog" },
    { name: "Tentang Kami", path: "/tentang" },
  ];

  useEffect(() => {
    const getUser = async () => {
      const { data: { session } } = await supabase.auth.getSession();
      setUser(session?.user ?? null);
    };

    getUser();

    const { data: authListener } = supabase.auth.onAuthStateChange((event, session) => {
      setUser(session?.user ?? null);
    });

    return () => authListener.subscription.unsubscribe();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    router.push("/");
  };

  return (
    <nav className="w-full bg-white shadow-sm sticky top-0 z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
        {/* KIRI: Logo */}
        <Link href="/" className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#4A3623] text-white rounded-full flex items-center justify-center font-bold">K</div>
          <span className="font-extrabold text-xl text-[#4A3623] hidden sm:block">KriyaRoom</span>
        </Link>

        {/* TENGAH: Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = pathname === link.path;
            return (
              <Link 
                key={link.name} 
                href={link.path}
                className={`font-semibold text-sm transition-all duration-300 ${
                  isActive 
                    ? "text-[#4A3623] border-b-2 border-[#4A3623] pb-1" 
                    : "text-gray-500 hover:text-[#4A3623] hover:border-b-2 hover:border-gray-300 pb-1"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </div>

        {/* KANAN: Akun (Sekarang Sudah Bisa Diklik) */}
        {user ? (
          <div className="flex items-center gap-4 sm:gap-6">
            {/* INI YANG KITA UBAH: Dibungkus Link ke Dashboard */}
            <Link 
              href="/dashboard" 
              className="flex items-center gap-2 sm:gap-3 group cursor-pointer"
            >
              <div className="w-9 h-9 bg-[#E8DCC8] text-[#4A3623] rounded-full flex items-center justify-center font-bold border border-[#4A3623] group-hover:bg-[#4A3623] group-hover:text-white transition-all">
                {user.user_metadata?.nama_lengkap?.charAt(0).toUpperCase() || "U"}
              </div>
              <span className="font-bold text-sm text-[#4A3623] hidden sm:block group-hover:underline">
                {user.user_metadata?.nama_lengkap || "User"}
              </span>
            </Link>

            <button 
              onClick={handleLogout} 
              className="text-xs font-bold text-red-500 hover:text-red-700 hover:underline transition"
            >
              Keluar
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-4">
            <Link href="/login" className="font-bold text-sm text-[#4A3623]">Masuk</Link>
            <Link href="/register" className="px-5 py-2 bg-[#4A3623] text-white font-bold text-sm rounded-full shadow-md">Daftar</Link>
          </div>
        )}
      </div>
    </nav>
  );
}