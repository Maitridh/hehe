import { Database, Dna, Microscope, ArrowUpRight } from "lucide-react";

const ITEMS = [
  {
    icon: Microscope,
    tag: "Platform",
    title: "Research Platform",
    desc: "End-to-end lab orchestration: sample lifecycle, instrument telemetry, peer-reviewed publishing pipeline.",
    bullets: ["Sample lineage", "ELN integration", "Realtime collab"],
  },
  {
    icon: Database,
    tag: "Intelligence",
    title: "Data Intelligence",
    desc: "A petabyte-scale geo-bio data lake with vector search, anomaly detection and explainable predictive models.",
    bullets: ["Vector search", "Anomaly engine", "Explainable AI"],
  },
  {
    icon: Dna,
    tag: "Bio Systems",
    title: "Earth Bio Systems",
    desc: "Synthetic biology toolkit tuned for extremophiles — design organisms that thrive in the planet's harshest strata.",
    bullets: ["Extremophile labs", "CRISPR pipelines", "Bio-mineral assays"],
  },
];

export default function Services() {
  return (
    <section id="technology" data-reveal className="relative py-28 sm:py-36 overflow-hidden">
      <div className="absolute inset-0 bg-[#030712]" />
      <div className="absolute inset-0 radial-cyan opacity-30" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div>
            <span className="text-xs uppercase tracking-[0.3em] text-[#3EE7FF]">
              Products & Services
            </span>
            <h2 className="mt-4 text-4xl sm:text-5xl md:text-6xl font-light text-white leading-tight max-w-2xl">
              A complete <span className="font-playfair italic">stack</span> for
              earth-scale science.
            </h2>
          </div>
          <p className="text-secondary-muted max-w-md">
            Built with institutions, deployed by industry. Composable modules
            that scale from a single bench to continental observatories.
          </p>
        </div>

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {ITEMS.map((s) => (
            <a
              key={s.title}
              href="#contact"
              className="group relative overflow-hidden rounded-3xl glass p-8 hover:bg-white/10 transition-all duration-500"
            >
              <span className="pointer-events-none absolute inset-0 rounded-3xl p-px opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(62,231,255,0.6), rgba(76,125,255,0.0) 40%, rgba(62,231,255,0.6) 100%)",
                  WebkitMask:
                    "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
                  WebkitMaskComposite: "xor",
                  maskComposite: "exclude",
                }}
              />
              <div className="flex items-start justify-between">
                <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#3EE7FF]/25 to-[#4C7DFF]/25 border border-white/10">
                  <s.icon className="h-5 w-5 text-[#3EE7FF]" strokeWidth={1.6} />
                </div>
                <ArrowUpRight className="h-5 w-5 text-white/40 group-hover:text-[#3EE7FF] group-hover:-translate-y-1 group-hover:translate-x-1 transition-all" />
              </div>
              <div className="mt-8 text-[11px] uppercase tracking-[0.3em] text-white/50">
                {s.tag}
              </div>
              <h3 className="mt-2 font-playfair italic text-3xl text-white">
                {s.title}
              </h3>
              <p className="mt-3 text-sm text-secondary-muted leading-relaxed">
                {s.desc}
              </p>
              <ul className="mt-6 space-y-2">
                {s.bullets.map((b) => (
                  <li
                    key={b}
                    className="flex items-center gap-2 text-sm text-white/80"
                  >
                    <span className="h-1 w-1 rounded-full bg-[#3EE7FF]" />
                    {b}
                  </li>
                ))}
              </ul>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
