/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import React, { useState } from 'react';
import { Product } from '../types';

interface ProductDetailProps {
  product: Product;
  onBack: () => void;
}

const ProductDetail: React.FC<ProductDetailProps> = ({ product, onBack }) => {
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  
  const sizes = ['S', 'M', 'L'];
  const showSizes = product.category === 'Indumentaria';

  return (
    <div className="pt-24 min-h-screen bg-[#F8FAFC] animate-fade-in-up">
      <div className="max-w-[1800px] mx-auto px-6 md:px-12 pb-24">
        
        {/* Breadcrumb / Back */}
        <button 
          onClick={onBack}
          className="group flex items-center gap-2 text-xs font-medium uppercase tracking-widest text-[#64748B] hover:text-[#1E293B] transition-colors mb-8"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-4 h-4 group-hover:-translate-x-1 transition-transform">
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
          </svg>
          Volver a la Galería
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
          
          {/* Left: Main Image Only */}
          <div className="flex flex-col gap-4">
            <div className="w-full aspect-[4/5] bg-gray-100 overflow-hidden rounded-lg">
              <img 
                src={product.imageUrl} 
                alt={product.name} 
                className="w-full h-full object-cover animate-fade-in-up"
              />
            </div>
          </div>

          {/* Right: Details */}
          <div className="flex flex-col justify-center max-w-xl">
             <span className="text-sm font-medium text-[#64748B] uppercase tracking-widest mb-2">{product.category}</span>
             <h1 className="text-4xl md:text-5xl font-extrabold text-[#1E293B] mb-4">{product.name}</h1>
             <span className="text-2xl font-regular text-[#1E293B] mb-8">${product.communityPrice}</span>
             
             <p className="text-[#64748B] leading-relaxed font-regular text-lg mb-8 border-b border-gray-200 pb-8">
               {product.longDescription || product.description}
             </p>

             {showSizes && (
                <div className="mb-8">
                  <span className="block text-xs font-bold uppercase tracking-widest text-[#1E293B] mb-4">Seleccionar Talle</span>
                  <div className="flex gap-4">
                    {sizes.map(size => (
                      <button 
                        key={size}
                        onClick={() => setSelectedSize(size)}
                        className={`w-12 h-12 flex items-center justify-center border rounded-full transition-all duration-300 ${
                          selectedSize === size 
                            ? 'border-[#8B5CF6] bg-[#8B5CF6] text-white' 
                            : 'border-gray-300 text-[#64748B] hover:border-[#1E293B]'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
             )}

             <div className="flex flex-col gap-4">
               <a 
                 href={product.storeUrl}
                 target="_blank"
                 rel="noopener noreferrer"
                 className="w-full py-5 bg-[#8B5CF6] text-white text-center uppercase tracking-widest text-sm font-bold hover:bg-[#F472B6] transition-colors rounded-full"
               >
                 Ver en Tienda Nube — ${product.communityPrice}
               </a>
               <ul className="mt-8 space-y-2 text-sm text-[#64748B]">
                 {product.features.map((feature, idx) => (
                   <li key={idx} className="flex items-center gap-3">
                     <span className="w-1 h-1 bg-[#8B5CF6] rounded-full"></span>
                     {feature}
                   </li>
                 ))}
               </ul>
             </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
