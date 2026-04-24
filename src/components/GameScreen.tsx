"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, Category, categoryMeta } from "@/data/cards";
import { FilterKey } from "./useGame";

interface GameScreenProps {
  p1: string;
  p2: string;
  current: Card | null;
  oseOn: boolean;
  filter: FilterKey;
  deck: Card[];
  idx: number;
  onDraw: () => void;
  onRemix: () => void;
  onToggleOse: () => void;
  onChangeFilter: (f: FilterKey) => void;
  onBack: () => void;
}

const filters: { key: FilterKey; label: string }[] = [
  { key: "all", label: "Toutes" },
  { key: "complicite", label: "Complicité" },
  { key: "tension", label: "Tension" },
  { key: "intime", label: "Intime" },
  { key: "defi", label: "Défis" },
  { key: "regle", label: "Règles" },
];

export default function GameScreen({
  p1,
  p2,
  current,
  oseOn,
  filter,
  deck,
  idx,
  onDraw,
  onRemix,
  onToggleOse,
  onChangeFilter,
  onBack,
}: GameScreenProps) {
  const [cardKey, setCardKey] = useState(0);
  const cfg = current ? categoryMeta[current.cat] : null;
  const isOse = current?.cat === "ose" || current?.cat === "defi_ose";

  const handleDraw = () => {
    setCardKey((k) => k + 1);
    onDraw();
  };

  const handleRemix = () => {
    setCardKey((k) => k + 1);
    onRemix();
  };

  const allFilters = [
    ...filters,
    ...(oseOn ? [{ key: "ose_all" as FilterKey, label: "Osé" }] : []),
  ];

  const count = deck.length > 0 ? `${Math.min(Math.max(idx + 1, 0), deck.length)} / ${deck.length}` : "0";

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="flex flex-col min-h-dvh px-5 pt-4 safe-top safe-bottom"
    >
      {/* Ambient glow */}
      <div className="fixed inset-0 pointer-events-none">
        <div
          className="absolute top-1/4 left-1/4 w-72 h-72 rounded-full blur-[120px] transition-all duration-1000"
          style={{
            background: isOse ? "rgba(255,85,119,0.03)" : "rgba(123,159,255,0.02)",
          }}
        />
      </div>

      <div className="relative w-full max-w-md mx-auto flex flex-col flex-1">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <span className="text-[14px] font-medium text-[#e8d5c4]">
            {p1} & {p2}
          </span>
          <button
            onClick={onBack}
            className="text-[11px] text-[#5a4d42] px-3 py-1.5 rounded-lg border border-[rgba(255,255,255,0.06)] active:bg-[rgba(255,255,255,0.03)]"
          >
            Changer
          </button>
        </div>

        {/* Osé toggle */}
        <div className="flex justify-center mb-5">
          <button
            onClick={onToggleOse}
            className="inline-flex items-center gap-2.5 px-4 py-2 rounded-full border transition-all duration-300"
            style={{
              borderColor: oseOn
                ? "rgba(255,85,119,0.3)"
                : "rgba(255,255,255,0.06)",
              background: oseOn
                ? "rgba(255,85,119,0.06)"
                : "transparent",
            }}
          >
            {/* Toggle track */}
            <div
              className="relative w-9 h-[18px] rounded-full transition-colors duration-300"
              style={{
                background: oseOn ? "#FF5577" : "rgba(255,255,255,0.1)",
              }}
            >
              <div
                className="absolute top-[2px] w-[14px] h-[14px] rounded-full bg-white shadow-sm transition-[left] duration-250"
                style={{ left: oseOn ? "18px" : "2px" }}
              />
            </div>
            <span
              className="text-[12px] font-medium transition-colors"
              style={{
                color: oseOn ? "#FF7B9F" : "#5a4d42",
              }}
            >
              Mode osé {oseOn ? "activé" : "désactivé"}
            </span>
          </button>
        </div>

        {/* Turn indicator */}
        {current && (
          <motion.div
            key={`turn-${cardKey}`}
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-2"
          >
            <span className="text-[13px] font-medium text-[#7B9FFF]">
              C&apos;est au tour de {current.who}
            </span>
          </motion.div>
        )}

        {/* Category badge */}
        {current && cfg && (
          <div className="flex justify-center mb-3">
            <span
              className="px-3 py-0.5 rounded-full text-[10px] font-semibold tracking-wider uppercase"
              style={{ background: cfg.bg, color: cfg.color }}
            >
              {cfg.label}
            </span>
          </div>
        )}

        {/* Card */}
        <div className="flex-1 flex items-start justify-center pt-2">
          <motion.div
            onClick={handleDraw}
            whileTap={{ scale: 0.97 }}
            className={`w-full rounded-2xl px-6 py-10 min-h-[200px] flex items-center justify-center cursor-pointer select-none transition-colors duration-300 ${
              !current ? "card-idle" : ""
            }`}
            style={{
              background: current
                ? "linear-gradient(150deg, rgba(18,18,28,0.92), rgba(12,12,20,0.96))"
                : "rgba(255,255,255,0.015)",
              border: `1px solid ${
                current
                  ? isOse
                    ? "rgba(255,85,119,0.25)"
                    : `${cfg?.color}30`
                  : "rgba(255,255,255,0.06)"
              }`,
            }}
          >
            {/* Decorative corner glow */}
            {current && cfg && (
              <div
                className="absolute top-0 left-0 w-24 h-24 rounded-full pointer-events-none"
                style={{
                  background: `radial-gradient(circle, ${cfg.color}10, transparent 65%)`,
                  transform: "translate(-30%, -30%)",
                }}
              />
            )}

            <AnimatePresence mode="wait">
              <motion.p
                key={cardKey}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2 }}
                className="text-center relative z-10"
                style={{
                  fontSize: current ? "17px" : "15px",
                  lineHeight: 1.7,
                  color: current
                    ? isOse
                      ? "#ffccd5"
                      : "#ddd5cb"
                    : "#5a4d42",
                  fontStyle: current ? "normal" : "italic",
                  fontWeight: current ? 500 : 400,
                }}
              >
                {current
                  ? current.text
                  : "Appuie ici pour piocher ta première carte"}
              </motion.p>
            </AnimatePresence>
          </motion.div>
        </div>

        {/* Counter */}
        <p className="text-center text-[11px] text-[#352f28] mt-3 mb-3">
          {count} cartes
        </p>

        {/* Action buttons */}
        <div className="flex gap-2.5 mb-4">
          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={handleDraw}
            className="flex-1 py-3 rounded-xl text-[14px] font-medium border border-[rgba(232,213,196,0.18)] bg-[rgba(232,213,196,0.05)] text-[#e8d5c4] active:bg-[rgba(232,213,196,0.1)] transition-colors"
          >
            Piocher
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={handleRemix}
            className="flex-1 py-3 rounded-xl text-[14px] font-medium border border-[rgba(255,255,255,0.05)] bg-[rgba(255,255,255,0.015)] text-[#5a4d42] active:bg-[rgba(255,255,255,0.04)] transition-colors"
          >
            Remélanger
          </motion.button>
        </div>

        {/* Category filters */}
        <div className="flex flex-wrap gap-1.5 justify-center mb-4">
          {allFilters.map((f) => {
            const active = filter === f.key;
            const io = f.key === "ose_all";
            return (
              <button
                key={f.key}
                onClick={() => onChangeFilter(f.key)}
                className="px-3 py-1 rounded-full text-[11px] font-medium transition-all duration-200"
                style={{
                  border: `1px solid ${
                    active
                      ? io
                        ? "rgba(255,85,119,0.3)"
                        : "rgba(232,213,196,0.25)"
                      : "rgba(255,255,255,0.05)"
                  }`,
                  background: active
                    ? io
                      ? "rgba(255,85,119,0.08)"
                      : "rgba(232,213,196,0.06)"
                    : "transparent",
                  color: active
                    ? io
                      ? "#FF7B9F"
                      : "#e8d5c4"
                    : "#3d362e",
                }}
              >
                {f.label}
              </button>
            );
          })}
        </div>

        {/* Footer tip */}
        <p className="text-center text-[10px] text-[#221e1a] italic pb-4">
          {oseOn
            ? "Les cartes osées sont mélangées dans le paquet"
            : "Active le mode osé quand l'ambiance est prête"}
        </p>
      </div>
    </motion.div>
  );
}
