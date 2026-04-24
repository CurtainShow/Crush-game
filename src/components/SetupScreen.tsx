"use client";

import { useState } from "react";
import { motion } from "framer-motion";

interface SetupScreenProps {
  onStart: (name1: string, name2: string) => void;
}

export default function SetupScreen({ onStart }: SetupScreenProps) {
  const [name1, setName1] = useState("");
  const [name2, setName2] = useState("");

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.4 }}
      className="flex flex-col items-center justify-center min-h-dvh px-6 safe-top safe-bottom"
    >
      {/* Subtle background glow */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/3 w-64 h-64 rounded-full bg-[#FF5577] opacity-[0.02] blur-[100px]" />
        <div className="absolute bottom-1/3 right-1/4 w-48 h-48 rounded-full bg-[#7B9FFF] opacity-[0.02] blur-[80px]" />
      </div>

      <div className="relative w-full max-w-sm">
        {/* Title */}
        <h1 className="font-display text-3xl text-center text-[#e8d5c4] tracking-[0.1em] uppercase mb-1">
          Date Game
        </h1>
        <p className="text-center text-[#4a3f35] text-xs tracking-[0.2em] uppercase mb-10">
          Boire, oser, se rapprocher
        </p>

        {/* Decorative line */}
        <div className="flex items-center gap-4 mb-10">
          <div className="flex-1 h-px bg-gradient-to-r from-transparent to-[rgba(232,213,196,0.15)]" />
          <div className="w-1.5 h-1.5 rounded-full bg-[rgba(232,213,196,0.2)]" />
          <div className="flex-1 h-px bg-gradient-to-l from-transparent to-[rgba(232,213,196,0.15)]" />
        </div>

        {/* Inputs */}
        <div className="space-y-5 mb-8">
          <div>
            <label className="block text-[13px] text-[#7a6b5a] mb-2 tracking-wide">
              Joueur 1
            </label>
            <input
              type="text"
              value={name1}
              onChange={(e) => setName1(e.target.value)}
              placeholder="Prénom..."
              className="w-full px-4 py-3 bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.06)] rounded-xl text-[#e8d5c4] placeholder-[#3d362e] text-base focus:outline-none focus:border-[rgba(232,213,196,0.2)] transition-colors"
            />
          </div>
          <div>
            <label className="block text-[13px] text-[#7a6b5a] mb-2 tracking-wide">
              Joueur 2
            </label>
            <input
              type="text"
              value={name2}
              onChange={(e) => setName2(e.target.value)}
              placeholder="Prénom..."
              className="w-full px-4 py-3 bg-[rgba(255,255,255,0.03)] border border-[rgba(255,255,255,0.06)] rounded-xl text-[#e8d5c4] placeholder-[#3d362e] text-base focus:outline-none focus:border-[rgba(232,213,196,0.2)] transition-colors"
            />
          </div>
        </div>

        {/* Start button */}
        <motion.button
          whileTap={{ scale: 0.97 }}
          onClick={() => onStart(name1, name2)}
          className="w-full py-3.5 rounded-xl text-[15px] font-medium tracking-wide border border-[rgba(232,213,196,0.2)] bg-[rgba(232,213,196,0.06)] text-[#e8d5c4] active:bg-[rgba(232,213,196,0.1)] transition-colors"
        >
          Commencer la partie
        </motion.button>

        {/* Footer */}
        <p className="text-center text-[10px] text-[#2a2520] mt-8 italic">
          72 cartes — 7 catégories — mode osé activable
        </p>
      </div>
    </motion.div>
  );
}
