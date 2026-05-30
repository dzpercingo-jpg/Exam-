"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { loadState, getLevel, AppState } from "@/lib/storage";

export default function Header({ back = false, title }: { back?: boolean; title?: string }) {
  const [state, setState] = useState<AppState | null>(null);
  useEffect(() => {
    setState(loadState());
    const handler = () => setState(loadState());
    window.addEventListener("storage", handler);
    return () => window.removeEventListener("storage", handler);
  }, []);

  if (!state) return <div className="h-16" />;
  const { level, inLevel } = getLevel(state.xp);

  return (
    <header className="safe-top sticky top-0 z-30 mb-2">
      <div className="px-4 py-3 flex items-center gap-3 bg-bg/80 backdrop-blur">
        {back ? (
          <Link href="/" className="btn-ghost !py-2 !px-3 text-sm">← Retour</Link>
        ) : (
          <div className="text-2xl font-display font-bold tracking-tight">
            <span className="bg-gradient-to-br from-fuchsia-400 to-amber-300 bg-clip-text text-transparent">
              ComptaQuest
            </span>
          </div>
        )}
        {title && <div className="font-semibold text-ink/90 truncate flex-1">{title}</div>}
        <div className="ml-auto flex items-center gap-2 text-sm">
          <div className="px-3 py-1 rounded-full bg-white/5 border border-white/10">
            <span aria-hidden>🔥</span> {state.streak}
          </div>
          <div className="px-3 py-1 rounded-full bg-white/5 border border-white/10">
            <span aria-hidden>⭐</span> {state.xp}
          </div>
        </div>
      </div>
      <div className="px-4">
        <div className="h-1.5 rounded-full bg-white/5 overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-fuchsia-500 to-amber-400 transition-all"
            style={{ width: `${inLevel}%` }}
          />
        </div>
        <div className="text-[11px] mt-1 text-ink/60">Niveau {level} · {inLevel}/100 vers le niveau suivant</div>
      </div>
    </header>
  );
}
