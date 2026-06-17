import { createFileRoute } from "@tanstack/react-router";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero/Hero";
import Features from "@/components/Features";
import Services from "@/components/Services";
import Research from "@/components/Research";
import Trust from "@/components/Trust";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Lithos — Biotechnology & Earth Intelligence" },
      {
        name: "description",
        content:
          "Lithos is a biotechnology and scientific research lab where geological intelligence meets synthetic biology and deep-time simulation.",
      },
      { property: "og:title", content: "Lithos — Biotechnology & Earth Intelligence" },
      {
        property: "og:description",
        content:
          "Where geological intelligence meets biotechnology and advanced scientific discovery.",
      },
    ],
  }),
  component: Home,
});

function Home() {
  useScrollReveal();
  return (
    <main className="bg-[#030712] text-white">
      <Navbar />
      <Hero />
      <Features />
      <Services />
      <Research />
      <Trust />
      <Contact />
      <Footer />
    </main>
  );
}
