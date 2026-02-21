import { ShoppingBag, Menu, X, Search } from 'lucide-react';
import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'الرئيسية', href: '#' },
    { name: 'أحدث المنتجات', href: '#products', active: true },
    { name: 'العبايات', href: '#' },
    { name: 'التجميل', href: '#' },
  ];

  return (
    <header className="bg-white" dir="rtl">
      {/* Top Branding */}
      <div className="py-8 text-center border-b border-slate-50">
        <div className="inline-block border-2 border-rose-600 px-8 py-3 rounded-tl-[2rem] rounded-br-[2rem] shadow-sm">
          <span className="text-4xl font-black text-rose-600 tracking-[0.2em]">LUXE ANAKA</span>
          <p className="text-[10px] text-slate-400 uppercase tracking-[0.3em] mt-1 font-bold">للعبايات والتجميل</p>
        </div>
      </div>

      {/* Sticky Nav */}
      <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            {/* Mobile Menu Toggle */}
            <button 
              className="md:hidden p-2 text-slate-600"
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            {/* Desktop Nav Links */}
            <div className="hidden md:flex items-center space-x-10 space-x-reverse">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className={`text-sm font-bold transition-all pb-1 border-b-2 ${
                    link.active 
                      ? 'text-rose-600 border-rose-600' 
                      : 'text-slate-600 border-transparent hover:text-rose-600 hover:border-rose-600'
                  }`}
                >
                  {link.name}
                </a>
              ))}
            </div>

            {/* Icons */}
            <div className="flex items-center space-x-5 space-x-reverse">
              <button className="text-slate-600 hover:text-rose-600 transition-colors">
                <Search size={20} />
              </button>
              <button className="relative text-slate-600 hover:text-rose-600 transition-colors">
                <ShoppingBag size={20} />
                <span className="absolute -top-2 -right-2 bg-rose-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">0</span>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="md:hidden bg-white border-t border-slate-100 absolute w-full shadow-xl"
            >
              <div className="px-4 py-6 space-y-4">
                {navLinks.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    className="block text-lg font-bold text-slate-700 hover:text-rose-600"
                    onClick={() => setIsOpen(false)}
                  >
                    {link.name}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
