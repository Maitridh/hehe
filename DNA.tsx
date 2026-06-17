export default function DNA({ className = "" }: { className?: string }) {
  const points = Array.from({ length: 28 });
  return (
    <div
      className={`pointer-events-none absolute animate-spin-slow opacity-[0.18] ${className}`}
      style={{ width: 360, height: 360 }}
      aria-hidden
    >
      <svg viewBox="0 0 200 200" className="h-full w-full">
        <defs>
          <linearGradient id="dnaG" x1="0" x2="1">
            <stop offset="0%" stopColor="#3EE7FF" />
            <stop offset="100%" stopColor="#4C7DFF" />
          </linearGradient>
        </defs>
        {points.map((_, i) => {
          const t = (i / points.length) * Math.PI * 4;
          const y = (i / points.length) * 200;
          const x1 = 100 + Math.cos(t) * 40;
          const x2 = 100 - Math.cos(t) * 40;
          return (
            <g key={i}>
              <line
                x1={x1}
                y1={y}
                x2={x2}
                y2={y}
                stroke="url(#dnaG)"
                strokeWidth="0.6"
                opacity="0.6"
              />
              <circle cx={x1} cy={y} r="1.6" fill="#3EE7FF" />
              <circle cx={x2} cy={y} r="1.6" fill="#4C7DFF" />
            </g>
          );
        })}
      </svg>
    </div>
  );
}
