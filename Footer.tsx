import { Hexagon } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-[#030712]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 py-14">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5">
              <span className="relative inline-flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-[#3EE7FF]/30 to-[#4C7DFF]/30 border border-white/15">
                <Hexagon className="h-5 w-5 text-[#3EE7FF]" strokeWidth={1.5} />
              </span>
              <span className="font-playfair italic text-2xl text-white">
                Lithos
              </span>
            </div>
            <p className="mt-4 max-w-md text-sm text-secondary-muted">
              A biotechnology and scientific research lab decoding the planet's
              layered intelligence.
            </p>
          </div>

          {[
            { t: "Research", links: ["Geomapping", "Bio Systems", "Deep Time"] },
            { t: "Company", links: ["Labs", "Publications", "Careers", "Contact"] },
          ].map((c) => (
            <div key={c.t}>
              <div className="text-xs uppercase tracking-[0.3em] text-[#3EE7FF]">
                {c.t}
              </div>
              <ul className="mt-4 space-y-2">
                {c.links.map((l) => (
                  <li key={l}>
                    <a
                      href="#"
                      className="text-sm text-white/70 hover:text-white"
                    >
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10 pt-6">
          <p className="text-xs text-white/50">
            © {new Date().getFullYear()} Lithos Research Lab. All rights reserved.
          </p>
          <p className="text-xs text-white/50">
            Crafted in the deep field · v2026.06
          </p>
        </div>
      </div>
    </footer>
  );
}
