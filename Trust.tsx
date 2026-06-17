import { ShieldCheck, Award, Globe, Lock } from "lucide-react";

const STATS = [
  { v: "ISO 27001", k: "Certified" },
  { v: "99.7%", k: "Research accuracy" },
  { v: "48", k: "Countries" },
  { v: "24/7", k: "Lab uptime" },
];

const BADGES = [
  { icon: ShieldCheck, label: "ISO 27001" },
  { icon: Award, label: "GxP Compliant" },
  { icon: Globe, label: "GDPR Ready" },
  { icon: Lock, label: "SOC 2 Type II" },
];

export default function Trust() {
  return (
    <section id="labs" data-reveal className="relative py-28 sm:py-36 overflow-hidden">
      <div className="absolute inset-0 bg-[#071421]" />
      <div className="absolute inset-0 radial-cyan opacity-30" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="glass-strong rounded-[2.5rem] p-8 sm:p-12 lg:p-16 overflow-hidden relative">
          <div className="absolute -top-32 -right-32 h-96 w-96 rounded-full bg-[#3EE7FF]/15 blur-3xl" />
          <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-[#4C7DFF]/15 blur-3xl" />

          <div className="relative max-w-3xl">
            <span className="text-xs uppercase tracking-[0.3em] text-[#3EE7FF]">
              Trust & Certifications
            </span>
            <h2 className="mt-4 text-4xl sm:text-5xl md:text-6xl font-light text-white leading-tight">
              Held to the standards of the world's{" "}
              <span className="font-playfair italic">most rigorous</span>{" "}
              institutions.
            </h2>
          </div>

          <div className="relative mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {STATS.map((s) => (
              <div key={s.k} className="glass rounded-2xl px-5 py-6">
                <div className="font-playfair italic text-4xl text-white">
                  {s.v}
                </div>
                <div className="mt-2 text-xs uppercase tracking-[0.25em] text-white/55">
                  {s.k}
                </div>
              </div>
            ))}
          </div>

          <div className="relative mt-12 flex flex-wrap gap-3">
            {BADGES.map((b) => (
              <div
                key={b.label}
                className="inline-flex items-center gap-2 rounded-full glass px-4 py-2 text-sm text-white/80"
              >
                <b.icon className="h-4 w-4 text-[#3EE7FF]" />
                {b.label}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
