import { jsx } from "react/jsx-runtime";
import { motion } from "motion/react";
const variants = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 }
};
function Reveal({
  children,
  delay = 0,
  className,
  as = "div"
}) {
  const MotionTag = motion[as];
  return /* @__PURE__ */ jsx(
    MotionTag,
    {
      className,
      variants,
      initial: "hidden",
      whileInView: "visible",
      viewport: { once: true, amount: 0.2 },
      transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1], delay },
      children
    }
  );
}
export {
  Reveal as R
};
