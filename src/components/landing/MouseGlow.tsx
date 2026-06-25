import { useEffect, useState } from "react";

/** Soft radial glow that follows the cursor for an ambient, modern feel. */
export function MouseGlow() {
  const [pos, setPos] = useState({ x: -500, y: -500 });
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const move = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      setVisible(true);
    };
    const leave = () => setVisible(false);
    window.addEventListener("pointermove", move);
    window.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerleave", leave);
    };
  }, []);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed z-[1] hidden h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-0 blur-[90px] transition-opacity duration-500 md:block"
      style={{
        left: pos.x,
        top: pos.y,
        opacity: visible ? 0.5 : 0,
        background:
          "radial-gradient(circle, color-mix(in oklab, var(--color-gold) 55%, transparent), transparent 65%)",
      }}
    />
  );
}
