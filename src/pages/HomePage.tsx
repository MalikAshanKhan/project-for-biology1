import { Link } from 'react-router';
import { Book, Video, FileText, ShoppingCart } from 'lucide-react';

export function HomePage() {
  return (
    <div className="min-h-[calc(100vh-60px)]">
      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-6">
            AlHanafiyya
          </h1>
          <p className="text-xl text-[#E8E0F0] mb-8 max-w-2xl mx-auto">
            Preserving and presenting the Hanafi tradition with clarity and authenticity
          </p>
          <div className="w-24 h-1 bg-[#C9A84C] mx-auto rounded-full" />
        </div>
      </section>

      {/* Quick Links */}
      <section className="py-12 px-4">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Link
              to="/books"
              className="group p-6 bg-[#220A3E] hover:bg-[#2D0F4A] rounded-xl transition-colors"
            >
              <Book className="w-8 h-8 text-[#C9A84C] mb-4" />
              <h3 className="text-lg font-semibold text-white mb-2">Books</h3>
              <p className="text-sm text-[#E8E0F0]">Explore classical Hanafi texts</p>
            </Link>

            <Link
              to="/resources"
              className="group p-6 bg-[#220A3E] hover:bg-[#2D0F4A] rounded-xl transition-colors"
            >
              <FileText className="w-8 h-8 text-[#C9A84C] mb-4" />
              <h3 className="text-lg font-semibold text-white mb-2">Resources</h3>
              <p className="text-sm text-[#E8E0F0]">Study materials and guides</p>
            </Link>

            <Link
              to="/videos"
              className="group p-6 bg-[#220A3E] hover:bg-[#2D0F4A] rounded-xl transition-colors"
            >
              <Video className="w-8 h-8 text-[#C9A84C] mb-4" />
              <h3 className="text-lg font-semibold text-white mb-2">Videos</h3>
              <p className="text-sm text-[#E8E0F0]">Lectures and explanations</p>
            </Link>

            <Link
              to="/shop"
              className="group p-6 bg-[#220A3E] hover:bg-[#2D0F4A] rounded-xl transition-colors"
            >
              <ShoppingCart className="w-8 h-8 text-[#C9A84C] mb-4" />
              <h3 className="text-lg font-semibold text-white mb-2">Shop</h3>
              <p className="text-sm text-[#E8E0F0]">Books and merchandise</p>
            </Link>
          </div>
        </div>
      </section>

      {/* Welcome Section */}
      <section className="py-12 px-4 border-t border-[#220A3E]">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-white mb-4">Welcome to AlHanafiyya</h2>
          <p className="text-[#E8E0F0] leading-relaxed">
            A comprehensive resource for understanding the Hanafi school of Islamic jurisprudence. 
            Our mission is to provide authentic, well-researched content from classical scholars 
            in an accessible format for students and seekers of knowledge.
          </p>
        </div>
      </section>
    </div>
  );
}
