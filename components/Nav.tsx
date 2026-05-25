"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

const links = [
  { label: "Intro", href: "#top" },
  { label: "Features", href: "#features" },
  { label: "Menu", href: "#menu" },
  { label: "Bar", href: "#bar" },
  { label: "Visit", href: "#visit" },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? "backdrop-blur-md bg-bg/60 border-b hairline"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-[1500px] px-6 md:px-10 h-16 md:h-20 flex items-center justify-between">
        <a
          href="#top"
          aria-label="The Pizza Cartel"
          className="group inline-flex items-center transition-opacity hover:opacity-85"
        >
          <Image
            src="/logo.png"
            alt="The Pizza Cartel"
            width={880}
            height={480}
            priority
            className="h-10 md:h-14 w-auto"
          />
        </a>

        <nav className="hidden md:flex items-center gap-10 text-[11px] uppercase tracking-[0.2em] font-mono">
          {links.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="relative text-ink/55 hover:text-ink transition-colors"
            >
              {l.label}
            </a>
          ))}
        </nav>

        <a
          href="#visit"
          className="group inline-flex items-center gap-2 rounded-full bg-blood text-ink px-4 md:px-5 py-2 text-xs uppercase tracking-widest font-medium hover:bg-ember transition-colors"
        >
          <span>Order</span>
          <span
            aria-hidden
            className="inline-block transition-transform group-hover:translate-x-0.5"
          >
            →
          </span>
        </a>
      </div>
    </motion.header>
  );
}
