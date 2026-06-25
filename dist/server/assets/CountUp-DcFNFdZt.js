import { jsxs } from "react/jsx-runtime";
import { useRef, useState, useEffect } from "react";
import { useInView } from "motion/react";
function CountUp({
  to,
  duration = 2e3,
  prefix = "",
  suffix = "",
  decimals = 0,
  separator = false
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!inView) return;
    let raf = 0;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(to * eased);
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, duration]);
  const formatted = (() => {
    const fixed = value.toFixed(decimals);
    if (!separator) return fixed;
    const [int, dec] = fixed.split(".");
    const withSep = int.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    return dec ? `${withSep}.${dec}` : withSep;
  })();
  return /* @__PURE__ */ jsxs("span", { ref, children: [
    prefix,
    formatted,
    suffix
  ] });
}
export {
  CountUp as C
};
