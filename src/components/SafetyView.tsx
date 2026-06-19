import React from 'react';
import { ShieldCheck, CheckCircle, HelpCircle, Thermometer, Sparkles, HeartPulse, HardHat, FileBadge } from 'lucide-react';

export default function SafetyView() {
  const standards = [
    {
      title: 'HACCP Standard Compliance',
      concept: 'Hazard Analysis Critical Control Point',
      desc: 'We map out every step of the ingredient path. Flour intake, baking temp spikes, and delivery locks are monitored continuously to neutralize chemical or physical contaminants.',
      icon: ShieldCheck,
      color: 'bg-bento-green text-white'
    },
    {
      title: 'Pure Food Grade Ingredients Only',
      concept: 'Zero Chemical Additives or Dyes',
      desc: 'We ban synthetic preservation chemicals, cheap high-fructose corn syrups, and hydrogenated oils. All products are structured around organic unbleached wheat and natural raw cane sugars.',
      icon: Sparkles,
      color: 'bg-bento-beige text-bento-brown'
    },
    {
      title: 'Double-Wiped Equipment Sanitization',
      concept: 'High-Temperature Steam Cycle',
      desc: 'All professional metal mixers, cooling screens, dough dividers, and stone deck convection ovens undergo rigorous cleaning using eco-safe organic sanitizers twice a day.',
      icon: HeartPulse,
      color: 'bg-stone-100 text-stone-800'
    },
    {
      title: 'Staff Safety & Handwashing Rituals',
      concept: 'Medical-Grade Personal Hygiene Protocols',
      desc: 'Our baking team wears complete hair nets and beard restraints. We enforce 30-second hot water scrubbing rituals before baking and random health temperature check checks.',
      icon: HardHat,
      color: 'bg-bento-beige text-stone-800'
    },
    {
      title: 'Fresh Daily Sourcing',
      concept: 'Cold-Chain Sourced Berries & Dairy',
      desc: 'Fruit toppings, cream toppings, and fresh strawberries are shipped daily in clean cold trucks and processed within 6 hours. Raw milk arrives fresh from local pastures.',
      icon: CheckCircle,
      color: 'bg-bento-yellow text-bento-yellow-text'
    },
    {
      title: 'Precision Temperature Guards',
      concept: 'Active Telemetry Monitoring Logs',
      desc: 'Our proofing chambers, butter lockers, and blast-chillers run on precision thermostats that notify the chef immediately if temperature fluctuates by even 0.5°C.',
      icon: Thermometer,
      color: 'bg-bento-red text-rose-850'
    }
  ];

  const certifications = [
    {
      title: 'HACCP food safety certification',
      issuer: 'International Food Guard Association (IFGA)',
      status: 'Active Audit Clear (June 2026)',
      desc: 'Certified complete compliance for processing raw wheat flour, dairy derivatives, and customized sponge cake fillings with zero physical contamination risks.',
      icon: FileBadge
    },
    {
      title: 'Annual Spotless Health Inspection Compliance',
      issuer: 'Public Health Sanitation Division',
      status: 'Score: 100% Perfect (Spotless Audit)',
      desc: 'Rigorous physical inspection check covering staff health cards, emergency water filtration, waste separation channels, and cold-chain precision telemetry grids.',
      icon: ShieldCheck
    },
    {
      title: 'Gold Star Quality Assurance Program',
      issuer: 'Bakers Craft Union Standards Guild',
      status: 'Triple-Grade Gold Seal Recipient',
      desc: 'Continuous program testing dough hydration ratios, crust thickness profiles, and natural levain sourdough yeast vitality to guarantee outstanding eating texture.',
      icon: FileBadge
    }
  ];

  return (
    <div className="space-y-20 pb-20 animate-fadeIn" id="safety-protocols-page">
      
      {/* Page Banner Header */}
      <section className="bg-bento-green text-white py-16 text-center border-b border-bento-green/20 relative">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-bento-green/50 via-teal-950 to-teal-950 -z-10" />
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-4">
          <span className="inline-flex items-center space-x-1 rounded-full bg-teal-500/10 px-3 py-1 text-xs font-semibold text-bento-yellow border border-teal-500/30">
            <span>🛡 Certified HACCP Food Safe Shield Approved</span>
          </span>
          <h1 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl">
            Pastry Purification & Food Safety Standards
          </h1>
          <p className="text-teal-200 text-xs sm:text-sm max-w-xl mx-auto leading-relaxed">
            Beautiful bakes must be absolutely safe. We respect our customers health by executing continuous sterile protocols from raw flour grain down to customized wedding cake shipping boxes.
          </p>
        </div>
      </section>

      {/* Six Pillars of Food Safety */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 max-w-2xl mx-auto mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-bento-green">The Sterile Vault Checks</span>
          <h2 className="font-display text-2xl font-bold tracking-tight text-stone-950 sm:text-3xl">
            Our Strict Daily Safety Guard Factors
          </h2>
          <p className="text-stone-500 text-xs">
            We operate our clean preparation zone with clinical care to guarantee you receive the purest bakes in town.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {standards.map((stand, i) => {
            const Icon = stand.icon;
            return (
              <div 
                key={i} 
                className="rounded-3xl border border-bento-green/10 bg-white p-6 shadow-xs hover:shadow-md transition-all space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className={`inline-flex rounded-2xl p-2.5 ${stand.color}`}>
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-[10px] uppercase font-mono tracking-widest font-bold text-bento-green block">
                      {stand.concept}
                    </span>
                    <h3 className="font-display text-base font-bold text-stone-900 mt-1">
                      {stand.title}
                    </h3>
                  </div>
                  <p className="text-xs leading-relaxed text-stone-600">
                    {stand.desc}
                  </p>
                </div>
                <div className="pt-3 border-t border-stone-200 flex items-center justify-between text-[10px] font-mono text-bento-green">
                  <span>Daily Checklist #0{i+1}</span>
                  <span className="font-bold">✓ VERIFIED PASS</span>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Official Audited Certifications */}
      <section className="bg-bento-beige/40 py-16 border-y border-bento-brown/10" id="official-certifications">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-3 max-w-2xl mx-auto mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-bento-brown">Audited Compliance</span>
            <h2 className="font-display text-2xl font-bold tracking-tight text-stone-950 sm:text-3xl">
              Official Food Safety seals & Accreditations
            </h2>
            <p className="text-stone-500 text-xs text-stone-600">
              Our facilities undergo random testing checks by national food security boards. We are proud of our spotless ratings.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {certifications.map((cert, index) => {
              const Icon = cert.icon;
              return (
                <div key={index} className="rounded-3xl bg-white p-6 border border-bento-green/10 flex flex-col justify-between shadow-xs">
                  <div className="space-y-4">
                    <div className="flex items-center space-x-3 text-bento-brown">
                      <div className="rounded-full bg-bento-beige p-2 text-bento-brown">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span className="text-[10px] uppercase font-mono tracking-wider text-bento-brown font-bold">Official Seal</span>
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-display text-sm font-bold text-stone-900 leading-tight">
                        {cert.title}
                      </h3>
                      <p className="text-[10px] font-mono text-stone-400">
                        Issuer: {cert.issuer}
                      </p>
                      <span className="inline-block rounded-md bg-bento-beige border border-bento-brown/20 text-bento-brown text-[10px] px-2 py-0.5 font-bold font-mono">
                        {cert.status}
                      </span>
                    </div>
                    <p className="text-xs text-stone-600 leading-relaxed">
                      {cert.desc}
                    </p>
                  </div>
                  <div className="mt-6 pt-3 border-t border-stone-100 flex items-center justify-between text-[11px] text-stone-500">
                    <span>Audit Status</span>
                    <span className="text-bento-green font-bold font-mono">● ENFORCED FULLY</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Trust Quote Banner */}
      <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 bg-bento-brown rounded-3xl p-8 text-center text-white relative overflow-hidden shadow-xs">
        <div className="space-y-4 relative z-10 max-w-2xl mx-auto">
          <HelpCircle className="h-8 w-8 text-bento-yellow mx-auto opacity-75" />
          <h2 className="font-display text-xl font-bold">Have Specific allergen Concerns?</h2>
          <p className="text-stone-100 text-xs leading-relaxed">
            We are completely transparent! If you or your guests have strong dairy, gluten, nut, or strawberry allergies, we maintain completely separate, sterile designated mixing bowls on custom cake commissions. Mention your allergy profiles in the contact form during checkouts!
          </p>
        </div>
        <div className="absolute top-0 right-0 h-40 w-40 rounded-full bg-white/5 blur-2xl" />
        <div className="absolute bottom-0 left-0 h-40 w-40 rounded-full bg-white/5 blur-2xl" />
      </section>

    </div>
  );
}
