import React from 'react';
import { ChefHat, Phone, Mail, MapPin, Clock, Facebook, Instagram, Youtube, ArrowUp } from 'lucide-react';

interface FooterProps {
  setActiveView: (view: string) => void;
  activeView: string;
}

export default function Footer({ setActiveView, activeView }: FooterProps) {
  const handles = {
    phone: '+254 712 345 678',
    whatsapp: 'https://wa.me/254712345678?text=Hello%20Golden%20Crust%20Bakery,%20I%20would%20like%20to%20place%20an%20order!',
    email: 'hello@goldencrustbakery.com',
    location: 'Ground Floor, Galleria Mall, Langata Road, Nairobi, Kenya',
    hours: 'Mon - Sat: 7:00 AM - 8:00 PM | Sun: 8:00 AM - 6:00 PM'
  };

  const navs = [
    { view: 'home', label: 'Welcome Hub' },
    { view: 'products', label: 'Bakery Catalog' },
    { view: 'gallery', label: 'Visual Showcase' },
    { view: 'safety', label: 'Hygiene & HACCP Standards' },
    { view: 'blog', label: 'Bakeries Blog' },
    { view: 'delivery', label: 'Package Tracker' },
    { view: 'contact', label: 'Write to Us' }
  ];

  const rollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-stone-900 text-stone-300">
      
      {/* Top CTA banner */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12">
        <div className="w-full bg-bento-brown py-12 px-8 sm:px-12 rounded-3xl text-white">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <h3 className="font-display text-2xl font-bold tracking-tight text-bento-yellow md:text-3xl">
                Craving Warm, Crispy Delights?
              </h3>
              <p className="mt-2 text-xs sm:text-sm text-stone-100 md:text-base font-medium max-w-xl">
                Our stone ovens heat up at 4:30 AM every day. Secure your favorite loaves, croissants, or custom celebration cakes right now!
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                id="footer-cta-order"
                onClick={() => {
                  setActiveView('products');
                  rollToTop();
                }}
                className="rounded-2xl bg-white px-6 py-3 text-xs font-bold text-bento-brown shadow-xs hover:bg-bento-yellow hover:text-stone-900 transition-all cursor-pointer"
              >
                Order Fresh Now
              </button>
              <button
                id="footer-cta-contact"
                onClick={() => {
                  setActiveView('contact');
                  rollToTop();
                }}
                className="rounded-2xl border border-white/20 px-5 py-3 text-xs font-bold hover:bg-white hover:text-bento-brown transition-all cursor-pointer bg-transparent text-white"
              >
                Custom Design Cakes
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer grid */}
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 md:grid-cols-4">
          
          {/* Col 1: Brand & Socials */}
          <div className="space-y-6">
            <div className="flex items-center space-x-2 text-white">
              <div className="rounded-2xl bg-bento-beige p-2 text-bento-brown border border-bento-brown/20">
                <ChefHat className="h-6 w-6" />
              </div>
              <span className="font-display text-xl font-bold tracking-tight">
                The Golden Crust
              </span>
            </div>
            <p className="text-sm leading-relaxed text-stone-400">
              Naturally fermented hand-kneaded heritage sourdoughs, legendary croissants, and exquisitely sculpted wedding and birthday centerpieces produced under certified HACCP hygiene controls.
            </p>
            
            {/* Social shares and platforms */}
            <div>
              <span className="text-xs uppercase tracking-widest font-semibold text-stone-500 block mb-3">Follow our rising dough</span>
              <div className="flex items-center space-x-4">
                <a 
                  href="#" 
                  className="rounded-full bg-stone-800 p-2 text-stone-400 hover:bg-amber-500 hover:text-stone-950 transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook className="h-5 w-5" />
                </a>
                <a 
                  href="#" 
                  className="rounded-full bg-stone-800 p-2 text-stone-400 hover:bg-amber-500 hover:text-stone-950 transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram className="h-5 w-5" />
                </a>
                <a 
                  href="#" 
                  className="rounded-full bg-stone-800 p-2 text-stone-400 hover:bg-amber-500 hover:text-stone-950 transition-colors"
                  aria-label="TikTok"
                >
                  {/* custom TikTok icon or letter */}
                  <span className="text-xs font-bold leading-normal font-mono">♬ TikTok</span>
                </a>
                <a 
                  href="#" 
                  className="rounded-full bg-stone-800 p-2 text-stone-400 hover:bg-amber-500 hover:text-stone-950 transition-colors"
                  aria-label="YouTube"
                >
                  <Youtube className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>

          {/* Col 2: Quick navigation */}
          <div>
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-white mb-6">Explore</h4>
            <ul className="space-y-3">
              {navs.map((nav) => (
                <li key={nav.view}>
                  <button
                    onClick={() => {
                      setActiveView(nav.view);
                      rollToTop();
                    }}
                    className={`text-sm tracking-wide transition-colors text-left hover:text-amber-400 cursor-pointer ${
                      activeView === nav.view ? 'text-amber-500 font-semibold' : 'text-stone-400'
                    }`}
                  >
                    {nav.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Business Hours */}
          <div className="space-y-6">
            <div>
              <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-white mb-4">Baking House Hours</h4>
              <p className="text-sm leading-relaxed text-stone-400">
                Fresh out of the stone oven every single dawn at 6:30 AM. Feel free to come enjoy the warmth of our cafe seating.
              </p>
            </div>
            <div className="rounded-lg bg-stone-800 p-4 space-y-2 border border-stone-700/50">
              <div className="flex items-center space-x-2 text-sm">
                <Clock className="h-4 w-4 text-amber-500" />
                <span className="font-semibold text-white">Opening Times</span>
              </div>
              <p className="text-xs text-stone-300">Mon - Sat: 7:00 AM - 8:00 PM</p>
              <p className="text-xs text-stone-300">Sunday: 8:00 AM - 6:00 PM</p>
              <p className="text-[10px] text-amber-400 font-medium">✨ Free Delivery within 3km of malls</p>
            </div>
          </div>

          {/* Col 4: Reach out */}
          <div className="space-y-4">
            <h4 className="font-display text-sm font-semibold uppercase tracking-wider text-white mb-6">Contact & Locate</h4>
            <div className="space-y-3 text-sm text-stone-400">
              <a href={`tel:${handles.phone}`} className="flex items-start space-x-3 hover:text-amber-400 transition-colors">
                <Phone className="mt-1 h-4 w-4 text-amber-500 shrink-0" />
                <span>{handles.phone}</span>
              </a>
              <a href={handles.whatsapp} target="_blank" rel="noopener noreferrer" className="flex items-start space-x-3 hover:text-emerald-400 transition-colors">
                <span className="mt-1 h-4 w-4 text-emerald-500 shrink-0 text-xs font-mono font-bold">WA</span>
                <span className="underline">WhatsApp Direct Chat</span>
              </a>
              <a href={`mailto:${handles.email}`} className="flex items-start space-x-3 hover:text-amber-400 transition-colors">
                <Mail className="mt-1 h-4 w-4 text-amber-500 shrink-0" />
                <span className="break-all">{handles.email}</span>
              </a>
              <div className="flex items-start space-x-3">
                <MapPin className="mt-1 h-4 w-4 text-amber-500 shrink-0" />
                <span>{handles.location}</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom copyright segment */}
        <div className="mt-12 border-t border-stone-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-stone-500 text-center sm:text-left">
            &copy; 2026 The Golden Crust Bakery. Crafted under strict HACCP purification, organic standards & professional pastry mastery. All rights reserved.
          </p>
          <button
            onClick={rollToTop}
            className="flex items-center space-x-1.5 rounded-full bg-stone-800 px-4 py-2 text-xs font-medium text-stone-300 hover:bg-stone-700 hover:text-white transition-all cursor-pointer border border-stone-700"
            aria-label="Back to Top"
          >
            <span>Top of page</span>
            <ArrowUp className="h-3.5 w-3.5 text-amber-400" />
          </button>
        </div>

      </div>
    </footer>
  );
}
