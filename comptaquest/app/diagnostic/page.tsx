"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Header from "@/components/Header";
import Mascot from "@/components/Mascot";
import { CHAPTERS, THEMES } from "@/lib/data";
import { update, bumpStreakAndXp } from "@/lib/storage";
import { buzz } from "@/components/Haptics";
import Link from "next/link";

export default function Diagnostic() {
  const [i, setI] = useState(0);
  const [results, setResults] = useState<{ id: string; ok: boolean }[]>([]);
  const [done, setDone] = useState(false);
  const c = CHAPTERS[i];

  function answer(ok: boolean) {
    buzz(ok ? 8 : [10, 30, 10]);
    const next = [...results, { id: c.id, ok }];
    setResults(next);
    if (i + 1 < CHAPTERS.length) {
      setI(i + 1);
    } else {
      // persist
      update((s) => {
        const diag = { ...s.diagnostic };
        next.forEach((r) => (diag[r.id] = r.ok ? "ok" : "fail"));
        return { ...s, diagnostic: diag };
      });
      bumpStreakAndXp(15);
      setDone(true);
    }
  }

  if (done) {
    const fails = results.filter((r) => !r.ok).map((r) => CHAPTERS.find((c) => c.id === r.id)!);
    return (
      <main className="max-w-md mx-auto px-4 pb-24">
        <Header back title="Diagnostic" />
        <div className="text-center mt-4">
          <Mascot mood="boss" size={120} />
          <h1 className="text-2xl font-bold mt-3">Diagnostic terminé</h1>
          <p className="text-ink/70 mt-1">Score : {results.filter((r) => r.ok).length}/{CHAPTERS.length}</p>
        </div>
        <div className="glass rounded-3xl p-5 mt-6">
          <div className="font-semibold mb-3">🚨 À réviser EN PRIORITÉ :</div>
          {fails.length === 0 ? (
            <p className="text-emerald-400">Tu maîtrises tout. File au Boss, légende.</p>
          ) : (
            <ul className="space-y-2">
              {fails.map((f) => (
                <li key={f.id} className="flex gap-2 items-start">
                  <span className="text-amber-300 font-bold">•</span>
                  <div>
                    <div className="font-semibold text-ink">{f.title}</div>
                    <div className="text-xs text-ink/60">{THEMES[f.theme].label}</div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className="mt-6 grid gap-3">
          <Link href="/leitner" className="btn-primary text-center block">
            🧠 Aller aux Flashcards
          </Link>
          <Link href="/" className="btn-ghost text-center block">Retour à l'accueil</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="max-w-md mx-auto px-4 pb-24">
      <Header back title="Diagnostic Cinglant" />
      <div className="text-center mt-3 text-ink/70 text-sm">
        {i + 1} / {CHAPTERS.length} · 30s par question
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={c.id}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -14 }}
          className="glass rounded-3xl p-5 mt-4"
        >
          <div className="text-xs text-fuchsia-300 uppercase tracking-wider">
            {THEMES[c.theme].emoji} {c.title}
          </div>
          <div className="text-xl font-semibold mt-3 leading-snug">{c.question}</div>
          <p className="text-xs text-ink/50 mt-3">
            👉 Réponds dans ta tête ou à voix haute. Si tu hésites ou si tu sèches, mets ❌.
          </p>
        </motion.div>
      </AnimatePresence>
      <div className="grid grid-cols-2 gap-3 mt-6">
        <button onClick={() => answer(false)} className="btn bg-bad/90 text-white">
          ❌ Je sèche
        </button>
        <button onClick={() => answer(true)} className="btn bg-good text-black">
          ✅ Maîtrisé
        </button>
      </div>
    </main>
  );
}
