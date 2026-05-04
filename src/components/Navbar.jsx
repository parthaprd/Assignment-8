"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { BookOpen } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import toast from "react-hot-toast";

export default function Navbar() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const isLoggedIn = !!session?.user;

  const handleLogout = async () => {
    await authClient.signOut();
    toast.success("Logged out successfully.");
    router.push("/");
    router.refresh();
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-gray-100 bg-white/80 backdrop-blur-md">
      <div className="container mx-auto px-6 h-16 flex items-center justify-between max-w-6xl">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 font-clash font-semibold text-xl tracking-tight">
          <div className="bg-[#C8F400] text-black p-1.5 rounded-lg">
            <BookOpen className="w-5 h-5" />
          </div>
          <span>Library</span>
        </Link>

        {/* Nav Links */}
        <div className="hidden md:flex gap-8 text-sm font-medium text-gray-600">
          <Link href="/" className="hover:text-black transition-colors">Home</Link>
          <Link href="/books" className="hover:text-black transition-colors">All Books</Link>
          {isLoggedIn && (
            <Link href="/profile" className="hover:text-black transition-colors">My Profile</Link>
          )}
        </div>

        {/* Auth Section */}
        <div className="flex items-center gap-3">
          {isPending ? (
            <div className="w-20 h-8 bg-gray-100 rounded-full animate-pulse" />
          ) : isLoggedIn ? (
            <>
              <span className="text-sm font-medium hidden sm:block truncate max-w-[120px]">
                {session.user.name}
              </span>
              <button
                onClick={handleLogout}
                className="px-4 py-2 rounded-full text-sm font-medium border border-red-200 text-red-500 hover:bg-red-50 hover:border-red-400 transition-all"
              >
                Logout
              </button>
            </>
          ) : (
            <button
              onClick={() => router.push("/login")}
              className="px-5 py-2 rounded-full bg-black text-white text-sm font-medium hover:bg-black/80 transition-colors"
            >
              Login
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}
