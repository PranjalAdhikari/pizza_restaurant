"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

type Item = { name: string; note?: string; price: string };
type Section = { title: string; tag: string; items: Item[] };

const sections: Section[] = [
  {
    title: "Wood-Fired",
    tag: "The classics",
    items: [
      { name: "Margherita", note: "San Marzano · fior di latte · basil", price: "18" },
      { name: "Pepperoni", note: "Cup-and-char pepperoni · honey", price: "22" },
      { name: "Diavola", note: "'Nduja · chili oil · fresno", price: "24" },
      { name: "Marinara", note: "Tomato · garlic · oregano · no cheese", price: "16" },
      { name: "Bianca", note: "Ricotta · mozzarella · lemon · pepper", price: "21" },
    ],
  },
  {
    title: "House Cuts",
    tag: "Cartel originals",
    items: [
      { name: "The Cartel", note: "Soppressata · hot honey · ricotta", price: "26" },
      { name: "Mushroom", note: "Trumpet · taleggio · thyme", price: "25" },
      { name: "Vodka", note: "Vodka sauce · burrata · basil", price: "27" },
      { name: "Garden", note: "Seasonal vegetables · pesto", price: "23" },
      { name: "Carbonara", note: "Guanciale · egg yolk · pecorino", price: "28" },
    ],
  },
  {
    title: "Sides + Bar",
    tag: "Round it out",
    items: [
      { name: "Caesar", note: "Anchovy · crouton · parmesan", price: "14" },
      { name: "Burrata plate", note: "Stone fruit · olive oil", price: "16" },
      { name: "Garlic knots", note: "Six, with red sauce", price: "9" },
      { name: "Tiramisu", price: "11" },
      { name: "Negroni", note: "House-batched", price: "14" },
      { name: "Natural wine", note: "Glass / bottle", price: "12 / 48" },
    ],
  },
];

export default function Menu() {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      gsap.utils.toArray<HTMLElement>("[data-menu-col]").forEach((el, i) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 60 },
          {
            opacity: 1,
            y: 0,
            duration: 1.1,
            delay: i * 0.15,
            ease: "expo.out",
            scrollTrigger: { trigger: el, start: "top 88%" },
          }
        );
      });

      gsap.fromTo(
        "[data-menu-heading]",
        { clipPath: "inset(0 100% 0 0)" },
        {
          clipPath: "inset(0 0% 0 0)",
          duration: 1.6,
          ease: "expo.out",
          scrollTrigger: { trigger: "[data-menu-heading]", start: "top 80%" },
        }
      );

      gsap.fromTo(
        "[data-menu-image]",
        { scale: 1.15, rotate: -3 },
        {
          scale: 1,
          rotate: 0,
          ease: "none",
          scrollTrigger: {
            trigger: "[data-menu-image]",
            start: "top bottom",
            end: "bottom top",
            scrub: 1,
          },
        }
      );
    },
    { scope: ref }
  );

  return (
    <section
      id="menu"
      ref={ref}
      className="relative px-6 md:px-10 py-32 md:py-52 bg-char/75 border-b hairline grain grain-soft overflow-hidden"
    >
      <div className="mx-auto max-w-[1500px] relative">
        <div className="grid md:grid-cols-12 gap-10 mb-16 md:mb-24">
          <div className="md:col-span-8">
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink/45 mb-6">
              ◆ The menu · 03
            </p>
            <h2
              data-menu-heading
              className="font-display uppercase text-6xl md:text-[9vw] leading-[0.86] tracking-tighter3"
            >
              Short list.
              <br />
              <span className="text-blood italic font-editorial normal-case font-light">very</span>{" "}
              <span className="text-blood">opinionated.</span>
            </h2>
          </div>
          <p className="md:col-span-3 md:col-start-10 self-end font-mono text-[11px] uppercase tracking-widest text-ink/55 max-w-xs">
            USD · Gratuity included on weekends · We do not split checks across
            more than four cards
          </p>
        </div>

        <div className="grid md:grid-cols-12 gap-px bg-ink/10 border hairline mb-px">
          <div className="md:col-span-5 relative overflow-hidden min-h-[420px] md:min-h-[560px] bg-bg">
            <div data-menu-image className="absolute inset-0">
              <Image
                src="/pizza-pepperoni.jpg"
                alt="Pepperoni pizza on red-check paper"
                fill
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-tr from-bg/70 via-transparent to-bg/30" />
            <div className="absolute top-6 left-6 right-6 flex items-start justify-between">
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink/70">
                Specimen / Pepperoni
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-blood">
                ● Recording
              </span>
            </div>
            <div className="absolute bottom-6 left-6 right-6">
              <p className="font-display uppercase text-3xl md:text-5xl tracking-tighter2 mb-2">
                Pepperoni
              </p>
              <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink/70">
                Cooked 90 seconds · 14&Prime; · $22
              </p>
            </div>
          </div>

          <div className="md:col-span-7 grid md:grid-cols-3">
            {sections.map((s, idx) => (
              <div
                key={s.title}
                data-menu-col
                className={`bg-char p-7 md:p-8 flex flex-col ${
                  idx < sections.length - 1 ? "border-b md:border-b-0 md:border-r hairline" : ""
                }`}
              >
                <div className="mb-8 pb-4 border-b hairline">
                  <p className="font-mono text-[9px] uppercase tracking-[0.3em] text-ink/45 mb-2">
                    {s.tag}
                  </p>
                  <h3 className="font-display uppercase text-2xl tracking-tightish">
                    {s.title}
                  </h3>
                </div>
                <ul className="space-y-5 flex-1">
                  {s.items.map((item) => (
                    <li key={item.name} className="text-sm">
                      <div className="flex items-baseline gap-3">
                        <span className="font-medium">{item.name}</span>
                        <span
                          aria-hidden
                          className="flex-1 border-b border-dotted border-ink/20 translate-y-[-3px]"
                        />
                        <span className="font-mono text-xs tabular-nums text-ink/70">
                          {item.price}
                        </span>
                      </div>
                      {item.note && (
                        <p className="mt-1 text-xs text-ink/45 italic">{item.note}</p>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-wrap items-end justify-between gap-6">
          <p className="font-editorial italic text-ink/55 max-w-md">
            We add specials Thursday through Sunday. Ask the bar — or follow us
            on Instagram for the chalkboard.
          </p>
          <a
            href="#visit"
            className="group inline-flex items-center gap-3 rounded-full border hairline-strong px-6 py-3 text-xs uppercase tracking-widest font-medium hover:bg-blood hover:border-blood transition-colors"
          >
            <span>Order ahead</span>
            <span aria-hidden className="transition-transform group-hover:translate-x-0.5">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
