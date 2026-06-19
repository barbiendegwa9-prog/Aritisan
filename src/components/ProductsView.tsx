import React, { useState, useMemo } from 'react';
import { Search, Star, Filter, Coffee, ShoppingBag, Utensils, CalendarRange, HeartHandshake, Sparkles, ChefHat } from 'lucide-react';
import { Product } from '../types';
import { SERVICES } from '../data/bakeryData';

interface ProductsViewProps {
  products: Product[];
  onAddToCart: (product: Product) => void;
  setActiveView: (view: string) => void;
}

export default function ProductsView({ products, onAddToCart, setActiveView }: ProductsViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [showOnlyBestsellers, setShowOnlyBestsellers] = useState<boolean>(false);
  const [maxPrice, setMaxPrice] = useState<number>(200);

  const categories = ['All', 'Cakes', 'Pastries', 'Breads', 'Desserts'];

  // Filter products based on search query, category, and bestsellers
  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
      const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            product.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      const matchesBestseller = !showOnlyBestsellers || product.isBestSeller;
      const matchesPrice = product.price <= maxPrice;

      return matchesCategory && matchesSearch && matchesBestseller && matchesPrice;
    });
  }, [products, selectedCategory, searchQuery, showOnlyBestsellers, maxPrice]);

  return (
    <div className="space-y-24 pb-20 animate-fadeIn" id="products-catalog-page">
      
      {/* 1. Header Hero */}
      <section className="bg-amber-100/30 border-b border-amber-100 py-12 text-center">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-700">Artisanal Culinary Catalog</span>
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-stone-950 sm:text-4xl md:text-5xl">
            Our Freshly Fired Products & Bespoke Services
          </h1>
          <p className="max-w-xl mx-auto text-stone-600 text-xs sm:text-sm leading-relaxed">
            Pristine stone-deck breads, golden laminated pastries, fine-milled cheesecakes, and towers of wedding celebration layers made with premium ingredients and HACCP certified hygiene.
          </p>
        </div>
      </section>

      {/* 2. Catalog & Ordering Filtration layout */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* Controls Layout Bar */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between border-b border-stone-200/60 pb-8">
          
          {/* Category Tabs */}
          <div className="flex flex-wrap gap-1.5 overflow-x-auto min-w-0" id="category-filters">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-2xl px-5 py-2 text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-bento-brown text-white shadow-xs'
                    : 'bg-white text-stone-700 hover:bg-stone-55 border border-stone-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Inputs and Checkboxes */}
          <div className="flex flex-wrap items-center gap-4">
            
            {/* Text Search Box */}
            <div className="relative min-w-[260px] flex-1 sm:flex-initial">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-stone-400">
                <Search className="h-4 w-4" />
              </span>
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search recipe, cake size, bread..."
                className="w-full rounded-2xl border border-stone-200 bg-white py-2.5 pl-10 pr-4 text-xs shadow-xs focus:border-bento-brown focus:outline-none"
              />
            </div>

            {/* Bestseller Filter Toggle */}
            <label className="inline-flex cursor-pointer select-none items-center space-x-2 text-xs font-semibold text-stone-700">
              <input
                type="checkbox"
                checked={showOnlyBestsellers}
                onChange={(e) => setShowOnlyBestsellers(e.target.checked)}
                className="h-4 w-4 rounded-sm accent-bento-brown border-stone-300"
              />
              <span>Bestsellers Only</span>
            </label>

            {/* Price Filter Slider */}
            <div className="flex items-center space-x-3 text-xs font-semibold text-stone-600 bg-white border border-stone-200 rounded-2xl px-4 py-2 shadow-xs">
              <Filter className="h-3.5 w-3.5 text-bento-brown" />
              <span>Max Price:</span>
              <input 
                type="range" 
                min="2" 
                max="200" 
                step="2"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="accent-bento-brown cursor-pointer h-1.5 bg-stone-200 rounded-lg appearance-none w-20 sm:w-28"
              />
              <span className="text-stone-900 border-l border-stone-200 pl-2 font-mono">${maxPrice}</span>
            </div>

          </div>
        </div>

        {/* Product Listing Grid Grid */}
        <div className="mt-12">
          {filteredProducts.length === 0 ? (
            <div className="text-center py-20 rounded-2xl bg-amber-50/20 border border-amber-200/40 space-y-3">
              <ShoppingBag className="h-10 w-10 text-amber-500/40 mx-auto" />
              <h3 className="font-display text-lg font-bold text-stone-950">No products match your criteria</h3>
              <p className="text-xs text-stone-500 max-w-sm mx-auto">
                Try widening your price filters, clicking a different category tab, or typing a general terms like Sourdough or Velvet.
              </p>
              <button
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                  setShowOnlyBestsellers(false);
                  setMaxPrice(200);
                }}
                className="rounded-full bg-stone-950 px-4 py-1.5 text-xs font-bold text-white uppercase hover:bg-stone-800 transition-colors"
              >
                Reset All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {filteredProducts.map((product) => (
                <div 
                  key={product.id}
                  className="group flex flex-col overflow-hidden rounded-3xl border border-bento-brown/10 bg-white transition-all hover:shadow-md hover:border-bento-brown/20"
                >
                  
                  {/* Image container */}
                  <div className="relative aspect-square w-full overflow-hidden bg-stone-50">
                    <img 
                      referrerPolicy="no-referrer"
                      src={product.imageUrl} 
                      alt={product.name} 
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    
                    {/* Floating highlights badges */}
                    <div className="absolute top-2.5 left-2.5 flex flex-col gap-1.5 items-start">
                      {product.isBestSeller && (
                        <span className="rounded-lg bg-bento-brown px-2.5 py-1 text-[8px] font-bold text-white uppercase tracking-wider shadow-sm">
                          🔥 Customer Choice
                        </span>
                      )}
                      {product.stock <= 5 ? (
                        <span className="rounded-lg bg-rose-600 px-2.5 py-1 text-[8px] font-bold text-white uppercase tracking-wider shadow-sm animate-pulse">
                          ⚠️ Low Stock: Only {product.stock}
                        </span>
                      ) : (
                        <span className="rounded-lg bg-stone-900/80 backdrop-blur-md px-2.5 py-1 text-[8px] font-bold text-stone-200 uppercase tracking-wider shadow-sm">
                          In Oven
                        </span>
                      )}
                    </div>

                    <span className="absolute bottom-2.5 right-2.5 rounded-lg bg-stone-950/85 backdrop-blur-md px-2.5 py-1 text-xs font-semibold text-white font-mono shadow-sm">
                      ${product.price.toFixed(2)}
                    </span>
                  </div>

                  {/* Body Details */}
                  <div className="flex flex-1 flex-col p-5 space-y-4">
                    
                    <div className="space-y-1">
                      <div className="flex items-center justify-between text-[9px] font-bold uppercase text-bento-yellow-text tracking-wider">
                        <span>{product.category}</span>
                        <div className="flex items-center space-x-1">
                          <Star className="h-3.5 w-3.5 fill-current text-amber-500" />
                          <span>{product.rating.toFixed(1)} ({product.ratingCount})</span>
                        </div>
                      </div>
                      <h3 className="font-display text-sm font-bold text-stone-950 group-hover:text-bento-brown transition-colors">
                        {product.name}
                      </h3>
                      <p className="text-xs text-stone-600 line-clamp-2">
                        {product.description}
                      </p>
                    </div>

                    {/* Show Ingredients block */}
                    <div className="space-y-1.5 pt-1 border-t border-dashed border-stone-200">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-stone-400 block">Ingredients:</span>
                      <div className="flex flex-wrap gap-1">
                        {product.ingredients.slice(0, 3).map((ing, i) => (
                          <span key={i} className="rounded-md bg-stone-55 border border-stone-200 px-1.5 py-0.5 text-[9px] text-stone-600 leading-normal">
                            {ing}
                          </span>
                        ))}
                        {product.ingredients.length > 3 && (
                          <span className="text-[9px] text-stone-400 font-bold self-center">
                            +{product.ingredients.length - 3} more
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Cart Trigger */}
                    <div className="mt-auto pt-3 border-t border-stone-200 flex items-center justify-between">
                      <span className="text-[9px] text-stone-400 uppercase font-mono tracking-wider">
                        Packaged Safely
                      </span>
                      <button
                        onClick={() => onAddToCart(product)}
                        className="rounded-full bg-bento-brown px-4 py-1.5 text-xs font-bold text-white shadow-xs hover:bg-amber-900 transition-all cursor-pointer"
                      >
                        Add to Cart
                      </button>
                    </div>

                  </div>

                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 3. Services Section */}
      <section className="bg-stone-950 py-20 text-white" id="catering-services">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3 max-w-2xl mx-auto mb-16">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-500">Premium Collaborations</span>
            <h2 className="font-display text-3xl font-extrabold text-white">Our Bakery Catering & Custom Design Services</h2>
            <p className="text-stone-400 text-xs text-stone-300">
              Transform your summit meetings, corporate assemblies, and fairytale wedding tables into warm, memorable culinary highlights.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            {SERVICES.map((serv, idx) => {
              // Custom illustrative markers
              const icons = [CalendarRange, ChefHat, Coffee, HeartHandshake];
              const ComponentIcon = icons[idx] || ChefHat;
              return (
                <div 
                  key={idx} 
                  className="rounded-xl border border-stone-800 bg-stone-900/35 p-8 flex flex-col justify-between hover:border-amber-500/40 transition-colors"
                >
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3.5">
                      <div className="rounded-lg bg-amber-500/10 p-2.5 text-amber-400 border border-amber-500/20">
                        <ComponentIcon className="h-6 w-6" />
                      </div>
                      <h3 className="font-display text-xl font-bold text-white">
                        {serv.title}
                      </h3>
                    </div>
                    <p className="text-xs sm:text-sm leading-relaxed text-stone-300">
                      {serv.description}
                    </p>
                    
                    <ul className="space-y-2 pt-2">
                      {serv.features.map((feat, i) => (
                        <li key={i} className="flex items-center space-x-2 text-xs text-stone-200">
                          <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-8 pt-4 border-t border-stone-800 flex items-center justify-between">
                    <span className="text-[10px] font-mono text-stone-500 uppercase tracking-widest">Inquire 48h Advance</span>
                    <button
                      onClick={() => {
                        setActiveView('contact');
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="rounded-full bg-amber-600 px-4 py-2 text-xs font-bold text-stone-950 hover:bg-amber-400 hover:text-stone-950 transition-all cursor-pointer"
                    >
                      Book Consult
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

    </div>
  );
}
