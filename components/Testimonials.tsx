"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

const quotes = [
  {
    body: "The kind of slice that makes you re-evaluate every pizza you've had in the last decade. The cornicione alone is a religious experience.",
    author: "Marielle V.",
    role: "Wrote about it twice",
    rating: 5,
  },
  {
    body: "I came in for one slice, stayed for three, left with the recipe for a sauce they refused to share.",
    author: "Tomás R.",
    role: "Visiting from Naples",
    rating: 5,
  },
  {
    body: "Loud, hot, dimly lit, and absurdly good. Exactly the pizza place I've been waiting for someone to open.",
    author: "Anya K.",
    role: "Lives upstairs",
    rating: 5,
  },
  {
    body: "The pepperoni cups stand up like little chalices of fat. I do not have notes. I have only gratitude.",
    author: "Wes M.",
    role: "Comes in Tuesdays",
    rating: 4.5,
  },
];

export default function Testimonials() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.utils.toArray<HTMLElement>("[data-quote]").forEach((el, i) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 60, rotate: i % 2 ? 1.5 : -1.5 },
          {
            opacity: 1,
            y: 0,
            rotate: 0,
            duration: 1.1,
            delay: i * 0.08,
            ease: "expo.out",
            scrollTrigger: { trigger: el, start: "top 92%" },
          }
        );
      });

      gsap.fromTo(
        "[data-test-heading]",
        { clipPath: "inset(0 100% 0 0)" },
        {
          clipPath: "inset(0 0% 0 0)",
          duration: 1.6,
          ease: "expo.out",
          scrollTrigger: { trigger: "[data-test-heading]", start: "top 80%" },
        }
      );
    },
    { scope: ref }
  );

  return (
    <section
      ref={ref}
      className="relative px-6 md:px-10 py-32 md:py-52 border-b hairline grain grain-soft bg-bg/65"
    >
      <div className="mx-auto max-w-[1500px]">
        <div className="grid md:grid-cols-12 gap-10 mb-20 md:mb-28 items-end">
          <div className="md:col-span-8">
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink/45 mb-6">
              ◆ Field reports · 04
            </p>
            <h2
              data-test-heading
              className="font-display uppercase text-6xl md:text-[8vw] leading-[0.88] tracking-tighter2"
            >
              They keep
              <br />
              <span className="text-blood">coming back.</span>
            </h2>
          </div>
          <div className="md:col-span-3 md:col-start-10 flex items-baseline gap-4">
            <span className="font-display text-7xl md:text-8xl tracking-tighter2 text-blood">
              4.9
            </span>
            <div className="text-xs text-ink/55 font-mono uppercase tracking-widest">
              <p className="mb-1 text-ink/80">★★★★★</p>
              <p>Across 612 reviews · Google &amp; Resy</p>
            </div>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-5 md:gap-6">
          {quotes.map((q, i) => (
            <figure
              key={q.author}
              data-quote
              className={`relative p-8 md:p-12 border hairline bg-char flex flex-col gap-6 ${
                i % 3 === 0 ? "md:translate-y-10" : ""
              }`}
            >
              <div className="flex items-center justify-between">
                <Stars value={q.rating} />
                <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink/40">
                  Record № {String(i + 1).padStart(3, "0")}
                </span>
              </div>
              <blockquote className="font-editorial text-2xl md:text-3xl leading-snug tracking-tightish text-ink/90 italic">
                &ldquo;{q.body}&rdquo;
              </blockquote>
              <figcaption className="mt-auto flex items-center gap-3 text-sm pt-6 border-t hairline">
                <span
                  aria-hidden
                  className="h-10 w-10 rounded-full bg-gradient-to-br from-blood to-ember"
                />
                <div>
                  <p className="font-medium">{q.author}</p>
                  <p className="text-ink/50 text-xs">{q.role}</p>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stars({ value }: { value: number }) {
  const full = Math.floor(value);
  const half = value % 1 >= 0.5;
  return (
    <div
      className="flex items-center gap-0.5 text-blood"
      aria-label={`${value} of 5`}
    >
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} aria-hidden>
          {i < full ? "★" : i === full && half ? "⯨" : "☆"}
        </span>
      ))}
    </div>
  );
}
