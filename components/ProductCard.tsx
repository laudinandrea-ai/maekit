/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onClick: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onClick }) => {
  return (
    <div 
      className="group bg-white p-6 rounded-[40px] shadow-[0_15px_40px_-10px_rgba(0,0,0,0.05)] hover:shadow-[0_40px_80px_-20px_rgba(139,92,246,0.15)] transition-all duration-700 cursor-pointer overflow-hidden border border-violet-50"
      onClick={() => onClick(product)}
    >
      <div className="relative w-full aspect-[4/5] rounded-[32px] overflow-hidden mb-8 bg-gray-50">
        <img 
          src={product.imageUrl} 
          alt={product.name} 
          className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110"
        />
        <div className="absolute top-6 right-6 bg-white/90 backdrop-blur-md px-4 py-2 rounded-full text-[10px] font-extrabold uppercase tracking-widest text-[#1E293B]">
          {product.category}
        </div>
      </div>
      
      <div className="px-2">
        <h3 className="text-3xl font-extrabold text-[#1E293B] mb-3 group-hover:text-[#8B5CF6] transition-colors">{product.name}</h3>
        <p className="text-[#64748B] font-medium text-sm mb-6 line-clamp-1">{product.tagline}</p>
        
        <div className="flex items-center justify-between">
            <span className="text-2xl font-extrabold text-[#8B5CF6]">${product.communityPrice}</span>
            <button className="bg-violet-50 text-[#8B5CF6] w-12 h-12 rounded-full flex items-center justify-center group-hover:bg-[#8B5CF6] group-hover:text-white transition-all duration-500">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
              </svg>
            </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;