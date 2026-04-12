"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

interface ConsentGateProps {
  onConsent: () => void;
}

export default function ConsentGate({ onConsent }: ConsentGateProps) {
  const [isVisible, setIsVisible] = useState(true);

  const handleConsent = () => {
    setIsVisible(false);
    setTimeout(onConsent, 1000); // Wait for fade out animation to finish before notifying parent
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 1.5, ease: "easeInOut" } }}
          className="fixed inset-0 bg-[#030303] z-50 flex flex-col items-center justify-center p-8"
        >
          <div className="max-w-4xl space-y-10 text-center md:text-left border-l-4 border-purple-600 pl-8">
            <motion.h1 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-purple-500 text-xs font-bold tracking-[0.4em] uppercase"
            >
              Threshold Protocol: Active
            </motion.h1>
            
            <motion.h2 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-4xl md:text-6xl font-black text-white leading-tight tracking-tight"
            >
              You are about to interact with live psychic structures.
            </motion.h2>
            
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="space-y-4 text-lg text-neutral-400 font-light leading-relaxed max-w-2xl"
            >
              <p>
                Attention is not a metaphor. Attention is literal energetic currency. It is the intelligent light that constructs your reality. 
              </p>
              <p>
                This is an exercise in identifying the <strong className="text-white">Egregore</strong>: an autonomous thoughtform created, sustained, and fed by the collective focus and emotional energy of human beings. They do not care if you agree or disagree with them. They only require your attention to survive.
              </p>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2, duration: 1 }}
              className="pt-8 flex flex-col items-start gap-6"
            >
              <button 
                onClick={handleConsent} 
                className="group relative px-8 py-4 bg-transparent cursor-pointer border border-purple-500 text-purple-400 font-bold uppercase tracking-widest overflow-hidden transition-all hover:bg-purple-900/20 hover:text-white"
              >
                <span className="relative z-10">I Consent to Observe the Extraction</span>
              </button>
              <p className="text-xs text-neutral-600 max-w-sm uppercase tracking-wider">
                By proceeding, you agree to monitor your own energetic tethers.
              </p>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
