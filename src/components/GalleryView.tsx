import React, { useState } from 'react';
import { ChefHat, ZoomIn, ZoomOut, X, ArrowLeft, ArrowRight, Eye } from 'lucide-react';
import { GalleryItem } from '../types';

interface GalleryViewProps {
  galleryItems: GalleryItem[];
}

export default function GalleryView({ galleryItems }: GalleryViewProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [activeLightboxIndex, setActiveLightboxIndex] = useState<number | null>(null);
  const [zoomLevel, setZoomLevel] = useState<number>(1);

  const categories = ['All', 'Cakes', 'Pastries', 'Bread', 'Event', 'Behind the scenes'];

  const filteredItems = selectedCategory === 'All'
    ? galleryItems
    : galleryItems.filter(item => item.category === selectedCategory);

  const openLightbox = (index: number) => {
    // Find absolute index of filtered item in full list or local index
    setActiveLightboxIndex(index);
    setZoomLevel(1);
  };

  const closeLightbox = () => {
    setActiveLightboxIndex(null);
    setZoomLevel(1);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeLightboxIndex !== null) {
      const nextIndex = (activeLightboxIndex + 1) % filteredItems.length;
      setActiveLightboxIndex(nextIndex);
      setZoomLevel(1);
    }
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (activeLightboxIndex !== null) {
      const prevIndex = (activeLightboxIndex - 1 + filteredItems.length) % filteredItems.length;
      setActiveLightboxIndex(prevIndex);
      setZoomLevel(1);
    }
  };

  const toggleZoom = () => {
    setZoomLevel(prev => (prev === 1 ? 1.5 : 1));
  };

  return (
    <div className="space-y-16 pb-20 animate-fadeIn" id="bakery-gallery-workspace">
      
      {/* Gallery Header */}
      <section className="bg-amber-100/35 border-b border-amber-100 py-12 text-center">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-700">Artisan Masterpieces</span>
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-stone-950 sm:text-4xl md:text-5xl">
            Sourdough Crumb & Pastry Photo Gallery
          </h1>
          <p className="max-w-xl mx-auto text-stone-600 text-xs sm:text-sm leading-relaxed">
            Take a visual tour inside our warm convective stone deck ovens, wedding cake assemblies, and freshly glazed cinnamon loops.
          </p>
        </div>
      </section>

      {/* Main Category Filter Control Bar */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-10">
        
        <div className="flex flex-wrap items-center justify-center gap-1.5" id="gallery-category-tabs">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-2xl px-5 py-2 text-xs font-bold transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-bento-brown text-white shadow-xs'
                  : 'bg-white text-stone-700 hover:bg-stone-55 border border-stone-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Dynamic Image Grid */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredItems.map((item, index) => (
            <div 
              key={item.id}
              onClick={() => openLightbox(index)}
              className="group relative h-80 rounded-3xl overflow-hidden shadow-xs hover:shadow-lg border border-bento-brown/10 cursor-pointer bg-stone-50"
            >
              {/* Gallery Image */}
              <img 
                referrerPolicy="no-referrer"
                src={item.imageUrl} 
                alt={item.title} 
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              
              {/* Dim Hover Overlay styling */}
              <div className="absolute inset-0 bg-stone-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                <div className="rounded-full bg-white/95 backdrop-blur-xs p-3 text-stone-950 shadow-md transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                  <Eye className="h-6 w-6 text-bento-brown" />
                </div>
              </div>

              {/* Title & Category Box */}
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-stone-950/90 via-stone-950/60 to-transparent p-5">
                <span className="rounded-lg bg-bento-brown px-2.5 py-1 text-[8px] font-bold text-bento-yellow uppercase tracking-widest">
                  {item.category}
                </span>
                <h3 className="font-display text-sm font-bold text-white mt-1.5 truncate group-hover:text-bento-yellow transition-colors">
                  {item.title}
                </h3>
                <p className="text-[10px] text-stone-300 mt-1 line-clamp-1">
                  {item.description}
                </p>
              </div>

            </div>
          ))}
        </div>

      </section>

      {/* Lightbox full-screen Overlay */}
      {activeLightboxIndex !== null && filteredItems[activeLightboxIndex] && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-stone-950/95 backdrop-blur-sm p-4 animate-fadeIn"
          onClick={closeLightbox}
        >
          {/* Action buttons Top right */}
          <div className="absolute top-4 right-4 flex items-center space-x-3 text-white z-10" onClick={(e)=>e.stopPropagation()}>
            <button 
              onClick={toggleZoom}
              className="rounded-full bg-stone-850 p-2.5 hover:bg-stone-800 transition-colors cursor-pointer border border-stone-800"
              title={zoomLevel === 1 ? 'Zoom In' : 'Zoom Out'}
            >
              {zoomLevel === 1 ? <ZoomIn className="h-5 w-5" /> : <ZoomOut className="h-5 w-5" />}
            </button>
            <button 
              onClick={closeLightbox} 
              className="rounded-full bg-stone-850 p-2.5 hover:bg-rose-950 transition-colors cursor-pointer border border-stone-800"
              title="Close Image"
            >
              <X className="h-5 w-5 text-rose-400" />
            </button>
          </div>

          {/* Left Arrow */}
          <button
            onClick={handlePrev}
            className="absolute left-4 rounded-full bg-stone-850 p-3 text-white border border-stone-850 hover:bg-stone-800 transition-colors cursor-pointer z-10"
            aria-label="Previous image"
          >
            <ArrowLeft className="h-6 w-6" />
          </button>

          {/* Core Image Display Area */}
          <div className="flex flex-col items-center max-w-4xl w-full space-y-4" onClick={(e)=>e.stopPropagation()}>
            <div className="relative overflow-hidden rounded-xl bg-stone-900 flex justify-center items-center shadow-2xl max-h-[70vh]">
              <img 
                referrerPolicy="no-referrer"
                src={filteredItems[activeLightboxIndex].imageUrl} 
                alt={filteredItems[activeLightboxIndex].title} 
                className="max-h-[70vh] max-w-full object-contain transition-transform duration-300"
                style={{ transform: `scale(${zoomLevel})` }}
              />
            </div>
            
            {/* Descriptive footnotes */}
            <div className="text-center text-white space-y-1.5 px-4 max-w-xl">
              <span className="text-[10px] uppercase tracking-widest font-bold text-amber-500">
                {filteredItems[activeLightboxIndex].category}
              </span>
              <h2 className="font-display text-lg font-bold leading-snug">
                {filteredItems[activeLightboxIndex].title}
              </h2>
              <p className="text-xs text-stone-400 leading-relaxed font-sans">
                {filteredItems[activeLightboxIndex].description}
              </p>
              <span className="text-[10px] font-mono text-stone-500 block">
                Image {activeLightboxIndex + 1} of {filteredItems.length}
              </span>
            </div>
          </div>

          {/* Right Arrow */}
          <button
            onClick={handleNext}
            className="absolute right-4 rounded-full bg-stone-850 p-3 text-white border border-stone-850 hover:bg-stone-800 transition-colors cursor-pointer z-10"
            aria-label="Next image"
          >
            <ArrowRight className="h-6 w-6" />
          </button>

        </div>
      )}

    </div>
  );
}
