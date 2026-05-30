"use client";
import { useEffect, useRef, useState } from "react";
import Header from "@/components/Header";
import Mascot from "@/components/Mascot";
import { FLASHCARDS, THEMES } from "@/lib/data";
import { bumpStreakAndXp } from "@/lib/storage";
import { motion, AnimatePresence } from "framer-motion";
import { pop } from "@/components/Confetti";

const PROMPTS = FLASHCARDS.filter((f) => f.theme !== "general").slice(0, 24);

export default function Aloud() {
  const [i, setI] = useState(0);
  const [running, setRunning] = useState(false);
  const [seconds, setSeconds] = useState(60);
  const [revealed, setRevealed] = useState(false);
  const intRef = useRef<any>(null);

  const c = PROMPTS[i];

  useEffect(() => {
    if (running) {
      intRef.current = setInterval(() => {
        setSeconds((s) => {
          if (s <= 1) {
            clearInterval(intRef.current);
            setRunning(false);
            return 0;
          }
          return s - 1;
        });
      }, 1000);
      return () => clearInterval(intRef.current);
    }
  }, [running]);

  function start() {
    setSeconds(60);
    setRevealed(false);
    setRunning(true);
  }

  function stopAndReveal() {
    setRunning(false);
    setRevealed(true);
    pop();
    bumpStreakAndXp(10);
  }

  function nextOne() {
    setI((i + 1) % PROMPTS.length);
    setRevealed(false);
    setSeconds(60);
  }

  return (
    <main className="max-w-md mx-auto px-4 pb-24">
      <Header back title="À voix haute" />
      <div className="text-center mt-2">
        <Mascot mood={running ? "thinking" : revealed ? "happy" : "idle"} size={86} className="mx-auto" />
        <p className="text-sm text-ink/70 mt-2 px-2">
          Explique cette notion <span className="text-amber-300 font-semibold">à voix haute</span>, comme à un·e ami·e de 10 ans, en moins de 60 s.
          <br />Pas de jargon : si tu utilises un mot technique, définis-le.
        </p>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={c.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          className="glass rounded-3xl p-5 mt-4"
        >
          <div className="text-xs uppercase tracking-wider text-fuchsia-300">
            {THEMES[c.theme].emoji} {THEMES[c.theme].label}
          </div>
          <div className="text-xl font-semibold mt-2 leading-snug">{c.q}</div>
          {revealed && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="mt-4 p-3 rounded-2xl bg-emerald-300/10 border border-emerald-300/30 text-sm"
            >
              <span className="font-semibold">Vérifie : </span>{c.a}
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>

      <div className="flex justify-center mt-4">
        <div
          className={`text-5xl font-mono tabular-nums ${
            seconds <= 10 ? "text-bad animate-pulse" : "text-ink"
          }`}
        >
          0:{seconds.toString().padStart(2, "0")}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 mt-4">
        {!running && !revealed && (
          <>
            <button onClick={start} className="btn-primary col-span-2">▶ Démarrer 60s</button>
          </>
        )}
        {running && (
          <>
            <button onClick={() => setRunning(false)} className="btn-ghost">⏸ Pause</button>
            <button onClick={stopAndReveal} className="btn-secondary">✓ Fini → Vérifier</button>
          </>
        )}
        {!running && revealed && (
          <>
            <button onClick={start} className="btn-ghost">↻ Refaire</button>
            <button onClick={nextOne} className="btn-primary">Suivant →</button>
          </>
        )}
        {!running && seconds < 60 && !revealed && (
          <button onClick={stopAndReveal} className="btn-secondary col-span-2">Vérifier la réponse</button>
        )}
      </div>
    </main>
  );
}
