import React, { useState } from 'react';
import { Product, User, AdminReport, Transaction } from '../types';
import { CATEGORIES } from '../data/mockData';
import { ShieldCheck, ShieldAlert, Users, Trash2, Check, RefreshCw, FileText, Ban, UserCheck, Search, HelpCircle, BarChart3, TrendingUp, DollarSign } from 'lucide-react';
import { useEffect } from "react";

interface DashboardAdminProps {
  products: Product[];
  users: User[];
  reports: AdminReport[];
  transactions: Transaction[];
  onAdminActionOnProduct: (productId: string, action: 'approve' | 'flag' | 'delete') => void;
  onAdminActionOnUser: (userId: string, action: 'suspend' | 'activate') => void;
  onResolveReport: (reportId: string, action: 'dismiss' | 'resolved') => void;
  suspendedUserIds: Set<string>;
}

export default function DashboardAdmin({
  products,
  users,
  reports,
  transactions,
  onAdminActionOnProduct,
  onAdminActionOnUser,
  onResolveReport,
  suspendedUserIds
}: DashboardAdminProps) {
  
  const [activeTab, setActiveTab] = useState<'listings' | 'users' | 'reports' | 'stats'>('listings');
  const [userSearchQuery, setUserSearchQuery] = useState('');
  const [showPrintReport, setShowPrintReport] = useState(false);

const [dbUsers, setDbUsers] = useState<any[]>([]);

const [stats, setStats] = useState({
  totalUsers: 0,
  totalProducts: 0,
  availableProducts: 0,
  totalOrders: 0,
  completedOrders: 0,
  totalSales: 0,
  pendingPayments: 0,
});

const [reportCategoryStats, setReportCategoryStats] = useState<any[]>([]);
const [reportTransactions, setReportTransactions] = useState<any[]>([]);

useEffect(() => {

  fetch("http://localhost/Soko/API/admin_dashboard.php")
    .then(res => res.json())
    .then(data => {

      if(data.success){

        setStats(data.stats);

      }

    });

}, []);


useEffect(() => {
  fetch("http://localhost/Soko/API/admin_report.php")
    .then(res => res.json())
    .then(data => {
      if (data.success) {
        setReportCategoryStats(data.categoryStats);
        setReportTransactions(data.transactions);
      }
    })
    .catch(console.error);
}, []);



useEffect(() => {

  fetch("http://localhost/Soko/API/get_users.php")
    .then(res => res.json())
    .then(data => {

      if (data.success) {

        const users = data.users.map((u: any) => ({
          id: String(u.id),
          name: u.name,
          email: u.email,
          phone: u.phone,
          role: u.role,
          status: u.status,
          joinedDate: u.joinedDate,

          avatar: u.avatar,
          profileImage: u.profileImage,
        }));

        setDbUsers(users);

      }

    })
    .catch(console.error);

}, []);













  // Statistics calculations
  const totalVolume = transactions.reduce((sum, t) => sum + t.amount, 0);
  const completedVolume = transactions.filter(t => t.status === 'completed').reduce((sum, t) => sum + t.amount, 0);
  const totalFeesCollected = parseFloat((transactions.length * 150).toFixed(2));
  const activeProductsCount = products.filter(p => p.status === 'available').length;
  const flaggedProductsCount = products.filter(p => p.status === 'flagged').length;


const filteredUsers = dbUsers.filter((u: any) =>
  (u.name ?? "").toLowerCase().includes(userSearchQuery.toLowerCase()) ||
  (u.email ?? "").toLowerCase().includes(userSearchQuery.toLowerCase()) ||
  (u.role ?? "").toLowerCase().includes(userSearchQuery.toLowerCase())
);










  // Categories volumes for report
  const categoryStats = CATEGORIES.filter(c => c !== 'All').map(cat => {
    const count = products.filter(p => p.category === cat).length;
    const totalVal = products.filter(p => p.category === cat).reduce((sum, p) => sum + p.price, 0);
    return { name: cat, count, totalVal };
  });

  return (
    <div className="space-y-6" id="dashboard-admin">
      
      

{/* Top Admin Dashboard Stats Banner */}
<div className="grid grid-cols-2 lg:grid-cols-4 gap-4" id="admin-kpi-cards">

  <div className="bg-white p-4 rounded-xl border border-neutral-200 shadow-2xs flex items-center justify-between">
    <div>
      <span className="text-[10px] text-neutral-400 font-bold uppercase tracking-wider block">
        SPU Sales Volume
      </span>

      <span className="text-xl font-black text-neutral-800 font-mono mt-1 block">
        KSh {Number(stats.totalSales).toLocaleString()}
      </span>

      <span className="text-[9px] text-emerald-600 font-bold">
        Completed Orders: {stats.completedOrders}
      </span>
    </div>

    <div className="p-2.5 rounded-lg bg-indigo-50 text-indigo-600 shrink-0">
      <DollarSign className="w-5 h-5" />
    </div>
  </div>

  <div className="bg-white p-4 rounded-xl border border-neutral-200 shadow-2xs flex items-center justify-between">
    <div>
      <span className="text-[10px] text-neutral-400 font-bold uppercase tracking-wider block">
        Service Income
      </span>

      <span className="text-xl font-black text-neutral-800 font-mono mt-1 block">
        KSh {(stats.completedOrders * 150).toLocaleString()}
      </span>

      <span className="text-[9px] text-neutral-400 font-mono">
        KSh 150 SPU support fee/order
      </span>
    </div>

    <div className="p-2.5 rounded-lg bg-indigo-50 text-indigo-600 shrink-0">
      <TrendingUp className="w-5 h-5" />
    </div>
  </div>

  <div className="bg-white p-4 rounded-xl border border-neutral-200 shadow-2xs flex items-center justify-between">
    <div>
      <span className="text-[10px] text-neutral-400 font-bold uppercase tracking-wider block">
        Available Products
      </span>

      <span className="text-xl font-black text-indigo-700 mt-1 block flex items-baseline gap-1.5">
        {stats.availableProducts}

        <span className="text-xs text-neutral-400 font-normal">
          of {stats.totalProducts} total
        </span>
      </span>
    </div>

    <div className="p-2.5 rounded-lg bg-indigo-50 text-indigo-600 shrink-0">
      <ShieldCheck className="w-5 h-5" />
    </div>
  </div>

  <div className="bg-white p-4 rounded-xl border border-neutral-200 shadow-2xs flex items-center justify-between">
    <div>
      <span className="text-[10px] text-neutral-400 font-bold uppercase tracking-wider block">
        Registered Students
      </span>

      <span className="text-xl font-black text-neutral-800 mt-1 block">
        {stats.totalUsers}
        <span className="text-xs text-neutral-400 font-normal">
          {" "}Enrolled
        </span>
      </span>
    </div>

    <div className="p-2.5 rounded-lg bg-neutral-100 text-neutral-600 shrink-0">
      <Users className="w-5 h-5" />
    </div>
  </div>

</div>
























      {/* Tabs navigation */}
      <div className="flex justify-between items-center bg-white p-4 rounded-xl border border-neutral-200 shadow-xs flex-col sm:flex-row gap-4">
        <div className="flex gap-1 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
          <button
            onClick={() => setActiveTab('listings')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${activeTab === 'listings' ? 'bg-neutral-900 text-white shadow-xs' : 'text-neutral-500 hover:text-neutral-700 hover:bg-neutral-50'}`}
          >
            Moderate Listings ({products.length})
          </button>
          <button
            onClick={() => setActiveTab('reports')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${activeTab === 'reports' ? 'bg-neutral-900 text-white shadow-xs' : 'text-neutral-500 hover:text-neutral-700 hover:bg-neutral-50'}`}
          >
            Flagged Reports ({reports.filter(r => r.status === 'pending').length})
          </button>
          <button
            onClick={() => setActiveTab('users')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${activeTab === 'users' ? 'bg-neutral-900 text-white shadow-xs' : 'text-neutral-500 hover:text-neutral-700 hover:bg-neutral-50'}`}
          >
            Student Directory ({dbUsers.length})
          </button>
          <button
            onClick={() => setActiveTab('stats')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${activeTab === 'stats' ? 'bg-neutral-900 text-white shadow-xs' : 'text-neutral-500 hover:text-neutral-700 hover:bg-neutral-50'}`}
          >
            Category Metrics
          </button>
        </div>

        {/* Generate Report triggers printable summary modal */}
        <button
          onClick={() => setShowPrintReport(true)}
          className="bg-neutral-100 hover:bg-neutral-200 text-neutral-700 border border-neutral-200 px-4 py-2 rounded-xl text-xs font-semibold transition-colors flex items-center gap-1.5 shrink-0"
          id="admin-generate-report-btn"
        >
          <FileText className="w-4 h-4 text-neutral-500" />
          Generate Platform Report
        </button>
      </div>

      {/* Moderate Listings Pane */}
      {activeTab === 'listings' && (
        <div className="bg-white rounded-xl border border-neutral-200 shadow-xs overflow-hidden" id="admin-listings-manager">
          <div className="px-5 py-4 border-b border-neutral-100 bg-neutral-50 flex justify-between items-center">
            <div>
              <h3 className="font-extrabold text-neutral-800 text-xs uppercase tracking-wider">Campus Catalog Review</h3>
              <p className="text-[10px] text-neutral-400 mt-0.5">Approve, flag, or completely take down inappropriate product offerings.</p>
            </div>
            <span className="text-[10px] font-bold bg-neutral-200 text-neutral-700 px-2.5 py-1 rounded-full uppercase">
              {products.length} Products
            </span>
          </div>

          <div className="p-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {products.map(product => (
                <div key={product.id} className="border border-neutral-200 rounded-xl overflow-hidden relative bg-white shadow-2xs">
                  
                  {/* Banner inside card showing flag if flagged */}
                  {product.status === 'flagged' && (
                    <div className="absolute top-2 right-2 z-10 bg-red-600 text-white text-[9px] font-bold px-2 py-0.5 rounded shadow-xs flex items-center gap-1">
                      <ShieldAlert className="w-3 h-3 animate-pulse" />
                      FLAGGED
                    </div>
                  )}

                  <img 
                    src={product.imageUrl} 
                    alt={product.title} 
                    className="w-full h-32 object-cover border-b border-neutral-100" 
                    referrerPolicy="no-referrer"
                  />
                  <div className="p-4 space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-[9px] text-neutral-400 uppercase tracking-wider font-semibold">{product.category}</span>
                      <strong className="text-indigo-700 font-bold text-xs font-mono">KSh {product.price.toLocaleString()}</strong>
                    </div>
                    <h4 className="font-bold text-neutral-800 text-xs truncate">{product.title}</h4>
                    <p className="text-[10px] text-neutral-400 line-clamp-1">Seller: {product.sellerName} | pickup: {product.location}</p>
                    
                    <div className="pt-2 border-t border-neutral-100 flex gap-2">
                      {product.status === 'flagged' ? (
                        <>
                          <button
                            onClick={() => onAdminActionOnProduct(product.id, 'approve')}
                            className="flex-1 py-1 bg-indigo-50 hover:bg-indigo-100 text-indigo-700 text-[10px] font-bold rounded-lg transition-colors flex items-center justify-center gap-0.5"
                            id={`approve-listing-${product.id}`}
                          >
                            <Check className="w-3.5 h-3.5" />
                            Clear Flag
                          </button>
                          <button
                            onClick={() => {
                              if(confirm(`Are you sure you want to permanently take down and delete the listing "${product.title}"?`)) {
                                onAdminActionOnProduct(product.id, 'delete');
                              }
                            }}
                            className="flex-1 py-1 bg-red-50 hover:bg-red-100 text-red-700 text-[10px] font-bold rounded-lg transition-colors flex items-center justify-center gap-0.5"
                            id={`takedown-listing-${product.id}`}
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                            Take Down
                          </button>
                        </>
                      ) : (
                        <button
                          onClick={() => onAdminActionOnProduct(product.id, 'flag')}
                          className="w-full py-1 bg-neutral-50 hover:bg-red-50 hover:text-red-700 text-neutral-500 text-[10px] font-bold rounded-lg transition-colors flex items-center justify-center gap-1"
                          id={`flag-listing-${product.id}`}
                        >
                          <ShieldAlert className="w-3.5 h-3.5" />
                          Flag/Review listing
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Flagged Reports Tab */}
      {activeTab === 'reports' && (
        <div className="bg-white rounded-xl border border-neutral-200 shadow-xs overflow-hidden" id="admin-reports-manager">
          <div className="px-5 py-4 border-b border-neutral-100 bg-neutral-50">
            <h3 className="font-extrabold text-neutral-800 text-xs uppercase tracking-wider">Academic Commerce Flag Logs</h3>
            <p className="text-[10px] text-neutral-400 mt-0.5">Review items flagged by student peers or dorm housing inspectors.</p>
          </div>

          <div className="divide-y divide-neutral-100">
            {reports.length === 0 ? (
              <div className="p-12 text-center text-neutral-400 space-y-2">
                <span className="text-3xl block">🛡️</span>
                <p className="text-xs">No pending safety or integrity reports.</p>
              </div>
            ) : (
              reports.map(report => (
                <div key={report.id} className="p-5 flex flex-col md:flex-row justify-between gap-4 items-start" id={`report-item-${report.id}`}>
                  <div className="space-y-1.5 max-w-xl">
                    <div className="flex items-center gap-2">
                      <span className="text-[9px] font-bold text-neutral-400 uppercase font-mono">Report ID: {report.id}</span>
                      <span className={`px-2 py-0.5 text-[8px] font-bold rounded-full uppercase tracking-wider ${report.status === 'pending' ? 'bg-amber-100 text-amber-800' : 'bg-emerald-100 text-emerald-800'}`}>
                        {report.status}
                      </span>
                    </div>

                    <h4 className="font-extrabold text-neutral-800 text-xs leading-snug">
                      Flagged: <span className="text-neutral-600">{report.type === 'product' ? 'Product listing' : 'User profile'}</span> "{report.targetName}"
                    </h4>

                    <p className="text-xs text-neutral-500 bg-neutral-50 p-3 rounded-lg border border-neutral-100 italic">
                      "Reason: {report.reason}"
                    </p>

                    <div className="text-[10px] text-neutral-400 font-mono">
                      Reported by: <strong className="text-neutral-500">{report.reporterName}</strong> | Date: {new Date(report.date).toLocaleDateString()}
                    </div>
                  </div>

                  {report.status === 'pending' && (
                    <div className="flex gap-2 shrink-0 self-end md:self-start">
                      <button
                        onClick={() => onResolveReport(report.id, 'dismiss')}
                        className="px-3.5 py-1.5 bg-neutral-100 hover:bg-neutral-200 text-neutral-700 text-xs font-semibold rounded-lg transition-colors flex items-center gap-1"
                      >
                        Dismiss Report
                      </button>
                      <button
                        onClick={() => onResolveReport(report.id, 'resolved')}
                        className="px-3.5 py-1.5 bg-red-600 hover:bg-red-700 text-white text-xs font-semibold rounded-lg transition-all flex items-center gap-1"
                      >
                        Enforce Action
                      </button>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Student Directory Panel */}
      {activeTab === 'users' && (
        <div className="bg-white rounded-xl border border-neutral-200 shadow-xs overflow-hidden" id="admin-users-manager">
          <div className="px-5 py-4 border-b border-neutral-100 bg-neutral-50 flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div>
              <h3 className="font-extrabold text-neutral-800 text-xs uppercase tracking-wider">Registered Student Roster</h3>
              <p className="text-[10px] text-neutral-400 mt-0.5">View enrolled students and toggle account permissions to prevent spam/scams.</p>
            </div>
            
            <div className="relative shrink-0">
              <input
                type="text"
                placeholder="Search students or role..."
                value={userSearchQuery}
                onChange={(e) => setUserSearchQuery(e.target.value)}
                className="pl-8 pr-3 py-1.5 bg-white border border-neutral-200 rounded-lg text-xs focus:outline-hidden focus:ring-1 focus:ring-indigo-500 w-full sm:w-48 font-semibold"
              />
              <Search className="w-3.5 h-3.5 text-neutral-400 absolute left-2.5 top-2.5" />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs border-collapse">
              <thead>
                <tr className="bg-neutral-100/50 text-neutral-500 font-bold border-b border-neutral-100 uppercase tracking-wider text-[10px]">
                  <th className="p-4">Student Name</th>
                  <th className="p-4">Enrollment Email</th>
                  <th className="p-4">Primary Role</th>
                  <th className="p-4">Campus Location</th>
                  <th className="p-4 text-center">Authorization Status</th>
                  <th className="p-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-50">
  {filteredUsers.map((user: any) => {
    const isSuspended = user.status === "Suspended";

    return (
      <tr key={user.id} className="hover:bg-neutral-50/50">
        <td className="p-4 flex items-center gap-2.5">
          <img
            src={user.avatar}
            alt={user.name}
            className="w-8 h-8 rounded-full object-cover border border-neutral-200 shrink-0"
            referrerPolicy="no-referrer"
          />

          <span className="font-bold text-neutral-800">
            {user.name}
          </span>
        </td>

        <td className="p-4 font-mono text-neutral-500">
          {user.email}
        </td>

        <td className="p-4">
          <span
            className={`px-2 py-0.5 rounded text-[9px] font-bold uppercase tracking-wide ${
              user.role === "admin"
                ? "bg-indigo-50 text-indigo-700 border border-indigo-100"
                : user.role === "seller"
                ? "bg-indigo-50/70 text-indigo-700 border border-indigo-100/40"
                : "bg-slate-100 text-slate-600"
            }`}
          >
            {user.role}
          </span>
        </td>

        <td className="p-4 text-neutral-500">
          {user.phone || "-"}
        </td>

        <td className="p-4 text-center">
          <span
            className={`px-2.5 py-0.5 rounded-full text-[9px] font-extrabold uppercase tracking-wider ${
              isSuspended
                ? "bg-red-50 text-red-600 border border-red-100"
                : "bg-indigo-50 text-indigo-700 border border-indigo-100/40"
            }`}
          >
            {user.status}
          </span>
        </td>

        <td className="p-4 text-right">
          {user.role !== "admin" && (
            <button
              onClick={() =>
                onAdminActionOnUser(
                  user.id,
                  isSuspended ? "activate" : "suspend"
                )
              }
              className={`p-1.5 rounded-lg border transition-colors ${
                isSuspended
                  ? "border-indigo-200 hover:bg-indigo-50 text-indigo-600"
                  : "border-red-200 hover:bg-red-50 text-red-500"
              }`}
              title={isSuspended ? "Restore Access" : "Suspend Account"}
            >
              {isSuspended ? (
                <UserCheck className="w-4 h-4" />
              ) : (
                <Ban className="w-4 h-4" />
              )}
            </button>
          )}
        </td>
      </tr>
    );
  })}
</tbody>
</table>
</div>
</div>
)}





      {/* Stats and category analytics */}
      {activeTab === 'stats' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6" id="admin-analytics-stats">
          
          {/* Category listings volume bar chart */}
          <div className="bg-white rounded-xl border border-neutral-200 p-5 shadow-xs">
            <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wider mb-4 flex items-center gap-1.5">
              <BarChart3 className="w-4 h-4 text-indigo-600" />
              Listing volume by category
            </h4>
            
            <div className="space-y-4">
              {categoryStats.map(stat => {
                const percentage = products.length > 0 ? (stat.count / products.length) * 100 : 0;
                return (
                  <div key={stat.name} className="space-y-1.5 text-xs">
                    <div className="flex justify-between items-center text-neutral-600">
                      <span className="font-semibold text-neutral-700">{stat.name}</span>
                      <span className="font-mono text-neutral-400">{stat.count} items (KSh {stat.totalVal.toLocaleString()})</span>
                    </div>
                    <div className="w-full bg-neutral-100 rounded-full h-2 overflow-hidden">
                      <div 
                        className="bg-indigo-600 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${Math.max(percentage, 3)}%` }}
                      ></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Guidelines on platform safety */}
          <div className="bg-white rounded-xl border border-neutral-200 p-5 shadow-xs space-y-4">
            <h4 className="font-bold text-slate-800 text-xs uppercase tracking-wider flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-indigo-600" />
              Administrator Quick Reference
            </h4>

            <div className="p-3.5 bg-indigo-50 text-indigo-950 border border-indigo-100/40 rounded-lg text-xs leading-relaxed">
              <strong>Campus Safety Protocol:</strong> St. Soko utilizes peer-escrow holds to prevent transaction fraud. Administrators are only called to mediate when a student buyer disputes a meetup or flags an inappropriate academic policy violation (such as homework cheat code keys).
            </div>

            <div className="space-y-3.5 text-xs">
              <div className="flex gap-3">
                <span className="font-bold text-neutral-700 shrink-0">1.</span>
                <p className="text-neutral-500 leading-normal">
                  <strong>Academic Integrity Enforcement:</strong> Audit materials containing exam cheat sheets, answers, or textbooks listed with restricted exam bank guidelines. Immediately delete flagged listings.
                </p>
              </div>
              <div className="flex gap-3">
                <span className="font-bold text-neutral-700 shrink-0">2.</span>
                <p className="text-neutral-500 leading-normal">
                  <strong>Student Ban Actions:</strong> Banning a student completely denies them the capability to upload listings, but maintains existing chats so active transactions can complete their safe meetup release cycle.
                </p>
              </div>
            </div>
          </div>

        </div>
      )}

      {/* Official Audit Report Printable Overlay Modal */}
      {showPrintReport && (
        <div className="fixed inset-0 bg-neutral-900/60 backdrop-blur-xs flex items-center justify-center z-50 p-4" id="admin-report-overlay">
          <div className="bg-white rounded-2xl shadow-xl max-w-2xl w-full p-8 border border-neutral-100 flex flex-col overflow-y-auto max-h-[90vh] space-y-6" id="admin-report-document">
            
            {/* Report Header */}
            <div className="border-b-2 border-neutral-800 pb-4 flex justify-between items-start">
              <div>
                <h2 className="text-2xl font-black text-neutral-900 tracking-tight">ST. SOKO CAMPUS AUDIT</h2>
                <p className="text-xs text-neutral-500 font-mono mt-1">Platform Activity Audit & Administrative Report</p>
              </div>
              <div className="text-right text-[10px] text-neutral-400 font-mono">
                <span>Date: {new Date().toLocaleDateString()}</span>
                <span className="block">Status: Official Release</span>
              </div>
            </div>


                        {/* Platform Metrics Table */}
            <div className="space-y-3">
              <h3 className="font-bold text-neutral-800 text-xs uppercase tracking-wider">1. Platform Commerce Summary</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 bg-neutral-50 rounded-xl border border-neutral-100">
                <div className="space-y-1">
                  <span className="text-[9px] text-neutral-400 font-bold uppercase block">Escrow hold volume</span>
                  <span className="text-base font-bold text-neutral-800 font-mono">KSh {Number(stats.totalSales).toLocaleString()}</span>
                </div>
                <div className="space-y-1">
                  <span className="text-[9px] text-neutral-400 font-bold uppercase block">Service fees</span>
                  <span className="text-base font-bold text-neutral-800 font-mono">KSh {(stats.completedOrders * 150).toLocaleString()}</span>
                </div>
                <div className="space-y-1">
                  <span className="text-[9px] text-neutral-400 font-bold uppercase block">Active products</span>
                  <span className="text-base font-bold text-neutral-800 font-mono">{stats.availableProducts}</span>
                </div>
                <div className="space-y-1">
                  <span className="text-[9px] text-neutral-400 font-bold uppercase block">Enrolled students</span>
                  <span className="text-base font-bold text-neutral-800 font-mono">{stats.totalUsers}</span>
                </div>
              </div>
            </div>

            {/* Category breakdown table */}
            <div className="space-y-3">
              <h3 className="font-bold text-neutral-800 text-xs uppercase tracking-wider">2. Category Volume breakdown</h3>
              <table className="w-full text-left text-[11px] border-collapse">
                <thead>
                  <tr className="border-b border-neutral-300 text-neutral-400 font-semibold uppercase text-[9px]">
                    <th className="py-2">Category Name</th>
                    <th className="py-2 text-center">Items Listed</th>
                    <th className="py-2 text-right">Value Volume</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-neutral-100">
                  {reportCategoryStats.map((stat: any) => (
                    <tr key={stat.CategoryName}>
                      <td className="py-2.5 font-medium text-neutral-700">{stat.CategoryName}</td>
                      <td className="py-2.5 text-center font-mono text-neutral-600">{stat.count}</td>
                      <td className="py-2.5 text-right font-mono font-semibold text-neutral-800">KSh {Number(stat.totalVal).toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

                        {/* Transactions audit logs */}
            <div className="space-y-3">
              <h3 className="font-bold text-neutral-800 text-xs uppercase tracking-wider">3. Transaction History Invoice Log</h3>
              {reportTransactions.length === 0 ? (
                <div className="text-center text-neutral-400 text-xs py-8">
                  No transactions recorded yet.
                </div>
              ) : (
                <table className="w-full text-left text-[10px] border-collapse">
                  <thead>
                    <tr className="border-b border-neutral-300 text-neutral-400 font-semibold uppercase text-[8px]">
                      <th className="py-1.5">Invoice ID</th>
                      <th className="py-1.5">Product Title</th>
                      <th className="py-1.5">Buyer</th>
                      <th className="py-1.5">Seller</th>
                      <th className="py-1.5 text-center">Status</th>
                      <th className="py-1.5 text-right">Amount</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-100 font-mono text-neutral-600">
                    {reportTransactions.map((tx: any) => (
                      <tr key={tx.id}>
                        <td className="py-2">{tx.id}</td>
                        <td className="py-2 font-sans truncate max-w-[120px]">{tx.productTitle}</td>
                        <td className="py-2 font-sans">{tx.buyerName}</td>
                        <td className="py-2 font-sans">{tx.sellerName}</td>
                        <td className="py-2 text-center">
                          <span className={`px-1.5 py-0.5 rounded text-[8px] font-bold uppercase ${tx.status === 'completed' ? 'bg-indigo-50 text-indigo-700' : 'bg-amber-50 text-amber-700'}`}>
                            {tx.status}
                          </span>
                        </td>
                        <td className="py-2 text-right font-semibold text-neutral-800 font-mono">KSh {tx.amount.toLocaleString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>


          
            {/* Endorsement and disclaimer */}
            <div className="border-t border-neutral-200 pt-5 text-center space-y-1 text-[10px] text-neutral-400 leading-normal">
              <p>St. Paul's Soko student marketplace operates in conformance with campus honor codes and student-to-student commerce safety directives.</p>
              <p className="font-mono">Verification Seal Check: SPU-LIMURU-CAMPUS-SOKO-TRUE</p>
            </div>

            {/* Buttons */}
            <div className="flex gap-2 pt-4">
              <button
                onClick={() => {
                  window.print();
                }}
                className="flex-1 py-2.5 bg-neutral-900 hover:bg-neutral-800 text-white font-semibold rounded-xl text-xs flex items-center justify-center gap-1.5 transition-colors"
                id="print-actual-btn"
              >
                Print Official Report
              </button>
              <button
                onClick={() => setShowPrintReport(false)}
                className="flex-1 py-2.5 bg-neutral-100 hover:bg-neutral-200 text-neutral-600 font-semibold rounded-xl text-xs transition-colors"
                id="close-print-btn"
              >
                Close Report Sandbox
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
