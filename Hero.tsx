import { useRef } from "react";
import { ArrowRight, FlaskConical } from "lucide-react";
import { useCursorSpotlight } from "@/hooks/useCursorSpotlight";
import RevealLayer from "./RevealLayer";
import DNA from "./DNA";
import Particles from "./Particles";

const BG_IMAGE_1 =
  "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260609_195923_b0ba8ace-1d1d-4f2c-9a28-1ab84b330680.png&w=1280&q=85";
const BG_IMAGE_2 =
  "https://images.higgs.ai/?default=1&output=webp&url=https%3A%2F%2Fd8j0ntlcm91z4.cloudfront.net%2Fuser_38xzZboKViGWJOttwIXH07lWA1P%2Fhf_20260609_201152_bba90a12-bf12-459f-91f0-51f237dbaf3b.png&w=1280&q=85";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { x, y } = useCursorSpotlight(sectionRef);

  return (
    <div
      id="home"
      className="relative min-h-screen bg-white tracking-[-0.02em]"
    >
      <section
        ref={sectionRef}
        className="relative w-full overflow-hidden h-screen bg-black"
        style={{ height: "100dvh" }}
      >
        {/* z10 base image */}
        <div className="absolute inset-0 z-10">
          <img
            src={BG_IMAGE_1}
            alt="Lithos geological backdrop"
            className="h-full w-full object-cover animate-hero-zoom"
            draggable={false}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/30 to-[#030712]/85" />
          <div className="absolute inset-0 bg-grid opacity-30" />
          <div className="absolute inset-0 radial-cyan opacity-70" />
          <Particles />
          <DNA className="-right-20 top-10" />
          <DNA className="-left-24 bottom-0" />
        </div>

        {/* z30 reveal */}
        <RevealLayer image={BG_IMAGE_2} x={x} y={y} />

        {/* z50 content */}
        <div className="relative z-50 mx-auto flex h-full max-w-7xl flex-col justify-center px-5 sm:px-8 lg:px-12">
          <div className="max-w-3xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full glass px-3.5 py-1.5 text-xs text-white/80 animate-hero-fade-up">
              <span className="h-1.5 w-1.5 rounded-full bg-[#3EE7FF] animate-pulse-glow" />
              Lithos Research Lab · 2026
            </div>

            <h1 className="animate-hero-reveal text-5xl sm:text-7xl md:text-8xl font-light leading-[0.95] text-white">
              <span className="font-playfair italic text-white/95">
                Layers hold
              </span>
              <br />
              <span className="shimmer-text font-semibold">tales of time</span>
            </h1>

            <p
              className="mt-6 max-w-xl text-base sm:text-lg text-secondary-muted animate-hero-fade-up"
              style={{ animationDelay: "0.2s" }}
            >
              Where geological intelligence meets biotechnology and advanced
              scientific discovery.
            </p>

            <div
              className="mt-9 flex flex-col sm:flex-row gap-3 sm:gap-4 animate-hero-fade-up"
              style={{ animationDelay: "0.35s" }}
            >
              <a
                href="#research"
                className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#3EE7FF] to-[#4C7DFF] px-6 py-3.5 text-sm font-medium text-[#030712] btn-glow hover:scale-[1.03] transition-transform"
              >
                Start Digging
                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
              </a>
              <a
                href="#features"
                className="inline-flex items-center justify-center gap-2 rounded-full glass-strong px-6 py-3.5 text-sm font-medium text-white hover:bg-white/15 transition-colors"
              >
                <FlaskConical className="h-4 w-4 text-[#3EE7FF]" />
                Explore Research
              </a>
            </div>
          </div>

          {/* floating stats */}
          <div
            className="pointer-events-none absolute right-5 sm:right-8 lg:right-12 bottom-8 hidden md:flex gap-3 animate-hero-fade-up"
            style={{ animationDelay: "0.5s" }}
          >
            {[
              { k: "Strata mapped", v: "12.4k" },
              { k: "Bio samples", v: "847" },
              { k: "Compute · PFLOPs", v: "3.2" },
            ].map((s) => (
              <div
                key={s.k}
                className="glass rounded-2xl px-4 py-3 min-w-[140px]"
              >
                <div className="font-playfair italic text-2xl text-white">
                  {s.v}
                </div>
                <div className="text-[11px] uppercase tracking-widest text-white/60">
                  {s.k}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
