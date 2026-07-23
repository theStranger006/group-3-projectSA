import React, { useState, useRef, useEffect } from 'react';
import { Product, Transaction, User } from '../types';
import { CATEGORIES, LOCATIONS } from '../data/mockData';
import { Plus, Edit3, Trash2, Tag, MapPin, Eye, DollarSign, Image as ImageIcon, CheckCircle, Package, ArrowUpRight, Upload, AlertCircle, Sparkles } from 'lucide-react';

interface DashboardSellerProps {
  products: Product[];
  transactions: Transaction[];
  currentUser: User;
  onAddProduct: (
  productData: Omit<
    Product,
    'id' | 'sellerId' | 'sellerName' | 'clicks' | 'createdAt' | 'isApproved'
  >,
  imageFile: File | null
) => void;
  onEditProduct: (product: Product) => void;
  onDeleteProduct: (productId: string) => void;
  onCompleteOrder: (transactionId: string) => Promise<boolean>;
}



// Pre-curated student item covers for quick selection
const STOCK_PRESETS = [
  { name: 'MacBook/Laptop', url: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&q=80&w=600' },
  { name: 'Textbook', url: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&q=80&w=600' },
  { name: 'Bicycle', url: 'https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&q=80&w=600' },
  { name: 'Desk Lamp', url: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&q=80&w=600' },
  { name: 'Headphones', url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=600' },
  { name: 'Varsity Hoodie', url: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&q=80&w=600' }
];

export default function DashboardSeller({
  products,
  transactions,
  currentUser,
  onAddProduct,
  onEditProduct,
  onDeleteProduct,
  onCompleteOrder
}: DashboardSellerProps) {
  
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'error' | 'info' } | null>(null);
  const [confirmingTxId, setConfirmingTxId] = useState<string | null>(null);
  const [confirmingDeleteProductId, setConfirmingDeleteProductId] = useState<string | null>(null);

  const showNotification = (message: string, type: 'success' | 'error' | 'info' = 'success') => {
    setNotification({ message, type });
  };

  // Form states
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState('');
  const [category, setCategory] = useState(CATEGORIES[1]);
  const [location, setLocation] = useState(LOCATIONS[1]);
  const [condition, setCondition] = useState<'New' | 'Like New' | 'Very Good' | 'Good' | 'Fair'>('Very Good');
  const [stock, setStock] = useState('1');
  const [imageUrl, setImageUrl] = useState(STOCK_PRESETS[0].url);
  
  // File upload drag & drop states
  const [dragActive, setDragActive] = useState(false);
  const [uploadedFileName, setUploadedFileName] = useState('');
  const [selectedImageFile, setSelectedImageFile] = useState<File | null>(null);
  const [redeemCodeInputs, setRedeemCodeInputs] = useState<Record<string, string>>({});
  const fileInputRef = useRef<HTMLInputElement | null>(null);

const [dbProducts, setDbProducts] = useState<Product[]>([]);

useEffect(() => {
  fetch(`http://localhost/Soko/API/get_seller_products.php?sellerID=${currentUser.id}`)
    .then(res => res.json())
    .then(data => {
      if (data.success) {
        const mapped = data.products.map((p: any) => ({
          id: String(p.ProductID),
          sellerId: String(p.SellerID),
          title: p.ProductName,
          description: p.Description,
          price: Number(p.Price),
          category: p.CategoryName,
          location: p.Location,
          condition: p.ProductCondition,
          stock: Number(p.Quantity),
          imageUrl: p.ImageURL ? `http://localhost/Soko/${p.ImageURL}` : '',
          status: p.Status === 'Active' ? 'available' : p.Status.toLowerCase(),
          clicks: 0,
          sellerName: p.SellerName,
          createdAt: p.DatePosted,
        }));
        setDbProducts(mapped);
      }
    })
    .catch(console.error);
}, [currentUser.id]);




  // // Filter listings owned by this seller
  // const sellerProducts = products.filter(p => p.sellerId === currentUser.id);
  // const sellerTransactions = transactions.filter(t => t.sellerId === currentUser.id);



  





// Filter listings owned by this seller
const sellerProducts = dbProducts;

const sellerTransactions = transactions.filter(
  t => String(t.sellerId) === String(currentUser.id)
);


  // Calculate seller stats
  const totalListed = sellerProducts.length;
  const activeListed = sellerProducts.filter(p => p.status === 'available').length;
  const itemsSold = sellerProducts.filter(p => p.status === 'sold').length;
  const totalViews = sellerProducts.reduce((sum, p) => sum + p.clicks, 0);
  const totalEarned = sellerTransactions
    .filter(t => t.status === 'completed')
    .reduce((sum, t) => sum + t.amount, 0);

  // Handle Drag & Drop events
  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };




const processFile = (file: File) => {
  if (file && file.type.startsWith("image/")) {

    setSelectedImage(file);
    setUploadedFileName(file.name);
setSelectedImageFile(file);

setSelectedImageFile(file);
    const reader = new FileReader();

    reader.onload = (e) => {
      if (e.target?.result) {
        setImageUrl(e.target.result as string);
      }
    };

    reader.readAsDataURL(file);
  }
};



  

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  // Launch editing wizard
  const handleStartEdit = (product: Product) => {
    setEditingProduct(product);
    setTitle(product.title);
    setDescription(product.description);
    setPrice(product.price.toString());
    setCategory(product.category);
    setLocation(product.location);
    setCondition(product.condition);
    setStock(product.stock.toString());
    setImageUrl(product.imageUrl);
    setUploadedFileName('');
    setShowForm(true);
  };

  // Reset form helper
  const handleCloseForm = () => {
    setShowForm(false);
    setEditingProduct(null);
    setTitle('');
    setDescription('');
    setPrice('');
    setCategory(CATEGORIES[1]);
    setLocation(LOCATIONS[1]);
    setCondition('Very Good');
    setStock('1');
    setImageUrl(STOCK_PRESETS[0].url);
    setUploadedFileName('');
  };

  const handleFormSubmit = (e: React.FormEvent) => {
  e.preventDefault();

  if (!title.trim() || !description.trim() || !price) {
    showNotification("Please fill out all required fields.", "error");
    return;
  }

  const priceNum = parseFloat(price);
  const stockNum = parseInt(stock) || 1;

  if (isNaN(priceNum) || priceNum <= 0) {
    showNotification("Please enter a valid listing price.", "error");
    return;
  }

  if (editingProduct) {
    // Update existing product
    const updatedProduct: Product = {
      ...editingProduct,
      title,
      description,
      price: priceNum,
      category,
      location,
      condition,
      stock: stockNum,
      imageUrl,
    };

    onEditProduct(updatedProduct);

    showNotification(
      "Your product listing has been updated successfully!",
      "success"
    );
  } else {
    // Add new product
    onAddProduct(
      {
        title,
        description,
        price: priceNum,
        category,
        location,
        condition,
        stock: stockNum,
        imageUrl,
        status: "available",
      },
      selectedImageFile
    );

    showNotification(
      "Your product listing is now live! Students can browse it immediately.",
      "success"
    );
  }

  handleCloseForm();
};

const handleCompleteOrderDirectly = async (txId: string) => {

  const isSuccess = await onCompleteOrder(txId);

  if (isSuccess) {
    showNotification(
      "Order completed successfully! St. Paul's Soko has finalized this transaction.",
      "success"
    );
  } else {
    showNotification(
      "Error: Unable to complete the order at this time.",
      "error"
    );
  }

};



  

  return (
    <div className="space-y-6" id="dashboard-seller">
      
      {/* Seller overview cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4" id="seller-statistics-panel">
        <div className="bg-white p-4 rounded-2xl border border-slate-200/60 shadow-2xs">
          <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Active Listings</div>
          <div className="text-xl font-black text-slate-800 mt-1 flex items-baseline gap-1.5">
            {activeListed}
            <span className="text-xs text-slate-400 font-normal">of {totalListed} total</span>
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200/60 shadow-2xs">
          <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Buyer Interest (Views)</div>
          <div className="text-xl font-black text-slate-800 mt-1 flex items-center gap-1">
            {totalViews}
            <span className="text-xs text-indigo-600 bg-indigo-50 px-1.5 py-0.5 rounded-md font-bold">
              +{Math.floor(totalViews * 0.1)} this week
            </span>
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-slate-200/60 shadow-2xs">
          <div className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Total Sales Cleared</div>
          <div className="text-xl font-black text-slate-800 mt-1">
            {itemsSold} items
          </div>
        </div>

        <div className="bg-gradient-to-br from-indigo-950 via-slate-900 to-indigo-900 p-4 rounded-2xl border border-indigo-950 shadow-md text-white relative overflow-hidden">
          <div className="text-[10px] text-indigo-200/90 font-bold uppercase tracking-wider relative z-10">Soko Earnings</div>
          <div className="text-xl font-black text-amber-300 mt-1 flex items-baseline relative z-10">
            KSh {totalEarned.toLocaleString()}
            <span className="text-[10px] text-indigo-200/80 font-medium ml-1">Total Cleared</span>
          </div>
          <div className="absolute -bottom-4 -right-4 text-white/[0.03] font-bold text-5xl select-none pointer-events-none">$$</div>
        </div>
      </div>

      {/* Primary Action bar */}
      <div className="flex justify-between items-center bg-white p-4 rounded-xl border border-neutral-200 shadow-xs">
        <div>
          <h2 className="font-extrabold text-neutral-800 text-sm tracking-tight">Your Campus Listings</h2>
          <p className="text-[10px] text-neutral-400 mt-0.5">Advertise products and trade securely on campus.</p>
        </div>
        <button
          onClick={() => setShowForm(true)}
          className="bg-neutral-900 hover:bg-neutral-800 text-white px-4 py-2 rounded-xl text-xs font-semibold transition-colors flex items-center gap-1.5 cursor-pointer shadow-xs"
          id="post-new-listing-btn"
        >
          <Plus className="w-4 h-4" />
          Advertise Product
        </button>
      </div>

      {/* Active SPU Orders widget */}
      {sellerTransactions.some(t => t.status === 'pending') && (
        <div className="bg-emerald-50/50 border border-emerald-200 rounded-xl p-5 space-y-4" id="active-orders-widget">
          <div className="flex items-start gap-2.5">
            <Package className="w-5 h-5 text-emerald-600 mt-0.5" />
            <div>
              <h4 className="font-bold text-emerald-950 text-xs uppercase tracking-wider">Campus Order Fulfillment Center</h4>
              <p className="text-[11px] text-neutral-600 leading-normal mt-0.5">
                Have you met up with the student buyer on campus? Coordinate a meetup at their selected SPU spot. Once you have handed over the item, mark the order as completed below to finalize this transaction.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {sellerTransactions.filter(t => t.status === 'pending').map(tx => (
              <div key={tx.id} className="bg-white p-3.5 rounded-lg border border-neutral-200 shadow-2xs flex flex-col justify-between gap-3">
                <div>
                  <div className="flex justify-between items-start">
                    <span className="text-[9px] font-bold text-neutral-400 uppercase">Order Ref: {tx.deliveryCode}</span>
                    <span className="bg-emerald-100 text-emerald-800 text-[9px] font-bold px-2 py-0.5 rounded-full">Pending Handover</span>
                  </div>
                  <h5 className="font-bold text-neutral-800 text-xs mt-1.5">{tx.productTitle}</h5>
                  <div className="flex flex-col text-[11px] text-neutral-500 mt-1 space-y-0.5">
                    <span>Buyer: <strong>{tx.buyerName}</strong></span>
                    <span>Method: <strong className="text-emerald-700 font-medium">{tx.paymentMethod}</strong></span>
                    <span className="font-bold text-neutral-800 mt-1">KSh {tx.amount.toLocaleString()}</span>
                  </div>
                </div>

                <div className="pt-2 border-t border-neutral-100 dark:border-neutral-850">
                  {confirmingTxId === tx.id ? (
                    <div className="space-y-2 p-2 bg-emerald-50/50 dark:bg-emerald-950/20 rounded-lg border border-emerald-100 dark:border-emerald-900/30">
                      <p className="text-[10px] text-emerald-800 dark:text-emerald-300 font-bold text-center">
                        Confirm you met on campus & handed over the item?
                      </p>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => setConfirmingTxId(null)}
                          className="flex-1 bg-neutral-100 dark:bg-neutral-800 hover:bg-neutral-200 dark:hover:bg-neutral-700 text-neutral-600 dark:text-neutral-300 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer"
                        >
                          Cancel
                        </button>
                        <button
                          type="button"
                          
                          onClick={() => {
  console.log("Transaction object:", tx);
  console.log("tx.id =", tx.id);
  console.log("tx =", JSON.stringify(tx, null, 2));

  setConfirmingTxId(null);
  handleCompleteOrderDirectly(tx.id);
}}










                          className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer shadow-xs flex items-center justify-center gap-1"
                        >
                          <CheckCircle className="w-3.5 h-3.5" />
                          Complete
                        </button>
                      </div>
                    </div>
                  ) : (
                    <button
                      onClick={() => setConfirmingTxId(tx.id)}
                      className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-1.5 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1 shadow-xs cursor-pointer"
                      id={`complete-order-btn-${tx.id}`}
                    >
                      <CheckCircle className="w-3.5 h-3.5" />
                      Confirm Handover & Complete Order
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Active products table / grid */}
      {sellerProducts.length === 0 ? (
        <div className="p-16 text-center bg-white border border-neutral-200 rounded-2xl space-y-3">
          <span className="text-4xl block">📈</span>
          <h3 className="font-bold text-neutral-700">No active products listed yet</h3>
          <p className="text-xs text-neutral-400 max-w-xs mx-auto leading-normal">
            Start advertising items you no longer need on campus! Textbooks, tech gear, or dorm essentials sell extremely fast.
          </p>
          <button
            onClick={() => setShowForm(true)}
            className="mt-3 inline-flex items-center gap-1 bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-xl text-xs font-semibold shadow-xs"
          >
            Create Your First Listing
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6" id="seller-listings-grid">
          {sellerProducts.map(product => (
            <div key={product.id} className="bg-white rounded-xl border border-neutral-200 overflow-hidden shadow-2xs flex flex-col group relative">
              <div className="relative aspect-video w-full overflow-hidden shrink-0">
                <img 
                  src={product.imageUrl} 
                  alt={product.title} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <span className={`absolute top-2.5 left-2.5 px-2 py-0.5 text-[9px] font-extrabold rounded-md uppercase border ${product.status === 'available' ? 'bg-indigo-50 text-indigo-700 border-indigo-200' : 'bg-slate-900 text-slate-300 border-slate-800'}`}>
                  {product.status === 'available' ? 'Active' : product.status.toUpperCase()}
                </span>
                <span className="absolute bottom-2.5 right-2.5 px-2 py-1 bg-neutral-900/90 text-white text-xs font-bold rounded-md font-mono">
                  KSh {product.price.toLocaleString()}
                </span>
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between">
                <div className="space-y-1">
                  <span className="text-[9px] text-neutral-400 font-bold uppercase tracking-wider block">{product.category}</span>
                  <h4 className="font-bold text-neutral-800 text-sm leading-tight truncate">{product.title}</h4>
                  <p className="text-xs text-neutral-500 line-clamp-2 leading-relaxed">{product.description}</p>
                </div>

                <div className="mt-4 pt-3 border-t border-neutral-100 flex justify-between items-center text-[10px] text-neutral-500">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5" />
                    {product.location}
                  </span>
                  <span className="flex items-center gap-0.5">
                    <Eye className="w-3.5 h-3.5" />
                    {product.clicks} interest clicks
                  </span>
                </div>

                {/* Edit & Delete quick triggers */}
                <div className="mt-3.5 pt-2 border-t border-dashed border-neutral-200 dark:border-neutral-800 flex flex-col gap-2">
                  {confirmingDeleteProductId === product.id ? (
                    <div className="space-y-1.5 p-2 bg-red-50 dark:bg-red-950/20 rounded-lg border border-red-100 dark:border-red-900/30">
                      <p className="text-[10px] text-red-700 dark:text-red-400 font-bold text-center">
                        Permanently delete this listing?
                      </p>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => setConfirmingDeleteProductId(null)}
                          className="flex-1 py-1 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 text-neutral-600 dark:text-neutral-300 text-[10px] font-bold rounded transition-colors cursor-pointer"
                        >
                          Cancel
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setConfirmingDeleteProductId(null);
                            onDeleteProduct(product.id);
                            showNotification('Your listing was permanently deleted.', 'info');
                          }}
                          className="flex-1 py-1 bg-red-600 hover:bg-red-700 text-white text-[10px] font-bold rounded transition-colors cursor-pointer shadow-xs"
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex gap-2">
                      <button
                        onClick={() => handleStartEdit(product)}
                        className="flex-1 py-1.5 border border-neutral-200 dark:border-neutral-800 hover:bg-neutral-50 dark:hover:bg-neutral-900 text-neutral-600 dark:text-neutral-300 text-xs font-semibold rounded-lg transition-colors flex items-center justify-center gap-1 cursor-pointer"
                        id={`edit-listing-btn-${product.id}`}
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                        Edit Details
                      </button>
                      <button
                        onClick={() => setConfirmingDeleteProductId(product.id)}
                        className="py-1.5 px-3 border border-red-200 dark:border-red-900/30 hover:bg-red-50 dark:hover:bg-red-950/30 text-red-600 dark:text-red-400 rounded-lg transition-colors flex items-center justify-center cursor-pointer"
                        id={`delete-listing-btn-${product.id}`}
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Listing Form Modal (Post New / Edit Existing) */}
      {showForm && (
        <div className="fixed inset-0 bg-neutral-900/60 backdrop-blur-xs flex items-center justify-center z-50 p-4" id="listing-form-overlay">
          <div className="bg-white rounded-2xl shadow-xl max-w-lg w-full overflow-hidden border border-neutral-100 flex flex-col max-h-[92vh]" id="listing-form-modal">
            
            <div className="px-6 py-4 border-b border-neutral-100 flex items-center justify-between bg-neutral-50">
              <h3 className="font-extrabold text-neutral-800 text-sm tracking-tight">
                {editingProduct ? 'Edit Listing Advertisement' : 'Advertise New Student Product'}
              </h3>
              <button 
                onClick={handleCloseForm}
                className="p-1.5 rounded-full hover:bg-neutral-200 transition-colors text-neutral-500"
              >
                <Plus className="w-5 h-5 rotate-45" />
              </button>
            </div>

            <form onSubmit={handleFormSubmit} className="p-6 overflow-y-auto flex-1 space-y-4">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-neutral-500 mb-1 uppercase tracking-wider">Product Name / Title *</label>
                  <input
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g. TI-84 Calculator, Desk Chair..."
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:outline-hidden focus:ring-1 focus:ring-indigo-500 focus:bg-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-neutral-500 mb-1 uppercase tracking-wider">Category *</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold focus:outline-hidden focus:ring-1 focus:ring-indigo-500"
                  >
                    {CATEGORIES.filter(c => c !== 'All').map(cat => (
                      <option key={cat} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-neutral-500 mb-1 uppercase tracking-wider">Price (KSh) *</label>
                  <div className="relative">
                    <span className="absolute left-3 top-2 text-neutral-400 font-bold text-xs">KSh</span>
                    <input
                      type="number"
                      required
                      min="10"
                      step="1"
                      value={price}
                      onChange={(e) => setPrice(e.target.value)}
                      placeholder="e.g. 1500"
                      className="w-full pl-11 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:outline-hidden focus:ring-1 focus:ring-indigo-500 focus:bg-white font-mono"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-neutral-500 mb-1 uppercase tracking-wider">Condition *</label>
                  <select
                    value={condition}
                    onChange={(e: any) => setCondition(e.target.value)}
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold focus:outline-hidden focus:ring-1 focus:ring-indigo-500"
                  >
                    <option value="New">New</option>
                    <option value="Like New">Like New</option>
                    <option value="Very Good">Very Good</option>
                    <option value="Good">Good</option>
                    <option value="Fair">Fair</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-neutral-500 mb-1 uppercase tracking-wider">Stock Available *</label>
                  <input
                    type="number"
                    min="1"
                    required
                    value={stock}
                    onChange={(e) => setStock(e.target.value)}
                    placeholder="1"
                    className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:outline-hidden focus:ring-1 focus:ring-indigo-500 focus:bg-white font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-neutral-500 mb-1 uppercase tracking-wider">Meetup Exchange Hub *</label>
                <select
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs font-semibold focus:outline-hidden focus:ring-1 focus:ring-indigo-500"
                >
                  {LOCATIONS.filter(l => l !== 'All Locations').map(loc => (
                    <option key={loc} value={loc}>{loc}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-neutral-500 mb-1 uppercase tracking-wider">Detailed Description *</label>
                <textarea
                  required
                  rows={3}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe your item's condition, flaws, bundled items, what courses it is useful for, and your meetup scheduling preferences..."
                  className="w-full px-3 py-2 bg-slate-50 border border-slate-200 rounded-lg text-xs focus:outline-hidden focus:ring-1 focus:ring-indigo-500 focus:bg-white"
                ></textarea>
              </div>

              {/* Interactive Image uploader supporting Drag and Drop and click selection */}
              <div>
                <label className="block text-xs font-bold text-neutral-500 mb-1.5 uppercase tracking-wider">Product Photo *</label>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  
                  {/* Presets Grid */}
                  <div className="space-y-2">
                    <span className="text-[10px] text-neutral-400 font-bold block uppercase tracking-wider">Choose Preset Cover Image</span>
                    <div className="grid grid-cols-3 gap-2">
                      {STOCK_PRESETS.map((preset) => (
                        <button
                          key={preset.name}
                          type="button"
                          onClick={() => { setImageUrl(preset.url); setUploadedFileName(''); }}
                          className={`relative aspect-square rounded-lg overflow-hidden border-2 transition-all ${imageUrl === preset.url ? 'border-indigo-500 shadow-xs' : 'border-slate-200/60 hover:border-slate-400'}`}
                        >
                          <img src={preset.url} alt={preset.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                          <span className="absolute inset-x-0 bottom-0 bg-black/60 text-white text-[8px] font-bold text-center py-0.5 truncate">
                            {preset.name}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Drag-and-Drop Area */}
                  <div className="space-y-2">
                    <span className="text-[10px] text-neutral-400 font-bold block uppercase tracking-wider">Or Upload Custom Photo</span>
                    <div
                      onDragEnter={handleDrag}
                      onDragOver={handleDrag}
                      onDragLeave={handleDrag}
                      onDrop={handleDrop}
                      onClick={() => fileInputRef.current?.click()}
                      className={`h-24 rounded-lg border-2 border-dashed flex flex-col items-center justify-center p-3 text-center cursor-pointer transition-colors ${dragActive ? 'border-indigo-500 bg-indigo-50/20' : 'border-slate-300 hover:border-slate-400 bg-slate-50'}`}
                    >
                      <input
                        type="file"
                        ref={fileInputRef}
                        onChange={handleFileChange}
                        accept="image/*"
                        className="hidden"
                      />
                      <Upload className="w-5 h-5 text-neutral-400" />
                      <span className="text-[10px] font-semibold text-neutral-600 mt-1">
                        {uploadedFileName ? 'Uploaded File!' : 'Drag & drop image, or click to upload'}
                      </span>
                      {uploadedFileName && (
                        <span className="text-[9px] text-indigo-600 truncate max-w-[150px] font-mono mt-0.5">{uploadedFileName}</span>
                      )}
                    </div>
                  </div>

                </div>
              </div>

              {/* Form actions */}
              <div className="pt-4 border-t border-neutral-100 flex gap-2">
                <button
                  type="button"
                  onClick={handleCloseForm}
                  className="flex-1 py-2.5 bg-neutral-100 hover:bg-neutral-200 text-neutral-600 rounded-xl text-xs font-semibold transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1 shadow-xs"
                >
                  <CheckCircle className="w-4 h-4" />
                  {editingProduct ? 'Save Listing Changes' : 'Launch Listing'}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}

      {notification && (
        <div className="fixed bottom-6 right-6 z-[100] animate-fade-in max-w-sm w-full bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 p-4 rounded-xl shadow-xl flex gap-3 items-start">
          {notification.type === 'success' && <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />}
          {notification.type === 'error' && <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />}
          {notification.type === 'info' && <Package className="w-5 h-5 text-indigo-600 shrink-0 mt-0.5" />}
          <div className="flex-1">
            <p className="text-xs font-semibold text-neutral-800 dark:text-neutral-200">
              {notification.type === 'success' ? 'Success' : notification.type === 'error' ? 'Error' : 'Notice'}
            </p>
            <p className="text-[11px] text-neutral-500 dark:text-neutral-400 mt-0.5 leading-relaxed">
              {notification.message}
            </p>
          </div>
          <button 
            onClick={() => setNotification(null)}
            className="text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200 cursor-pointer text-xs font-bold font-mono"
          >
            ×
          </button>
        </div>
      )}

    </div>
  );
}
