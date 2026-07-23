import React, { useEffect, useState } from "react";
import { Product, User } from "../types";
import { X, MapPin, Calendar, Star, MessageSquare, ShieldCheck, CreditCard, ShieldAlert, AlertTriangle } from 'lucide-react';
import { toast } from 'react-toastify';

interface ProductDetailsModalProps {
  product: Product;
  currentUser: User;
  onClose: () => void;
  onStartChat: (product: Product) => void;
  onBuyNow: (product: Product) => void;
  onReportListing: (product: Product, reason: string) => void;
}

export default function ProductDetailsModal({
  product,
  currentUser,
  onClose,
  onStartChat,
  onBuyNow,
  onReportListing
}: ProductDetailsModalProps) {
  const isOwnProduct = product.sellerId === currentUser.id;
  const [reviews, setReviews] = useState<any[]>([]);
const [loadingReviews, setLoadingReviews] = useState(true);
  const [sellerRating, setSellerRating] = useState(0);

const [reviewCount, setReviewCount] = useState(0);

  const handleFlagClick = () => {
    const reason = prompt(
      `Why are you flagging this listing "${product.title}"? Please describe the issue (e.g. offensive, duplicate, suspicious pricing, prohibited exam answers):`
    );
    if (reason && reason.trim()) {
      onReportListing(product, reason);
      toast.info('This listing has been flagged. Our campus administrators will review it immediately. Thank you for maintaining marketplace integrity.');
    }
  };

useEffect(() => {
  fetch(
    `http://localhost/Soko/API/get_seller_rating.php?sellerID=${product.sellerId}`
  )
    .then(res => res.json())
    .then(data => {
      if (data.success) {
        setSellerRating(Number(data.rating));
        setReviewCount(Number(data.reviews));
      }
    })
    .catch(console.error);
}, [product.sellerId]);

useEffect(() => {
  async function loadReviews() {
    try {
      const response = await fetch(
        `http://localhost/Soko/API/get_reviews.php?sellerID=${product.sellerId}`
      );

      const data = await response.json();

      if (data.success) {
        setReviews(data.reviews);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoadingReviews(false);
    }
  }

  loadReviews();
}, [product.sellerId]);




  return (
    <div className="fixed inset-0 bg-neutral-900/60 backdrop-blur-xs flex items-center justify-center z-40 p-4 animate-fade-in" id="product-details-overlay">
      <div className="bg-white dark:bg-neutral-900 rounded-2xl shadow-xl max-w-2xl w-full overflow-hidden border border-neutral-100 dark:border-neutral-800 flex flex-col max-h-[92vh]" id="product-details-modal">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-neutral-100 dark:border-neutral-800 flex items-center justify-between bg-neutral-50 dark:bg-neutral-950 shrink-0">
          <span className="text-xs font-semibold uppercase tracking-wider text-neutral-400 dark:text-neutral-500">
            {product.category}
          </span>
          <button 
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-neutral-200 dark:hover:bg-neutral-800 transition-colors text-neutral-500 dark:text-neutral-400 cursor-pointer"
            id="details-close-btn"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content Body */}
        <div className="overflow-y-auto flex-1 p-6 space-y-6">
          
          {/* Main Visual grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Image container */}
            <div className="relative aspect-square w-full rounded-xl bg-neutral-50 dark:bg-neutral-950 border border-neutral-100 dark:border-neutral-800 overflow-hidden shrink-0">
              <img 
                src={product.imageUrl} 
                alt={product.title} 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <span className="absolute top-3 left-3 bg-neutral-900/90 text-white font-bold text-xs px-2.5 py-1 rounded-md uppercase tracking-wider">
                {product.condition}
              </span>
              {product.status === 'sold' && (
                <div className="absolute inset-0 bg-neutral-900/70 flex items-center justify-center">
                  <span className="text-white font-extrabold border-4 border-white text-lg tracking-widest uppercase px-4 py-2 rounded-sm rotate-12">
                    SOLD OUT
                  </span>
                </div>
              )}
            </div>

            {/* Core Info Pane */}
            <div className="flex flex-col justify-between space-y-4">
              <div className="space-y-2">
                <h2 className="text-xl font-extrabold text-neutral-800 dark:text-neutral-100 tracking-tight leading-snug">
                  {product.title}
                </h2>
                
                <div className="flex items-baseline gap-2 pt-1">
                  <span className="text-2xl font-black text-indigo-700 dark:text-emerald-400">KSh {product.price.toLocaleString()}</span>
                  <span className="text-xs text-neutral-400 dark:text-neutral-500">Fixed Campus Price</span>
                </div>

                <div className="flex items-center gap-1.5 text-xs text-neutral-600 dark:text-neutral-300 bg-neutral-50 dark:bg-neutral-950 py-1.5 px-2.5 rounded-lg border border-neutral-100 dark:border-neutral-800 w-fit">
                  <MapPin className="w-3.5 h-3.5 text-neutral-400 dark:text-neutral-500 shrink-0" />
                  <span>Exchange Hub: <strong className="font-semibold text-neutral-800 dark:text-neutral-200">{product.location}</strong></span>
                </div>
              </div>

              {/* Action buttons panel */}
              <div className="space-y-2.5 pt-2">
                {product.status === 'sold' ? (
                  <button
                    disabled
                    className="w-full bg-neutral-200 dark:bg-neutral-800 text-neutral-500 dark:text-neutral-400 py-3 rounded-xl font-semibold text-sm cursor-not-allowed"
                  >
                    Item Sold Out
                  </button>
                ) : isOwnProduct ? (
                  <div className="p-3 bg-amber-50 dark:bg-amber-950/20 border border-amber-100 dark:border-amber-900/30 text-amber-800 dark:text-amber-400 rounded-xl text-xs flex gap-2">
                    <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>This is your own listing. You can view or delete it inside your <strong>Seller Dashboard</strong>.</span>
                  </div>
                ) : (
                  <>
                    <button
                      onClick={() => onBuyNow(product)}
                      className="w-full bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-700 dark:hover:bg-indigo-800 text-white py-3 rounded-xl font-bold transition-all shadow-xs hover:shadow-md flex items-center justify-center gap-2 text-sm cursor-pointer"
                      id="details-buy-btn"
                    >
                      <CreditCard className="w-4 h-4" />
                      Buy Securely (Escrow Lock)
                    </button>

                    <button
                      onClick={() => onStartChat(product)}
                      className="w-full bg-neutral-900 hover:bg-neutral-800 dark:bg-emerald-600 dark:hover:bg-emerald-700 text-white py-3 rounded-xl font-semibold transition-colors flex items-center justify-center gap-2 text-sm cursor-pointer"
                      id="details-chat-btn"
                    >
                      <MessageSquare className="w-4 h-4" />
                      Message Student Seller
                    </button>
                  </>
                )}

                {/* Safety Seal */}
                <div className="flex items-center justify-center gap-1.5 text-[10px] text-indigo-600 dark:text-emerald-400 font-semibold bg-indigo-50/50 dark:bg-neutral-950/50 py-1 rounded-lg">
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Protected by St. Soko Peer Escrow Guidelines
                </div>
              </div>
            </div>
          </div>

          {/* Description Section */}
          <div className="space-y-2 border-t border-neutral-100 dark:border-neutral-800 pt-5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-400 dark:text-neutral-500">
              Product Description
            </h4>
            <p className="text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed whitespace-pre-line">
              {product.description}
            </p>
          </div>

          {/* Seller Profile row */}
          <div className="bg-neutral-50 dark:bg-neutral-950 rounded-xl border border-neutral-100 dark:border-neutral-800 p-4 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <img
  src={product.sellerAvatar}
  alt={product.sellerName}
  className="w-12 h-12 rounded-full object-cover border-2 border-white dark:border-neutral-900 shadow-xs shrink-0"
  referrerPolicy="no-referrer"
/>
              <div>
  <h4 className="font-bold text-neutral-800 dark:text-neutral-200 text-sm">
    {product.sellerName}
  </h4>

  <div className="flex items-center gap-1 mt-1">
    <Star className="w-3 h-3 fill-amber-500 text-amber-500" />

    <span className="text-[11px] font-semibold text-neutral-700 dark:text-neutral-300">
      {sellerRating.toFixed(1)}
    </span>

    <span className="text-[10px] text-neutral-400">
      ({reviewCount} reviews)
    </span>
  </div>
</div>
</div>
            
            <div className="text-right text-[10px] text-neutral-400 dark:text-neutral-500 font-mono">
              <span className="block">Joined Campus Hub</span>
              <span className="font-semibold text-neutral-600 dark:text-neutral-300">Sep 2025</span>
            </div>
          </div>



          {/* Seller Reviews */}
<div className="bg-white dark:bg-neutral-900 rounded-xl border border-neutral-100 dark:border-neutral-800 p-4">

  <h4 className="font-bold text-neutral-800 dark:text-neutral-200 mb-3">
    Seller Reviews
  </h4>

  {loadingReviews ? (

    <p className="text-sm text-neutral-500">
      Loading reviews...
    </p>

  ) : reviews.length === 0 ? (

    <p className="text-sm text-neutral-500">
      No reviews yet.
    </p>

  ) : (

    <div className="space-y-4">

      {reviews.slice(0, 3).map((review) => (

        <div
          key={review.reviewID}
          className="border-b border-neutral-200 dark:border-neutral-700 pb-3"
        >

          <div className="flex justify-between items-center">

            <div className="flex items-center gap-3">

              <img
                src={
                  review.avatar ||
                  `https://ui-avatars.com/api/?name=${encodeURIComponent(review.buyerName)}`
                }
                className="w-10 h-10 rounded-full object-cover"
              />

              <strong className="text-sm">
                {review.buyerName}
              </strong>

            </div>

            <div className="flex items-center">

              {Array.from({ length: review.rating }).map((_, index) => (
                <Star
                  key={index}
                  className="w-4 h-4 fill-amber-500 text-amber-500"
                />
              ))}

            </div>

          </div>

          <p className="text-sm mt-2 text-neutral-600 dark:text-neutral-300">
            {review.comment}
          </p>

          <p className="text-xs text-neutral-400 mt-1">
            {new Date(review.date).toLocaleDateString()}
          </p>

        </div>

      ))}

    </div>

  )}

</div>





          {/* Campus Safety Notice */}
          <div className="p-3.5 bg-amber-50/50 dark:bg-amber-950/20 border border-amber-100 dark:border-amber-900/30 rounded-xl text-[11px] text-neutral-600 dark:text-neutral-300 space-y-1">
            <div className="flex items-center gap-1 text-amber-800 dark:text-amber-400 font-semibold uppercase tracking-wider">
              <ShieldAlert className="w-4 h-4 text-amber-600 dark:text-amber-400" />
              Campus Exchange Hub Guidelines
            </div>
            <p>
              Meet on campus in public, well-lit spaces like the Student Union Plaza or Library Annex Coffee Bar. Do not release your delivery verification code to the seller until you have thoroughly inspected the item and verified its condition.
            </p>
          </div>

          {/* Report Button */}
          {!isOwnProduct && (
            <div className="flex justify-end pt-2">
              <button
                onClick={handleFlagClick}
                className="text-xs text-neutral-400 dark:text-neutral-500 hover:text-red-500 dark:hover:text-red-400 transition-colors flex items-center gap-1 cursor-pointer"
                id="details-flag-btn"
              >
                <ShieldAlert className="w-3.5 h-3.5" />
                Flag listing for administrator review
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
