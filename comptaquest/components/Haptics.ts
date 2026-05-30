"use client";

export function buzz(ms: number | number[] = 12) {
  if (typeof navigator === "undefined") return;
  const v = (navigator as any).vibrate;
  try {
    v && v.call(navigator, ms);
  } catch {}
}
