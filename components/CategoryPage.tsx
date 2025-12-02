import React, { useState } from 'react';
import { Product } from '../types';
import ProductCard from './ProductCard';

interface CategoryPageProps {
  category: string;
  products: Product[];
  onAddToCart: (product: Product) => void;
  onOpenDetails: (product: Product) => void;
}

const CategoryPage: React.FC<CategoryPageProps> = ({ category, products, onAddToCart, onOpenDetails }) => {
  const [filter, setFilter] = useState('ALL');

  // Simple unique categories extraction
  const subCategories = ['ALL', ...Array.from(new Set(products.map(p => p.category)))];

  const filteredProducts = filter === 'ALL' 
    ? products 
    : products.filter(p => p.category === filter);

  return (
    <div className="min-h-screen pt-24 pb-12 bg-brand-black animate-in fade-in duration-700">
      <div className="container mx-auto px-6 md:px-12">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-white/20 pb-8">
          <h1 className="text-[15vw] md:text-[10vw] leading-none font-black text-white tracking-tighter uppercase">
            {category}
          </h1>
          <div className="flex flex-col items-end gap-2 mb-4">
             <span className="font-mono text-brand-red text-xs animate-pulse">/// DEPARTMENT_VIEW</span>
             <span className="font-mono text-gray-500 text-xs">[{filteredProducts.length} ITEMS FOUND]</span>
          </div>
        </div>

        <div className="flex flex-col md:flex-row gap-12">
          {/* Sidebar / Sticky Filters */}
          <aside className="w-full md:w-1/6 md:sticky md:top-32 h-fit space-y-8 z-20">
             <div>
                <h3 className="font-mono text-xs text-gray-500 mb-4 uppercase">[ Subcategory ]</h3>
                <div className="flex flex-col gap-2">
                   {subCategories.map(sub => (
                     <button 
                       key={sub}
                       onClick={() => setFilter(sub)}
                       className={`text-left font-serif text-lg transition-colors duration-300 ${filter === sub ? 'text-brand-red italic pl-2 border-l border-brand-red' : 'text-gray-400 hover:text-white'}`}
                     >
                       {sub}
                     </button>
                   ))}
                </div>
             </div>
             
             <div className="hidden md:block">
                <h3 className="font-mono text-xs text-gray-500 mb-4 uppercase">[ Status ]</h3>
                <div className="flex flex-col gap-2 text-sm font-mono text-gray-600">
                   <span>IN STOCK</span>
                   <span>PRE-ORDER</span>
                   <span>ARCHIVED</span>
                </div>
             </div>
          </aside>

          {/* Product Grid */}
          <main className="w-full md:w-5/6">
             {filteredProducts.length === 0 ? (
                <div className="h-64 flex items-center justify-center border border-dashed border-white/20">
                   <span className="font-mono text-gray-500">NO_ITEMS_FOUND_IN_SECTOR</span>
                </div>
             ) : (
                <div className="grid grid-cols-1 gap-8">
                  {filteredProducts.map(product => (
                    <ProductCard 
                      key={product.id} 
                      product={product} 
                      onAddToCart={onAddToCart}
                      onOpenDetails={onOpenDetails}
                    />
                  ))}
                </div>
             )}
          </main>
        </div>
      </div>
    </div>
  );
};

export default CategoryPage;