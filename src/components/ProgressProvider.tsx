"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

type ProgressContextType = {
  completedModules: string[];
  markCompleted: (moduleId: string) => void;
};

const ProgressContext = createContext<ProgressContextType>({
  completedModules: [],
  markCompleted: () => {},
});

export function ProgressProvider({ children }: { children: React.ReactNode }) {
  const [completedModules, setCompletedModules] = useState<string[]>([]);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const saved = localStorage.getItem("egregore-progress");
    if (saved) {
      try {
        setCompletedModules(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse progress", e);
      }
    }
  }, []);

  const markCompleted = (moduleId: string) => {
    setCompletedModules((prev) => {
      if (prev.includes(moduleId)) return prev;
      const next = [...prev, moduleId];
      localStorage.setItem("egregore-progress", JSON.stringify(next));
      return next;
    });
  };

  if (!isMounted) {
    return <>{children}</>;
  }

  return (
    <ProgressContext.Provider value={{ completedModules, markCompleted }}>
      {children}
    </ProgressContext.Provider>
  );
}

export const useProgress = () => useContext(ProgressContext);
