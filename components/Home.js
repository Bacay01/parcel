"use client";

import { motion } from "motion/react";
import { Bell, Search, ArrowRight, CreditCard, ReceiptText, Ellipsis, TrendingUp, ArrowDownLeft, ArrowUpRight, House, ClipboardList, Wallet, User, Bike, BusFront, CarFront, Truck, Package } from "lucide-react";
import Photo from "@/components/Photo";
import { BoxStack } from "@/components/Art";

const ease = [0.22, 1, 0.36, 1];
// each block comes out of the blur one after the other
const rise = (d) => ({
  initial: { opacity: 0, y: 12, filter: "blur(8px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  transition: { delay: d, duration: 0.7, ease },
});

const SERVICES = [
  { key: "ride", label: "Ride", Icon: Bike, tint: "#e8334a" },
  { key: "transit", label: "Transit", Icon: BusFront, tint: "#e23d52" },
  { key: "car", label: "Car", Icon: CarFront, tint: "#f39a35" },
  { key: "truck", label: "Truck", Icon: Truck, tint: "#f05a1a" },
  { key: "send", label: "Send", Icon: Package, tint: "#d89a55" },
];

const NAV = [
  ["Home", House],
  ["Orders", ClipboardList],
  ["Wallet", Wallet],
  ["Account", User],
];

export default function Home({ name }) {
  const initials = name.slice(0, 1).toUpperCase();
  return (
    <motion.div className="absolute inset-0 flex flex-col bg-white" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6 }}>
      <div className="relative flex-1 overflow-y-auto no-scrollbar">
        {/* soft blue wash behind the top */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-[420px]" style={{ background: "linear-gradient(180deg, #e3ebfa 0%, #f0f4fc 55%, #ffffff 100%)" }} />

        <div className="relative px-[max(1.25rem,calc((100%-36rem)/2))] pb-6 pt-[calc(max(env(safe-area-inset-top),14px)+8px)] lg:pt-[58px]">
          {/* header */}
          <motion.div {...rise(0.05)} className="flex items-center gap-3">
            <span className="grid h-[44px] w-[44px] place-items-center overflow-hidden rounded-full bg-white text-sm font-bold text-navy shadow-[0_2px_8px_rgba(0,0,0,0.06)]">
              <Photo src="/photos/avatar.jpg" alt={name} className="h-full w-full object-cover" fallback={initials} />
            </span>
            <div className="min-w-0 flex-1">
              <p className="text-[11.5px] text-muted">Welcome Back</p>
              <p className="truncate text-[18px] font-bold leading-tight tracking-tight">{name}</p>
            </div>
            <button type="button" aria-label="Notifications" className="relative grid h-[40px] w-[40px] place-items-center rounded-[13px] bg-white shadow-[0_2px_10px_rgba(0,0,0,0.06)]">
              <Bell size={17} strokeWidth={1.9} />
              <span className="absolute -right-[2px] -top-[2px] h-[9px] w-[9px] rounded-full border-2 border-white bg-[#e8334a]" />
            </button>
          </motion.div>

          {/* search */}
          <motion.label {...rise(0.12)} className="mt-5 flex h-[46px] items-center gap-2.5 rounded-[15px] bg-white/70 px-4 shadow-[inset_0_0_0_1px_rgba(20,33,61,0.08)]">
            <Search size={16} strokeWidth={1.9} className="text-muted" />
            <input placeholder="Find Local Services" className="min-w-0 flex-1 bg-transparent text-[13px] outline-none placeholder:text-[#a9a7ae]" />
          </motion.label>

          {/* promo */}
          <motion.div
            {...rise(0.2)}
            className="relative mt-4 min-h-[178px] overflow-hidden rounded-[24px] p-5 pb-5 shadow-[0_14px_30px_-18px_rgba(20,33,61,0.35)]"
            style={{ background: "linear-gradient(120deg, #fbfcff 0%, #eef3fd 50%, #dbe5f8 100%)" }}
          >
            <span className="inline-block rounded-full bg-white px-2.5 py-0.5 text-[9.5px] font-semibold text-brand shadow-[0_1px_3px_rgba(20,33,61,0.06)]">Save 25%</span>
            <p className="mt-2.5 text-[15.5px] font-bold leading-[1.15] tracking-tight">
              Moving day,
              <br />
              made simple
            </p>
            <p className="mt-1.5 max-w-[10.5rem] text-[10.5px] leading-snug text-muted">Book a truck and a hand to load it.</p>
            <button type="button" className="mt-3 inline-flex items-center gap-1.5 rounded-[12px] px-4 py-2 text-[12px] font-semibold text-white shadow-[0_8px_16px_-8px_rgba(224,70,12,0.7)]" style={{ background: "linear-gradient(180deg, #f46a26, #e14a0f)" }}>
              Book now <ArrowRight size={12} strokeWidth={2.4} />
            </button>
            <div className="absolute bottom-0 right-0 h-[150px] w-[46%]">
              <Photo
                src="/photos/moving.png"
                alt="Mover with boxes"
                className="h-full w-full object-contain object-bottom"
                fallback={<BoxStack className="absolute -bottom-6 -right-2 scale-[0.62]" />}
              />
            </div>
          </motion.div>

          {/* balance */}
          <motion.div {...rise(0.3)} className="mt-4 rounded-[24px] bg-[#f6f6f8] p-4">
            <div className="flex items-center justify-between">
              <p className="text-[11.5px] text-muted">Total Balance</p>
              <span className="flex items-center gap-1 rounded-full bg-brand/10 px-2 py-0.5 text-[10px] font-semibold text-brand">
                <TrendingUp size={11} strokeWidth={2.4} /> +12.4%
              </span>
            </div>
            <p className="mt-1 text-[29px] font-bold tracking-tight">
              $1,280.87 <span className="text-[11px] font-medium text-muted">USD</span>
            </p>
            <div className="mt-3 grid grid-cols-3 gap-2">
              {[
                ["Pay", CreditCard],
                ["Top Up", ReceiptText],
                ["More", Ellipsis],
              ].map(([label, Icon]) => (
                <button key={label} type="button" className="flex h-[38px] items-center justify-center gap-1.5 rounded-[12px] bg-white text-[12px] font-semibold shadow-[0_1px_3px_rgba(0,0,0,0.04)]">
                  <Icon size={14} strokeWidth={1.9} /> {label}
                </button>
              ))}
            </div>
            {/* a thin line, then income | spending with a divider between them */}
            <div className="mt-4 grid grid-cols-[1fr_1px_1fr] items-center gap-3 border-t border-[#e8e8ed] pb-1 pt-3.5">
              {[
                ["Income", "$3,420.00", ArrowDownLeft, "bg-emerald-500/10 text-emerald-600"],
                ["Spending", "$2,139.13", ArrowUpRight, "bg-[#e8334a]/10 text-[#e8334a]"],
              ].flatMap(([label, amt, Icon, tone], k) => [
                k === 1 && <span key="divider" className="h-8 w-px bg-[#e3e3e9]" />,
                <div key={label} className={`flex items-center gap-2.5 ${k === 1 ? "pl-1" : ""}`}>
                  <span className={`grid h-[30px] w-[30px] place-items-center rounded-[9px] ${tone}`}>
                    <Icon size={15} strokeWidth={2.2} />
                  </span>
                  <div>
                    <p className="text-[10px] text-muted">{label}</p>
                    <p className="text-[13px] font-semibold tabular-nums">{amt}</p>
                  </div>
                </div>,
              ])}
            </div>
          </motion.div>

          {/* services */}
          <motion.div {...rise(0.4)} className="mt-5">
            <p className="text-[15px] font-semibold">Services</p>
            <div className="mt-3 grid grid-cols-5 gap-2.5">
              {SERVICES.map(({ key, label, Icon, tint }, k) => (
                <motion.button
                  key={key}
                  type="button"
                  initial={{ opacity: 0, scale: 0.85 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.75 + k * 0.07, duration: 0.45, ease }}
                  whileTap={{ scale: 0.94 }}
                  className="flex flex-col items-center gap-1.5"
                >
                  <span className="grid aspect-square w-full place-items-center overflow-hidden rounded-[16px] bg-[#f6f6f8]">
                    <Photo src={`/photos/${key}.png`} alt={label} className="h-[78%] w-[78%] object-contain" fallback={<Icon size={24} strokeWidth={1.8} style={{ color: tint }} />} />
                  </span>
                  <span className="text-[11px] font-medium">{label}</span>
                </motion.button>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      {/* bottom nav */}
      <motion.nav {...rise(0.45)} className="grid shrink-0 grid-cols-4 border-t border-line bg-white px-[max(0.75rem,calc((100%-36rem)/2))] pb-[max(env(safe-area-inset-bottom),10px)] pt-2.5">
        {NAV.map(([label, Icon], k) => (
          <button key={label} type="button" className={`flex flex-col items-center gap-1 text-[10px] font-medium ${k === 0 ? "text-navy" : "text-[#a9a7ae]"}`}>
            <Icon size={19} strokeWidth={k === 0 ? 2.2 : 1.7} className={k === 0 ? "fill-navy/90" : ""} />
            {label}
          </button>
        ))}
      </motion.nav>
    </motion.div>
  );
}
