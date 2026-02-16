/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React, { useState, useMemo } from 'react';
import { PRODUCTS } from '../constants';
import { Product } from '../types';
import ProductCard from './ProductCard';

const categories = ['Destacados', 'Planificación', 'Ambiente', 'Digital', 'Comunidad', 'Indumentaria'];

interface ProductGridProps {
  onProductClick: (product: Product) => void;
}

const ProductGrid: React.FC<ProductGridProps> = ({ onProductClick }) => {
  const [activeCategory, setActiveCategory] = useState('Destacados');

  const filteredProducts = useMemo(() => {
    if (activeCategory === 'Destacados') return PRODUCTS;
    const categoryMap: {[key: string]: string} = {
        'Planificación': 'Planificación',
        'Ambiente': 'Ambiente',
        'Digital': 'Digital',
        'Comunidad': 'Comunidad',
        'Indumentaria': 'Indumentaria'
    };
    return PRODUCTS.filter(p => p.category === categoryMap[activeCategory]);
  }, [activeCategory]);

  return (
    <section id="products" className="py-32 px-6 md:px-12 bg-[#F8FAFC]">
      <div className="max-w-[1800px] mx-auto">
        
        <div className="flex flex-col items-center text-center mb-24 space-y-8">
          <h2 className="text-5xl md:text-8xl font-extrabold text-[#1E293B] tracking-tighter">Colección <span className="italic text-[#8B5CF6]">MaeKit</span></h2>
          <p className="text-[#64748B] uppercase tracking-[0.5em] text-xs font-bold">Objetos que cuidan tu vocación</p>
          
          <div className="flex flex-wrap justify-center gap-8 pt-4 border-t border-gray-200 w-full max-w-4xl">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`text-[10px] font-bold uppercase tracking-[0.3em] pb-2 border-b-2 transition-all duration-500 ${
                  activeCategory === cat 
                    ? 'border-[#8B5CF6] text-[#1E293B]' 
                    : 'border-transparent text-[#64748B] hover:text-[#1E293B] hover:border-[#8B5CF6]/30'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-x-8 gap-y-20 px-4 md:px-20">
          {filteredProducts.map(product => (
            <ProductCard key={product.id} product={product} onClick={onProductClick} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProductGrid;