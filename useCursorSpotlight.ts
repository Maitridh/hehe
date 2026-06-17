import { useEffect, useRef, useState } from "react";

export const SPOTLIGHT_R = 260;

export function useCursorSpotlight(targetRef: React.RefObject<HTMLElement | null>) {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const mouse = useRef({ x: 0, y: 0 });
  const smooth = useRef({ x: 0, y: 0 });
  const raf = useRef<number | null>(null);
  const isTouch = useRef(false);
  const t = useRef(0);

  useEffect(() => {
    const el = targetRef.current;
    if (!el) return;

    isTouch.current =
      typeof window !== "undefined" &&
      (window.matchMedia?.("(hover: none)").matches ?? false);

    const rect = () => el.getBoundingClientRect();

    const init = () => {
      const r = rect();
      mouse.current = { x: r.width / 2, y: r.height / 2 };
      smooth.current = { ...mouse.current };
    };
    init();

    const onMove = (e: PointerEvent) => {
      if (isTouch.current) return;
      const r = rect();
      mouse.current = { x: e.clientX - r.left, y: e.clientY - r.top };
    };

    el.addEventListener("pointermove", onMove);

    const tick = () => {
      if (isTouch.current) {
        const r = rect();
        t.current += 0.008;
        mouse.current = {
          x: r.width / 2 + Math.cos(t.current) * r.width * 0.28,
          y: r.height / 2 + Math.sin(t.current * 1.3) * r.height * 0.25,
        };
      }
      smooth.current.x += (mouse.current.x - smooth.current.x) * 0.1;
      smooth.current.y += (mouse.current.y - smooth.current.y) * 0.1;
      setPos({ x: smooth.current.x, y: smooth.current.y });
      raf.current = requestAnimationFrame(tick);
    };
    raf.current = requestAnimationFrame(tick);

    const onResize = () => init();
    window.addEventListener("resize", onResize);

    return () => {
      el.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", onResize);
      if (raf.current) cancelAnimationFrame(raf.current);
    };
  }, [targetRef]);

  return pos;
}
