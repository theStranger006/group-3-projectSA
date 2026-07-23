import React, { useState } from 'react';
import { X, ShieldCheck, AlertCircle, CheckCircle, ArrowRight, ShoppingBag } from 'lucide-react';
import { Product, User } from '../types';
import { toast } from 'react-toastify';

interface CheckoutModalProps {
  product: Product;
  buyer: User;
  onClose: () => void;
  onPaymentSuccess: (amount: number, paymentMethod: string, deliveryCode: string) => void;
}

export default function CheckoutModal({ product, buyer, onClose, onPaymentSuccess }: CheckoutModalProps) {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [paymentType, setPaymentType] = useState<'mpesa' | 'cod'>('mpesa');
  const [mpesaPhone, setMpesaPhone] = useState(buyer.phone || '0712345678');
  const [mpesaPin, setMpesaPin] = useState('');
  const [showSTKPopup, setShowSTKPopup] = useState(false);
  const [error, setError] = useState('');
  const [progressText, setProgressText] = useState('Initiating secure campus order...');

  // Price calculation
  const subtotal = product.price;
  const techFee = 150; // SPU Soko flat processing & student support fee in KSh
  const total = subtotal + techFee;

  const handleNextStep = () => {
    if (step === 1) {
      setStep(2);
    }
  };

  const generateOrderCode = () => {
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const categoryCode = product.category.slice(0, 3).toUpperCase();
    return `SPU-${randomNum}-${categoryCode}`;
  };

  const orderCode = React.useMemo(() => generateOrderCode(), [product.id]);

  const handlePay = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (paymentType === 'cod') {
      triggerPaymentSequence('Pay on Meetup (Cash/M-Pesa COD)');
    } else {
      if (!mpesaPhone || mpesaPhone.length < 10) {
        setError('Please enter a valid registered Safaricom phone number.');
        return;
      }
      setShowSTKPopup(true);
    }
  };

  const handleSTKConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    if (mpesaPin.length < 4) {
      toast.error('PIN must be 4 digits.');
      return;
    }
    setShowSTKPopup(false);
    triggerPaymentSequence(`M-Pesa Express (${mpesaPhone})`);
  };

  const triggerPaymentSequence = async (method: string) => {
    setStep(3);
    setProgressText('Processing SPU Soko Instant Order...');
    
    setTimeout(() => {
      setProgressText('Verifying campus inventory availability...');
      setTimeout(() => {
        setProgressText(paymentType === 'cod' ? 'Generating Cash-On-Meetup receipt...' : 'Confirming M-Pesa transaction validation...');
        setTimeout(() => {
          setProgressText('Creating student-to-student handover link...');
          

          setTimeout(async () => {

  try {

    const response = await fetch(
      "http://localhost/Soko/API/checkout.php",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          buyerID: Number(buyer.id),
          productID: Number(product.id),
          quantity: 1,
          paymentMethod: method,
        }),
      }
    );

    const data = await response.json();

    if (!data.success) {
      toast.error(data.message);
      return;
    }

    toast.success("Order placed successfully!");

    setStep(4);

    onPaymentSuccess(total, method, orderCode, data.orderID);

  } catch (error) {

    console.error(error);

    toast.error("Unable to connect to the server.");

  }

}, 600);

        }, 700);
      }, 700);
    }, 850);
  };

  return (
    <div className="fixed inset-0 bg-neutral-900/60 backdrop-blur-xs flex items-center justify-center z-50 p-4 animate-fade-in" id="checkout-modal-overlay">
      <div className="bg-white dark:bg-neutral-900 rounded-2xl shadow-xl max-w-md w-full overflow-hidden border border-neutral-100 dark:border-neutral-800 flex flex-col max-h-[90vh]" id="checkout-modal">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-neutral-100 dark:border-neutral-800 flex items-center justify-between bg-neutral-50 dark:bg-neutral-950">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-emerald-600" />
            <span className="font-semibold text-neutral-800 dark:text-neutral-100 text-sm tracking-tight">St. Paul's Soko - Student Checkout</span>
          </div>
          {step !== 3 && step !== 4 && (
            <button 
              onClick={onClose}
              className="p-1.5 rounded-full hover:bg-neutral-200 dark:hover:bg-neutral-800 transition-colors text-neutral-500 dark:text-neutral-400 cursor-pointer"
              id="checkout-close-btn"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Modal Content */}
        <div className="p-6 overflow-y-auto flex-1">
          {step === 1 && (
            <div className="space-y-5">
              <div className="text-center">
                <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-2.5 py-1 rounded-full uppercase tracking-wider">Step 1 of 2: Review Order</span>
                <h3 className="text-lg font-bold text-neutral-800 dark:text-neutral-100 mt-2">Verify SPU Deal Details</h3>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1">Check your on-campus student purchase before checkout.</p>
              </div>

              {/* Product Card Row */}
              <div className="flex gap-4 p-3.5 bg-neutral-50 dark:bg-neutral-950 rounded-xl border border-neutral-100 dark:border-neutral-800">
                <img 
                  src={product.imageUrl} 
                  alt={product.title} 
                  className="w-16 h-16 rounded-lg object-cover border border-neutral-200 dark:border-neutral-800 shrink-0" 
                  referrerPolicy="no-referrer"
                />
                <div className="min-w-0">
                  <h4 className="font-semibold text-neutral-800 dark:text-neutral-100 text-sm truncate">{product.title}</h4>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-0.5">SPU Student Seller: {product.sellerName}</p>
                  <p className="text-xs text-neutral-500 dark:text-neutral-400">Limuru Meetup Spot: {product.location}</p>
                </div>
              </div>

              {/* Security Banner */}
              <div className="flex gap-3 p-3 bg-emerald-50 dark:bg-emerald-950/20 rounded-xl border border-emerald-100 dark:border-emerald-900/30 text-emerald-800 dark:text-emerald-300 text-xs">
                <CheckCircle className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold">Direct SPU Handover:</span> St. Paul's Soko connects you with fellow SPU students. Order now, pay with M-Pesa or choose Cash-on-Delivery, and chat with the seller to meet on campus today!
                </div>
              </div>

              {/* Price Breakdown */}
              <div className="space-y-2 border-t border-dashed border-neutral-200 dark:border-neutral-800 pt-4">
                <div className="flex justify-between text-sm text-neutral-600 dark:text-neutral-300">
                  <span>SPU Item Price</span>
                  <span className="font-mono">KSh {subtotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-sm text-neutral-600 dark:text-neutral-300">
                  <span>Student safety & support fee</span>
                  <span className="font-mono">KSh {techFee.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-base font-bold text-neutral-800 dark:text-neutral-100 border-t border-neutral-100 dark:border-neutral-800 pt-2.5 mt-1">
                  <span>Total Order Due</span>
                  <span className="text-emerald-700 dark:text-emerald-400 font-mono">KSh {total.toLocaleString()}</span>
                </div>
              </div>

              <button
                onClick={handleNextStep}
                className="w-full bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-700 dark:hover:bg-emerald-800 text-white py-3 rounded-xl font-medium transition-colors flex items-center justify-center gap-2 mt-4 text-sm cursor-pointer"
                id="checkout-proceed-btn"
              >
                Select Payment & Place Order
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

          {step === 2 && (
            <form onSubmit={handlePay} className="space-y-4">
              <div className="text-center mb-1">
                <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-2.5 py-1 rounded-full uppercase tracking-wider">Step 2 of 2: Payment Portal</span>
                <h3 className="text-lg font-bold text-neutral-800 dark:text-neutral-100 mt-2">Select SPU Payment Option</h3>
              </div>

              {/* Switch payment types */}
              <div className="grid grid-cols-2 gap-1.5 p-1 bg-neutral-100 dark:bg-neutral-950 rounded-xl text-[10px]">
                <button
                  type="button"
                  onClick={() => { setPaymentType('mpesa'); setError(''); }}
                  className={`py-2 px-1 rounded-lg font-bold flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${paymentType === 'mpesa' ? 'bg-white dark:bg-neutral-850 text-emerald-700 dark:text-emerald-400 shadow-xs' : 'text-neutral-500 dark:text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-300'}`}
                >
                  <span className="w-4.5 h-4.5 bg-emerald-600 rounded-full flex items-center justify-center text-[8px] font-black text-white shrink-0">M</span>
                  Lipa na M-Pesa
                </button>
                <button
                  type="button"
                  onClick={() => { setPaymentType('cod'); setError(''); }}
                  className={`py-2 px-1 rounded-lg font-bold flex flex-col items-center justify-center gap-1 transition-all cursor-pointer ${paymentType === 'cod' ? 'bg-white dark:bg-neutral-850 text-neutral-800 dark:text-neutral-100 shadow-xs' : 'text-neutral-500 dark:text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-300'}`}
                >
                  <ShoppingBag className="w-3.5 h-3.5 text-neutral-500" />
                  Pay on Meetup
                </button>
              </div>

              {error && (
                <div className="p-3 bg-red-50 dark:bg-red-950/30 border border-red-100 dark:border-red-900/40 rounded-xl text-red-700 dark:text-red-400 text-xs flex gap-2 items-start">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{error}</span>
                </div>
              )}

              {paymentType === 'mpesa' && (
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-medium text-neutral-600 dark:text-neutral-300 mb-1">M-Pesa Mobile Number</label>
                    <input
                      type="text"
                      className="w-full px-3 py-2.5 bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-lg text-sm text-slate-900 dark:text-neutral-100 font-mono focus:outline-hidden focus:ring-1 focus:ring-emerald-500 focus:bg-white dark:focus:bg-neutral-900"
                      placeholder="e.g. 0712345678"
                      value={mpesaPhone}
                      onChange={(e) => setMpesaPhone(e.target.value)}
                    />
                    <span className="text-[10px] text-neutral-400 dark:text-neutral-500 mt-1 block">Receives Lipa na M-Pesa STK push notification instantly.</span>
                  </div>
                </div>
              )}

              {paymentType === 'cod' && (
                <div className="p-4 bg-emerald-50/50 dark:bg-emerald-950/20 border border-emerald-100 dark:border-emerald-900/30 rounded-xl space-y-2">
                  <h4 className="text-xs font-bold text-emerald-800 dark:text-emerald-400">Cash on Hand or Pay on Delivery</h4>
                  <p className="text-[11px] text-emerald-700 dark:text-emerald-300 leading-relaxed">
                    Place your order instantly now for free! You will meet the seller face-to-face at <strong className="font-semibold">{product.location}</strong> on the SPU Limuru Campus, inspect the item, and pay them directly via M-Pesa or Cash.
                  </p>
                </div>
              )}

              {/* Total Summary */}
              <div className="bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-100/40 dark:border-emerald-900/30 rounded-xl p-3 flex justify-between items-center text-xs">
                <span className="font-medium text-emerald-800 dark:text-emerald-300">Total SPU Order Value:</span>
                <span className="font-bold text-emerald-900 dark:text-emerald-400 text-sm font-mono">KSh {total.toLocaleString()}</span>
              </div>

              {/* Submit Pay */}
              <button
                type="submit"
                className="w-full bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-700 dark:hover:bg-emerald-800 text-white py-3 rounded-xl font-semibold transition-colors flex items-center justify-center gap-2 text-sm cursor-pointer"
                id="checkout-pay-btn"
              >
                <CheckCircle className="w-4 h-4" />
                Place Order (KSh {total.toLocaleString()})
              </button>

              <button
                type="button"
                onClick={() => setStep(1)}
                className="w-full bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 text-neutral-600 dark:text-neutral-300 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer"
              >
                Back to Order Details
              </button>
            </form>
          )}

          {step === 3 && (
            <div className="py-12 flex flex-col items-center justify-center space-y-4">
              <div className="relative">
                <div className="w-16 h-16 border-4 border-emerald-100 dark:border-emerald-950 border-t-emerald-600 dark:border-t-emerald-400 rounded-full animate-spin"></div>
                <CheckCircle className="w-8 h-8 text-emerald-600 dark:text-emerald-400 absolute inset-0 m-auto animate-pulse" />
              </div>
              <div className="text-center">
                <h4 className="font-bold text-neutral-800 dark:text-neutral-100 text-sm">Processing SPU Marketplace Order</h4>
                <p className="text-xs text-emerald-600 dark:text-emerald-400 mt-2 font-mono h-5">{progressText}</p>
                <p className="text-neutral-400 dark:text-neutral-500 text-[10px] mt-1">St. Paul's University - Limuru Campus Soko</p>
              </div>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-4 py-2">
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mb-3">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-bold text-neutral-800 dark:text-neutral-100">SPU Order Placed!</h3>
                <p className="text-xs text-neutral-500 dark:text-neutral-400 mt-1 px-4">
                  Your purchase request has been submitted directly to the seller. Meet up on campus to claim your item!
                </p>
              </div>

              {/* Delivery Code Display */}
              <div className="p-4 bg-neutral-950 text-white rounded-xl text-center space-y-1 relative overflow-hidden">
                <div className="absolute right-0 top-0 text-neutral-800 font-bold text-4xl select-none translate-x-2 -translate-y-2">
                  SPU
                </div>
                <div className="text-neutral-400 text-[10px] uppercase tracking-widest font-semibold font-mono">
                  Marketplace SPU Order Reference ID
                </div>
                <div className="text-xl font-mono font-bold text-emerald-400 tracking-wider">
                  {orderCode}
                </div>
                <div className="text-neutral-400 text-[10px] mt-1 pt-1 border-t border-neutral-800">
                  Quote this order reference when chatting with the student seller to coordinate the physical meetup.
                </div>
              </div>

              {/* Details of exchange */}
              <div className="p-3 bg-neutral-50 dark:bg-neutral-950 rounded-xl border border-neutral-100 dark:border-neutral-800 space-y-1.5 text-xs">
                <div className="flex justify-between">
                  <span className="text-neutral-500">Order Amount:</span>
                  <span className="font-medium text-neutral-700 dark:text-neutral-300 font-mono">KSh {total.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-500">Student Seller:</span>
                  <span className="font-medium text-neutral-700 dark:text-neutral-300">{product.sellerName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-neutral-500">SPU Campus Meetup Spot:</span>
                  <span className="font-medium text-emerald-700 dark:text-emerald-400">{product.location}</span>
                </div>
              </div>

              {/* Escrow Disclaimer */}
              <p className="text-[10px] text-neutral-400 dark:text-neutral-500 text-center leading-relaxed">
                We have notified the seller. Open your messages now to finalize the physical handover details.
              </p>

              <button
                onClick={onClose}
                className="w-full bg-neutral-900 hover:bg-neutral-800 dark:bg-emerald-600 dark:hover:bg-emerald-700 text-white py-2.5 rounded-xl font-medium transition-colors text-sm cursor-pointer"
                id="checkout-complete-btn"
              >
                Go to Chat to arrange SPU meetup
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Simulated Safaricom M-Pesa STK Prompt Overlay inside Checkout */}
      {showSTKPopup && (
        <div className="fixed inset-0 bg-neutral-900/70 backdrop-blur-xs flex items-center justify-center z-50 p-4">
          <div className="bg-neutral-100 dark:bg-neutral-900 rounded-3xl border border-neutral-200 dark:border-neutral-800 p-5 max-w-xs w-full shadow-2xl relative overflow-hidden flex flex-col items-center">
            {/* Safaricom Green Accent Bar */}
            <div className="absolute top-0 inset-x-0 h-2 bg-emerald-600"></div>
            
            {/* Safaricom/M-PESA Branding Header */}
            <div className="flex items-center gap-2 mt-2 mb-4">
              <span className="w-6 h-6 bg-emerald-600 rounded-full flex items-center justify-center text-[10px] font-black text-white">M</span>
              <span className="font-bold text-slate-800 dark:text-neutral-100 text-xs tracking-wider">Lipa na M-PESA</span>
            </div>

            <form onSubmit={handleSTKConfirm} className="w-full space-y-4">
              <div className="text-center space-y-1">
                <p className="text-[11px] font-medium text-slate-600 dark:text-neutral-300">Do you want to pay</p>
                <p className="text-lg font-black text-emerald-700 dark:text-emerald-400 font-mono">KSh {total.toLocaleString()}</p>
                <p className="text-[11px] font-semibold text-slate-700 dark:text-neutral-300">to ST. PAUL'S SOKO?</p>
              </div>

              <div>
                <label className="block text-[10px] text-center font-bold text-slate-400 dark:text-neutral-500 uppercase tracking-widest mb-1.5">Enter 4-Digit M-Pesa PIN</label>
                <input
                  type="password"
                  required
                  maxLength={4}
                  value={mpesaPin}
                  onChange={(e) => setMpesaPin(e.target.value.replace(/\D/g, ''))}
                  placeholder="••••"
                  className="w-full text-center tracking-[1em] text-lg font-bold py-2 bg-white dark:bg-neutral-950 border border-slate-300 dark:border-neutral-700 rounded-xl focus:outline-hidden focus:ring-2 focus:ring-emerald-500 font-mono dark:text-neutral-100"
                />
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowSTKPopup(false)}
                  className="flex-1 py-2 bg-slate-200 dark:bg-neutral-800 hover:bg-slate-300 dark:hover:bg-neutral-700 text-slate-600 dark:text-neutral-300 rounded-xl text-xs font-bold transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-colors shadow-xs cursor-pointer"
                >
                  Send PIN
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
