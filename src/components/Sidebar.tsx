import { useState } from 'react';
import { Link, useLocation } from 'react-router';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Discord } from 'lucide-react';
import { sidebarData } from '@/data/sidebarData';

interface SidebarSectionProps {
  title: string;
  items: Array<{ title: string; path: string }>;
  defaultOpen?: boolean;
}

function SidebarSection({ title, items, defaultOpen = false }: SidebarSectionProps) {
  const [isOpen, setIsOpen] = useState(defaultOpen);
  const location = useLocation();

  return (
    <div className="mb-4">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between py-2 px-3 hover:bg-[#220A3E] rounded transition-colors"
      >
        <span className="text-sm font-semibold text-white">{title}</span>
        <ChevronDown 
          className={`w-4 h-4 text-[#C9A84C] transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="pl-4 mt-1 space-y-1">
              {items.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`block py-1.5 px-2 text-sm rounded transition-colors ${
                    location.pathname === item.path
                      ? 'sidebar-active text-[#C9A84C]'
                      : 'text-[#E8E0F0] hover:text-white hover:bg-[#220A3E]'
                  }`}
                >
                  {item.title}
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Sidebar({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) {
  const location = useLocation();

  const sidebarContent = (
    <div className="h-full flex flex-col bg-[#1A0530] border-r border-[#220A3E]">
      {/* Discord Button */}
      <div className="p-4 border-b border-[#220A3E]">
        <a
          href="https://discord.com/invite/asvpzsUuee"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 w-full py-2 px-4 bg-[#5865F2] hover:bg-[#4752C4] text-white rounded-full text-sm font-medium transition-colors"
        >
          <Discord className="w-4 h-4" />
          Join Discord
        </a>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto p-4">
        <SidebarSection title={sidebarData.biographies.title} items={sidebarData.biographies.items} defaultOpen />
        
        <div className="my-3 border-t border-[#220A3E]" />
        
        <SidebarSection 
          title="About the Madhab • حول المذهب" 
          items={sidebarData.biographies.aboutMadhab} 
        />
        
        <div className="my-3 border-t border-[#220A3E]" />
        
        <SidebarSection title={sidebarData.hadith.title} items={sidebarData.hadith.items} />
        
        <div className="my-3 border-t border-[#220A3E]" />
        
        <SidebarSection title={sidebarData.jurisprudence.title} items={sidebarData.jurisprudence.items} />
        
        <div className="my-3 border-t border-[#220A3E]" />
        
        <SidebarSection title={sidebarData.principles.title} items={sidebarData.principles.items} />
        
        <div className="my-3 border-t border-[#220A3E]" />
        
        <SidebarSection title={sidebarData.differences.title} items={sidebarData.differences.items} />
        
        <div className="my-3 border-t border-[#220A3E]" />
        
        <SidebarSection title={sidebarData.responding.title} items={sidebarData.responding.items} />
        
        <div className="my-3 border-t border-[#220A3E]" />
        
        <SidebarSection title={sidebarData.creed.title} items={sidebarData.creed.items} />
        
        <div className="my-3 border-t border-[#220A3E]" />
        
        <SidebarSection title={sidebarData.theology.title} items={sidebarData.theology.items} />
        
        <div className="my-3 border-t border-[#220A3E]" />
        
        <SidebarSection title={sidebarData.differencesOpinion.title} items={sidebarData.differencesOpinion.items} />
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-[250px] h-full fixed left-0 top-[60px]">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
              className="lg:hidden fixed inset-0 bg-black/50 z-40"
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="lg:hidden fixed left-0 top-0 bottom-0 w-[280px] z-50"
            >
              {sidebarContent}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
