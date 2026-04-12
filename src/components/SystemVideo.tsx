"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, AlertTriangle, ExternalLink } from 'lucide-react';

export default function SystemVideo({ 
  videoId, 
  title, 
  autoplay = false, 
  hoverTrigger = false,
  muted = false,
  coverText = "SYSTEM_REDACTED / CLICK TO BYPASS",
  isGraphic = false 
}: { 
  videoId: string, 
  title: string, 
  autoplay?: boolean,
  hoverTrigger?: boolean,
  muted?: boolean,
  coverText?: string,
  isGraphic?: boolean 
}) {
  const [active, setActive] = useState(autoplay);
  const [isHovered, setIsHovered] = useState(false);

  // Determine if video state is "unlocked"
  const shouldPlay = active || (hoverTrigger && isHovered);

  return (
    <a 
      href={`https://www.youtube.com/watch?v=${videoId}`}
      target="_blank"
      rel="noopener noreferrer"
      className="relative aspect-video w-full bg-black rounded-lg overflow-hidden border border-neutral-800 shadow-[0_0_20px_rgba(0,0,0,0.5)] group block cursor-pointer transition-transform duration-300 hover:scale-[1.02]"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={(e) => { 
        if (!hoverTrigger && !active) {
          e.preventDefault();
          setActive(true);
        } 
      }}
    >
      {/* YouTube Thumbnail Background (Always visible beneath overlays) */}
      <div 
        className={`absolute inset-0 bg-cover bg-center transition-all duration-700 mix-blend-luminosity ${shouldPlay ? 'opacity-80' : 'opacity-20 blur-sm'}`}
        style={{ backgroundImage: `url(https://img.youtube.com/vi/${videoId}/hqdefault.jpg)` }}
      />
      
      {/* Darkener Overlay to ensure text readability */}
      <div className={`absolute inset-0 transition-colors duration-700 ${shouldPlay ? 'bg-black/30' : 'bg-black/80'}`} />

      {/* Cover Overlay (Redacted/Warning State) */}
      <AnimatePresence>
        {!shouldPlay && (
          <motion.div 
            exit={{ opacity: 0 }}
            className={`absolute inset-0 flex flex-col items-center justify-center z-10 p-6 text-center ${isGraphic ? 'backdrop-blur-md' : 'backdrop-blur-sm'}`}
          >
            {isGraphic && <AlertTriangle className="w-10 h-10 text-orange-500 mb-4 opacity-70 group-hover:opacity-100 transition-opacity" />}
            {!isGraphic && <Play className="w-10 h-10 text-neutral-500 mb-4 opacity-70 group-hover:opacity-100 transition-opacity group-hover:text-white" />}
            
            <h4 className={`${isGraphic ? 'text-orange-500' : 'text-neutral-300'} font-bold uppercase tracking-widest text-sm mb-2`}>
              {coverText}
            </h4>
            
            {isGraphic && (
              <p className="text-neutral-400 text-xs mb-8 max-w-sm font-sans leading-relaxed">
                Warning: The following footage contains high-stress cognitive patterns.
              </p>
            )}
            
            {!hoverTrigger && (
               <div className={`mt-4 px-6 py-2 border ${isGraphic ? 'border-orange-500/50 text-orange-400 group-hover:bg-orange-500/10' : 'border-neutral-500/50 text-neutral-300 group-hover:bg-white/10'} text-xs tracking-widest uppercase transition-all rounded-sm`}>
                 {isGraphic ? 'Declassify & View' : 'Initialize Feed'}
               </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Direct Link "Play" State Content */}
      <AnimatePresence>
        {shouldPlay && (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 z-20 flex flex-col items-center justify-center"
          >
            <Play className={`w-16 h-16 transition-transform duration-500 group-hover:scale-110 ${isGraphic ? 'text-orange-500' : hoverTrigger ? 'text-blue-500' : 'text-neutral-300'}`} fill="currentColor" />
            <span className="mt-4 px-4 py-2 bg-neutral-950/90 border border-neutral-800 text-xs text-neutral-300 uppercase tracking-widest font-bold flex items-center gap-2 backdrop-blur-sm rounded-sm">
               Open Secure Feed <ExternalLink size={14} />
            </span>
          </motion.div>
        )}
      </AnimatePresence>

    </a>
  );
}
