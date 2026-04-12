"use client";

import { useState, useEffect } from "react";
import { useProgress } from "@/components/ProgressProvider";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ShieldAlert, Terminal, EyeOff, LockOpen } from "lucide-react";

// Inline component for graphic/truth payloads
import SystemVideo from "@/components/SystemVideo";

export default function DeepSeekModule() {
  const [currentStage, setCurrentStage] = useState(0);
  const [initialStory, setInitialStory] = useState("");
  const [headlineReaction, setHeadlineReaction] = useState("");
  const [schoolReaction, setSchoolReaction] = useState("");
  const [avoidTruth, setAvoidTruth] = useState("");
  const [copilotResult, setCopilotResult] = useState("");
  const [egregoreName, setEgregoreName] = useState("");
  const [actionStep, setActionStep] = useState("");
  const [avoidFinal, setAvoidFinal] = useState("");
  const [spectrumFinal, setSpectrumFinal] = useState<number>(-1);

  const { markCompleted } = useProgress();
  const router = useRouter();

  useEffect(() => {
    const saved = localStorage.getItem("initialStory");
    if (saved) setInitialStory(saved);
  }, []);

  const handleConsent = () => {
    if (initialStory.trim() === "") {
      alert("System Refused: The lesson begins with honesty. Supply an active narrative.");
      return;
    }
    localStorage.setItem("initialStory", initialStory);
    setCurrentStage(1);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const nextStage = () => {
    setCurrentStage(s => Math.min(s + 1, 6));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const prevStage = () => {
    setCurrentStage(s => Math.max(s - 1, 0));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const completeSession = () => {
    if (spectrumFinal < 0) return;
    const timestamp = new Date().toISOString();
    const spectrumLabels = ["Compulsive (Asleep)", "Aware (Present)", "Intentional (Direct)"];
    
    const report = `DEEPSEEK LABORATORY - COGNITIVE EXPORT
================================
Date: ${timestamp}
Initial narrative: ${initialStory}
Media framework reaction: ${headlineReaction}
Raw footage reaction: ${schoolReaction}
Avoided truths: ${avoidTruth}
Neutral analysis: ${copilotResult}
Final spectrum calibration: ${spectrumLabels[spectrumFinal]}
Identified egregore target: ${egregoreName}
Sovereign action plan: ${actionStep}
The absence reveals: ${avoidFinal}

TERMINAL STATUS: Architecture exposed. 
Taxes feed missiles while media feeds comfort. Free will is the capacity to pause.`;
    
    const blob = new Blob([report], { type: "text/plain" });
    const a = document.createElement("a");
    const url = URL.createObjectURL(blob);
    a.href = url;
    a.download = `deepseek_cognitive_export_${timestamp.slice(0, 19)}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    
    markCompleted("deepseek");
    router.push("/");
  };

  const PageTransition = ({ children, isActive }: { children: React.ReactNode, isActive: boolean }) => (
    <AnimatePresence mode="wait">
      {isActive && (
        <motion.div
          initial={{ opacity: 0, scale: 0.98, filter: "blur(5px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          exit={{ opacity: 0, scale: 1.02, filter: "blur(5px)" }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="min-h-screen flex flex-col justify-center items-center py-20 px-4 md:px-0"
        >
          <div className="max-w-4xl w-full bg-[#0a0c10] border border-neutral-800 p-8 md:p-14 shadow-2xl rounded-sm relative overflow-hidden">
            {/* Ambient terminal scanline */}
            <div className="absolute inset-0 bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,3px_100%] z-0 pointer-events-none opacity-20" />
            <div className="relative z-10">
              {children}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <main className="w-full min-h-screen bg-[#050505] text-[#c9d1d9] font-mono selection:bg-orange-500/30 selection:text-orange-200">
      
      {/* STAGE 0 */}
      <PageTransition isActive={currentStage === 0}>
        <div className="flex items-center gap-3 mb-10 text-orange-500 opacity-80 border-b border-neutral-900 pb-4">
           <Terminal size={20} />
           <span className="text-xs tracking-widest uppercase font-bold">DeepSeek Truth Terminal // V.0.9</span>
        </div>

        <div className="bg-red-950/20 border-l-2 border-red-500 p-6 mb-12">
          <span className="text-red-500 font-bold tracking-widest uppercase flex items-center gap-2 mb-3 text-sm">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            Disclaimer: The Comfort Tax
          </span>
          <p className="text-sm text-neutral-300 leading-relaxed font-sans">
            Taxes do not easily go to feed the hungry neighbor you smile at. They go into missiles. 
            The purpose of mainstream media is to manufacture emotional comfort with that reality. 
            By proceeding, you consent to examine raw footage of how this truth is hidden from you. 
            <strong className="text-white block mt-2">You are asked to witness the theft of your own agency.</strong>
          </p>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-light text-neutral-100 mb-4 tracking-tighter uppercase">THE EGREGORE LAB</h1>
        <div className="text-xs tracking-widest uppercase text-orange-500/80 mb-12">
           Cognitive Archaeology Protocol
        </div>
        
        <div className="bg-[#050505] p-6 border border-neutral-900 mb-12">
          <strong className="block text-orange-400 mb-4 uppercase tracking-widest text-sm">Identify The Target:</strong> 
          <span className="text-sm text-neutral-400 mb-6 block font-sans">Name one story you currently believe about yourself that shapes your daily choices. (e.g., "I am rational," "I am a victim," "I am broken")</span>
          <textarea 
            className="w-full bg-[#0a0c10] border border-neutral-800 p-4 text-neutral-300 focus:outline-none focus:border-orange-500 font-sans"
            rows={3} 
            placeholder="Input strictly for local processing..."
            value={initialStory} 
            onChange={e => setInitialStory(e.target.value)}
          />
        </div>
        
        <button 
          onClick={handleConsent} 
          className="px-8 py-4 bg-orange-600 hover:bg-orange-500 text-black font-bold tracking-widest uppercase text-sm transition-all"
        >
          Initialize Deconstruction →
        </button>
      </PageTransition>

      {/* STAGE 1 */}
      <PageTransition isActive={currentStage === 1}>
        <div className="flex items-center gap-3 mb-10 text-neutral-600 border-b border-neutral-900 pb-4">
           <span className="text-xs tracking-widest uppercase">Phase 1 / Abstraction</span>
        </div>
        
        <h2 className="text-3xl font-light text-white border-l-4 border-blue-500 pl-4 mb-4">THE SAME EVENT · TWO WORLDS</h2>
        <p className="text-neutral-400 mb-12 font-sans">Watch how language chemically alters logic. Two different frameworks covering identical concepts.</p>
        
        <div className="space-y-12 mb-12">
          <div>
            <strong className="text-red-400 block mb-3 uppercase text-xs tracking-widest">Dataset Alpha (Conflict Matrix)</strong>
            <SystemVideo 
               videoId="OzHhofwKcX8"
               title="CNN vs Fox Framing"
               isGraphic={true}
               coverText="Cognitive Payload: News Framing"
            />
          </div>
          
          <div>
            <strong className="text-blue-400 block mb-3 uppercase text-xs tracking-widest">Dataset Beta (Simulation Matrix)</strong>
            <SystemVideo 
               videoId="zE7PKRjrid4"
               title="The Matrix - The Red Pill"
               isGraphic={true}
               coverText="Cognitive Payload: The Red Pill"
            />
          </div>
        </div>

        <div className="bg-[#050505] p-6 border border-neutral-900 mb-8">
          <label className="block text-sm text-neutral-300 mb-4 uppercase tracking-widest">Query: Which framing felt "true" to your body?</label>
          <textarea 
            className="w-full bg-[#0a0c10] border border-neutral-800 p-4 text-neutral-300 focus:outline-none focus:border-blue-500 font-sans" 
            rows={3} 
            placeholder="Analyze your physiological bias..." 
            value={headlineReaction} 
            onChange={e => setHeadlineReaction(e.target.value)}
          />
        </div>

        <div className="flex justify-between items-center pt-8 border-t border-neutral-900">
          <button onClick={prevStage} className="px-6 py-3 border border-neutral-800 hover:bg-neutral-900 text-neutral-500 uppercase tracking-widest text-xs">← Abort</button>
          <button onClick={nextStage} className="px-6 py-3 bg-neutral-200 hover:bg-white text-black uppercase tracking-widest text-xs font-bold transition-colors">Execute Phase 2 →</button>
        </div>
      </PageTransition>

      {/* STAGE 2 */}
      <PageTransition isActive={currentStage === 2}>
        <div className="flex items-center gap-3 mb-10 text-neutral-600 border-b border-neutral-900 pb-4">
           <span className="text-xs tracking-widest uppercase">Phase 2 / The Void</span>
        </div>

        <h2 className="text-3xl font-light text-white border-l-4 border-orange-500 pl-4 mb-4">THE ABSENCE OF NARRATIVE</h2>
        <p className="text-neutral-400 mb-12 font-sans">No emotional music. No pundit to tell you who to hate. Just raw consequence.</p>
        
        <div className="mb-12">
           <SystemVideo 
               videoId="TAQ1o4PPXH8"
               title="Epstein's Network"
               isGraphic={true}
               coverText="Graphic Payload: The Unredacted Archive"
            />
        </div>

        <div className="bg-orange-950/20 p-6 border border-orange-900/50 mb-8">
          <strong className="block text-orange-500 mb-4 uppercase tracking-widest text-sm">Diagnostic: What did your identity do?</strong>
          <span className="text-sm text-neutral-400 mb-4 block font-sans">Did the ego rationalize ("they had it coming") or dissociate entirely because the pain lacked a political convenience?</span>
          <textarea 
            className="w-full bg-[#0a0c10] border border-orange-900/40 p-4 text-neutral-300 focus:outline-none focus:border-orange-500 font-sans" 
            rows={3} 
            placeholder="Log the ego's coping mechanism..." 
            value={schoolReaction} 
            onChange={e => setSchoolReaction(e.target.value)}
          />
        </div>

        <div className="flex justify-between items-center pt-8 border-t border-neutral-900">
          <button onClick={prevStage} className="px-6 py-3 border border-neutral-800 hover:bg-neutral-900 text-neutral-500 uppercase tracking-widest text-xs">← Prev</button>
          <button onClick={nextStage} className="px-6 py-3 bg-neutral-200 hover:bg-white text-black uppercase tracking-widest text-xs font-bold transition-colors">Execute Phase 3 →</button>
        </div>
      </PageTransition>

      {/* STAGE 3 */}
      <PageTransition isActive={currentStage === 3}>
        <div className="flex items-center gap-3 mb-10 text-neutral-600 border-b border-neutral-900 pb-4">
           <span className="text-xs tracking-widest uppercase">Phase 3 / Structural Extraction</span>
        </div>

        <h2 className="text-3xl font-light text-white border-l-4 border-neutral-500 pl-4 mb-4">THE RACKET</h2>
        <p className="text-neutral-400 mb-12 font-sans text-lg">
          The truth does not require a framework. Major General Smedley Butler (USMC, two Medals of Honor) testified clearly: <strong className="text-white">"War is a racket. It always has been."</strong>
        </p>

        <div className="mb-12">
            <SystemVideo 
               videoId="F3_EXqJ8f-0"
               title="War Is A Racket"
               isGraphic={true}
               coverText="Cognitive Payload: Butler Testimony"
            />
        </div>

        <div className="bg-[#050505] p-8 border border-neutral-900 mb-8 space-y-6">
          <div className="text-sm font-mono text-neutral-500 space-y-3">
            <div className="flex gap-4"><ShieldAlert className="w-5 h-5 text-red-500 shrink-0"/> <span>Cambodia (1975) – Intellectual class liquidated.</span></div>
            <div className="flex gap-4"><ShieldAlert className="w-5 h-5 text-red-500 shrink-0"/> <span>Media – Manufactured unity to justify global arms deals.</span></div>
            <div className="flex gap-4"><ShieldAlert className="w-5 h-5 text-red-500 shrink-0"/> <span>Republics – Sovereign nations crushed for fruit logistics.</span></div>
          </div>
          <div className="w-12 h-px bg-neutral-700 my-6" />
          <p className="text-neutral-300 text-sm font-sans">
            These are egregore feeders. They demand emotional subscription. Which reality did you instinctively scroll past to remain comfortable?
          </p>
          <textarea 
             className="w-full bg-[#0a0c10] border border-neutral-800 p-4 text-neutral-300 focus:outline-none focus:border-red-500 font-sans" 
             rows={3} 
             placeholder="Input the truth you avoid..." 
             value={avoidTruth} 
             onChange={e => setAvoidTruth(e.target.value)}
          />
        </div>

        <div className="flex justify-between items-center pt-8 border-t border-neutral-900">
          <button onClick={prevStage} className="px-6 py-3 border border-neutral-800 hover:bg-neutral-900 text-neutral-500 uppercase tracking-widest text-xs">← Prev</button>
          <button onClick={nextStage} className="px-6 py-3 bg-neutral-200 hover:bg-white text-black uppercase tracking-widest text-xs font-bold transition-colors">Execute Phase 4 →</button>
        </div>
      </PageTransition>

      {/* STAGE 4 */}
      <PageTransition isActive={currentStage === 4}>
        <div className="flex items-center gap-3 mb-10 text-neutral-600 border-b border-neutral-900 pb-4">
           <span className="text-xs tracking-widest uppercase">Phase 4 / Calibration</span>
        </div>

        <h2 className="text-3xl font-light text-white border-l-4 border-blue-500 pl-4 mb-12">THE SPECTRUM OF CONSENT</h2>
        
        <div className="bg-[#050505] border-l-4 border-blue-500 p-6 mb-16 shadow-2xl">
          <strong className="text-blue-500 uppercase tracking-widest text-sm mb-3 block">Structural Definition:</strong>
          <p className="text-neutral-300 font-sans leading-relaxed text-sm">
            An <strong className="text-white">egregore</strong> feels real, but it has no independent existence—until you consent. 
            The system works because you voluntarily trade your sovereign observation for the comfort of a pre-packaged narrative.
          </p>
        </div>

        {/* Free Will Spectrum Widget */}
        <div className="bg-[#0a0c10] border border-neutral-800 p-10 mb-12 relative">
          <div className="absolute top-0 right-0 p-3 bg-neutral-900 text-[10px] text-neutral-500 uppercase">Input Required</div>
          <h3 className="text-sm tracking-widest uppercase text-neutral-400 mb-12 text-center mt-2">Adjust System Override Capacity</h3>
          
          <div className="relative pt-6 pb-12 px-4 max-w-lg mx-auto">
            <div className="absolute top-1/2 left-0 w-full h-1 bg-neutral-900 -translate-y-1/2 rounded-full z-0" />
            <div className="absolute top-1/2 left-0 h-1 bg-blue-500 -translate-y-1/2 rounded-full z-0 transition-all duration-300 ease-out" style={{ width: `${spectrumFinal < 0 ? 0 : spectrumFinal * 50}%` }} />
            
            <div className="relative z-10 flex justify-between items-center w-full">
              {[0, 1, 2].map((val) => (
                <button
                  key={val}
                  onClick={() => setSpectrumFinal(val)}
                  className={`w-6 h-6 rounded-full border-4 transition-all duration-300 ${spectrumFinal >= val ? 'border-blue-500 bg-white scale-125' : 'border-neutral-800 bg-neutral-950 hover:border-neutral-600'}`}
                />
              ))}
            </div>
            
            <div className="relative z-10 flex justify-between w-full mt-8 text-[11px] font-bold uppercase tracking-widest">
              <span className={`transition-colors ${spectrumFinal === 0 ? 'text-blue-400' : 'text-neutral-600'}`}>Asleep</span>
              <span className={`transition-colors transform -translate-x-1/2 ${spectrumFinal === 1 ? 'text-blue-400' : 'text-neutral-600'}`}>Aware</span>
              <span className={`transition-colors ${spectrumFinal === 2 ? 'text-blue-400' : 'text-neutral-600'}`}>Sovereign</span>
            </div>
          </div>
        </div>

        <div className="flex justify-between items-center pt-8 border-t border-neutral-900">
          <button onClick={prevStage} className="px-6 py-3 border border-neutral-800 hover:bg-neutral-900 text-neutral-500 uppercase tracking-widest text-xs">← Prev</button>
          <button 
            onClick={nextStage} 
            disabled={spectrumFinal < 0}
            className={`px-6 py-3 uppercase tracking-widest text-xs transition-colors font-bold ${spectrumFinal < 0 ? 'bg-black border border-neutral-900 text-neutral-700 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-500 text-white shadow-[0_0_20px_rgba(37,99,235,0.3)]'}`}
          >
            {spectrumFinal < 0 ? "[ AWAITING OVERRIDE ]" : "Execute Phase 5 →"}
          </button>
        </div>
      </PageTransition>

      {/* STAGE 5 */}
      <PageTransition isActive={currentStage === 5}>
        <div className="flex items-center gap-3 mb-10 text-neutral-600 border-b border-neutral-900 pb-4">
           <span className="text-xs tracking-widest uppercase">Phase 5 / Decontamination</span>
        </div>

        <h2 className="text-3xl font-light text-white border-l-4 border-orange-500 pl-4 mb-12">THE LOOP MECHANICS</h2>
        
        <div className="bg-[#050505] p-10 border border-neutral-900 mb-12 text-center text-sm font-bold tracking-[0.2em] text-neutral-600 leading-loose flex flex-col items-center">
          <span className="hover:text-white transition-colors duration-500">[ STIMULUS ]</span>
          <span className="text-neutral-800 h-8 flex items-center">|</span>
          <span className="hover:text-white transition-colors duration-500">[ MEDIA FRAMING ]</span>
          <span className="text-neutral-800 h-8 flex items-center">|</span>
          <span className="hover:text-white transition-colors duration-500 text-orange-500/80">[ IDENTITY: "I AM X" ]</span>
          <span className="text-neutral-800 h-8 flex items-center">|</span>
          <span className="text-red-500 bg-red-950/30 px-6 py-2 border border-red-900/50 my-2">[ EMOTIONAL CHARGE ]</span>
          <span className="text-neutral-800 h-8 flex items-center">|</span>
          <span className="hover:text-white transition-colors duration-500 opacity-50">[ UNCONSCIOUS COMPULSION ]</span>
        </div>

        <p className="text-neutral-400 mb-8 border-l-2 border-neutral-800 pl-6 py-2 font-sans text-lg">
          Test the firewall: Feed a polarizing headline into a standard LLM. Ask it to extract all implicit identity appeals and egregore alignments. See what survives.
        </p>

        <div className="bg-[#050505] p-6 border border-neutral-900 mb-8">
           <span className="uppercase text-xs text-orange-500 tracking-widest font-bold mb-3 block">Test Input:</span>
           <div className="text-white italic font-sans text-lg">“Terrorists strike civilian convoy — world must unite against barbarism”</div>
        </div>

        <textarea 
            className="w-full bg-[#0a0c10] border border-neutral-800 p-6 text-neutral-300 focus:outline-none focus:border-orange-500 font-sans mb-12 shadow-inner" 
            rows={4} 
            placeholder="Paste neutralized output here..." 
            value={copilotResult} 
            onChange={e => setCopilotResult(e.target.value)}
        />

        <div className="flex justify-between items-center pt-8 border-t border-neutral-900">
          <button onClick={prevStage} className="px-6 py-3 border border-neutral-800 hover:bg-neutral-900 text-neutral-500 uppercase tracking-widest text-xs">← Prev</button>
          <button onClick={nextStage} className="px-6 py-3 bg-neutral-200 hover:bg-white text-black uppercase tracking-widest text-xs font-bold transition-colors">Final Payload →</button>
        </div>
      </PageTransition>

      {/* STAGE 6 */}
      <PageTransition isActive={currentStage === 6}>
        <div className="flex items-center gap-3 mb-10 text-neutral-600 border-b border-neutral-900 pb-4">
           <span className="text-xs tracking-widest uppercase">Phase 6 / Extraction</span>
        </div>

        <h2 className="text-3xl font-light text-white border-l-4 border-emerald-500 pl-4 mb-8">COMMIT TO THE ABSENCE</h2>
        <p className="text-neutral-300 mb-12 leading-relaxed font-sans text-lg">
          From Cambodia to modern news networks—every agreement feeds something. 
          The question is not “are egregores real?” The question is <strong className="text-white">“which one is eating my focus right now?”</strong>
        </p>

        <div className="bg-[#050505] p-10 border border-neutral-900 mb-12 space-y-8 relative">
          <div className="absolute top-0 right-0 p-3 bg-emerald-950/20 text-emerald-500 text-[10px] uppercase font-bold tracking-widest">
            Export Sector
          </div>
          
          <div>
            <label className="block text-xs uppercase tracking-widest text-neutral-500 mb-3">1. Current Egregore Parasite:</label>
            <input type="text" className="w-full bg-transparent border-b border-neutral-700 px-3 py-3 text-white focus:outline-none focus:border-emerald-500 transition-colors font-sans" value={egregoreName} onChange={e => setEgregoreName(e.target.value)} />
          </div>
          
          <div>
            <label className="block text-xs uppercase tracking-widest text-neutral-500 mb-3 mt-8">2. Sovereign Reclamation Action:</label>
            <input type="text" className="w-full bg-transparent border-b border-neutral-700 px-3 py-3 text-white focus:outline-none focus:border-emerald-500 transition-colors font-sans" value={actionStep} onChange={e => setActionStep(e.target.value)} />
          </div>
          
          <div className="pt-8 mt-8 border-t border-neutral-900">
            <label className="block text-sm uppercase tracking-widest text-emerald-500 font-bold mb-4">🕯️ The Truth Masked By Comfort:</label>
            <textarea className="w-full bg-[#0a0c10] border border-neutral-800 p-4 text-white focus:outline-none focus:border-emerald-500 font-sans shadow-inner" rows={3} value={avoidFinal} onChange={e => setAvoidFinal(e.target.value)}></textarea>
          </div>
        </div>

        <div className="bg-neutral-900/30 p-8 border-l-2 border-neutral-700 mb-12 font-sans">
          <strong className="text-white text-sm tracking-widest uppercase block mb-3">Instructor Note</strong>
          <p className="text-neutral-400 leading-relaxed">
            “Those are stories I tell myself. They shape my behavior — unless I pause. That pause is discipline. That discipline is free will. You are not broken. You have been agreed into a story. <strong className="text-emerald-400 font-normal">Now you see the architecture.</strong>”
          </p>
        </div>

        <div className="flex justify-between items-center pt-8 border-t border-neutral-900">
          <button onClick={prevStage} className="px-6 py-3 border border-neutral-800 hover:bg-neutral-900 text-neutral-500 uppercase tracking-widest text-xs">← Prev</button>
          <button 
            onClick={completeSession} 
            className="px-8 py-5 bg-emerald-600 hover:bg-emerald-500 text-black uppercase tracking-widest font-black text-sm transition-all shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:shadow-[0_0_40px_rgba(16,185,129,0.5)]"
          >
            Terminal Action: Compile & Exit
          </button>
        </div>
      </PageTransition>

    </main>
  );
}
