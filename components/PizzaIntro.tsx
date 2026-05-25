"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

const statuses = [
  "Heating the oven",
  "Stretching the dough",
  "Slicing the pepperoni",
  "Hand-throwing",
  "Ready",
];

type Props = {
  onComplete?: () => void;
};

export default function PizzaIntro({ onComplete }: Props) {
  const [mounted, setMounted] = useState(false);
  const [done, setDone] = useState(false);
  const [unmount, setUnmount] = useState(false);
  const [statusIdx, setStatusIdx] = useState(0);
  const [pct, setPct] = useState(0);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    document.body.style.overflow = "hidden";

    const statusTimer = setInterval(() => {
      setStatusIdx((i) => Math.min(i + 1, statuses.length - 1));
    }, 780);

    const start = performance.now();
    const duration = 3800;

    let raf = 0;

    const tick = (t: number) => {
      const p = Math.min((t - start) / duration, 1);

      setPct(Math.round(p * 100));

      if (p < 1) {
        raf = requestAnimationFrame(tick);
      }
    };

    raf = requestAnimationFrame(tick);

    const t1 = setTimeout(() => {
      setDone(true);
    }, 4200);

    const t2 = setTimeout(() => {
      setUnmount(true);
      document.body.style.overflow = "";
      onComplete?.();
    }, 5800);

    return () => {
      clearInterval(statusTimer);
      cancelAnimationFrame(raf);
      clearTimeout(t1);
      clearTimeout(t2);
      document.body.style.overflow = "";
    };
  }, [onComplete]);

  if (!mounted || unmount) return null;

  const content = (
    <motion.div
      initial={false}
      animate={{
        y: done ? "-100%" : 0,
      }}
      transition={{
        duration: 1.2,
        ease: [0.76, 0, 0.24, 1],
        delay: done ? 0.5 : 0,
      }}
      className="fixed inset-0 z-[9999] overflow-hidden bg-black text-white"
      style={{
        isolation: "isolate",
      }}
    >
      {/* Background Glow */}
      <motion.div
        initial={{
          opacity: 0,
          scale: 0.6,
        }}
        animate={{
          opacity: 1,
          scale: 1,
        }}
        transition={{
          duration: 1.5,
          ease: "easeOut",
        }}
        className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,80,20,0.18),transparent_60%)]"
      />

      {/* Top Bar */}
      <div className="absolute top-6 left-6 right-6 md:top-8 md:left-10 md:right-10 z-20 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.3em] text-white/50">
        <motion.span
          initial={{
            opacity: 0,
            x: -10,
          }}
          animate={{
            opacity: 1,
            x: 0,
          }}
          transition={{
            delay: 0.2,
            duration: 0.6,
          }}
        >
          v0.1.0 · Booting · The Cartel
        </motion.span>

        <motion.span
          initial={{
            opacity: 0,
            x: 10,
          }}
          animate={{
            opacity: 1,
            x: 0,
          }}
          transition={{
            delay: 0.2,
            duration: 0.6,
          }}
          className="tabular-nums"
        >
          {String(pct).padStart(3, "0")}%
        </motion.span>
      </div>

      {/* Main Stage */}
      <div
        className="absolute inset-0 flex items-center justify-center"
        style={{
          perspective: "2200px",
          transformStyle: "preserve-3d",
        }}
      >
        {/* Orbital Ring */}
        <motion.div
          initial={{
            opacity: 0,
            scale: 0.4,
          }}
          animate={{
            opacity: done ? 0 : 1,
            scale: done ? 1.6 : 1,
          }}
          transition={{
            opacity: {
              delay: done ? 0 : 0.8,
              duration: 0.7,
            },
            scale: {
              delay: done ? 0 : 0.8,
              duration: 1.4,
              ease: [0.22, 1, 0.36, 1],
            },
          }}
          className="absolute pointer-events-none"
        >
          <motion.svg
            animate={{
              rotate: 360,
            }}
            transition={{
              duration: 24,
              repeat: Infinity,
              ease: "linear",
            }}
            viewBox="0 0 800 800"
            className="w-[560px] h-[560px] md:w-[840px] md:h-[840px]"
          >
            <circle
              cx="400"
              cy="400"
              r="380"
              fill="none"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="1"
              strokeDasharray="2 14"
            />

            <circle
              cx="400"
              cy="400"
              r="340"
              fill="none"
              stroke="rgba(255,80,20,0.22)"
              strokeWidth="1"
              strokeDasharray="1 22"
            />

            <circle
              cx="400"
              cy="20"
              r="5"
              fill="#ff5b2e"
            />

            <circle
              cx="780"
              cy="400"
              r="3"
              fill="rgba(255,255,255,0.5)"
            />

            <circle
              cx="400"
              cy="780"
              r="3"
              fill="rgba(255,255,255,0.4)"
            />

            <circle
              cx="20"
              cy="400"
              r="2.5"
              fill="rgba(255,120,60,0.6)"
            />
          </motion.svg>
        </motion.div>

        {/* PIZZA */}
        <motion.div
          initial={{
            rotateX: 75,
            rotateY: -25,
            scale: 0.3,
            opacity: 0,
            y: 100,
          }}
          animate={
            done
              ? {
                  scale: 5,
                  opacity: 0,
                  rotateX: 10,
                  rotateY: -5,
                }
              : {
                  rotateX: 55,
                  rotateY: -12,
                  scale: 1,
                  opacity: 1,
                  y: 0,
                }
          }
          transition={
            done
              ? {
                  duration: 1,
                  ease: [0.65, 0, 0.35, 1],
                }
              : {
                  duration: 1.8,
                  ease: [0.22, 1, 0.36, 1],
                }
          }
          className="relative w-[280px] h-[280px] md:w-[460px] md:h-[460px]"
          style={{
            transformStyle: "preserve-3d",
          }}
        >
          {/* Glow */}
          <div className="absolute inset-0 rounded-full bg-red-500/20 blur-3xl scale-125" />

          {/* Shadow */}
          <div
            className="absolute left-1/2 top-[88%] w-[70%] h-10 -translate-x-1/2 rounded-full bg-black/40 blur-2xl"
            style={{
              transform: "rotateX(90deg) translateZ(-120px)",
            }}
          />

          {/* Bottom crust */}
          <div
            className="absolute inset-0 rounded-full bg-[#4b1d12]"
            style={{
              transform: "translateZ(-28px) scale(0.97)",
            }}
          />

          {/* Mid crust */}
          <div
            className="absolute inset-0 rounded-full bg-[#6b2a18]"
            style={{
              transform: "translateZ(-14px) scale(0.985)",
            }}
          />

          {/* Main Pizza */}
          <motion.div
            animate={{
              rotateZ: done ? -540 : 360,
            }}
            transition={
              done
                ? {
                    duration: 1,
                    ease: [0.5, 0, 0.5, 1],
                  }
                : {
                    duration: 18,
                    repeat: Infinity,
                    ease: "linear",
                  }
            }
            className="absolute inset-0 rounded-full overflow-hidden"
            style={{
              transform: "translateZ(0px)",
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
            }}
          >
            <Image
              src="/image.png"
              alt="Pizza"
              fill
              priority
              sizes="500px"
              className="object-cover scale-110"
            />

            {/* Top Light */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.25),transparent_40%)]" />

            {/* Edge Shading */}
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_58%,rgba(0,0,0,0.45)_100%)]" />

            {/* Rim */}
            <div className="absolute inset-0 rounded-full ring-2 ring-white/10" />
          </motion.div>
        </motion.div>

        {/* Crosshair */}
        <motion.div
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: done ? 0 : 0.4,
          }}
          transition={{
            delay: 1,
            duration: 0.6,
          }}
          className="absolute inset-0 pointer-events-none"
        >
          <span className="absolute top-1/2 left-8 -translate-y-1/2 h-px w-4 bg-white" />
          <span className="absolute top-1/2 right-8 -translate-y-1/2 h-px w-4 bg-white" />
          <span className="absolute left-1/2 top-8 -translate-x-1/2 w-px h-4 bg-white" />
          <span className="absolute left-1/2 bottom-8 -translate-x-1/2 w-px h-4 bg-white" />
        </motion.div>
      </div>

      {/* Bottom Content */}
      <motion.div
        initial={{
          opacity: 0,
          y: 20,
        }}
        animate={{
          opacity: done ? 0 : 1,
          y: 0,
        }}
        transition={
          done
            ? {
                duration: 0.4,
              }
            : {
                delay: 0.7,
                duration: 0.9,
                ease: [0.22, 1, 0.36, 1],
              }
        }
        className="absolute bottom-10 md:bottom-14 left-0 right-0 flex flex-col items-center gap-5 md:gap-7 px-6"
      >
        <h1 className="text-center text-3xl md:text-5xl font-bold uppercase tracking-tight">
          The Pizza{" "}
          <span className="text-red-500">
            Cartel
          </span>
        </h1>

        {/* Progress */}
        <div className="w-full max-w-md h-px bg-white/10 overflow-hidden">
          <motion.div
            initial={{
              scaleX: 0,
            }}
            animate={{
              scaleX: pct / 100,
            }}
            transition={{
              ease: "linear",
              duration: 0.08,
            }}
            style={{
              transformOrigin: "left center",
            }}
            className="h-full bg-red-500"
          />
        </div>

        {/* Status */}
        <div className="h-4 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.p
              key={statusIdx}
              initial={{
                y: 16,
                opacity: 0,
              }}
              animate={{
                y: 0,
                opacity: 1,
              }}
              exit={{
                y: -16,
                opacity: 0,
              }}
              transition={{
                duration: 0.35,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="font-mono text-[10px] md:text-xs uppercase tracking-[0.3em] text-white/60"
            >
              {statuses[statusIdx]}
              {statusIdx < statuses.length - 1 ? "…" : ""}
            </motion.p>
          </AnimatePresence>
        </div>
      </motion.div>

      {/* Side Labels */}
      <motion.div
        initial={{
          opacity: 0,
        }}
        animate={{
          opacity: done ? 0 : 1,
        }}
        transition={{
          delay: 1.2,
          duration: 0.6,
        }}
        className="hidden md:flex absolute left-10 top-1/2 -translate-y-1/2 -rotate-90 origin-left font-mono text-[10px] uppercase tracking-[0.4em] text-white/30"
      >
        72hr cold ferment · 900° oven
      </motion.div>

      <motion.div
        initial={{
          opacity: 0,
        }}
        animate={{
          opacity: done ? 0 : 1,
        }}
        transition={{
          delay: 1.2,
          duration: 0.6,
        }}
        className="hidden md:flex absolute right-10 top-1/2 -translate-y-1/2 rotate-90 origin-right font-mono text-[10px] uppercase tracking-[0.4em] text-white/30"
      >
        Brooklyn · NY · MMXXIV
      </motion.div>
    </motion.div>
  );

  return createPortal(content, document.body);
}