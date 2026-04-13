"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { useProgress } from "@/components/ProgressProvider";
import { CheckCircle } from "lucide-react";
import SummaryModal from "@/components/SummaryModal";
import { ModelSummaryId } from "@/data/summaries";

import EducatorResources from "@/components/EducatorResources";
import AICuratedResources from "@/components/AICuratedResources";

const modules = [
  {
    id: "gemini" as ModelSummaryId,
    title: "Gemini Edition",
    description: "The original immersive experience mapping the physics of the egregore.",
    path: "/gemini",
    color: "from-purple-500/20 to-purple-900/40",
    border: "border-purple-500/30",
    text: "text-purple-400",
    glow: "shadow-[0_0_40px_rgba(168,85,247,0.15)]",
  },
  {
    id: "copilot" as ModelSummaryId,
    title: "Windows Copilot",
    description: "An interactive focus on identity, conflict, and generative narrative control.",
    path: "/copilot",
    color: "from-yellow-500/20 to-yellow-900/40",
    border: "border-yellow-500/30",
    text: "text-yellow-400",
    glow: "shadow-[0_0_40px_rgba(234,179,8,0.15)]",
  },
  {
    id: "deepseek" as ModelSummaryId,
    title: "DeepSeek Edition",
    description: "A cognitive laboratory diving deep into free will and archival manipulation.",
    path: "/deepseek",
    color: "from-blue-500/20 to-blue-900/40",
    border: "border-blue-500/30",
    text: "text-blue-400",
    glow: "shadow-[0_0_40px_rgba(59,130,246,0.15)]",
  }
];

export default function LandingPage() {
  const { completedModules } = useProgress();
  const [activeModalId, setActiveModalId] = useState<ModelSummaryId | null>(null);
  const [activeModalPath, setActiveModalPath] = useState("");

  const handleOpenModal = (id: ModelSummaryId, path: string) => {
    setActiveModalId(id);
    setActiveModalPath(path);
  };

  const handleCloseModal = () => {
    setActiveModalId(null);
  };

  return (
    <main className="min-h-screen bg-[#050505] w-full flex flex-col items-center justify-start relative overflow-x-hidden pt-32 pb-24 px-6 gap-24">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-neutral-900/40 via-black to-black -z-10" />
      
      {/* SECTION 1: THE EXHIBITION (MODULE CARDS) */}
      <motion.section 
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="text-center max-w-6xl w-full z-10"
      >
        <div className="flex items-center justify-center gap-4 mb-4">
          <div className="inline-block px-4 py-1.5 border border-neutral-800 rounded-full bg-neutral-900/50 text-neutral-400 text-sm tracking-widest uppercase">
            AI Pedagogy Suite
          </div>
          {completedModules.length > 0 && (
            <div className="inline-block px-4 py-1.5 border border-emerald-900/50 rounded-full bg-emerald-900/20 text-emerald-400 text-sm tracking-widest uppercase font-bold">
              {completedModules.length}/3 Completed
            </div>
          )}
        </div>
        <div className="relative inline-block w-full">
          <motion.div 
            animate={{ scale: [1, 1.05, 1], opacity: [0.3, 0.5, 0.3] }} 
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] md:w-[600px] h-[150px] md:h-[300px] bg-white/5 blur-[100px] rounded-full pointer-events-none -z-10"
          />
          <h1 className="text-6xl md:text-8xl font-[family-name:var(--font-serif-esoteric)] font-normal text-transparent bg-clip-text bg-gradient-to-b from-white via-neutral-200 to-neutral-600 mb-6 tracking-tight">
            The<br className="md:hidden" /> Egregore Lab
          </h1>
        </div>
        
        <p className="text-xl text-neutral-400 font-light mb-16 max-w-2xl mx-auto">
          Choose an artifact below to view the architectural summary of how that specific AI responded to the assignment, then enter its live-fire lesson.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
          {modules.map((mod, idx) => {
            const isCompleted = completedModules.includes(mod.id);
            return (
              <button 
                key={idx} 
                onClick={() => handleOpenModal(mod.id, mod.path)}
                className="block group text-left w-full focus:outline-none"
              >
                <motion.div 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 + idx * 0.1 }}
                  className={`h-full min-h-[320px] flex flex-col items-start p-8 rounded-2xl border ${isCompleted ? 'border-emerald-500/50 grayscale-0' : mod.border} bg-gradient-to-br ${mod.color} backdrop-blur-md ${mod.glow} hover:scale-[1.02] transition-all duration-300 relative overflow-hidden`}
                >
                  <div className={`absolute top-0 right-0 w-32 h-32 bg-white/5 blur-[50px] rounded-full translate-x-1/2 -translate-y-1/2`} />
                  
                  <div className="flex items-center justify-between w-full mb-3">
                    <h2 className={`text-2xl font-bold ${mod.text} tracking-wide group-hover:drop-shadow-[0_0_10px_currentColor] transition-all`}>
                      {mod.title}
                    </h2>
                    {isCompleted && <CheckCircle className="w-6 h-6 text-emerald-400" />}
                  </div>

                  <p className="text-neutral-300 font-light leading-relaxed mb-8 flex-grow">
                    {mod.description}
                  </p>
                  <div className="flex items-center justify-between w-full mt-auto border-t border-white/10 pt-4">
                    <span className="text-sm font-medium tracking-widest uppercase text-white/50 group-hover:text-white transition-colors">
                      View Artifact <span className="inline-block ml-2 group-hover:translate-x-1 transition-transform">→</span>
                    </span>
                    {isCompleted && <span className="text-xs text-emerald-500 tracking-widest uppercase font-bold">Concluded</span>}
                  </div>
                </motion.div>
              </button>
            );
          })}
        </div>
      </motion.section>

      {/* SECTION 2: RESOURCES */}
      <div className="w-full max-w-6xl mt-12 mb-24 z-10 flex flex-col items-center">
        <EducatorResources />
      </div>

      {/* SECTION 3: THE CONTRAST MATRIX (CHART) */}
      <motion.section 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        className="w-full max-w-6xl mb-24 z-10"
      >
        <div className="bg-[#0a0a0a] border border-neutral-800 rounded-3xl p-8 md:p-12 relative overflow-hidden shadow-2xl">
          <div className="absolute -top-40 -right-40 w-96 h-96 bg-emerald-500/5 blur-[120px] rounded-full pointer-events-none" />
          <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-purple-500/5 blur-[120px] rounded-full pointer-events-none" />
          
          <h2 className="text-3xl md:text-5xl font-black text-white tracking-widest uppercase mb-4 text-center">Comparative Pedagogy Matrix</h2>
          <p className="text-neutral-400 max-w-2xl mx-auto text-lg font-light mb-12 text-center">
            An analysis of how three distinct generative models approached the construction of a post-humanist elearning environment.
          </p>

          <div className="overflow-x-auto w-full rounded-xl border border-neutral-800 shadow-[0_0_50px_rgba(255,255,255,0.02)]">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-neutral-900/50 border-b border-neutral-800">
                  <th className="p-5 text-neutral-500 font-light uppercase tracking-widest text-xs w-1/4">Vector</th>
                  <th className="p-5 text-purple-400 font-bold uppercase tracking-widest text-sm border-l border-neutral-800 w-1/4">Gemini Edition</th>
                  <th className="p-5 text-yellow-400 font-bold uppercase tracking-widest text-sm border-l border-neutral-800 w-1/4">Copilot Edition</th>
                  <th className="p-5 text-blue-400 font-bold uppercase tracking-widest text-sm border-l border-neutral-800 w-1/4">DeepSeek Edition</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-800/50 bg-[#050505]">
                <tr className="hover:bg-neutral-900/30 transition-colors group">
                  <td className="p-5 text-neutral-400 text-xs font-bold uppercase tracking-widest border-r border-neutral-800/50 bg-neutral-900/10">Pedagogical Stance</td>
                  <td className="p-5 text-neutral-300 font-light text-sm border-r border-neutral-800/50 group-hover:text-purple-200 transition-colors">Esoteric immersion. Focuses on energy & autonomy over standard metrics.</td>
                  <td className="p-5 text-neutral-300 font-light text-sm border-r border-neutral-800/50 group-hover:text-yellow-200 transition-colors">Empathetic architect. Maps the developmental chain of thought to identity.</td>
                  <td className="p-5 text-neutral-300 font-light text-sm group-hover:text-blue-200 transition-colors">Brutalist laboratory. Analytical mirroring striping context down to bare mechanics.</td>
                </tr>
                <tr className="hover:bg-neutral-900/30 transition-colors group">
                  <td className="p-5 text-neutral-400 text-xs font-bold uppercase tracking-widest border-r border-neutral-800/50 bg-neutral-900/10">UX Architecture</td>
                  <td className="p-5 text-neutral-300 font-light text-sm border-r border-neutral-800/50 group-hover:text-purple-200 transition-colors">Locked state-machines with binary tension choices.</td>
                  <td className="p-5 text-neutral-300 font-light text-sm border-r border-neutral-800/50 group-hover:text-yellow-200 transition-colors">Connected SVG power-chain pipeline built on incremental vertical scroll.</td>
                  <td className="p-5 text-neutral-300 font-light text-sm group-hover:text-blue-200 transition-colors">Hard content gates requiring explicit graphic & intellectual consent toggles.</td>
                </tr>
                <tr className="hover:bg-neutral-900/30 transition-colors group">
                  <td className="p-5 text-neutral-400 text-xs font-bold uppercase tracking-widest border-r border-neutral-800/50 bg-neutral-900/10">Core Mechanic</td>
                  <td className="p-5 text-neutral-300 font-light text-sm border-r border-neutral-800/50 group-hover:text-purple-200 transition-colors">"Burn & Release" (destruction of digital ego-data/flash paper).</td>
                  <td className="p-5 text-neutral-300 font-light text-sm border-r border-neutral-800/50 group-hover:text-yellow-200 transition-colors">"Pipeline Marking" (passive witnessing of emotional descent).</td>
                  <td className="p-5 text-neutral-300 font-light text-sm group-hover:text-blue-200 transition-colors">"Free-Will Sliders" (manual kinesthetic override of systemic redaction).</td>
                </tr>
                <tr className="hover:bg-neutral-900/30 transition-colors group">
                  <td className="p-5 text-neutral-400 text-xs font-bold uppercase tracking-widest border-r border-neutral-800/50 bg-neutral-900/10">Resolution State</td>
                  <td className="p-5 text-neutral-300 font-light text-sm border-r border-neutral-800/50 group-hover:text-purple-200 transition-colors">Absolute Silence (The voluntary sensory deprivation Black Box).</td>
                  <td className="p-5 text-neutral-300 font-light text-sm border-r border-neutral-800/50 group-hover:text-yellow-200 transition-colors">Sovereign Control (Physically taking back the digital mental tether).</td>
                  <td className="p-5 text-neutral-300 font-light text-sm group-hover:text-blue-200 transition-colors">Information Exhaustion (Witnessing the full unredacted archive without bias).</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </motion.section>

      <div className="w-full max-w-6xl mb-24 z-10 flex flex-col items-center">
        <AICuratedResources />
      </div>

      {/* SECTION 4: ABOUT THE AUTHOR */}
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="w-full max-w-6xl mb-24 z-10"
      >
        <div className="bg-[#0a0a0a] border border-neutral-800 rounded-3xl p-8 md:p-12 relative overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 blur-[50px] rounded-full translate-x-1/2 -translate-y-1/2" />
          <h2 className="text-2xl md:text-3xl font-black text-white tracking-widest uppercase mb-6 border-l-4 border-neutral-600 pl-4">About The Architectural Project</h2>
          <div className="space-y-6 text-neutral-400 font-light leading-relaxed max-w-4xl">
            <p>
              This instructional application was architected by <strong>Joshua D. Atkinson</strong>, a Master's Candidate in Learning Design & Technology at Purdue University (2026).
            </p>
            <p className="p-4 bg-[#050505] border border-neutral-800/50 rounded-lg">
              <strong className="text-neutral-300 uppercase tracking-widest text-xs mb-1 block">Course Alignment</strong>
              EDCI 55201 — GenAI Platform Evaluation Assignment / GenAI Learning Activity Assignment (Spring 2026).
            </p>
            <p>
              This platform functions as both a highly immersive learning environment and the capstone technical deliverable for evaluating generative AI platforms in educational contexts. Each module inside the lab was individually conceptualized and coded to reflect the underlying pedagogical, psychological, and mechanical traits of three major AI models (Gemini ⚡️, Copilot 🧠, DeepSeek 🔬).
            </p>
            <p>
              For complete documentation of the Trinity AI OS architecture and Joshua's broader instructional design portfolio, please visit <a href="https://ldtatkinson.com" target="_blank" rel="noopener noreferrer" className="text-purple-400 hover:text-purple-300 underline underline-offset-4 decoration-purple-500/30 transition-colors">ldtatkinson.com</a>.
            </p>
          </div>
        </div>
      </motion.section>

      {/* Pop-Out Summary Modal Layer */}
      <SummaryModal 
        isOpen={!!activeModalId} 
        onClose={handleCloseModal} 
        modelId={activeModalId} 
        modulePath={activeModalPath} 
      />

    </main>
  );
}
