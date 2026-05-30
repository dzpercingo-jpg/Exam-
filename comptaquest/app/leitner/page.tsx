"use client";
import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Header from "@/components/Header";
import Mascot from "@/components/Mascot";
import { FLASHCARDS, THEMES, Theme } from "@/lib/data";
import {
  loadState,
  AppState,
  leitnerInit,
  leitnerDueIds,
  leitnerAnswer,
  bumpStreakAndXp,
} from "@/lib/storage";
import { pop } from "@/components/Confetti";
import { buzz } from "@/components/Haptics";

export default function Leitner() {
  const [state, setState] = useState<AppState | null>(null);
  const [filter, setFilter] = useState<Theme | "all">("all");
  const [revealed, setRevealed] = useState(false);
  const [order, setOrder] = useState<string[]>([]);
  const [idx, setIdx] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const ids = FLASHCARDS.map((c) => c.id);
    const s = leitnerInit(ids);
    setState(s);
  }, []);

  useEffect(() => {
    if (!state) return;
    const cards = filter === "all" ? FLASHCARDS : FLASHCARDS.filter((c) => c.theme === filter);
    const due = leitnerDueIds(state, cards.map((c) => c.id));
    // Always at least 10 cards if too few due (early-day boost)
    const pool = due.length > 0 ? due : cards.map((c) => c.id);
    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    setOrder(shuffled.slice(0, 20));
    setIdx(0);
    setDone(false);
    setRevealed(false);
  }, [state?.lastActiveDay, filter]); // eslint-disable-line react-hooks/exhaustive-deps

  const card = useMemo(
    () => FLASHCARDS.find((c) => c.id === order[idx]),
    [order, idx]
  );

  function answer(ok: boolean) {
    if (!card) return;
    buzz(ok ? 8 : [10, 30, 10]);
    if (ok) pop();
    const s = leitnerAnswer(card.id, ok);
    bumpStreakAndXp(ok ? 6 : 2);
    setState(s);
    setRevealed(false);
    if (idx + 1 < order.length) setIdx(idx + 1);
    else setDone(true);
  }

  if (!state) return null;

  if (done || order.length === 0) {
    return (
      <main className="max-w-md mx-auto px-4 pb-24">
        <Header back title="Boîte de Leitner" />
        <div className="text-center mt-6">
          <Mascot mood="happy" size={120} />
          <h1 className="text-2xl font-bold mt-3">Session terminée 🎉</h1>
          <p className="text-ink/70 mt-2">
            Reviens dans quelques heures : la répétition espacée travaille pour toi.
          </p>
          <button
            onClick={() => {
              const ids = FLASHCARDS.map((c) => c.id);
              const s = loadState();
              setState({ ...s });
              setIdx(0);
              setDone(false);
              setRevealed(false);
            }}
            className="btn-primary mt-6"
          >
            ↻ Recommencer
          </button>
        </div>
      </main>
    );
  }

  if (!card) return null;
  const themeColor = THEMES[card.theme];
  const box = state.leitner[card.id]?.box || 1;

  return (
    <main className="max-w-md mx-auto px-4 pb-24">
      <Header back title="Flashcards" />
      <div className="flex justify-center gap-2 mt-2 mb-3 flex-wrap">
        {(["all", "tva", "achats", "amort", "orga", "general"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setFilter(t)}
            className={`text-xs px-3 py-1 rounded-full border ${
              filter === t
                ? "bg-fuchsia-500/30 border-fuchsia-400 text-white"
                : "bg-white/5 border-white/10 text-ink/70"
            }`}
          >
            {t === "all" ? "Tout" : THEMES[t as Theme].label}
          </button>
        ))}
      </div>
      <div className="flex justify-between text-xs text-ink/60 mb-2 px-2">
        <span>Carte {idx + 1}/{order.length}</span>
        <span>📦 Boîte {box}</span>
      </div>

      <div className="relative h-[60vh] perspective-[1200px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={card.id + (revealed ? "-back" : "-front")}
            initial={{ rotateY: -180, opacity: 0 }}
            animate={{ rotateY: 0, opacity: 1 }}
            exit={{ rotateY: 180, opacity: 0 }}
            transition={{ duration: 0.45 }}
            className="absolute inset-0 rounded-3xl glass p-6 flex flex-col card-tilt"
            style={{ backfaceVisibility: "hidden" }}
          >
            <div className={`absolute top-0 right-0 left-0 h-1 rounded-t-3xl bg-gradient-to-r ${themeColor.color}`} />
            <div className="text-xs uppercase tracking-wider text-ink/60">
              {themeColor.emoji} {themeColor.label}
            </div>
            <div className="flex-1 flex items-center justify-center text-center">
              <div className="text-xl font-semibold leading-snug whitespace-pre-line">
                {revealed ? card.a : card.q}
              </div>
            </div>
            {!revealed && card.hint && (
              <div className="text-xs text-amber-200/70 italic text-center">💡 {card.hint}</div>
            )}
            {!revealed ? (
              <button onClick={() => setRevealed(true)} className="btn-primary mt-4">
                Révéler la réponse
              </button>
            ) : (
              <div className="grid grid-cols-2 gap-3 mt-4">
                <button onClick={() => answer(false)} className="btn bg-bad/90 text-white">
                  ❌ Manqué
                </button>
                <button onClick={() => answer(true)} className="btn bg-good text-black">
                  ✅ Su
                </button>
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </main>
  );
}
