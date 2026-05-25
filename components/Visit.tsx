"use client";

import Image from "next/image";
import { motion } from "framer-motion";

const hours = [
  ["Tuesday", "17:00 — 23:00"],
  ["Wednesday", "17:00 — 23:00"],
  ["Thursday", "17:00 — 00:00"],
  ["Friday", "17:00 — 02:00"],
  ["Saturday", "13:00 — 02:00"],
  ["Sunday", "13:00 — 22:00"],
  ["Monday", "Closed · resting the oven"],
];

export default function Visit() {
  return (
    <section
      id="visit"
      className="relative px-6 md:px-10 py-32 md:py-52 border-b hairline grain grain-soft overflow-hidden bg-bg/68"
    >
      <div className="mx-auto max-w-[1500px] grid md:grid-cols-12 gap-10">
        <div className="md:col-span-5">
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink/45 mb-6">
            ◆ Visit · 06
          </p>
          <h2 className="font-display uppercase text-6xl md:text-[8vw] leading-[0.88] tracking-tighter2 mb-10">
            Come <span className="text-blood">eat.</span>
          </h2>

          <address className="not-italic text-lg leading-relaxed text-ink/85 mb-10">
            412 Linden Avenue
            <br />
            Basement entrance · ring the bell
            <br />
            Brooklyn, NY 11217
          </address>

          <div className="space-y-3 max-w-md">
            {hours.map(([day, time]) => (
              <div
                key={day}
                className="flex items-baseline gap-4 border-b hairline pb-3"
              >
                <span className="font-medium w-28 text-sm">{day}</span>
                <span
                  aria-hidden
                  className="flex-1 border-b border-dotted border-ink/15 translate-y-[-3px]"
                />
                <span className="font-mono text-xs tabular-nums text-ink/65 uppercase tracking-widest">
                  {time}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href="mailto:slice@pizzacartel.co"
              className="inline-flex items-center gap-2 rounded-full bg-blood text-ink px-5 py-3 text-xs uppercase tracking-widest font-medium hover:bg-ember transition-colors"
            >
              slice@pizzacartel.co
              <span aria-hidden>→</span>
            </a>
            <a
              href="#top"
              className="inline-flex items-center gap-2 rounded-full border hairline-strong px-5 py-3 text-xs uppercase tracking-widest font-medium hover:bg-ink hover:text-bg transition-colors"
            >
              Reserve a stool
            </a>
          </div>

          <p className="mt-8 font-editorial italic text-ink/55 text-sm max-w-md">
            We hold half the room for walk-ins. Showing up at 6:15 on a
            Wednesday is almost always the answer.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="md:col-span-7 relative aspect-[5/4] md:aspect-[6/5] border hairline-strong overflow-hidden bg-char"
        >
          <Image
            src="/pizza-pepperoni.jpg"
            alt="Pepperoni slice"
            fill
            sizes="(max-width: 768px) 100vw, 60vw"
            className="object-cover scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-bg/70 via-bg/20 to-transparent" />

          <svg
            aria-hidden
            viewBox="0 0 600 480"
            className="absolute inset-0 h-full w-full text-ink/10 mix-blend-overlay"
            preserveAspectRatio="none"
          >
            <defs>
              <pattern id="grid" width="48" height="48" patternUnits="userSpaceOnUse">
                <path d="M48 0H0V48" fill="none" stroke="currentColor" strokeWidth="0.5" />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>

          <div className="absolute top-5 left-5 right-5 flex items-start justify-between">
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink/70">
              Cartel HQ · Block 04
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-blood">
              40.6782° N · 73.9776° W
            </span>
          </div>

          <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
            <div>
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink/70 mb-2">
                Find us
              </p>
              <p className="font-display uppercase text-3xl md:text-4xl tracking-tightish">
                412 Linden Ave
              </p>
            </div>
            <div className="hidden md:flex h-4 w-4 rounded-full bg-blood ring-4 ring-bg/60 animate-pulse" />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
