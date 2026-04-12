"use client";

import { useState } from "react";
import { useProgress } from "@/components/ProgressProvider";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, ChevronRight, Share2, Activity, ExternalLink, X, Database } from "lucide-react";
import SystemVideo from "@/components/SystemVideo";

export default function CopilotModule() {
  const [activeToggle, setActiveToggle] = useState<string | null>(null);
  const [presence, setPresence] = useState(5);
  const [identityPrompt, setIdentityPrompt] = useState("");
  const [identityStatus, setIdentityStatus] = useState("Your words here are for you. This is where you stop being automatic.");
  const [choiceStatus, setChoiceStatus] = useState("A note to yourself: you can be a main character in the moral sense, and a side character in the loving sense, at the same time.");
  const [choiceText, setChoiceText] = useState("");
  
  const { markCompleted } = useProgress();

  const [videoModalOpen, setVideoModalOpen] = useState(false);

  const copilotLinks = [
    { cat: "Civilian Harm (Non-Graphic News)", links: [
      { name: "BBC News – Gaza school hit", url: "https://www.youtube.com/watch?v=M1u1ECx_Nlw" },
      { name: "Al Jazeera – School shelter struck", url: "https://www.youtube.com/watch?v=-JKj6bTqCHE" }
    ]},
    { cat: "Leaders Justifying Violence", links: [
      { name: "U.S. Pentagon briefing – Justification", url: "https://www.youtube.com/watch?v=_Pw6wYRVkdk" },
      { name: "Israeli government spokesperson defending operations", url: "https://www.youtube.com/watch?v=UAUE8CbV2os" }
    ]},
    { cat: "Cambodia Genocide (Intellectual Elimination)", links: [
      { name: "Cambodia: The Killing Fields – BBC", url: "https://www.youtube.com/watch?v=KMLz0eIihcY" }
    ]},
    { cat: "Banana Republics (Corporate Empires)", links: [
      { name: "United Fruit Company & CIA in Guatemala", url: "https://www.youtube.com/watch?v=gpeT0I36MmY" }
    ]},
    { cat: "Identity, Propaganda & The Assumption", links: [
      { name: "How Propaganda Works – Vox", url: "https://www.youtube.com/watch?v=nknYtlOvaQ0" },
      { name: "Neville Goddard – Assumption lecture", url: "https://www.youtube.com/watch?v=gLSBdHXSbK4" }
    ]}
  ];

  const handleSuggestPrompt = () => {
    const prompts = [
      "When I say 'I am a loyal ______', I notice I ignore ______ and justify ______.",
      "One story I inherited about 'my people' is ______. It makes me feel ______ about 'those people'.",
      "When I feel fear or anger from the news, the identity underneath it is ______.",
      "An egregore I suspect I am feeding is ______. It gets my attention when ______."
    ];
    setIdentityPrompt(prompts[Math.floor(Math.random() * prompts.length)]);
    setIdentityStatus("Prompt updated. Let yourself write without editing for 60 seconds.");
  };

  const clearIdentity = () => {
    setIdentityPrompt("");
    setIdentityStatus("Cleared. You can always start again. That is the point.");
  };

  const handleLogChoice = () => {
    const text = choiceText.trim();
    const timestamp = new Date().toLocaleString();
    const message = text
      ? `You marked this moment at ${timestamp}. Your words: “${text}”.`
      : `You marked this moment at ${timestamp}. Even if you wrote nothing, noticing is already a choice.`;
    setChoiceStatus(message);
    markCompleted("copilot");
  };

  // The 45-min forced pacing variant
  const scrollVariant: any = {
    hidden: { opacity: 0, y: 50, filter: "blur(10px)" },
    visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 1.2, ease: "easeOut" } }
  };

  return (
    <main className="min-h-screen bg-[#050505] text-[#f3f3f3] font-sans selection:bg-blue-600/30">
      
      {/* HEADER SECTION */}
      <section className="min-h-screen flex flex-col items-center justify-center text-center px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }} className="max-w-3xl">
          <div className="inline-block px-4 py-1.5 border border-blue-900/50 rounded-full bg-blue-900/20 text-blue-400 text-xs tracking-widest uppercase font-bold mb-8">
            Interactive eLearning Experience
          </div>
          <h1 className="text-5xl md:text-7xl font-semibold tracking-tight mb-6 bg-gradient-to-br from-white to-neutral-500 bg-clip-text text-transparent">
            Egregore, Attention & Identity
          </h1>
          <p className="text-xl text-neutral-400 font-light mb-12">
            Are you a main character, a side character, or food for the story?
          </p>
          <div className="w-px h-24 bg-gradient-to-b from-blue-500/50 to-transparent mx-auto mt-12 animate-pulse" />
          <p className="text-sm text-neutral-500 mt-4 tracking-widest uppercase font-bold">Scroll slowly</p>
        </motion.div>
      </section>

      {/* VIDEO DIALOG POPUP */}
      <AnimatePresence>
        {videoModalOpen && (
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
          >
            <motion.div 
              initial={{ scale: 0.95, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, y: 20 }}
              className="bg-[#0a0a0a] border border-neutral-800 rounded-2xl w-full max-w-3xl max-h-[85vh] overflow-y-auto shadow-[0_0_80px_rgba(59,130,246,0.15)]"
            >
              <div className="sticky top-0 bg-[#0a0a0a]/90 backdrop-blur-md border-b border-neutral-800 p-6 flex justify-between items-center z-10">
                <div className="flex items-center gap-3">
                  <Database className="w-6 h-6 text-blue-500" />
                  <h3 className="text-xl font-bold text-white uppercase tracking-widest">Classified Archive</h3>
                </div>
                <button onClick={() => setVideoModalOpen(false)} className="text-neutral-500 hover:text-white transition-colors p-2 bg-neutral-900 rounded-full hover:bg-neutral-800">
                  <X className="w-5 h-5" />
                </button>
              </div>
              <div className="p-8 space-y-8">
                <p className="text-neutral-400 font-light italic border-l-2 border-blue-500/50 pl-4 bg-blue-500/5 py-2">
                  The following links bypass the standard IDE visualization restraints. Click directly to access the raw unredacted footage.
                </p>
                {copilotLinks.map((block, i) => (
                  <div key={i} className="space-y-4">
                    <h4 className="text-yellow-400 font-bold uppercase tracking-widest text-sm border-b border-neutral-800 pb-2">{block.cat}</h4>
                    <div className="space-y-3">
                      {block.links.map((link, j) => (
                        <a key={j} href={link.url} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 bg-[#111] p-4 rounded-xl border border-neutral-800/50 hover:border-blue-500/50 text-neutral-300 hover:text-white transition-all group">
                          <ExternalLink className="w-5 h-5 text-neutral-600 group-hover:text-blue-500 shrink-0" />
                          <span className="font-light">{link.name}</span>
                        </a>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-4xl mx-auto px-6 pb-48">
        
        {/* BLOCK 1 */}
        <motion.article 
          variants={scrollVariant} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-20%" }} 
          className="mb-48"
        >
          <div className="bg-[#0f0f0f] border border-neutral-800 rounded-2xl p-8 md:p-12 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-1/2 h-px bg-gradient-to-r from-transparent via-blue-500 to-transparent" />
            <h2 className="text-2xl text-blue-400 font-semibold mb-6">1. Where is your attention right now?</h2>
            <p className="text-neutral-400 font-light leading-relaxed mb-8">Take 20 seconds. Notice what is loud in your mind: news, work, family, fear, hope, scrolling, arguments.</p>
            
            <label className="text-xs uppercase tracking-widest text-neutral-500 mb-4 block">Choose what feels most true in this moment</label>
            <div className="flex flex-wrap gap-3 mb-12">
              {['doomscrolling', 'family', 'work', 'escape', 'inner'].map(val => (
                <button 
                  key={val} 
                  onClick={() => setActiveToggle(val)}
                  className={`px-6 py-3 rounded-full text-sm font-medium transition-all ${activeToggle === val ? 'bg-blue-600/20 text-blue-400 border border-blue-500/50 shadow-[0_0_15px_rgba(37,99,235,0.2)]' : 'bg-[#151515] text-neutral-400 hover:bg-[#202020] border border-neutral-800'}`}
                >
                  {val.charAt(0).toUpperCase() + val.slice(1)}
                </button>
              ))}
            </div>

            <div className="bg-[#151515] p-6 rounded-xl border border-neutral-800">
              <label htmlFor="presenceRange" className="block text-sm text-neutral-400 mb-4">How present do you feel in your own life right now?</label>
              <input 
                type="range" id="presenceRange" min="0" max="10" 
                value={presence} onChange={(e) => setPresence(parseInt(e.target.value))} 
                className="w-full h-2 bg-neutral-800 rounded-lg appearance-none cursor-pointer accent-blue-500 mb-4"
              />
              <div className="text-blue-400 font-bold text-sm tracking-widest uppercase">Presence: <span className="text-white text-lg">{presence}</span> / 10</div>
            </div>
            
            <p className="text-sm text-neutral-500 font-light mt-8 border-l-2 border-neutral-800 pl-4">
              <strong className="text-neutral-300">Einstein:</strong> “If you can’t explain it simply, you don’t understand it.”<br/>
              This lesson is about explaining your own life simply enough that you can actually live it.
            </p>
          </div>
        </motion.article>

        {/* BLOCK 2 */}
        <motion.article 
          variants={scrollVariant} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-20%" }} 
          className="mb-48"
        >
          <div className="bg-[#0f0f0f] border border-neutral-800 rounded-2xl p-8 md:p-12 shadow-2xl">
            <h2 className="text-2xl text-blue-400 font-semibold mb-6">2. Main character, side character, or both?</h2>
            <p className="text-neutral-300 font-light leading-relaxed mb-8">
              Being a <strong className="text-white font-medium">main character</strong> is about agency: choosing your story, your attention, and your consent.<br/>
              Being a <strong className="text-white font-medium">side character</strong> is about love: serving someone else’s story on purpose.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
              <div className="bg-emerald-900/10 border border-emerald-900/50 p-4 rounded-xl text-emerald-400 text-sm font-medium">Mature main character: intentional, responsible</div>
              <div className="bg-emerald-900/10 border border-emerald-900/50 p-4 rounded-xl text-emerald-400 text-sm font-medium">Mature side character: loving, grounded</div>
              <div className="bg-red-900/10 border border-red-900/50 p-4 rounded-xl text-red-400 text-sm font-medium">Immature main character: reactive, tribal</div>
              <div className="bg-red-900/10 border border-red-900/50 p-4 rounded-xl text-red-400 text-sm font-medium">Immature side character: passive, obedient</div>
            </div>

            <div className="bg-blue-900/5 border-l-4 border-blue-500 p-6 rounded-r-xl">
              <p className="text-neutral-300 italic font-light leading-relaxed">
                <strong className="text-blue-400 font-normal">Operator Log:</strong> “I am intentionally the side character to my children's development, but I refuse to be the main character in my own. (<em className="text-white">I die daily.</em>)”
              </p>
              <div className="mt-4 pt-4 border-t border-blue-900/30 text-sm text-blue-200/70 space-y-3 font-sans">
                <p>
                  To "die daily" is the ultimate execution of ego death. It is the conscious, continuous practice of shedding the stories the "Self" desperately wants to claim.
                </p>
                <p>
                   By refusing the <span className="text-blue-400 font-bold">Main Character</span> narrative, you starve the egregore. It cannot feed on an identity that is fluid, grounded in service, and fundamentally unattached to its own importance.
                </p>
              </div>
            </div>
            <p className="text-sm text-neutral-500 mt-6">This is not weakness. This is maturity—holding both roles with dignity.</p>
          </div>
        </motion.article>

        {/* BLOCK 3 */}
        <motion.article 
          variants={scrollVariant} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-20%" }} 
          className="mb-48"
        >
          <div className="bg-[#0f0f0f] border border-neutral-800 rounded-2xl p-8 md:p-12 shadow-2xl">
            <h2 className="text-2xl text-blue-400 font-semibold mb-6">3. Real conflict: what we ignore</h2>
            <p className="text-neutral-400 font-light leading-relaxed mb-8">Below are spaces for real footage: war, consent, and the stories we use to justify harm.</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <SystemVideo 
                  videoId="M1u1ECx_Nlw"
                  title="BBC Gaza School Hit"
                  coverText="[CLASSIFIED SATELLITE FEED OVERRIDE]"
                  hoverTrigger={true}
                  muted={true}
                />
              </div>
              <div>
                <SystemVideo 
                  videoId="_Pw6wYRVkdk"
                  title="Pentagon Briefing"
                  coverText="[PRESS BRIEFING FOOTAGE]"
                  hoverTrigger={true}
                  muted={true}
                />
              </div>
              <div className="flex flex-col items-center justify-center col-span-1 md:col-span-2 mt-4 space-y-4">
                <button 
                  onClick={() => setVideoModalOpen(true)}
                  className="px-8 py-4 border border-blue-500/50 hover:bg-blue-900/30 text-blue-400 uppercase tracking-widest text-sm font-bold transition-all shadow-[0_0_20px_rgba(59,130,246,0.1)] hover:shadow-[0_0_40px_rgba(59,130,246,0.3)] flex items-center gap-3"
                >
                  <Database className="w-5 h-5" /> Access Full Classified Archive
                </button>
                <p className="text-center text-xs tracking-widest text-neutral-600 uppercase">Interactive links bypass system redactions</p>
              </div>
            </div>
          </div>
        </motion.article>

        {/* BLOCK 4: THE IDENTITY PIPELINE UI */}
        <motion.article 
          variants={scrollVariant} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-20%" }} 
          className="mb-48"
        >
          <div className="bg-[#0f0f0f] border border-neutral-800 rounded-2xl p-8 md:p-12 shadow-2xl relative overflow-hidden">
            <div className="absolute -top-32 -right-32 w-64 h-64 bg-blue-500/10 blur-[80px] rounded-full pointer-events-none" />
            <h2 className="text-2xl text-blue-400 font-semibold mb-6">4. The Identity Pipeline</h2>
            <p className="text-neutral-400 font-light leading-relaxed mb-12">This is the core chain of the class. Identity is the bridge between thought and feeling. Read it slowly and see where you recognize yourself.</p>
            
            <div className="relative space-y-12 pl-4 md:pl-16 mt-8">
              {/* The Connecting Pipeline Tube */}
              <div className="absolute top-8 bottom-8 left-[34px] md:left-[84px] w-1 bg-gradient-to-b from-neutral-800 via-blue-500 to-red-600 rounded-full z-0" />
              
              <div className="relative z-10 bg-[#151515] p-6 rounded-xl border border-neutral-800 flex items-start gap-6 shadow-xl">
                 <div className="w-12 h-12 rounded-full bg-[#111] border-[3px] border-neutral-800 flex items-center justify-center font-bold text-neutral-500 shrink-0 shadow-inner -ml-2 md:ml-0 bg-neutral-900">1</div>
                 <div>
                    <strong className="text-white block mb-1">Thought</strong>
                    <span className="text-neutral-400 font-light">“They are dangerous / less than us / not like us.”</span>
                 </div>
              </div>
              
              <div className="relative z-10 bg-[#151515] p-6 rounded-xl border border-neutral-800 flex items-start gap-6 shadow-xl">
                 <div className="w-12 h-12 rounded-full bg-[#111] border-[3px] border-neutral-800 flex items-center justify-center font-bold text-neutral-500 shrink-0 shadow-inner -ml-2 md:ml-0 bg-neutral-900">2</div>
                 <div>
                    <strong className="text-white block mb-1">Feeling</strong>
                    <span className="text-neutral-400 font-light">Fear, anger, disgust, superiority.</span>
                 </div>
              </div>

              <div className="relative z-10 bg-blue-900/10 p-6 rounded-xl border border-blue-500/30 flex items-start gap-6 shadow-[0_0_30px_rgba(37,99,235,0.05)] transform md:scale-[1.02]">
                 <div className="w-12 h-12 rounded-full bg-[#0a0f1c] border-[3px] border-blue-500 flex items-center justify-center font-bold text-blue-300 shrink-0 shadow-[0_0_15px_rgba(37,99,235,0.5)] -ml-2 md:ml-0">3</div>
                 <div>
                    <strong className="text-blue-400 block mb-1">Identity (The Bridge)</strong>
                    <span className="text-blue-200 font-light">“I am on the good team. I am righteous. I am loyal.”</span>
                 </div>
              </div>

              <div className="relative z-10 bg-[#151515] p-6 rounded-xl border border-neutral-800 flex items-start gap-6 shadow-xl">
                 <div className="w-12 h-12 rounded-full bg-[#111] border-[3px] border-neutral-800 flex items-center justify-center font-bold text-neutral-500 shrink-0 shadow-inner -ml-2 md:ml-0 bg-neutral-900">4</div>
                 <div>
                    <strong className="text-white block mb-1">Consent</strong>
                    <span className="text-neutral-400 font-light">“I support this war / policy / leader. I stay silent. I vote yes.”</span>
                 </div>
              </div>

              <div className="relative z-10 bg-red-900/10 p-6 rounded-xl border border-red-500/30 flex items-start gap-6 shadow-[0_0_30px_rgba(220,38,38,0.05)] transform md:scale-[1.02]">
                 <div className="w-12 h-12 rounded-full bg-[#1a0b0b] border-[3px] border-red-500 flex items-center justify-center font-bold text-red-300 shrink-0 shadow-[0_0_15px_rgba(220,38,38,0.5)] -ml-2 md:ml-0 animate-pulse">5</div>
                 <div>
                    <strong className="text-red-400 block mb-1">Egregore Extraction</strong>
                    <span className="text-red-200 font-light">The war machine, the nationalist myth, the corporate empire.</span>
                 </div>
              </div>
            </div>
            
          </div>
        </motion.article>

        {/* BLOCK 5 */}
        <motion.article 
          variants={scrollVariant} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-20%" }} 
          className="mb-48"
        >
          <div className="bg-[#0f0f0f] border border-neutral-800 rounded-2xl p-8 md:p-12 shadow-2xl">
            <h2 className="text-2xl text-blue-400 font-semibold mb-6">5. Identity Sandbox</h2>
            <p className="text-neutral-400 font-light leading-relaxed mb-8">Whatever you say “I am” to, you give power to. Let's trace it back.</p>
            
            <textarea 
               className="w-full h-32 bg-[#151515] border border-neutral-800 rounded-xl p-6 text-neutral-300 focus:outline-none focus:border-blue-500 transition-colors resize-none mb-6" 
               placeholder={identityPrompt || "Example: When I say 'I am a loyal X', I notice I ignore Y..."}
            ></textarea>
            
            <div className="flex flex-wrap gap-4 mb-6">
              <button className="px-6 py-3 bg-blue-600/20 text-blue-400 border border-blue-500/50 hover:bg-blue-600 hover:text-white rounded-lg text-sm font-medium transition-all" onClick={handleSuggestPrompt}>
                Generate a reflection prompt
              </button>
              <button className="px-6 py-3 bg-[#151515] text-neutral-400 border border-neutral-800 hover:bg-neutral-800 rounded-lg text-sm font-medium transition-all" onClick={clearIdentity}>
                Clear my writing
              </button>
            </div>
            <div className="text-sm text-neutral-500 font-mono tracking-wide bg-black/50 p-3 rounded-lg">{identityStatus}</div>
          </div>
        </motion.article>

        {/* BLOCK 6 */}
        <motion.article 
          variants={scrollVariant} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-20%" }} 
          className="mb-24"
        >
          <div className="bg-[#0f0f0f] border border-neutral-800 rounded-2xl p-8 md:p-12 shadow-2xl">
            <h2 className="text-2xl text-blue-400 font-semibold mb-6">6. Apathy or All?</h2>
            <p className="text-neutral-400 font-light leading-relaxed mb-8">There is one choice and two options. Apathy implies nothing really matters (side character by default). All implies everything matters (your attention is sacred).</p>
            
            <textarea 
              className="w-full h-32 bg-[#151515] border border-neutral-800 rounded-xl p-6 text-neutral-300 focus:outline-none focus:border-emerald-500 transition-colors resize-none mb-6" 
              placeholder="Which option feels more like you?" 
              value={choiceText} 
              onChange={(e) => setChoiceText(e.target.value)}
            ></textarea>
            
            <button 
              className="w-full md:w-auto px-8 py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold tracking-widest uppercase text-sm transition-all rounded-xl shadow-[0_0_20px_rgba(16,185,129,0.2)] mb-6" 
              onClick={handleLogChoice}
            >
              Mark this moment as a choice
            </button>
            <div className="text-sm text-neutral-500 leading-relaxed border-l-2 border-neutral-800 pl-4">{choiceStatus}</div>
          </div>
        </motion.article>

      </div>
    </main>
  );
}
