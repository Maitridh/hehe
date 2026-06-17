import { useState } from "react";
import { Mail, MapPin, Phone, Send, Github, Twitter, Linkedin } from "lucide-react";

export default function Contact() {
  const [sent, setSent] = useState(false);

  return (
    <section id="contact" data-reveal className="relative py-28 sm:py-36 overflow-hidden">
      <div className="absolute inset-0 bg-[#030712]" />
      <div className="absolute inset-0 radial-cyan opacity-40" />
      <div className="absolute inset-0 bg-grid opacity-20" />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12 grid lg:grid-cols-2 gap-12">
        <div>
          <span className="text-xs uppercase tracking-[0.3em] text-[#3EE7FF]">
            Contact
          </span>
          <h2 className="mt-4 text-4xl sm:text-5xl md:text-6xl font-light text-white leading-tight">
            Let's <span className="font-playfair italic">build</span> the next
            era of earth science.
          </h2>
          <p className="mt-5 text-secondary-muted text-lg max-w-md">
            Reach the Lithos team to discuss research partnerships, pilots, or
            access to the Lithos platform.
          </p>

          <div className="mt-10 space-y-5">
            {[
              { icon: Mail, label: "research@lithos.lab" },
              { icon: Phone, label: "+1 (415) 555-0142" },
              { icon: MapPin, label: "Pier 27 · San Francisco · CA" },
            ].map((c) => (
              <div key={c.label} className="flex items-center gap-4">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl glass">
                  <c.icon className="h-4.5 w-4.5 text-[#3EE7FF]" />
                </div>
                <span className="text-white/85">{c.label}</span>
              </div>
            ))}
          </div>

          <div className="mt-10 flex gap-3">
            {[Twitter, Linkedin, Github].map((I, i) => (
              <a
                key={i}
                href="#"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl glass hover:bg-white/15 transition-colors"
              >
                <I className="h-4 w-4 text-white/80" />
              </a>
            ))}
          </div>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            setSent(true);
            setTimeout(() => setSent(false), 3500);
          }}
          className="glass-strong rounded-3xl p-7 sm:p-9"
        >
          <div className="space-y-5">
            <div>
              <label className="text-xs uppercase tracking-[0.25em] text-white/55">
                Name
              </label>
              <input
                required
                type="text"
                placeholder="Dr. Ada Lithos"
                className="mt-2 w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-white placeholder-white/35 focus:outline-none focus:border-[#3EE7FF]/60 focus:bg-white/10 transition"
              />
            </div>
            <div>
              <label className="text-xs uppercase tracking-[0.25em] text-white/55">
                Email
              </label>
              <input
                required
                type="email"
                placeholder="ada@institute.org"
                className="mt-2 w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-white placeholder-white/35 focus:outline-none focus:border-[#3EE7FF]/60 focus:bg-white/10 transition"
              />
            </div>
            <div>
              <label className="text-xs uppercase tracking-[0.25em] text-white/55">
                Message
              </label>
              <textarea
                required
                rows={5}
                placeholder="Tell us about your research…"
                className="mt-2 w-full rounded-xl bg-white/5 border border-white/10 px-4 py-3 text-white placeholder-white/35 focus:outline-none focus:border-[#3EE7FF]/60 focus:bg-white/10 transition resize-none"
              />
            </div>

            <button
              type="submit"
              className="group w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#3EE7FF] to-[#4C7DFF] px-6 py-3.5 text-sm font-medium text-[#030712] btn-glow hover:scale-[1.01] transition-transform"
            >
              {sent ? "Message sent" : "Send message"}
              <Send className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
