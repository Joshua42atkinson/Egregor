"use client";

import Image from "next/image";
import { BookOpen, Leaf } from "lucide-react";

export default function EducatorResources() {
  return (
    <section className="mt-20 w-full max-w-6xl mx-auto border-t border-neutral-800/50 pt-20">
      
      {/* Elegant Header */}
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-serif text-white tracking-wide mb-6">
          The Educator's Supplement
        </h2>
        <div className="w-16 h-px bg-emerald-500/50 mx-auto mb-6" />
        <p className="text-neutral-400 font-light max-w-2xl mx-auto text-lg leading-relaxed">
          For evaluators processing post-humanist curricula, the shift away from strict materialism can induce cognitive friction. Here are the structural paradigms grounding this work.
        </p>
      </div>

      <div className="bg-[#050505] border border-neutral-900 rounded-3xl p-8 md:p-16 shadow-2xl relative overflow-hidden">
        {/* Subtle background glow */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-cyan-500/10 blur-[120px] rounded-full pointer-events-none translate-x-1/3 -translate-y-1/3" />
        
        <div className="flex flex-col lg:flex-row gap-16 items-center relative z-10">
          
          {/* Magazine Image Treatment */}
          <div className="w-full lg:w-5/12">
            <div className="relative aspect-[3/4] w-full rounded-2xl overflow-hidden border border-neutral-800 shadow-[0_0_40px_rgba(34,211,238,0.1)] group">
              <Image 
                src="/images/techno_bear.png" 
                alt="Techno Tao of Pooh" 
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-1000 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
              <div className="absolute bottom-6 left-6 right-6">
                <Leaf className="w-6 h-6 text-cyan-400 mb-3" />
                <h3 className="text-white font-bold tracking-widest uppercase text-sm">Beyond The Intellect</h3>
                <p className="text-cyan-200/70 text-xs mt-1">Structural harmony over cognitive friction.</p>
              </div>
            </div>
          </div>

          {/* Text Content */}
          <div className="w-full lg:w-7/12 space-y-8 relative z-10">
            <div className="space-y-4">
              <h3 className="text-3xl font-black text-white uppercase tracking-widest text-cyan-400">
                The Tao of Pooh
              </h3>
              <p className="text-neutral-300 font-light leading-relaxed text-lg">
                Terms like "energy," "frequency," and "egregore" often trigger immediate intellectual defense mechanisms in environments conditioned by strict materialist paradigms. This is the bias against the "woo woo."
              </p>
              <p className="text-neutral-400 font-light leading-relaxed">
                If modern occult or chaos magic framing is too alarming, we invite you to look to a gentler perspective. The structural dynamics of human attention, harmony, and systemic abstraction were brilliantly simplified by Benjamin Hoff. It explores how complex egoic traps are bypassed not by overthinking, but by simply <em>being</em>.
              </p>
            </div>

            <blockquote className="border-l-4 border-cyan-500/40 pl-6 py-4 bg-cyan-500/10 rounded-r-xl">
              <p className="text-cyan-300 italic font-light text-lg">
                "While Eeyore frets, and Piglet hesitates, and Rabbit calculates, and Owl pontificates... Pooh just is."
              </p>
            </blockquote>

            <a 
              href="https://en.wikipedia.org/wiki/The_Tao_of_Pooh" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 px-6 py-3 bg-neutral-900 border border-neutral-800 hover:border-cyan-400 text-neutral-300 hover:text-white rounded-full transition-all group w-fit"
            >
              <BookOpen className="w-4 h-4 text-cyan-400 group-hover:scale-110 transition-transform" />
              <span className="uppercase tracking-widest text-xs font-bold">Review Contextual Framing</span>
            </a>
          </div>

        </div>

        {/* Academic Modules Grid */}
        <div className="mt-20 pt-12 border-t border-neutral-900 grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
          <div className="p-8 rounded-2xl bg-[#0a0a0a] border border-neutral-800 hover:border-neutral-700 transition-colors">
            <h5 className="font-bold text-white mb-3 text-lg">Mass Formation Psychosis</h5>
            <p className="text-sm text-neutral-400 leading-relaxed">
              In psychology, the Egregore is simply a manifestation of herd behavior and mass formation. The works of Mattias Desmet track how collective hyper-focus essentially "hypnotizes" populations into executing behaviors contrary to their individual survival.
            </p>
          </div>
          <div className="p-8 rounded-2xl bg-[#0a0a0a] border border-neutral-800 hover:border-neutral-700 transition-colors">
            <h5 className="font-bold text-white mb-3 text-lg">Cybernetics & Media Theory</h5>
            <p className="text-sm text-neutral-400 leading-relaxed">
              Pioneered by Marshall McLuhan ("The medium is the message"). A media ecology acts as an environmental egregore that shapes human cognition independent of its literal content. We are shaped by the format of our connection, not just the data moving through it.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}
