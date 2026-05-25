"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

const features = [
  {
    no: "01",
    title: "72-Hour Cold Ferment",
    body: "Our dough rests three days in walk-in cold, developing flavor most kitchens skip. The result: an airy, blistered cornicione with a sourdough tang.",
    spec: "Type 00 flour · 68% hydration",
  },
  {
    no: "02",
    title: "900° Stone Oven",
    body: "A custom-built wood oven runs at nine hundred degrees. Every pie cooks in ninety seconds. Edges char, cheese leoparded, base crisp.",
    spec: "Oak + cherry · 90 sec bake",
  },
  {
    no: "03",
    title: "Hand-Stretched, Never Rolled",
    body: "Rolling pins kill the gas trapped in fermentation. We stretch every ball by hand — slower, less consistent, infinitely better.",
    spec: "By feel · by knuckles",
  },
  {
    no: "04",
    title: "Sourced Within 90 Miles",
    body: "San Marzanos from Hudson Valley. Mozzarella from a single farm in Lancaster. Basil from the back garden, weather permitting.",
    spec: "Farm-direct · seasonal",
  },
];

export default function Features() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.utils.toArray<HTMLElement>("[data-feature]").forEach((el, i) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 80 },
          {
            opacity: 1,
            y: 0,
            duration: 1.2,
            delay: (i % 2) * 0.1,
            ease: "expo.out",
            scrollTrigger: { trigger: el, start: "top 88%" },
          }
        );
      });

      gsap.fromTo(
        "[data-feat-image]",
        { scale: 1.2 },
        {
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: "[data-feat-image]",
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        }
      );

      gsap.fromTo(
        "[data-feat-heading]",
        { clipPath: "inset(0 100% 0 0)" },
        {
          clipPath: "inset(0 0% 0 0)",
          duration: 1.6,
          ease: "expo.out",
          scrollTrigger: { trigger: "[data-feat-heading]", start: "top 80%" },
        }
      );
    },
    { scope: ref }
  );

  return (
    <section
      id="features"
      ref={ref}
      className="relative px-6 md:px-10 py-32 md:py-52 border-b hairline grain grain-soft bg-bg/70"
    >
      <div className="mx-auto max-w-[1500px]">
        <div className="grid md:grid-cols-12 gap-10 mb-20 md:mb-28">
          <div className="md:col-span-7">
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink/45 mb-6">
              ◆ The method · 02
            </p>
            <h2
              data-feat-heading
              className="font-display uppercase text-6xl md:text-[8vw] leading-[0.88] tracking-tighter2"
            >
              Four rules.
              <br />
              <span className="text-blood">Nothing else.</span>
            </h2>
          </div>
          <p className="md:col-span-4 md:col-start-9 text-ink/65 leading-relaxed md:text-lg font-editorial italic self-end max-w-md">
            We made the rule book shorter so the pizza could get louder. No
            shortcuts, no microwave, no menu engineering. The dough decides
            when it's ready.
          </p>
        </div>

        <div className="grid md:grid-cols-12 gap-px bg-ink/10 border hairline">
          <div className="md:col-span-7 relative overflow-hidden bg-char min-h-[480px] md:min-h-[640px]">
            <div data-feat-image className="absolute inset-0">
              <Image
                src="/pizza-oven.jpg"
                alt="Pizza going into a 900° wood-fired oven"
                fill
                priority={false}
                sizes="(max-width: 768px) 100vw, 60vw"
                className="object-cover"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-bg/80 via-bg/20 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink/55 mb-2">
                  Plate № 014 · The Mouth
                </p>
                <p className="font-display uppercase text-2xl md:text-3xl tracking-tightish">
                  900° Stone Oven
                </p>
              </div>
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink/55">
                ƒ/2.0 · 1/125s
              </span>
            </div>
          </div>

          <div className="md:col-span-5 grid">
            {features.slice(0, 2).map((f) => (
              <article
                key={f.no}
                data-feature
                className="bg-bg p-8 md:p-10 flex flex-col gap-5 border-b hairline last:border-b-0"
              >
                <div className="flex items-baseline justify-between">
                  <span className="font-mono text-[10px] text-ink/40 tracking-widest">
                    {f.no} / 04
                  </span>
                  <span className="h-px flex-1 mx-6 bg-ink/10" />
                  <span className="font-mono text-[10px] text-blood tracking-widest">
                    Cartel
                  </span>
                </div>
                <h3 className="font-display uppercase text-2xl md:text-3xl tracking-tightish">
                  {f.title}
                </h3>
                <p className="text-ink/70 leading-relaxed text-sm md:text-base">
                  {f.body}
                </p>
                <p className="mt-auto font-mono text-[11px] uppercase tracking-widest text-ember">
                  {f.spec}
                </p>
              </article>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-px bg-ink/10 border-x border-b hairline">
          {features.slice(2).map((f) => (
            <article
              key={f.no}
              data-feature
              className="bg-bg p-8 md:p-12 flex flex-col gap-5 min-h-[280px]"
            >
              <div className="flex items-baseline justify-between">
                <span className="font-mono text-[10px] text-ink/40 tracking-widest">
                  {f.no} / 04
                </span>
                <span className="h-px flex-1 mx-6 bg-ink/10" />
                <span className="font-mono text-[10px] text-blood tracking-widest">
                  Cartel
                </span>
              </div>
              <h3 className="font-display uppercase text-3xl md:text-4xl tracking-tightish">
                {f.title}
              </h3>
              <p className="text-ink/70 leading-relaxed">{f.body}</p>
              <p className="mt-auto font-mono text-[11px] uppercase tracking-widest text-ember">
                {f.spec}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
