"use client";

import { useRouter } from "next/navigation";
import { BookOpen, Home, Search } from "lucide-react";

export default function NotFound() {
  const router = useRouter();

  return (
    <div className="min-h-[calc(100vh-64px)] flex items-center justify-center px-6 bg-white">
      <div className="max-w-lg w-full text-center">

        {/* Animated 404 */}
        <div className="relative mb-8 inline-block">
          <div className="text-[140px] md:text-[180px] font-clash font-bold leading-none tracking-tighter text-gray-100 select-none">
            404
          </div>
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="bg-[#C8F400] p-5 rounded-3xl shadow-lg shadow-[#C8F400]/40 rotate-[-6deg]">
              <BookOpen className="w-10 h-10 text-black" />
            </div>
          </div>
        </div>

        {/* Message */}
        <h1 className="text-3xl font-clash font-semibold tracking-tight mb-3">
          Page Not Found
        </h1>
        <p className="text-gray-500 text-base leading-relaxed mb-10 max-w-sm mx-auto">
          The page you are looking for doesn't exist or has been moved. Let's get you back to the library.
        </p>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <button
            onClick={() => router.push("/")}
            className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-black text-white font-semibold text-sm hover:bg-black/80 transition-colors"
          >
            <Home className="w-4 h-4" />
            Back to Home
          </button>
          <button
            onClick={() => router.push("/books")}
            className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-full border border-gray-200 text-black font-medium text-sm hover:border-black hover:bg-gray-50 transition-all"
          >
            <Search className="w-4 h-4" />
            Browse Books
          </button>
        </div>

        {/* Decorative dots */}
        <div className="flex justify-center gap-2 mt-12">
          <div className="w-2 h-2 rounded-full bg-[#C8F400]"></div>
          <div className="w-2 h-2 rounded-full bg-gray-200"></div>
          <div className="w-2 h-2 rounded-full bg-gray-200"></div>
        </div>
      </div>
    </div>
  );
}
