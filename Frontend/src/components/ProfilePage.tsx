import React, { useState, useEffect } from 'react';

import { User } from '../types';
import { Save, MapPin, Phone, Mail, Award, History, Edit } from 'lucide-react';
import { toast } from 'react-toastify';

interface ProfilePageProps {
  currentUser: User;
  onUpdateProfile: (updatedData: Partial<User>) => void;
  transactions: any[];
}

export default function ProfilePage({ currentUser, onUpdateProfile, transactions }: ProfilePageProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(currentUser.name);
  const [phone, setPhone] = useState(currentUser.phone || '');
  const [location, setLocation] = useState(currentUser.location);
  const [bio, setBio] = useState(currentUser.bio || '');
  const [avatar, setAvatar] = useState(currentUser.avatar);
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
const [previewImage, setPreviewImage] = useState(
  currentUser.avatar || ""

  
);
 const [reviewModalOpen, setReviewModalOpen] = useState(false);
 const [selectedTransaction, setSelectedTransaction] = useState<any>(null);
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState("");


  
  useEffect(() => {
    const refreshOrders = async () => {
      try {
        const response = await fetch(
          `http://localhost/Soko/API/get_buyer_orders.php?buyerID=${currentUser.id}`
        );
        const data = await response.json();
        if (data.success) {
          const orders = data.orders.map((order: any) => ({
            id: String(order.OrderID),
            productId: String(order.ProductID),
            productTitle: order.ProductName,
            buyerId: String(currentUser.id),
            buyerName: currentUser.name,
            sellerId: String(order.SellerID ?? ""),
            sellerName: order.SellerName,
            amount: Number(order.TotalAmount),
            status: order.OrderStatus.toLowerCase(),
            timestamp: order.OrderDate,
            paymentMethod: order.PaymentMethod,
            deliveryCode: `SPU-${order.OrderID}`
          }));
          // Trigger parent update
          onUpdateProfile({});
        }
      } catch (err) {
        console.error(err);
      }
    };

    refreshOrders();
  }, []);
  // ⬆️ END ADD ⬆️

  



  const handleProfileSave = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile({
      name,
      phone,
      location,
      bio,
      avatar
    });
    setIsEditing(false);
    toast.success('Your student profile and marketplace settings have been saved!');
  };




const handleImageChange = async (
  e: React.ChangeEvent<HTMLInputElement>
) => {

  const file = e.target.files?.[0];

  if (!file) return;

  setSelectedImage(file);

  // Show preview immediately
  setPreviewImage(URL.createObjectURL(file));

  const formData = new FormData();

  formData.append("userID", currentUser.id);
  formData.append("image", file);

  try {

    const response = await fetch(
      "http://localhost/Soko/API/upload_profile_image.php",
      {
        method: "POST",
        body: formData
      }
    );


const data = await response.json();

if (data.success) {
  setAvatar(data.image);
  setPreviewImage(data.image);  // ← ADD THIS LINE
  toast.success("Profile picture updated!");
} else {
  toast.error(data.message);
}


    

  } catch (err) {

    console.error(err);

    toast.error("Unable to upload image.");

  }

};


const submitReview = async () => {
  if (!selectedTransaction) return;

  try {
    const response = await fetch(
      "http://localhost/Soko/API/submit_review.php",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          productID: selectedTransaction.productId,
          buyerID: currentUser.id,
          rating,
          comment,
        }),
      }
    );

    const data = await response.json();

    if (data.success) {
      toast.success("Review submitted successfully!");

      setReviewModalOpen(false);
      setComment("");
      setRating(5);
      setSelectedTransaction(null);
    } else {
      toast.error(data.message);
    }
  } catch (err) {
    console.error(err);
    toast.error("Unable to submit review.");
  }
};









  // Filter transactions pertaining to current user
  
  // Filter transactions pertaining to current user
const myTransactions = transactions.filter(t =>
  String(t.buyerId) === String(currentUser.id) ||
  String(t.sellerId) === String(currentUser.id)
);

// console.log("Transactions:", transactions);
// console.log("My Transactions:", myTransactions);

console.log("Current User ID:", currentUser.id);
console.log("Transactions:", transactions);
console.log("Buyer ID in transaction:", transactions[0]?.buyerId);
console.log("Seller ID in transaction:", transactions[0]?.sellerId);






  return (
    <div className="space-y-6" id="profile-page">
      
      <div className="grid grid-cols-1 gap-6">
        
        {/* Profile Card & Bio Settings */}
        <div className="bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800 shadow-xs p-6 space-y-6" id="profile-details-panel">
          <div className="flex justify-between items-start">
            <div>
              <h3 className="font-extrabold text-neutral-800 dark:text-neutral-100 text-sm uppercase tracking-wider">Student Profile Settings</h3>
              <p className="text-[10px] text-neutral-400 dark:text-neutral-500 mt-0.5">Manage your student details and campus meet-up settings.</p>
            </div>
            <button
              onClick={() => setIsEditing(!isEditing)}
              className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 hover:bg-emerald-100 dark:hover:bg-emerald-950/60 px-3 py-1.5 rounded-lg transition-colors flex items-center gap-1"
              id="edit-profile-toggle"
            >
              <Edit className="w-3.5 h-3.5" />
              {isEditing ? 'Cancel Edits' : 'Edit Settings'}
            </button>
          </div>

          {!isEditing ? (
            <div className="space-y-6 animate-fade-in" id="profile-view-mode">
  
<div className="flex flex-col sm:flex-row gap-5 items-center sm:items-start text-center sm:text-left">

  <div className="relative">

<img
  src={
    previewImage || currentUser.avatar
      ? previewImage || currentUser.avatar
      : `https://ui-avatars.com/api/?name=${encodeURIComponent(currentUser.name)}`
  }


   
      alt={currentUser.name}
      className="w-20 h-20 rounded-full object-cover border-4 border-neutral-100 dark:border-neutral-800 shadow-xs shrink-0"
      referrerPolicy="no-referrer"
    />

    {true && (
      <>
        <input
          id="profile-image"
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleImageChange}
        />

        <label
          htmlFor="profile-image"
          className="absolute bottom-0 right-0 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full w-8 h-8 flex items-center justify-center cursor-pointer"
        >
          📷
        </label>
      </>
    )}

  </div>


                <div className="space-y-2">
                  <div>
                    <h2 className="text-xl font-black text-neutral-800 dark:text-neutral-100 tracking-tight">{currentUser.name}</h2>
                    <span className="inline-block mt-1 text-[9px] font-bold uppercase tracking-wider bg-neutral-900 dark:bg-neutral-800 text-white px-2 py-0.5 rounded-sm">
                      {currentUser.role}
                    </span>
                  </div>

                  {currentUser.rating && (
                    <div className="flex items-center justify-center sm:justify-start gap-1 text-amber-500 font-mono text-xs font-bold">
                      <Award className="w-4 h-4 fill-amber-500 shrink-0" />
                      Seller Rating: {currentUser.rating} / 5.0
                    </div>
                  )}

                  <div className="space-y-1 text-xs text-neutral-500 dark:text-neutral-400">
                    <div className="flex items-center justify-center sm:justify-start gap-1.5">
                      <Mail className="w-3.5 h-3.5 text-neutral-400 dark:text-neutral-500 shrink-0" />
                      <span>{currentUser.email}</span>
                    </div>
                    {currentUser.phone && (
                      <div className="flex items-center justify-center sm:justify-start gap-1.5">
                        <Phone className="w-3.5 h-3.5 text-neutral-400 dark:text-neutral-500 shrink-0" />
                        <span>{currentUser.phone}</span>
                      </div>
                    )}
                    <div className="flex items-center justify-center sm:justify-start gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-neutral-400 dark:text-neutral-500 shrink-0" />
                      <span>{currentUser.location}</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t border-neutral-100 dark:border-neutral-800 pt-4 space-y-2">
                <h4 className="text-xs font-bold text-neutral-400 dark:text-neutral-500 uppercase tracking-wider">About Me / Meetup Prefs</h4>
                <p className="text-xs text-neutral-600 dark:text-neutral-300 leading-relaxed bg-neutral-50 dark:bg-neutral-950 p-4 rounded-xl border border-neutral-100 dark:border-neutral-800">
                  {currentUser.bio || 'Add a brief student bio and describe your meetup preferences around the campus so other students can trade with you quickly!'}
                </p>
              </div>
            </div>
          ) : (
            <form onSubmit={handleProfileSave} className="space-y-4 animate-fade-in" id="profile-edit-mode">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-neutral-500 dark:text-neutral-400 mb-1 uppercase tracking-wider">Student Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full px-3 py-2 bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-lg text-xs font-medium text-neutral-800 dark:text-neutral-100 focus:outline-hidden focus:ring-1 focus:ring-emerald-500 focus:bg-white dark:focus:bg-neutral-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-neutral-500 dark:text-neutral-400 mb-1 uppercase tracking-wider">Contact Phone Number</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. +254 712 345678"
                    className="w-full px-3 py-2 bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-lg text-xs font-medium text-neutral-800 dark:text-neutral-100 focus:outline-hidden focus:ring-1 focus:ring-emerald-500 focus:bg-white dark:focus:bg-neutral-900"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-neutral-500 dark:text-neutral-400 mb-1 uppercase tracking-wider">Primary Campus Hub</label>
                  <input
                    type="text"
                    required
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g. Science Annex, West Quad"
                    className="w-full px-3 py-2 bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-lg text-xs font-medium text-neutral-800 dark:text-neutral-100 focus:outline-hidden focus:ring-1 focus:ring-emerald-500 focus:bg-white dark:focus:bg-neutral-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-neutral-500 dark:text-neutral-400 mb-1 uppercase tracking-wider">Avatar Photo URL</label>
                  <input
                    type="url"
                    value={avatar}
                    onChange={(e) => setAvatar(e.target.value)}
                    className="w-full px-3 py-2 bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-lg text-xs font-medium text-neutral-800 dark:text-neutral-100 focus:outline-hidden focus:ring-1 focus:ring-emerald-500 focus:bg-white dark:focus:bg-neutral-900"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-neutral-500 dark:text-neutral-400 mb-1 uppercase tracking-wider">Student Bio & Scheduling Meetups</label>
                <textarea
                  rows={4}
                  value={bio}
                  onChange={(e) => setBio(e.target.value)}
                  placeholder="Tell students what you study, what items you trade, and where you're comfortable meeting..."
                  className="w-full px-3 py-2 bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-lg text-xs font-medium text-neutral-800 dark:text-neutral-100 focus:outline-hidden focus:ring-1 focus:ring-emerald-500 focus:bg-white dark:focus:bg-neutral-900"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-neutral-900 hover:bg-neutral-800 dark:bg-emerald-600 dark:hover:bg-emerald-700 text-white py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-1 shadow-xs"
                id="save-profile-btn"
              >
                <Save className="w-4 h-4" />
                Save Profile Changes
              </button>
            </form>
          )}

        </div>

      </div>

      {/* Transaction History Invoice List */}
      <div className="bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800 shadow-xs p-6" id="transaction-history-section">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h3 className="font-extrabold text-neutral-800 dark:text-neutral-100 text-sm uppercase tracking-wider flex items-center gap-1.5">
              <History className="w-4 h-4 text-emerald-600" />
              My Campus Orders
            </h3>
            <p className="text-[10px] text-neutral-400 dark:text-neutral-500 mt-0.5">Audits and receipt invoices for your SPU campus orders.</p>
          </div>
          <span className="text-[10px] font-bold bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-300 px-2 py-0.5 rounded-full uppercase">
            {myTransactions.length} Orders
          </span>
        </div>

        {myTransactions.length === 0 ? (
          <div className="p-12 text-center text-neutral-400 dark:text-neutral-500 border border-dashed border-neutral-100 dark:border-neutral-800 rounded-xl">
            <span className="text-3xl">🧾</span>
            <p className="text-xs mt-2">No order history found.</p>
            <p className="text-[10px] text-neutral-400 dark:text-neutral-500 mt-1">Orders you make using Lipa na M-Pesa or Cash on Delivery show up here.</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-neutral-50 dark:bg-neutral-950 text-neutral-400 dark:text-neutral-500 font-bold border-b border-neutral-100 dark:border-neutral-800 uppercase tracking-wider text-[9px]">
                  <th className="p-3">Order ID</th>
                  <th className="p-3">Product Title</th>
                  <th className="p-3">Trading Student</th>
                  <th className="p-3">Order Status</th>
                  <th className="p-3">Order Reference</th>
                  <th className="p-3 text-right">Amount</th>
                  <th className="p-3 text-center">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-50 dark:divide-neutral-800 font-mono text-neutral-600 dark:text-neutral-300">
                {myTransactions.map(tx => {
                  const isBuyer = tx.buyerId === currentUser.id;
                  const tradePartner = isBuyer ? tx.sellerName : tx.buyerName;
                  return (
                    <tr key={tx.id} className="hover:bg-neutral-50/50 dark:hover:bg-neutral-950/50">


                      <td className="p-3 font-semibold text-neutral-800 dark:text-neutral-100">{tx.id}</td>
                      <td className="p-3 font-sans truncate max-w-[150px]">{tx.productTitle}</td>
                      <td className="p-3 font-sans">
                        <span className="font-semibold text-neutral-700 dark:text-neutral-200">{tradePartner}</span>
                        <span className="text-[9px] text-neutral-400 dark:text-neutral-500 block font-mono">{isBuyer ? 'Seller' : 'Buyer'}</span>
                      </td>
                      <td className="p-3 font-sans">
                        <span className={`px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider ${tx.status === 'completed' ? 'bg-indigo-50 dark:bg-indigo-950/40 text-indigo-700 dark:text-indigo-400 border border-indigo-100/40 dark:border-indigo-900/40' : 'bg-amber-50 dark:bg-amber-950/40 text-amber-700 dark:text-amber-400 border border-amber-100 dark:border-amber-900/40'}`}>
                          {tx.status === 'completed' ? 'Completed Handover' : 'Pending Handover'}
                        </span>
                      </td>
                      <td className="p-3 text-neutral-400 dark:text-neutral-500 text-[10px] font-semibold">{tx.deliveryCode}</td>
                      
                      <td
  className={`p-3 text-right font-bold text-sm ${
    isBuyer
      ? "text-red-600 dark:text-red-400"
      : "text-emerald-600 dark:text-emerald-400"
  }`}
>
  {isBuyer ? "-" : "+"}KSh {tx.amount.toLocaleString()}
</td>

<td className="p-3">
  {isBuyer && tx.status === "completed" && (
    <button
      onClick={() => {
        setSelectedTransaction(tx);
        setRating(5);
        setComment("");
        setReviewModalOpen(true);
      }}
      className="bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-1 rounded-lg text-[10px] font-bold"
    >
      Review
    </button>
  )}
</td>





                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

{reviewModalOpen && selectedTransaction && (
  <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
    <div className="bg-white dark:bg-neutral-900 rounded-xl p-6 w-full max-w-md shadow-xl">

      <h2 className="text-lg font-bold mb-4">
        Review {selectedTransaction.productTitle}
      </h2>

      {/* Rating */}
      <div className="mb-4">
        <label className="block text-sm font-semibold mb-2">
          Rating
        </label>

        <select
          value={rating}
          onChange={(e) => setRating(Number(e.target.value))}
          className="w-full border rounded-lg p-2 dark:bg-neutral-800"
        >
          <option value={5}>⭐⭐⭐⭐⭐ 5</option>
          <option value={4}>⭐⭐⭐⭐ 4</option>
          <option value={3}>⭐⭐⭐ 3</option>
          <option value={2}>⭐⭐ 2</option>
          <option value={1}>⭐ 1</option>
        </select>
      </div>

      {/* Comment */}
      <div className="mb-4">
        <label className="block text-sm font-semibold mb-2">
          Comment
        </label>

        <textarea
          rows={4}
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          className="w-full border rounded-lg p-2 dark:bg-neutral-800"
          placeholder="Tell other students about this seller..."
        />
      </div>

      <div className="flex justify-end gap-3">

        <button
          onClick={() => setReviewModalOpen(false)}
          className="px-4 py-2 rounded-lg bg-gray-200 dark:bg-neutral-700"
        >
          Cancel
        </button>

        <button
          onClick={submitReview}
          className="px-4 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700"
        >
          Submit Review
        </button>

      </div>

    </div>
  </div>
)}

    </div>
  );
}
