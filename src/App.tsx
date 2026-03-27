import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router';
import { Navbar } from '@/components/Navbar';
import { Sidebar } from '@/components/Sidebar';
import { CustomCursor } from '@/components/CustomCursor';
import { LoginModal } from '@/components/LoginModal';
import { HomePage } from '@/pages/HomePage';
import { BooksPage } from '@/pages/BooksPage';
import { ResourcesPage } from '@/pages/ResourcesPage';
import { VideosPage } from '@/pages/VideosPage';
import { ShopPage } from '@/pages/ShopPage';
import { AboutPage } from '@/pages/AboutPage';
import { ContactPage } from '@/pages/ContactPage';
import { BookDetailPage } from '@/pages/BookDetailPage';

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loginModalOpen, setLoginModalOpen] = useState(false);

  return (
    <BrowserRouter>
      <CustomCursor />
      
      <div className="min-h-screen bg-[#1A0530]">
        <Navbar 
          onMenuClick={() => setSidebarOpen(true)} 
          onLoginClick={() => setLoginModalOpen(true)}
        />
        
        <Sidebar 
          isOpen={sidebarOpen} 
          onClose={() => setSidebarOpen(false)} 
        />
        
        <main className="lg:ml-[250px] pt-[60px] min-h-screen">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/books" element={<BooksPage />} />
            <Route path="/resources" element={<ResourcesPage />} />
            <Route path="/videos" element={<VideosPage />} />
            <Route path="/shop" element={<ShopPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            
            {/* Book detail routes */}
            <Route path="/books/biographies/:bookId" element={<BookDetailPage />} />
            <Route path="/books/about-madhab/:bookId" element={<BookDetailPage />} />
            <Route path="/books/hadith/:bookId" element={<BookDetailPage />} />
            <Route path="/books/jurisprudence/:bookId" element={<BookDetailPage />} />
            <Route path="/books/principles/:bookId" element={<BookDetailPage />} />
            <Route path="/books/differences/:bookId" element={<BookDetailPage />} />
            <Route path="/books/responding/:bookId" element={<BookDetailPage />} />
            <Route path="/books/creed/:bookId" element={<BookDetailPage />} />
            <Route path="/books/theology/:bookId" element={<BookDetailPage />} />
            <Route path="/books/differences-opinion/:bookId" element={<BookDetailPage />} />
          </Routes>
        </main>
        
        <LoginModal 
          isOpen={loginModalOpen} 
          onClose={() => setLoginModalOpen(false)} 
        />
      </div>
    </BrowserRouter>
  );
}
