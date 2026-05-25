"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export default function Story() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.utils.toArray<HTMLElement>("[data-line]").forEach((el, i) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 1.2,
            delay: i * 0.06,
            ease: "expo.out",
            scrollTrigger: { trigger: el, start: "top 92%" },
          }
        );
      });

      // Parallax on video block
      gsap.fromTo(
        "[data-story-video]",
        { yPercent: 8, scale: 1.05 },
        {
          yPercent: -8,
          scale: 1.05,
          ease: "none",
          scrollTrigger: {
            trigger: ref.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
          },
        }
      );

      gsap.to("[data-blob]", {
        yPercent: -30,
        ease: "none",
        scrollTrigger: {
          trigger: ref.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 0.5,
        },
      });

      // Pin big quote
      gsap.fromTo(
        "[data-pin-quote]",
        { clipPath: "inset(0 100% 0 0)" },
        {
          clipPath: "inset(0 0% 0 0)",
          duration: 1.8,
          ease: "expo.out",
          scrollTrigger: { trigger: "[data-pin-quote]", start: "top 75%" },
        }
      );
    },
    { scope: ref }
  );

  return (
    <section
      id="story"
      ref={ref}
      className="relative px-6 md:px-10 py-32 md:py-52 bg-bg/72 text-ink overflow-hidden grain"
    >
      <div
        data-blob
        aria-hidden
        className="absolute -top-32 -right-32 h-[720px] w-[720px] rounded-full bg-blood/15 blur-3xl pointer-events-none"
      />
      <div
        data-blob
        aria-hidden
        className="absolute -bottom-40 -left-40 h-[600px] w-[600px] rounded-full bg-ember/10 blur-3xl pointer-events-none"
      />

      <div className="relative mx-auto max-w-[1500px]">
        {/* Big pull quote */}
        <div className="mb-24 md:mb-40">
          <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink/45 mb-6">
            ◆ Manifesto · 05
          </p>
          <h2
            data-pin-quote
            className="font-display uppercase text-[14vw] md:text-[10vw] leading-[0.86] tracking-tighter3 text-balance"
          >
            We made the
            <br />
            <span className="text-blood">menu shorter</span>
            <br />
            so the pizza
            <br />
            <span className="italic font-editorial normal-case font-light">could get</span>{" "}
            <span className="text-blood">louder.</span>
          </h2>
        </div>

        {/* Two-column with video + essay */}
        <div className="grid md:grid-cols-12 gap-10 md:gap-16 items-start">
          <div className="md:col-span-5 md:sticky md:top-28">
            <div
              data-story-video
              className="relative aspect-[3/4] overflow-hidden border hairline-strong"
            >
              <video
                autoPlay
                muted
                loop
                playsInline
                preload="auto"
                poster="/pizza-pepperoni.jpg"
                className="absolute inset-0 h-full w-full object-cover"
              >
                <source src="/loop.mp4" type="video/mp4" />
              </video>
              <div className="absolute inset-0 bg-gradient-to-t from-bg/60 via-transparent to-bg/20" />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink/65 mb-1">
                    Reel · 00:00 / 00:30
                  </p>
                  <p className="font-display uppercase text-xl tracking-tightish">
                    Inside the oven
                  </p>
                </div>
                <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-blood">
                  ● LIVE
                </span>
              </div>
            </div>
          </div>

          <article className="md:col-span-6 md:col-start-7 space-y-8 text-lg md:text-xl leading-relaxed text-ink/85 font-editorial [text-wrap:pretty]">
            <p data-line className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink/45 not-italic">
              Vol. 01 / 2024 — A note from the kitchen.
            </p>
            <p data-line>
              We opened The Pizza Cartel because the city had run out of
              patience with its dough. Everything had become fast. Everything
              had become precious. We wanted a place that was neither.
            </p>
            <p data-line>
              So we built one oven. We learned to wait three days for the
              dough to be ready. We bought tomatoes from a guy in the Hudson
              Valley who answers his own phone. We hired cooks who care more
              than is reasonable.
            </p>
            <p data-line>
              The room is small. The light is low. The music is too loud
              between 9 and 11. There are no televisions, no QR codes, and no
              gluten-free crust — we'll send you somewhere nice if that's the
              ask. Otherwise: pull up a stool.
            </p>
            <p data-line className="text-blood italic">
              The dough is ready when the dough is ready.
            </p>

            <div
              data-line
              className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-px bg-ink/10 border hairline"
            >
              {[
                ["Est.", "2024"],
                ["Pies / night", "180"],
                ["Cooks", "6"],
                ["Open", "Tue – Sun"],
              ].map(([k, v]) => (
                <div key={k} className="bg-bg p-5">
                  <p className="font-mono text-[10px] uppercase tracking-widest text-ink/45 mb-2 not-italic">
                    {k}
                  </p>
                  <p className="font-display uppercase text-2xl tracking-tightish not-italic">
                    {v}
                  </p>
                </div>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
