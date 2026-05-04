"use client";

import { useRouter } from "next/navigation";
import Image from "next/image";
import { User, Mail, Edit3, BookOpen, ArrowLeft } from "lucide-react";

// Mock user — will be replaced with BetterAuth session data
const mockUser = {
  name: "John Doe",
  email: "john.doe@example.com",
  image: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200&h=200",
  joinedDate: "January 2025",
  borrowedBooks: 7,
};

export default function ProfilePage() {
  const router = useRouter();

  // Mock: redirect to login if not logged in
  // In real implementation: check BetterAuth session

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="border-b border-gray-100 bg-[#FAFAFA] px-6 py-4">
        <div className="container mx-auto max-w-4xl">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-black transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>
        </div>
      </div>

      <div className="container mx-auto max-w-4xl px-6 py-16">
        {/* Profile Hero */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="relative w-28 h-28 rounded-full overflow-hidden border-4 border-[#C8F400] shadow-lg shadow-[#C8F400]/30 mb-6">
            {mockUser.image ? (
              <Image
                src={mockUser.image}
                alt={mockUser.name}
                fill
                className="object-cover"
                unoptimized
              />
            ) : (
              <div className="w-full h-full bg-gray-100 flex items-center justify-center">
                <User className="w-12 h-12 text-gray-400" />
              </div>
            )}
          </div>

          <h1 className="text-3xl font-clash font-semibold tracking-tight mb-1">{mockUser.name}</h1>
          <p className="text-gray-500 text-sm mb-6">{mockUser.email}</p>

          <button
            onClick={() => router.push("/profile/update")}
            className="flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#C8F400] text-black font-semibold text-sm hover:bg-[#b0d600] transition-colors"
          >
            <Edit3 className="w-4 h-4" />
            Update Information
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-12">
          <div className="bg-[#FAFAFA] border border-gray-100 rounded-2xl p-6 text-center">
            <div className="text-3xl font-clash font-bold mb-1">{mockUser.borrowedBooks}</div>
            <p className="text-xs text-gray-500 font-medium">Books Borrowed</p>
          </div>
          <div className="bg-[#FAFAFA] border border-gray-100 rounded-2xl p-6 text-center">
            <div className="text-3xl font-clash font-bold mb-1">3</div>
            <p className="text-xs text-gray-500 font-medium">Currently Reading</p>
          </div>
          <div className="col-span-2 md:col-span-1 bg-[#C8F400] rounded-2xl p-6 text-center">
            <div className="text-3xl font-clash font-bold mb-1">✦</div>
            <p className="text-xs font-semibold">Member Since {mockUser.joinedDate}</p>
          </div>
        </div>

        {/* User Info Details */}
        <div className="bg-[#FAFAFA] border border-gray-100 rounded-3xl p-8">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-6">Account Details</h2>
          <div className="flex flex-col gap-5">
            <div className="flex items-center gap-4 py-4 border-b border-gray-100">
              <div className="w-10 h-10 rounded-xl bg-white border border-gray-200 flex items-center justify-center flex-shrink-0">
                <User className="w-4 h-4 text-gray-500" />
              </div>
              <div>
                <p className="text-xs text-gray-400 mb-0.5">Full Name</p>
                <p className="font-medium text-sm">{mockUser.name}</p>
              </div>
            </div>
            <div className="flex items-center gap-4 py-4 border-b border-gray-100">
              <div className="w-10 h-10 rounded-xl bg-white border border-gray-200 flex items-center justify-center flex-shrink-0">
                <Mail className="w-4 h-4 text-gray-500" />
              </div>
              <div>
                <p className="text-xs text-gray-400 mb-0.5">Email Address</p>
                <p className="font-medium text-sm">{mockUser.email}</p>
              </div>
            </div>
            <div className="flex items-center gap-4 py-4">
              <div className="w-10 h-10 rounded-xl bg-white border border-gray-200 flex items-center justify-center flex-shrink-0">
                <BookOpen className="w-4 h-4 text-gray-500" />
              </div>
              <div>
                <p className="text-xs text-gray-400 mb-0.5">Total Books Borrowed</p>
                <p className="font-medium text-sm">{mockUser.borrowedBooks} books</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
