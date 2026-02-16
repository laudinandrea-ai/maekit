/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';
import { JournalArticle } from '../types';

interface JournalDetailProps {
  article: JournalArticle;
  onBack: () => void;
}

const JournalDetail: React.FC<JournalDetailProps> = ({ article, onBack }) => {
  return (
    <div className="min-h-screen bg-[#F8FAFC] animate-fade-in-up pb-40">
       {/* Imagen de Cabecera Full-Bleed (A sangre total) */}
       <div className="w-full h-[60vh] md:h-[75vh] relative overflow-hidden">
          <img 
             src={article.image} 
             alt={article.title} 
             className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#1E293B]/10"></div>
       </div>

       {/* Efecto Overlap: Contenedor sube sobre la imagen */}
       <div className="max-w-5xl mx-auto px-6 md:px-12 -mt-48 relative z-10">
          <div className="bg-white p-10 md:p-24 shadow-[0_40px_80px_-15px_rgba(0,0,0,0.1)] border border-gray-100 rounded-lg">
             
             {/* Navegación Fluida con Micro-animación */}
             <div className="flex justify-between items-center mb-16 border-b border-gray-200 pb-10">
                <button 
                  onClick={onBack}
                  className="group flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.3em] text-[#64748B] hover:text-[#1E293B] transition-colors"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5 transition-transform duration-500 group-hover:-translate-x-2">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 15.75L3 12m0 0l3.75-3.75M3 12h18" />
                  </svg>
                  Volver al Diario
                </button>
                <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#8B5CF6]">{article.date}</span>
             </div>

             <div className="max-w-3xl mx-auto">
                <h1 className="text-5xl md:text-7xl font-extrabold text-[#1E293B] mb-16 leading-[1.1] tracking-tighter text-center">
                  {article.title}
                </h1>

                {/* Cuerpo de texto con Proporción Áurea e Interlineado Relajado */}
                <div className="prose-custom font-regular leading-loose text-lg md:text-xl text-[#64748B]">
                  {article.content}
                </div>
                
                <div className="mt-32 pt-16 border-t border-gray-200 flex flex-col items-center gap-4">
                    <span className="text-3xl font-extrabold italic text-[#1E293B]">MaeKit</span>
                    <span className="text-[9px] uppercase tracking-[0.4em] text-[#64748B] font-bold">Universo Pedagógico</span>
                </div>
             </div>
          </div>
       </div>
    </div>
  );
};

export default JournalDetail;