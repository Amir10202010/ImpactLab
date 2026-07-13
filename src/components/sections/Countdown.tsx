"use client";

import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useSyncExternalStore } from "react";
import { site } from "@/lib/site";
import { EASE } from "@/lib/motion";

const target = new Date(site.hackathonDate).getTime();

/* ---------------------------------------------------------------------------
   A tiny "clock" external store. useSyncExternalStore is the idiomatic React
   way to subscribe to a ticking value: it keeps the snapshot cached (no
   render loops) and stays hydration-safe via getServerSnapshot.
--------------------------------------------------------------------------- */
let now = Date.now();
const listeners = new Set<() => void>();
let intervalId: ReturnType<typeof setInterval> | null = null;

function subscribe(onChange: () => void) {
  listeners.add(onChange);
  if (intervalId === null) {
    intervalId = setInterval(() => {
      now = Date.now();
      listeners.forEach((l) => l());
    }, 1000);
  }
  return () => {
    listeners.delete(onChange);
    if (listeners.size === 0 && intervalId !== null) {
      clearInterval(intervalId);
      intervalId = null;
    }
  };
}

const getSnapshot = () => now;
// Stable sentinel during SSR / hydration → render the "––" placeholder.
const getServerSnapshot = () => 0;

type TimeLeft = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  done: boolean;
};

function getTimeLeft(current: number): TimeLeft {
  const diff = target - current;
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, done: true };
  }
  const total = Math.floor(diff / 1000);
  return {
    days: Math.floor(total / 86400),
    hours: Math.floor((total % 86400) / 3600),
    minutes: Math.floor((total % 3600) / 60),
    seconds: total % 60,
    done: false,
  };
}

/**
 * The visual centerpiece: a large, "expensive"-looking countdown to the first
 * hackathon. Reads from the clock store, so it ticks every second without any
 * setState-in-effect and renders a stable placeholder before hydration.
 */
export function Countdown() {
  const current = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const time = current === 0 ? null : getTimeLeft(current);

  const units = [
    { label: "Дней", value: time?.days },
    { label: "Часов", value: time?.hours },
    { label: "Минут", value: time?.minutes },
    { label: "Секунд", value: time?.seconds },
  ];

  return (
    <div className="relative mx-auto w-full max-w-3xl">
      {/* ambient glow */}
      <div
        aria-hidden
        className="animate-aurora absolute -inset-x-10 -top-10 -bottom-10 -z-10 rounded-[40px] bg-[radial-gradient(60%_60%_at_50%_40%,rgba(125,211,252,0.18),transparent_70%),radial-gradient(50%_50%_at_70%_80%,rgba(59,130,246,0.22),transparent_70%)] blur-2xl"
      />

      {time?.done ? (
        <div className="glass glow-ring rounded-3xl px-8 py-12 text-center">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-cyan">
            Регистрация закрыта
          </p>
          <p className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            Увидимся на хакатоне 🚀
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {units.map((unit) => (
            <Unit key={unit.label} label={unit.label} value={unit.value} />
          ))}
        </div>
      )}

      <p className="mt-6 text-center text-sm text-muted">
        <span className="font-medium text-ink">{site.hackathonLabel}</span>
        <span className="mx-2 text-faint">•</span>
        {site.hackathonLocation}
      </p>
    </div>
  );
}

function Unit({ label, value }: { label: string; value: number | undefined }) {
  const reduceMotion = useReducedMotion();
  const display = value === undefined ? "––" : String(value).padStart(2, "0");

  return (
    <div className="glass glow-ring relative overflow-hidden rounded-2xl px-2 py-6 text-center sm:py-8">
      {/* top sheen */}
      <div
        aria-hidden
        className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan/50 to-transparent"
      />
      <div className="relative mx-auto h-14 w-full overflow-hidden sm:h-20">
        {reduceMotion ? (
          <span className="absolute inset-0 grid place-items-center font-mono text-5xl font-semibold tabular-nums tracking-tight text-ink sm:text-6xl">
            {display}
          </span>
        ) : (
          <AnimatePresence initial={false}>
            <motion.span
              key={display}
              className="absolute inset-0 grid place-items-center font-mono text-5xl font-semibold tabular-nums tracking-tight text-ink sm:text-6xl"
              initial={{ y: "55%", opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: "-55%", opacity: 0 }}
              transition={{ duration: 0.35, ease: EASE }}
            >
              {display}
            </motion.span>
          </AnimatePresence>
        )}
      </div>
      <span className="mt-2 block text-xs font-medium uppercase tracking-[0.18em] text-muted sm:text-sm">
        {label}
      </span>
    </div>
  );
}
