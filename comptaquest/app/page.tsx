"use client";
import Link from "next/link";
import { motion } from "framer-motion";
import Header from "@/components/Header";
import Mascot from "@/components/Mascot";

const MODES = [
  {
    href: "/diagnostic",
    title: "Diagnostic Cinglant",
    sub: "15 min · Trouve tes 3 trous noirs avant tout",
    color: "from-rose-500 to-amber-500",
    icon: "🎯",
    badge: "Commence ici",
  },
  {
    href: "/leitner",
    title: "Boîte à Flashcards",
    sub: "Spaced Repetition · 5 niveaux · 80+ cartes",
    color: "from-fuchsia-500 to-violet-600",
    icon: "🧠",
  },
  {
    href: "/qcm",
    title: "Mélange du Chef (QCM)",
    sub: "Interleaving · TVA, achats, amortissements mélangés",
    color: "from-cyan-400 to-blue-500",
    icon: "🎲",
  },
  {
    href: "/recall",
    title: "Page Blanche",
    sub: "Récupération active · Écris tout ce que tu sais",
    color: "from-emerald-400 to-teal-500",
    icon: "📝",
  },
  {
    href: "/aloud",
    title: "À Voix Haute",
    sub: "Production effect · Explique en 60s",
    color: "from-amber-400 to-orange-500",
    icon: "🎤",
  },
  {
    href: "/sprint",
    title: "Sprint 40 / 10",
    sub: "Macro-spacing · Pomodoro pour réviser sans saturer",
    color: "from-pink-400 to-rose-500",
    icon: "⏱️",
  },
  {
    href: "/cheatsheet",
    title: "Cheat Sheet & Mnémo",
    sub: "Acronymes RRRE, BTP, comptes 4456x — décharge ton cerveau",
    color: "from-indigo-400 to-purple-500",
    icon: "📜",
  },
  {
    href: "/boss",
    title: "BOSS — Examen Final",
    sub: "3 exercices type 2026 · 20 points · simulation complète",
    color: "from-yellow-400 via-orange-500 to-red-500",
    icon: "👑",
    big: true,
  },
];

export default function Home() {
  return (
    <main className="max-w-md mx-auto px-4 pb-24">
      <Header />
      <section className="mt-2 mb-6 flex items-center gap-4">
        <Mascot mood="boss" size={92} />
        <div>
          <div className="text-2xl font-display font-bold">Salut futur·e CAC 👋</div>
          <p className="text-ink/70 text-sm leading-snug mt-1">
            Examen demain ? On y va. Suis le chemin du <span className="text-amber-300 font-semibold">Diagnostic</span> → <span className="text-fuchsia-400 font-semibold">Flashcards</span> → <span className="text-cyan-300 font-semibold">QCM</span> → <span className="text-yellow-300 font-semibold">Boss</span>.
          </p>
        </div>
      </section>

      <div className="grid gap-3">
        {MODES.map((m, i) => (
          <motion.div
            key={m.href}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.04 }}
          >
            <Link
              href={m.href}
              className={`block rounded-3xl p-4 relative overflow-hidden glass border-white/10 ${
                m.big ? "ring-2 ring-amber-400/40 shadow-glowAmber" : ""
              }`}
            >
              <div className={`absolute inset-0 opacity-20 bg-gradient-to-br ${m.color}`} />
              <div className="relative flex items-center gap-3">
                <div className="text-3xl">{m.icon}</div>
                <div className="flex-1">
                  <div className="font-semibold text-base flex items-center gap-2">
                    {m.title}
                    {m.badge && (
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-300 text-black font-bold uppercase">
                        {m.badge}
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-ink/70 mt-0.5">{m.sub}</div>
                </div>
                <div className="text-ink/60">›</div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>

      <p className="text-center text-[11px] text-ink/40 mt-6 px-4">
        Conçu sur les principes : récupération active, répétition espacée (Leitner), interleaving, production effect, chunking. Toutes les données sont stockées localement dans ton iPhone.
      </p>
    </main>
  );
}
