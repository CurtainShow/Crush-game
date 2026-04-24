"use client";

import { AnimatePresence } from "framer-motion";
import SetupScreen from "@/components/SetupScreen";
import GameScreen from "@/components/GameScreen";
import { useGame } from "@/components/useGame";

export default function Home() {
  const game = useGame();

  return (
    <main className="min-h-dvh bg-[#0a0a0f]">
      <AnimatePresence mode="wait">
        {!game.started ? (
          <SetupScreen key="setup" onStart={game.startGame} />
        ) : (
          <GameScreen
            key="game"
            p1={game.p1}
            p2={game.p2}
            current={game.current}
            oseOn={game.oseOn}
            filter={game.filter}
            deck={game.deck}
            idx={game.idx}
            onDraw={game.draw}
            onRemix={game.remix}
            onToggleOse={game.toggleOse}
            onChangeFilter={game.changeFilter}
            onBack={game.backToSetup}
          />
        )}
      </AnimatePresence>
    </main>
  );
}
