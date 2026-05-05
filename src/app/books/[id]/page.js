"use client";

import { use, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import books from "@/data/books";
import toast from "react-hot-toast";
import { authClient } from "@/lib/auth-client";
import { ArrowLeft, BookOpen, User, Tag, Hash } from "lucide-react";

export default function BookDetailPage({ params }) {
  const { id } = use(params);
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const isLoggedIn = !!session?.user;

  // 🔒 Private Route: redirect to login if not authenticated
  useEffect(() => {
    if (!isPending && !session?.user) {
      toast.error("Please login to view book details.");
      router.push("/login");
    }
  }, [session, isPending, router]);

  // Show loading spinner while checking session
  if (isPending) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-[#C8F400] border-t-transparent rounded-full animate-spin" />
          <p className="text-gray-500 text-sm">Checking authentication...</p>
        </div>
      </div>
    );
  }

  // Don't render anything while redirecting
  if (!isLoggedIn) return null;

  const book = books.find((b) => b.id === id);

  if (!book) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center text-center p-6">
        <div className="text-6xl mb-4">📭</div>
        <h2 className="text-2xl font-clash font-semibold mb-2">Book Not Found</h2>
        <p className="text-gray-500 mb-6">This book doesn't exist in our collection.</p>
        <button
          onClick={() => router.push("/books")}
          className="px-6 py-2.5 rounded-full bg-black text-white font-medium text-sm hover:bg-black/80 transition-colors"
        >
          Browse All Books
        </button>
      </div>
    );
  }

  const categoryColors = {
    Tech: "bg-blue-50 text-blue-700",
    Science: "bg-green-50 text-green-700",
    Story: "bg-purple-50 text-purple-700",
  };

  const handleBorrow = () => {
    if (book.available_quantity === 0) {
      toast.error("This book is currently not available.");
      return;
    }
    toast.success(`"${book.title}" has been borrowed! Enjoy reading.`);
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Back Navigation */}
      <div className="border-b border-gray-100 bg-[#FAFAFA] px-6 py-4">
        <div className="container mx-auto max-w-6xl">
          <button
            onClick={() => router.back()}
            className="flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-black transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Books
          </button>
        </div>
      </div>

      <div className="container mx-auto max-w-6xl px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">

          {/* Left: Book Cover */}
          <div className="flex justify-center md:justify-end">
            <div className="relative w-[280px] h-[420px] md:w-[320px] md:h-[480px] rounded-[2rem] overflow-hidden shadow-2xl shadow-black/20">
              <Image
                src={book.image_url}
                alt={book.title}
                fill
                className="object-cover"
                unoptimized
              />
            </div>
          </div>

          {/* Right: Book Info */}
          <div className="flex flex-col justify-center">
            {/* Category */}
            <span className={`self-start text-xs font-semibold px-3 py-1 rounded-full mb-4 ${categoryColors[book.category] || "bg-gray-100 text-gray-600"}`}>
              {book.category}
            </span>

            <h1 className="text-4xl md:text-5xl font-clash font-semibold tracking-tight leading-tight mb-4">
              {book.title}
            </h1>

            <div className="flex flex-col gap-3 mb-8">
              <div className="flex items-center gap-2 text-gray-500 text-sm">
                <User className="w-4 h-4" />
                <span className="font-medium text-black">{book.author}</span>
              </div>
              <div className="flex items-center gap-2 text-gray-500 text-sm">
                <Tag className="w-4 h-4" />
                <span>{book.category}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Hash className="w-4 h-4 text-gray-500" />
                {book.available_quantity > 0 ? (
                  <span className="text-green-600 font-semibold">
                    {book.available_quantity} {book.available_quantity === 1 ? "copy" : "copies"} available
                  </span>
                ) : (
                  <span className="text-red-500 font-semibold">Currently unavailable</span>
                )}
              </div>
            </div>

            <div className="mb-10">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-3">About this book</h2>
              <p className="text-gray-600 leading-relaxed text-base">
                {book.description}
              </p>
            </div>

            {/* Borrow Button */}
            <div className="flex flex-col gap-3">
              <button
                onClick={handleBorrow}
                disabled={book.available_quantity === 0}
                className={`w-full py-4 rounded-full font-semibold text-base transition-all ${
                  book.available_quantity === 0
                    ? "bg-gray-100 text-gray-400 cursor-not-allowed"
                    : "bg-[#C8F400] text-black hover:bg-[#b0d600] shadow-lg shadow-[#C8F400]/30"
                }`}
              >
                <span className="flex items-center justify-center gap-2">
                  <BookOpen className="w-5 h-5" />
                  {isLoggedIn
                    ? book.available_quantity === 0
                      ? "Not Available"
                      : "Borrow This Book"
                    : "Login to Borrow"}
                </span>
              </button>

              <button
                onClick={() => router.push("/books")}
                className="w-full py-4 rounded-full font-medium text-base border border-gray-200 text-gray-600 hover:border-black hover:text-black transition-all"
              >
                Browse More Books
              </button>
            </div>

            {/* Private route notice for logged-out users */}
            {!isLoggedIn && (
              <p className="mt-4 text-center text-xs text-gray-400">
                <Link href="/login" className="text-black underline underline-offset-2 font-medium">Sign in</Link> to borrow books from our collection.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
