import React, { useState } from 'react';
import { Truck, MapPin, Calendar, Clock, CheckCircle2, Search, ArrowRight, ShieldCheck, ShoppingBag, Send } from 'lucide-react';
import { Order, OrderStatus } from '../types';

interface DeliverySystemProps {
  orders: Order[];
  onAddManualOrder: (order: Order) => void;
  selectedTrackingOrderId: string;
  setSelectedTrackingOrderId: (orderId: string) => void;
}

export default function DeliverySystem({
  orders,
  onAddManualOrder,
  selectedTrackingOrderId,
  setSelectedTrackingOrderId
}: DeliverySystemProps) {
  
  // Tab control: 'track' | 'schedule'
  const [activeTab, setActiveTab] = useState<'track' | 'schedule'>('track');
  
  // Track order inputs
  const [searchQuery, setSearchQuery] = useState(selectedTrackingOrderId || '');
  const [trackError, setTrackError] = useState('');
  const [trackedOrder, setTrackedOrder] = useState<Order | null>(
    orders.find(o => o.id === selectedTrackingOrderId) || null
  );

  // Manual request form states
  const [customerName, setCustomerName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [orderDetails, setOrderDetails] = useState('');
  const [deliveryDate, setDeliveryDate] = useState('');
  const [preferredTime, setPreferredTime] = useState('11:00 AM - 1:00 PM');
  
  const [formSuccess, setFormSuccess] = useState(false);
  const [formError, setFormError] = useState('');

  // Handle Search order
  const handleSearchTrack = (e: React.FormEvent) => {
    e.preventDefault();
    setTrackError('');
    setTrackedOrder(null);

    const query = searchQuery.trim().toUpperCase();
    if (!query) {
      setTrackError('Please type a valid Order ID (e.g., ORD-102) or phone numbers.');
      return;
    }

    // Try finding by ID
    let found = orders.find(o => o.id === query || o.id.includes(query));
    
    // Try finding by phone
    if (!found) {
      found = orders.find(o => o.phoneNumber.includes(searchQuery));
    }

    if (found) {
      setTrackedOrder(found);
      setSelectedTrackingOrderId(found.id);
    } else {
      setTrackError(`Could not find order registry. Verify details and try again. (Default list has ORD-102 and others or checkout a basket)`);
    }
  };

  // Submit manual delivery form Section 8
  const handleManualRequestSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!customerName.trim() || !phoneNumber.trim() || !deliveryAddress.trim() || !orderDetails.trim() || !deliveryDate) {
      setFormError('Please fill out all delivery dispatch entries.');
      return;
    }

    const manualId = `ORD-M${Math.floor(10000 + Math.random() * 89999)}`;
    const invoiceNo = `TXN-M${Math.floor(700000 + Math.random() * 299999)}`;

    const newOrder: Order = {
      id: manualId,
      customerName,
      phoneNumber,
      deliveryAddress,
      deliveryDate,
      preferredTime,
      status: 'Order received',
      items: [], // manual order details are listed in the string
      totalAmount: 0, // offline paid or cash delivery
      paymentMethod: 'Cash on Delivery',
      createdAt: new Date().toISOString().split('T')[0],
      loyaltyPointsEarned: 10,
      invoiceNumber: invoiceNo
    };

    onAddManualOrder(newOrder);
    setTrackedOrder(newOrder);
    setSearchQuery(manualId);
    setSelectedTrackingOrderId(manualId);
    setFormSuccess(true);
    
    // Clear Form
    setCustomerName('');
    setPhoneNumber('');
    setDeliveryAddress('');
    setOrderDetails('');
    setDeliveryDate('');

    // Toggle back to tracking panel to view status!
    setTimeout(() => {
      setFormSuccess(false);
      setActiveTab('track');
    }, 3000);
  };

  // Stepper steps configuration Section 8
  const steps: { label: OrderStatus; desc: string; timeOffset: string }[] = [
    { label: 'Order received', desc: 'Secure order registers into our billing systems and oven rosters.', timeOffset: '0 Mins' },
    { label: 'Baking', desc: 'Sourdoughs, layer sponges and pastries are inside stone convective ovens.', timeOffset: '24 Mins later' },
    { label: 'Out for delivery', desc: 'Package leaves our clean zone inside climate insulated courier cars.', timeOffset: '45 Mins later' },
    { label: 'Delivered', desc: 'Successfully dispatched at your doorstep with safe digital invoice checks.', timeOffset: 'Delivered' }
  ];

  const getStepStatusIndex = (status: OrderStatus) => {
    if (status === 'Cancelled') return -1;
    return steps.findIndex(step => step.label === status);
  };

  const activeIndex = trackedOrder ? getStepStatusIndex(trackedOrder.status) : 0;

  return (
    <div className="space-y-16 pb-20 animate-fadeIn" id="order-packages-tracking-portal">
      
      {/* Header Banner */}
      <section className="bg-bento-beige/40 border-b border-bento-brown/10 py-12 text-center">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 space-y-3">
          <span className="text-xs font-bold uppercase tracking-widest text-bento-brown font-mono">Courier Logistics Desk</span>
          <h1 className="font-display text-3xl font-extrabold tracking-tight text-stone-950 sm:text-4xl md:text-5xl">
            Order Delivery Request & real-time Tracking
          </h1>
          <p className="max-w-xl mx-auto text-stone-600 text-xs sm:text-sm leading-relaxed">
            Request courier transport for offline purchases or track active oven baking parameters and delivery locations in high-precision.
          </p>
        </div>
      </section>

      {/* Primary Sub-Navigation Tabs */}
      <section className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="flex border-b border-stone-200">
          <button
            onClick={() => {
              setActiveTab('track');
              setTrackError('');
            }}
            className={`flex-1 text-center py-4 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer border-b-2 ${
              activeTab === 'track'
                ? 'border-bento-brown text-bento-brown'
                : 'border-transparent text-stone-400 hover:text-stone-700'
            }`}
          >
            🧭 1. Track Active Order Status
          </button>
          
          <button
            onClick={() => {
              setActiveTab('schedule');
              setFormError('');
            }}
            className={`flex-1 text-center py-4 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer border-b-2 ${
              activeTab === 'schedule'
                ? 'border-bento-brown text-bento-brown'
                : 'border-transparent text-stone-400 hover:text-stone-750'
            }`}
          >
            📋 2. Request Manual Delivery (Flagship buy)
          </button>
        </div>

        {/* TAB Content Pane */}
        <div className="mt-10">

          {/* TAB 1: REALTIME TRACKER */}
          {activeTab === 'track' && (
            <div className="space-y-12">
              
              {/* Search Core Form */}
              <div className="rounded-3xl border border-bento-brown/10 bg-white p-6 max-w-2xl mx-auto shadow-xs">
                <form onSubmit={handleSearchTrack} className="flex flex-col sm:flex-row gap-3">
                  <div className="relative flex-1">
                    <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-stone-400">
                      <Search className="h-4.5 w-4.5" />
                    </span>
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Insert order reference (e.g. ORD-102) or phone..."
                      className="w-full rounded-2xl border border-stone-200 bg-white py-3 pl-11 pr-4 text-xs focus:outline-none focus:border-bento-brown"
                    />
                  </div>
                  <button
                    type="submit"
                    className="rounded-2xl bg-bento-brown px-6 py-3 text-xs font-bold uppercase tracking-wider text-white hover:bg-amber-900 transition-colors shadow-xs cursor-pointer"
                  >
                    Track Package Progress
                  </button>
                </form>

                {trackError && (
                  <p className="text-xs text-rose-600 font-semibold mt-3 text-center bg-rose-50 border border-rose-100 p-2 rounded">
                    ⚠️ {trackError}
                  </p>
                )}
              </div>

              {/* Display Tracked Order parameters */}
              {trackedOrder ? (
                <div className="space-y-10 animate-fadeIn" id="tracking-display">
                  
                  {/* Status header summary */}
                  <div className="rounded-3xl bg-bento-brown text-white p-6 md:p-8 flex flex-col md:flex-row justify-between gap-6">
                    <div className="space-y-1">
                      <span className="text-[10px] uppercase font-mono tracking-widest text-bento-yellow font-bold">Status surveillance desk</span>
                      <h3 className="font-display text-2xl font-bold">Trace Receipt # {trackedOrder.id}</h3>
                      <p className="text-xs text-stone-100">
                        Customer: <span className="font-bold text-white">{trackedOrder.customerName}</span> | Phone: <span className="font-mono text-white">{trackedOrder.phoneNumber}</span>
                      </p>
                    </div>
                    
                    <div className="rounded-2xl bg-bento-brown/40 p-4 border border-white/10 h-fit min-w-[200px] text-xs space-y-1 font-mono">
                      <div className="flex justify-between"><span>Current Step:</span><span className="text-bento-yellow font-bold">{trackedOrder.status}</span></div>
                      <div className="flex justify-between"><span>Delivery Date:</span><span>{trackedOrder.deliveryDate}</span></div>
                      <div className="flex justify-between"><span>Pref Hours:</span><span>{trackedOrder.preferredTime}</span></div>
                    </div>
                  </div>

                  {/* STEPPER COMPONENT Section 8 */}
                  <div className="bg-white rounded-3xl border border-bento-brown/10 p-6 md:p-10 space-y-10 shadow-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-xs uppercase font-mono tracking-widest text-stone-400 font-bold">Oven to Doorstep Route Checklist</span>
                      <span className="text-xs rounded-lg bg-bento-beige text-bento-brown font-bold px-3 py-1 border border-bento-brown/10 font-mono">
                        🚚 Insulated Dispatch
                      </span>
                    </div>

                    <div className="relative">
                      {/* Grey Connector Line */}
                      <div className="absolute top-4 left-4 right-4 h-1 bg-stone-100 -z-10 hidden md:block" />
                      
                      {/* Stepper Node items */}
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
                        {steps.map((step, idx) => {
                          const isCompleted = idx <= activeIndex && trackedOrder.status !== 'Cancelled';
                          const isActive = idx === activeIndex && trackedOrder.status !== 'Cancelled';
                          
                          return (
                            <div key={idx} className="flex md:flex-col items-start md:items-center text-left md:text-center gap-4 md:gap-3">
                              
                              {/* Step circle */}
                              <div 
                                className={`rounded-full h-9 w-9 flex items-center justify-center font-bold text-xs shrink-0 shadow-sm ${
                                  isCompleted 
                                    ? 'bg-bento-green text-white border-2 border-bento-green animate-pulse'
                                    : 'bg-stone-50 text-stone-400 border border-stone-200'
                                }`}
                              >
                                {isCompleted ? '✓' : idx + 1}
                              </div>

                              {/* Label text */}
                              <div className="space-y-1">
                                <h4 className={`font-display text-sm font-bold ${
                                  isCompleted 
                                    ? 'text-bento-brown font-extrabold' 
                                    : 'text-stone-400 font-medium'
                                }`}>
                                  {step.label}
                                </h4>
                                <p className="text-[11px] text-stone-500 leading-normal max-w-xs md:mx-auto font-sans">
                                  {step.desc}
                                </p>
                                <span className="text-[10px] font-mono text-stone-400 block pt-0.5">
                                  {step.timeOffset}
                                </span>
                              </div>

                            </div>
                          );
                        })}
                      </div>

                    </div>
                  </div>

                  {/* Dispatch details summary checklist */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    
                    <div className="rounded-3xl border border-bento-brown/10 bg-white p-6 space-y-3 shadow-xs">
                      <h4 className="font-display font-bold text-stone-900 border-b pb-2 text-xs uppercase text-bento-brown font-mono font-bold">Dispatch Destination details</h4>
                      <div className="text-xs text-stone-600 space-y-2 font-sans">
                        <p><span className="font-semibold text-stone-900 block">Recipient address:</span> {trackedOrder.deliveryAddress}</p>
                        <p><span className="font-semibold text-stone-900 block">Deliverers Contact:</span> {trackedOrder.phoneNumber}</p>
                        <p><span className="font-semibold text-stone-900 block">Payment mechanism approved:</span> {trackedOrder.paymentMethod}</p>
                      </div>
                    </div>

                    <div className="rounded-3xl border border-bento-brown/10 bg-white p-6 space-y-3 shadow-xs">
                      <h4 className="font-display font-bold text-stone-900 border-b pb-2 text-xs uppercase text-bento-brown font-mono font-bold">Package content checklist</h4>
                      <div className="text-xs text-stone-600 space-y-2 font-sans">
                        {trackedOrder.items.length === 0 ? (
                          <div className="italic text-stone-400 p-2 bg-bento-beige/20 border border-dashed border-bento-brown/10 rounded-xl text-[11px]">
                            Custom Offline Ordered products. Details: "Assorted breads & wedding cake request".
                          </div>
                        ) : (
                          <div className="space-y-1" id="package-checklist-items">
                            {trackedOrder.items.map((it, i) => (
                              <div key={i} className="flex justify-between items-center text-[11.5px]">
                                <span>• {it.product.name} (x{it.quantity})</span>
                                <span className="font-mono text-stone-900 font-bold">${(it.product.price * it.quantity).toFixed(2)}</span>
                              </div>
                            ))}
                            <div className="pt-2 border-t border-stone-100 flex justify-between font-bold text-stone-900">
                              <span>Total Amount:</span>
                              <span className="font-mono font-bold">${trackedOrder.totalAmount.toFixed(2)}</span>
                            </div>
                          </div>
                        )}
                      </div>
                    </div>

                  </div>

                </div>
              ) : (
                <div className="text-center py-20 bg-stone-50/50 rounded-3xl border border-dashed border-stone-200 max-w-2xl mx-auto space-y-3">
                  <ShoppingBag className="h-10 w-10 text-stone-400 mx-auto" />
                  <h3 className="font-display text-base font-bold text-stone-900">Waiting for tracking order search</h3>
                  <p className="text-xs text-stone-500 max-w-xs mx-auto">
                    Search an order above. Type <span className="font-semibold font-mono text-bento-brown">ORD-102</span> or purchase a shopping cart basket to test live stepper tracking!
                  </p>
                </div>
              )}

            </div>
          )}

          {/* TAB 2: MANUAL DISPATCH REQUEST SCHEDULER FORM */}
          {activeTab === 'schedule' && (
            <div className="max-w-2xl mx-auto rounded-3xl border border-bento-brown/10 bg-bento-beige/30 p-8 shadow-sm">
              <div className="space-y-2 mb-6 text-center">
                <h3 className="font-display text-xl font-bold text-stone-950">Offline Delivery Request scheduler</h3>
                <p className="text-xs text-stone-500">
                  Did you purchase breads or cakes physical inside our Mall Station? Schedule your secure climate transport carrier instantly.
                </p>
              </div>

              <form onSubmit={handleManualRequestSubmit} className="space-y-4">
                
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-bento-brown mb-1 font-mono">Customer Name</label>
                    <input
                      type="text"
                      required
                      value={customerName}
                      onChange={(e)=>setCustomerName(e.target.value)}
                      placeholder="e.g. Timothy Kirwa"
                      className="w-full rounded-2xl border border-stone-200 bg-white px-3 py-2 text-xs focus:outline-none focus:border-bento-brown"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-bento-brown mb-1 font-mono">Phone Number</label>
                    <input
                      type="tel"
                      required
                      value={phoneNumber}
                      onChange={(e)=>setPhoneNumber(e.target.value)}
                      placeholder="+254 711 222 333"
                      className="w-full rounded-2xl border border-stone-200 bg-white px-3 py-2 text-xs focus:outline-none focus:border-bento-brown"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-bento-brown mb-1 font-mono">Delivery Date</label>
                    <input
                      type="date"
                      required
                      value={deliveryDate}
                      onChange={(e)=>setDeliveryDate(e.target.value)}
                      className="w-full rounded-2xl border border-stone-200 bg-white px-3 py-2 text-xs focus:outline-none focus:border-bento-brown"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold uppercase tracking-wider text-bento-brown mb-1 font-mono">Preferred Hours</label>
                    <select
                      value={preferredTime}
                      onChange={(e)=>setPreferredTime(e.target.value)}
                      className="w-full rounded-2xl border border-stone-200 bg-white px-3 py-2 text-xs focus:outline-none focus:border-bento-brown"
                    >
                      <option value="7:00 AM - 9:00 AM">7:00 AM - 9:00 AM</option>
                      <option value="11:00 AM - 1:00 PM">11:00 AM - 1:00 PM</option>
                      <option value="3:00 PM - 5:00 PM">3:00 PM - 5:00 PM</option>
                      <option value="6:00 PM - 8:00 PM">6:00 PM - 8:00 PM</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-bento-brown mb-1 font-mono">Bought Products details</label>
                  <textarea
                    rows={2}
                    required
                    value={orderDetails}
                    onChange={(e)=>setOrderDetails(e.target.value)}
                    placeholder="E.g. 2 Butter Croissants, 1 Chocolate Fudge Cake (receipt coupon #765)"
                    className="w-full rounded-2xl border border-stone-200 bg-white px-3 py-2 text-xs focus:outline-none focus:border-bento-brown"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase tracking-wider text-bento-brown mb-1 font-mono">Delivery Address</label>
                  <textarea
                    rows={2}
                    required
                    value={deliveryAddress}
                    onChange={(e)=>setDeliveryAddress(e.target.value)}
                    placeholder="House Number, Floor, Estate name, Google pins descriptor..."
                    className="w-full rounded-2xl border border-stone-200 bg-white px-3 py-2 text-xs focus:outline-none focus:border-bento-brown"
                  />
                </div>

                {formError && (
                  <p className="text-xs text-rose-600 font-semibold font-mono">⚠️ {formError}</p>
                )}

                {formSuccess && (
                  <div className="rounded-lg bg-teal-55 border border-teal-200 p-4 text-xs font-semibold text-teal-800 font-mono">
                    ✓ Your manual delivery request was registered! Redirecting to trace stepper...
                  </div>
                )}

                <button
                  type="submit"
                  id="manual-delivery-submit-btn"
                  className="w-full rounded-2xl bg-bento-brown py-3 text-xs font-bold uppercase tracking-wider text-white shadow-md hover:bg-amber-900 transition-colors inline-flex justify-center items-center space-x-1.5 cursor-pointer"
                >
                  <span>Request courier Dispatch</span>
                  <Send className="h-4 w-4" />
                </button>
              </form>
            </div>
          )}

        </div>
      </section>

    </div>
  );
}
