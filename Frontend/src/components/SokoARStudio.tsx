import React, { useState, useRef, useEffect } from 'react';
import { Camera, RefreshCw, ZoomIn, ZoomOut, Move, RotateCw, Sparkles, Check, Info, FileImage, ShieldCheck, Heart, Trash, HelpCircle, Layers, Clipboard } from 'lucide-react';
import { Product } from '../types';
import { toast } from 'react-toastify';

interface ARProduct {
  id: string;
  name: string;
  category: string;
  price: number;
  width: string;
  height: string;
  depth: string;
  svgModel: (angle: number, color: string, scale: number) => React.ReactNode;
  defaultColors: string[];
}

const AR_ITEMS: ARProduct[] = [
  {
    id: "ar-chair",
    name: "SPU Quad Mesh Study Chair",
    category: "Furniture",
    price: 3200,
    width: "55 cm",
    height: "92 cm",
    depth: "50 cm",
    defaultColors: ["#171717", "#0d9488", "#2563eb", "#dc2626"],
    svgModel: (angle, color, scale) => {
      // Shaded isometric vector chair that rotates
      const rad = (angle * Math.PI) / 180;
      const cos = Math.cos(rad);
      const sin = Math.sin(rad);
      const rotX = cos * 30 - sin * 10;
      
      return (
        <svg viewBox="0 0 160 200" className="w-full h-full drop-shadow-lg transition-transform duration-200" style={{ transform: `scale(${scale})` }}>
          {/* Shadow */}
          <ellipse cx="80" cy="170" rx="40" ry="12" fill="rgba(0,0,0,0.15)" />
          
          <g transform={`rotate(${angle / 2} 80 120)`}>
            {/* Legs */}
            <line x1="60" y1="130" x2="50" y2="170" stroke="#404040" strokeWidth="4" />
            <line x1="100" y1="130" x2="110" y2="170" stroke="#404040" strokeWidth="4" />
            <line x1="70" y1="130" x2="70" y2="175" stroke="#262626" strokeWidth="4" />
            <line x1="90" y1="130" x2="90" y2="175" stroke="#262626" strokeWidth="4" />
            
            {/* Base Connector */}
            <rect x="58" y="125" width="44" height="6" rx="2" fill="#171717" />
            
            {/* Gas lift cylinder */}
            <rect x="76" y="130" width="8" height="20" fill="#737373" />
            
            {/* Seat Cushion (colored) */}
            <path d="M50 110 C50 105, 110 105, 110 110 L105 125 C105 128, 55 128, 55 125 Z" fill={color} />
            <path d="M50 110 C50 114, 110 114, 110 110 L105 116 C105 120, 55 120, 55 116 Z" fill="rgba(0,0,0,0.2)" />
            
            {/* Armrests */}
            <path d="M48 95 L48 112 C48 115, 52 115, 52 112 L52 98 Z" fill="#404040" />
            <path d="M112 95 L112 112 C112 115, 108 115, 108 112 L108 98 Z" fill="#404040" />
            <rect x="44" y="92" width="10" height="4" rx="1" fill="#171717" />
            <rect x="106" y="92" width="10" height="4" rx="1" fill="#171717" />
            
            {/* Mesh Backrest Support */}
            <path d="M60 110 L64 60 C64 56, 96 56, 96 60 L100 110" stroke="#404040" strokeWidth="6" fill="none" />
            {/* Mesh Netting */}
            <rect x="66" y="60" width="28" height="46" rx="4" fill="rgba(0,0,0,0.08)" stroke="#525252" strokeWidth="2" strokeDasharray="3,3" />
            {/* Headrest */}
            <rect x="68" y="44" width="24" height="14" rx="4" fill="#262626" />
          </g>
        </svg>
      );
    }
  },
  {
    id: "ar-lamp",
    name: "SPU Premium Desk Study Lamp",
    category: "Electronics",
    price: 1500,
    width: "20 cm",
    height: "45 cm",
    depth: "20 cm",
    defaultColors: ["#d97706", "#059669", "#7c3aed", "#4b5563"],
    svgModel: (angle, color, scale) => {
      return (
        <svg viewBox="0 0 160 200" className="w-full h-full drop-shadow-lg" style={{ transform: `scale(${scale})` }}>
          {/* Lamp shadow */}
          <ellipse cx="80" cy="175" rx="30" ry="8" fill="rgba(0,0,0,0.12)" />
          
          <g transform={`rotate(${angle / 3} 80 170)`}>
            {/* Base */}
            <ellipse cx="80" cy="170" rx="24" ry="8" fill="#1f2937" />
            <ellipse cx="80" cy="168" rx="24" ry="6" fill="#374151" />
            
            {/* Lower arm */}
            <line x1="80" y1="168" x2="65" y2="110" stroke="#4b5563" strokeWidth="6" strokeLinecap="round" />
            <circle cx="80" cy="168" r="4" fill="#111827" />
            
            {/* Joint */}
            <circle cx="65" cy="110" r="6" fill="#9ca3af" />
            
            {/* Upper arm */}
            <line x1="65" y1="110" x2="90" y2="60" stroke="#6b7280" strokeWidth="5" strokeLinecap="round" />
            
            {/* Head Joint */}
            <circle cx="90" cy="60" r="5" fill="#f59e0b" />
            
            {/* Lamp Shade (colored) */}
            <g transform="translate(90, 60) rotate(-20)">
              {/* Light beam overlay */}
              <polygon points="0,0 -80,110 40,110" fill="rgba(251, 191, 36, 0.2)" />
              {/* Shade */}
              <path d="M-15,-10 L15,-10 L25,15 L-25,15 Z" fill={color} />
              <ellipse cx="0" cy="15" rx="25" ry="6" fill="#fef08a" />
              {/* Bulb */}
              <circle cx="0" cy="10" r="8" fill="#fef08a" className="animate-pulse" />
            </g>
          </g>
        </svg>
      );
    }
  },
  {
    id: "ar-kettle",
    name: "Annex Stainless Tea Kettle",
    category: "Appliances",
    price: 2100,
    width: "22 cm",
    height: "28 cm",
    depth: "22 cm",
    defaultColors: ["#e2e8f0", "#dc2626", "#0891b2", "#1e293b"],
    svgModel: (angle, color, scale) => {
      return (
        <svg viewBox="0 0 160 200" className="w-full h-full drop-shadow-md" style={{ transform: `scale(${scale})` }}>
          <ellipse cx="80" cy="160" rx="35" ry="10" fill="rgba(0,0,0,0.15)" />
          
          <g transform={`rotate(${angle / 4} 80 120)`}>
            {/* Heating base */}
            <path d="M52 145 C52 148, 108 148, 108 145 L106 154 C106 156, 54 156, 54 154 Z" fill="#1e293b" />
            <ellipse cx="80" cy="145" rx="28" ry="5" fill="#475569" />
            
            {/* Kettle Body (colored) */}
            <path d="M54 140 C50 140, 56 85, 62 80 L98 80 C104 85, 110 140, 106 140 Z" fill={color} />
            
            {/* Metal trim rings */}
            <path d="M54 135 C58 137, 102 137, 106 135" stroke="#cbd5e1" strokeWidth="2" fill="none" />
            <path d="M58 95 C62 97, 98 97, 102 95" stroke="#cbd5e1" strokeWidth="2" fill="none" />
            
            {/* Level indicator transparent strip */}
            <rect x="78" y="98" width="4" height="30" rx="1" fill="rgba(255,255,255,0.3)" stroke="#94a3b8" strokeWidth="1" />
            <rect x="79" y="112" width="2" height="15" rx="0.5" fill="#38bdf8" />
            
            {/* Handle */}
            <path d="M100 85 C118 85, 122 130, 104 135" stroke="#1e293b" strokeWidth="8" strokeLinecap="round" fill="none" />
            
            {/* Spout */}
            <path d="M58 90 L42 84 L46 94 Z" fill="#475569" />
            {/* Steam animation */}
            <path d="M42 78 Q38 72 44 68 T40 60" stroke="rgba(255,255,255,0.4)" strokeWidth="2" fill="none" className="animate-pulse" />
            
            {/* Lid */}
            <path d="M62 80 C62 74, 98 74, 98 80 Z" fill="#475569" />
            <circle cx="80" cy="72" r="5" fill="#1e293b" />
          </g>
        </svg>
      );
    }
  },
  {
    id: "ar-shelf",
    name: "Limuru Wood Bedside Bookcase",
    category: "Furniture",
    price: 4500,
    width: "40 cm",
    height: "120 cm",
    depth: "30 cm",
    defaultColors: ["#b45309", "#78350f", "#3f200f", "#e2e8f0"],
    svgModel: (angle, color, scale) => {
      return (
        <svg viewBox="0 0 160 200" className="w-full h-full drop-shadow-xl" style={{ transform: `scale(${scale})` }}>
          <ellipse cx="80" cy="180" rx="45" ry="10" fill="rgba(0,0,0,0.18)" />
          
          <g transform={`rotate(${angle / 4} 80 110)`}>
            {/* Backboard */}
            <rect x="45" y="40" width="70" height="136" rx="4" fill="#3f200f" opacity="0.3" />
            
            {/* Main Outer Box Frame (colored wood) */}
            <rect x="42" y="36" width="76" height="140" rx="2" fill="none" stroke={color} strokeWidth="6" />
            <rect x="42" y="172" width="76" height="6" fill="#1e293b" />
            
            {/* Shelves */}
            <rect x="45" y="80" width="70" height="5" fill={color} />
            <rect x="45" y="125" width="70" height="5" fill={color} />
            
            {/* Simulated Books/Items on top shelf */}
            <rect x="50" y="55" width="10" height="25" fill="#dc2626" rx="1" />
            <rect x="61" y="50" width="8" height="30" fill="#2563eb" rx="1" />
            <rect x="70" y="58" width="12" height="22" fill="#059669" rx="1" transform="rotate(15, 70, 80)" />
            
            {/* Decorative SPU plant on middle shelf */}
            <g transform="translate(85, 125)">
              <path d="M-8,-12 L8,-12 L5,0 L-5,0 Z" fill="#d97706" />
              <path d="M-10,-24 Q-5,-16 0,-12 Q5,-16 10,-24 Q0,-22 -10,-24" fill="#16a34a" />
              <circle cx="0" cy="-14" r="3" fill="#16a34a" />
            </g>
            
            {/* Folder boxes on bottom shelf */}
            <rect x="50" y="140" width="28" height="30" rx="2" fill="#475569" />
            <circle cx="64" cy="155" r="3" fill="#94a3b8" />
            <rect x="82" y="140" width="28" height="30" rx="2" fill="#94a3b8" />
            <circle cx="96" cy="155" r="3" fill="#475569" />
          </g>
        </svg>
      );
    }
  }
];

const BACKDROPS = [
  {
    id: "spu-dorm-m",
    name: "SPU Hostels (Limuru Male)",
    image: "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?auto=format&fit=crop&q=80&w=1000",
    hint: "Place item next to the study desk"
  },
  {
    id: "spu-dorm-f",
    name: "Annex Hostels (Female Suite)",
    image: "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&q=80&w=1000",
    hint: "Verify fit alongside bed frames"
  },
  {
    id: "spu-library",
    name: "SPU Memorial Library Quad",
    image: "https://images.unsplash.com/photo-1541339907198-e08756dedf3f?auto=format&fit=crop&q=80&w=1000",
    hint: "Excellent for outdoor equipment sizing"
  },
  {
    id: "desk-fallback",
    name: "Generic Wooden Study Desk",
    image: "https://images.unsplash.com/photo-1518455027359-f3f8164ba6bd?auto=format&fit=crop&q=80&w=1000",
    hint: "Standard desk fitting simulation"
  }
];

export default function SokoARStudio() {
  const [selectedItem, setSelectedItem] = useState<ARProduct>(AR_ITEMS[0]);
  const [selectedBackdrop, setSelectedBackdrop] = useState(BACKDROPS[0]);
  const [angle, setAngle] = useState(0);
  const [color, setColor] = useState(AR_ITEMS[0].defaultColors[0]);
  const [scale, setScale] = useState(1.0);
  
  // DRAG & DROP POSITION STATE (PERCENTAGES)
  const [position, setPosition] = useState({ x: 50, y: 55 });
  const [isDragging, setIsDragging] = useState(false);
  
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [cameraStream, setCameraStream] = useState<MediaStream | null>(null);
  const [scanEffect, setScanEffect] = useState(true);
  
  const videoRef = useRef<HTMLVideoElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Update color if selected item changes
  useEffect(() => {
    setColor(selectedItem.defaultColors[0]);
  }, [selectedItem]);

  // Handle Camera Toggle
  const toggleCamera = async () => {
    if (isCameraActive) {
      // Stop camera
      if (cameraStream) {
        cameraStream.getTracks().forEach(track => track.stop());
      }
      setCameraStream(null);
      setIsCameraActive(false);
    } else {
      // Start camera
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ 
          video: { facingMode: "environment", width: { ideal: 1280 }, height: { ideal: 720 } },
          audio: false 
        });
        setCameraStream(stream);
        setIsCameraActive(true);
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
        }
      } catch (err: any) {
        console.error("Camera access error:", err);
        toast.warn("Camera Permission Blocked or Unsupported on this device. Soko AR will fallback to high-fidelity SPU Campus backdrops!");
        setIsCameraActive(false);
      }
    }
  };

  // Clean up camera stream on unmount
  useEffect(() => {
    return () => {
      if (cameraStream) {
        cameraStream.getTracks().forEach(track => track.stop());
      }
    };
  }, [cameraStream]);

  // SCANNING FX RESET
  const triggerScan = () => {
    setScanEffect(true);
    const timer = setTimeout(() => setScanEffect(false), 2000);
    return () => clearTimeout(timer);
  };

  useEffect(() => {
    triggerScan();
  }, [selectedItem, selectedBackdrop]);

  // MOUSE & TOUCH DRAG HANDLERS
  const handleStartDrag = () => {
    setIsDragging(true);
  };

  const handleDrag = (e: React.MouseEvent<HTMLDivElement> | React.TouchEvent<HTMLDivElement>) => {
    if (!isDragging || !containerRef.current) return;
    
    const rect = containerRef.current.getBoundingClientRect();
    let clientX = 0;
    let clientY = 0;
    
    if ('touches' in e) {
      if (e.touches.length === 0) return;
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    } else {
      clientX = e.clientX;
      clientY = e.clientY;
    }
    
    const xPercent = Math.max(10, Math.min(90, ((clientX - rect.left) / rect.width) * 100));
    const yPercent = Math.max(10, Math.min(90, ((clientY - rect.top) / rect.height) * 100));
    
    setPosition({ x: xPercent, y: yPercent });
  };

  const handleStopDrag = () => {
    setIsDragging(false);
  };

  // Capture Screenshot Simulation
  const handleCaptureSnapshot = () => {
    toast.success(`📸 Soko AR Snapshot Captured!\n\nSimulating photo capture of "${selectedItem.name}" placed inside your room. A mockup image has been generated and saved to your SPU student gallery folder!`);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-6 py-6 space-y-6" id="soko-ar-studio">
      
      {/* Immersive Header */}
      <div className="bg-neutral-900 dark:bg-neutral-950 text-white p-6 rounded-3xl border border-neutral-800 shadow-xl relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="absolute inset-0 pointer-events-none opacity-20">
          <div className="absolute top-0 right-1/4 w-60 h-60 rounded-full bg-emerald-500 blur-3xl"></div>
          <div className="absolute bottom-0 left-1/3 w-60 h-60 rounded-full bg-indigo-500 blur-3xl"></div>
        </div>
        
        <div className="space-y-2 relative z-10">
          <div className="flex items-center gap-2">
            <span className="bg-emerald-500 text-neutral-950 font-black text-[9px] uppercase px-2.5 py-0.5 rounded-full tracking-wider flex items-center gap-1">
              <Sparkles className="w-3 h-3 fill-current" />
              EMERGING TECH LAB
            </span>
            <span className="text-[10px] text-neutral-400 font-mono">Augmented Reality Room Space Planner</span>
          </div>
          <h1 className="text-2xl font-black tracking-tight leading-none text-white">Soko AR Dorm Studio</h1>
          <p className="text-xs text-neutral-400 leading-relaxed max-w-xl">
            Simulate the fit, scale, and finish of campus products in your dorm room before initiating meetups or escrow lock-ins! Check physical dimensions interactively.
          </p>
        </div>

        <div className="flex items-center gap-2.5 shrink-0 relative z-10">
          <button
            onClick={toggleCamera}
            className={`px-4 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 transition-all cursor-pointer shadow-md ${isCameraActive ? 'bg-red-600 hover:bg-red-700 text-white' : 'bg-emerald-600 hover:bg-emerald-700 text-white'}`}
            id="ar-camera-toggle"
          >
            <Camera className="w-4 h-4" />
            {isCameraActive ? "Deactivate Room Camera" : "Activate Live Room Camera"}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="ar-studio-workspace">
        
        {/* LEFT COLUMN: The Interactive AR Viewport (8 Columns) */}
        <div className="lg:col-span-8 flex flex-col space-y-4">
          
          <div 
            ref={containerRef}
            onMouseMove={handleDrag}
            onTouchMove={handleDrag}
            onMouseUp={handleStopDrag}
            onTouchEnd={handleStopDrag}
            className="w-full aspect-video bg-neutral-950 rounded-3xl border border-neutral-200 dark:border-neutral-800 shadow-inner relative overflow-hidden select-none"
            id="ar-viewport"
            style={{ touchAction: "none" }}
          >
            {/* Viewport Frame Background */}
            {isCameraActive ? (
              <video 
                ref={videoRef}
                autoPlay 
                playsInline
                className="w-full h-full object-cover scale-x-[-1]" 
                id="ar-webcam-stream"
              />
            ) : (
              <img 
                src={selectedBackdrop.image} 
                alt={selectedBackdrop.name} 
                className="w-full h-full object-cover brightness-95" 
                id="ar-backdrop-image"
              />
            )}

            {/* Scanning Laser Line Effect */}
            {scanEffect && (
              <div className="absolute inset-x-0 h-1 bg-gradient-to-r from-transparent via-emerald-400 to-transparent shadow-[0_0_12px_#34d399] top-0 animate-scan pointer-events-none z-10"></div>
            )}

            {/* Scanning Status HUD */}
            <div className="absolute top-4 left-4 bg-neutral-900/80 text-white px-3 py-1.5 rounded-xl border border-neutral-700/50 backdrop-blur-md text-[10px] font-mono flex items-center gap-2 z-10">
              <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping"></span>
              <span>AR HUD: READY</span>
              <span className="text-neutral-500">|</span>
              <span className="text-emerald-400">{selectedBackdrop.name.toUpperCase()}</span>
            </div>

            {/* Placement instructions HUD */}
            <div className="absolute bottom-4 left-4 bg-neutral-900/80 text-neutral-300 px-3 py-1.5 rounded-xl border border-neutral-700/50 backdrop-blur-md text-[10px] z-10 flex items-center gap-1.5">
              <Info className="w-3.5 h-3.5 text-emerald-400" />
              <span>{isCameraActive ? "Point phone to floor. Drag item to position!" : selectedBackdrop.hint}</span>
            </div>

            {/* Dimensions Float Box */}
            <div 
              className="absolute pointer-events-none transition-all duration-75"
              style={{ 
                left: `${position.x}%`, 
                top: `${position.y - 25}%`,
                transform: 'translateX(-50%)'
              }}
            >
              <div className="bg-emerald-900/90 text-white font-mono text-[9px] px-2 py-1 rounded border border-emerald-500 shadow-md flex items-center gap-1 whitespace-nowrap">
                <span>W: {selectedItem.width}</span>
                <span>•</span>
                <span>H: {selectedItem.height}</span>
                <span>•</span>
                <span>D: {selectedItem.depth}</span>
              </div>
              <div className="w-0.5 h-6 bg-emerald-500 mx-auto opacity-70"></div>
            </div>

            {/* Interactive 3D SVG Item Overlay */}
            <div 
              onMouseDown={handleStartDrag}
              onTouchStart={handleStartDrag}
              className={`absolute w-36 h-36 md:w-44 md:h-44 flex items-center justify-center transition-all duration-75 ${isDragging ? 'cursor-grabbing scale-105' : 'cursor-grab'}`}
              style={{ 
                left: `${position.x}%`, 
                top: `${position.y}%`,
                transform: 'translate(-50%, -50%)',
                zIndex: 20
              }}
              id="ar-draggable-model"
            >
              {/* Highlight Target Anchor Rings */}
              <div className={`absolute w-24 h-6 border-2 border-emerald-400/60 rounded-full bottom-0 transform scale-y-50 ${isDragging ? 'border-dashed border-emerald-400 opacity-100 animate-spin' : 'opacity-40 animate-pulse'}`}></div>
              
              {selectedItem.svgModel(angle, color, scale)}
            </div>

            {/* Dimensions Guidelines Layer */}
            <div className="absolute inset-0 border-2 border-dashed border-neutral-200/10 pointer-events-none">
              {/* Grid center ticks */}
              <div className="absolute left-1/2 top-4 bottom-4 w-px bg-white/5"></div>
              <div className="absolute top-1/2 left-4 right-4 h-px bg-white/5"></div>
            </div>

            {/* Screenshot Action Button overlay */}
            <button
              onClick={handleCaptureSnapshot}
              className="absolute bottom-4 right-4 bg-white hover:bg-neutral-100 text-neutral-800 p-2.5 rounded-full border border-neutral-200 shadow-lg cursor-pointer transition-transform hover:scale-105 z-10"
              title="Save Snapshot"
            >
              <Camera className="w-5 h-5 text-neutral-700" />
            </button>
          </div>

          {/* Soko AR Guidelines Note */}
          <div className="bg-neutral-50 dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 p-4 rounded-2xl flex gap-3.5 items-start text-xs text-neutral-500 dark:text-neutral-400">
            <ShieldCheck className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
            <div>
              <p className="font-extrabold text-neutral-700 dark:text-neutral-200">How AR Dorm Placement helps you:</p>
              <p className="mt-1 leading-relaxed">
                By comparing dimension specs (<strong>{selectedItem.width} × {selectedItem.height}</strong>) directly in Soko AR, students eliminate the risk of purchasing furniture or kitchen appliances that don't fit SPU Limuru Campus dorm dimensions, preventing troublesome refunds!
              </p>
            </div>
          </div>

        </div>

        {/* RIGHT COLUMN: Interactive Control Panel (4 Columns) */}
        <div className="lg:col-span-4 space-y-5">
          
          {/* STEP 1: Choose Product */}
          <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 p-5 rounded-3xl shadow-sm space-y-3.5">
            <h3 className="text-xs font-black text-neutral-800 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
              <span className="w-5 h-5 bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 rounded-full flex items-center justify-center font-bold text-[10px]">1</span>
              Select Soko Item
            </h3>
            
            <div>
              <label className="block text-[10px] font-bold text-neutral-500 dark:text-neutral-400 mb-1.5 uppercase tracking-wider">AR-Compatible Product</label>
              <select
                value={selectedItem.id}
                onChange={(e) => {
                  const match = AR_ITEMS.find(item => item.id === e.target.value);
                  if (match) setSelectedItem(match);
                }}
                className="w-full px-3 py-2 bg-neutral-50 dark:bg-neutral-950 border border-neutral-200 dark:border-neutral-800 rounded-xl text-xs font-bold text-neutral-800 dark:text-neutral-100 focus:outline-hidden focus:ring-1 focus:ring-emerald-500"
              >
                {AR_ITEMS.map(item => (
                  <option key={item.id} value={item.id}>{item.name} (KSh {item.price})</option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-3 gap-2 bg-neutral-50 dark:bg-neutral-950 p-2.5 rounded-xl border border-neutral-100 dark:border-neutral-800 text-[10px] font-mono text-neutral-500">
              <div>
                <span className="block text-neutral-400">WIDTH:</span>
                <span className="font-extrabold text-neutral-700 dark:text-neutral-300">{selectedItem.width}</span>
              </div>
              <div>
                <span className="block text-neutral-400">HEIGHT:</span>
                <span className="font-extrabold text-neutral-700 dark:text-neutral-300">{selectedItem.height}</span>
              </div>
              <div>
                <span className="block text-neutral-400">DEPTH:</span>
                <span className="font-extrabold text-neutral-700 dark:text-neutral-300">{selectedItem.depth}</span>
              </div>
            </div>
          </div>

          {/* STEP 2: Choose Backdrop (If Camera is inactive) */}
          {!isCameraActive && (
            <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 p-5 rounded-3xl shadow-sm space-y-3.5">
              <h3 className="text-xs font-black text-neutral-800 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
                <span className="w-5 h-5 bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 rounded-full flex items-center justify-center font-bold text-[10px]">2</span>
                Choose Campus Backdrop
              </h3>
              
              <div className="grid grid-cols-2 gap-2">
                {BACKDROPS.map(bd => (
                  <button
                    key={bd.id}
                    onClick={() => setSelectedBackdrop(bd)}
                    className={`p-2 rounded-xl text-left border transition-all cursor-pointer flex flex-col gap-1.5 ${selectedBackdrop.id === bd.id ? 'bg-emerald-50/50 dark:bg-emerald-950/30 border-emerald-500 text-neutral-900 dark:text-white' : 'border-neutral-200 dark:border-neutral-800 text-neutral-500 hover:bg-neutral-50'}`}
                  >
                    <img src={bd.image} alt={bd.name} className="w-full h-12 object-cover rounded-md border border-neutral-100 dark:border-neutral-700" />
                    <span className="text-[10px] font-bold leading-none truncate block w-full">{bd.name}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* STEP 3: Customize item scale / orientation / colors */}
          <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 p-5 rounded-3xl shadow-sm space-y-4">
            <h3 className="text-xs font-black text-neutral-800 dark:text-white uppercase tracking-wider flex items-center gap-1.5">
              <span className="w-5 h-5 bg-emerald-100 dark:bg-emerald-950 text-emerald-600 dark:text-emerald-400 rounded-full flex items-center justify-center font-bold text-[10px]">{isCameraActive ? "2" : "3"}</span>
              AR Model Adjustments
            </h3>

            {/* Rotation Slider */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-[10px] font-bold uppercase tracking-wider text-neutral-500">
                <span className="flex items-center gap-1">
                  <RotateCw className="w-3.5 h-3.5" />
                  Rotate Object
                </span>
                <span className="font-mono text-emerald-600">{angle}°</span>
              </div>
              <input
                type="range"
                min="0"
                max="360"
                value={angle}
                onChange={(e) => setAngle(parseInt(e.target.value))}
                className="w-full accent-emerald-500 h-1 bg-neutral-200 dark:bg-neutral-800 rounded-lg cursor-pointer"
              />
            </div>

            {/* Scaling Slider */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-[10px] font-bold uppercase tracking-wider text-neutral-500">
                <span className="flex items-center gap-1">
                  <Layers className="w-3.5 h-3.5" />
                  Object Scale Sizing
                </span>
                <span className="font-mono text-emerald-600">{Math.round(scale * 100)}%</span>
              </div>
              <div className="flex items-center gap-2">
                <ZoomOut className="w-3.5 h-3.5 text-neutral-400" />
                <input
                  type="range"
                  min="0.5"
                  max="1.5"
                  step="0.05"
                  value={scale}
                  onChange={(e) => setScale(parseFloat(e.target.value))}
                  className="flex-1 accent-emerald-500 h-1 bg-neutral-200 dark:bg-neutral-800 rounded-lg cursor-pointer"
                />
                <ZoomIn className="w-3.5 h-3.5 text-neutral-400" />
              </div>
            </div>

            {/* Color Customizer finish */}
            <div className="space-y-2">
              <span className="block text-[10px] font-bold text-neutral-500 dark:text-neutral-400 uppercase tracking-wider">Item Custom Finish</span>
              <div className="flex gap-2">
                {selectedItem.defaultColors.map(col => (
                  <button
                    key={col}
                    onClick={() => setColor(col)}
                    className="w-7 h-7 rounded-full border border-white dark:border-neutral-800 cursor-pointer shadow-md flex items-center justify-center transition-transform hover:scale-110 relative"
                    style={{ backgroundColor: col }}
                  >
                    {color === col && (
                      <Check className="w-4 h-4 text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Reset Calibration */}
            <div className="pt-2 border-t border-neutral-100 dark:border-neutral-800 flex justify-between items-center">
              <button
                onClick={() => {
                  setAngle(0);
                  setScale(1.0);
                  setPosition({ x: 50, y: 55 });
                }}
                className="text-[10px] font-extrabold text-neutral-400 hover:text-neutral-700 uppercase flex items-center gap-1 cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Reset AR calibration
              </button>
            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
