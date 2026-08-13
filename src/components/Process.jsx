import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Reveal from "./Reveal";
import { process } from "../data/content";

export default function Process() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.4"] });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="process" ref={ref} className="relative bg-white py-16 sm:py-24 md:py-36">
      <div className="mx-auto max-w-5xl px-6 md:px-10">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-gold-deep sm:tracking-[0.3em]">Process</p>
          <h2 className="mt-3 sm:mt-4 max-w-2xl font-display text-3xl leading-tight text-ink sm:text-4xl md:text-5xl">
            From first call to switched on, in five steps.
          </h2>
        </Reveal>

        <div className="relative mt-12 sm:mt-20 pl-10 md:pl-14">
          <div className="absolute left-0 top-2 h-[calc(100%-2rem)] w-px bg-mist" />
          <motion.div
            style={{ height: lineHeight }}
            className="absolute left-0 top-2 w-px bg-gradient-to-b from-gold to-gold-deep"
          />

          {process.map((p, i) => (
            <Reveal key={p.step} delay={i * 0.05} className="relative mb-12 sm:mb-16 last:mb-0">
              <span className="absolute -left-10 md:-left-14 top-0.5 flex h-7 w-7 -translate-x-1/2 items-center justify-center rounded-full border border-gold-deep bg-white font-mono text-[11px] font-semibold text-gold-deep shadow-xs">
                {p.step}
              </span>
              <h3 className="font-display text-xl sm:text-2xl text-ink">{p.title}</h3>
              <p className="mt-2 max-w-xl font-body text-sm sm:text-base leading-relaxed text-ink-soft">{p.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
