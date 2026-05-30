"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Header from "@/components/Header";
import { QCMS, THEMES } from "@/lib/data";
import { update, bumpStreakAndXp } from "@/lib/storage";
import { pop, bigPop } from "@/components/Confetti";
import { buzz } from "@/components/Haptics";
import Link from "next/link";
import Mascot from "@/components/Mascot";

function shuffle<T>(a: T[]) {
  return [...a].sort(() => Math.random() - 0.5);
}

export default function QCMPage() {
  const [order, setOrder] = useState<typeof QCMS>([]);
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [done, setDone] = useState(false);

  useEffect(() => {
    setOrder(shuffle(QCMS).slice(0, 12));
  }, []);

  if (order.length === 0) return null;
  const q = order[i];

  function pick(idx: number) {
    if (picked !== null) return;
    setPicked(idx);
    const ok = idx === q.correct;
    buzz(ok ? 8 : [10, 30, 10]);
    if (ok) {
      pop();
      setScore(score + 1);
      bumpStreakAndXp(8);
    } else {
      bumpStreakAndXp(2);
    }
    update((s) => {
      const stat = s.qcm[q.id] || { right: 0, wrong: 0 };
      return {
        ...s,
        qcm: { ...s.qcm, [q.id]: { right: stat.right + (ok ? 1 : 0), wrong: stat.wrong + (ok ? 0 : 1) } },
      };
    });
  }

  function next() {
    setPicked(null);
    if (i + 1 < order.length) setI(i + 1);
    else {
      setDone(true);
      if (score >= order.length * 0.8) bigPop();
    }
  }

  if (done) {
    const pct = Math.round((score / order.length) * 100);
    return (
      <main className="max-w-md mx-auto px-4 pb-24">
        <Header back title="QCM" />
        <div className="text-center mt-6">
          <Mascot mood={pct >= 80 ? "boss" : pct >= 50 ? "happy" : "thinking"} size={120} />
          <h1 className="text-3xl font-bold mt-2">{score}/{order.length}</h1>
          <div className="text-ink/70">soit {pct}%</div>
          <div className="mt-6 flex gap-3 justify-center">
            <button
              onClick={() => {
                setOrder(shuffle(QCMS).slice(0, 12));
                setI(0);
                setScore(0);
                setDone(false);
                setPicked(null);
              }}
              className="btn-primary"
            >
              ↻ Nouveau set
            </button>
            <Link href="/" className="btn-ghost">Accueil</Link>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="max-w-md mx-auto px-4 pb-24">
      <Header back title="QCM mélangé" />
      <div className="flex justify-between text-xs text-ink/60 px-2 mt-2">
        <span>{i + 1} / {order.length}</span>
        <span>Score {score}</span>
      </div>
      <AnimatePresence mode="wait">
        <motion.div
          key={q.id}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -14 }}
          className="glass rounded-3xl p-5 mt-3"
        >
          <div className="text-xs uppercase tracking-wider text-fuchsia-300">
            {THEMES[q.theme].emoji} {THEMES[q.theme].label}
          </div>
          <div className="text-lg font-semibold mt-2 leading-snug">{q.q}</div>
          <div className="grid gap-2 mt-4">
            {q.options.map((opt, idx) => {
              const isCorrect = picked !== null && idx === q.correct;
              const isWrong = picked === idx && idx !== q.correct;
              return (
                <button
                  key={idx}
                  disabled={picked !== null}
                  onClick={() => pick(idx)}
                  className={`text-left rounded-2xl px-4 py-3 border transition ${
                    isCorrect
                      ? "bg-good/20 border-good text-good"
                      : isWrong
                      ? "bg-bad/20 border-bad text-bad shake"
                      : "bg-white/5 border-white/10 hover:bg-white/10"
                  }`}
                >
                  <span className="font-bold mr-2 text-ink/70">{String.fromCharCode(65 + idx)}.</span>
                  {opt}
                </button>
              );
            })}
          </div>
          {picked !== null && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="mt-4 p-3 rounded-2xl bg-amber-300/10 border border-amber-300/30 text-sm"
            >
              <span className="font-semibold">💡 </span>{q.why}
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>
      {picked !== null && (
        <button onClick={next} className="btn-primary w-full mt-4">
          {i + 1 < order.length ? "Suivant →" : "Voir le score"}
        </button>
      )}
    </main>
  );
}
