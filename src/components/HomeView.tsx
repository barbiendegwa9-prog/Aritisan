import React from 'react';
import { Sparkles, ShieldCheck, Truck, Star, ArrowRight, Wheat, Cake, Cookie, Flame, MapPin, Clock } from 'lucide-react';
import { Product, Review } from '../types';

interface HomeViewProps {
  setActiveView: (view: string) => void;
  products: Product[];
  reviews: Review[];
  onAddToCart: (product: Product) => void;
}

export default function HomeView({ setActiveView, products, reviews, onAddToCart }: HomeViewProps) {
  const bestSellers = products.filter(p => p.isBestSeller).slice(0, 3);
  const featuredReviews = reviews.filter(r => r.approved && r.rating === 5).slice(0, 3);
  
  // Custom fallback review if database is empty
  const defaultReview = {
    customerName: 'Sarah Jenkins',
    comment: 'The best croissants I have ever had outside of Paris. The buttery layers are flaky and delicate!',
    rating: 5
  };
  const activeReview = featuredReviews[0] || defaultReview;

  // Selected featured bestseller for the Bento box
  const bentoBestSeller = bestSellers[0] || products[0];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 space-y-12 pb-24">
      
      {/* 1. Introductory Subheader tag */}
      <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-bento-brown/10 pb-4 gap-4">
        <div className="space-y-1">
          <span className="text-xs uppercase font-mono tracking-widest text-bento-brown font-bold">Flourish & Rise</span>
          <h2 className="font-display text-2xl text-stone-900">Baking Happiness Daily</h2>
        </div>
        <div className="inline-flex items-center space-x-2 text-xs font-mono text-stone-600 bg-white border border-stone-200 rounded-full px-4 py-1.5 shadow-xs">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse"></span>
          <span>Hearth Oven Preheat: <strong className="text-bento-brown">240°C</strong></span>
        </div>
      </div>

      {/* 2. Bento Grid System Container */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5 auto-rows-[160px] md:auto-rows-[180px]">
        
        {/* HERO CARD (Spans 2 cols, 2 rows in desktop/tablet) */}
        <div className="col-span-1 md:col-span-2 row-span-2 rounded-3xl bg-bento-brown text-white p-6 md:p-8 flex flex-col justify-between relative overflow-hidden shadow-sm border border-bento-brown/30">
          {/* Decorative subtle pattern behind */}
          <div className="absolute right-0 bottom-0 top-0 w-1/3 opacity-10 pointer-events-none flex items-center justify-center">
            <Cake className="w-40 h-40 stroke-1" />
          </div>
          
          <div>
            <div className="inline-flex items-center gap-1.5 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full text-[11px] font-mono tracking-widest uppercase mb-4 text-white">
              <Sparkles className="h-3 w-3 text-amber-300 fill-amber-300 animate-spin" />
              <span>Est. 2012</span>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl md:text-5xl leading-tight text-white mb-3">
              Artisan Bakes,<br />
              Daily Freshness.
            </h1>
            <p className="text-stone-100 text-xs md:text-sm max-w-md leading-relaxed font-light">
              Handcrafted Naturally Fermented sourdough, crisp buttery croissants, and grand custom tiered event bakes. Crafted with pure Kenyan butter and organic stone-milled grains.
            </p>
          </div>

          <div className="flex flex-wrap gap-2.5 pt-4">
            <button
              onClick={() => {
                setActiveView('products');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="bg-white text-bento-brown px-5 py-2.5 rounded-full text-xs font-bold transition-all hover:bg-stone-50 hover:scale-102 cursor-pointer shadow-sm"
            >
              View Menu
            </button>
            <button
              onClick={() => {
                setActiveView('about');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="border border-white/30 text-white px-5 py-2.5 rounded-full text-xs font-semibold hover:bg-white/10 transition-all cursor-pointer"
            >
              Our Story
            </button>
          </div>
        </div>

        {/* BEST SELLER SPOTLIGHT TILE (Spans 1 col, 2 rows) */}
        <div className="col-span-1 row-span-2 rounded-3xl bg-bento-beige border border-bento-brown/10 p-5 flex flex-col justify-between shadow-xs">
          <div>
            <span className="text-bento-yellow-text text-[10px] font-bold uppercase tracking-wider block mb-1">
              ⭐ Best Seller
            </span>
            <h3 className="font-display text-lg font-bold text-bento-brown mb-2">
              {bentoBestSeller ? bentoBestSeller.name : 'Sea Salt Sourdough'}
            </h3>
            <p className="text-stone-600 text-xs leading-relaxed line-clamp-3 mb-3">
              {bentoBestSeller ? bentoBestSeller.description : 'Authentic 48-hour fermented loaf with a dark crusty perfection and soft airy crumb.'}
            </p>
          </div>

          <div className="space-y-3">
            {bentoBestSeller && (
              <div className="rounded-xl overflow-hidden aspect-video w-full relative border border-bento-brown/5">
                <img 
                  src={bentoBestSeller.imageUrl}
                  alt={bentoBestSeller.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <span className="absolute bottom-2 right-2 rounded-md bg-stone-900/80 backdrop-blur-md px-2 py-0.5 text-xs font-bold text-white">
                  ${bentoBestSeller.price.toFixed(2)}
                </span>
              </div>
            )}
            {bentoBestSeller && (
              <button
                onClick={() => onAddToCart(bentoBestSeller)}
                className="w-full bg-bento-brown text-white py-2 rounded-xl text-xs font-bold hover:bg-amber-900 transition-colors shadow-xs cursor-pointer"
              >
                Add to Cart
              </button>
            )}
          </div>
        </div>

        {/* HEALTH & CERTIFIED SAFETY TILE (Spans 1 col, 2 rows) */}
        <div className="col-span-1 row-span-2 rounded-3xl bg-bento-green text-white p-5 flex flex-col justify-between shadow-xs border border-emerald-800/20">
          <div>
            <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center mb-4 text-xl border border-white/5">
              🛡️
            </div>
            <h3 className="text-lg font-medium tracking-tight mb-2 font-display">Certified Safety</h3>
            <p className="text-stone-100 text-[11px] leading-relaxed mb-4">
              We strictly enforce HACCP food safety standards so you can count on supreme certified hygiene.
            </p>
            <ul className="text-stone-100 text-xs space-y-2 font-mono">
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
                <span>HACCP Compliance</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
                <span>Daily Sanitization</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
                <span>Regular Health Audits</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-white"></span>
                <span>100% Traceable Flour</span>
              </li>
            </ul>
          </div>
          <div className="pt-3 border-t border-white/10 text-[10px] uppercase font-bold tracking-widest text-emerald-200 font-mono">
            Level: Premium Grade
          </div>
        </div>

        {/* STATS & METRICS GRID CELL (Spans 1 col, 2 rows) */}
        <div className="col-span-1 row-span-2 rounded-3xl bg-bento-gray border border-stone-200 p-5 flex flex-col justify-between shadow-xs">
          <div>
            <span className="text-stone-400 text-[10px] font-bold uppercase tracking-widest block mb-4 font-mono">
              Kitchen Stats
            </span>
            
            <div className="space-y-4">
              <div>
                <div className="flex justify-between items-baseline mb-1">
                  <span className="text-xs text-stone-600">Daily Bakes</span>
                  <span className="text-base font-bold text-stone-900">128+ Logs</span>
                </div>
                <div className="w-full bg-stone-200 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-bento-brown w-3/4 h-full rounded-full"></div>
                </div>
              </div>
              
              <div>
                <div className="flex justify-between items-baseline mb-1">
                  <span className="text-xs text-stone-600">Active Artisans</span>
                  <span className="text-base font-bold text-stone-900">12 Chefs</span>
                </div>
                <div className="w-full bg-stone-200 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-bento-brown w-1/2 h-full rounded-full"></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between items-baseline mb-1">
                  <span className="text-xs text-stone-600">Menu Choices</span>
                  <span className="text-base font-bold text-stone-900">{products.length} Items</span>
                </div>
                <div className="w-full bg-stone-200 h-1.5 rounded-full overflow-hidden">
                  <div className="bg-bento-brown w-5/6 h-full rounded-full"></div>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-stone-200">
            <div className="flex items-center gap-1.5 text-stone-700 text-xs">
              <Sparkles className="w-3.5 h-3.5 text-bento-yellow-text animate-pulse" />
              <span>Scorecard: <strong className="text-stone-900">100% Certified</strong></span>
            </div>
          </div>
        </div>

        {/* DYNAMIC TESTIMONIAL CELL (Spans 2 cols, 1 row) */}
        <div className="col-span-1 md:col-span-2 row-span-1 rounded-3xl bg-bento-yellow text-stone-900 p-5 flex flex-col justify-between shadow-xs relative overflow-hidden border border-amber-300">
          <div className="absolute right-4 top-2 text-6xl font-serif text-amber-800/10 select-none">“</div>
          
          <div className="flex-1 flex flex-col justify-center">
            <p className="text-xs sm:text-sm font-medium italic text-stone-850 leading-relaxed max-w-[90%]">
              "{activeReview.comment}"
            </p>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-amber-950/10">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-bento-brown animate-ping"></span>
              <span className="text-xs font-bold text-stone-900">— {activeReview.customerName}</span>
            </div>
            <div className="flex text-bento-yellow-text">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="h-3 w-3 fill-current" />
              ))}
            </div>
          </div>
        </div>

        {/* VISIT & ADDRESS CARD (Spans 1 col, 1 row) */}
        <div className="col-span-1 row-span-1 rounded-3xl bg-bento-red text-stone-900 p-4 flex flex-col justify-between shadow-xs border border-red-200">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-rose-800 block mb-1">
              Visit Us
            </span>
            <p className="text-[11px] leading-tight text-stone-600 block">
              Galleria Mall & Yaya Centre
            </p>
          </div>
          
          <div className="text-[10px] text-stone-500 space-y-0.5">
            <div className="flex items-center gap-1">
              <MapPin className="w-3 h-3 text-rose-700" />
              <span>Langata Rd, Nairobi</span>
            </div>
            <div className="flex items-center gap-1">
              <Clock className="w-3 h-3 text-rose-700" />
              <span>Mon-Sat: 7am - 8pm</span>
            </div>
          </div>
        </div>

      </div>

      {/* 3. Browse categories / Call to action */}
      <div className="bg-white border border-stone-200 rounded-3xl p-6 shadow-xs flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-1 text-center md:text-left">
          <h3 className="font-display text-xl font-bold text-stone-900">Craving Custom Tiered Event Cakes?</h3>
          <p className="text-xs text-stone-500 max-w-xl">
            We assemble breathtaking premium customized wedding, birthday, and baby shower cakes tailored exactly to your dietary guidelines and taste blueprints.
          </p>
        </div>
        <button
          onClick={() => {
            setActiveView('contact');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="bg-bento-brown text-white font-bold text-xs uppercase px-6 py-3 rounded-full hover:bg-amber-900 transition-colors shadow-sm inline-flex items-center gap-2 cursor-pointer"
        >
          <span>Get a Custom Quote</span>
          <ArrowRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* 4. Best-Selling Products Section */}
      <section className="space-y-6 pt-6" id="best-sellers">
        <div className="text-center md:text-left space-y-1.5 border-b border-bento-brown/10 pb-4">
          <span className="text-xs font-bold uppercase tracking-widest text-bento-yellow-text">Fresh From Hearth</span>
          <h2 className="font-display text-2xl font-bold tracking-tight text-stone-950">
            Legendary Customer Favorites
          </h2>
          <p className="max-w-2xl text-stone-500 text-xs text-center md:text-left">
            Treat your family to baked gold. Select from our organic 36-hour fermented breads and crumbly treats.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {bestSellers.map((product) => (
            <div 
              key={product.id}
              className="flex flex-col overflow-hidden rounded-3xl border border-bento-brown/10 bg-white transition-all hover:shadow-md hover:border-bento-brown/20"
            >
              {/* Product Image */}
              <div className="relative aspect-video w-full overflow-hidden bg-stone-50">
                <img 
                  referrerPolicy="no-referrer"
                  src={product.imageUrl} 
                  alt={product.name} 
                  className="h-full w-full object-cover"
                />
                <span className="absolute top-3 left-3 rounded-lg bg-bento-brown px-3 py-1 text-[9px] font-bold text-white uppercase tracking-wider shadow-sm">
                  Best Seller
                </span>
                <span className="absolute bottom-3 right-3 rounded-lg bg-stone-950/80 backdrop-blur-md px-3 py-1 text-xs font-bold text-white">
                  ${product.price.toFixed(2)}
                </span>
              </div>

              {/* Product Info */}
              <div className="flex flex-1 flex-col p-5 space-y-3">
                <div className="space-y-1">
                  <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-bento-yellow-text">
                    <span>{product.category}</span>
                    <div className="flex items-center space-x-1">
                      <Star className="h-3.5 w-3.5 fill-current text-amber-500" />
                      <span>{product.rating.toFixed(1)} ({product.ratingCount})</span>
                    </div>
                  </div>
                  <h3 className="font-display text-lg font-bold text-stone-950">
                    {product.name}
                  </h3>
                  <p className="text-xs text-stone-500 line-clamp-2">
                    {product.description}
                  </p>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1">
                  {product.tags.slice(0, 3).map((tag, i) => (
                    <span key={i} className="rounded-md bg-stone-50 border border-stone-200 px-2 py-0.5 text-[9px] text-stone-600">
                      #{tag}
                    </span>
                  ))}
                </div>

                {/* Footer action */}
                <div className="mt-auto pt-3 border-t border-stone-100 flex items-center justify-between">
                  <button
                    onClick={() => {
                      setActiveView('products');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="text-xs font-semibold text-bento-brown hover:underline cursor-pointer"
                  >
                    View Recipe
                  </button>
                  <button
                    onClick={() => onAddToCart(product)}
                    className="rounded-full bg-bento-brown px-4 py-2 text-xs font-bold text-white shadow-xs hover:bg-amber-900 hover:scale-103 transition-all text-center cursor-pointer"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
}
