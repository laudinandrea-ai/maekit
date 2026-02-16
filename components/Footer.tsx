/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React, { useState } from 'react';
import { BRAND_NAME } from '../constants';

interface FooterProps {
  onLinkClick: (e: React.MouseEvent<HTMLAnchorElement>, targetId: string) => void;
}

const Footer: React.FC<FooterProps> = ({ onLinkClick }) => {
  const [subscribeStatus, setSubscribeStatus] = useState<'idle' | 'loading' | 'success'>('idle');
  const [email, setEmail] = useState('');

  const handleSubscribe = () => {
    if (!email) return;
    setSubscribeStatus('loading');
    setTimeout(() => {
      setSubscribeStatus('success');
      setEmail('');
    }, 1500);
  };

  return (
    <footer className="bg-[#F8FAFC] pt-24 pb-12 px-6 text-[#64748B] border-t border-gray-200">
      <div className="max-w-[1800px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-16 md:gap-12">
        
        {/* Columna Marca */}
        <div className="md:col-span-4">
          <img 
            src="/logo 1.png" 
            alt="Logo MaeKit"
            className="w-48 mb-6 filter drop-shadow-lg"
          />
          <p className="max-w-xs font-regular leading-relaxed mb-10 text-lg">
            Acompañamos tu labor diaria con herramientas que inspiran.
          </p>
          
          {/* Redes Sociales */}
          <div className="flex items-center gap-6">
            <a href="#" className="text-[#1E293B] hover:text-[#8B5CF6] transition-all duration-300 transform hover:-translate-y-1" aria-label="Instagram">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
            </a>
            <a href="#" className="text-[#1E293B] hover:text-[#8B5CF6] transition-all duration-300 transform hover:-translate-y-1" aria-label="Facebook">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
            </a>
            <a href="#" className="text-[#1E293B] hover:text-[#8B5CF6] transition-all duration-300 transform hover:-translate-y-1" aria-label="TikTok">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5"/></svg>
            </a>
          </div>
        </div>

        {/* Columna Colección */}
        <div className="md:col-span-2">
          <h4 className="font-bold text-[#1E293B] mb-8 tracking-[0.2em] text-xs uppercase">Catálogo</h4>
          <ul className="space-y-5 font-medium text-sm tracking-wide">
            <li><a href="#products" onClick={(e) => onLinkClick(e, 'products')} className="hover:text-[#8B5CF6] transition-colors">Ver Todo</a></li>
            <li><a href="#products" onClick={(e) => onLinkClick(e, 'products')} className="hover:text-[#8B5CF6] transition-colors">Librería</a></li>
            <li><a href="#products" onClick={(e) => onLinkClick(e, 'products')} className="hover:text-[#8B5CF6] transition-colors">Indumentaria</a></li>
            <li><a href="#products" onClick={(e) => onLinkClick(e, 'products')} className="hover:text-[#8B5CF6] transition-colors">Didácticos</a></li>
          </ul>
        </div>
        
        {/* Columna Marca/Empresa */}
        <div className="md:col-span-2">
          <h4 className="font-bold text-[#1E293B] mb-8 tracking-[0.2em] text-xs uppercase">Nosotros</h4>
          <ul className="space-y-5 font-medium text-sm tracking-wide">
            <li><a href="#about" onClick={(e) => onLinkClick(e, 'about')} className="hover:text-[#8B5CF6] transition-colors">Misión y Visión</a></li>
            <li><a href="#journal" onClick={(e) => onLinkClick(e, 'journal')} className="hover:text-[#8B5CF6] transition-colors">Diario Docente</a></li>
            <li><a href="#" className="hover:text-[#8B5CF6] transition-colors">Kits Temáticos</a></li>
            <li><a href="#" className="hover:text-[#8B5CF6] transition-colors">Contacto</a></li>
          </ul>
        </div>

        {/* Columna Boletín */}
        <div className="md:col-span-4">
          <h4 className="font-bold text-[#1E293B] mb-8 tracking-[0.2em] text-xs uppercase">Inspiración Semanal</h4>
          <p className="mb-8 text-sm font-regular leading-relaxed">Suscríbete para recibir recursos gratuitos y novedades pedagógicas.</p>
          <div className="flex flex-col gap-4">
            <div className="relative">
              <input 
                type="email" 
                placeholder="tu@correo.com" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={subscribeStatus === 'loading' || subscribeStatus === 'success'}
                className="w-full bg-transparent border-b border-gray-300 py-3 text-lg outline-none focus:border-[#8B5CF6] transition-all duration-500 placeholder-[#64748B]/50 text-[#1E293B] disabled:opacity-50 font-regular" 
              />
              {subscribeStatus === 'success' && (
                <div className="absolute right-0 bottom-3 text-[#8B5CF6]">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
                </div>
              )}
            </div>
            <button 
              onClick={handleSubscribe}
              disabled={subscribeStatus !== 'idle' || !email}
              className="self-start text-[10px] font-bold uppercase tracking-[0.4em] mt-4 text-[#1E293B] hover:text-[#8B5CF6] disabled:cursor-default disabled:hover:text-[#64748B] disabled:opacity-30 transition-all duration-500 flex items-center gap-2"
            >
              {subscribeStatus === 'idle' && 'Unirme a la comunidad'}
              {subscribeStatus === 'loading' && 'Procesando...'}
              {subscribeStatus === 'success' && '¡Bienvenido/a!'}
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-[1800px] mx-auto mt-24 pt-8 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center text-[9px] uppercase tracking-[0.4em] opacity-40 font-bold text-[#64748B]">
        <p>&copy; 2025 {BRAND_NAME} Studio. Diseñado con amor para la comunidad docente.</p>
        <div className="flex gap-8 mt-6 md:mt-0">
          <a href="#" className="hover:text-[#1E293B] transition-colors">Términos de Servicio</a>
          <a href="#" className="hover:text-[#1E293B] transition-colors">Privacidad</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;