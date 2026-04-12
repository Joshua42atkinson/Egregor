"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface EsotericTooltipProps {
  term: string;
  definition: string;
  children: React.ReactNode;
}

export default function EsotericTooltip({ term, definition, children }: EsotericTooltipProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <span 
      className="relative inline-block border-b border-dashed border-neutral-500 cursor-help cursor-help text-emerald-100"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {children}
      <AnimatePresence>
        {isHovered && (
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: -5 }}
            exit={{ opacity: 0, y: 5 }}
            transition={{ duration: 0.2 }}
            className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-64 p-3 bg-[#0a0a0a]/90 backdrop-blur-md border border-neutral-800 rounded-md shadow-2xl z-50 pointer-events-none"
          >
            <strong className="block text-emerald-400 text-xs tracking-widest uppercase mb-1">{term}</strong>
            <p className="text-neutral-300 text-sm font-light leading-relaxed">{definition}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </span>
  );
}
