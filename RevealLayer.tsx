import { SPOTLIGHT_R } from "@/hooks/useCursorSpotlight";

export default function RevealLayer({
  image,
  x,
  y,
}: {
  image: string;
  x: number;
  y: number;
}) {
  const mask = `radial-gradient(circle ${SPOTLIGHT_R}px at ${x}px ${y}px,
      rgba(255,255,255,1) 0%,
      rgba(255,255,255,1) 40%,
      rgba(255,255,255,0.75) 60%,
      rgba(255,255,255,0.4) 75%,
      rgba(255,255,255,0.12) 88%,
      rgba(255,255,255,0) 100%)`;

  return (
    <div
      className="absolute inset-0 z-30 pointer-events-none"
      style={{
        maskImage: mask,
        WebkitMaskImage: mask,
        maskRepeat: "no-repeat",
        WebkitMaskRepeat: "no-repeat",
      }}
      aria-hidden
    >
      <img
        src={image}
        alt=""
        className="h-full w-full object-cover animate-hero-zoom"
        draggable={false}
      />
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(circle ${SPOTLIGHT_R}px at ${x}px ${y}px, rgba(62,231,255,0.20), transparent 70%)`,
          mixBlendMode: "screen",
        }}
      />
    </div>
  );
}
