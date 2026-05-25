"use client";

export default function Footer() {
  return (
    <footer className="relative bg-bg/78 px-6 md:px-10 pt-24 pb-10 grain grain-soft overflow-hidden">
      <div className="mx-auto max-w-[1500px]">
        <div className="border-t hairline pt-10 mb-16 grid md:grid-cols-12 gap-10">
          <div className="md:col-span-4">
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink/45 mb-3">
              Contact
            </p>
            <ul className="space-y-1 text-ink/80">
              <li>slice@pizzacartel.co</li>
              <li>(347) 555 — 0188</li>
              <li>412 Linden Ave, Brooklyn</li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink/45 mb-3">
              Follow
            </p>
            <ul className="space-y-1 text-ink/80">
              <li><a href="#" className="hover:text-blood">Instagram ↗</a></li>
              <li><a href="#" className="hover:text-blood">TikTok ↗</a></li>
              <li><a href="#" className="hover:text-blood">Resy ↗</a></li>
            </ul>
          </div>

          <div className="md:col-span-5">
            <p className="font-mono text-[10px] uppercase tracking-[0.3em] text-ink/45 mb-3">
              The Dispatch
            </p>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex items-center gap-2 border-b hairline-strong pb-2"
            >
              <input
                type="email"
                required
                placeholder="you@midnight.slice"
                className="bg-transparent flex-1 outline-none placeholder:text-ink/30 text-sm py-1"
              />
              <button
                type="submit"
                className="font-mono text-xs uppercase tracking-widest text-blood hover:text-ember"
              >
                Join →
              </button>
            </form>
            <p className="mt-3 text-xs text-ink/45 font-editorial italic">
              One short letter on the first of each month. New pies, late
              nights, occasional manifestos.
            </p>
          </div>
        </div>

        {/* Massive wordmark */}
        <div className="relative -mx-6 md:-mx-10 mb-16 overflow-hidden">
          <a
            href="#top"
            className="block font-display uppercase text-[26vw] leading-[0.8] tracking-tighter3 text-center select-none hover:text-blood transition-colors duration-700"
          >
            Pizza Cartel<span className="text-blood">.</span>
          </a>
        </div>

        <div className="flex items-center justify-between flex-wrap gap-4 text-[10px] text-ink/40 font-mono uppercase tracking-[0.3em]">
          <p>© {new Date().getFullYear()} The Pizza Cartel — Made by hand.</p>
          <p>Site by the house</p>
          <p>Brooklyn · NY</p>
        </div>
      </div>
    </footer>
  );
}
