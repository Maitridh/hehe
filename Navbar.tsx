import { useEffect, useState } from "react";
import { Menu, X, Hexagon } from "lucide-react";

const NAV = ["Research", "Technology", "Innovation", "Labs", "Contact"];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20);
    on();
    window.addEventListener("scroll", on);
    return () => window.removeEventListener("scroll", on);
  }, []);

  return (
    <header className="fixed top-0 inset-x-0 z-[100]">
      <div
        className={`mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 transition-all duration-500 ${
          scrolled ? "py-3" : "py-5"
        }`}
      >
        <div
          className={`flex items-center justify-between rounded-2xl px-5 sm:px-6 py-3 transition-all duration-500 ${
            scrolled ? "glass-strong" : "glass"
          }`}
        >
          <a href="#home" className="flex items-center gap-2.5 group">
            <span className="relative inline-flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-[#3EE7FF]/30 to-[#4C7DFF]/30 border border-white/15">
              <Hexagon className="h-5 w-5 text-[#3EE7FF]" strokeWidth={1.5} />
              <span className="absolute inset-0 rounded-lg bg-[#3EE7FF]/20 blur-md opacity-60 group-hover:opacity-100 transition-opacity" />
            </span>
            <span className="font-playfair italic text-2xl tracking-tight text-white">
              Lithos
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-8">
            {NAV.map((n) => (
              <a
                key={n}
                href={`#${n.toLowerCase()}`}
                className="text-sm text-white/75 hover:text-white transition-colors relative group"
              >
                {n}
                <span className="absolute -bottom-1 left-0 h-px w-0 group-hover:w-full bg-gradient-to-r from-[#3EE7FF] to-[#4C7DFF] transition-all duration-300" />
              </a>
            ))}
          </nav>

          <div className="hidden md:block">
            <a
              href="#contact"
              className="inline-flex items-center rounded-full bg-gradient-to-r from-[#3EE7FF] to-[#4C7DFF] px-5 py-2 text-sm font-medium text-[#030712] btn-glow hover:scale-[1.03] transition-transform"
            >
              Get Started
            </a>
          </div>

          <button
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
            className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-xl glass-strong"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {open && (
          <div className="md:hidden mt-3 glass-strong rounded-2xl p-5 animate-hero-fade-up">
            <div className="flex flex-col gap-4">
              {NAV.map((n) => (
                <a
                  key={n}
                  href={`#${n.toLowerCase()}`}
                  onClick={() => setOpen(false)}
                  className="text-white/80 hover:text-white"
                >
                  {n}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="mt-2 inline-flex justify-center rounded-full bg-gradient-to-r from-[#3EE7FF] to-[#4C7DFF] px-5 py-2.5 text-sm font-medium text-[#030712]"
              >
                Get Started
              </a>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
