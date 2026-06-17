import { useEffect, useRef, useState } from "react";
import { Activity, Beaker, Globe2, Sparkles } from "lucide-react";

const STATS = [
  { v: 92, suffix: "%", label: "Model accuracy" },
  { v: 47, suffix: "M", label: "Years simulated" },
  { v: 128, suffix: "+", label: "Partner institutes" },
];

const TIMELINE = [
  { year: "2022", title: "Lithos founded", note: "First neural strata model." },
  { year: "2024", title: "Bio-mineral lab", note: "Extremophile pipeline live." },
  { year: "2025", title: "Open data lake", note: "Petabyte-scale, federated." },
  { year: "2026", title: "Deep Time engine", note: "Reversible earth simulator." },
];

function useCountUp(target: number, start: boolean) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!start) return;
    let raf = 0;
    const t0 = performance.now();
    const dur = 1400;
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / dur);
      setN(Math.floor(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, start]);
  return n;
}

function StatCard({ s, start }: { s: typeof STATS[number]; start: boolean }) {
  const n = useCountUp(s.v, start);
  return (
    <div className="glass rounded-2xl px-5 py-5">
      <div className="font-playfair italic text-4xl text-white">
        {n}
        <span className="text-[#3EE7FF]">{s.suffix}</span>
      </div>
      <div className="mt-1 text-xs uppercase tracking-[0.25em] text-white/55">
        {s.label}
      </div>
    </div>
  );
}

export default function Research() {
  const ref = useRef<HTMLDivElement>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => e.isIntersecting && setSeen(true),
      { threshold: 0.25 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section
      id="innovation"
      ref={ref}
      data-reveal
      className="relative py-28 sm:py-36 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[#0A1726]" />
      <div className="absolute inset-0 radial-cyan opacity-40" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 grid lg:grid-cols-2 gap-14 items-center">
        <div>
          <span className="text-xs uppercase tracking-[0.3em] text-[#3EE7FF]">
            Research & Innovation
          </span>
          <h2 className="mt-4 text-4xl sm:text-5xl md:text-6xl font-light text-white leading-[1.05]">
            Decoding the{" "}
            <span className="font-playfair italic">planet's memory,</span>{" "}
            one layer at a time.
          </h2>
          <p className="mt-5 text-secondary-muted text-lg max-w-xl">
            Our researchers blend computational geology with synthetic biology
            to surface insights that traditional fieldwork can't reach.
          </p>

          <div className="mt-10 grid grid-cols-3 gap-4">
            {STATS.map((s) => (
              <StatCard key={s.label} s={s} start={seen} />
            ))}
          </div>

          <div className="mt-10 space-y-4">
            {TIMELINE.map((t) => (
              <div key={t.year} className="flex gap-4 items-start">
                <div className="font-playfair italic text-xl text-[#3EE7FF] w-16 shrink-0">
                  {t.year}
                </div>
                <div className="flex-1 border-l border-white/10 pl-4 pb-2">
                  <div className="text-white font-medium">{t.title}</div>
                  <div className="text-sm text-white/60">{t.note}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative h-[520px] sm:h-[600px]">
          <div className="absolute inset-0 rounded-[2rem] glass overflow-hidden">
            <div className="absolute inset-0 bg-grid opacity-30" />
            <div className="absolute inset-0 radial-cyan" />

            {/* central orb */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative h-72 w-72 sm:h-80 sm:w-80">
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#3EE7FF]/40 to-[#4C7DFF]/30 blur-3xl animate-pulse-glow" />
                <div className="absolute inset-6 rounded-full border border-white/15 animate-spin-slow" />
                <div
                  className="absolute inset-12 rounded-full border border-[#3EE7FF]/30 animate-spin-slow"
                  style={{ animationDirection: "reverse", animationDuration: "30s" }}
                />
                <div className="absolute inset-20 rounded-full bg-gradient-to-br from-[#3EE7FF] to-[#4C7DFF] opacity-90 shadow-[0_0_80px_rgba(62,231,255,0.5)]" />
                <div className="absolute inset-24 rounded-full bg-[#030712]/60 backdrop-blur-xl flex items-center justify-center">
                  <Sparkles className="h-8 w-8 text-[#3EE7FF]" />
                </div>
              </div>
            </div>

            {/* floating cards */}
            <div className="absolute top-6 left-6 glass rounded-2xl px-4 py-3 animate-float">
              <div className="flex items-center gap-2 text-xs text-white/70">
                <Activity className="h-3.5 w-3.5 text-[#3EE7FF]" /> Live sensor
              </div>
              <div className="font-playfair italic text-lg text-white mt-1">
                Stratum 14b
              </div>
            </div>

            <div
              className="absolute bottom-6 right-6 glass rounded-2xl px-4 py-3 animate-float"
              style={{ animationDelay: "1.2s" }}
            >
              <div className="flex items-center gap-2 text-xs text-white/70">
                <Beaker className="h-3.5 w-3.5 text-[#3EE7FF]" /> Assay
              </div>
              <div className="font-playfair italic text-lg text-white mt-1">
                Bio-mineral · 0.92
              </div>
            </div>

            <div
              className="absolute top-1/3 right-8 glass rounded-2xl px-4 py-3 animate-float"
              style={{ animationDelay: "0.6s" }}
            >
              <div className="flex items-center gap-2 text-xs text-white/70">
                <Globe2 className="h-3.5 w-3.5 text-[#3EE7FF]" /> Region
              </div>
              <div className="font-playfair italic text-lg text-white mt-1">
                Patagonia · S
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
