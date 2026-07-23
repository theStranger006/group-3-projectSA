import { Product, User } from '../types';
import { MapPin, Tag, Eye, ShieldAlert } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onSelect: (product: Product) => void;
  isAdminView?: boolean;
  onAdminAction?: (productId: string, action: 'approve' | 'flag' | 'delete') => void;
}

export default function ProductCard({ product, onSelect, isAdminView = false, onAdminAction }: ProductCardProps) {
  const getConditionColor = (cond: Product['condition']) => {
    switch (cond) {
      case 'New': return 'bg-emerald-50 text-emerald-700 border-emerald-100';
      case 'Like New': return 'bg-teal-50 text-teal-700 border-teal-100';
      case 'Very Good': return 'bg-blue-50 text-blue-700 border-blue-100';
      case 'Good': return 'bg-amber-50 text-amber-700 border-amber-100';
      case 'Fair': return 'bg-orange-50 text-orange-700 border-orange-100';
      default: return 'bg-neutral-50 text-neutral-600 border-neutral-100';
    }
  };





console.log("Product:", product.title);
console.log("Seller:", product.sellerName);
console.log("Avatar:", product.sellerAvatar);



  return (
    <div 
      className="bg-white dark:bg-neutral-900 rounded-2xl shadow-xs border border-slate-200/60 dark:border-neutral-800/80 overflow-hidden hover:shadow-md hover:border-indigo-300/80 dark:hover:border-emerald-500/50 transition-all duration-200 flex flex-col group h-full cursor-pointer"
      onClick={() => onSelect(product)}
      id={`product-card-${product.id}`}
    >
      {/* Product Image Panel */}
      <div className="relative aspect-video w-full bg-slate-50 dark:bg-neutral-950 overflow-hidden shrink-0">
        <img 
          src={product.imageUrl} 
          alt={product.title}
          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
          loading="lazy"
          referrerPolicy="no-referrer"
        />
        
        {/* Condition Badge */}
        <span className={`absolute top-2.5 left-2.5 px-2 py-0.5 text-[10px] font-bold rounded-md uppercase tracking-wider border shadow-xs ${getConditionColor(product.condition)}`}>
          {product.condition}
        </span>

        {/* Price Tag Badge */}
        <span className="absolute bottom-2.5 right-2.5 px-3 py-1 bg-slate-900/90 dark:bg-neutral-900/90 backdrop-blur-xs text-white text-xs font-bold rounded-lg shadow-xs">
          KSh {product.price.toLocaleString()}
        </span>

        {/* Custom Admin Alert Indicators */}
        {product.status === 'flagged' && (
          <div className="absolute inset-0 bg-red-900/40 backdrop-blur-xs flex items-center justify-center p-2 text-center text-white">
            <div className="flex flex-col items-center gap-1">
              <ShieldAlert className="w-6 h-6 text-red-200 animate-pulse" />
              <span className="text-[10px] font-bold tracking-widest uppercase">Under Review</span>
            </div>
          </div>
        )}

        {product.status === 'sold' && (
          <div className="absolute inset-0 bg-slate-900/60 dark:bg-neutral-950/70 backdrop-blur-xs flex items-center justify-center p-2 text-center text-white">
            <span className="text-xs font-bold tracking-widest uppercase border-2 border-white px-2.5 py-1 rounded-sm rotate-12">
              SOLD OUT
            </span>
          </div>
        )}
      </div>

      {/* Product Information */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div className="space-y-1.5">
          {/* Category & Analytics stats */}
          <div className="flex justify-between items-center text-[10px] text-slate-400 dark:text-neutral-500 font-bold tracking-wide">
            <span className="uppercase truncate max-w-[130px]">{product.category}</span>
            <span className="flex items-center gap-0.5 shrink-0">
              <Eye className="w-3 h-3" />
              {product.clicks} views
            </span>
          </div>

          <h3 className="font-bold text-slate-800 dark:text-neutral-100 text-sm leading-tight line-clamp-1 group-hover:text-indigo-600 dark:group-hover:text-emerald-400 transition-colors">
            {product.title}
          </h3>

          <p className="text-xs text-slate-500 dark:text-neutral-400 line-clamp-2 leading-relaxed">
            {product.description}
          </p>
        </div>

        {/* Footer Meta Row */}
        <div className="mt-4 pt-3 border-t border-slate-100 dark:border-neutral-800/80 flex flex-col gap-2">
          {/* Location and Stock */}
          <div className="flex justify-between items-center text-[11px] text-slate-600 dark:text-neutral-300">
            <span className="flex items-center gap-1 truncate max-w-[150px]">
              <MapPin className="w-3.5 h-3.5 text-slate-400 dark:text-neutral-500 shrink-0" />
              <span className="truncate">{product.location}</span>
            </span>
            {product.stock > 1 && (
              <span className="bg-slate-100 dark:bg-neutral-800 text-slate-700 dark:text-neutral-300 px-1.5 py-0.5 rounded text-[9px] font-bold">
                Qty: {product.stock}
              </span>
            )}
          </div>

           
{/* Seller Information */}
<div className="flex items-center gap-2 bg-slate-50 dark:bg-neutral-950 p-2 rounded-lg border border-slate-100 dark:border-neutral-800">
{/* 
  <img
    src={product.sellerAvatar}
    alt={product.sellerName}
    className="w-8 h-8 rounded-full object-cover border border-neutral-200 dark:border-neutral-700"
    referrerPolicy="no-referrer"
  /> */}

<img
  src={
    product.sellerAvatar
      ? product.sellerAvatar
      : `https://ui-avatars.com/api/?name=${encodeURIComponent(product.sellerName)}`
  }
  alt={product.sellerName}
  className="w-8 h-8 rounded-full object-cover border border-neutral-200 dark:border-neutral-700"
  referrerPolicy="no-referrer"
  onError={(e) => {
    console.log("Broken seller avatar:", product.sellerAvatar);
    (e.currentTarget as HTMLImageElement).src =
      `https://ui-avatars.com/api/?name=${encodeURIComponent(product.sellerName)}`;
  }}
/>










  <div className="min-w-0">
    <div className="text-[10px] text-slate-500 dark:text-neutral-400">
      Seller
    </div>

    <div className="font-bold text-[11px] text-slate-700 dark:text-neutral-200 truncate">
      {product.sellerName}
    </div>
  </div>

</div>

</div>






        {/* Administrative Actions Inside Cards if Requested */}
        {isAdminView && onAdminAction && (
          <div className="mt-3 pt-2.5 border-t border-dashed border-red-100 dark:border-neutral-800 flex gap-2" onClick={(e) => e.stopPropagation()}>
            {product.status === 'flagged' ? (
              <>
                <button
                  onClick={() => onAdminAction(product.id, 'approve')}
                  className="flex-1 py-1 bg-emerald-50 hover:bg-emerald-100 dark:bg-emerald-950/30 dark:hover:bg-emerald-900/40 text-emerald-700 dark:text-emerald-400 text-[10px] font-bold rounded-md transition-colors"
                >
                  Approve/Clear
                </button>
                <button
                  onClick={() => onAdminAction(product.id, 'delete')}
                  className="flex-1 py-1 bg-red-50 hover:bg-red-100 dark:bg-red-950/30 dark:hover:bg-red-900/40 text-red-700 dark:text-red-400 text-[10px] font-bold rounded-md transition-colors"
                >
                  Takedown
                </button>
              </>
            ) : (
              <button
                onClick={() => onAdminAction(product.id, 'flag')}
                className="w-full py-1 bg-neutral-50 hover:bg-red-50 dark:bg-neutral-800 dark:hover:bg-red-950/80 hover:text-red-700 dark:text-neutral-400 dark:hover:text-red-400 text-neutral-500 text-[10px] font-bold rounded-md transition-colors flex items-center justify-center gap-1"
              >
                <ShieldAlert className="w-3.5 h-3.5" />
                Flag Listing
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
