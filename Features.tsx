import { Atom, Brain, Clock } from "lucide-react";

const ITEMS = [
  {
    icon: Brain,
    title: "AI Geological Mapping",
    desc: "Neural strata recognition turns raw seismic and core data into a living three-dimensional map of the earth.",
  },
  {
    icon: Atom,
    title: "Molecular Earth Analysis",
    desc: "Trace elemental and isotopic signatures decoded at the molecular level to fingerprint geobiological provenance.",
  },
  {
    icon: Clock,
    title: "Deep Time Simulation",
    desc: "Run reversible time models across million-year intervals to forecast mineral, climate and biome evolution.",
  },
];

export default function Features() {
  return (
    <section id="research" data-reveal className="relative py-28 sm:py-36 overflow-hidden">
      <div className="absolute inset-0 bg-[#071421]" />
      <div className="absolute inset-0 radial-cyan opacity-40" />
      <div className="absolute inset-0 bg-grid opacity-20" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="max-w-2xl">
          <span className="text-xs uppercase tracking-[0.3em] text-[#3EE7FF]">
            Capabilities
          </span>
          <h2 className="mt-4 text-4xl sm:text-5xl md:text-6xl font-light text-white leading-tight">
            <span className="font-playfair italic">Instruments</span> for an
            intelligent planet.
          </h2>
          <p className="mt-5 text-secondary-muted text-lg">
            Three core engines power every Lithos workflow — from field samples
            to predictive earth simulations.
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {ITEMS.map((it, i) => (
            <article
              key={it.title}
              className="group relative glass rounded-3xl p-7 sm:p-8 overflow-hidden hover:-translate-y-2 hover:bg-white/10 transition-all duration-500"
              style={{ animationDelay: `${i * 0.1}s` }}
            >
              <div className="absolute -top-20 -right-20 h-48 w-48 rounded-full bg-[#3EE7FF]/10 blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              <div className="relative">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#3EE7FF]/25 to-[#4C7DFF]/25 border border-white/10 group-hover:scale-110 transition-transform duration-500">
                  <it.icon className="h-5 w-5 text-[#3EE7FF]" strokeWidth={1.6} />
                </div>
                <h3 className="mt-6 font-playfair italic text-2xl text-white">
                  {it.title}
                </h3>
                <p className="mt-3 text-sm text-secondary-muted leading-relaxed">
                  {it.desc}
                </p>
                <div className="mt-6 h-px w-full bg-gradient-to-r from-[#3EE7FF]/40 via-[#4C7DFF]/30 to-transparent" />
                <div className="mt-4 text-xs uppercase tracking-[0.25em] text-white/50">
                  0{i + 1} · Module
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
