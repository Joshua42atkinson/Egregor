"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowRight } from "lucide-react";
import Link from "next/link";
import { summaries, ModelSummaryId } from "@/data/summaries";

interface SummaryModalProps {
  isOpen: boolean;
  onClose: () => void;
  modelId: ModelSummaryId | null;
  modulePath: string;
}

export default function SummaryModal({ isOpen, onClose, modelId, modulePath }: SummaryModalProps) {
  if (!modelId) return null;

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div 
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl bg-[#0a0a0a] border border-neutral-800 rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]"
          >
            {/* Header */}
            <div className="flex justify-between items-center p-6 border-b border-neutral-900 bg-[#050505]">
              <div className="flex items-center space-x-3">
                <span className="px-3 py-1 bg-neutral-900 text-neutral-400 text-xs font-bold uppercase tracking-widest rounded-md border border-neutral-800">
                  DEVELOPMENT ARTIFACT
                </span>
                <span className="text-sm text-neutral-500 font-light">Estimated read: 2 mins</span>
              </div>
              <button 
                onClick={onClose}
                className="p-2 text-neutral-500 hover:text-white hover:bg-neutral-900 rounded-full transition-colors"
                aria-label="Close modal"
              >
                <X size={20} />
              </button>
            </div>

            {/* Scrollable Content */}
            <div className="p-8 md:p-12 overflow-y-auto custom-scrollbar flex-grow bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-neutral-900/20 via-[#0a0a0a] to-[#050505]">
              {summaries[modelId]}
            </div>

            {/* Footer / Call to Action */}
            <div className="p-6 border-t border-neutral-900 bg-[#050505] flex justify-between items-center">
              <span className="text-neutral-500 text-sm hidden md:block">
                You have read the architecture. Now experience the system.
              </span>
              <Link 
                href={modulePath}
                className="w-full md:w-auto flex items-center justify-center space-x-3 px-8 py-4 bg-emerald-900/30 text-emerald-400 border border-emerald-500/50 hover:bg-emerald-600 hover:text-white transition-all duration-300 rounded-md tracking-widest uppercase font-bold"
              >
                <span>Enter Live Module</span>
                <ArrowRight size={20} />
              </Link>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
