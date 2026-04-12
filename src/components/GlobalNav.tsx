"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, CheckCircle2 } from "lucide-react";
import { useProgress } from "./ProgressProvider";

export default function GlobalNav() {
  const pathname = usePathname();
  const { completedModules } = useProgress();

  if (pathname === "/") return null; // Hide on main hub to keep it clean

  const modules = [
    { id: "gemini", label: "Gemini", path: "/gemini" },
    { id: "copilot", label: "Copilot", path: "/copilot" },
    { id: "deepseek", label: "DeepSeek", path: "/deepseek" },
  ];

  return (
    <div className="fixed top-0 left-0 w-full z-[999] p-4 pointer-events-none">
      <nav className="pointer-events-auto max-w-2xl mx-auto bg-black/60 backdrop-blur-md border border-white/10 rounded-full px-6 py-3 flex items-center justify-between shadow-2xl">
        <Link 
          href="/" 
          className="flex items-center gap-2 text-neutral-400 hover:text-white transition-colors"
          title="Return to Hub"
        >
          <Home className="w-4 h-4" />
          <span className="text-xs font-bold uppercase tracking-widest hidden sm:inline">Hub</span>
        </Link>
        
        <div className="flex gap-6">
          {modules.map((mod) => {
            const isActive = pathname === mod.path;
            const isCompleted = completedModules.includes(mod.id);
            
            return (
              <Link 
                key={mod.id} 
                href={mod.path}
                className={`flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest transition-colors ${
                  isActive ? "text-white" : "text-neutral-500 hover:text-neutral-300"
                }`}
              >
                {mod.label}
                {isCompleted && <CheckCircle2 className="w-3 h-3 text-emerald-500" />}
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}
