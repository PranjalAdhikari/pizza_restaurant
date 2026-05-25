"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

const drinks = [
  {
    no: "01",
    name: "House Mojito",
    note: "Havana 3 · lime · mint · cane",
    price: "13",
  },
  {
    no: "02",
    name: "Smoked Mojito",
    note: "Mezcal · charred pineapple · mint",
    price: "15",
  },
  {
    no: "03",
    name: "Diavola Mojito",
    note: "Chili-infused rum · basil · fresno",
    price: "15",
  },
  {
    no: "04",
    name: "Coconut Mojito",
    note: "Coconut wash · lime · mint",
    price: "14",
  },
  {
    no: "05",
    name: "Espresso Mojito",
    note: "Aged rum · cold brew · cacao",
    price: "16",
  },
  {
    no: "06",
    name: "The Cartel",
    note: "Off-menu · ask the bar",
    price: "—",
  },
];

export default function Bar() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.fromTo(
        "[data-bar-heading]",
        { clipPath: "inset(0 100% 0 0)" },
        {
          clipPath: "inset(0 0% 0 0)",
          duration: 1.6,
          ease: "expo.out",
          scrollTrigger: { trigger: "[data-bar-heading]", start: "top 80%" },
        }
      );

      gsap.utils.toArray<HTMLElement>("[data-drink]").forEach((el, i) => {
        gsap.fromTo(
          el,
          { opacity: 0, x: -30 },
          {
            opacity: 1,
            x: 0,
            duration: 0.9,
            delay: i * 0.05,
            ease: "expo.out",
            scrollTrigger: { trigger: el, start: "top 92%" },
          }
        );
      });

      gsap.fromTo(
        "[data-bar-video]",
        { yPercent: 8, scale: 1.08 },
        {
          yPercent: -8,
          scale: 1.08,
          ease: "none",
          scrollTrigger: {
            trigger: ref.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
          },
        }
      );

      gsap.fromTo(
        "[data-bar-label]",
        { opacity: 0, y: 20 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          stagger: 0.08,
          ease: "expo.out",
          scrollTrigger: { trigger: "[data-bar-label]", start: "top 90%" },
        }
      );
    },
    { scope: ref }
  );

  return (
    <section
      id="bar"
      ref={ref}
      className="relative px-6 md:px-10 py-32 md:py-52 bg-bg/70 border-b hairline grain grain-soft overflow-hidden"
    >
      <div className="mx-auto max-w-[1500px]">
        <div className="grid md:grid-cols-12 gap-10 mb-20 md:mb-28">
          <div className="md:col-span-8">
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink/45 mb-6">
              ◆ The bar · 04
            </p>
            <h2
              data-bar-heading
              className="font-display uppercase text-6xl md:text-[9vw] leading-[0.86] tracking-tighter3"
            >
              Cold.
              <br />
              Strong.
              <br />
              <span className="text-blood">Cuban.</span>
            </h2>
          </div>
          <p className="md:col-span-3 md:col-start-10 self-end font-editorial italic text-ink/65 md:text-lg max-w-sm">
            Six mojitos, one off-menu. Built by hand, muddled twice, never
            shaken. Pairs better with pizza than you&apos;d think.
          </p>
        </div>

        <div className="grid md:grid-cols-12 gap-px bg-ink/10 border hairline">
          {/* Vertical video on the left */}
          <div className="md:col-span-5 relative overflow-hidden bg-char min-h-[520px] md:min-h-[760px]">
            <div data-bar-video className="absolute inset-0">
              <video
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                className="absolute inset-0 h-full w-full object-cover"
              >
                <source src="/mojito.mp4" type="video/mp4" />
              </video>
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-bg/85 via-bg/15 to-bg/40" />
            <div className="absolute inset-0 bg-gradient-to-r from-bg/30 via-transparent to-bg/30" />

            <div className="absolute top-6 left-6 right-6 flex items-start justify-between">
              <span
                data-bar-label
                className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink/70"
              >
                Reel · The Pour
              </span>
              <span
                data-bar-label
                className="font-mono text-[10px] uppercase tracking-[0.3em] text-blood"
              >
                ● LIVE
              </span>
            </div>

            <div className="absolute bottom-6 left-6 right-6">
              <p
                data-bar-label
                className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink/65 mb-2"
              >
                House mojito · No. 01
              </p>
              <p
                data-bar-label
                className="font-display uppercase text-3xl md:text-5xl tracking-tighter2"
              >
                Built by hand.
              </p>
            </div>

            {/* Decorative corner ticks */}
            <span className="absolute top-3 left-3 h-3 w-3 border-t border-l hairline-strong" />
            <span className="absolute top-3 right-3 h-3 w-3 border-t border-r hairline-strong" />
            <span className="absolute bottom-3 left-3 h-3 w-3 border-b border-l hairline-strong" />
            <span className="absolute bottom-3 right-3 h-3 w-3 border-b border-r hairline-strong" />
          </div>

          {/* Drinks list */}
          <div className="md:col-span-7 bg-char/85 p-8 md:p-12 flex flex-col">
            <div className="flex items-baseline justify-between pb-5 border-b hairline mb-8">
              <h3 className="font-display uppercase text-2xl tracking-tightish">
                The Mojito Program
              </h3>
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink/45">
                Vol. 01 · {drinks.length} drinks
              </span>
            </div>

            <ul className="flex-1 space-y-6 md:space-y-7">
              {drinks.map((d) => (
                <li
                  key={d.no}
                  data-drink
                  className="group flex items-baseline gap-4 md:gap-6 hover:text-blood transition-colors cursor-default"
                >
                  <span className="font-mono text-[10px] tracking-widest text-ink/35 w-8 shrink-0">
                    {d.no}
                  </span>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-baseline gap-3">
                      <span className="font-display uppercase text-xl md:text-2xl tracking-tightish whitespace-nowrap">
                        {d.name}
                      </span>
                      <span
                        aria-hidden
                        className="flex-1 border-b border-dotted border-ink/20 translate-y-[-4px] group-hover:border-blood/50 transition-colors"
                      />
                      <span className="font-mono text-sm tabular-nums text-ink/65">
                        {d.price}
                      </span>
                    </div>
                    <p className="font-editorial italic text-sm text-ink/55 mt-1 group-hover:text-ink/70 transition-colors">
                      {d.note}
                    </p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-10 pt-6 border-t hairline flex items-end justify-between gap-6 flex-wrap">
              <p className="font-editorial italic text-ink/55 text-sm max-w-md">
                We also pour natural wine, cold beer, and a short list of
                amari. Last call is half an hour after the oven cools.
              </p>
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink/45">
                Muddled · Stirred · Never shaken
              </span>
            </div>
          </div>
        </div>

        {/* Stat strip */}
        <div className="mt-px grid grid-cols-2 md:grid-cols-4 gap-px bg-ink/10 border-x border-b hairline">
          {[
            ["Mojitos / night", "120+"],
            ["Mint sourced", "Local"],
            ["Last call", "01:30"],
            ["Off-menu", "Ask"],
          ].map(([k, v]) => (
            <div key={k} className="bg-bg/80 p-5 md:p-6">
              <p className="font-mono text-[10px] uppercase tracking-widest text-ink/45 mb-2">
                {k}
              </p>
              <p className="font-display uppercase text-2xl md:text-3xl tracking-tightish">
                {v}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
