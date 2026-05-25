const items = [
  "Wood-fired Margherita",
  "72-hour Cold Ferment",
  "900° Stone Oven",
  "Open until 2am",
  "No reservations, no fuss",
  "Hand-stretched, never rolled",
  "Hot honey on request",
];

const itemsB = [
  "★ Brooklyn · NY ★",
  "Slices after midnight",
  "Pepperoni · Margherita · Diavola",
  "Cash, card, fist-bump",
  "Est. MMXXIV",
];

export default function Marquee() {
  return (
    <section
      aria-label="Tonight at the Cartel"
      className="relative border-y hairline bg-bg/65 overflow-hidden grain grain-soft"
    >
      <div className="marquee whitespace-nowrap py-6 md:py-8 text-ink/85 border-b hairline">
        {[...items, ...items].map((t, i) => (
          <span
            key={i}
            className="px-8 font-display uppercase text-3xl md:text-5xl tracking-tightish"
          >
            {t}
            <span className="mx-8 text-blood">★</span>
          </span>
        ))}
      </div>
      <div className="marquee marquee-rev whitespace-nowrap py-4 md:py-5 text-ink/40 font-mono uppercase text-xs tracking-[0.3em]">
        {[...itemsB, ...itemsB, ...itemsB].map((t, i) => (
          <span key={i} className="px-6">
            {t}
            <span className="ml-6">·</span>
          </span>
        ))}
      </div>
    </section>
  );
}
