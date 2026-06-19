import React, { useState } from 'react';
import { Phone, Mail, MapPin, Clock, MessageSquare, Star, Send, Map, StarHalf, Heading } from 'lucide-react';
import { ContactMessage, Review } from '../types';

interface ContactViewProps {
  onAddContactMessage: (msg: ContactMessage) => void;
  onAddReview: (review: Review) => void;
  reviews: Review[];
}

export default function ContactView({ onAddContactMessage, onAddReview, reviews }: ContactViewProps) {
  // Contact Form State
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactSubject, setContactSubject] = useState('');
  const [contactMsg, setContactMsg] = useState('');
  const [contactSuccess, setContactSuccess] = useState(false);
  const [contactError, setContactError] = useState('');

  // Review Form State
  const [revName, setRevName] = useState('');
  const [revRating, setRevRating] = useState<number>(5);
  const [revMsg, setRevMsg] = useState('');
  const [revCategory, setRevCategory] = useState<string>('Cakes');
  const [revSuccess, setRevSuccess] = useState(false);
  const [revError, setRevError] = useState('');

  // Simulating Map interactivity
  const [activeMallLocation, setActiveMallLocation] = useState<'galleria' | 'yaya' | 'village'>('galleria');

  const mallData = {
    galleria: {
      name: 'Galleria Mall Flagship Branch',
      coords: 'Langata Rd / Magadi Rd Intersection, Nairobi',
      phone: '+254 712 345 678',
      hours: 'Mon-Sun: 7:00 AM - 9:00 PM',
      landmark: 'Ground Floor, right beside the majestic central glass dome water fountain'
    },
    yaya: {
      name: 'Yaya Centre Patisserie Loft',
      coords: 'Argwings Kodhek Road, Kilimani, Nairobi',
      phone: '+254 722 555 444',
      hours: 'Mon-Sun: 8:00 AM - 8:30 PM',
      landmark: 'Level 2 Food Court corner, facing the botanical garden terrace'
    },
    village: {
      name: 'Village Market Hearth Lounge',
      coords: 'Limuru Road, Gigiri, Nairobi',
      phone: '+254 733 999 111',
      hours: 'Mon-Sun: 7:00 AM - 10:00 PM',
      landmark: 'New Wing Phase 3, next to the water roof cascades area'
    }
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !contactEmail.trim() || !contactSubject.trim() || !contactMsg.trim()) {
      setContactError('Please fill out all contact input boxes safely.');
      return;
    }

    const newMessage: ContactMessage = {
      id: `msg_${Date.now()}`,
      name: contactName,
      email: contactEmail,
      subject: contactSubject,
      message: contactMsg,
      date: new Date().toISOString().split('T')[0]
    };

    onAddContactMessage(newMessage);
    setContactSuccess(true);
    setContactError('');
    
    // Clear form
    setContactName('');
    setContactEmail('');
    setContactSubject('');
    setContactMsg('');

    setTimeout(() => setContactSuccess(false), 5000);
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!revName.trim() || !revMsg.trim()) {
      setRevError('Please enter both your name and review remarks.');
      return;
    }

    const newReview: Review = {
      id: `rev_${Date.now()}`,
      customerName: revName,
      rating: revRating,
      comment: revMsg,
      category: revCategory,
      date: new Date().toISOString().split('T')[0],
      approved: false // Handed to Admin Dashboard for approval!
    };

    onAddReview(newReview);
    setRevSuccess(true);
    setRevError('');

    // Clear form
    setRevName('');
    setRevRating(5);
    setRevMsg('');

    setTimeout(() => setRevSuccess(false), 5000);
  };

  return (
    <div className="space-y-24 pb-20 animate-fadeIn" id="contact-and-reviews-page">
      
      {/* Page Header */}
      <section className="bg-bento-beige/40 border-b border-bento-brown/10 py-12 text-center">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-bento-brown">Get In Touch</span>
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-stone-950 sm:text-4xl md:text-5xl">
            Contact Us & Leave a Public Review
          </h1>
          <p className="max-w-xl mx-auto text-stone-600 text-xs sm:text-sm leading-relaxed">
            Have custom events catering requirements or want to let us know how your custom velvet birthday cake tasted? Reach our team here.
          </p>
        </div>
      </section>

      {/* Main Grid: Contact Cards & Form */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          
          {/* Contact Cards */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-2">
              <span className="text-xs uppercase font-mono tracking-widest font-bold text-bento-brown">Golden Crust Hubs</span>
              <h2 className="font-display text-2xl font-bold tracking-tight text-stone-950">Reach Our Support channels</h2>
              <p className="text-xs leading-relaxed text-stone-500">
                Writers and chefs check our communications twice daily. Choose a direct method of contact.
              </p>
            </div>

            <div className="space-y-4">
              {/* Phone */}
              <div className="rounded-3xl border border-bento-brown/10 bg-white p-5 flex items-start space-x-4">
                <div className="rounded-2xl bg-bento-beige p-2 text-bento-brown shrink-0">
                  <Phone className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-sm font-bold text-stone-900">Phone hotline Support</h3>
                  <p className="text-xs text-stone-600 mt-1">Mon - Sun: 7:00 AM - 9:00 PM</p>
                  <a href="tel:+254712345678" className="text-xs font-mono font-bold text-bento-brown underline block mt-1">+254 712 345 678</a>
                </div>
              </div>

              {/* Email */}
              <div className="rounded-3xl border border-bento-brown/10 bg-white p-5 flex items-start space-x-4">
                <div className="rounded-2xl bg-bento-beige p-2 text-bento-brown shrink-0">
                  <Mail className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-sm font-bold text-stone-900">Official Email Support</h3>
                  <p className="text-xs text-stone-600 mt-1">Send custom blueprints or invoice charts.</p>
                  <a href="mailto:hello@goldencrustbakery.com" className="text-xs font-mono font-bold text-bento-brown underline block mt-1">hello@goldencrustbakery.com</a>
                </div>
              </div>

              {/* WhatsApp */}
              <div className="rounded-3xl border border-bento-brown/10 bg-white p-2.5 px-5 flex items-center justify-between">
                <div className="flex items-center space-x-3 text-stone-950">
                  <span className="text-emerald-500 text-xs font-bold shrink-0">WA</span>
                  <div>
                    <h3 className="font-display text-xs font-bold text-stone-900">Direct WhatsApp Chat</h3>
                    <p className="text-[10px] text-stone-500">Order customized design cakes directly</p>
                  </div>
                </div>
                <a 
                  href="https://wa.me/254712345678?text=Hello%20The%20Golden%20Crust,%2520I%20would%20like%20to%20order..."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-emerald-650 px-3.5 py-1.5 text-[10px] font-bold text-white uppercase hover:bg-emerald-700 transition-all cursor-pointer"
                >
                  Direct Chat
                </a>
              </div>
            </div>

            {/* Business Hours Summary Card */}
            <div className="rounded-3xl bg-bento-brown p-6 text-white space-y-3">
              <div className="flex items-center space-x-2">
                <Clock className="h-5 w-5 text-bento-yellow" />
                <h3 className="font-display text-sm font-bold">Standard Store Hours</h3>
              </div>
              <p className="text-xs text-stone-100 leading-relaxed font-sans">
                Store gates open at 7:00 AM (Mon-Sat) for fresh morning bread pick-ups, warm coffees, and pastries. Sundry custom orders are processed from 9:00 AM.
              </p>
              <div className="text-xs font-mono pt-2 space-y-1 border-t border-white/10">
                <div className="flex justify-between"><span>Mon - Sat:</span><span className="text-bento-yellow font-bold">7:00 AM - 8:00 PM</span></div>
                <div className="flex justify-between"><span>Sunday:</span><span className="text-bento-yellow font-bold">8:00 AM - 6:00 PM</span></div>
              </div>
            </div>

          </div>

          {/* Contact Inquiry form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-bento-brown/10 bg-white p-8 shadow-sm">
              <h3 className="font-display text-xl font-bold text-stone-950 mb-6">Write to Us Direct</h3>
              
              <form onSubmit={handleContactSubmit} className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-500 mb-1 font-mono">Your Full Name</label>
                    <input
                      type="text"
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="Jane Doe"
                      className="w-full rounded-2xl border border-stone-200 bg-white px-3 py-2 text-xs focus:border-bento-brown focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-500 mb-1 font-mono">Your Email Address</label>
                    <input
                      type="email"
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder="jane@yourdomain.com"
                      className="w-full rounded-2xl border border-stone-200 bg-white px-3 py-2 text-xs focus:border-bento-brown focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-500 mb-1 font-mono">Inquiry Subject</label>
                  <input
                    type="text"
                    value={contactSubject}
                    onChange={(e) => setContactSubject(e.target.value)}
                    placeholder="E.g. Dynamic Custom Anniversary Cake Quote"
                    className="w-full rounded-2xl border border-stone-200 bg-white px-3 py-2 text-xs focus:border-bento-brown focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-stone-500 mb-1 font-mono">Your Detailed Message</label>
                  <textarea
                    rows={4}
                    value={contactMsg}
                    onChange={(e) => setContactMsg(e.target.value)}
                    placeholder="Detail your date, allergy specifications (nuts-free, lactose-free) and delivery locations..."
                    className="w-full rounded-2xl border border-stone-200 bg-white px-3 py-2 text-xs focus:border-bento-brown focus:outline-none"
                  />
                </div>

                {contactError && (
                  <p className="text-xs font-semibold text-rose-600">⚠️ {contactError}</p>
                )}

                {contactSuccess && (
                  <div className="rounded-lg bg-teal-55 border border-teal-200 p-4 text-xs font-semibold text-teal-800">
                    ✓ Your inquiry message was submitted successfully to our baking desk! We will reply via email within 12 hours.
                  </div>
                )}

                <button
                  type="submit"
                  id="contact-submit-btn"
                  className="rounded-full bg-bento-brown px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-md hover:bg-amber-900 transition-colors inline-flex items-center space-x-1.5 cursor-pointer"
                >
                  <span>Send Message</span>
                  <Send className="h-3.5 w-3.5" />
                </button>
              </form>

            </div>
          </div>

        </div>
      </section>

      {/* Interactive Location Vector Map Simulation */}
      <section className="bg-bento-beige/30 border-y border-bento-brown/10 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          
          <div className="text-center space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-bento-brown">Store Locator Map</span>
            <h2 className="font-display text-2xl font-bold tracking-tight text-stone-900">Interactive Location Map Representation</h2>
            <p className="text-xs text-stone-500 max-w-lg mx-auto">
              We operate three premium baking branches around Nairobi. Click a mall station tab to trace specific coordinates and landmark vectors.
            </p>
          </div>

          {/* Station Selection Tabs */}
          <div className="flex justify-center flex-wrap gap-2">
            {(Object.keys(mallData) as Array<keyof typeof mallData>).map((key) => (
              <button
                key={key}
                onClick={() => setActiveMallLocation(key)}
                className={`rounded-2xl px-4 py-2 text-xs font-bold transition-all cursor-pointer ${
                  activeMallLocation === key
                    ? 'bg-bento-brown text-white shadow-xs'
                    : 'bg-white text-stone-600 border border-stone-200 hover:bg-stone-100'
                }`}
              >
                {mallData[key].name.split(' ')[0]} Mall Station
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            
            {/* Visual Vector Map Canvas representation */}
            <div className="lg:col-span-7 rounded-3xl border-4 border-white shadow-md overflow-hidden bg-white h-96 relative">
              
              {/* Elegant Visual Grid representing streets and river */}
              <div className="absolute inset-0 flex flex-col justify-between opacity-20 pointer-events-none">
                {[...Array(10)].map((_, i) => (<div key={i} className="border-b border-stone-900 w-full h-1" />))}
              </div>
              <div className="absolute inset-0 flex justify-between opacity-20 pointer-events-none">
                {[...Array(10)].map((_, i) => (<div key={i} className="border-r border-stone-900 h-full w-1" />))}
              </div>

              {/* Decorative River vector */}
              <div className="absolute top-1/3 left-0 w-full h-8 bg-sky-105 rotate-12 -z-10 pointer-events-none" />

              {/* Major Roads representation */}
              <div className="absolute top-1/2 left-0 w-full h-4 bg-stone-100 pointer-events-none" />
              <div className="absolute left-1/4 top-0 w-4 h-full bg-stone-100 pointer-events-none" />
              <div className="absolute left-3/4 top-0 w-4 h-full bg-stone-100 pointer-events-none" />

              {/* Dynamic Interactive custom markers based on active Mall location */}
              {activeMallLocation === 'galleria' && (
                <div className="absolute top-1/2 left-1/4 -translate-y-6 -translate-x-3 shrink-0 flex flex-col items-center animate-bounce">
                  <div className="rounded-xl bg-bento-brown text-white font-mono text-[9px] font-bold py-1 px-2.5 shadow-md">
                    Galleria Mall Hub 📍
                  </div>
                  <div className="w-2.5 h-2.5 rounded-full bg-bento-brown border-2 border-white mt-1" />
                </div>
              )}

              {activeMallLocation === 'yaya' && (
                <div className="absolute top-1/4 left-3/4 -translate-y-3 -translate-x-3 shrink-0 flex flex-col items-center animate-bounce">
                  <div className="rounded-xl bg-bento-brown text-white font-mono text-[9px] font-bold py-1 px-2.5 shadow-md">
                    Yaya Patisserie 📍
                  </div>
                  <div className="w-2.5 h-2.5 rounded-full bg-bento-brown border-2 border-white mt-1" />
                </div>
              )}

              {activeMallLocation === 'village' && (
                <div className="absolute top-2/3 left-2/3 -translate-y-3 shrink-0 flex flex-col items-center animate-bounce">
                  <div className="rounded-xl bg-bento-green text-white font-mono text-[9px] font-bold py-1 px-2.5 shadow-md">
                    Village Market Lounge 📍
                  </div>
                  <div className="w-2.5 h-2.5 rounded-full bg-bento-green border-2 border-white mt-1" />
                </div>
              )}

              {/* Map Controls */}
              <div className="absolute bottom-4 right-4 bg-white/95 backdrop-blur-xs rounded-xl p-2.5 flex flex-col space-y-1 border border-stone-200/50 shadow-sm text-[10px] font-bold">
                <span className="text-stone-400 font-mono tracking-widest text-[8px] uppercase">Navigation</span>
                <span className="text-bento-brown">● Galleria Flagship</span>
                <span className="text-stone-750">● Yaya Centre Loft</span>
                <span className="text-stone-750">● Village Market Lounge</span>
              </div>

              <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-xs rounded-lg px-2 py-1 text-[9px] font-mono border text-stone-500">
                Zoom level: 14x • Active Map Render
              </div>

            </div>

            {/* Selected Mall Info Sheet */}
            <div className="lg:col-span-5 space-y-4">
              <div className="rounded-3xl border border-bento-brown/10 bg-white p-6 space-y-4 shadow-xs">
                <span className="text-[10px] uppercase font-mono text-bento-brown tracking-wider">Active branch parameters</span>
                <h3 className="font-display text-lg font-bold text-stone-900 leading-tight">
                  {mallData[activeMallLocation].name}
                </h3>
                
                <div className="space-y-3 pt-2 text-xs border-t border-stone-100 text-stone-600">
                  <div className="flex items-start space-x-2">
                    <MapPin className="h-4 w-4 text-bento-brown shrink-0 mt-0.5" />
                    <span>{mallData[activeMallLocation].coords}</span>
                  </div>
                  <div className="flex items-start space-x-2">
                    <Phone className="h-4 w-4 text-bento-brown shrink-0 mt-0.5" />
                    <a href={`tel:${mallData[activeMallLocation].phone}`} className="hover:underline font-mono">{mallData[activeMallLocation].phone}</a>
                  </div>
                  <div className="flex items-start space-x-2">
                    <Clock className="h-4 w-4 text-bento-brown shrink-0 mt-0.5" />
                    <span>{mallData[activeMallLocation].hours}</span>
                  </div>
                </div>

                <div className="rounded-2xl bg-bento-beige border border-bento-brown/10 p-3.5 mt-2">
                  <span className="text-[10px] font-bold text-bento-brown uppercase tracking-widest block font-mono">Landmark Tip:</span>
                  <p className="text-[11px] text-stone-600 mt-1 italic leading-relaxed">
                    "{mallData[activeMallLocation].landmark}"
                  </p>
                </div>

              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Reviews List & Reviews Submission Portal Section */}
      <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          
          {/* List of customer reviews */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-bento-brown">Dynamic Live Feedback</span>
              <h2 className="font-display text-2xl font-bold tracking-tight text-stone-900">What Our Guests Say</h2>
              <p className="text-xs text-stone-500">
                See real reviews left by our local foodies. Submitted reviews appear here after our admin audits them!
              </p>
            </div>

            <div className="space-y-4" id="feedback-reviews-list">
              {reviews.map((rev) => (
                <div key={rev.id} className="rounded-3xl border border-bento-brown/10 bg-white p-5 space-y-3 shadow-xs">
                  <div className="flex justify-between items-center text-xs">
                    <div>
                      <h4 className="font-display font-bold text-stone-900">{rev.customerName}</h4>
                      <span className="text-[9px] text-bento-brown font-mono font-bold">Bake Category: {rev.category || 'General'}</span>
                    </div>
                    <div className="text-right">
                      <div className="flex text-amber-500">
                        {[...Array(5)].map((_, i) => (
                          <Star 
                            key={i} 
                            className={`h-3 w-3 ${i < rev.rating ? 'fill-current' : 'text-stone-200'}`} 
                            id={`rev-star-${rev.id}-${i}`}
                          />
                        ))}
                      </div>
                      <span className="text-[9px] font-mono text-stone-400 mt-0.5 block">{rev.date}</span>
                    </div>
                  </div>
                  <p className="text-xs text-stone-600 leading-relaxed font-sans">
                    "{rev.comment}"
                  </p>
                  
                  {/* Approval preview for newly submitted reviews */}
                  {!rev.approved && (
                    <div className="rounded-xl bg-bento-beige border border-bento-brown/10 p-2 text-[9px] font-semibold text-bento-brown uppercase flex items-center justify-between font-mono">
                      <span>⏳ Pending Admin Approval (Approved reviews show publicly)</span>
                      <span className="text-[8px] bg-bento-brown text-white px-1.5 rounded-lg">Draft</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Submitting a brand new Review Card */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-bento-brown/10 bg-bento-beige/40 p-8 shadow-sm">
              <h3 className="font-display text-lg font-bold text-stone-900 mb-4">Submit Your Review</h3>
              
              <form onSubmit={handleReviewSubmit} className="space-y-4">
                
                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-bento-brown mb-1 font-mono">Your Name</label>
                  <input
                    type="text"
                    value={revName}
                    onChange={(e) => setRevName(e.target.value)}
                    placeholder="E.g. David Mwangi"
                    className="w-full rounded-2xl border border-stone-200 bg-white px-3 py-2 text-xs focus:outline-none focus:border-bento-brown"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-bento-brown mb-1 font-mono">Bake Category</label>
                    <select
                      value={revCategory}
                      onChange={(e) => setRevCategory(e.target.value)}
                      className="w-full rounded-2xl border border-stone-200 bg-white px-3 py-2 text-xs focus:outline-none focus:border-bento-brown"
                    >
                      <option value="Cakes">Cakes</option>
                      <option value="Pastries">Pastries</option>
                      <option value="Breads">Breads</option>
                      <option value="Desserts">Desserts</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-bento-brown mb-1 font-mono">Score Rating</label>
                    <div className="flex items-center space-x-1.5 pt-1.5">
                      {[1, 2, 3, 4, 5].map((val) => (
                        <button
                          key={val}
                          type="button"
                          onClick={() => setRevRating(val)}
                          className="text-amber-500 hover:scale-115 transition-transform cursor-pointer"
                        >
                          <Star className={`h-5 w-5 ${val <= revRating ? 'fill-current' : 'text-stone-300'}`} />
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-amber-800 mb-1">Reviews Message Remarks</label>
                  <textarea
                    rows={3}
                    value={revMsg}
                    onChange={(e) => setRevMsg(e.target.value)}
                    placeholder="We love hearing about cake moistness, sourdough crunch, and delivery hygiene levels..."
                    className="w-full rounded-lg border border-stone-200 bg-white px-3 py-2 text-xs focus:outline-none"
                  />
                </div>

                {revError && (
                  <p className="text-xs font-semibold text-rose-600">⚠️ {revError}</p>
                )}

                {revSuccess && (
                  <div className="rounded-lg bg-teal-50 border border-teal-200 p-3.5 text-xs font-semibold text-teal-850">
                    🎉 Thank you! Your review was sent to the bakery admin portal. It will update publicly once approved.
                  </div>
                )}

                <button
                  type="submit"
                  id="review-submit-btn"
                  className="w-full rounded-full bg-stone-900 px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-md hover:bg-stone-800 transition-colors inline-flex justify-center items-center space-x-1 cursor-pointer"
                >
                  <span>Submit review</span>
                  <Send className="h-3.5 w-3.5 text-amber-400" />
                </button>

              </form>

            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
