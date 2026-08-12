import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Reveal from "./Reveal";
import { process } from "../data/content";

export default function Process() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.8", "end 0.4"] });
  const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="process" ref={ref} className="relative bg-white py-28 md:py-36">
      <div className="mx-auto max-w-5xl px-6 md:px-10">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-gold-deep">Process</p>
          <h2 className="mt-4 max-w-2xl font-display text-4xl leading-tight text-ink md:text-5xl">
            From first call to switched on, in five steps.
          </h2>
        </Reveal>

        <div className="relative mt-20 pl-10 md:pl-14">
          <div className="absolute left-0 top-2 h-[calc(100%-2rem)] w-px bg-mist md:left-1" />
          <motion.div
            style={{ height: lineHeight }}
            className="absolute left-0 top-2 w-px bg-gradient-to-b from-gold to-gold-deep md:left-1"
          />

          {process.map((p, i) => (
            <Reveal key={p.step} delay={i * 0.05} className="relative mb-16 last:mb-0">
              <span className="absolute -left-10 top-0 flex h-6 w-6 -translate-x-1/2 items-center justify-center rounded-full border border-gold-deep bg-white font-mono text-[10px] text-gold-deep md:-left-14">
                {p.step}
              </span>
              <h3 className="font-display text-2xl text-ink">{p.title}</h3>
              <p className="mt-2 max-w-xl font-body leading-relaxed text-ink-soft">{p.body}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
