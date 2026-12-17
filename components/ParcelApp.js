"use client";

import { useCallback, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Wifi, BatteryFull } from "lucide-react";
import Splash from "@/components/Splash";
import Login from "@/components/Login";
import Home from "@/components/Home";
import { TruckClock } from "@/components/Art";

const LOADING_MS = 2400;

function nameFrom(email) {
  const base = (email || "").split("@")[0].replace(/[._-]+/g, " ").trim();
  if (!base || base === "guest") return "Guest";
  return base.replace(/\b\w/g, (c) => c.toUpperCase());
}

// Shown only inside the desktop phone frame (a real phone draws its own)
function StatusBar() {
  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 z-50 hidden h-[50px] items-center justify-between px-8 pt-1 text-[14px] font-semibold lg:flex">
      <span>9:45</span>
      <span className="absolute left-1/2 top-[11px] h-[30px] w-[112px] -translate-x-1/2 rounded-full bg-black" />
      <span className="flex items-center gap-1.5">
        <span className="text-[10px] tracking-[0.15em] text-ink/50">····</span>
        <Wifi size={15} strokeWidth={2.4} />
        <BatteryFull size={20} strokeWidth={1.8} />
      </span>
    </div>
  );
}

export default function ParcelApp() {
  const [stage, setStage] = useState("splash"); // splash → login → loading → home
  const [name, setName] = useState("Guest");
  const [loginGone, setLoginGone] = useState(false); // the blurred login stays under the home page while it fades in

  const splashDone = useCallback(() => setStage("login"), []);

  function login({ email }) {
    setName(nameFrom(email));
    setStage("loading");
    setTimeout(() => setStage("home"), LOADING_MS);
    setTimeout(() => setLoginGone(true), LOADING_MS + 900);
  }

  return (
    <div className="min-h-svh bg-white lg:flex lg:items-center lg:justify-center lg:gap-16 lg:bg-transparent lg:px-10 lg:py-6">
      <aside className="hidden max-w-xs text-white lg:block">
        <p className="text-sm uppercase tracking-[0.35em] text-brand">Parcel</p>
        <h1 className="mt-4 text-5xl font-extrabold leading-[1.02] tracking-tight">Send it. Track it. Done.</h1>
        <p className="mt-5 text-sm leading-relaxed text-white/60">Rides, trucks and parcels around your city, in one app. Log in with any email and password to look around.</p>
        <p className="mt-8 text-xs text-white/40">Best on a phone. Reload to watch the intro again.</p>
      </aside>

      <div className="relative h-svh w-full overflow-hidden bg-white lg:h-[min(860px,calc(100svh-3rem))] lg:w-[400px] lg:shrink-0 lg:rounded-[52px] lg:border-[11px] lg:border-black lg:shadow-[0_40px_90px_-30px_rgba(34,56,106,0.45)]">
        <StatusBar />

        {(stage === "login" || stage === "loading" || (stage === "home" && !loginGone)) && (
          // once you press Log In the whole page goes soft and stays soft until home has faded in
          <div className="absolute inset-0 transition-[filter] duration-300" style={{ filter: stage === "login" ? "none" : "blur(12px)" }}>
            <Login onLogin={login} />
          </div>
        )}
        {stage === "home" && <Home name={name} />}

        {/* signing in: the login blurs away behind the truck */}
        <AnimatePresence>
          {stage === "loading" && (
            <motion.div
              key="loading"
              className="absolute inset-0 z-40 grid place-items-center bg-white/45"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, transition: { duration: 0.6 } }}
              transition={{ duration: 0.35 }}
            >
              <div className="mt-[8vh] flex flex-col items-center">
                <TruckClock />
                <p className="mt-1.5 text-[12px] font-medium text-ink/85">Signing you in...</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {stage === "splash" && <Splash onDone={splashDone} />}
      </div>
    </div>
  );
}
