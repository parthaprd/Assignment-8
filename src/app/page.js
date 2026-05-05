"use client";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Sparkles, BookOpen, BookMarked, Users } from "lucide-react";

const featuredBooks = [
  { id: "1", title: "The Pragmatic Programmer", author: "Andrew Hunt", category: "Tech", image_url: "https://images.unsplash.com/photo-1580894894513-541e068a3e2b?auto=format&fit=crop&q=80&w=400&h=600" },
  { id: "4", title: "A Brief History of Time", author: "Stephen Hawking", category: "Science", image_url: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?auto=format&fit=crop&q=80&w=400&h=600" },
  { id: "2", title: "Clean Code", author: "Robert C. Martin", category: "Tech", image_url: "https://images.unsplash.com/photo-1555661530-68c8e98db4e6?auto=format&fit=crop&q=80&w=400&h=600" },
  { id: "7", title: "The Great Gatsby", author: "F. Scott Fitzgerald", category: "Story", image_url: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=400&h=600" },
];

export default function Home() {
  const router = useRouter();

  return (
    <div className="flex flex-col w-full">
      {/* HERO SECTION */}
      <section className="relative px-6 pt-32 pb-24 md:pt-48 md:pb-32 overflow-hidden flex flex-col items-center justify-center text-center">
        <div className="absolute top-0 inset-x-0 h-64 bg-gradient-to-b from-gray-50 to-transparent -z-10" />
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gray-100 text-sm font-medium mb-8">
          <Sparkles className="w-4 h-4 text-[#C8F400]" />
          <span>The Future of Reading</span>
        </div>
        <h1 className="text-5xl md:text-7xl font-clash font-semibold tracking-tight max-w-4xl leading-[1.1] mb-6">
          Find Your <span className="bg-[#C8F400] px-2 rounded-xl">Next Read</span> in Seconds.
        </h1>
        <p className="text-gray-500 text-lg md:text-xl max-w-2xl mb-10 leading-relaxed">
          Explore a vast collection of books, filter by your favorite categories, and borrow titles instantly.
          Your digital library, reimagined for the modern era.
        </p>
        <div className="flex gap-4 flex-wrap justify-center">
          <button
            onClick={() => router.push("/books")}
            className="px-8 py-3.5 rounded-full bg-black text-white font-semibold text-base hover:bg-black/80 transition-colors"
          >
            Browse Now
          </button>
          <button
            onClick={() => router.push("/login")}
            className="px-8 py-3.5 rounded-full border border-gray-200 text-black font-medium text-base hover:border-black transition-colors"
          >
            Join the Club
          </button>
        </div>
      </section>

      {/* MARQUEE SECTION */}
      <div className="w-full bg-[#FAFAFA] border-y border-gray-100 overflow-hidden py-4 flex items-center">
        <div className="whitespace-nowrap animate-[marquee_20s_linear_infinite] flex items-center gap-8 text-sm font-medium">
          <span className="flex items-center gap-2"><Sparkles className="w-4 h-4 text-[#C8F400]" /> New Arrivals: "The Midnight Library" by Matt Haig</span>
          <span className="flex items-center gap-2"><Sparkles className="w-4 h-4 text-[#C8F400]" /> Special 20% Discount on Premium Memberships</span>
          <span className="flex items-center gap-2"><Sparkles className="w-4 h-4 text-[#C8F400]" /> Top Trending: Tech &amp; Programming</span>
          <span className="flex items-center gap-2"><Sparkles className="w-4 h-4 text-[#C8F400]" /> New Arrivals: "Project Hail Mary" by Andy Weir</span>
          <span className="flex items-center gap-2"><Sparkles className="w-4 h-4 text-[#C8F400]" /> Special 20% Discount on Premium Memberships</span>
        </div>
      </div>

      {/* FEATURED BOOKS SECTION */}
      <section className="py-24 px-6 container mx-auto max-w-6xl">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="text-3xl font-clash font-semibold tracking-tight mb-2">Featured Books</h2>
            <p className="text-gray-500">Handpicked selections just for you.</p>
          </div>
          <Link href="/books" className="text-sm font-medium hover:text-black text-gray-500 transition-colors">
            View All &rarr;
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {featuredBooks.map((book) => (
            <div key={book.id} className="group cursor-pointer flex flex-col">
              <div className="relative aspect-[3/4] w-full rounded-2xl overflow-hidden bg-gray-100 mb-4">
                <Image
                  src={book.image_url}
                  alt={book.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  unoptimized
                />
              </div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">{book.category}</p>
              <h3 className="font-semibold text-lg leading-tight mb-1 truncate">{book.title}</h3>
              <p className="text-sm text-gray-500 mb-3">{book.author}</p>
              <button
                onClick={() => router.push(`/books/${book.id}`)}
                className="w-full mt-auto py-2.5 rounded-full bg-[#C8F400] text-black font-semibold text-sm hover:bg-[#b0d600] transition-colors"
              >
                View Details
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* EXTRA SECTION 1: WHY CHOOSE US */}
      <section className="py-24 px-6 bg-[#FAFAFA]">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-clash font-semibold tracking-tight mb-4">Why Choose Our Library</h2>
            <p className="text-gray-500 max-w-xl mx-auto">We've redesigned the reading experience to be frictionless, fast, and beautiful.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-[#C8F400] rounded-2xl flex items-center justify-center mb-6 text-black">
                <BookOpen className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Vast Collection</h3>
              <p className="text-gray-500 leading-relaxed">Access thousands of books across tech, science, and storytelling categories.</p>
            </div>
            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-[#C8F400] rounded-2xl flex items-center justify-center mb-6 text-black">
                <BookMarked className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Digital Borrowing</h3>
              <p className="text-gray-500 leading-relaxed">Borrow titles instantly and read them anywhere, on any device.</p>
            </div>
            <div className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-[#C8F400] rounded-2xl flex items-center justify-center mb-6 text-black">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold mb-3">Community First</h3>
              <p className="text-gray-500 leading-relaxed">Join a growing community of readers, share reviews, and discover new favorites.</p>
            </div>
          </div>
        </div>
      </section>

      {/* EXTRA SECTION 2: CTA */}
      <section className="py-24 px-6">
        <div className="container mx-auto max-w-5xl bg-black text-white rounded-[3rem] p-12 md:p-20 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-[#C8F400] rounded-full blur-[100px] opacity-20 transform translate-x-1/2 -translate-y-1/2" />
          <h2 className="text-4xl md:text-5xl font-clash font-semibold tracking-tight mb-6 relative z-10">
            Ready to start reading?
          </h2>
          <p className="text-gray-400 text-lg mb-10 max-w-2xl mx-auto relative z-10">
            Join thousands of readers who have already digitized their library experience.
          </p>
          <button
            onClick={() => router.push("/register")}
            className="px-10 py-4 rounded-full bg-[#C8F400] text-black font-semibold text-base hover:bg-[#b0d600] transition-colors relative z-10"
          >
            Create Free Account
          </button>
        </div>
      </section>

      <style jsx global>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}
