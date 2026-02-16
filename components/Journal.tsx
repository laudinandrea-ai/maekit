/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';
import { JOURNAL_ARTICLES } from '../constants';
import { JournalArticle } from '../types';

interface JournalProps {
  onArticleClick: (article: JournalArticle) => void;
}

const Journal: React.FC<JournalProps> = ({ onArticleClick }) => {
  return (
    <section id="journal" className="bg-[#F8FAFC] py-32 px-6 md:px-12">
      <div className="max-w-[1800px] mx-auto">
        {/* Cabecera Editorial */}
        <div className="flex flex-col items-center mb-32 pb-12 border-b border-gray-200">
            <span className="text-[10px] font-bold uppercase tracking-[0.5em] text-[#64748B] mb-6">Editorial</span>
            <h2 className="text-5xl md:text-8xl font-extrabold text-[#1E293B] tracking-tighter">
              Diario <span className="italic text-[#8B5CF6]">MaeKit</span>
            </h2>
            <p className="mt-6 text-[#64748B] tracking-[0.2em] text-xs font-medium uppercase">Notas desde el corazón del aula</p>
        </div>

        {/* Cuadrícula Editorial (Ritmo Visual y Aire) */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-x-12 gap-y-24">
            {JOURNAL_ARTICLES.map((article) => (
                <div 
                    key={article.id} 
                    className="group cursor-pointer flex flex-col" 
                    onClick={() => onArticleClick(article)}
                >
                    {/* Relación de Aspecto 4:3 y Tratamiento Cromático */}
                    <div className="w-full aspect-[4/3] overflow-hidden bg-gray-100 mb-10 shadow-sm rounded-lg">
                        <img 
                            src={article.image} 
                            alt={article.title} 
                            className="w-full h-full object-cover grayscale-[20%] group-hover:grayscale-0 transition-all duration-1000 ease-out group-hover:scale-105"
                        />
                    </div>
                    <div className="flex flex-col">
                        <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#8B5CF6] mb-4">{article.date}</span>
                        <h3 className="text-3xl font-extrabold text-[#1E293B] leading-tight tracking-tight mb-6">
                            <span className="relative inline-block">
                                {article.title}
                                <span className="absolute bottom-0 left-0 w-0 h-[2px] bg-[#8B5CF6] transition-all duration-700 group-hover:w-full"></span>
                            </span>
                        </h3>
                        <p className="text-base text-[#64748B] font-regular leading-relaxed mb-8 line-clamp-3">{article.excerpt}</p>
                        <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#64748B]/60 group-hover:text-[#8B5CF6] transition-colors">Leer Crónica —</span>
                    </div>
                </div>
            ))}
        </div>
      </div>
    </section>
  );
};

export default Journal;