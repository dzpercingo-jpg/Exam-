"use client";
import { motion } from "framer-motion";

type Mood = "idle" | "happy" | "thinking" | "sad" | "boss";

export default function Mascot({
  mood = "idle",
  size = 96,
  className = "",
}: {
  mood?: Mood;
  size?: number;
  className?: string;
}) {
  // little accountant owl 🦉 with abacus, all SVG so no asset deps.
  const eyeY = mood === "thinking" ? 60 : mood === "sad" ? 65 : 58;
  const mouth = (() => {
    switch (mood) {
      case "happy":
        return "M70 90 Q100 110 130 90";
      case "sad":
        return "M70 100 Q100 85 130 100";
      case "thinking":
        return "M75 95 L125 95";
      case "boss":
        return "M70 95 Q100 115 130 95";
      default:
        return "M75 92 Q100 100 125 92";
    }
  })();

  return (
    <motion.div
      className={className}
      style={{ width: size, height: size }}
      animate={{ y: [0, -4, 0] }}
      transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
    >
      <svg viewBox="0 0 200 200" width={size} height={size}>
        <defs>
          <linearGradient id="g1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#a855f7" />
            <stop offset="1" stopColor="#6d28d9" />
          </linearGradient>
          <linearGradient id="g2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#fde68a" />
            <stop offset="1" stopColor="#f59e0b" />
          </linearGradient>
        </defs>
        {/* body */}
        <ellipse cx="100" cy="115" rx="62" ry="60" fill="url(#g1)" />
        {/* belly */}
        <ellipse cx="100" cy="130" rx="38" ry="40" fill="#1f0a3a" />
        {/* eyes */}
        <circle cx="78" cy={eyeY} r="16" fill="white" />
        <circle cx="122" cy={eyeY} r="16" fill="white" />
        <circle cx="78" cy={eyeY + 2} r="6" fill="#0a0118" />
        <circle cx="122" cy={eyeY + 2} r="6" fill="#0a0118" />
        <circle cx="80" cy={eyeY} r="2" fill="white" />
        <circle cx="124" cy={eyeY} r="2" fill="white" />
        {/* beak */}
        <polygon points="100,75 92,85 108,85" fill="url(#g2)" />
        {/* mouth */}
        <path d={mouth} stroke="#fde68a" strokeWidth="3" fill="none" strokeLinecap="round" />
        {/* tiny graduation cap if boss */}
        {mood === "boss" && (
          <g>
            <rect x="60" y="32" width="80" height="8" fill="#0f172a" />
            <polygon points="100,18 150,38 100,58 50,38" fill="#0f172a" />
            <line x1="100" y1="58" x2="100" y2="78" stroke="#fde68a" strokeWidth="2" />
            <circle cx="100" cy="80" r="3" fill="#f59e0b" />
          </g>
        )}
        {/* feet */}
        <path d="M75 170 q-6 10 -10 4 q4 -2 8 -10 z" fill="#fde68a" />
        <path d="M125 170 q6 10 10 4 q-4 -2 -8 -10 z" fill="#fde68a" />
      </svg>
    </motion.div>
  );
}
