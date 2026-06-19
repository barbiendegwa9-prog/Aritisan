import React from 'react';
import { ShieldCheck, Heart, Sparkles, Award, ChefHat, CheckCircle2, DollarSign, Headset, Clock, Truck } from 'lucide-react';

export default function AboutView() {
  const values = [
    {
      title: 'Our Quality',
      desc: 'We source exclusively organic, non-GMO stone-milled flours and pure dairy lipids. We never use hydrogenated fats or shelf-life chemical extenders.',
      icon: Award,
      color: 'bg-bento-brown text-white'
    },
    {
      title: 'Uncompromised Freshness',
      desc: 'Our ovens pre-heat at midnight, and bakers hand-shape every loaf daily. Any item not sold by dark is donated, guaranteeing absolute fresh status.',
      icon: Clock,
      color: 'bg-bento-beige text-bento-brown'
    },
    {
      title: 'Customer Satisfaction',
      desc: 'We believe each bake is an act of hospitality. From secure automated delivery updates to customized event catering, your joy is our highest concern.',
      icon: Heart,
      color: 'bg-bento-yellow text-bento-yellow-text'
    },
    {
      title: 'Baking Innovation',
      desc: 'While safeguarding old artisans heritage formulas, we introduce modern fermentation and custom culinary templates to pioneer light, fluffy doughs.',
      icon: Sparkles,
      color: 'bg-bento-red text-rose-850'
    }
  ];

  const trustFactors = [
    { title: 'Fresh Baked Every Day', desc: 'No frozen doughs or multi-day storage. Warm loaves exit ovens right into your delivery bags.', icon: Clock },
    { title: 'Premium Ingredients', desc: 'Real Madagascar vanilla beans, fresh field strawberries, and stoneground flours.', icon: Sparkles },
    { title: 'Certified Food Safety Practice', desc: 'Strict daily dry-heat steel sanitation, complete hair controls, and certified HACCP obedience.', icon: ShieldCheck },
    { title: 'Professional Bakers', desc: 'Led by certified chefs who have trained in traditional Paris and Vienna pastry techniques.', icon: ChefHat },
    { title: 'Secure Online Ordering', desc: 'M-pesa and secure local bank links to protect transit details and provide invoices.', icon: CheckCircle2 },
    { title: 'Fast & Reliable Delivery', desc: 'Dedicated insulated transport to ensure wedding and birthday tiers arrive in perfect shape.', icon: Truck },
    { title: 'Transparent Pricing', desc: 'No hidden order fees or sudden checkout surcharges. Itemised pricing shown clearly from step one.', icon: DollarSign },
    { title: 'Excellent Customer Support', desc: 'Direct WhatsApp and speedy email hotline to coordinate flavor custom requests or logistics updates.', icon: Headset }
  ];

  return (
    <div className="space-y-24 pb-20 animate-fadeIn" id="about-us-page">
      
      {/* Hero Header */}
      <section className="relative bg-bento-beige/40 py-16 text-center border-b border-bento-brown/10">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-bento-brown">The Golden Crust Heritage</span>
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-stone-950 sm:text-4xl md:text-5xl">
            A Passion for Sourdoughs & Fine Pastry
          </h1>
          <p className="text-stone-600 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Founded with a commitment to pure ingredients, slow dough fermentation, and rigorous safety standards, we have grown from a tiny fireplace stone oven into a beloved artisanal bakery.
          </p>
        </div>
      </section>

      {/* Company story */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          
          <div className="lg:col-span-6 relative">
            <div className="aspect-video sm:aspect-4/3 overflow-hidden rounded-2xl shadow-xl border-4 border-white bg-amber-100">
              <img 
                referrerPolicy="no-referrer"
                src="https://images.unsplash.com/photo-1509440159596-0249088772ff?w=800&auto=format&fit=crop&q=80" 
                alt="Bakers Shaping Loaves of Sourdough"
                className="h-full w-full object-cover"
              />
            </div>
            {/* Background elements */}
            <div className="absolute -top-3 -right-3 -z-10 h-24 w-24 rounded-full bg-amber-200 blur-xl opacity-60" />
          </div>

          <div className="lg:col-span-6 space-y-6">
            <h2 className="font-display text-2xl font-bold tracking-tight text-stone-950 sm:text-3xl">
              From Humble Flour to Legendary Folds
            </h2>
            <div className="text-stone-600 text-xs sm:text-sm space-y-4 leading-relaxed">
              <p>
                Our baking house started with a simple vision: to bring the authentic taste of slow-fermented crusty hearth bread and real French laminated pastries to our local neighborhood. We realized that modern industrial bakeries rely on chemical yeast boosters, chemical softeners, and artificial colorings to speed up lines, sacrificing digestibility and genuine depth of flavor.
              </p>
              <p>
                We decided to take the slow road. Our signature sourdough starter, named "Humble Hope", has been nurtured and fed twice daily since Day 1. By relying purely on sourdough wild yeasts, high hydration, and 36 hours of cold temperature retard, we produce loaves that are exceptionally digestible and crisp.
              </p>
              <p>
                Today, our professional team of passionate pastry artists and safety checkers works around the clock to create towering custom wedding cakes, silky cheesecakes, and morning croissants under strict HACCP guidelines.
              </p>
            </div>
          </div>

        </div>
      </section>

      {/* Vision & Mission */}
      <section className="bg-stone-950 py-16 text-white text-center relative overflow-hidden">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-2 text-left">
            
            {/* Vision card */}
            <div className="rounded-2xl border border-stone-800 bg-stone-900/40 p-8 space-y-4 relative">
              <div className="absolute top-6 right-6 h-10 w-10 text-amber-500 opacity-20">
                <ChefHat className="h-full w-full" />
              </div>
              <span className="text-xs uppercase font-mono tracking-widest text-amber-400">Our Aspirational Focus</span>
              <h3 className="font-display text-2xl font-bold text-white">Our Vision</h3>
              <p className="text-stone-300 text-xs sm:text-sm leading-relaxed">
                To become the most trusted and loved bakery brand by delivering exceptional baked products and memorable customer experiences, enriching moments in every home we serve.
              </p>
            </div>

            {/* Mission card */}
            <div className="rounded-2xl border border-stone-800 bg-stone-900/40 p-8 space-y-4 relative">
              <div className="absolute top-6 right-6 h-10 w-10 text-amber-500 opacity-20">
                <ShieldCheck className="h-full w-full" />
              </div>
              <span className="text-xs uppercase font-mono tracking-widest text-amber-400">Our Daily Purpose</span>
              <h3 className="font-display text-2xl font-bold text-white">Our Mission</h3>
              <p className="text-stone-300 text-xs sm:text-sm leading-relaxed">
                To provide fresh, delicious, and high-quality bakery products made with passion while maintaining the highest possible standards of hygiene, sanitation, and welcoming customer services.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Values */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-600">The Pillars of Golden Crust</span>
          <h2 className="font-display text-2xl font-bold tracking-tight text-stone-950 sm:text-3xl">Our Core Business Values</h2>
          <p className="mx-auto max-w-2xl text-stone-500 text-xs">
            We operate under a clear moral compass. Each batch of dough is shaped by these four key virtues.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v, i) => {
            const Icon = v.icon;
            return (
              <div key={i} className="rounded-3xl border border-bento-brown/10 bg-white p-6 shadow-xs hover:shadow-md transition-all space-y-4">
                <div className={`inline-flex rounded-2xl p-2.5 ${v.color}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <h3 className="font-display text-base font-bold text-stone-900">{v.title}</h3>
                <p className="text-xs leading-relaxed text-stone-500">{v.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Why Customers Should Trust Us */}
      <section className="bg-amber-50/30 py-16" id="why-trust-us">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8Off grid grid-cols-1 gap-12 lg:grid-cols-12">
          
          <div className="lg:col-span-4 space-y-4">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-700">Safety & Transparency</span>
            <h2 className="font-display text-2xl font-bold tracking-tight text-stone-950 sm:text-3xl">
              Why Customers Trust Our Bakery
            </h2>
            <p className="text-stone-600 text-xs sm:text-sm leading-relaxed">
              In food preparation, trust is earned at every checkpoint. We share our sourcing, sanitation, and pricing structures completely transparently so you enjoy peace of mind with every meal.
            </p>
            
            <div className="rounded-lg bg-white p-4 border border-amber-200/50 text-xs space-y-2">
              <span className="font-bold text-stone-900 block">✓ Certified Health Compliance</span>
              <p className="text-stone-500">Passed all regional physical inspect checklists with outstanding 100% scores for kitchen sanitization and safe temperatures.</p>
            </div>
          </div>

          <div className="lg:col-span-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
            {trustFactors.map((fact, index) => {
              const Icon = fact.icon;
              return (
                <div key={index} className="flex gap-4 p-4 rounded-xl bg-white border border-stone-100">
                  <div className="flex text-amber-600 rounded-lg bg-amber-500/10 p-2 shrink-0 h-fit">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-display text-sm font-semibold text-stone-900">{fact.title}</h3>
                    <p className="text-xs text-stone-500 leading-relaxed">{fact.desc}</p>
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
