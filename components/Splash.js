"use client";

import { useEffect, useRef } from "react";
import { motion } from "motion/react";
import Rider from "@/components/Rider";

const ease = [0.22, 1, 0.36, 1];
const TOTAL = 5.3; // seconds before the login screen
const RIDE_START = 0.3;
const RIDE_END = 4.7;

// The route, in map units (y grows downward). Straight up, bend right 45°, then straight up again.
const PATH = [
  [0, 0],
  [0, -330],
  [240, -570],
  [240, -980],
];
const ROAD = 46;

// Thin side streets around the route: [x1, y1, x2, y2]
const STREETS = [
  // around the first straight
  [-120, 40, -120, -300], [-120, -120, -25, -120], [-150, -230, -25, -230],
  [25, -40, 110, -40], [110, 60, 110, -280], [25, -190, 110, -190],
  [-120, -300, -25, -300],
  // around the bend
  [-60, -380, 60, -500], [60, -500, 180, -380], [-90, -540, 60, -500],
  [110, -280, 110, -420], [110, -420, 200, -420], [180, -300, 290, -300],
  [290, -300, 290, -470],
  // around the diagonal
  [60, -620, 190, -720], [190, -720, 190, -860], [300, -470, 400, -470],
  [330, -540, 330, -700], [330, -640, 420, -640], [100, -760, 190, -760],
  // around the last straight
  [140, -900, 215, -900], [140, -1000, 140, -820], [265, -830, 360, -830],
  [360, -760, 360, -1000], [265, -960, 360, -960],
];

const segs = PATH.slice(1).map((p, i) => {
  const [x0, y0] = PATH[i];
  const dx = p[0] - x0;
  const dy = p[1] - y0;
  return { x0, y0, dx, dy, len: Math.hypot(dx, dy), heading: (Math.atan2(dx, -dy) * 180) / Math.PI };
});
const LENGTH = segs.reduce((s, g) => s + g.len, 0);
const TURN = 55; // how much road the rider uses to lean into a bend

function pointAt(d) {
  let rest = Math.max(0, Math.min(LENGTH, d));
  for (let i = 0; i < segs.length; i++) {
    const g = segs[i];
    if (rest <= g.len || i === segs.length - 1) {
      const t = g.len ? rest / g.len : 0;
      return { x: g.x0 + g.dx * t, y: g.y0 + g.dy * t };
    }
    rest -= g.len;
  }
  return { x: 0, y: 0 };
}

// Heading eases from one straight to the next around each bend
function headingAt(d) {
  let start = 0;
  let h = segs[0].heading;
  for (let i = 0; i < segs.length - 1; i++) {
    start += segs[i].len;
    const a = segs[i].heading;
    const b = segs[i + 1].heading;
    const t = Math.max(0, Math.min(1, (d - (start - TURN)) / (TURN * 2)));
    const s = t * t * (3 - 2 * t);
    if (d >= start - TURN) h = a + (b - a) * s;
  }
  return h;
}

export default function Splash({ onDone }) {
  const map = useRef(null);
  const rider = useRef(null);
  const steer = useRef(null);

  useEffect(() => {
    const done = setTimeout(onDone, TOTAL * 1000);
    let raf;
    const t0 = performance.now();
    const tick = (now) => {
      const sec = (now - t0) / 1000;
      const p = Math.max(0, Math.min(1, (sec - RIDE_START) / (RIDE_END - RIDE_START)));
      const d = p * (LENGTH - 160) + 40;
      const { x, y } = pointAt(d);
      if (map.current) map.current.setAttribute("transform", `translate(${-x} ${-y})`);
      if (rider.current) rider.current.setAttribute("transform", `rotate(${headingAt(d)})`);
      // lean into the bend: handlebar and arms turn the way the road turns
      const lean = (headingAt(d + 30) - headingAt(d - 30)) / 45;
      if (steer.current) steer.current.style.transform = `rotate(${lean * 11}deg)`;
      if (sec < TOTAL) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      clearTimeout(done);
      cancelAnimationFrame(raf);
    };
  }, [onDone]);

  const road = PATH.map((p) => p.join(",")).join(" ");

  return (
    <motion.div
      className="absolute inset-0 flex flex-col items-center justify-center overflow-hidden bg-white [container-type:size]"
      initial={{ opacity: 1 }}
      animate={{ opacity: [1, 1, 0] }}
      transition={{ duration: TOTAL, times: [0, 0.9, 1] }}
    >
      {/* the map window: soft at every edge, the rider stays in the middle */}
      <motion.div
        className="relative size-[min(440px,calc(100cqh-200px),calc(100cqw-30px))] shrink-0"
        style={{
          WebkitMaskImage: "linear-gradient(180deg, transparent 0%, #000 22%, #000 74%, transparent 100%), linear-gradient(90deg, transparent 0%, #000 18%, #000 82%, transparent 100%)",
          WebkitMaskComposite: "source-in",
          maskImage: "linear-gradient(180deg, transparent 0%, #000 22%, #000 74%, transparent 100%), linear-gradient(90deg, transparent 0%, #000 18%, #000 82%, transparent 100%)",
          maskComposite: "intersect",
        }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.15, duration: 0.5 }}
      >
        <svg viewBox="-165 -165 330 330" className="absolute inset-0 h-full w-full" aria-hidden>
          <g ref={map}>
            {STREETS.map(([x1, y1, x2, y2], k) => (
              <line key={k} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#d9d9de" strokeWidth="3.2" strokeLinecap="square" />
            ))}
            <polyline points={road} fill="none" stroke="#e1e1e5" strokeWidth={ROAD} strokeLinejoin="miter" strokeMiterlimit="4" />
            <polyline points={road} fill="none" stroke="#e8e8eb" strokeWidth={ROAD - 18} strokeLinejoin="miter" strokeMiterlimit="4" />
          </g>
          {/* the rider sits at the centre of the map and scales with it */}
          <g ref={rider}>
            <Rider scale={0.82} steerRef={steer} x={-30 * 0.82} y={-50 * 0.82} />
          </g>
        </svg>
      </motion.div>

      {/* name + line */}
      <motion.div
        className="mt-[min(46px,4svh)] px-10 text-center"
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.6, duration: 0.8, ease }}
      >
        <h1 className="text-[30px] font-extrabold tracking-tight">
          Par<span className="text-brand">cel</span>
        </h1>
        <p className="mx-auto mt-2 max-w-[15rem] text-[12px] leading-relaxed text-muted">Send, track and deliver anything around your city — in a few taps.</p>
      </motion.div>
    </motion.div>
  );
}
