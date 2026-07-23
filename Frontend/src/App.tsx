import React, { useState, useEffect, useMemo } from 'react';
import { User, Product, Chat, Transaction, AdminReport } from './types';
import { 
  CATEGORIES, 
  LOCATIONS, 
  loadLocalState, 
  saveLocalState, 
  INITIAL_USERS, 
  INITIAL_PRODUCTS, 
  INITIAL_CHATS, 
  INITIAL_TRANSACTIONS, 
  INITIAL_REPORTS 
} from './data/mockData';

import { 
  ShoppingBag, 
  MessageSquare, 
  Plus, 
  Users, 
  ShieldCheck, 
  DollarSign, 
  LogOut, 
  MapPin, 
  User as UserIcon, 
  Wallet, 
  Star, 
  CheckCircle, 
  TrendingUp, 
  Sparkles, 
  Lock,
  ChevronRight,
  ShieldAlert,
  Sun,
  Moon,
  Eye,
  EyeOff,
  ArrowLeft,
  Mail,
  Key,
  Camera
} from 'lucide-react';

import CheckoutModal from './components/CheckoutModal';
import ProductDetailsModal from './components/ProductDetailsModal';
import MessageCenter from './components/MessageCenter';
import DashboardBuyer from './components/DashboardBuyer';
import DashboardSeller from './components/DashboardSeller';
import DashboardAdmin from './components/DashboardAdmin';
import ProfilePage from './components/ProfilePage';
import SokoAIChatbot from './components/SokoAIChatbot';
import SokoARStudio from './components/SokoARStudio';

import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

export default function App() {
  // --- Persistent Global States ---
  const [users, setUsers] = useState<User[]>(() => loadLocalState('users', INITIAL_USERS));
const [products, setProducts] = useState<Product[]>([]);
  const [chats, setChats] = useState<Chat[]>(() => loadLocalState('chats', INITIAL_CHATS));
  const [transactions, setTransactions] = useState<Transaction[]>([]); 
  const [reports, setReports] = useState<AdminReport[]>(() => loadLocalState('reports', INITIAL_REPORTS));
  const [suspendedUserIdsArray, setSuspendedUserIdsArray] = useState<string[]>(() => loadLocalState('suspended_users', []));
  const [unreadMessages, setUnreadMessages] = useState(0);
  const suspendedUserIds = useMemo(() => new Set(suspendedUserIdsArray), [suspendedUserIdsArray]);

  // Dark Mode State
  const [darkMode, setDarkMode] = useState<boolean>(() => loadLocalState('darkMode', false));

  // Current session user (initially null to require proper login/welcome screen)
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const savedUserId = localStorage.getItem('st_soko_current_user_id');
    const matched = users.find(u => u.id === savedUserId);
    return matched || null; // Force starting with the login page if not saved
  });



const loadProducts = async () => {
  try {
    const response = await fetch(
      "http://localhost/Soko/API/get_products.php"
    );

    const data = await response.json();

    if (!data.success) {
      console.log(data.message);
      return;
    }
const loadedProducts = data.products.map((p: any) => ({
  id: String(p.ProductID),
  sellerId: String(p.SellerID),
  sellerName: p.SellerName,

  // NEW
 sellerAvatar: p.SellerImage
  ? `http://localhost/Soko/${p.SellerImage}`
  : "https://ui-avatars.com/api/?name=" + encodeURIComponent(p.SellerName),


  title: p.ProductName,
  description: p.Description,
  price: Number(p.Price),
  category: p.CategoryName,
  location: p.Location || "Main Campus",
  condition: p.ProductCondition,
  stock: Number(p.Quantity),

  imageUrl: p.ImageURL
    ? `http://localhost/Soko/${p.ImageURL}`
    : "https://via.placeholder.com/300",

  status: p.Status.toLowerCase(),
  clicks: 0,
  createdAt: p.DatePosted,
  isApproved: true,
}));
// Debug output
console.log("========== PRODUCTS ==========");
console.log("Raw products from PHP:", data.products);

data.products.forEach((p: any) => {
  console.log(
    `Product: ${p.ProductName}`,
    "| ImageURL in DB:",
    p.ImageURL
  );
});

console.log("Mapped products:", loadedProducts);
loadedProducts.forEach((p: any) => {
  console.log("Seller avatar:", p.sellerAvatar);
});


setProducts(loadedProducts);


  } catch (err) {
    console.error(err);
  }
};


const loadUsers = async () => {
  try {
    const response = await fetch("http://localhost/Soko/API/get_users.php");
    const data = await response.json();

    if (!data.success) {
      console.log(data.message);
      return;
    }

    console.log("Users from database:", data.users);

    setUsers(data.users);

  } catch (err) {
    console.error(err);
  }
};

const loadUnreadMessages = async () => {
  if (!currentUser) return;

  try {
    const response = await fetch(
      `http://localhost/Soko/API/get_unread_count.php?userID=${currentUser.id}`
    );

    const data = await response.json();
      console.log("Unread API returned:", data);

    if (data.success) {
      setUnreadMessages(Number(data.count));
    }
  } catch (err) {
    console.error(err);
  }
};

useEffect(() => {
  loadUnreadMessages();
}, [currentUser]);















  useEffect(() => {
    console.log("Current User:", currentUser);
}, [currentUser]);

  // Active tab depends on role
  const [activeTab, setActiveTab] = useState<string>('market');

  // Interactive Modal controls
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [showCheckout, setShowCheckout] = useState(false);
  const [selectedChatId, setSelectedChatId] = useState<string | null>(null);

  // Authentication registration forms
  const [showAuthScreen, setShowAuthScreen] = useState(currentUser === null);
  const [authTab, setAuthTab] = useState<'login' | 'register' | 'forgot' | 'reset_code' | 'set_password'>('login');
  
  // Login Form credential states
  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  // Registration Form state
  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');
  const [regRole, setRegRole] = useState<'buyer' | 'seller'>('buyer');
  const [regLocation, setRegLocation] = useState(LOCATIONS[1]);
  const [regBio, setRegBio] = useState('');

  // Password Reset states
  const [forgotEmail, setForgotEmail] = useState('');
  const [simulationCode, setSimulationCode] = useState('');
  const [enteredResetCode, setEnteredResetCode] = useState('');
  const [newResetPassword, setNewResetPassword] = useState('');

  // Save states to localStorage on every update
  useEffect(() => {
    saveLocalState('users', users);
  }, [users]);

  // Dark Mode root hook
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    saveLocalState('darkMode', darkMode);
  }, [darkMode]);

useEffect(() => {
  loadProducts();
}, []);




















  useEffect(() => {
    saveLocalState('chats', chats);
  }, [chats]);


  useEffect(() => {
    saveLocalState('reports', reports);
  }, [reports]);

  useEffect(() => {
    saveLocalState('suspended_users', suspendedUserIdsArray);
  }, [suspendedUserIdsArray]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('st_soko_current_user_id', currentUser.id);
    } else {
      localStorage.removeItem('st_soko_current_user_id');
    }
  }, [currentUser]);










// useEffect(() => {

//   if (!currentUser) return;

//   if (currentUser.role !== "buyer") return;

//   const loadBuyerOrders = async () => {

//     try {

//       const response = await fetch(
//         `http://localhost/Soko/API/get_buyer_orders.php?buyerID=${currentUser.id}`
//       );

//       const data = await response.json();

//       if (!data.success) {
//         console.log(data.message);
//         return;
//       }
// const orders: Transaction[] = data.orders.map((order: any) => ({

//   id: String(order.OrderID),

//   productId: String(order.ProductID),

//   productTitle: order.ProductName,

//   buyerId: String(currentUser.id),

//   buyerName: currentUser.name,

//   sellerId: String(order.SellerID ?? ""),

//   sellerName: order.SellerName,

//   amount: Number(order.TotalAmount),

//   status: order.OrderStatus.toLowerCase() as "pending" | "completed" | "refunded",

//   timestamp: order.OrderDate,

//   paymentMethod: order.PaymentMethod,

//   deliveryCode: `SPU-${order.OrderID}`

// }));

//       setTransactions(orders);

//     } catch (err) {

//       console.error(err);

//     }

//   };

//   loadBuyerOrders();

// }, [currentUser]);



// MOVED OUTSIDE so it can be reused
const refreshBuyerOrders = async () => {
  if (!currentUser || currentUser.role !== "buyer") return;

  try {
    const response = await fetch(
      `http://localhost/Soko/API/get_buyer_orders.php?buyerID=${currentUser.id}`
    );
    const data = await response.json();
    if (!data.success) return;

    const orders: Transaction[] = data.orders.map((order: any) => ({
      id: String(order.OrderID),
      productId: String(order.ProductID),
      productTitle: order.ProductName,
      buyerId: String(currentUser.id),
      buyerName: currentUser.name,
      sellerId: String(order.SellerID ?? ""),
      sellerName: order.SellerName,
      amount: Number(order.TotalAmount),
      status: order.OrderStatus.toLowerCase() as "pending" | "completed" | "refunded",
      timestamp: order.OrderDate,
      paymentMethod: order.PaymentMethod,
      deliveryCode: `SPU-${order.OrderID}`
    }));

    setTransactions(orders);
  } catch (err) {
    console.error(err);
  }
};

// Call it when user logs in
useEffect(() => {
  if (currentUser?.role === "buyer") {
    refreshBuyerOrders();
  }
}, [currentUser]);










  // Map products for fast search lookups
  const productsMap = useMemo(() => {
    const map: Record<string, Product> = {};
    products.forEach(p => { map[p.id] = p; });
    return map;
  }, [products]);

  // --- Handlers & Controllers ---

  // Sandbox Switcher
  const handleSandboxRoleSwitch = (role: 'buyer' | 'seller' | 'admin') => {
    let matchedUser: User | undefined;
    if (role === 'seller') {
      matchedUser = users.find(u => u.id === 'u-1'); // Alex Mercer
    } else if (role === 'buyer') {
      matchedUser = users.find(u => u.id === 'u-3'); // Marcus Vance
    } else if (role === 'admin') {
      matchedUser = users.find(u => u.id === 'u-4'); // Emily Watson
    }

    if (matchedUser) {
      setCurrentUser(matchedUser);
      setShowAuthScreen(false);
      // Reset views
      if (role === 'admin') {
        setActiveTab('admin_dashboard');
      } else if (role === 'seller') {
        setActiveTab('seller_dashboard');
      } else {
        setActiveTab('market');
      }
      setSelectedChatId(null);
      setSelectedProduct(null);
      setShowCheckout(false);
    }
  };

  // Login handler
  const handleLoginUser = (user: User) => {
    if (suspendedUserIds.has(user.id)) {
      toast.error('This account has been suspended by campus administrators for safety policy violations.');
      return;
    }
    setCurrentUser(user);
    setShowAuthScreen(false);
    
    // Auto shift tab
    if (user.role === 'admin') {
      setActiveTab('admin_dashboard');
    } else if (user.role === 'seller') {
      setActiveTab('seller_dashboard');
    } else {
      setActiveTab('market');
    }
  };

  // Login with Email & Password
const handleLoginWithCredentials = async (e: React.FormEvent) => {
  e.preventDefault();

  if (!loginEmail.trim() || !loginPassword) {
    toast.warn("Please fill out both email and password fields.");
    return;
  }

  try {
    const response = await fetch("http://localhost/Soko/API/login.php", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email: loginEmail.trim(),
        password: loginPassword,
      }),
    });

    const data = await response.json();
    

    if (!data.success) {
      toast.error(data.message);
      return;
    }

    
setCurrentUser({
  id: String(data.user.id),
  name: data.user.name,
  email: data.user.email,
  role: data.user.role,

  avatar:
    data.user.avatar ||
    `https://ui-avatars.com/api/?name=${encodeURIComponent(data.user.name)}`,

  profileImage: data.user.profileImage || null,

  phone: data.user.phone || "",
  location: data.user.location || "",
  bio: data.user.bio || "",
  joinedDate: data.user.joinedDate || "",
  rating: data.user.rating,
  balance: data.user.balance,
});


















    setShowAuthScreen(false);

    toast.success(data.message);

    if (data.user.role === "seller") {
      setActiveTab("seller_dashboard");
    } else {
      setActiveTab("market");
    }

    toast.success(`Welcome back, ${data.user.name}!`);

  } catch (error) {
    console.error(error);
    toast.error("Unable to connect to the server.");
  }
};

// Register user with PHP backend
const handleRegisterUser = async (e: React.FormEvent) => {
  e.preventDefault();

  if (!regName.trim() || !regEmail.trim() || !regPassword) {
    toast.warn("Please fill in your name, email, and password.");
    return;
  }

  const isValidEmail = (email: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (!isValidEmail(regEmail.trim())) {
    toast.error("Please enter a valid email address.");
    return;
  }

  try {
    const response = await fetch("http://localhost/Soko/API/signup.php", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: regName.trim(),
        email: regEmail.trim(),
        password: regPassword,
        role: regRole,
        location: regLocation,
        bio: regBio.trim(),
      }),
    });


const data = await response.json();

if (!data.success) {
  toast.error(data.message);
  return;
}

// Registration successful
toast.success("🎉 Account registered successfully!");

// Clear the registration form
setRegName("");
setRegEmail("");
setRegPassword("");
setRegBio("");

// Optional: return to the login screen after 2 seconds
















  } catch (error) {
    console.error(error);
    toast.error("Unable to connect to the server.");
  }
};



  // Logout handler
  const handleLogout = () => {
    setCurrentUser(null);
    setShowAuthScreen(true);
    setAuthTab('login');
  };


// Add listing
const handleAddProduct = async (
  

  productData: Omit<
    Product,
    "id" | "sellerId" | "sellerName" | "clicks" | "createdAt" | "isApproved"
  >,
  imageFile: File | null
) => {
  if (!currentUser) {
    toast.error("Please log in first.");
    return;
  }

  // Convert category name to CategoryID
  const categoryMap: Record<string, number> = {
    "Textbooks & Study Materials": 1,
    "Electronics & Tech Accessories": 2,
    "Dorm & Home Essentials": 3,
    "Clothing & Fashion": 4,
    "Bikes & Transportation": 5,
    "Tutoring & Student Services": 6,
  };

  try {
   
const formData = new FormData();

formData.append("sellerID", String(currentUser.id));
formData.append("categoryID", String(categoryMap[productData.category]));
formData.append("productName", productData.title);
formData.append("description", productData.description);
formData.append("price", String(productData.price));
formData.append("quantity", String(productData.stock));
formData.append("productCondition", productData.condition);
formData.append("location", productData.location);

if (imageFile) {
  formData.append("image", imageFile);
}

const response = await fetch(
  "http://localhost/Soko/API/add_product.php",
  {
    method: "POST",
    body: formData,
  }
);

const data = await response.json();











    if (!data.success) {
  toast.error(data.message);
  return;
}

toast.success("Product posted successfully!");

await loadProducts();
 


    // Keep the product visible immediately
 

  } catch (error) {
    console.error(error);
    toast.error("Unable to connect to the server.");
  }
};











  // Edit listing
  const handleEditProduct = (updatedProduct: Product) => {
    setProducts(prev => prev.map(p => p.id === updatedProduct.id ? updatedProduct : p));
  };

  // Delete listing
   
// Delete listing
const handleDeleteProduct = async (productId: string) => {
  try {
    const response = await fetch(
      "http://localhost/Soko/API/delete_product.php",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          productID: Number(productId),
        }),
      }
    );

    const data = await response.json();

    if (!data.success) {
      toast.error(data.message);
      return;
    }

    toast.success("Product deleted successfully.");

    setProducts(prev =>
      prev.filter(p => p.id !== productId)
    );

    setChats(prev =>
      prev.filter(c => c.productId !== productId)
    );

  } catch (error) {
    console.error(error);
    toast.error("Unable to delete product.");
  }
};


























const handleStartChatFromProduct = (product: Product) => {
  if (!currentUser) {
    setShowAuthScreen(true);
    return;
  }

console.log(product);

const existingChat = chats.find(
  c =>
    c.productId === String(product.id) &&
    c.buyerId === String(currentUser.id) &&
    c.sellerId === String(product.sellerId)
);


const chatId =
  existingChat?.id ??
  `chat_${currentUser.id}_${product.sellerId}_${product.id}`;

if (!existingChat) {
  const newChat: Chat = {
    id: chatId,
    buyerId: String(currentUser.id),
    buyerName: currentUser.name,
    sellerId: String(product.sellerId),
    sellerName: product.sellerName,
    productId: String(product.id),
    productTitle: product.title,
    productPrice: product.price,
    productImage: product.imageUrl,
    lastUpdated: new Date().toISOString(),
    messages: [],
  };

  setChats(prev => [newChat, ...prev]);
}

setSelectedChatId(chatId);
setActiveTab("inbox");



};















const handleSendMessage = async (
  chatId: string,
  text: string,
  forcedSenderId?: string,
  forcedSenderName?: string
) => {
  if (!currentUser) return;

  const chat = chats.find(c => c.id === chatId);

  if (!chat) return;

  const senderId = forcedSenderId || currentUser.id;
  const senderName = forcedSenderName || currentUser.name;

  const receiverId =
    senderId === chat.buyerId
      ? chat.sellerId
      : chat.buyerId;


      console.log(chat);
console.log({
  
  senderID: senderId,
  receiverID: receiverId,
  productID: chat.productId,
  message: text,
});

console.log("Current Chat:", chat);

console.log("Sending message:", {
  senderID: senderId,
  receiverID: receiverId,
  productID: chat.productId,
  message: text,
});


  try {
    const response = await fetch(
      "http://localhost/Soko/API/send_message.php",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          senderID: senderId,
          receiverID: receiverId,
          productID: chat.productId,
          message: text,
        }),
      }
    );

    const data = await response.json();

    if (!data.success) {
      console.log(data);
      toast.error(data.message);
      return;
    }

    const newMessage = {
      id: `m-${Date.now()}`,
      senderId,
      senderName,
      text,
      timestamp: new Date().toISOString(),
    };

    setChats(prev =>
      prev.map(c =>
        c.id === chatId
          ? {
              ...c,
              messages: [...c.messages, newMessage],
              lastUpdated: new Date().toISOString(),
            }
          : c
      )
    );

  } catch (error) {
    console.error(error);
    toast.error("Unable to send message.");
  }
};

































  // Checkout launcher
  const handleBuyNowFromProduct = (product: Product) => {
    if (!currentUser) {
      setShowAuthScreen(true);
      return;
    }
    setSelectedProduct(product);
    setShowCheckout(true);
  };

  // Checkout complete processor
  const handlePaymentSuccess = (
  totalPaid: number,
  paymentMethod: string,
  deliveryCode: string,
  orderID: number
) => {
    if (!currentUser || !selectedProduct) return;

    // Deduct from buyer wallet if they used wallet
    if (paymentMethod.includes('Wallet')) {
      setCurrentUser(prev => {
        if (!prev) return null;
        return {
          ...prev,
          balance: (prev.balance || 0) - totalPaid
        };
      });
      // Sync list of users
      setUsers(prev => prev.map(u => u.id === currentUser.id ? { ...u, balance: (u.balance || 0) - totalPaid } : u));
    }

    // Generate Transaction Record
    const newTx: Transaction = {
      id: String(orderID),
      productId: selectedProduct.id,
      productTitle: selectedProduct.title,
      buyerId: currentUser.id,
      buyerName: currentUser.name,
      sellerId: selectedProduct.sellerId,
      sellerName: selectedProduct.sellerName,
      amount: selectedProduct.price,
      status: 'pending', // Pending escrow code release!
      timestamp: new Date().toISOString(),
      paymentMethod,
      deliveryCode
    };

    setTransactions(prev => [newTx, ...prev]);

    // Mark product as sold!
    setProducts(prev => prev.map(p => p.id === selectedProduct.id ? { ...p, status: 'sold' } : p));

    // Open chat inbox to notify seller of lock
    const chatId = `chat_${currentUser.id}_${selectedProduct.sellerId}_${selectedProduct.id}`;
    const exists = chats.find(c => c.id === chatId);

    const confirmationMsgText = `🛍️ SPU CAMPUS ORDER PLACED! I have placed an order for "${selectedProduct.title}" (Ref: ${deliveryCode}). Let's meet up at ${selectedProduct.location} for handover. Payment method: ${paymentMethod}.`;

    if (!exists) {
      const newChat: Chat = {
        id: chatId,
        buyerId: currentUser.id,
        buyerName: currentUser.name,
        sellerId: selectedProduct.sellerId,
        sellerName: selectedProduct.sellerName,
        productId: selectedProduct.id,
        productTitle: selectedProduct.title,
        productPrice: selectedProduct.price,
        productImage: selectedProduct.imageUrl,
        lastUpdated: new Date().toISOString(),
        messages: [
          {
            id: `m-system-pay`,
            senderId: currentUser.id,
            senderName: currentUser.name,
            text: confirmationMsgText,
            timestamp: new Date().toISOString()
          }
        ]
      };
      setChats(prev => [newChat, ...prev]);
    } else {
      handleSendMessage(chatId, confirmationMsgText);
    }

    setSelectedChatId(chatId);
    setSelectedProduct(null);
    setShowCheckout(false);
    setActiveTab('inbox');
  };

  // Flag/Report listings
  const handleReportProductListing = (product: Product, reason: string) => {
    if (!currentUser) return;
    const newReport: AdminReport = {
      id: `rep-${200 + reports.length + 1}`,
      type: 'product',
      targetId: product.id,
      targetName: product.title,
      reporterName: `${currentUser.name} (Student)`,
      reason,
      status: 'pending',
      date: new Date().toISOString()
    };

    setReports(prev => [newReport, ...prev]);

    // Flag the product in inventory too!
    setProducts(prev => prev.map(p => p.id === product.id ? { ...p, status: 'flagged' } : p));
  };

 const handleCompleteOrder = async (transactionId: string): Promise<boolean> => {

          console.log("Sending Order ID:", transactionId);

  try {

    const response = await fetch(
      "http://localhost/Soko/API/complete_order.php",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          orderID: Number(transactionId),
        }),
      }
    );

    const data = await response.json();

    if (!data.success) {
      toast.error(data.message);
      return false;
    }

    setTransactions(prev =>
      prev.map(t =>
        t.id === transactionId
          ? { ...t, status: "completed" }
          : t
      )
    );

    toast.success("Order completed successfully.");
    refreshBuyerOrders(); 

    return true;

  } catch (error) {

    console.error(error);

    toast.error("Unable to connect to the server.");

    return false;

  }
};

  // Admin: listings action
  const handleAdminActionOnProduct = (productId: string, action: 'approve' | 'flag' | 'delete') => {
    if (action === 'approve') {
      setProducts(prev => prev.map(p => p.id === productId ? { ...p, status: 'available' } : p));
    } else if (action === 'flag') {
      setProducts(prev => prev.map(p => p.id === productId ? { ...p, status: 'flagged' } : p));
    } else if (action === 'delete') {
      handleDeleteProduct(productId);
    }
  };

  // Admin: user actions

const handleAdminActionOnUser = async (
  userId: string,
  action: "suspend" | "activate"
) => {

  const status = action === "suspend" ? "Suspended" : "Active";

  try {

    const response = await fetch(
      "http://localhost/Soko/API/suspend_user.php",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userID: userId,
          status: status,
        }),
      }
    );

    const data = await response.json();

    if (!data.success) {
      toast.error(data.message);
      return;
    }

    if (action === "suspend") {

      setSuspendedUserIdsArray((prev) => [...prev, userId]);

      toast.success("User suspended successfully.");

      if (currentUser && String(currentUser.id) === String(userId)) {
        toast.error("Your account has been suspended.");
        handleLogout();
      }

    } else {

      setSuspendedUserIdsArray((prev) =>
        prev.filter((id) => id !== userId)
      );

      toast.success("User activated successfully.");

    }

  } catch (err) {

    console.error(err);
    toast.error("Unable to update user.");

  }

};














  
  // Admin: report resolution
  const handleResolveReport = (reportId: string, action: 'dismiss' | 'resolved') => {
    setReports(prev => prev.map(r => {
      if (r.id === reportId) {
        // Carry out actions
        if (action === 'resolved') {
          // Take down flagged target
          if (r.type === 'product') {
            handleDeleteProduct(r.targetId);
          } else {
            handleAdminActionOnUser(r.targetId, 'suspend');
          }
        } else {
          // Dismiss, so restore product to available
          if (r.type === 'product') {
            handleAdminActionOnProduct(r.targetId, 'approve');
          }
        }
        return { ...r, status: action === 'resolved' ? 'resolved' : 'dismissed' as any };
      }
      return r;
    }));
  };

  // Profile edits
  const handleUpdateProfile = (updatedData: Partial<User>) => {
    if (!currentUser) return;
    const updatedUser = { ...currentUser, ...updatedData };
    setCurrentUser(updatedUser);
    setUsers(prev => prev.map(u => u.id === currentUser.id ? updatedUser : u));
  };

  // Select a product to increment view metric before details open
  const handleSelectProduct = (product: Product) => {
    setProducts(prev => prev.map(p => p.id === product.id ? { ...p, clicks: p.clicks + 1 } : p));
    setSelectedProduct(product);
  };














const loadSellerProducts = async () => {
  if (!currentUser) return;

  try {
    const response = await fetch(
      "http://localhost/Soko/API/get_seller_products.php?sellerID=" + currentUser.id
    );

    const data = await response.json();

    if (!data.success) {
      toast.error(data.message);
      return;
    }








const loadedProducts = data.products.map((p: any) => ({




  

  id: String(p.ProductID),
  sellerId: String(p.SellerID),
  sellerName: p.SellerName,


    sellerAvatar: p.SellerImage 
        ? `http://localhost/Soko/${p.SellerImage.replace(/^\/+/, '')}` 
        : null,  

  title: p.ProductName,
  description: p.Description,
  price: Number(p.Price),
  stock: Number(p.Quantity),
  category: p.CategoryName,
  condition: p.ProductCondition,
  location: p.Location,

  imageUrl: p.ImageURL
    ? `http://localhost/Soko/${p.ImageURL}`
    : "https://via.placeholder.com/300",

  status: p.Status.toLowerCase(),
  clicks: 0,
  createdAt: p.DatePosted,
  isApproved: true
}));




 
    

    setProducts(loadedProducts);


  } catch (error) {
    console.error(error);
    toast.error("Unable to load your products.");
  }
};



















  // Render content based on active tab and authentication
  const renderTabContent = () => {
    if (showAuthScreen || !currentUser) {
      return renderAuthPanel();
    }

    switch (activeTab) {
      case 'market':
        return (
          <DashboardBuyer 
            products={products} 
            onSelectProduct={handleSelectProduct} 
          />
        );
      case 'inbox':
        return (
          <MessageCenter 
            chats={chats} 
            currentUserId={currentUser.id} 
            currentUserName={currentUser.name}
            onSendMessage={handleSendMessage}
            selectedChatId={selectedChatId}
            onSelectChat={setSelectedChatId}
            onTriggerEscrowFromChat={(prodId) => {
              const p = productsMap[prodId];
              if (p) handleBuyNowFromProduct(p);
            }}
            productsMap={productsMap}
            
  refreshUnreadMessages={loadUnreadMessages}
          />
        );
      case 'seller_dashboard':
        return (
          <DashboardSeller 
            products={products}
            transactions={transactions}
            currentUser={currentUser}
            onAddProduct={handleAddProduct}
            onEditProduct={handleEditProduct}
            onDeleteProduct={handleDeleteProduct}
            onCompleteOrder={handleCompleteOrder}
          />
        );
      case 'admin_dashboard':
        return (
          <DashboardAdmin 
            products={products}
            users={users}
            reports={reports}
            transactions={transactions}
            onAdminActionOnProduct={handleAdminActionOnProduct}
            onAdminActionOnUser={handleAdminActionOnUser}
            onResolveReport={handleResolveReport}
            suspendedUserIds={suspendedUserIds}
          />
        );
      case 'profile':
        return (
          <ProfilePage 
            currentUser={currentUser}
            onUpdateProfile={handleUpdateProfile}
            transactions={transactions}
          />
        );
      case 'ar_studio':
        return (
          <SokoARStudio />
        );
      default:
        return null;
    }
  };

  const renderAuthPanel = () => {
    // Helper to generate and simulate password reset email
    const handleTriggerForgotPassword = (e: React.FormEvent) => {
      e.preventDefault();
      if (!forgotEmail.trim()) {
        toast.warn('Please enter your email first.');
        return;
      }
      const isValidEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
      if (!isValidEmail(forgotEmail.trim())) {
        toast.error('Please enter a valid email address.');
        return;
      }

      const matched = users.some(u => u.email.toLowerCase() === forgotEmail.trim().toLowerCase());
      if (!matched) {
        toast.error('No registered student profile was found with this email address.');
        return;
      }

      // Generate simulation code
      const code = Math.floor(1000 + Math.random() * 9000).toString();
      setSimulationCode(code);
      setEnteredResetCode('');
      setAuthTab('reset_code');
      toast.info(`Simulation: A password reset security pin has been sent to ${forgotEmail}. Please copy the code from the Mailbox Simulator on your screen!`);
    };

    const handleVerifyResetCode = (e: React.FormEvent) => {
      e.preventDefault();
      if (enteredResetCode === simulationCode) {
        setAuthTab('set_password');
      } else {
        toast.error('Invalid security pin. Please check the Simulated Mailbox on your screen.');
      }
    };

    const handleSaveNewPassword = (e: React.FormEvent) => {
      e.preventDefault();
      if (!newResetPassword || newResetPassword.length < 4) {
        toast.error('Password must be at least 4 characters long.');
        return;
      }

      // Update password of the user
      setUsers(prev => prev.map(u => {
        if (u.email.toLowerCase() === forgotEmail.trim().toLowerCase()) {
          return { ...u, password: newResetPassword } as any;
        }
        return u;
      }));

      toast.success('Success! Your password has been updated. You can now log in with your new password.');
      setLoginEmail(forgotEmail);
      setLoginPassword(newResetPassword);
      setAuthTab('login');
      // Reset variables
      setForgotEmail('');
      setSimulationCode('');
      setNewResetPassword('');
    };


  

    return (
      <div className="min-h-[85vh] flex items-center justify-center p-4 md:p-8" id="auth-page-container">
        <div className="bg-white dark:bg-neutral-900 w-full max-w-5xl rounded-3xl border border-neutral-200 dark:border-neutral-800 shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-12" id="auth-card">
          
          {/* Left Column: Campus Aesthetic Banner */}
          <div className="lg:col-span-5 bg-neutral-950 text-white p-8 md:p-12 flex flex-col justify-between relative overflow-hidden" id="auth-banner-panel">
            <div className="absolute inset-0 opacity-20 pointer-events-none">
              <div className="absolute -top-12 -left-12 w-48 h-48 rounded-full bg-emerald-500 blur-3xl"></div>
              <div className="absolute -bottom-12 -right-12 w-48 h-48 rounded-full bg-indigo-500 blur-3xl"></div>
            </div>
            
            <div className="space-y-6 relative z-10">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold text-lg shadow-md">
                  S
                </div>
                <div>
                  <h1 className="font-extrabold text-base tracking-tight leading-none text-emerald-400">ST. PAUL'S SOKO</h1>
                  <span className="text-[9px] uppercase tracking-wider font-mono text-neutral-400 mt-1 block">Limuru Campus Hub</span>
                </div>
              </div>

              <div className="space-y-3 pt-6">
                <h2 className="text-2xl font-black tracking-tight leading-tight">
                  The Official Student-to-Student Marketplace.
                </h2>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  St. Paul's Soko (SPU Soko) is a dedicated peer-to-peer trading portal built exclusively for the St. Paul's University community.
                </p>
              </div>
            </div>

            <div className="space-y-4 pt-12 relative z-10 border-t border-neutral-800/80 mt-8">
              <h4 className="text-[10px] font-bold uppercase text-emerald-400 tracking-wider">Campus Trading Features</h4>
              <ul className="space-y-2 text-xs text-neutral-300">
                <li className="flex items-center gap-2">
                  <span className="text-emerald-500">✔</span> Zero Middlemen, Student-to-Student
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-emerald-500">✔</span> Meetups at SPU spots (Annex, Quad, Library)
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-emerald-500">✔</span> Pay Cash or Safaricom M-Pesa Express
                </li>
                <li className="flex items-center gap-2">
                  <span className="text-emerald-500">✔</span> Verified student ratings & safety coordination
                </li>
              </ul>
            </div>

            <div className="text-[10px] text-neutral-500 pt-8 mt-auto relative z-10 font-mono">
              © 2026 St. Paul's Soko. All Rights Enrolled.
            </div>
          </div>

          {/* Right Column: Interactive Form Sections */}
          <div className="lg:col-span-7 p-6 md:p-10 flex flex-col justify-center space-y-6 bg-neutral-50/40 dark:bg-neutral-900/40" id="auth-forms-panel">
            
            {/* Header / Tab Switchers (Only on Login & Register tabs) */}
            {(authTab === 'login' || authTab === 'register') && (
              <div className="flex gap-1.5 p-1 bg-neutral-100 dark:bg-neutral-800/50 rounded-xl" id="auth-tab-switch">
                <button
                  onClick={() => setAuthTab('login')}
                  className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${authTab === 'login' ? 'bg-white dark:bg-neutral-800 text-neutral-800 dark:text-neutral-100 shadow-2xs' : 'text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-300'}`}
                >
                  <Lock className="w-3.5 h-3.5" />
                  Sign In
                </button>
                <button
                  onClick={() => setAuthTab('register')}
                  className={`flex-1 py-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer ${authTab === 'register' ? 'bg-white dark:bg-neutral-800 text-neutral-800 dark:text-neutral-100 shadow-2xs' : 'text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-300'}`}
                >
                  <Users className="w-3.5 h-3.5" />
                  Enlist / Sign Up
                </button>
              </div>
            )}

            {/* FORM: Sign In */}
            {authTab === 'login' && (
              <form onSubmit={handleLoginWithCredentials} className="space-y-4 animate-fade-in" id="login-form-pane">
                <div>
                  <h3 className="text-lg font-black text-neutral-800 dark:text-neutral-100 tracking-tight">Student Login</h3>
                  <p className="text-[10px] text-neutral-400 mt-0.5">Welcome back! Sign in with your registered student credentials.</p>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="block text-[10px] font-bold text-neutral-500 dark:text-neutral-400 mb-1 uppercase tracking-wider">Student Email Address</label>
                    <div className="relative">
                      <Mail className="absolute left-3 top-2.5 w-4 h-4 text-neutral-400" />
                      <input
                        type="email"
                        required
                        placeholder="e.g. alex@spu.ac.ke"
                        value={loginEmail}
                        onChange={(e) => setLoginEmail(e.target.value)}
                        className="w-full pl-9 pr-3 py-2 bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-lg text-xs font-medium text-neutral-800 dark:text-neutral-100 focus:outline-hidden focus:ring-1 focus:ring-emerald-500"
                      />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between items-center mb-1">
                      <label className="block text-[10px] font-bold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">Password</label>
                      <button
                        type="button"
                        onClick={() => setAuthTab('forgot')}
                        className="text-[10px] font-bold text-emerald-600 dark:text-emerald-400 hover:underline"
                      >
                        Forgot Password?
                      </button>
                    </div>
                    <div className="relative">
                      <Key className="absolute left-3 top-2.5 w-4 h-4 text-neutral-400" />
                      <input
                        type={showPassword ? "text" : "password"}
                        required
                        placeholder="Enter password"
                        value={loginPassword}
                        onChange={(e) => setLoginPassword(e.target.value)}
                        className="w-full pl-9 pr-9 py-2 bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-lg text-xs font-medium text-neutral-800 dark:text-neutral-100 focus:outline-hidden focus:ring-1 focus:ring-emerald-500"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-2.5 text-neutral-400 hover:text-neutral-600"
                      >
                        {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-neutral-900 hover:bg-neutral-800 dark:bg-emerald-600 dark:hover:bg-emerald-700 text-white py-2.5 rounded-xl text-xs font-bold transition-all shadow-md flex items-center justify-center gap-1 cursor-pointer"
                  id="login-submit-btn"
                >
                  <Lock className="w-4 h-4" />
                  Sign In to Marketplace
                </button>
              </form>
            )}

            {/* FORM: Registration */}
            {authTab === 'register' && (
              <form onSubmit={handleRegisterUser} className="space-y-4 animate-fade-in" id="register-form-pane">
                <div>
                  <h3 className="text-lg font-black text-neutral-800 dark:text-neutral-100 tracking-tight">Create Student Profile</h3>
                  <p className="text-[10px] text-neutral-400 mt-0.5">Enlist to start trading with St. Paul's students. Supports any email address!</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-[10px] font-bold text-neutral-500 dark:text-neutral-400 mb-1 uppercase tracking-wider">Full Student Name *</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Liam Sterling"
                      value={regName}
                      onChange={(e) => setRegName(e.target.value)}
                      className="w-full px-3 py-2 bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-lg text-xs font-medium text-neutral-800 dark:text-neutral-100 focus:outline-hidden focus:ring-1 focus:ring-emerald-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-neutral-500 dark:text-neutral-400 mb-1 uppercase tracking-wider">Email Address (Any Domain) *</label>
                    <input
                      type="email"
                      required
                      placeholder="e.g. liam@gmail.com"
                      value={regEmail}
                      onChange={(e) => setRegEmail(e.target.value)}
                      className="w-full px-3 py-2 bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-lg text-xs font-medium text-neutral-800 dark:text-neutral-100 focus:outline-hidden focus:ring-1 focus:ring-emerald-500 font-mono"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label className="block text-[10px] font-bold text-neutral-500 dark:text-neutral-400 mb-1 uppercase tracking-wider">Set Password *</label>
                    <input
                      type="password"
                      required
                      placeholder="Minimum 4 characters"
                      value={regPassword}
                      onChange={(e) => setRegPassword(e.target.value)}
                      className="w-full px-3 py-2 bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-lg text-xs font-medium text-neutral-800 dark:text-neutral-100 focus:outline-hidden focus:ring-1 focus:ring-emerald-500"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-neutral-500 dark:text-neutral-400 mb-1 uppercase tracking-wider">Campus Meetup Hub *</label>
                    <select
                      value={regLocation}
                      onChange={(e) => setRegLocation(e.target.value)}
                      className="w-full px-3 py-2 bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-lg text-xs font-semibold text-neutral-800 dark:text-neutral-100 focus:outline-hidden focus:ring-1 focus:ring-emerald-500"
                    >
                      {LOCATIONS.filter(l => l !== 'All Locations').map(loc => (
                        <option key={loc} value={loc}>{loc}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-neutral-500 dark:text-neutral-400 mb-1 uppercase tracking-wider">Primary Platform Role *</label>
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      type="button"
                      onClick={() => setRegRole('buyer')}
                      className={`py-1.5 rounded-lg font-bold text-xs border transition-all cursor-pointer ${regRole === 'buyer' ? 'bg-emerald-50 dark:bg-emerald-950 border-emerald-500 text-emerald-700 dark:text-emerald-400' : 'border-neutral-200 dark:border-neutral-800 text-neutral-500 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800'}`}
                    >
                      Student Buyer
                    </button>
                    <button
                      type="button"
                      onClick={() => setRegRole('seller')}
                      className={`py-1.5 rounded-lg font-bold text-xs border transition-all cursor-pointer ${regRole === 'seller' ? 'bg-emerald-50 dark:bg-emerald-950 border-emerald-500 text-emerald-700 dark:text-emerald-400' : 'border-neutral-200 dark:border-neutral-800 text-neutral-500 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800'}`}
                    >
                      Student Seller
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-neutral-500 dark:text-neutral-400 mb-1 uppercase tracking-wider">Student Bio (Optional)</label>
                  <textarea
                    rows={2}
                    placeholder="Describe what you trade, and your meeting availability..."
                    value={regBio}
                    onChange={(e) => setRegBio(e.target.value)}
                    className="w-full px-3 py-2 bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-lg text-xs font-medium text-neutral-800 dark:text-neutral-100 focus:outline-hidden focus:ring-1 focus:ring-emerald-500"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-2.5 rounded-xl text-xs font-bold transition-all shadow-md flex items-center justify-center gap-1 cursor-pointer"
                  id="submit-register-btn"
                >
                  <Users className="w-4 h-4" />
                  Enroll and Start Trading
                </button>
              </form>
            )}

            {/* FORM: Forgot Password Request */}
            {authTab === 'forgot' && (
              <form onSubmit={handleTriggerForgotPassword} className="space-y-4 animate-fade-in" id="forgot-form-pane">
                <button
                  type="button"
                  onClick={() => setAuthTab('login')}
                  className="inline-flex items-center gap-1 text-xs font-bold text-neutral-500 hover:text-neutral-700 dark:hover:text-neutral-300"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Back to Sign In
                </button>

                <div>
                  <h3 className="text-lg font-black text-neutral-800 dark:text-neutral-100 tracking-tight">Reset SPU Password</h3>
                  <p className="text-[10px] text-neutral-400 mt-0.5">Provide your registered email address below to generate a secure reset security pin.</p>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-neutral-500 dark:text-neutral-400 mb-1 uppercase tracking-wider">Registered Email Address</label>
                  <div className="relative">
                    <Mail className="absolute left-3 top-2.5 w-4 h-4 text-neutral-400" />
                    <input
                      type="email"
                      required
                      placeholder="alex@spu.ac.ke"
                      value={forgotEmail}
                      onChange={(e) => setForgotEmail(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-lg text-xs font-medium text-neutral-800 dark:text-neutral-100 focus:outline-hidden focus:ring-1 focus:ring-emerald-500"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-neutral-900 hover:bg-neutral-800 dark:bg-emerald-600 dark:hover:bg-emerald-700 text-white py-2.5 rounded-xl text-xs font-bold transition-all shadow-md flex items-center justify-center gap-1 cursor-pointer"
                  id="forgot-submit-btn"
                >
                  Generate SPU Verification Code
                </button>
              </form>
            )}

            {/* FORM: Reset Code Entry */}
            {authTab === 'reset_code' && (
              <form onSubmit={handleVerifyResetCode} className="space-y-4 animate-fade-in" id="reset-code-form-pane">
                <div>
                  <h3 className="text-lg font-black text-neutral-800 dark:text-neutral-100 tracking-tight">Enter Verification Code</h3>
                  <p className="text-[10px] text-neutral-400 mt-0.5">Please check the Simulated Mailbox at the bottom to find the 4-digit code sent to <strong className="text-neutral-800 dark:text-neutral-100">{forgotEmail}</strong>.</p>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-neutral-500 dark:text-neutral-400 mb-1 uppercase tracking-wider">4-Digit Security Code</label>
                  <input
                    type="text"
                    required
                    maxLength={4}
                    placeholder="e.g. 1234"
                    value={enteredResetCode}
                    onChange={(e) => setEnteredResetCode(e.target.value)}
                    className="w-full text-center tracking-widest text-lg font-bold px-3 py-2.5 bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-lg text-neutral-800 dark:text-neutral-100 focus:outline-hidden focus:ring-1 focus:ring-emerald-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-neutral-900 hover:bg-neutral-800 dark:bg-emerald-600 dark:hover:bg-emerald-700 text-white py-2.5 rounded-xl text-xs font-bold transition-all shadow-md cursor-pointer"
                >
                  Confirm Code & Proceed
                </button>
              </form>
            )}

            {/* FORM: Save New Password */}
            {authTab === 'set_password' && (
              <form onSubmit={handleSaveNewPassword} className="space-y-4 animate-fade-in" id="set-password-form-pane">
                <div>
                  <h3 className="text-lg font-black text-neutral-800 dark:text-neutral-100 tracking-tight">Configure New Password</h3>
                  <p className="text-[10px] text-neutral-400 mt-0.5">Enter a strong, secure new password for your St. Paul's Soko profile.</p>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-neutral-500 dark:text-neutral-400 mb-1 uppercase tracking-wider">New Password</label>
                  <input
                    type="password"
                    required
                    placeholder="Minimum 4 characters"
                    value={newResetPassword}
                    onChange={(e) => setNewResetPassword(e.target.value)}
                    className="w-full px-3 py-2 bg-white dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-lg text-xs font-medium text-neutral-800 dark:text-neutral-100 focus:outline-hidden focus:ring-1 focus:ring-emerald-500"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-2.5 rounded-xl text-xs font-bold transition-all shadow-md cursor-pointer"
                >
                  Save New Password & Log In
                </button>
              </form>
            )}

            {/* Simulated SPU Mailbox Box (Awesome Developer Experience!) */}
            {simulationCode && (
              <div className="bg-neutral-900 text-neutral-300 rounded-2xl border border-neutral-800 p-4 space-y-2.5 font-mono text-[10px] animate-pulse">
                <div className="flex justify-between items-center border-b border-neutral-800 pb-1.5">
                  <span className="text-emerald-400 font-bold">📬 SPU SIMULATED STUDENT MAILBOX</span>
                  <span className="text-[9px] text-neutral-500">Live Simulation API</span>
                </div>
                <div className="space-y-1">
                  <p><strong>From:</strong> security-ops@spu.ac.ke</p>
                  <p><strong>To:</strong> {forgotEmail}</p>
                  <p><strong>Subject:</strong> St. Paul's Soko Password Reset Pin</p>
                  <p className="pt-2 border-t border-neutral-800 text-emerald-400">
                    Your password reset security authorization pin is: <strong className="text-white text-xs bg-neutral-800 px-2 py-0.5 rounded border border-neutral-700">{simulationCode}</strong>
                  </p>
                </div>
              </div>
            )}

            
          </div>

        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-neutral-50 dark:bg-neutral-950 text-neutral-900 dark:text-neutral-100 flex flex-col font-sans transition-colors duration-200" id="st-soko-app">
      
      {/* Main Navigation Header */}
      <header className="bg-white dark:bg-neutral-900 border-b border-neutral-200 dark:border-neutral-800 shrink-0 sticky top-0 z-20 shadow-2xs transition-colors duration-200">
        <div className="max-w-7xl mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
          
          {/* Logo */}
          <button
            onClick={() => {
              if (currentUser) {
                setActiveTab(currentUser.role === 'admin' ? 'admin_dashboard' : 'market');
              }
            }}
            className="flex items-center gap-2 text-neutral-900 dark:text-neutral-100 text-base font-black tracking-tight"
            id="logo-home-btn"
          >
            <div className="w-8 h-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center font-bold text-sm shadow-xs">
              S
            </div>
            <span>St. Paul's Soko</span>
          </button>

          {/* Nav Tabs for Authed Users */}
          {currentUser && !showAuthScreen && (
            <nav className="hidden md:flex gap-1.5 font-bold text-xs" id="desktop-navbar">
              {currentUser.role !== 'admin' && (
                <>
                  <button
                    onClick={() => setActiveTab('market')}
                    className={`px-3.5 py-2 rounded-lg flex items-center gap-1.5 transition-colors ${activeTab === 'market' ? 'bg-indigo-50 dark:bg-emerald-950/40 text-indigo-800 dark:text-emerald-400' : 'text-neutral-500 hover:bg-neutral-50 dark:hover:bg-neutral-800 hover:text-neutral-800 dark:hover:text-neutral-100'}`}
                  >
                    <ShoppingBag className="w-4 h-4" />
                    Browse Products
                  </button>
                  <button
                    onClick={() => setActiveTab('ar_studio')}
                    className={`px-3.5 py-2 rounded-lg flex items-center gap-1.5 transition-colors ${activeTab === 'ar_studio' ? 'bg-indigo-50 dark:bg-emerald-950/40 text-indigo-800 dark:text-emerald-400' : 'text-neutral-500 hover:bg-neutral-50 dark:hover:bg-neutral-800 hover:text-neutral-800 dark:hover:text-neutral-100'}`}
                    id="nav-ar-studio"
                  >
                    <Camera className="w-4 h-4 text-emerald-500 animate-pulse" />
                    AR Dorm Studio
                  </button>
                </>
              )}

              {currentUser.role === 'seller' && (
                <button
                  onClick={() => setActiveTab('seller_dashboard')}
                  className={`px-3.5 py-2 rounded-lg flex items-center gap-1.5 transition-colors ${activeTab === 'seller_dashboard' ? 'bg-indigo-50 dark:bg-emerald-950/40 text-indigo-800 dark:text-emerald-400' : 'text-neutral-500 hover:bg-neutral-50 dark:hover:bg-neutral-800 hover:text-neutral-800 dark:hover:text-neutral-100'}`}
                  id="nav-seller-hub"
                >
                  <Plus className="w-4 h-4" />
                  My Seller Hub
                </button>
              )}

              {currentUser.role === 'admin' && (
                <button
                  onClick={() => setActiveTab('admin_dashboard')}
                  className={`px-3.5 py-2 rounded-lg flex items-center gap-1.5 transition-colors ${activeTab === 'admin_dashboard' ? 'bg-indigo-50 dark:bg-emerald-950/40 text-indigo-800 dark:text-emerald-400' : 'text-neutral-500 hover:bg-neutral-50 dark:hover:bg-neutral-800 hover:text-neutral-800 dark:hover:text-neutral-100'}`}
                  id="nav-admin-hub"
                >
                  <ShieldCheck className="w-4 h-4" />
                  Campus Coordinator Hub
                </button>
              )}

              <button
                onClick={() => {
                  setActiveTab('inbox');
                  setSelectedChatId(null);
                }}
                className={`px-3.5 py-2 rounded-lg flex items-center gap-1.5 transition-colors relative ${activeTab === 'inbox' ? 'bg-indigo-50 dark:bg-emerald-950/40 text-indigo-800 dark:text-emerald-400' : 'text-neutral-500 hover:bg-neutral-50 dark:hover:bg-neutral-800 hover:text-neutral-800 dark:hover:text-neutral-100'}`}
                id="nav-inbox"
              >
                <MessageSquare className="w-4 h-4" />
                Inbox
                {unreadMessages > 0 && (
  <span className="w-2 h-2 bg-rose-600 rounded-full absolute top-1 right-1"></span>
)}
                
              </button>

              <button
              
  onClick={() => {
    setActiveTab('profile');
    refreshBuyerOrders();
  }}
                className={`px-3.5 py-2 rounded-lg flex items-center gap-1.5 transition-colors ${activeTab === 'profile' ? 'bg-indigo-50 dark:bg-emerald-950/40 text-indigo-800 dark:text-emerald-400' : 'text-neutral-500 hover:bg-neutral-50 dark:hover:bg-neutral-800 hover:text-neutral-800 dark:hover:text-neutral-100'}`}
                id="nav-profile"
              >
                <UserIcon className="w-4 h-4" />
                Settings & Profile
              </button>
            </nav>
          )}

          {/* User Session Profile Mini-Badge */}
          <div className="flex items-center gap-3">
            {/* Dark Mode Toggle */}
            <button
              onClick={() => {
                const nextMode = !darkMode;
                setDarkMode(nextMode);
                saveLocalState('darkMode', nextMode);
              }}
              className="p-2 rounded-xl border border-neutral-200 dark:border-neutral-800 text-neutral-500 hover:text-neutral-800 dark:text-neutral-400 dark:hover:text-neutral-100 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors cursor-pointer"
              title="Toggle Theme"
              id="theme-toggle-btn"
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-600" />}
            </button>

            {currentUser && !showAuthScreen ? (
              <div className="flex items-center gap-3 bg-neutral-50 dark:bg-neutral-800 border border-neutral-200/80 dark:border-neutral-700 p-1.5 pr-3.5 rounded-full shrink-0">
               


               
<img
  src={
    currentUser.profileImage
      ? `http://localhost/Soko/${currentUser.profileImage}`
      : `https://ui-avatars.com/api/?name=${encodeURIComponent(currentUser.name)}`
  }
  alt={currentUser.name}
  className="w-7 h-7 rounded-full object-cover border border-neutral-300 dark:border-neutral-600"
  referrerPolicy="no-referrer"
/>








                <div className="hidden sm:block text-left text-[11px] font-bold text-neutral-800 dark:text-neutral-200">
                  <span className="block truncate max-w-[100px] leading-none">{currentUser.name}</span>
                  <span className="text-[9px] text-emerald-600 dark:text-emerald-400 font-mono mt-0.5 block leading-none">
                    {currentUser.role.toUpperCase()} • {currentUser.location}
                  </span>
                </div>
                
                <button
                  onClick={handleLogout}
                  className="p-1 text-neutral-400 hover:text-red-500 transition-colors cursor-pointer"
                  title="Sign Out"
                  id="nav-logout-btn"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <button
                onClick={() => { setShowAuthScreen(true); setAuthTab('login'); }}
                className="bg-neutral-900 hover:bg-neutral-800 dark:bg-emerald-600 dark:hover:bg-emerald-700 text-white px-4 py-2 rounded-xl text-xs font-semibold transition-colors shadow-xs cursor-pointer"
                id="nav-login-trigger"
              >
                Enroll / Sign In
              </button>
            )}
          </div>

        </div>
      </header>

      {/* Mobile Sticky Navigation (adaptable bottom tab bar) */}
      {currentUser && !showAuthScreen && (
        <nav className="md:hidden fixed bottom-0 inset-x-0 bg-white dark:bg-neutral-900 border-t border-neutral-200 dark:border-neutral-800 h-16 grid grid-cols-4 items-center justify-center font-bold text-[10px] text-center z-20 shadow-md transition-colors" id="mobile-navbar">
          <button
            onClick={() => setActiveTab(currentUser.role === 'admin' ? 'admin_dashboard' : 'market')}
            className={`flex flex-col items-center justify-center h-full gap-1 transition-colors ${activeTab === 'market' || activeTab === 'admin_dashboard' ? 'text-indigo-700 dark:text-emerald-400' : 'text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200'}`}
          >
            {currentUser.role === 'admin' ? (
              <>
                <ShieldCheck className="w-5 h-5" />
                <span>Admin Hub</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-5 h-5" />
                <span>Browse</span>
              </>
            )}
          </button>

          {currentUser.role === 'seller' ? (
            <button
              onClick={() => setActiveTab('seller_dashboard')}
              className={`flex flex-col items-center justify-center h-full gap-1 transition-colors ${activeTab === 'seller_dashboard' ? 'text-indigo-700 dark:text-emerald-400' : 'text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200'}`}
              id="mobile-seller-hub"
            >
              <Plus className="w-5 h-5" />
              <span>Seller Hub</span>
            </button>
          ) : (
            <div className="flex items-center justify-center h-full text-neutral-300 dark:text-neutral-700 font-normal">
              —
            </div>
          )}

          <button
            onClick={() => {
              setActiveTab('inbox');
              setSelectedChatId(null);
            }}
            className={`flex flex-col items-center justify-center h-full gap-1 transition-colors relative ${activeTab === 'inbox' ? 'text-indigo-700 dark:text-emerald-400' : 'text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200'}`}
            id="mobile-inbox"
          >
            <MessageSquare className="w-5 h-5" />
            <span>Inbox</span>
            {unreadMessages > 0 && (
  <span className="absolute -top-1 right-4 bg-rose-600 text-white text-[10px] font-bold rounded-full min-w-[18px] h-[18px] flex items-center justify-center px-1">
    {unreadMessages}
  </span>
)}



   
          </button>

          <button
            onClick={() => setActiveTab('profile')}
            className={`flex flex-col items-center justify-center h-full gap-1 transition-colors ${activeTab === 'profile' ? 'text-indigo-700 dark:text-emerald-400' : 'text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-200'}`}
            id="mobile-profile"
          >
            <UserIcon className="w-5 h-5" />
            <span>Profile</span>
          </button>
        </nav>
      )}

      {/* Main Content Area Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 md:px-6 py-6 pb-24 md:pb-8">
        {renderTabContent()}
      </main>

      {/* Global Details Modal Overlay */}
      {selectedProduct && (
        <ProductDetailsModal
          product={selectedProduct}
          currentUser={currentUser || users[0]}
          onClose={() => setSelectedProduct(null)}
          onStartChat={handleStartChatFromProduct}
          onBuyNow={handleBuyNowFromProduct}
          onReportListing={handleReportProductListing}
        />
      )}

      {/* Global Checkout Payments Modal Overlay */}
      {showCheckout && selectedProduct && currentUser && (
        <CheckoutModal
          product={selectedProduct}
          buyer={currentUser}
          onClose={() => setShowCheckout(false)}
          onPaymentSuccess={handlePaymentSuccess}
        />
      )}

      {/* Soko AI Chatbot Floating Trigger (Authed users only) */}
      {currentUser && !showAuthScreen && (
        <SokoAIChatbot 
          products={products}
          onSelectProduct={handleSelectProduct}
          currentUserRole={currentUser.role}
        />
      )}

      {/* React Toastify Container */}
      <ToastContainer position="bottom-right" autoClose={4000} theme={darkMode ? 'dark' : 'light'} aria-label="Notification alerts" />

    </div>
  );
}
