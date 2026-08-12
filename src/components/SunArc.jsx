import { useScroll, useTransform, motion } from "framer-motion";

// The signature element of the page: a sun that rises with the hero,
// arcs across "Why Solar" and "Solutions", and sets by the footer —
// a literal, physical metaphor for a day of solar generation mapped
// onto the scroll position of the single page.
export default function SunArc() {
  const { scrollYProgress } = useScroll();

  const top = useTransform(scrollYProgress, [0, 1], ["4%", "94%"]);
  const sway = useTransform(scrollYProgress, (v) => Math.sin(v * Math.PI * 4.2) * 18);
  const glow = useTransform(scrollYProgress, [0, 0.08, 0.5, 0.92, 1], [0, 1, 1, 1, 0.4]);
  const trackFill = useTransform(scrollYProgress, [0, 1], ["4%", "94%"]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed right-3 top-0 z-40 hidden h-screen w-16 md:right-6 md:block lg:right-10"
    >
      {/* full track */}
      <div className="absolute left-1/2 top-[4%] h-[90%] w-px -translate-x-1/2 bg-mist" />
      {/* travelled track */}
      <motion.div
        className="absolute left-1/2 top-[4%] w-px -translate-x-1/2 bg-gradient-to-b from-gold to-gold-deep"
        style={{ height: trackFill }}
      />
      {/* the sun */}
      <motion.div
        className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{ top, x: sway }}
      >
        <motion.div
          style={{ opacity: glow }}
          className="relative flex h-4 w-4 items-center justify-center"
        >
          <span className="absolute h-10 w-10 rounded-full bg-gold/20 blur-lg" />
          <span className="absolute h-6 w-6 rounded-full bg-gold/40 blur-md" />
          <span className="relative h-3 w-3 rounded-full bg-gradient-to-br from-gold-pale to-gold shadow-[0_0_12px_2px_rgba(198,161,91,0.65)]" />
        </motion.div>
      </motion.div>
    </div>
  );
}
