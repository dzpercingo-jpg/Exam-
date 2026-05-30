"use client";
import confetti from "canvas-confetti";

export function pop() {
  if (typeof window === "undefined") return;
  confetti({
    particleCount: 90,
    spread: 70,
    origin: { y: 0.7 },
    colors: ["#a855f7", "#f59e0b", "#22c55e", "#06b6d4"],
  });
}
export function bigPop() {
  confetti({
    particleCount: 200,
    spread: 110,
    origin: { y: 0.6 },
    colors: ["#a855f7", "#f59e0b", "#22c55e", "#06b6d4", "#f472b6"],
  });
}
