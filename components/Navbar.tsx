/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React, { useState, useEffect } from 'react';
import { STORE_URL } from '../constants';

interface NavbarProps {
  onNavClick: (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => void;
}

const Navbar: React.FC<NavbarProps> = ({ onNavClick }) => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-8 left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-[1400px] transition-all duration-700 ${
      scrolled ? 'py-2' : 'py-4'
    }`}>
      <div className={`flex items-center justify-between px-10 py-5 rounded-[32px] transition-all duration-700 ${
        scrolled ? 'bg-white/80 backdrop-blur-2xl shadow-xl border border-white/40' : 'bg-transparent text-white'
      }`}>
        <a href="#" className="text-3xl font-extrabold tracking-tighter flex items-center gap-2">
          MaeKit<span className="w-2 h-2 bg-[#F472B6] rounded-full animate-pulse"></span>
        </a>
        
        <div className={`hidden md:flex items-center gap-10 text-xs font-extrabold uppercase tracking-widest ${
          scrolled ? 'text-[#1E293B]' : 'text-white'
        }`}>
          <a href="#products" onClick={(e) => onNavClick(e, 'products')} className="hover:text-[#8B5CF6] transition-colors">Productos</a>
          <a href="#about" onClick={(e) => onNavClick(e, 'about')} className="hover:text-[#8B5CF6] transition-colors">Propósito</a>
          <a href="#journal" onClick={(e) => onNavClick(e, 'journal')} className="hover:text-[#8B5CF6] transition-colors">Diario</a>
        </div>

        <a 
          href={STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-[#8B5CF6] text-white px-8 py-4 rounded-full text-[10px] font-extrabold uppercase tracking-widest hover:bg-[#F472B6] transition-all shadow-lg active:scale-95 text-center"
        >
          Tienda Online
        </a>
      </div>
    </nav>
  );
};

export default Navbar;
