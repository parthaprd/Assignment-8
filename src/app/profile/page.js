"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { User, Mail, Edit3, BookOpen, ArrowLeft } from "lucide-react";
import { authClient } from "@/lib/auth-client";

export default function ProfilePage() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const [booksBorrowed, setBooksBorrowed] = useState(0);
  const [currentlyReading, setCurrentlyReading] = useState(0);

  // Redirect to login if not authenticated
  useEffect(() => {
    if (!isPending && !session?.user) {
      router.push("/login");
    }
  }, [session, isPending, router]);

  if (isPending) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-[#C8F400] border-t-transparent rounded-full animate-spin" />
          <p className="text-gray-500 text-sm">Loading your profile...</p>
        </div>
      </div>
    );
  }

  if (!session?.user) return null;

  const user = session.user;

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
            {user.image ? (
              <Image
                src={user.image}
                alt={user.name}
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

          <h1 className="text-3xl font-clash font-semibold tracking-tight mb-1">{user.name}</h1>
          <p className="text-gray-500 text-sm mb-6">{user.email}</p>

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
            <div className="text-3xl font-clash font-bold mb-1">{booksBorrowed}</div>
            <p className="text-xs text-gray-500 font-medium">Books Borrowed</p>
          </div>
          <div className="bg-[#FAFAFA] border border-gray-100 rounded-2xl p-6 text-center">
            <div className="text-3xl font-clash font-bold mb-1">{currentlyReading}</div>
            <p className="text-xs text-gray-500 font-medium">Currently Reading</p>
          </div>
          <div className="col-span-2 md:col-span-1 bg-[#C8F400] rounded-2xl p-6 text-center">
            <div className="text-3xl font-clash font-bold mb-1">✦</div>
            <p className="text-xs font-semibold">Active Member</p>
          </div>
        </div>

        {/* Account Details */}
        <div className="bg-[#FAFAFA] border border-gray-100 rounded-3xl p-8">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-6">Account Details</h2>
          <div className="flex flex-col gap-5">
            <div className="flex items-center gap-4 py-4 border-b border-gray-100">
              <div className="w-10 h-10 rounded-xl bg-white border border-gray-200 flex items-center justify-center flex-shrink-0">
                <User className="w-4 h-4 text-gray-500" />
              </div>
              <div>
                <p className="text-xs text-gray-400 mb-0.5">Full Name</p>
                <p className="font-medium text-sm">{user.name}</p>
              </div>
            </div>
            <div className="flex items-center gap-4 py-4 border-b border-gray-100">
              <div className="w-10 h-10 rounded-xl bg-white border border-gray-200 flex items-center justify-center flex-shrink-0">
                <Mail className="w-4 h-4 text-gray-500" />
              </div>
              <div>
                <p className="text-xs text-gray-400 mb-0.5">Email Address</p>
                <p className="font-medium text-sm">{user.email}</p>
              </div>
            </div>
            <div className="flex items-center gap-4 py-4">
              <div className="w-10 h-10 rounded-xl bg-white border border-gray-200 flex items-center justify-center flex-shrink-0">
                <BookOpen className="w-4 h-4 text-gray-500" />
              </div>
              <div>
                <p className="text-xs text-gray-400 mb-0.5">Account Status</p>
                <p className="font-medium text-sm text-green-600">
                  {user.emailVerified ? "Verified ✓" : "Active"}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
