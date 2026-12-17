"use client";

// Small graphics built from plain shapes (no drawings or generated images).
import { motion } from "motion/react";

// The app mark: a delivery truck (grey box, red cab with a window) and a red location pin
export function MiniTruck({ size = 30 }) {
  const ink = "#2a2a30";
  return (
    <svg width={size} height={size * 0.8} viewBox="0 0 40 32" aria-hidden style={{ overflow: "visible", filter: "drop-shadow(0 0 0.6px #fff) drop-shadow(0 0 0.6px #fff)" }}>
      {/* cargo box */}
      <rect x="4.5" y="8.5" width="20" height="16.5" fill="#e2e6eb" stroke={ink} strokeWidth="1.8" strokeLinejoin="round" />
      {/* cab + window */}
      <path d="M24.5 12.5 H31.8 Q34 12.5 35 14.8 L36.8 18.8 V25 H24.5 Z" fill="#e8505b" stroke={ink} strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M30.2 14.6 H31.6 Q32.8 14.6 33.4 15.9 L34.2 17.9 H30.2 Z" fill="#bfe4f2" stroke={ink} strokeWidth="1.1" strokeLinejoin="round" />
      {/* chassis */}
      <rect x="3.2" y="23.6" width="34.6" height="3.2" rx="1.6" fill={ink} />
      {/* wheels */}
      {[11.5, 30.5].map((x) => (
        <g key={x}>
          <circle cx={x} cy="27.6" r="3.7" fill="#3b3b43" stroke={ink} strokeWidth="1.4" />
          <circle cx={x} cy="27.6" r="1.3" fill="#9c9ca5" />
        </g>
      ))}
      {/* location pin */}
      <path d="M10.5 16.4 C 6.6 12, 4.6 9.4, 4.6 6.9 A5.9 5.9 0 0 1 16.4 6.9 C 16.4 9.4, 14.4 12, 10.5 16.4 Z" fill="#e8505b" stroke={ink} strokeWidth="1.6" strokeLinejoin="round" />
      <circle cx="10.5" cy="6.9" r="2.3" fill="#fff" stroke={ink} strokeWidth="1" />
    </svg>
  );
}

export function Logo({ dark = false }) {
  return (
    <div className="flex items-center gap-2">
      <MiniTruck />
      <span className={`text-[19px] font-extrabold tracking-tight ${dark ? "text-white" : "text-ink"}`}>
        Par<span className="text-brand">cel</span>
      </span>
    </div>
  );
}

function Box({ w, h, className = "", tape = true }) {
  return (
    <div className={`absolute rounded-[4px] ${className}`} style={{ width: w, height: h, background: "linear-gradient(160deg, #f2c993 0%, #e3aa66 60%, #d89a55 100%)", boxShadow: "inset -6px -6px 0 rgba(150,90,30,0.12), 0 8px 18px -8px rgba(120,60,20,0.45)" }}>
      <span className="absolute inset-x-0 top-0 h-[22%] rounded-t-[4px]" style={{ background: "linear-gradient(180deg, #f7d9ad, #eec089)" }} />
      {tape && <span className="absolute left-1/2 top-0 h-full w-[14%] -translate-x-1/2" style={{ background: "rgba(200,140,70,0.45)" }} />}
    </div>
  );
}

// Stack of parcels, used until a real photo is added
export function BoxStack({ className = "" }) {
  return (
    <div className={`relative h-[190px] w-[190px] ${className}`}>
      <Box w={110} h={78} className="bottom-0 left-0" />
      <Box w={96} h={70} className="bottom-0 right-0" />
      <Box w={92} h={66} className="bottom-[74px] left-[38px]" />
      <Box w={62} h={46} className="bottom-[136px] left-[54px]" tape={false} />
    </div>
  );
}

// Delivery truck with a ticking clock: the "Signing you in…" animation.
// Red slanted cargo box, orange cab with a blue window, dark wheels with grey hubs,
// a big white clock on the box whose two red hands spin, and cream speed lines behind.
export function TruckClock({ width = 150 }) {
  const ink = "#2f2e35";
  const hand = "#d63c57";
  return (
    <svg width={width} height={width * 0.62} viewBox="10 60 520 322" aria-hidden style={{ overflow: "visible" }}>
      {/* speed lines */}
      {[
        [22, 268, 74, 0],
        [44, 300, 50, 0.25],
        [10, 330, 38, 0.5],
      ].map(([x, y, w, d], k) => (
        <motion.rect
          key={k}
          x={x}
          y={y}
          width={w}
          height="10"
          rx="5"
          fill="#f2dfb8"
          animate={{ x: [12, -14], opacity: [0, 1, 0] }}
          transition={{ duration: 0.75, repeat: Infinity, delay: d, ease: "easeOut" }}
        />
      ))}

      {/* cargo box: slanted back, darker band along the bottom */}
      <polygon points="152,160 408,160 408,358 118,358" fill="#e14a5c" />
      <polygon points="128,304 408,304 408,358 118,358" fill="#cf3a4e" />

      {/* cab */}
      <path d="M395 176 H468 Q489 176 491 196 L493 286 H510 Q521 286 521 298 V344 Q521 358 507 358 H395 Z" fill="#f8a83e" />
      <path d="M395 300 H521 V344 Q521 358 507 358 H395 Z" fill="#f2902f" />
      <rect x="425" y="204" width="60" height="52" rx="7" fill="#cfe6ff" />
      <rect x="425" y="204" width="12" height="52" rx="4" fill="#b7d6fb" />

      {/* wheels */}
      {[200, 450].map((cx) => (
        <g key={cx}>
          <circle cx={cx} cy="366" r="33" fill={ink} />
          <circle cx={cx} cy="366" r="15" fill="#d5d5db" />
        </g>
      ))}

      {/* clock */}
      <circle cx="207" cy="172" r="101" fill="#000" opacity="0.06" />
      <circle cx="205" cy="168" r="100" fill="#ececf0" />
      <circle cx="205" cy="168" r="90" fill="#fff" />
      <rect x="199" y="92" width="12" height="24" rx="6" fill="#cacad0" />
      <rect x="199" y="220" width="12" height="24" rx="6" fill="#cacad0" />
      <rect x="129" y="162" width="24" height="12" rx="6" fill="#cacad0" />
      <rect x="257" y="162" width="24" height="12" rx="6" fill="#cacad0" />
      {/* hands turn around the centre of the clock */}
      <g>
        <rect x="198.5" y="96" width="13" height="78" rx="6.5" fill={hand} />
        <animateTransform attributeName="transform" type="rotate" from="0 205 168" to="360 205 168" dur="0.9s" repeatCount="indefinite" />
      </g>
      <g>
        <rect x="198.5" y="116" width="13" height="58" rx="6.5" fill={hand} />
        <animateTransform attributeName="transform" type="rotate" from="140 205 168" to="500 205 168" dur="2.4s" repeatCount="indefinite" />
      </g>
      <circle cx="205" cy="168" r="15" fill={ink} />
    </svg>
  );
}
