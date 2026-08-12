import { useEffect, useRef } from "react";
import { motion, useInView, useMotionValue, useSpring } from "framer-motion";

export default function Counter({ value, suffix = "", duration = 1.6 }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const motionVal = useMotionValue(0);
  const spring = useSpring(motionVal, { duration: duration * 1000, bounce: 0 });

  useEffect(() => {
    if (inView) motionVal.set(value);
  }, [inView, value, motionVal]);

  const display = useRef(0);
  const spanRef = useRef(null);

  useEffect(() => {
    const unsub = spring.on("change", (v) => {
      display.current = Math.round(v);
      if (spanRef.current) spanRef.current.textContent = display.current.toLocaleString("en-IN");
    });
    return unsub;
  }, [spring]);

  return (
    <span ref={ref} className="font-mono">
      <span ref={spanRef}>0</span>
      {suffix}
    </span>
  );
}
