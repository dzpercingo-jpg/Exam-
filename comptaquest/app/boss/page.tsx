"use client";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Header from "@/components/Header";
import Mascot from "@/components/Mascot";
import { BOSS_EXAM, BossStep } from "@/lib/data";
import { update, bumpStreakAndXp } from "@/lib/storage";
import { bigPop, pop } from "@/components/Confetti";
import { buzz } from "@/components/Haptics";
import Link from "next/link";

function normalizeNumber(s: string): number | null {
  const v = s.replace(/\s|€/g, "").replace(/,/g, ".");
  const n = parseFloat(v);
  return isNaN(n) ? null : n;
}

export default function Boss() {
  const [stepIdx, setStepIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, any>>({});
  const [validated, setValidated] = useState<Record<string, "ok" | "fail" | "partial">>({});
  const [time, setTime] = useState(0);
  const [running, setRunning] = useState(true);
  const [finalScore, setFinalScore] = useState<number | null>(null);

  useEffect(() => {
    if (!running) return;
    const t = setInterval(() => setTime((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [running]);

  const step = BOSS_EXAM.steps[stepIdx];

  function setAnswer(key: string, value: string) {
    setAnswers((a) => ({ ...a, [key]: value }));
  }

  function validate(s: BossStep) {
    let result: "ok" | "fail" | "partial" = "ok";
    if (s.type === "qcm") {
      const picked = answers[s.id];
      if (picked === undefined) return;
      result = picked === s.correct ? "ok" : "fail";
    } else {
      // calc / ecriture
      let total = 0;
      let okCount = 0;
      s.answers!.forEach((a, i) => {
        total++;
        const got = answers[`${s.id}-${i}`];
        const v = normalizeNumber(got || "");
        const expected = normalizeNumber(a.value)!;
        const tol = a.tolerance ?? 0.01;
        if (v !== null && Math.abs(v - expected) <= tol) okCount++;
      });
      if (okCount === total) result = "ok";
      else if (okCount > 0) result = "partial";
      else result = "fail";
    }
    setValidated((v) => ({ ...v, [s.id]: result }));
    if (result === "ok") {
      pop();
      buzz(8);
    } else if (result === "fail") buzz([10, 30, 10]);
  }

  function next() {
    if (stepIdx + 1 < BOSS_EXAM.steps.length) {
      setStepIdx(stepIdx + 1);
    } else {
      setRunning(false);
      // compute score
      const totalSteps = BOSS_EXAM.steps.length;
      const score = BOSS_EXAM.steps.reduce((acc, s) => {
        const v = validated[s.id];
        if (v === "ok") return acc + 1;
        if (v === "partial") return acc + 0.5;
        return acc;
      }, 0);
      const pct = Math.round((score / totalSteps) * 100);
      setFinalScore(pct);
      update((st) => ({ ...st, boss: Math.max(st.boss, pct) }));
      bumpStreakAndXp(50);
      if (pct >= 80) bigPop();
    }
  }

  if (finalScore !== null) {
    return (
      <main className="max-w-md mx-auto px-4 pb-24">
        <Header back title="Boss Examen" />
        <div className="text-center mt-6">
          <Mascot mood={finalScore >= 80 ? "boss" : finalScore >= 50 ? "happy" : "thinking"} size={140} />
          <h1 className="text-3xl font-bold mt-3">{finalScore}%</h1>
          <p className="text-ink/70 mt-1">Temps : {fmt(time)}</p>
          <p className="mt-3 text-ink/80 text-sm px-3">
            {finalScore >= 80
              ? "Tu es prêt·e. Va dormir 7-9h, tu vas tout déchirer."
              : finalScore >= 50
              ? "Solide. Fais une nouvelle session de Flashcards sur tes points faibles puis refais ce boss."
              : "Pas grave, c'est le but du diagnostic. Fais un round Flashcards puis QCM puis reviens. Tu vas y arriver."}
          </p>
        </div>
        <div className="mt-6 grid gap-3">
          <button
            onClick={() => {
              setAnswers({});
              setValidated({});
              setFinalScore(null);
              setStepIdx(0);
              setTime(0);
              setRunning(true);
            }}
            className="btn-primary"
          >
            ↻ Refaire le Boss
          </button>
          <Link href="/leitner" className="btn-secondary text-center block">🧠 Réviser les flashcards</Link>
          <Link href="/" className="btn-ghost text-center block">Accueil</Link>
        </div>
      </main>
    );
  }

  const v = validated[step.id];

  return (
    <main className="max-w-md mx-auto px-4 pb-24">
      <Header back title={`Boss · ${stepIdx + 1}/${BOSS_EXAM.steps.length}`} />
      <div className="flex justify-between items-center text-xs text-ink/60 my-2 px-1">
        <span>⏱ {fmt(time)}</span>
        <Progress current={stepIdx + 1} total={BOSS_EXAM.steps.length} />
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={step.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          className="glass rounded-3xl p-5"
        >
          <div className="text-xs uppercase tracking-wider text-amber-300">{step.title}</div>
          <div className="text-base mt-2 leading-snug">{step.prompt}</div>

          {step.type === "qcm" && (
            <div className="grid gap-2 mt-4">
              {step.options!.map((opt, idx) => {
                const isCorrect = v && idx === step.correct;
                const isPicked = answers[step.id] === idx;
                const isWrong = v === "fail" && isPicked;
                return (
                  <button
                    key={idx}
                    onClick={() => v ? null : setAnswer(step.id, idx as any)}
                    className={`text-left rounded-2xl px-4 py-3 border transition ${
                      isCorrect
                        ? "bg-good/20 border-good"
                        : isWrong
                        ? "bg-bad/20 border-bad shake"
                        : isPicked
                        ? "bg-fuchsia-500/20 border-fuchsia-400"
                        : "bg-white/5 border-white/10"
                    }`}
                  >
                    <span className="font-bold mr-2 text-ink/70">{String.fromCharCode(65 + idx)}.</span>
                    {opt}
                  </button>
                );
              })}
            </div>
          )}

          {step.type !== "qcm" && (
            <div className="grid gap-2 mt-4">
              {step.answers!.map((a, i) => {
                const key = `${step.id}-${i}`;
                const expected = normalizeNumber(a.value)!;
                const tol = a.tolerance ?? 0.01;
                const val = answers[key] || "";
                const num = normalizeNumber(val);
                const lineOk = v && num !== null && Math.abs(num - expected) <= tol;
                const lineFail = v && (num === null || Math.abs(num - expected) > tol);
                return (
                  <div key={key} className="flex items-center gap-2">
                    <label className="flex-1 text-sm text-ink/80">{a.label}</label>
                    <input
                      inputMode="decimal"
                      value={val}
                      disabled={!!v}
                      placeholder="?"
                      onChange={(e) => setAnswer(key, e.target.value)}
                      className={`w-32 rounded-xl bg-white/5 border px-3 py-2 text-right font-mono ${
                        lineOk
                          ? "border-good text-good"
                          : lineFail
                          ? "border-bad text-bad"
                          : "border-white/10"
                      }`}
                    />
                  </div>
                );
              })}
            </div>
          )}

          {v && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className={`mt-4 p-3 rounded-2xl text-sm border ${
                v === "ok"
                  ? "bg-good/10 border-good/40 text-good"
                  : v === "partial"
                  ? "bg-amber-300/10 border-amber-300/40 text-amber-200"
                  : "bg-bad/10 border-bad/40 text-bad"
              }`}
            >
              <span className="font-semibold">
                {v === "ok" ? "✅ Excellent." : v === "partial" ? "⚠️ Presque." : "❌ Raté."}
              </span>{" "}
              <span className="text-ink/80">{step.explanation}</span>
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>

      <div className="grid grid-cols-2 gap-3 mt-4">
        {!v ? (
          <button
            onClick={() => validate(step)}
            disabled={
              step.type === "qcm"
                ? answers[step.id] === undefined
                : !step.answers!.every((_, i) => (answers[`${step.id}-${i}`] || "").length > 0)
            }
            className="btn-primary col-span-2 disabled:opacity-50"
          >
            Valider
          </button>
        ) : (
          <button onClick={next} className="btn-secondary col-span-2">
            {stepIdx + 1 < BOSS_EXAM.steps.length ? "Suivant →" : "Voir le score"}
          </button>
        )}
      </div>
    </main>
  );
}

function Progress({ current, total }: { current: number; total: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: total }).map((_, i) => (
        <div
          key={i}
          className={`h-1.5 w-3 rounded-full ${
            i < current ? "bg-fuchsia-400" : "bg-white/10"
          }`}
        />
      ))}
    </div>
  );
}

function fmt(s: number) {
  const m = Math.floor(s / 60);
  const sec = s % 60;
  return `${m}:${sec.toString().padStart(2, "0")}`;
}
