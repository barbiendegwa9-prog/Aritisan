import React, { useState } from 'react';
import { ShoppingCart, Trash2, X, ArrowRight, ShieldCheck, Check, DollarSign, Sparkles, CreditCard, Award, PhoneCall } from 'lucide-react';
import { CartItem, Order, Product } from '../types';

interface OrderingSystemProps {
  cart: CartItem[];
  isOpen: boolean;
  onClose: () => void;
  onUpdateQty: (productId: string, quantity: number) => void;
  onRemoveItem: (productId: string) => void;
  onClearCart: () => void;
  onPlaceOrder: (order: Order) => void;
  setActiveView: (view: string) => void;
  setSelectedTrackingOrderId: (orderId: string) => void;
}

export default function OrderingSystem({
  cart,
  isOpen,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearCart,
  onPlaceOrder,
  setActiveView,
  setSelectedTrackingOrderId
}: OrderingSystemProps) {
  // Checkout flow states: 'cart' | 'checkout' | 'success'
  const [checkoutStep, setCheckoutStep] = useState<'cart' | 'checkout' | 'success'>('cart');
  
  // Checkout form info
  const [customerName, setCustomerName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [deliveryAddress, setDeliveryAddress] = useState('');
  const [deliveryDate, setDeliveryDate] = useState('');
  const [preferredTime, setPreferredTime] = useState('11:00 AM');
  const [paymentMethod, setPaymentMethod] = useState<'M-pesa' | 'Credit/Debit Card' | 'Bank Transfer' | 'Cash on Delivery'>('M-pesa');
  
  // Payment auxiliary states
  const [mpesaCode, setMpesaCode] = useState('');
  const [cardNo, setCardNo] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [bankTxRef, setBankTxRef] = useState('');

  const [formError, setFormError] = useState('');
  const [lastCreatedOrder, setLastCreatedOrder] = useState<Order | null>(null);

  if (!isOpen) return null;

  const totalAmount = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  const loyaltyPointsEarned = Math.floor(totalAmount * 0.5); // 0.5 points per Dollar spent

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError('');

    if (!customerName.trim() || !phoneNumber.trim() || !deliveryAddress.trim() || !deliveryDate) {
      setFormError('Please complete all dispatch details: Name, Phone, Address, and Date.');
      return;
    }

    // Payment validation
    if (paymentMethod === 'M-pesa' && !mpesaCode.trim()) {
      setFormError('Please enter your 10-character M-pesa Transaction confirmation Code.');
      return;
    }
    if (paymentMethod === 'Credit/Debit Card' && (!cardNo.trim() || !cardExpiry.trim() || !cardCvv.trim())) {
      setFormError('Please complete all secure card fields: Card Number, Expiry, and CVV.');
      return;
    }
    if (paymentMethod === 'Bank Transfer' && !bankTxRef.trim()) {
      setFormError('Please fill in your Bank Transaction reference number or bank transfer code.');
      return;
    }

    const uniqueId = `ORD-${Math.floor(100000 + Math.random() * 900000)}`;
    const invoiceNo = `TXN-${Math.floor(500000 + Math.random() * 499999)}`;

    const newOrder: Order = {
      id: uniqueId,
      customerName,
      phoneNumber,
      deliveryAddress,
      deliveryDate,
      preferredTime,
      status: 'Order received',
      items: [...cart],
      totalAmount,
      paymentMethod,
      createdAt: new Date().toISOString().split('T')[0],
      loyaltyPointsEarned,
      invoiceNumber: invoiceNo
    };

    onPlaceOrder(newOrder);
    setLastCreatedOrder(newOrder);
    setCheckoutStep('success');
    onClearCart();
  };

  const handleTrackCreatedOrder = () => {
    if (lastCreatedOrder) {
      setSelectedTrackingOrderId(lastCreatedOrder.id);
      setActiveView('delivery');
      onClose();
      // reset states
      setCheckoutStep('cart');
      setCustomerName('');
      setPhoneNumber('');
      setDeliveryAddress('');
      setDeliveryDate('');
      setMpesaCode('');
      setCardNo('');
      setBankTxRef('');
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden" aria-labelledby="slide-over-title" role="dialog" aria-modal="true">
      {/* Dim backdrop */}
      <div 
        className="absolute inset-0 bg-stone-900/60 backdrop-blur-xs transition-opacity" 
        onClick={checkoutStep === 'success' ? handleTrackCreatedOrder : onClose}
      />

      <div className="absolute inset-y-0 right-0 flex max-w-full pl-10" id="slide-over-container">
        
        <div className="w-screen max-w-md transform bg-white shadow-2xl transition-all flex flex-col h-full animate-slideInRight">
          
          {/* Header */}
          <div className="border-b border-stone-200/60 bg-stone-50 px-6 py-6 flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-stone-900 flex items-center space-x-2" id="slide-over-title">
              <ShoppingCart className="h-5 w-5 text-amber-600" />
              <span>
                {checkoutStep === 'cart' && 'Your Shopping Basket'}
                {checkoutStep === 'checkout' && 'Secure Checkout'}
                {checkoutStep === 'success' && 'Order Placed!'}
              </span>
            </h2>
            <button
              onClick={checkoutStep === 'success' ? handleTrackCreatedOrder : onClose}
              className="rounded-full bg-stone-100 p-1.5 text-stone-400 hover:bg-stone-200 hover:text-stone-700 transition-colors cursor-pointer"
            >
              <X className="h-4.5 w-4.5" />
            </button>
          </div>

          {/* Scrolling Core Content */}
          <div className="flex-1 overflow-y-auto px-6 py-4">
            
            {/* STEP 1: CART LIST VIEW */}
            {checkoutStep === 'cart' && (
              <div className="space-y-6">
                {cart.length === 0 ? (
                  <div className="text-center py-24 space-y-4">
                    <div className="rounded-full bg-amber-50 p-4 w-16 h-16 mx-auto flex items-center justify-center">
                      <ShoppingCart className="h-8 w-8 text-amber-500/50" />
                    </div>
                    <h3 className="font-display text-base font-bold text-stone-950">Your basket is entirely empty</h3>
                    <p className="text-xs text-stone-500 max-w-xs mx-auto">
                      Flip back to the menu catalog and add sourdough boules, chocolate celebrations, or crispy pastries to fire up oven!
                    </p>
                    <button
                      onClick={() => {
                        setActiveView('products');
                        onClose();
                      }}
                      className="rounded-full bg-amber-600 px-5 py-2 text-xs font-bold uppercase text-white hover:bg-amber-700 transition-colors cursor-pointer shadow-sm"
                    >
                      Browse Bakery Catalog
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="flex justify-between items-center text-xs font-mono text-stone-400">
                      <span>{totalItems} items selected</span>
                      <button 
                        onClick={onClearCart} 
                        className="text-stone-500 hover:text-rose-600 cursor-pointer underline decoration-dotted"
                      >
                        Clear entire basket
                      </button>
                    </div>

                    <div className="divide-y divide-stone-100 max-h-[55vh] overflow-y-auto pr-1">
                      {cart.map((item) => (
                        <div key={item.product.id} className="flex py-4 space-x-3 items-start justify-between">
                          <img 
                            referrerPolicy="no-referrer"
                            src={item.product.imageUrl} 
                            alt={item.product.name} 
                            className="h-14 w-14 rounded-lg object-cover shrink-0 border border-amber-100 bg-stone-50"
                          />
                          <div className="flex-1 space-y-1">
                            <h4 className="font-display text-xs font-bold text-stone-900 leading-tight">
                              {item.product.name}
                            </h4>
                            <span className="text-[10px] font-mono text-emerald-700 block">
                              ${item.product.price.toFixed(2)} / each
                            </span>
                            
                            {/* Quantity Editor */}
                            <div className="flex items-center space-x-2 pt-1">
                              <button
                                onClick={() => onUpdateQty(item.product.id, item.quantity - 1)}
                                className="rounded bg-stone-100 px-2 py-0.5 text-xs font-bold hover:bg-stone-200 cursor-pointer"
                              >
                                -
                              </button>
                              <span className="text-xs font-bold font-mono text-stone-850 px-2">{item.quantity}</span>
                              <button
                                onClick={() => onUpdateQty(item.product.id, item.quantity + 1)}
                                className="rounded bg-stone-100 px-2 py-0.5 text-xs font-bold hover:bg-stone-200 cursor-pointer"
                              >
                                +
                              </button>
                            </div>
                          </div>
                          
                          <div className="text-right space-y-2">
                            <span className="font-display text-xs font-bold text-stone-950 font-mono block">
                              ${(item.product.price * item.quantity).toFixed(2)}
                            </span>
                            <button
                              onClick={() => onRemoveItem(item.product.id)}
                              className="text-stone-400 hover:text-rose-650 cursor-pointer"
                              title="Delete Item"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* STEP 2: DISPATCH AND SECURE PAYMENTS INFO */}
            {checkoutStep === 'checkout' && (
              <form onSubmit={handleCheckoutSubmit} className="space-y-6">
                
                {/* Delivery schedule details form Section 8 */}
                <div className="space-y-3 bg-amber-500/5 p-4 rounded-xl border border-amber-100">
                  <h3 className="font-display text-xs font-bold uppercase tracking-wider text-amber-850">
                    📍 Delivery request details & scheduler
                  </h3>
                  
                  <div className="space-y-3.5">
                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-amber-950 mb-0.5">Name</label>
                      <input
                        type="text"
                        required
                        value={customerName}
                        onChange={(e)=>setCustomerName(e.target.value)}
                        placeholder="E.g. Brenda Wanjiru"
                        className="w-full rounded-lg border border-stone-200 bg-white px-3 py-1.5 text-xs focus:outline-none focus:border-amber-600"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-amber-950 mb-0.5">Phone Number</label>
                        <input
                          type="tel"
                          required
                          value={phoneNumber}
                          onChange={(e)=>setPhoneNumber(e.target.value)}
                          placeholder="e.g. +254 712..."
                          className="w-full rounded-lg border border-stone-200 bg-white px-3 py-1.5 text-xs focus:outline-none focus:border-amber-600"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-wider text-amber-950 mb-0.5">Delivery Date</label>
                        <input
                          type="date"
                          required
                          value={deliveryDate}
                          onChange={(e)=>setDeliveryDate(e.target.value)}
                          className="w-full rounded-lg border border-stone-200 bg-white px-3 py-1.5 text-xs focus:outline-none focus:border-amber-600"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-amber-950 mb-0.5">Preferred hours</label>
                      <select
                        value={preferredTime}
                        onChange={(e)=>setPreferredTime(e.target.value)}
                        className="w-full rounded-lg border border-stone-200 bg-white px-3 py-1.5 text-xs focus:outline-none focus:border-amber-600"
                      >
                        <option value="7:00 AM - 9:00 AM">Early dawn: 7:00 AM - 9:00 AM</option>
                        <option value="11:00 AM - 1:00 PM">Lunch hour: 11:00 AM - 1:00 PM</option>
                        <option value="3:00 PM - 5:00 PM">High tea afternoon: 3:00 PM - 5:00 PM</option>
                        <option value="6:00 PM - 8:00 PM">Late evening diner: 6:00 PM - 8:00 PM</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold uppercase tracking-wider text-amber-950 mb-0.5">Exact Delivery Address</label>
                      <textarea
                        rows={2}
                        required
                        value={deliveryAddress}
                        onChange={(e)=>setDeliveryAddress(e.target.value)}
                        placeholder="House, Floor, Landmark, Estate details..."
                        className="w-full rounded-lg border border-stone-200 bg-white px-3 py-1.5 text-xs focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Secure Payments Selection Section 7 */}
                <div className="space-y-3.5 border-t border-stone-100 pt-5">
                  <h3 className="font-display text-xs font-bold uppercase tracking-wider text-stone-500">
                    💳 Payment channel selection
                  </h3>
                  
                  <div className="grid grid-cols-2 gap-2 text-xs font-bold text-stone-700" id="payment-gateways">
                    {(['M-pesa', 'Credit/Debit Card', 'Bank Transfer', 'Cash on Delivery'] as const).map((method) => (
                      <button
                        key={method}
                        type="button"
                        onClick={() => {
                          setPaymentMethod(method);
                          setFormError('');
                        }}
                        className={`rounded-lg border px-3 py-2.5 text-left flex flex-col justify-between transition-colors h-14 cursor-pointer ${
                          paymentMethod === method
                            ? 'border-amber-600 bg-amber-500/5 text-amber-950'
                            : 'border-stone-200 bg-white hover:bg-stone-50'
                        }`}
                      >
                        <span className="text-[10px] text-stone-400 uppercase font-mono">Channel</span>
                        <span>{method}</span>
                      </button>
                    ))}
                  </div>

                  {/* Payment Auxiliary validation fields inputs */}
                  <div className="rounded-xl border border-stone-200 bg-stone-50/50 p-4">
                    {paymentMethod === 'M-pesa' && (
                      <div className="space-y-2">
                        <span className="text-[10px] font-bold text-amber-800 uppercase tracking-widest block">M-pesa instructions</span>
                        <p className="text-[11.5px] leading-relaxed text-stone-500">
                          1. Send exactly <span className="font-bold text-stone-900">${totalAmount.toFixed(2)}</span> to Till Number <span className="font-bold text-stone-900">890 231</span> (The Golden Crust Bakery).<br />
                          2. Input the retrieved 10-digit transaction string below:
                        </p>
                        <input
                          type="text"
                          value={mpesaCode}
                          onChange={(e)=>setMpesaCode(e.target.value.toUpperCase())}
                          placeholder="e.g. RF819KSO3M"
                          maxLength={10}
                          className="w-full rounded-lg border border-stone-250 bg-white px-3 py-1.5 text-xs text-center font-mono focus:outline-none uppercase"
                        />
                      </div>
                    )}

                    {paymentMethod === 'Credit/Debit Card' && (
                      <div className="space-y-3">
                        <span className="text-[10px] font-bold text-indigo-800 uppercase tracking-widest block flex items-center gap-1">
                          <CreditCard className="h-3.5 w-3.5" /> Secure Card billing
                        </span>
                        <div>
                          <label className="block text-[9px] uppercase font-bold text-stone-400">Card number</label>
                          <input
                            type="text"
                            value={cardNo}
                            onChange={(e)=>setCardNo(e.target.value)}
                            placeholder="xxxx xxxx xxxx xxxx"
                            className="w-full rounded-lg border border-stone-250 bg-white px-2.5 py-1 text-xs font-mono focus:outline-none"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          <div>
                            <label className="block text-[9px] uppercase font-bold text-stone-400">Expiry MM/YY</label>
                            <input
                              type="text"
                              value={cardExpiry}
                              onChange={(e)=>setCardExpiry(e.target.value)}
                              placeholder="12/28"
                              className="w-full rounded-lg border border-stone-250 bg-white px-2.5 py-1 text-xs text-center font-mono focus:outline-none"
                            />
                          </div>
                          <div>
                            <label className="block text-[9px] uppercase font-bold text-stone-400">CVV Guard</label>
                            <input
                              type="password"
                              value={cardCvv}
                              onChange={(e)=>setCardCvv(e.target.value)}
                              placeholder="***"
                              maxLength={3}
                              className="w-full rounded-lg border border-stone-250 bg-white px-2.5 py-1 text-xs text-center font-mono focus:outline-none"
                            />
                          </div>
                        </div>
                      </div>
                    )}

                    {paymentMethod === 'Bank Transfer' && (
                      <div className="space-y-2">
                        <span className="text-[10px] font-bold text-blue-800 uppercase tracking-widest block">Bank transfer routing</span>
                        <p className="text-[11px] leading-relaxed text-stone-500">
                          Transfer to ABSA Bank Kenya, Account <span className="font-bold text-stone-900">012 345 6789</span>, Branch code <span className="font-bold text-stone-900">04</span>. Leave your payment reference below:
                        </p>
                        <input
                          type="text"
                          value={bankTxRef}
                          onChange={(e)=>setBankTxRef(e.target.value)}
                          placeholder="Reference / Transaction Number"
                          className="w-full rounded-lg border border-stone-250 bg-white px-3 py-1.5 text-xs text-center font-mono focus:outline-none"
                        />
                      </div>
                    )}

                    {paymentMethod === 'Cash on Delivery' && (
                      <div className="space-y-1">
                        <span className="text-[10px] font-bold text-emerald-800 uppercase tracking-widest block">Cash / Card on Delivery</span>
                        <p className="text-[11px] leading-relaxed text-stone-500">
                          Have cash or your payment card physical chip ready upon delivery. Our couriers carry insulated credit card terminals.
                        </p>
                      </div>
                    )}
                  </div>
                </div>

                {formError && (
                  <p className="text-xs font-semibold text-rose-600 bg-rose-50 border border-rose-200/50 p-2 rounded">
                    ⚠️ {formError}
                  </p>
                )}

                <button
                  type="submit"
                  id="checkout-submit-order-btn"
                  className="w-full rounded-full bg-amber-600 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-lg hover:bg-amber-700 transition-colors inline-flex justify-center items-center space-x-1 cursor-pointer"
                >
                  <span>Submit Secure Checkout</span>
                  <ArrowRight className="h-4 w-4" />
                </button>

              </form>
            )}

            {/* STEP 3: TRANSACTIONAL SUCCESS MOCKUP SCREEN */}
            {checkoutStep === 'success' && lastCreatedOrder && (
              <div className="text-center py-10 space-y-6">
                <div className="rounded-full bg-emerald-50 p-4 w-16 h-16 mx-auto flex items-center justify-center border border-emerald-100">
                  <Check className="h-8 w-8 text-emerald-650" />
                </div>
                
                <div className="space-y-2">
                  <span className="text-[10px] font-mono font-bold text-emerald-700 uppercase tracking-widest block">
                    Bake transaction successful!
                  </span>
                  <h3 className="font-display text-xl font-bold text-stone-950">Thank you for your trust</h3>
                  <p className="text-xs text-stone-500 max-w-sm mx-auto leading-relaxed">
                    We have successfully registered order reference <span className="font-mono font-semibold text-stone-900">{lastCreatedOrder.id}</span>! The ovens are fired up and the chef is hand-shaping your recipes.
                  </p>
                </div>

                {/* Simulated Notification confirmation box Section 7 / Section 8 */}
                <div className="rounded-xl border border-dashed border-teal-200/80 bg-teal-500/5 p-4 text-left space-y-3">
                  <span className="text-[10px] uppercase font-mono font-bold text-teal-800 block">
                    📬 Email notification Dispatch
                  </span>
                  <p className="text-[11px] text-stone-600 leading-normal">
                    An email with receipt invoice <span className="font-mono font-bold text-stone-900">{lastCreatedOrder.invoiceNumber}</span> and high-precision status tracking details has been simulated to <span className="underline font-semibold font-mono text-stone-850">customer@email.com</span>.
                  </p>
                  <div className="text-[11px] font-mono text-stone-500 pt-1.5 border-t border-stone-200/55 flex justify-between">
                    <span>Loyalty Points earned:</span>
                    <span className="font-bold text-amber-700 flex items-center gap-0.5">
                      <Award className="h-3 w-3" />+{lastCreatedOrder.loyaltyPointsEarned} pts
                    </span>
                  </div>
                </div>

                <div className="space-y-2.5 pt-4">
                  <button
                    onClick={handleTrackCreatedOrder}
                    className="w-full rounded-full bg-stone-900 py-3 text-xs font-bold uppercase text-white shadow-md hover:bg-stone-850 transition-colors cursor-pointer"
                  >
                    Track order progress
                  </button>
                  <button
                    onClick={() => {
                      setCheckoutStep('cart');
                      onClose();
                    }}
                    className="text-xs text-stone-500 hover:text-stone-800 transition-colors cursor-pointer block mx-auto underline"
                  >
                    Close Slide Basket
                  </button>
                </div>
              </div>
            )}

          </div>

          {/* Footer Segment */}
          {checkoutStep !== 'success' && cart.length > 0 && (
            <div className="border-t border-stone-200 bg-stone-100/60 p-6 space-y-4">
              <div className="space-y-2 text-xs">
                {checkoutStep === 'cart' && (
                  <div className="flex justify-between text-stone-500">
                    <span>Allocated Loyalty Points:</span>
                    <span className="font-bold flex items-center gap-0.5 text-amber-700">
                      <Award className="h-3 w-3" />+{loyaltyPointsEarned} pts
                    </span>
                  </div>
                )}
                <div className="flex justify-between text-sm font-bold text-stone-900">
                  <span>Subtotal Amount:</span>
                  <span className="font-mono">${totalAmount.toFixed(2)}</span>
                </div>
              </div>

              {checkoutStep === 'cart' ? (
                <button
                  id="cart-proceed-checkout-btn"
                  onClick={() => setCheckoutStep('checkout')}
                  className="w-full rounded-full bg-amber-600 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-lg hover:bg-amber-750 transition-colors inline-flex justify-center items-center space-x-1 cursor-pointer"
                >
                  <span>Proceed to Dispatch details</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setCheckoutStep('cart')}
                  className="w-full text-xs text-stone-500 hover:text-stone-800 font-bold block text-center py-1 cursor-pointer"
                >
                  ← edit cart items
                </button>
              )}

              <p className="text-[10px] text-stone-400 text-center uppercase tracking-widest font-mono">
                🛡 Secure payment with Absa and M-pesa Safaricom
              </p>
            </div>
          )}

        </div>

      </div>
    </div>
  );
}
