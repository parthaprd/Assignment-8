"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import books from "@/data/books";
import { Search, BookOpen, LayoutGrid, X } from "lucide-react";
import { Button } from "@heroui/react";

const categories = ["All", "Tech", "Science", "Story"];

const categoryColors = {
  Tech: "bg-blue-50 text-blue-700",
  Science: "bg-green-50 text-green-700",
  Story: "bg-purple-50 text-purple-700",
};

export default function BooksPage() {
  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("All");
  const router = useRouter();

  const filteredBooks = useMemo(() => {
    return books.filter((book) => {
      const matchesSearch =
        book.title.toLowerCase().includes(search.toLowerCase()) ||
        book.author.toLowerCase().includes(search.toLowerCase());
      const matchesCategory =
        activeCategory === "All" || book.category === activeCategory;
      return matchesSearch && matchesCategory;
    });
  }, [search, activeCategory]);

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <div className="border-b border-gray-100 bg-[#FAFAFA] py-12 px-6">
        <div className="container mx-auto max-w-6xl">
          <h1 className="text-4xl font-clash font-semibold tracking-tight mb-2">All Books</h1>
          <p className="text-gray-500 mb-8">Explore our full collection of {books.length} titles.</p>

          {/* Search Bar */}
          <div className="relative max-w-xl">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by title or author..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-12 pr-12 py-3.5 bg-white border border-gray-200 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-black/10 focus:border-black transition-all shadow-sm"
            />
            {search && (
              <button
                onClick={() => setSearch("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-black transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="container mx-auto max-w-6xl px-6 py-10">
        <div className="flex flex-col md:flex-row gap-10">
          {/* Sidebar */}
          <aside className="md:w-56 flex-shrink-0">
            <div className="sticky top-20">
              <h2 className="text-xs font-semibold uppercase tracking-wider text-gray-400 mb-4">Categories</h2>
              <ul className="flex flex-row md:flex-col gap-2 flex-wrap">
                {categories.map((cat) => (
                  <li key={cat}>
                    <button
                      onClick={() => setActiveCategory(cat)}
                      className={`w-full text-left px-4 py-2.5 rounded-xl text-sm font-medium transition-all ${
                        activeCategory === cat
                          ? "bg-[#C8F400] text-black"
                          : "text-gray-600 hover:bg-gray-100"
                      }`}
                    >
                      {cat === "All" ? (
                        <span className="flex items-center gap-2">
                          <LayoutGrid className="w-4 h-4" /> All Books
                        </span>
                      ) : (
                        <span className="flex items-center gap-2">
                          <BookOpen className="w-4 h-4" /> {cat}
                        </span>
                      )}
                    </button>
                  </li>
                ))}
              </ul>

              <div className="hidden md:block mt-8 p-4 bg-[#FAFAFA] rounded-2xl border border-gray-100">
                <p className="text-xs text-gray-500">
                  Showing <span className="font-semibold text-black">{filteredBooks.length}</span> of{" "}
                  <span className="font-semibold text-black">{books.length}</span> books
                </p>
              </div>
            </div>
          </aside>

          {/* Books Grid */}
          <main className="flex-1">
            {filteredBooks.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-24 text-center">
                <div className="text-6xl mb-4">📚</div>
                <h3 className="text-xl font-semibold mb-2">No books found</h3>
                <p className="text-gray-500 text-sm">Try a different search term or category.</p>
                <Button
                  size="sm"
                  radius="full"
                  className="mt-4 bg-black text-white font-medium"
                  onPress={() => { setSearch(""); setActiveCategory("All"); }}
                >
                  Clear filters
                </Button>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
                {filteredBooks.map((book) => (
                  <div key={book.id} className="group flex flex-col">
                    <Link href={`/books/${book.id}`}>
                      <div className="relative aspect-[3/4] w-full rounded-2xl overflow-hidden bg-gray-100 mb-3">
                        <Image
                          src={book.image_url}
                          alt={book.title}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                          unoptimized
                        />
                        <span
                          className={`absolute top-2 left-2 text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                            categoryColors[book.category] || "bg-gray-100 text-gray-600"
                          }`}
                        >
                          {book.category}
                        </span>
                      </div>
                    </Link>
                    <h3 className="font-semibold text-sm leading-tight mb-0.5 truncate">{book.title}</h3>
                    <p className="text-xs text-gray-500 truncate mb-1">{book.author}</p>
                    <p className="text-xs text-gray-400 mb-3">
                      {book.available_quantity > 0
                        ? `${book.available_quantity} copies available`
                        : "Not available"}
                    </p>
                    <button
                      onClick={() => router.push(`/books/${book.id}`)}
                      className="w-full mt-auto py-2 px-4 rounded-full bg-[#C8F400] text-black font-semibold text-xs hover:bg-[#b0d600] transition-colors"
                    >
                      Details
                    </button>
                  </div>
                ))}
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
  );
}
