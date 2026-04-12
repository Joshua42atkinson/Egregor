"use client";

import { useEffect, useRef } from "react";

interface AudioDroneProps {
  isActive: boolean;    // Start audio (only after user consents/clicks)
  forceMute: boolean;   // Drop to dead silence
}

export default function AudioDrone({ isActive, forceMute }: AudioDroneProps) {
  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);

  useEffect(() => {
    // Only init if active and supported
    if (!isActive || typeof window === "undefined") return;

    if (!audioCtxRef.current) {
      const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContextClass) return;

      const ctx = new AudioContextClass();
      audioCtxRef.current = ctx;

      const gainNode = ctx.createGain();
      gainNode.gain.setValueAtTime(0, ctx.currentTime);
      gainNode.connect(ctx.destination);
      gainNodeRef.current = gainNode;

      // Base low drone (C2)
      const osc1 = ctx.createOscillator();
      osc1.type = "sine";
      osc1.frequency.setValueAtTime(65.41, ctx.currentTime);
      
      // Slightly detuned (beats/chorus effect)
      const osc2 = ctx.createOscillator();
      osc2.type = "sine";
      osc2.frequency.setValueAtTime(64.8, ctx.currentTime);

      // Higher faint harmonic
      const osc3 = ctx.createOscillator();
      osc3.type = "triangle";
      osc3.frequency.setValueAtTime(130.81, ctx.currentTime);
      const gain3 = ctx.createGain();
      gain3.gain.setValueAtTime(0.02, ctx.currentTime);
      osc3.connect(gain3);
      gain3.connect(gainNode);

      osc1.connect(gainNode);
      osc2.connect(gainNode);

      osc1.start();
      osc2.start();
      osc3.start();
    }

    const ctx = audioCtxRef.current;
    const gainNode = gainNodeRef.current;

    if (ctx && gainNode) {
      if (ctx.state === "suspended") {
        ctx.resume();
      }

      // The absence reveals the ego
      if (forceMute) {
        // Fast fade to 0
        gainNode.gain.setTargetAtTime(0.0001, ctx.currentTime, 0.5);
      } else {
        // Slow fade in to ominous low volume
        gainNode.gain.setTargetAtTime(0.06, ctx.currentTime, 2.0);
      }
    }
  }, [isActive, forceMute]);

  // Clean up on total unmount
  useEffect(() => {
    return () => {
      if (audioCtxRef.current) {
        audioCtxRef.current.close().catch(() => {});
      }
    };
  }, []);

  return null;
}
