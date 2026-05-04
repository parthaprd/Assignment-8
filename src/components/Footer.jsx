import { BookOpen, Globe, MessageCircle, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-gray-100 bg-[#FAFAFA] py-16 mt-20">
      <div className="container mx-auto px-6 max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-2 font-clash font-semibold text-xl tracking-tight mb-4">
              <div className="bg-neon text-black p-1.5 rounded-lg">
                <BookOpen className="w-5 h-5" />
              </div>
              <span>Library</span>
            </div>
            <p className="text-sm text-gray-500 max-w-sm mb-6 leading-relaxed">
              Experience the traditional library in a seamless, modern, and digital format. Borrow, read, and explore anywhere.
            </p>
            <div className="flex gap-4">
              <a href="#" className="p-2 bg-white rounded-full border border-gray-200 hover:border-black transition-colors"><Globe className="w-4 h-4" /></a>
              <a href="#" className="p-2 bg-white rounded-full border border-gray-200 hover:border-black transition-colors"><MessageCircle className="w-4 h-4" /></a>
              <a href="#" className="p-2 bg-white rounded-full border border-gray-200 hover:border-black transition-colors"><Mail className="w-4 h-4" /></a>
            </div>
          </div>
          
          <div>
            <h3 className="font-semibold mb-4 text-sm tracking-wide uppercase">Quick Links</h3>
            <ul className="space-y-3 text-sm text-gray-500">
              <li><a href="#" className="hover:text-black transition-colors">Home</a></li>
              <li><a href="#" className="hover:text-black transition-colors">All Books</a></li>
              <li><a href="#" className="hover:text-black transition-colors">My Profile</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4 text-sm tracking-wide uppercase">Contact Us</h3>
            <ul className="space-y-3 text-sm text-gray-500">
              <li>hello@library.app</li>
              <li>1-800-READ-NOW</li>
              <li>123 Book St, NY 10001</li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-gray-200 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-400">
          <p>© {new Date().getFullYear()} Library App. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-black transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-black transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
