"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Mail, Lock, EyeOff, Eye, Check, ArrowRight } from "lucide-react";
import Photo from "@/components/Photo";
import { GoogleG, AppleMark } from "@/components/Brands";
import { Logo, BoxStack } from "@/components/Art";

const ease = [0.22, 1, 0.36, 1];
// everything sharpens out of a blur, one after the other
const up = (d) => ({
  initial: { opacity: 0, filter: "blur(10px)" },
  animate: { opacity: 1, filter: "blur(0px)" },
  transition: { delay: d, duration: 0.75, ease },
});

function Field({ icon: Icon, type = "text", value, onChange, placeholder, right, shake }) {
  return (
    <motion.label
      animate={shake ? { x: [0, -6, 6, -4, 4, 0] } : { x: 0 }}
      transition={{ duration: 0.4 }}
      className="group flex h-[50px] items-center gap-3 rounded-full border border-transparent bg-field px-4 transition focus-within:border-navy/70 focus-within:bg-white focus-within:shadow-[0_0_0_4px_rgba(20,33,61,0.06)]"
    >
      <Icon size={16} strokeWidth={1.8} className="shrink-0 text-muted transition group-focus-within:text-navy" />
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="min-w-0 flex-1 bg-transparent text-[13.5px] font-medium outline-none placeholder:font-normal placeholder:text-[#a9a7ae]"
      />
      {right}
    </motion.label>
  );
}

export default function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [keep, setKeep] = useState(true);
  const [shake, setShake] = useState("");

  function submit(e) {
    e.preventDefault();
    const miss = !email.trim() ? "email" : !password ? "password" : "";
    if (miss) {
      setShake(miss);
      setTimeout(() => setShake(""), 450);
      return;
    }
    onLogin({ email: email.trim(), keep });
  }

  return (
    <motion.div className="absolute inset-0 flex flex-col overflow-y-auto bg-white no-scrollbar" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
      {/* hero */}
      <motion.div {...up(0)} className="relative h-[min(300px,max(210px,40svh))] shrink-0 overflow-hidden" style={{ background: "radial-gradient(120% 90% at 8% 0%, #ffffff 0%, rgba(255,255,255,0) 55%), linear-gradient(160deg, #f3f6fd 0%, #e1e9f9 45%, #c7d6f2 100%)" }}>
        <motion.div {...up(0.15)} className="absolute left-[max(1.25rem,calc(50%-14rem))] top-[calc(max(env(safe-area-inset-top),14px)+10px)] lg:top-[62px]">
          <Logo />
        </motion.div>
        {/* parcels stacked behind him, softly out of focus like the original */}
        <motion.div {...up(0.1)} className="absolute -bottom-6 right-[max(-28px,calc(50%-245px))] origin-bottom-right scale-[0.62] opacity-90 blur-[1.5px]">
          <BoxStack />
        </motion.div>
        <motion.div {...up(0.12)} className="absolute bottom-[14px] right-[max(34px,calc(50%-180px))] h-[min(232px,calc(100%-58px))]">
          <Photo
            src="/photos/courier.png"
            alt="Courier holding a parcel"
            className="h-full w-auto object-contain object-bottom drop-shadow-[0_10px_18px_rgba(20,33,61,0.18)]"
            fallback={<BoxStack className="absolute bottom-0 right-0" />}
          />
        </motion.div>
      </motion.div>

      {/* form sheet */}
      <form onSubmit={submit} className="relative -mt-5 flex-1 rounded-t-[22px] bg-white px-[max(1.25rem,calc((100%-28rem)/2))] pb-10 pt-7">
        <motion.h2 {...up(0.25)} className="text-[21px] font-bold tracking-tight">
          Welcome Back
        </motion.h2>

        <motion.div {...up(0.32)} className="mt-5 space-y-3">
          <Field icon={Mail} value={email} onChange={setEmail} placeholder="Email or Phone" shake={shake === "email"} />
          <Field
            icon={Lock}
            type={show ? "text" : "password"}
            value={password}
            onChange={setPassword}
            placeholder="Password"
            shake={shake === "password"}
            right={
              <button type="button" onClick={() => setShow((s) => !s)} aria-label={show ? "Hide password" : "Show password"} className="text-muted">
                {show ? <Eye size={16} strokeWidth={1.8} /> : <EyeOff size={16} strokeWidth={1.8} />}
              </button>
            }
          />
        </motion.div>

        <motion.div {...up(0.38)} className="mt-3.5 flex items-center justify-between px-0.5 text-[11.5px]">
          <button type="button" onClick={() => setKeep((k) => !k)} className="flex items-center gap-2 text-muted">
            <span className={`grid h-[17px] w-[17px] place-items-center rounded-full transition ${keep ? "bg-navy" : "border border-[#cfcdd4] bg-white"}`}>
              {keep && <Check size={11} strokeWidth={3} className="text-white" />}
            </span>
            Keep me signed in
          </button>
          <button type="button" className="font-semibold text-brand">
            Forgot Password?
          </button>
        </motion.div>

        <motion.button
          initial={{ opacity: 0.25, filter: "blur(12px)" }}
          animate={{ opacity: 1, filter: "blur(0px)" }}
          transition={{ delay: 0.55, duration: 0.8, ease }}
          whileTap={{ scale: 0.98 }}
          type="submit"
          className="mt-5 h-[50px] w-full rounded-full text-[14px] font-semibold text-white shadow-[0_10px_22px_-10px_rgba(20,33,61,0.7)]"
          style={{ background: "linear-gradient(180deg, #2a4378 0%, #14213d 100%)" }}
        >
          Log In
        </motion.button>

        <motion.div {...up(0.55)} className="mt-6 flex items-center gap-3 text-[11px] text-muted">
          <span className="h-px flex-1 bg-line" />
          Or Continue With
          <span className="h-px flex-1 bg-line" />
        </motion.div>

        <motion.div {...up(0.6)} className="mt-4 grid grid-cols-2 gap-3">
          <button type="button" className="flex h-[48px] items-center justify-center gap-2 rounded-full bg-field text-[13.5px] font-semibold">
            <GoogleG /> Google
          </button>
          <button type="button" className="flex h-[48px] items-center justify-center gap-2 rounded-full bg-field text-[13.5px] font-semibold">
            <AppleMark /> Apple
          </button>
        </motion.div>

        <motion.p {...up(0.66)} className="mt-7 text-center text-[11.5px] text-muted">
          Don&apos;t have any account? <button type="button" className="font-bold text-ink">Sign Up</button>
        </motion.p>
        <motion.button
          {...up(0.7)}
          type="button"
          onClick={() => onLogin({ email: "guest", guest: true })}
          className="mx-auto mt-4 flex items-center gap-1.5 text-[12.5px] font-semibold text-brand"
        >
          Quick Track as Guest <ArrowRight size={14} strokeWidth={2.2} />
        </motion.button>
        <p className="mt-8 text-center text-[9.5px] text-[#b9b7be]">
          Illustration designed by{" "}
          <a href="https://www.magnific.com" target="_blank" rel="noreferrer" className="underline underline-offset-2">
            Magnific
          </a>
        </p>
      </form>
    </motion.div>
  );
}
