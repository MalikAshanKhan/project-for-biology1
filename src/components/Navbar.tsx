import { Link, useLocation } from 'react-router';
import { Menu, User } from 'lucide-react';

interface NavbarProps {
  onMenuClick: () => void;
  onLoginClick: () => void;
}

export function Navbar({ onMenuClick, onLoginClick }: NavbarProps) {
  const location = useLocation();

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Books', path: '/books' },
    { name: 'Resources', path: '/resources' },
    { name: 'Videos', path: '/videos' },
    { name: 'Shop', path: '/shop' },
    { name: 'About Us', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 h-[60px] bg-[#1A0530]/95 backdrop-blur-sm border-b border-[#220A3E] z-30 flex items-center">
      {/* Logo */}
      <div className="flex items-center gap-4 px-4">
        <button 
          onClick={onMenuClick}
          className="lg:hidden p-2 hover:bg-[#220A3E] rounded transition-colors"
        >
          <Menu className="w-5 h-5 text-white" />
        </button>
        <Link to="/" className="flex items-center gap-2">
          <img 
            src="https://drive.google.com/thumbnail?id=1rfjIci0dtBFlB9i5FffLjae1FK4XvxxT&sz=w200" 
            alt="AlHanafiyya"
            className="w-8 h-8 object-contain"
          />
          <span className="text-lg font-bold text-white hidden sm:block">AlHanafiyya</span>
        </Link>
      </div>

      {/* Nav Items - Centered */}
      <div className="hidden lg:flex flex-1 justify-center">
        <div className="flex items-center gap-1">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`px-4 py-2 text-sm rounded-full transition-colors ${
                location.pathname === item.path
                  ? 'text-[#C9A84C] bg-[#220A3E]'
                  : 'text-[#E8E0F0] hover:text-white hover:bg-[#220A3E]'
              }`}
            >
              {item.name}
            </Link>
          ))}
        </div>
      </div>

      {/* Login Button */}
      <div className="flex items-center gap-4 px-4 ml-auto">
        <button
          onClick={onLoginClick}
          className="flex items-center gap-2 px-4 py-2 bg-[#220A3E] hover:bg-[#2D0F4A] text-white rounded-full text-sm font-medium transition-colors"
        >
          <User className="w-4 h-4" />
          <span className="hidden sm:inline">Login / Sign Up</span>
        </button>
      </div>
    </nav>
  );
}
