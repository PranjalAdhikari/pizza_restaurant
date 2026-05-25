"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const lineOne = ["WOOD", "FIRED."];
const lineTwo = ["HAND", "THROWN."];

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      id="top"
      ref={ref}
      className="relative min-h-[100svh] overflow-hidden grain"
    >
      {/* Soft vignette so text stays legible over the global bg video */}
      <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-bg/45 via-bg/25 to-bg/85 pointer-events-none" />
      <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-bg/60 via-transparent to-bg/40 pointer-events-none" />

      <motion.div
        style={{ y, opacity }}
        className="relative mx-auto max-w-[1500px] px-6 md:px-10 pt-32 md:pt-40 pb-16 min-h-[100svh] flex flex-col justify-between"
      >
        {/* Top label */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="flex items-center gap-3 text-[10px] md:text-xs uppercase tracking-[0.3em] text-ink/55 font-mono"
        >
          <span className="inline-block h-px w-10 bg-ink/30" />
          <span>Est. MMXXIV · Underground Pizzeria · Vol. 01</span>
        </motion.div>

        {/* Headline */}
        <div className="mt-auto">
          <h1 className="font-display uppercase text-[19vw] md:text-[15vw] leading-[0.84] tracking-tighter3 text-balance">
            <span className="block">
              {lineOne.map((w, i) => (
                <Word key={w} word={w} delay={i * 0.1} />
              ))}
            </span>
            <span className="block text-blood">
              {lineTwo.map((w, i) => (
                <Word key={w} word={w} delay={0.25 + i * 0.1} />
              ))}
            </span>
          </h1>

          <div className="mt-12 md:mt-16 grid md:grid-cols-12 gap-10 items-end">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="md:col-span-4 md:col-start-1 text-pretty text-base md:text-lg text-ink/70 leading-relaxed font-editorial italic max-w-md"
            >
              Hand-thrown dough fermented seventy-two hours. Fired in a
              900&deg; wood oven for ninety seconds. Eaten standing up,
              preferably at midnight.
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 1.1 }}
              className="md:col-span-3 md:col-start-10 flex flex-col gap-3 text-xs font-mono uppercase tracking-widest text-ink/55"
            >
              <a href="#menu" className="group flex items-center gap-3 hover:text-ink">
                <span className="h-px w-6 bg-ink/30 group-hover:w-12 transition-all" />
                The menu
              </a>
              <a href="#visit" className="group flex items-center gap-3 hover:text-ink">
                <span className="h-px w-6 bg-ink/30 group-hover:w-12 transition-all" />
                Find a slice
              </a>
              <a href="#story" className="group flex items-center gap-3 hover:text-ink">
                <span className="h-px w-6 bg-ink/30 group-hover:w-12 transition-all" />
                Our manifesto
              </a>
            </motion.div>
          </div>
        </div>

        {/* Bottom row */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.3 }}
          className="mt-16 md:mt-20 flex items-center justify-between text-[10px] uppercase tracking-[0.3em] text-ink/45 font-mono border-t hairline pt-5"
        >
          <span>Brooklyn · NY</span>
          <span className="hidden md:inline">72hr Cold Ferment · 900° Oven</span>
          <span>Open until 2am</span>
        </motion.div>
      </motion.div>
    </section>
  );
}

function Word({ word, delay }: { word: string; delay: number }) {
  return (
    <span className="inline-block overflow-hidden align-baseline mr-[0.18em]">
      <motion.span
        initial={{ y: "110%" }}
        animate={{ y: "0%" }}
        transition={{ duration: 1.1, delay, ease: [0.22, 1, 0.36, 1] }}
        className="inline-block"
      >
        {word}
      </motion.span>
    </span>
  );
}
