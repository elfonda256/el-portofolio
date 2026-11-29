"use client";

import { useEffect, useState } from "react";

const STEP = 170; // ms between lights
const HOLD = 260; // all five on, before lights out
const OUT = 420; // "lights out" beat before the overlay fades

/**
 * Opening start sequence, short and non-blocking: five red lights come on,
 * go out together, and the overlay fades — about 1.5 s in total.
 *
 * - Never locks scrolling and never waits for the 3D scene; the hero renders
 *   underneath and its entrance animation plays as the overlay lifts.
 * - Any scroll, key, click or touch skips it at once.
 * - Shown once per browser session, only when the visit starts on the home
 *   page; hidden by CSS without JS and with reduced motion. A failsafe in the
 *   <head> script lifts it after 3 s even if the page is slow to hydrate.
 */
export function IntroLoader() {
  const [lit, setLit] = useState(0); // 0..5
  const [out, setOut] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    // Not playing (already seen, reduced motion, arrived from another page, or
    // the 3 s failsafe in the <head> script already lifted it): just mark it seen.
    if (!root.classList.contains("intro-playing") || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      try {
        sessionStorage.setItem("intro-seen", "1");
      } catch {}
      root.classList.remove("intro-playing");
      setDone(true);
      return;
    }
    try {
      sessionStorage.setItem("intro-seen", "1");
    } catch {}

    const timers: number[] = [];
    const finish = () => {
      timers.forEach(clearTimeout);
      setDone(true);
      root.classList.remove("intro-playing");
      root.classList.add("intro-seen");
    };
    for (let i = 1; i <= 5; i++) timers.push(window.setTimeout(() => setLit(i), i * STEP));
    timers.push(window.setTimeout(() => setOut(true), 5 * STEP + HOLD));
    timers.push(window.setTimeout(finish, 5 * STEP + HOLD + OUT));

    const skip = () => finish();
    const opts = { once: true, passive: true } as const;
    window.addEventListener("wheel", skip, opts);
    window.addEventListener("touchstart", skip, opts);
    window.addEventListener("keydown", skip, { once: true });
    window.addEventListener("pointerdown", skip, opts);
    return () => {
      timers.forEach(clearTimeout);
      window.removeEventListener("wheel", skip);
      window.removeEventListener("touchstart", skip);
      window.removeEventListener("keydown", skip);
      window.removeEventListener("pointerdown", skip);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className={`intro-loader pointer-events-none fixed inset-0 z-[90] flex-col items-center justify-center bg-canvas/90 backdrop-blur-sm ${done ? "is-done" : ""}`}
    >
      {/* start gantry */}
      <div className="flex gap-2.5 rounded-xl border border-line bg-surface p-3 shadow-[var(--shadow-lift)] sm:gap-3.5 sm:p-3.5">
        {[0, 1, 2, 3, 4].map((i) => {
          const on = !out && lit > i;
          return (
            <div key={i} className="flex flex-col gap-2 rounded-lg bg-black/60 p-1.5 sm:gap-2.5">
              {[0, 1].map((row) => (
                <span
                  key={row}
                  className={`block size-6 rounded-full transition-[background-color,box-shadow] duration-100 sm:size-9 ${
                    on && row === 1 ? "bg-[#ff2a20] shadow-[0_0_22px_5px_rgb(255_42_32/0.5)]" : "bg-surface-2"
                  }`}
                />
              ))}
            </div>
          );
        })}
      </div>
      <p className={`eyebrow mt-6 transition-opacity duration-200 ${out ? "opacity-100 !text-ink" : "opacity-0"}`}>Lights out</p>
    </div>
  );
}
