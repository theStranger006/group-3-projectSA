import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send, Sparkles, AlertCircle, ShoppingBag, ShieldAlert, ArrowRight, HelpCircle } from 'lucide-react';
import { Product } from '../types';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  recommendedProducts?: string[]; // array of product IDs
}

interface SokoAIChatbotProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
  currentUserRole?: string;
}

export default function SokoAIChatbot({ products, onSelectProduct, currentUserRole }: SokoAIChatbotProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: "Habari! I am your **Soko AI Assistant** 🌟\n\nI can help you find items in the St. Paul's Soko, draft safe negotiation messages to sellers, or suggest public campus spots (like the Quad or Annex) for secure transactions.\n\nWhat are you looking for today?",
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen, isLoading]);

  // Handle suggested prompts
  const handleSuggestedPrompt = (promptText: string) => {
    if (isLoading) return;
    setInput('');
    sendMessage(promptText);
  };

  const sendMessage = async (textToSend: string) => {
    const text = textToSend.trim();
    if (!text) return;

    setErrorMsg(null);
    const userMsg: Message = {
      id: Math.random().toString(),
      role: 'user',
      content: text,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMsg]);
    setIsLoading(true);

    try {
      // Send the prompt along with messages and active products to the server endpoint
      const conversationHistory = [...messages, userMsg].map(m => ({
        role: m.role,
        content: m.content
      }));

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          messages: conversationHistory,
          products: products
        })
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.error || 'Server returned an error. Make sure your Gemini API Key is configured!');
      }

      const data = await res.json();
      
      // Parse potential recommended products in the text
      // We will search for any mentioned product IDs in the text
      const recommended: string[] = [];
      products.forEach(p => {
        // Search for title or ID
        if (
          text.toLowerCase().includes(p.title.toLowerCase()) ||
          data.content.toLowerCase().includes(p.title.toLowerCase()) ||
          data.content.includes(p.id)
        ) {
          if (!recommended.includes(p.id)) {
            recommended.push(p.id);
          }
        }
      });

      const assistantMsg: Message = {
        id: Math.random().toString(),
        role: 'assistant',
        content: data.content,
        timestamp: new Date(),
        recommendedProducts: recommended.length > 0 ? recommended : undefined
      };

      setMessages(prev => [...prev, assistantMsg]);
    } catch (err: any) {
      console.error('AI Chat Error:', err);
      setErrorMsg(err.message || 'Unable to connect to Soko AI. Please try again.');
      
      // Add standard fallback response
      const fallbackMsg: Message = {
        id: 'fallback-' + Math.random(),
        role: 'assistant',
        content: `⚠️ **API Connection Sandbox Note:**\n\nI encountered an error trying to connect to the server's Gemini API: *"${err.message}"*\n\nIf you are running in the sandbox workspace, please verify that you have added your **GEMINI_API_KEY** under the **Settings > Secrets** panel in AI Studio.\n\n**Meanwhile, here is some local trading advice:**\n- Always meet sellers in public SPU campus spots like the **Chapel Quad**, **Annex Cafeteria**, or the **Library lawn**.\n- Check item conditions physically before paying.\n- You can use Safaricom M-Pesa or Cash for offline transactions.`,
        timestamp: new Date()
      };
      setMessages(prev => [...prev, fallbackMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    const text = input;
    setInput('');
    sendMessage(text);
  };

  return (
    <div className="fixed bottom-20 md:bottom-6 right-4 z-40 font-sans" id="soko-ai-chatbot-wrapper">
      {/* Floating Action Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="w-14 h-14 bg-emerald-600 hover:bg-emerald-700 text-white rounded-full flex items-center justify-center shadow-2xl transition-all duration-300 transform hover:scale-110 relative cursor-pointer group"
          id="chatbot-fab"
        >
          <Sparkles className="w-6 h-6 animate-pulse" />
          <span className="absolute right-16 bg-neutral-900 text-white text-[10px] font-bold px-2 py-1 rounded-md opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap shadow-md">
            Soko AI Assistant
          </span>
          <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-indigo-500 rounded-full border-2 border-white dark:border-neutral-950 flex items-center justify-center">
            <span className="w-1.5 h-1.5 bg-white rounded-full animate-ping"></span>
          </span>
        </button>
      )}

      {/* Expanded Chat Drawer */}
      {isOpen && (
        <div 
          className="w-80 md:w-96 h-[500px] bg-white dark:bg-neutral-900 rounded-2xl shadow-3xl border border-neutral-200 dark:border-neutral-800 flex flex-col overflow-hidden animate-fade-in"
          id="chatbot-window"
        >
          {/* Chat Header */}
          <div className="bg-neutral-900 text-white p-4 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-emerald-600 text-white flex items-center justify-center shadow-md">
                <Sparkles className="w-4 h-4" />
              </div>
              <div>
                <h4 className="font-bold text-xs text-emerald-400">St. Paul's Soko AI</h4>
                <span className="text-[9px] text-neutral-400 font-medium">Model: gemini-3.5-flash</span>
              </div>
            </div>
            
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 text-neutral-400 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Messages Log */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-neutral-50/50 dark:bg-neutral-950/20" id="chatbot-log">
            {messages.map(msg => (
              <div
                key={msg.id}
                className={`flex gap-2 max-w-[85%] ${msg.role === 'user' ? 'ml-auto flex-row-reverse' : ''}`}
              >
                {msg.role === 'assistant' && (
                  <div className="w-6 h-6 rounded-full bg-emerald-600/10 text-emerald-600 flex items-center justify-center shrink-0 text-[10px] font-bold">
                    AI
                  </div>
                )}
                
                <div className="space-y-2">
                  <div 
                    className={`rounded-2xl p-3 text-xs leading-relaxed whitespace-pre-wrap ${
                      msg.role === 'user' 
                        ? 'bg-neutral-900 text-white rounded-tr-none' 
                        : 'bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 text-neutral-800 dark:text-neutral-100 rounded-tl-none shadow-3xs'
                    }`}
                  >
                    {msg.content.includes('**') || msg.content.includes('*') ? (
                      // Super basic parser for markdown bold & bullets
                      msg.content.split('\n').map((line, idx) => {
                        let parsedLine = line;
                        // Bullet point check
                        const isBullet = line.trim().startsWith('-') || line.trim().startsWith('*');
                        if (isBullet) {
                          parsedLine = '• ' + line.trim().substring(1).trim();
                        }
                        
                        // Bold check (**bold**)
                        const parts = parsedLine.split('**');
                        return (
                          <p key={idx} className={`${isBullet ? 'pl-2' : ''} ${line.trim() === '' ? 'h-2' : ''}`}>
                            {parts.map((part, pIdx) => (
                              pIdx % 2 === 1 ? <strong key={pIdx} className="font-extrabold text-neutral-950 dark:text-white">{part}</strong> : part
                            ))}
                          </p>
                        );
                      })
                    ) : (
                      msg.content
                    )}
                  </div>

                  {/* Render inline product cards for recommended products */}
                  {msg.recommendedProducts && msg.recommendedProducts.length > 0 && (
                    <div className="space-y-1.5 pt-1">
                      <span className="text-[9px] uppercase tracking-wider font-bold text-neutral-400 dark:text-neutral-500 block">Found Listings:</span>
                      <div className="grid grid-cols-1 gap-2">
                        {products
                          .filter(p => msg.recommendedProducts?.includes(p.id))
                          .map(prod => (
                            <button
                              key={prod.id}
                              onClick={() => {
                                onSelectProduct(prod);
                                setIsOpen(false); // Close chatbot to focus on product
                              }}
                              className="p-2 bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 hover:border-emerald-500 rounded-xl text-left transition-all flex items-center gap-2 shadow-2xs cursor-pointer text-xs"
                            >
                              <img src={prod.imageUrl} alt={prod.title} className="w-8 h-8 rounded-md object-cover border border-neutral-100 dark:border-neutral-700" />
                              <div className="min-w-0 flex-1">
                                <h5 className="font-bold text-neutral-800 dark:text-neutral-100 truncate">{prod.title}</h5>
                                <span className="font-mono text-emerald-600 dark:text-emerald-400 font-extrabold text-[10px]">KSh {prod.price.toLocaleString()}</span>
                              </div>
                              <ArrowRight className="w-3.5 h-3.5 text-neutral-400" />
                            </button>
                          ))
                        }
                      </div>
                    </div>
                  )}

                  <span className="text-[9px] text-neutral-400 dark:text-neutral-500 font-mono block text-right">
                    {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              </div>
            ))}

            {isLoading && (
              <div className="flex gap-2 max-w-[80%]">
                <div className="w-6 h-6 rounded-full bg-emerald-600/10 text-emerald-600 flex items-center justify-center shrink-0 text-[10px] font-bold">
                  AI
                </div>
                <div className="bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-2xl rounded-tl-none p-3.5 text-xs text-neutral-500 shadow-3xs flex items-center gap-2">
                  <span className="flex gap-1">
                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-bounce"></span>
                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-bounce delay-100"></span>
                    <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-bounce delay-200"></span>
                  </span>
                  <span>Soko AI is thinking...</span>
                </div>
              </div>
            )}

            {errorMsg && (
              <div className="flex gap-2 bg-red-50 dark:bg-red-950/20 text-red-700 dark:text-red-400 p-3 rounded-xl border border-red-200 dark:border-red-900 text-xs">
                <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                <p>{errorMsg}</p>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick suggestions */}
          <div className="p-2 bg-neutral-50 dark:bg-neutral-900 border-t border-neutral-200 dark:border-neutral-800 flex gap-1.5 overflow-x-auto shrink-0 select-none scrollbar-none">
            <button
              onClick={() => handleSuggestedPrompt("I'm looking for textbooks or stationery")}
              className="px-2.5 py-1 bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-full text-[10px] font-semibold text-neutral-600 dark:text-neutral-300 hover:border-emerald-500 cursor-pointer whitespace-nowrap shrink-0 transition-colors"
            >
              📚 Find Textbooks
            </button>
            <button
              onClick={() => handleSuggestedPrompt("What are some safe campus meetup tips?")}
              className="px-2.5 py-1 bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-full text-[10px] font-semibold text-neutral-600 dark:text-neutral-300 hover:border-emerald-500 cursor-pointer whitespace-nowrap shrink-0 transition-colors"
            >
              🤝 Meetup spots
            </button>
            <button
              onClick={() => handleSuggestedPrompt("Help me write a negotiation message for a product")}
              className="px-2.5 py-1 bg-white dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-700 rounded-full text-[10px] font-semibold text-neutral-600 dark:text-neutral-300 hover:border-emerald-500 cursor-pointer whitespace-nowrap shrink-0 transition-colors"
            >
              💡 Negotiation Coach
            </button>
          </div>

          {/* Input form */}
          <form onSubmit={handleSubmit} className="p-3 bg-white dark:bg-neutral-900 border-t border-neutral-200 dark:border-neutral-800 flex gap-2 shrink-0">
            <input
              type="text"
              placeholder="Ask Soko AI (e.g. Find any bikes...)"
              value={input}
              onChange={e => setInput(e.target.value)}
              className="flex-1 px-3 py-1.5 bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-xl text-xs text-neutral-800 dark:text-neutral-100 focus:outline-hidden focus:ring-1 focus:ring-emerald-500 focus:bg-white dark:focus:bg-neutral-950"
            />
            <button
              type="submit"
              disabled={!input.trim() || isLoading}
              className="w-8 h-8 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl flex items-center justify-center transition-all disabled:opacity-40 cursor-pointer shrink-0"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
