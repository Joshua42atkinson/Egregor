"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import TetherVideo from "@/components/TetherVideo";
import { useProgress } from "@/components/ProgressProvider";
import { useRouter } from "next/navigation";
import { EyeOff, Activity, ShieldCheck, Flame } from "lucide-react";

export default function GeminiModule() {
  const [currentStage, setCurrentStage] = useState(0);
  const [showScaffolding, setShowScaffolding] = useState(false);
  
  // Reflections
  const [flowReflection, setFlowReflection] = useState("");
  const [extractionReflection, setExtractionReflection] = useState("");
  const [autopsyReflection, setAutopsyReflection] = useState("");

  const { markCompleted } = useProgress();
  const router = useRouter();

  const advance = () => {
    setShowScaffolding(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
    setCurrentStage(prev => prev + 1);
  };

  const wordCount = (str: string) => str.trim().split(/\s+/).filter(w => w.length > 0).length;

  const PageTransition = ({ children, isActive, isBlackbox = false }: { children: React.ReactNode, isActive: boolean, isBlackbox?: boolean }) => (
    <AnimatePresence mode="wait">
      {isActive && (
        <motion.div
          initial={{ opacity: 0, filter: "blur(10px)" }}
          animate={{ opacity: 1, filter: "blur(0px)" }}
          exit={{ opacity: 0, filter: "blur(10px)" }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          className={`min-h-screen flex flex-col justify-center items-center py-20 px-6 ${isBlackbox ? 'bg-black' : 'bg-[#050505]'}`}
        >
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <main className="w-full min-h-screen bg-[#050505] text-[#f3f3f3] font-sans selection:bg-purple-600/30 overflow-x-hidden">

      {/* NODE 1: THRESHOLD & TRAP */}
      <PageTransition isActive={currentStage === 0}>
        <div className="max-w-2xl w-full text-center space-y-12">
          <EyeOff className="w-16 h-16 text-purple-600 mx-auto opacity-50 mb-8" />
          <h1 className="text-4xl md:text-5xl font-black uppercase tracking-widest bg-clip-text text-transparent bg-gradient-to-b from-white to-neutral-600">
            Mechanics of the Egregore
          </h1>
          <p className="text-neutral-400 font-light text-lg">
            Attention is not focus. It is biological currency. This module contains live psychic structures mapped to real-world stimuli. To break the tether, you must first observe the extraction.
          </p>
          <button 
            onClick={advance} 
            className="px-8 py-4 border border-purple-500/50 hover:bg-purple-900/20 text-purple-400 tracking-widest uppercase text-sm font-bold transition-all shadow-[0_0_30px_rgba(168,85,247,0.1)] hover:shadow-[0_0_50px_rgba(168,85,247,0.3)] w-full sm:w-auto mt-8"
          >
            Initiate Module Run
          </button>
        </div>
      </PageTransition>

      {/* 1.2 THE CATALYST */}
      <PageTransition isActive={currentStage === 1}>
        <div className="max-w-4xl w-full">
          <h2 className="text-sm font-bold text-purple-500 uppercase tracking-widest mb-12 text-center opacity-50">1.2 The Catalyst</h2>
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5, duration: 2 }}
            className="text-3xl md:text-5xl font-serif text-white text-center leading-relaxed"
          >
            "We just bombed an all-girls school in another country because of oil prices.<br/><br/>The reason you are here is because of apathy."
          </motion.div>
          
          <div className="mt-24 space-y-8 flex flex-col items-center">
            {!showScaffolding ? (
              <>
                <p className="text-neutral-400 font-light text-center max-w-lg mb-8">
                  Notice the immediate physiological spike happening in your body. The egregore powers itself strictly on that reaction. You have two paths forward:
                </p>
                <div className="flex flex-col sm:flex-row gap-6 w-full justify-center">
                  <button onClick={advance} className="px-6 py-3 border border-neutral-800 text-neutral-600 hover:text-neutral-400 uppercase tracking-widest text-xs transition-colors">
                    Bypass (React)
                  </button>
                  <button onClick={() => setShowScaffolding(true)} className="px-8 py-3 bg-purple-900/20 border border-purple-500/50 hover:bg-purple-900/40 text-purple-300 uppercase tracking-widest text-xs font-bold transition-colors shadow-[0_0_20px_rgba(168,85,247,0.1)] flex items-center gap-2">
                    <Activity className="w-4 h-4" /> Hold The Tension (Observe)
                  </button>
                </div>
              </>
            ) : (
              <div className="text-center space-y-6">
                <div className="text-neutral-400 font-light italic max-w-xl mx-auto space-y-4 text-left border-l-2 border-purple-900/50 pl-6 py-2">
                  <p>
                    <strong className="text-purple-400 not-italic uppercase tracking-widest text-xs block mb-2">Scaffolding</strong>
                    Grant yourself the serenity to accept the things you cannot change, the courage to change the things you can, and the wisdom to know the difference.
                  </p>
                  <p>
                    <strong className="not-italic text-neutral-300">What are we observing here?</strong> We are observing the physical cost of "righteousness." The egregore feeds on that sudden, addictive rush of moral judgment. When your jaw tightens and your breath goes shallow, you are involuntarily committing your biological energy to a machine.
                  </p>
                  <p>
                    As Alan Watts observed, muddy water is best cleared by leaving it alone. Hold the tension. Do not react to the provocation. Proceed only when you feel the water begin to settle.
                  </p>
                </div>
                <button onClick={advance} className="mt-8 px-8 py-4 border border-purple-500/50 text-purple-400 tracking-widest uppercase text-xs font-bold transition-all hover:bg-purple-900/30 flex items-center gap-2 mx-auto">
                  Proceed Mindfully
                </button>
              </div>
            )}
          </div>
        </div>
      </PageTransition>

      {/* 1.3 PHYSICS OF THE TRAP */}
      <PageTransition isActive={currentStage === 2}>
        <div className="max-w-3xl w-full bg-[#0a0a0a] border border-neutral-800 p-8 md:p-16 rounded-2xl shadow-2xl">
          <h2 className="text-2xl text-purple-400 font-semibold mb-6">1.3 The Physics of the Trap</h2>
          <p className="text-neutral-300 font-light leading-relaxed text-lg mb-6">
            Why did your chest tighten on the previous screen? Why did your breath shift?
          </p>
          <p className="text-neutral-400 font-light leading-relaxed mb-12">
            An <strong className="text-white">egregore</strong> is an autonomous thoughtform that feeds on that exact feeling. It does not care if you agree or disagree with the bombing; it only wants the energy of your outrage or the energy of your justification. The moment you "felt" something about that sentence, you fed the machine.
          </p>
          <button onClick={advance} className="px-6 py-3 bg-neutral-900 border border-neutral-800 hover:border-purple-500 text-white uppercase tracking-widest text-xs font-bold transition-all w-full">
            Proceed to Node 2
          </button>
        </div>
      </PageTransition>

      {/* NODE 2: 2.1 SOVEREIGN FLOW */}
      <PageTransition isActive={currentStage === 3}>
        <div className="max-w-4xl w-full bg-[#0a0a0a] border border-neutral-800 p-8 md:p-12 rounded-2xl shadow-2xl">
          <h2 className="text-2xl text-purple-400 font-semibold mb-6">2.1 State 1: Sovereign Flow</h2>
          <div className="relative w-full aspect-video rounded-xl overflow-hidden mb-8 border border-neutral-800 shadow-[0_0_40px_rgba(168,85,247,0.1)]">
            <Image src="/images/techno_bear.png" alt="Unified presence" fill className="object-cover" />
          </div>
          <p className="text-neutral-300 font-light leading-relaxed mb-8">
            This is <strong className="text-white">Presence</strong>. This individual expends the exact same biological energy as anyone else, but their awareness remains in the sensory present. They observe the egregore, but do not attach. They are a closed energetic loop.
          </p>
          
          <div className="bg-[#111] border border-neutral-800 p-6 rounded-xl space-y-4 shadow-inner">
             <p className="text-sm text-neutral-300">Name a moment this week where you were a closed energetic loop.</p>
             <p className="text-xs text-neutral-500 italic">Self-Scaffold: Think of a moment you were completely absorbed in a physical task—cooking, running, or repairing something—where no narrative existed.</p>
             <textarea 
                className="w-full bg-[#050505] border border-neutral-800 p-4 text-neutral-200 focus:outline-none focus:border-purple-500"
                rows={4} value={flowReflection} onChange={e => setFlowReflection(e.target.value)}
             />
             <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-xs mt-4">
                <span className="text-neutral-500 italic block">No one will read this. Type if you must, but power lies in not responding.</span>
                <div className="flex gap-2 sm:gap-4 w-full sm:w-auto">
                   <button 
                     onClick={() => { setFlowReflection(""); advance(); }}
                     className="flex items-center gap-2 px-6 py-3 uppercase tracking-widest font-bold border border-orange-900/50 text-orange-500 hover:bg-orange-900/20 hover:border-orange-500 transition-all flex-1 sm:flex-none justify-center"
                   >
                      <Flame className="w-4 h-4" /> Burn & Release
                   </button>
                   <button 
                     onClick={advance}
                     className="px-6 py-3 uppercase tracking-widest font-bold border border-neutral-800 text-neutral-500 hover:text-white hover:border-neutral-500 transition-all flex-1 sm:flex-none justify-center"
                   >
                      Proceed
                   </button>
                </div>
             </div>
          </div>
        </div>
      </PageTransition>

      {/* 2.2 THE EXTRACTION */}
      <PageTransition isActive={currentStage === 4}>
        <div className="max-w-4xl w-full bg-[#0a0a0a] border border-neutral-800 p-8 md:p-12 rounded-2xl shadow-2xl">
          <h2 className="text-2xl text-red-500 font-semibold mb-6">2.2 State 2: The Extraction</h2>
          <div className="relative w-full aspect-video rounded-xl overflow-hidden mb-8 border border-neutral-800 shadow-[0_0_40px_rgba(239,68,68,0.1)]">
            <Image src="/images/state2_extraction.png" alt="Extraction of energy" fill className="object-cover" />
          </div>
          <p className="text-neutral-300 font-light leading-relaxed mb-8">
            This is the <strong className="text-red-400">Ignorant Self</strong>. By choosing to feel individuation through conflict (the news, an argument, identity politics), they create a psychic tether. The egregore successfully extracts their biological potential.
          </p>
          
          <div className="bg-[#111] border border-neutral-800 p-6 rounded-xl space-y-4 border-l-4 border-l-red-500 shadow-inner">
             <p className="text-sm text-neutral-300">Name the specific narrative you most willingly sacrificed your presence to this week.</p>
             <p className="text-xs text-neutral-500 italic">Self-Scaffold: What topic makes you immediately defensive? What social media post made you angry enough to mentally rehearse an argument with a stranger?</p>
             <textarea 
                className="w-full bg-[#050505] border border-neutral-800 p-4 text-neutral-200 focus:outline-none focus:border-red-500"
                rows={4} value={extractionReflection} onChange={e => setExtractionReflection(e.target.value)}
             />
             <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-xs mt-4">
                <span className="text-neutral-500 italic block">Write your anger/agreement here if you need to physicalize it. Then destroy it.</span>
                <div className="flex gap-2 sm:gap-4 w-full sm:w-auto">
                   <button 
                     onClick={() => { setExtractionReflection(""); advance(); }}
                     className="flex items-center gap-2 px-6 py-3 uppercase tracking-widest font-bold border border-orange-900/50 text-orange-500 hover:bg-orange-900/20 hover:border-orange-500 transition-all flex-1 sm:flex-none justify-center"
                   >
                      <Flame className="w-4 h-4" /> Burn Record
                   </button>
                   <button 
                     onClick={advance}
                     className="px-6 py-3 uppercase tracking-widest font-bold border border-neutral-800 text-neutral-500 hover:text-white hover:border-neutral-500 transition-all flex-1 sm:flex-none justify-center"
                   >
                      Keep Tether
                   </button>
                </div>
             </div>
          </div>
        </div>
      </PageTransition>

      {/* NODE 3: META MIRROR */}
      <PageTransition isActive={currentStage === 5}>
        <div className="max-w-3xl w-full bg-[#0a0a0a] border border-neutral-800 p-8 md:p-16 rounded-2xl shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-red-500/10 blur-[100px] rounded-full pointer-events-none -z-10" />
          <h2 className="text-3xl font-black text-white uppercase tracking-widest mb-6">3.1 The Meta Mirror [Live-Fire]</h2>
          <p className="text-neutral-300 font-light leading-relaxed text-lg mb-6">
            The Epstein anomaly serves as the ultimate cultural Rorschach test. The architecture below represents three exact feeding tethers connected to the exact same event.
          </p>
          <ul className="text-neutral-400 space-y-4 mb-8 font-light">
             <li><strong className="text-red-400">Threat (Right):</strong> Feeds on existential terror and institutional mistrust.</li>
             <li><strong className="text-blue-400">Moral Superiority (Left):</strong> Feeds on structural condemnation and egoic purity.</li>
             <li><strong className="text-yellow-400">Sedation (Satire):</strong> Feeds on nervous laughter, demanding paralysis in exchange for comfort.</li>
          </ul>
          <div className="border border-red-900/50 bg-red-950/20 p-6 rounded-xl">
             <p className="text-red-300 font-bold uppercase tracking-widest text-sm mb-2 text-center">Rules of Engagement</p>
             <p className="text-red-200/80 text-sm font-light text-center">Do not listen to the words. Watch your physical body. Feel your mind desperately wanting to pick a side.</p>
          </div>
          <button onClick={advance} className="mt-8 px-6 py-4 border border-red-500 hover:bg-red-900/30 text-white uppercase tracking-widest text-xs font-bold transition-all w-full shadow-[0_0_20px_rgba(220,38,38,0.2)]">
            Initiate The Yank
          </button>
        </div>
      </PageTransition>

      {/* 3.2 THE YANK */}
      <PageTransition isActive={currentStage === 6}>
        <div className="max-w-6xl w-full text-center">
          <h2 className="text-3xl font-black text-white uppercase tracking-widest mb-4">3.2 The Extraction Attempt</h2>
          <p className="text-neutral-400 mb-12 italic text-sm">You are in control. Click into the frequencies. Cut the connection when you feel your pulse rise.</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <TetherVideo tetherNum={1} videoId="n8UppDYR0ws" frequency="Threat Mechanics (Survival & Fear)" colorName="red" />
            <TetherVideo tetherNum={2} videoId="XwiCMBucQkU" frequency="Moral Superiority (Ego Validation)" colorName="blue" />
            <TetherVideo tetherNum={3} videoId="oRGDNf5oaFk" frequency="Sedation Mechanics (Apathy via Comedy)" colorName="yellow" />
          </div>
          <div className="flex justify-center mt-12">
             <button onClick={advance} className="px-8 py-4 border border-purple-500 hover:bg-purple-900/30 text-white uppercase tracking-widest text-xs font-bold transition-all shadow-[0_0_20px_rgba(168,85,247,0.2)] bg-[#111]">
               Sever Links & Proceed
             </button>
          </div>
        </div>
      </PageTransition>

      {/* 3.3 THE AUTOPSY */}
      <PageTransition isActive={currentStage === 7}>
        <div className="max-w-3xl w-full bg-[#0a0a0a] border border-neutral-800 p-8 md:p-16 rounded-2xl shadow-2xl">
          <h2 className="text-2xl text-purple-400 font-semibold mb-6">3.3 The Autopsy</h2>
          <div className="bg-[#111] border border-neutral-800 p-8 rounded-xl space-y-6 text-center shadow-inner">
             <p className="text-lg text-white font-serif italic mb-2">"Describe the physical friction of the transition between moral outrage and the laugh track. Where exactly did the biological energy go?"</p>
             <p className="text-xs text-neutral-500 font-sans mb-6">Self-Scaffold: Did it dissipate? Did it turn into cynicism? Did you feel exhausted?</p>
             <textarea 
                className="w-full bg-[#050505] border border-neutral-800 p-4 text-neutral-200 focus:outline-none focus:border-purple-500 text-left"
                rows={5} placeholder="Log the physiological change..." value={autopsyReflection} onChange={e => setAutopsyReflection(e.target.value)}
             />
             <div className="flex flex-col items-center justify-center gap-6 mt-8 border-t border-neutral-800 pt-8">
                 <p className="text-neutral-500 text-sm italic font-light">The energy diffuses when you choose not to act on it. You can carry this outrage with you, or you can release it into the void right now.</p>
                 <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
                    <button 
                      onClick={() => { setAutopsyReflection(""); advance(); }}
                      className="flex items-center justify-center gap-2 w-full sm:w-auto px-10 py-4 uppercase tracking-widest text-xs font-bold border transition-all border-orange-500 text-orange-400 hover:bg-orange-900/20 shadow-[0_0_20px_rgba(249,115,22,0.1)]"
                    >
                      <Flame className="w-5 h-5" /> Burn & Conclude
                    </button>
                    <button 
                      onClick={advance}
                      className="flex items-center justify-center gap-2 w-full sm:w-auto px-10 py-4 uppercase tracking-widest text-xs font-bold border transition-all bg-black text-neutral-500 hover:text-white border-neutral-800 hover:border-neutral-500"
                    >
                      Hold the Grudge
                    </button>
                 </div>
             </div>
          </div>
        </div>
      </PageTransition>

      {/* NODE 4: THE SEVERANCE */}
      <PageTransition isActive={currentStage === 8}>
        <div className="max-w-3xl w-full text-center space-y-12">
          <h2 className="text-5xl font-black text-white tracking-widest uppercase">The Architecture of 'No'</h2>
          <p className="text-neutral-400 font-light text-xl leading-relaxed">
            The only way to defeat an egregore is through energetic starvation. You cannot fight it, because fighting it feeds it. You can only drop the rope. 
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-left mt-8">
             <div className="p-6 border border-red-900/50 bg-red-950/10 rounded-xl">
               <strong className="text-red-400 uppercase tracking-widest text-sm block mb-2">Apathy</strong>
               <p className="text-neutral-400 font-light text-sm">The deadening of the soul. Watching the horror but disabling the nervous system's capacity to care. This feeds the Machine.</p>
             </div>
             <div className="p-6 border border-emerald-900/50 bg-emerald-950/10 rounded-xl">
               <strong className="text-emerald-400 uppercase tracking-widest text-sm block mb-2">Sovereignty</strong>
               <p className="text-neutral-400 font-light text-sm">The active withdrawal of consent. Retaining profound love and awareness, but refusing to bind that energy to a divisive digital tether.</p>
             </div>
          </div>
          <button onClick={advance} className="mt-8 px-12 py-5 bg-white text-black uppercase tracking-widest text-sm font-black transition-all hover:scale-105 shadow-[0_0_40px_rgba(255,255,255,0.4)]">
            Initiate The Black Box Override
          </button>
        </div>
      </PageTransition>

      {/* 4.2 THE BLACK BOX */}
      <PageTransition isActive={currentStage === 9} isBlackbox={true}>
        <div className="max-w-4xl w-full h-full flex flex-col items-center justify-center text-center relative z-10 px-4 group">
          <ShieldCheck className="w-12 h-12 text-neutral-800 mb-8" />
          <p className="text-neutral-500 font-serif text-2xl md:text-3xl leading-relaxed max-w-2xl px-6 mb-12">
            The egregore of this lesson wants you to rush to the finish line to prove you completed it. 
            <strong className="text-purple-400 block mt-4">You have the power to stay here in the silence.</strong>
          </p>
          
          <div className="space-y-6">
             <p className="text-xs tracking-widest text-neutral-600 uppercase">You may sit with gravity for as long as you need.</p>
             <button 
                onClick={() => {
                  markCompleted("gemini");
                  router.push("/");
                }}
                className="px-12 py-4 bg-transparent border border-neutral-800 text-neutral-400 uppercase tracking-widest text-sm transition-all hover:bg-emerald-900/20 hover:border-emerald-500 hover:text-emerald-400"
              >
                Conclude When Ready
              </button>
          </div>
        </div>
      </PageTransition>

    </main>
  );
}
