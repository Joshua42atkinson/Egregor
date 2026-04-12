"use client";
import { motion, useScroll } from "framer-motion";
import { usePathname } from "next/navigation";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const pathname = usePathname();

  if (pathname === "/") return null; 

  return (
    <motion.div
      className="fixed top-0 left-0 right-0 h-[3px] bg-emerald-500 origin-left z-[100] shadow-[0_0_10px_rgba(16,185,129,0.8)]"
      style={{ scaleX: scrollYProgress }}
    />
  );
}
