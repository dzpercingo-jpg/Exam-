"use client";

const KEY = "comptaquest:v1";

export type AppState = {
  xp: number;
  streak: number;
  lastActiveDay: string | null;
  // Leitner: cardId -> { box: 1..5, due: ISO }
  leitner: Record<string, { box: number; due: string }>;
  // QCM stats: id -> { right, wrong }
  qcm: Record<string, { right: number; wrong: number }>;
  // Diagnostic
  diagnostic: Record<string, "ok" | "fail">;
  // Boss best score (% out of 100)
  boss: number;
  // Settings
  sound: boolean;
  haptics: boolean;
  // Productivity (sprint sessions)
  sprints: number;
};

const initial: AppState = {
  xp: 0,
  streak: 0,
  lastActiveDay: null,
  leitner: {},
  qcm: {},
  diagnostic: {},
  boss: 0,
  sound: true,
  haptics: true,
  sprints: 0,
};

export function loadState(): AppState {
  if (typeof window === "undefined") return initial;
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return initial;
    return { ...initial, ...JSON.parse(raw) };
  } catch {
    return initial;
  }
}

export function saveState(s: AppState) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(KEY, JSON.stringify(s));
  } catch {}
}

export function update(fn: (s: AppState) => AppState) {
  const s = loadState();
  const next = fn(s);
  saveState(next);
  return next;
}

export function todayKey() {
  return new Date().toISOString().slice(0, 10);
}

export function bumpStreakAndXp(xpAdd: number) {
  return update((s) => {
    const today = todayKey();
    let streak = s.streak;
    if (s.lastActiveDay !== today) {
      const yest = new Date();
      yest.setDate(yest.getDate() - 1);
      const yKey = yest.toISOString().slice(0, 10);
      streak = s.lastActiveDay === yKey ? s.streak + 1 : 1;
    }
    return {
      ...s,
      xp: s.xp + xpAdd,
      streak,
      lastActiveDay: today,
    };
  });
}

// ---- Leitner ----
const BOX_DELAYS = [0, 1, 2, 4, 7, 14]; // index = box (1..5)

export function leitnerInit(cardIds: string[]) {
  return update((s) => {
    const next = { ...s.leitner };
    const today = new Date();
    cardIds.forEach((id) => {
      if (!next[id]) {
        next[id] = { box: 1, due: today.toISOString() };
      }
    });
    return { ...s, leitner: next };
  });
}

export function leitnerDueIds(s: AppState, cardIds: string[]): string[] {
  const now = Date.now();
  return cardIds.filter((id) => {
    const it = s.leitner[id];
    if (!it) return true; // new
    return new Date(it.due).getTime() <= now;
  });
}

export function leitnerAnswer(cardId: string, ok: boolean) {
  return update((s) => {
    const cur = s.leitner[cardId] || { box: 1, due: new Date().toISOString() };
    let box = ok ? Math.min(5, cur.box + 1) : 1;
    const days = BOX_DELAYS[box];
    const due = new Date();
    due.setDate(due.getDate() + days);
    return {
      ...s,
      leitner: { ...s.leitner, [cardId]: { box, due: due.toISOString() } },
    };
  });
}

export function getLevel(xp: number) {
  // simple: 100 XP per level
  const level = Math.max(1, Math.floor(xp / 100) + 1);
  const inLevel = xp % 100;
  return { level, inLevel, next: 100 };
}
