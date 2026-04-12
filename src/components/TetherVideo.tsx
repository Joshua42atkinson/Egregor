"use client";

import { ExternalLink, Play } from "lucide-react";

interface TetherVideoProps {
  videoId: string;
  tetherNum: number;
  frequency: string;
  colorName: "red" | "blue" | "yellow";
}

export default function TetherVideo({ videoId, tetherNum, frequency, colorName }: TetherVideoProps) {
  const colorMap = {
    red: { borderHover: "hover:border-red-500", textHover: "group-hover:text-red-500", kinesthetic: "hover-kinesthetic-shake" },
    blue: { borderHover: "hover:border-blue-500", textHover: "group-hover:text-blue-500", kinesthetic: "hover-kinesthetic-ego" },
    yellow: { borderHover: "hover:border-yellow-500", textHover: "group-hover:text-yellow-500", kinesthetic: "hover-kinesthetic-apathy" },
  };

  const { borderHover, textHover, kinesthetic } = colorMap[colorName];

  return (
    <a 
      href={`https://www.youtube.com/watch?v=${videoId}`}
      target="_blank"
      rel="noopener noreferrer"
      className={`group flex flex-col bg-[#050505] border border-neutral-800 p-6 transition-all duration-300 relative cursor-pointer ${borderHover} ${kinesthetic}`}
    >
      <h3 className={`text-xl font-bold text-neutral-600 transition-colors mb-1 ${textHover}`}>
        Engage Tether {tetherNum}
      </h3>
      <p className="text-xs text-neutral-500 uppercase tracking-widest mb-4">
        Frequency: {frequency}
      </p>
      
      <div className="relative w-full aspect-video bg-[#0a0a0a] border border-neutral-900 rounded-lg overflow-hidden flex items-center justify-center">
        {/* YouTube Thumbnail Background */}
        <div 
          className="absolute inset-0 bg-cover bg-center opacity-40 group-hover:opacity-60 transition-opacity mix-blend-luminosity duration-500"
          style={{ backgroundImage: `url(https://img.youtube.com/vi/${videoId}/hqdefault.jpg)` }}
        />
        
        {/* Overlay Darkener */}
        <div className="absolute inset-0 bg-black/60 group-hover:bg-black/20 transition-colors duration-500" />
        
        {/* Play Icon */}
        <div className="z-10 flex flex-col items-center gap-3">
          <Play className={`w-12 h-12 text-neutral-500 transition-transform duration-500 group-hover:scale-110 ${colorName === 'red' ? 'group-hover:text-red-500' : colorName === 'blue' ? 'group-hover:text-blue-500' : 'group-hover:text-yellow-500'}`} fill="currentColor" />
          <span className="text-[10px] tracking-widest uppercase font-bold text-neutral-300 flex items-center gap-2 bg-neutral-950/80 px-3 py-1.5 rounded-sm border border-neutral-800">
            Establish Direct Link <ExternalLink size={12} className="text-neutral-500" />
          </span>
        </div>
      </div>
    </a>
  );
}
