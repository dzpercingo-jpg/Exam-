"use client";
import { useEffect, useRef, useState } from "react";
import Header from "@/components/Header";
import Mascot from "@/components/Mascot";
import { update } from "@/lib/storage";
import { buzz } from "@/components/Haptics";
import { bigPop } from "@/components/Confetti";

type Phase = "idle" | "focus" | "break" | "micro";

export default function Sprint() {
  const [phase, setPhase] = useState<Phase>("idle");
  const [seconds, setSeconds] = useState(40 * 60);
  const intRef = useRef<any>(null);
  const [round, setRound] = useState(1);

  useEffect(() => {
    if (phase === "idle") return;
    intRef.current = setInterval(() => {
      setSeconds((s) => {
        if (s <= 1) {
          clearInterval(intRef.current);
          buzz([300, 200, 300]);
          if (phase === "focus") {
            setPhase("micro");
            return 5 * 60;
          }
          if (phase === "micro") {
            setPhase("break");
            return 10 * 60;
          }
          if (phase === "break") {
            setRound((r) => r + 1);
            setPhase("focus");
            update((st) => ({ ...st, sprints: st.sprints + 1 }));
            bigPop();
            return 40 * 60;
          }
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(intRef.current);
  }, [phase]);

  function start() {
    setPhase("focus");
    setSeconds(40 * 60);
  }
  function reset() {
    setPhase("idle");
    setSeconds(40 * 60);
    setRound(1);
  }

  const m = Math.floor(seconds / 60);
  const s = seconds % 60;

  const labels: Record<Phase, string> = {
    idle: "Prêt à sprinter ?",
    focus: "🎯 Focus 40 min — auto-test actif",
    micro: "⚡ Micro-révision 5 min — re-teste les notions",
    break: "☕ Pause 10 min — bouge, hydrate, déconnecte",
  };

  const colors: Record<Phase, string> = {
    idle: "from-violet-500 to-fuchsia-500",
    focus: "from-emerald-400 to-teal-500",
    micro: "from-amber-400 to-orange-500",
    break: "from-cyan-400 to-blue-500",
  };

  return (
    <main className="max-w-md mx-auto px-4 pb-24">
      <Header back title="Sprint 40/10" />
      <div className="text-center mt-3">
        <Mascot mood={phase === "focus" ? "thinking" : phase === "break" ? "happy" : "idle"} size={92} className="mx-auto" />
        <div className="mt-3 text-ink/80 text-sm">Round {round}</div>
        <div className={`inline-block mt-1 px-4 py-1 rounded-full text-sm bg-gradient-to-r ${colors[phase]} text-black font-semibold`}>
          {labels[phase]}
        </div>
      </div>

      <div className="my-8 flex items-center justify-center">
        <div className="relative w-64 h-64 rounded-full glass flex items-center justify-center">
          <div className="text-6xl font-mono tabular-nums">
            {m}:{s.toString().padStart(2, "0")}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {phase === "idle" ? (
          <button onClick={start} className="btn-primary col-span-2">▶ Démarrer le sprint</button>
        ) : (
          <>
            <button onClick={reset} className="btn-ghost">⏹ Stop</button>
            <button onClick={() => setSeconds(0)} className="btn-secondary">⏭ Skip phase</button>
          </>
        )}
      </div>

      <p className="text-xs text-ink/50 mt-6 text-center px-3 leading-snug">
        40 min de tests actifs, 5 min de micro-révision rapide (les 5 premières minutes recapitulent les 40 précédentes), puis 10 min de pause hors écran. Loi de Kornell (APA, 2009).
      </p>
    </main>
  );
}
