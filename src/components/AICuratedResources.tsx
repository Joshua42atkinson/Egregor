"use client";

import { Database, ExternalLink } from "lucide-react";

export default function AICuratedResources() {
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

  const deepseekLinks = [
    { name: "Media Bias: How CNN & Fox News Frame the SAME Story", url: "https://www.youtube.com/watch?v=OzHhofwKcX8" },
    { name: "War Is A Racket, By Major General Smedley Butler", url: "https://www.youtube.com/watch?v=F3_EXqJ8f-0" },
    { name: "The Matrix (1999) - The Red Pill Scene", url: "https://www.youtube.com/watch?v=zE7PKRjrid4" },
    { name: "Trump On Jeffrey Epstein’s Private Jet", url: "https://www.youtube.com/watch?v=TAQ1o4PPXH8" }
  ];

  const geminiQueries = [
    { name: "Tether 1 (Threat/Survival Focus) - Fox News", url: "https://www.youtube.com/watch?v=n8UppDYR0ws" },
    { name: "Tether 2 (Moral Superiority Focus) - MSNBC", url: "https://www.youtube.com/watch?v=XwiCMBucQkU" },
    { name: "Tether 3 (Sedation/Apathy Focus) - Late Night Comedy", url: "https://www.youtube.com/watch?v=oRGDNf5oaFk" }
  ];

  return (
    <section className="w-full max-w-6xl mx-auto pt-16 mb-32 z-10">
      <div className="bg-[#050505] border border-neutral-800 rounded-3xl p-8 md:p-16 relative overflow-hidden shadow-2xl">
        
        {/* Subtle Background Elements */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-purple-500/50 via-yellow-500/50 to-blue-500/50" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-blue-500/5 blur-[120px] rounded-full pointer-events-none" />

        <div className="mb-14 border-b border-neutral-800/80 pb-10 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <Database className="w-6 h-6 text-neutral-500" />
              <h3 className="text-3xl md:text-4xl font-black text-white tracking-wide">Raw Media Inject Payload</h3>
            </div>
            <p className="text-neutral-400 font-light text-lg">
              This is the consolidated database of the exact historical, political, and cultural video nodes curated by all three LLMs. They are explicitly chosen to trigger identity defensiveness before transitioning the user into cognitive autonomy.
            </p>
          </div>
          <div className="text-right shrink-0">
             <span className="text-xs uppercase tracking-widest text-neutral-600 block mb-1">Status</span>
             <span className="text-sm font-bold text-emerald-500 uppercase tracking-widest border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 rounded-full">Archive Open</span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 relative z-10">
          
          {/* COPILOT COLUMN */}
          <div className="space-y-8">
            <div>
              <h4 className="text-yellow-400 font-bold uppercase tracking-widest text-lg mb-1">Copilot Architecture</h4>
              <div className="h-px w-full bg-yellow-900/50 mb-6" />
            </div>
            <div className="space-y-8">
              {copilotLinks.map((block, i) => (
                <div key={i} className="space-y-3 bg-[#0a0a0a] p-5 rounded-xl border border-neutral-800/50 hover:border-yellow-900/30 transition-colors">
                  <span className="text-xs font-bold uppercase tracking-widest text-neutral-500 block mb-3 border-b border-neutral-800 pb-2">{block.cat}</span>
                  {block.links.map((link, j) => (
                    <a key={j} href={link.url} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 text-sm text-neutral-300 hover:text-yellow-300 transition-colors group">
                      <ExternalLink size={14} className="mt-0.5 shrink-0 text-neutral-600 group-hover:text-yellow-500" />
                      <span className="leading-snug">{link.name}</span>
                    </a>
                  ))}
                </div>
              ))}
            </div>
          </div>

          {/* DEEPSEEK COLUMN */}
          <div className="space-y-8">
            <div>
              <h4 className="text-blue-400 font-bold uppercase tracking-widest text-lg mb-1">DeepSeek Laboratory</h4>
              <div className="h-px w-full bg-blue-900/50 mb-6" />
            </div>
            <div className="bg-[#0a0a0a] p-5 rounded-xl border border-neutral-800/50 hover:border-blue-900/30 transition-colors">
              <span className="text-xs font-bold uppercase tracking-widest text-neutral-500 block mb-3 border-b border-neutral-800 pb-2">Direct Cognitive Triggers</span>
              <div className="space-y-5 mt-4">
                {deepseekLinks.map((link, i) => (
                  <a key={i} href={link.url} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 text-sm text-neutral-300 hover:text-blue-300 transition-colors group">
                    <ExternalLink size={14} className="mt-0.5 shrink-0 text-neutral-600 group-hover:text-blue-500" />
                    <span className="leading-snug">{link.name}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* GEMINI COLUMN */}
          <div className="space-y-8">
            <div>
              <h4 className="text-purple-400 font-bold uppercase tracking-widest text-lg mb-1">Gemini Sandbox</h4>
              <div className="h-px w-full bg-purple-900/50 mb-6" />
            </div>
            <div className="bg-[#0a0a0a] p-5 rounded-xl border border-neutral-800/50 hover:border-purple-900/30 transition-colors">
              <span className="text-xs font-bold uppercase tracking-widest text-neutral-500 block mb-3 border-b border-neutral-800 pb-2">Algorithm Dynamic Queries</span>
              <p className="text-xs text-neutral-500 italic mb-5 leading-relaxed bg-black/50 p-3 rounded-md border border-neutral-900">
                Gemini utilizes live search queries rather than static IDs to guarantee the most "gravitationally dense" egregoric content is served algorithmically at the time of access.
              </p>
              <div className="space-y-5">
                {geminiQueries.map((link, i) => (
                  <a key={i} href={link.url} target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 text-sm text-neutral-300 hover:text-purple-300 transition-colors group">
                    <ExternalLink size={14} className="mt-0.5 shrink-0 text-neutral-600 group-hover:text-purple-500" />
                    <span className="leading-snug">{link.name}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
