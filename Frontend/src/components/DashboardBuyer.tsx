import React, { useState } from 'react';
import { Product } from '../types';
import { CATEGORIES, LOCATIONS } from '../data/mockData';
import { Search, SlidersHorizontal, ArrowUpDown, HelpCircle, CheckSquare, Sparkles, Star, MapPin } from 'lucide-react';
import ProductCard from './ProductCard';
import { toast } from 'react-toastify';

interface DashboardBuyerProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
}

export default function DashboardBuyer({ products, onSelectProduct }: DashboardBuyerProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedLocation, setSelectedLocation] = useState('All Locations');
  const [maxPrice, setMaxPrice] = useState<number>(100000);
  const [sortBy, setSortBy] = useState<'newest' | 'priceAsc' | 'priceDesc' | 'popular'>('newest');
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [showFilters, setShowFilters] = useState(false);

  // Filter listings
  const filteredProducts = products.filter(product => {
    // Only show available items for normal buyers
    if (product.status === 'flagged') return false;

    const matchesSearch = product.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          product.sellerName.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    const matchesLocation = selectedLocation === 'All Locations' || product.location === selectedLocation;
    const matchesPrice = product.price <= maxPrice;

    return matchesSearch && matchesCategory && matchesLocation && matchesPrice;
  });

  // Sort listings
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'newest') {
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    }
    if (sortBy === 'priceAsc') {
      return a.price - b.price;
    }
    if (sortBy === 'priceDesc') {
      return b.price - a.price;
    }
    if (sortBy === 'popular') {
      return b.clicks - a.clicks;
    }
    return 0;
  });

  // Toggle comparison state
  const toggleCompare = (id: string, e: React.MouseEvent) => {
    e.stopPropagation(); // Avoid opening details modal
    if (compareIds.includes(id)) {
      setCompareIds(compareIds.filter(item => item !== id));
    } else {
      if (compareIds.length >= 2) {
        toast.warn('You can compare a maximum of 2 products side-by-side.');
        return;
      }
      setCompareIds([...compareIds, id]);
    }
  };

  const getCompareProducts = () => {
    return products.filter(p => compareIds.includes(p.id));
  };

  return (
    <div className="space-y-6" id="dashboard-buyer">
      
      {/* Dynamic Marketplace Hero Header */}
      <div className="bg-gradient-to-br from-indigo-600 via-indigo-800 to-slate-900 text-white rounded-2xl p-6 md:p-8 shadow-md relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6 border border-indigo-700/50">
        <div className="absolute top-0 right-0 text-white/5 font-bold text-9xl tracking-tighter select-none pointer-events-none translate-x-12 translate-y-6">
          SOKO
        </div>
        <div className="space-y-3 max-w-lg z-10">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-extrabold bg-amber-400 text-indigo-950 px-3 py-1 rounded-full uppercase tracking-wider flex items-center gap-1">
              <Sparkles className="w-3 h-3 fill-current" />
              Hot Deals on Campus
            </span>
            <span className="text-[10px] text-amber-200/80 font-mono font-semibold">100% Student-to-Student</span>
          </div>
          <h1 className="text-2xl md:text-3xl font-black tracking-tight leading-none text-white">
            St. Paul's Soko (Limuru Campus)
          </h1>
          <p className="text-xs text-indigo-100/90 leading-relaxed">
            Find cheap textbooks, tech accessories, bike commuters, and dorm decor directly from other students on campus. Works exactly like a Jumia for SPU students — browse, place orders, and coordinate meetups instantly!
          </p>
        </div>

        {/* Feature quick-stat cards */}
        <div className="grid grid-cols-2 gap-3 shrink-0 w-full md:w-auto z-10 text-xs font-sans">
          <div className="bg-white/10 p-3 rounded-xl border border-white/10 backdrop-blur-xs shadow-2xs">
            <div className="font-extrabold text-amber-300 text-sm">300+</div>
            <div className="text-indigo-200 text-[10px] mt-0.5 font-medium">Active Listings</div>
          </div>
          <div className="bg-white/10 p-3 rounded-xl border border-white/10 backdrop-blur-xs shadow-2xs">
            <div className="font-extrabold text-amber-300 text-sm">SPU Limuru</div>
            <div className="text-indigo-200 text-[10px] mt-0.5 font-medium">Single-Campus Jumia</div>
          </div>
        </div>
      </div>

      {/* Filter and Search controls Row */}
      <div className="bg-white dark:bg-neutral-900 p-5 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-xs space-y-4">
        
        {/* Core Search Row */}
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <input
              type="text"
              placeholder="Search textbooks, calculators, laptops, scooters..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-slate-50 dark:bg-neutral-950 border border-slate-200/60 dark:border-neutral-800 rounded-xl text-xs text-slate-900 dark:text-neutral-100 focus:outline-hidden focus:ring-1 focus:ring-indigo-500 dark:focus:ring-emerald-500 focus:bg-white dark:focus:bg-neutral-900"
              id="search-input"
            />
            <Search className="w-4 h-4 text-slate-400 dark:text-neutral-500 absolute left-3.5 top-3.5" />
          </div>

          <div className="flex gap-2 w-full md:w-auto">
            {/* Show filter toggle */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`flex-1 md:flex-initial px-4 py-2.5 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer ${showFilters ? 'bg-indigo-50 dark:bg-emerald-950/40 border-indigo-300 dark:border-emerald-700 text-indigo-700 dark:text-emerald-400' : 'bg-white dark:bg-neutral-900 border-slate-200 dark:border-neutral-800 text-slate-600 dark:text-neutral-300 hover:bg-slate-50 dark:hover:bg-neutral-850'}`}
              id="toggle-filters-btn"
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filters
              {showFilters && <span className="w-1.5 h-1.5 bg-indigo-600 dark:bg-emerald-400 rounded-full"></span>}
            </button>

            {/* Sorting */}
            <div className="relative flex items-center flex-1 md:flex-initial">
              <ArrowUpDown className="w-3.5 h-3.5 text-slate-400 dark:text-neutral-500 absolute left-3.5 pointer-events-none" />
              <select
                value={sortBy}
                onChange={(e: any) => setSortBy(e.target.value)}
                className="w-full md:w-auto pl-9 pr-8 py-2.5 bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 rounded-xl text-xs font-semibold text-slate-600 dark:text-neutral-300 focus:outline-hidden focus:ring-1 focus:ring-indigo-500 appearance-none cursor-pointer"
                id="sort-select"
              >
                <option value="newest">Sort: Newest</option>
                <option value="priceAsc">Sort: Price Low-High</option>
                <option value="priceDesc">Sort: Price High-Low</option>
                <option value="popular">Sort: Most Popular</option>
              </select>
            </div>
          </div>
        </div>

        {/* Expanded Filters Drawer */}
        {showFilters && (
          <div className="pt-4 border-t border-slate-100 dark:border-neutral-800 grid grid-cols-1 sm:grid-cols-3 gap-4 animate-fade-in" id="filters-expanded-drawer">
            {/* Location dropdown */}
            <div>
              <label className="block text-xs font-bold text-slate-500 dark:text-neutral-400 mb-1.5 uppercase tracking-wider">Campus Location</label>
              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="w-full p-2.5 bg-slate-50 dark:bg-neutral-950 border border-slate-200 dark:border-neutral-800 rounded-lg text-xs font-semibold text-slate-700 dark:text-neutral-200 focus:outline-hidden focus:ring-1 focus:ring-indigo-500"
                id="filter-location-select"
              >
                {LOCATIONS.map(loc => (
                  <option key={loc} value={loc}>{loc}</option>
                ))}
              </select>
            </div>

            {/* Price Slider filter */}
            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="text-xs font-bold text-slate-500 dark:text-neutral-400 uppercase tracking-wider">Max Budget Price</label>
                <span className="text-xs font-bold text-indigo-700 dark:text-emerald-400 font-mono">KSh {maxPrice.toLocaleString()}</span>
              </div>
              <input
                type="range"
                min="500"
                max="100000"
                step="500"
                value={maxPrice}
                onChange={(e) => setMaxPrice(parseInt(e.target.value))}
                className="w-full accent-indigo-600 dark:accent-emerald-500 cursor-pointer h-1.5 bg-slate-200 dark:bg-neutral-800 rounded-lg"
                id="filter-price-slider"
              />
              <div className="flex justify-between text-[10px] text-slate-400 dark:text-neutral-500 font-mono mt-1">
                <span>KSh 500</span>
                <span>KSh 50,000</span>
                <span>KSh 100,000+</span>
              </div>
            </div>

            {/* Quick Helper Tip */}
            <div className="bg-indigo-50/40 dark:bg-indigo-950/20 p-3 rounded-lg border border-indigo-100/40 dark:border-indigo-900/30 flex items-start gap-2 text-[10px] text-indigo-800 dark:text-indigo-300 leading-normal">
              <HelpCircle className="w-4 h-4 text-indigo-400 dark:text-indigo-500 shrink-0 mt-0.5" />
              <span>
                <strong>Quick Tip:</strong> Filter by "Bikes & Transportation" if you commute daily, or "Textbooks" at the start of the semester to dodge expensive bookstore price spikes!
              </span>
            </div>
          </div>
        )}

        {/* Category horizontal scroll bar */}
        <div className="flex gap-1.5 overflow-x-auto pb-1 scrollbar-thin">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${selectedCategory === cat ? 'bg-neutral-900 dark:bg-emerald-600 text-white shadow-xs' : 'bg-neutral-50 dark:bg-neutral-950 text-neutral-500 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-850 hover:text-neutral-700 dark:hover:text-neutral-200 border border-neutral-200/60 dark:border-neutral-800/80'}`}
              id={`category-pill-${cat.replace(/\s+/g, '-').toLowerCase()}`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Comparison Panel Drawer */}
      {compareIds.length > 0 && (
        <div className="bg-indigo-50 dark:bg-neutral-900/60 border border-indigo-200 dark:border-neutral-800 rounded-xl p-4 space-y-3" id="comparison-drawer">
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-1.5">
              <CheckSquare className="w-4 h-4 text-indigo-600 dark:text-emerald-400" />
              <h4 className="font-bold text-slate-800 dark:text-neutral-100 text-xs">
                Product Comparison Sandbox ({compareIds.length} of 2 Selected)
              </h4>
            </div>
            <button
              onClick={() => setCompareIds([])}
              className="text-[10px] font-bold text-slate-500 dark:text-neutral-400 hover:text-slate-700 dark:hover:text-neutral-200 uppercase tracking-wider cursor-pointer"
              id="clear-comparison-btn"
            >
              Clear Comparison
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {getCompareProducts().map(prod => (
              <div key={prod.id} className="bg-white dark:bg-neutral-950 p-3 rounded-lg border border-slate-200/60 dark:border-neutral-800 shadow-2xs flex gap-3 relative">
                <button
                  onClick={(e) => toggleCompare(prod.id, e)}
                  className="absolute top-2 right-2 p-1 text-slate-400 hover:text-red-500 text-[10px] font-bold cursor-pointer"
                >
                  Remove
                </button>
                <img 
                  src={prod.imageUrl} 
                  alt={prod.title} 
                  className="w-12 h-12 rounded object-cover border border-slate-200 dark:border-neutral-800 shrink-0" 
                  referrerPolicy="no-referrer"
                />
                <div className="min-w-0">
                  <h5 className="font-bold text-slate-800 dark:text-neutral-100 text-xs truncate pr-10">{prod.title}</h5>
                  <div className="grid grid-cols-2 gap-x-4 gap-y-1 mt-1 text-[10px] text-slate-500 dark:text-neutral-400 font-medium">
                    <div>Price: <strong className="text-indigo-700 dark:text-emerald-400 font-bold">KSh {prod.price.toLocaleString()}</strong></div>
                    <div>Cond: <span className="font-semibold text-slate-700 dark:text-neutral-300">{prod.condition}</span></div>
                    <div>Location: <span className="truncate block font-semibold text-slate-700 dark:text-neutral-300">{prod.location}</span></div>
                    <div>Views: <span className="font-mono text-slate-700 dark:text-neutral-300">{prod.clicks}</span></div>
                  </div>
                </div>
              </div>
            ))}

            {compareIds.length === 1 && (
              <div className="border border-dashed border-indigo-300 dark:border-neutral-800 rounded-lg p-4 flex items-center justify-center text-center text-[11px] text-indigo-800 dark:text-indigo-300">
                <span>Select 1 more product from the grid below using the <strong>Compare Checkbox</strong> to view comparisons side-by-side.</span>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Main Grid display of active student products */}
      {sortedProducts.length === 0 ? (
        <div className="p-16 text-center bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 rounded-2xl space-y-3">
          <span className="text-4xl block">🔍</span>
          <h3 className="font-bold text-slate-700 dark:text-neutral-200">No Listings Found</h3>
          <p className="text-xs text-slate-400 dark:text-neutral-400 max-w-sm mx-auto leading-normal">
            No active student products match your search or filter configuration. Try lowering your price slider or choosing "All Locations".
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6" id="products-catalog-grid">
          {sortedProducts.map((product) => (
            <div key={product.id} className="relative">
              <ProductCard 
                product={product} 
                onSelect={onSelectProduct} 
              />
              {/* Compare toggle overlay */}
              <button
                onClick={(e) => toggleCompare(product.id, e)}
                className={`absolute top-2.5 right-2.5 z-10 p-1.5 rounded-lg border shadow-xs text-[10px] font-bold flex items-center gap-1 cursor-pointer transition-all ${compareIds.includes(product.id) ? 'bg-indigo-600 dark:bg-emerald-600 text-white border-indigo-500 dark:border-emerald-500' : 'bg-white/90 dark:bg-neutral-950/90 backdrop-blur-xs text-slate-700 dark:text-neutral-200 border-slate-200 dark:border-neutral-800 hover:bg-white dark:hover:bg-neutral-900'}`}
                id={`compare-toggle-${product.id}`}
              >
                <CheckSquare className="w-3.5 h-3.5" />
                {compareIds.includes(product.id) ? 'Comparing' : 'Compare'}
              </button>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}
