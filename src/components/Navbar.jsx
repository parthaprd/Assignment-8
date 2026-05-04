"use client";
import Link from "next/link";
import { Button } from "@heroui/react";
import { BookOpen } from "lucide-react";

export default function Navbar() {
  // Mock login state for now. Will integrate BetterAuth in Phase 2
  const isLoggedIn = false;

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-gray-100 bg-white/80 backdrop-blur-md">
      <div className="container mx-auto px-6 h-16 flex items-center justify-between max-w-6xl">
        <Link href="/" className="flex items-center gap-2 font-clash font-semibold text-xl tracking-tight">
          <div className="bg-neon text-black p-1.5 rounded-lg">
            <BookOpen className="w-5 h-5" />
          </div>
          <span>Library</span>
        </Link>

        <div className="hidden md:flex gap-8 text-sm font-medium text-gray-600">
          <Link href="/" className="hover:text-black transition-colors">Home</Link>
          <Link href="/books" className="hover:text-black transition-colors">All Books</Link>
          {isLoggedIn && <Link href="/profile" className="hover:text-black transition-colors">My Profile</Link>}
        </div>

        <div className="flex items-center gap-4">
          {isLoggedIn ? (
            <>
              <span className="text-sm font-medium">John Doe</span>
              <Button size="sm" variant="flat" color="danger" radius="full" className="font-medium">Logout</Button>
            </>
          ) : (
            <Button as={Link} href="/login" size="sm" radius="full" className="bg-black text-white font-medium hover:bg-black/80">
              Login
            </Button>
          )}
        </div>
      </div>
    </nav>
  );
}
