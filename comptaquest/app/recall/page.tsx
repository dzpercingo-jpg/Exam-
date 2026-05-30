"use client";
import { useEffect, useState } from "react";
import Header from "@/components/Header";
import { THEMES, Theme } from "@/lib/data";
import { bumpStreakAndXp } from "@/lib/storage";
import Mascot from "@/components/Mascot";
import { motion } from "framer-motion";

const TOPICS: { theme: Theme; title: string; minWords: number; cues: string[] }[] = [
  {
    theme: "tva",
    title: "Mécanisme et écritures de la TVA",
    minWords: 50,
    cues: [
      "44571 / 44566 / 44562 / 44551 / 44567",
      "Fait générateur vs exigibilité (livraison vs encaissement)",
      "Acquisition intracom auto-liquidée",
      "Comment passer du TTC au HT (×100/120)",
    ],
  },
  {
    theme: "achats",
    title: "Achats / Ventes : factures et réductions",
    minWords: 50,
    cues: [
      "Ordre RRRE, base TVA",
      "Factures de doit vs avoir",
      "Comptes 607, 707, 401, 411, 665, 765, 609, 709",
      "Avances 4091 / 4191",
    ],
  },
  {
    theme: "amort",
    title: "Amortissements (linéaire / dégressif / unité d'œuvre)",
    minWords: 50,
    cues: [
      "Base = VB − VR",
      "Linéaire : prorata jours, T = 100/n",
      "Dégressif : prorata mois, coefs 1,25 / 1,75 / 2,25",
      "Comptes 681 et 28",
    ],
  },
  {
    theme: "orga",
    title: "Organisation comptable",
    minWords: 40,
    cues: [
      "7 classes, 5 → bilan, 6/7 → CR",
      "Journal → Grand livre → Balance → Bilan + CR",
      "Débit / crédit pour actif/passif/charge/produit",
    ],
  },
];

export default function Recall() {
  const [topicI, setTopicI] = useState(0);
  const [text, setText] = useState("");
  const [phase, setPhase] = useState<"write" | "compare">("write");
  const [seconds, setSeconds] = useState(600);

  useEffect(() => {
    if (phase !== "write") return;
    const t = setInterval(() => setSeconds((s) => Math.max(0, s - 1)), 1000);
    return () => clearInterval(t);
  }, [phase]);

  const topic = TOPICS[topicI];

  function done() {
    setPhase("compare");
    bumpStreakAndXp(20);
  }

  return (
    <main className="max-w-md mx-auto px-4 pb-24">
      <Header back title="Page Blanche" />
      <div className="flex gap-2 my-3 overflow-x-auto no-scrollbar">
        {TOPICS.map((t, i) => (
          <button
            key={t.title}
            onClick={() => {
              setTopicI(i);
              setText("");
              setPhase("write");
              setSeconds(600);
            }}
            className={`whitespace-nowrap text-xs px-3 py-1 rounded-full border ${
              i === topicI
                ? "bg-fuchsia-500/30 border-fuchsia-400"
                : "bg-white/5 border-white/10 text-ink/70"
            }`}
          >
            {THEMES[t.theme].emoji} {THEMES[t.theme].label}
          </button>
        ))}
      </div>

      <div className="glass rounded-3xl p-4">
        <div className="font-semibold">{topic.title}</div>
        <p className="text-xs text-ink/60 mt-1">
          {phase === "write"
            ? "Écris TOUT ce dont tu te souviens. Sans regarder le cours. C'est l'effort de récupération qui ancre la mémoire."
            : "Compare maintenant avec les indices ci-dessous et complète/corrige."}
        </p>
        {phase === "write" && (
          <div className="mt-2 flex justify-between text-xs">
            <span className="text-ink/60">{text.split(/\s+/).filter(Boolean).length} mots</span>
            <span className={`${seconds < 60 ? "text-bad" : "text-ink/60"}`}>
              ⏱ {Math.floor(seconds / 60)}:{(seconds % 60).toString().padStart(2, "0")}
            </span>
          </div>
        )}
      </div>

      {phase === "write" ? (
        <>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Écris ici…"
            className="w-full mt-3 h-64 p-4 rounded-3xl glass border-white/10 text-ink resize-none placeholder:text-ink/40"
          />
          <button onClick={done} className="btn-primary w-full mt-3">
            ✅ Terminé — Comparer
          </button>
        </>
      ) : (
        <>
          <div className="glass rounded-3xl p-4 mt-3">
            <div className="text-sm font-semibold mb-2">📌 Points-clés à vérifier :</div>
            <ul className="space-y-2 text-sm">
              {topic.cues.map((c, i) => (
                <motion.li
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.07 }}
                  className="flex gap-2"
                >
                  <span className="text-amber-300">●</span>
                  <span>{c}</span>
                </motion.li>
              ))}
            </ul>
          </div>
          <div className="glass rounded-3xl p-4 mt-3">
            <div className="text-sm font-semibold mb-2">Ta production :</div>
            <pre className="whitespace-pre-wrap text-sm text-ink/80">{text || "(rien écrit)"}</pre>
          </div>
          <div className="grid grid-cols-2 gap-3 mt-3">
            <button
              onClick={() => {
                setText("");
                setPhase("write");
                setSeconds(600);
              }}
              className="btn-ghost"
            >
              ↻ Refaire
            </button>
            <button
              onClick={() => {
                setTopicI((topicI + 1) % TOPICS.length);
                setText("");
                setPhase("write");
                setSeconds(600);
              }}
              className="btn-primary"
            >
              Sujet suivant →
            </button>
          </div>
        </>
      )}
      <div className="text-center mt-4 opacity-70">
        <Mascot mood="thinking" size={64} className="mx-auto" />
      </div>
    </main>
  );
}
