import React, { useState, useEffect, useRef } from 'react';
import { Chat, Message, User } from '../types';
import { Send, MapPin, Tag, ShoppingBag, ShieldCheck, ArrowLeft, MessageSquarePlus } from 'lucide-react';


interface MessageCenterProps {
  chats: Chat[];
  currentUserId: string;
  currentUserName: string;
  onSendMessage: (
    chatId: string,
    text: string,
    forcedSenderId?: string,
    forcedSenderName?: string
  ) => void;

  selectedChatId: string | null;
  onSelectChat: (chatId: string | null) => void;
  onTriggerEscrowFromChat: (productId: string) => void;
  productsMap: Record<string, any>;

  // NEW
  refreshUnreadMessages: () => void;
}


export default function MessageCenter({
  chats,
  currentUserId,
  currentUserName,
  onSendMessage,
  selectedChatId,
  onSelectChat,
  onTriggerEscrowFromChat,
  productsMap,
  refreshUnreadMessages
}: MessageCenterProps) {
  const [inputText, setInputText] = useState('');
const messagesEndRef = useRef<HTMLDivElement | null>(null);

// Only show chats that belong to the logged-in user
const myChats = chats.filter(
  chat =>
    chat.buyerId === String(currentUserId) ||
    chat.sellerId === String(currentUserId)
);

const activeChat = myChats.find(c => c.id === selectedChatId);

console.log("All chats:", chats);
console.log("My chats:", myChats);
console.log("Selected Chat ID:", selectedChatId);
console.log("Active Chat:", activeChat);




  // Scroll to bottom of chat
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [activeChat?.messages.length, selectedChatId]);
const handleSend = (e: React.FormEvent) => {
  e.preventDefault();

  if (!inputText.trim() || !selectedChatId) return;

  onSendMessage(selectedChatId, inputText.trim());

  setInputText("");
};

  return (
    <div className="bg-white dark:bg-neutral-900 rounded-2xl border border-neutral-200 dark:border-neutral-800 overflow-hidden shadow-xs flex h-[70vh]" id="message-center">
      
      {/* Sidebar - Chat list */}
      <div className={`w-full md:w-80 border-r border-neutral-100 dark:border-neutral-800 flex flex-col ${selectedChatId ? 'hidden md:flex' : 'flex'}`}>
        <div className="p-4 border-b border-neutral-100 dark:border-neutral-800 bg-neutral-50 dark:bg-neutral-900/50 shrink-0">
          <h3 className="font-extrabold text-neutral-800 dark:text-neutral-100 text-sm tracking-tight flex items-center gap-2">
            <MessageSquarePlus className="w-4 h-4 text-indigo-600 dark:text-emerald-400" />
            Student Trade Inbox
          </h3>
          <p className="text-[10px] text-neutral-400 mt-1">Chat locally with campus buyers & sellers.</p>
        </div>
 
        {/* List of Chats */}
        <div className="flex-1 overflow-y-auto divide-y divide-neutral-50 dark:divide-neutral-800/40">
          {myChats.length === 0 ? (
            <div className="p-6 text-center text-neutral-400 space-y-2 mt-12">
              <span className="text-3xl">📥</span>
              <p className="text-xs">No active trade chats.</p>
              <p className="text-[10px] text-neutral-400 dark:text-neutral-500 leading-normal px-4">Browse listings as a buyer and click "Message Student Seller" to initiate a trade negotiation!</p>
            </div>
          ) : (
            myChats.map((chat) => {
              const otherPartyName = chat.buyerId === currentUserId ? chat.sellerName : chat.buyerName;
              const isBuyer = chat.buyerId === currentUserId;
              const lastMessage = chat.messages[chat.messages.length - 1];
              const isSelected = chat.id === selectedChatId;
 
              return (
                <button
                  key={chat.id}
                  
                  onClick={async () => {

  onSelectChat(chat.id);

  // const senderId =
  //   chat.buyerId === currentUserId
  //     ? chat.sellerId
  //     : chat.buyerId;
            const senderId =
  chat.buyerId === currentUserId
    ? chat.sellerId
    : chat.buyerId;

console.log("Current User:", currentUserId);
console.log("Sender ID:", senderId);
console.log("Buyer ID:", chat.buyerId);
console.log("Seller ID:", chat.sellerId);






  try {

    // await fetch(
    //   "http://localhost/Soko/API/mark_messages_read.php",
    //   {
    //     method: "POST",
    //     headers: {
    //       "Content-Type": "application/json",
    //     },
    //     body: JSON.stringify({
    //       receiverID: currentUserId,
    //       senderID: senderId,
    //     }),
    //   }
    // );

    // refreshUnreadMessages();


const response = await fetch(
  "http://localhost/Soko/API/mark_messages_read.php",
  {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      receiverID: currentUserId,
      senderID: senderId,
    }),
  }
);

const result = await response.json();

console.log(result);

if (result.success) {
  await refreshUnreadMessages();
}















  } catch (err) {
    console.error(err);
  }

}}


                  className={`w-full text-left p-4 hover:bg-neutral-50 dark:hover:bg-neutral-800/40 transition-colors flex gap-3 items-start relative ${isSelected ? 'bg-indigo-50/40 dark:bg-indigo-950/10 hover:bg-indigo-50/40 dark:hover:bg-indigo-950/10 border-l-4 border-indigo-600 dark:border-emerald-500 pl-3' : ''}`}
                  id={`chat-item-${chat.id}`}
                >
                  {/* Product small thumbnail */}
                  <img 
                    src={chat.productImage} 
                    alt={chat.productTitle} 
                    className="w-10 h-10 rounded-lg object-cover border border-neutral-200 dark:border-neutral-800 shrink-0 mt-0.5"
                    referrerPolicy="no-referrer"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex justify-between items-baseline">
                      <h4 className="font-bold text-neutral-800 dark:text-neutral-200 text-xs truncate pr-1">
                        {otherPartyName}
                      </h4>
                      <span className="text-[9px] text-neutral-400 font-mono shrink-0">
                        {chat.lastUpdated ? new Date(chat.lastUpdated).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) : ''}
                      </span>
                    </div>
                    <p className="text-[11px] font-bold text-indigo-700 dark:text-emerald-400 truncate mt-0.5">
                      {chat.productTitle}
                    </p>
                    <p className="text-[10px] text-neutral-500 dark:text-neutral-450 truncate mt-0.5">
                      {lastMessage ? `${lastMessage.senderId === currentUserId ? 'You: ' : ''}${lastMessage.text}` : 'No messages yet'}
                    </p>
                  </div>
                </button>
              );
            })
          )}
        </div>
      </div>
 
      {/* Main Chat Panel */}
      <div className={`flex-1 flex flex-col bg-neutral-50 dark:bg-neutral-950/30 ${!selectedChatId ? 'hidden md:flex items-center justify-center' : 'flex'}`}>
        {activeChat ? (
          <>
            {/* Active Chat Header */}
            <div className="px-4 py-3 bg-white dark:bg-neutral-900 border-b border-neutral-100 dark:border-neutral-800 flex items-center gap-3 shrink-0">
              <button 
                onClick={() => onSelectChat(null)}
                className="p-1 rounded-full hover:bg-neutral-100 dark:hover:bg-neutral-800 text-neutral-500 dark:text-neutral-400 md:hidden"
                id="back-to-chats-btn"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              
              <img 
                src={activeChat.productImage} 
                alt={activeChat.productTitle} 
                className="w-12 h-12 rounded-lg object-cover border border-neutral-200 dark:border-neutral-800 shrink-0"
                referrerPolicy="no-referrer"
              />
 
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <h4 className="font-bold text-neutral-800 dark:text-neutral-100 text-sm truncate">
                    {activeChat.buyerId === currentUserId ? activeChat.sellerName : activeChat.buyerName}
                  </h4>
                  <span className="text-[10px] font-semibold bg-neutral-100 dark:bg-neutral-850 px-1.5 py-0.5 rounded text-neutral-500 dark:text-neutral-400 uppercase tracking-wide">
                    {activeChat.buyerId === currentUserId ? 'Seller' : 'Buyer'}
                  </span>
                </div>
                <div className="flex items-center gap-2 mt-0.5 text-xs text-neutral-500 dark:text-neutral-400">
                  <span className="truncate text-indigo-700 dark:text-emerald-400 font-bold">{activeChat.productTitle}</span>
                  <span>•</span>
                  <span className="font-bold text-neutral-700 dark:text-neutral-300">KSh {activeChat.productPrice.toLocaleString()}</span>
                </div>
              </div>
 
              {/* Secure Checkout quick launcher inside chat */}
              {activeChat.buyerId === currentUserId && productsMap[activeChat.productId]?.status === 'available' && (
                <button
                  onClick={() => onTriggerEscrowFromChat(activeChat.productId)}
                  className="bg-indigo-600 hover:bg-indigo-700 dark:bg-emerald-600 dark:hover:bg-emerald-700 text-white px-3 py-1.5 rounded-lg text-xs font-bold transition-all flex items-center gap-1 shrink-0 shadow-xs cursor-pointer"
                  id="chat-checkout-btn"
                >
                  <ShieldCheck className="w-3.5 h-3.5" />
                  Secure Buy
                </button>
              )}
            </div>
 
            {/* Chat message stream */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 flex flex-col">
              
              {/* Informative Header card */}
              <div className="bg-indigo-50 dark:bg-indigo-950/20 border border-indigo-100/40 dark:border-indigo-900/30 p-3 rounded-xl flex items-start gap-2.5 max-w-lg mx-auto text-[11px] text-indigo-850 dark:text-indigo-300">
                <ShieldCheck className="w-5 h-5 text-indigo-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold">Trade Safety Guard:</span> Negotiate meeting location and price below. Do not disclose credit cards or cash apps. Use St. Soko's secure escrow button to process guaranteed payments.
                </div>
              </div>
 
              {activeChat.messages.map((msg, idx) => {
                const isMe = msg.senderId === currentUserId;
                return (
                  <div 
                    key={msg.id || idx}
                    className={`flex flex-col max-w-[75%] ${isMe ? 'self-end items-end' : 'self-start items-start'}`}
                  >
                    <span className="text-[9px] text-neutral-400 mb-0.5 px-1">
                      {msg.senderName}
                    </span>
                    <div className={`p-3 rounded-2xl text-xs leading-relaxed ${isMe ? 'bg-neutral-900 dark:bg-emerald-600 text-white rounded-tr-none' : 'bg-white dark:bg-neutral-800 text-neutral-800 dark:text-neutral-100 border border-neutral-200 dark:border-neutral-700 rounded-tl-none'}`}>
                      {msg.text}
                    </div>
                    <span className="text-[8px] text-neutral-400 font-mono mt-0.5 px-1">
                      {msg.timestamp ? new Date(msg.timestamp).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) : ''}
                    </span>
                  </div>
                );
              })}
              <div ref={messagesEndRef} />
            </div>
 
            {/* Interactive quick suggest chips */}
            <div className="px-4 py-2 bg-white dark:bg-neutral-900 border-t border-neutral-100 dark:border-neutral-800 flex gap-2 overflow-x-auto shrink-0 scrollbar-none">
              <button
                type="button"
                onClick={() => setInputText("Is the price negotiable?")}
                className="px-2.5 py-1 bg-neutral-50 dark:bg-neutral-800 hover:bg-neutral-100 dark:hover:bg-neutral-700 rounded-full border border-neutral-200 dark:border-neutral-700 text-[10px] text-neutral-600 dark:text-neutral-300 font-medium shrink-0 cursor-pointer"
              >
                "Is price negotiable?"
              </button>
              <button
                type="button"
                onClick={() => setInputText("Can we meet at the Student Union tomorrow?")}
                className="px-2.5 py-1 bg-neutral-50 dark:bg-neutral-800 hover:bg-neutral-100 dark:hover:bg-neutral-700 rounded-full border border-neutral-200 dark:border-neutral-700 text-[10px] text-neutral-600 dark:text-neutral-300 font-medium shrink-0 cursor-pointer"
              >
                "Meet at Student Union?"
              </button>
              <button
                type="button"
                onClick={() => setInputText("Is it in good condition with no scratches?")}
                className="px-2.5 py-1 bg-neutral-50 dark:bg-neutral-800 hover:bg-neutral-100 dark:hover:bg-neutral-700 rounded-full border border-neutral-200 dark:border-neutral-700 text-[10px] text-neutral-600 dark:text-neutral-300 font-medium shrink-0 cursor-pointer"
              >
                "What's the condition?"
              </button>
            </div>
 
            {/* Input typing panel */}
            <form onSubmit={handleSend} className="p-3 bg-white dark:bg-neutral-900 border-t border-neutral-100 dark:border-neutral-800 flex gap-2 shrink-0">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="Negotiate trade or arrange campus meetup..."
                className="flex-1 px-4 py-2.5 bg-slate-50 dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700 rounded-xl text-xs text-neutral-800 dark:text-neutral-100 focus:outline-hidden focus:ring-1 focus:ring-indigo-500 focus:bg-white dark:focus:bg-neutral-800"
                id="chat-input"
              />
              <button
                type="submit"
                className="p-2.5 bg-neutral-900 hover:bg-neutral-800 dark:bg-emerald-600 dark:hover:bg-emerald-700 text-white rounded-xl transition-colors shrink-0 cursor-pointer"
                id="chat-send-btn"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </>
        ) : (
          <div className="hidden md:flex flex-col items-center justify-center p-8 text-neutral-400 dark:text-neutral-500 space-y-3">
            <span className="text-4xl">💬</span>
            <h4 className="font-bold text-neutral-700 dark:text-neutral-300 text-sm">Select a Conversation</h4>
            <p className="text-[11px] max-w-xs text-center text-neutral-400 dark:text-neutral-500 leading-normal">
              Choose an active deal from the left panel to coordinate meeting spots and lock safe transactions.
            </p>
          </div>
        )}
      </div>
 
    </div>
  );
}
