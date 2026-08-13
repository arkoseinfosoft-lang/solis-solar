import Reveal from "./Reveal";
import Counter from "./Counter";
import { stats, benefits } from "../data/content";

export default function WhySolar() {
  return (
    <section id="why" className="relative bg-white py-16 sm:py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-gold-deep sm:tracking-[0.3em]">Why Solar</p>
          <h2 className="mt-3 sm:mt-4 max-w-2xl font-display text-3xl leading-tight text-ink sm:text-4xl md:text-5xl">
            The most valuable renovation you'll never have to repaint.
          </h2>
        </Reveal>

        {/* stats strip */}
        <div className="mt-10 sm:mt-16 grid grid-cols-2 gap-6 sm:gap-8 border-y border-mist py-8 sm:py-10 md:grid-cols-4 md:gap-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08}>
              <div className="text-2xl sm:text-3xl md:text-4xl text-ink font-mono">
                <Counter value={s.value} suffix={s.suffix} />
              </div>
              <p className="mt-2 font-body text-xs uppercase tracking-[0.12em] sm:tracking-[0.14em] text-ink-soft/70">
                {s.label}
              </p>
            </Reveal>
          ))}
        </div>

        {/* benefits */}
        <div className="mt-12 sm:mt-20 grid grid-cols-1 gap-x-10 gap-y-10 sm:gap-y-14 md:grid-cols-2">
          {benefits.map((b, i) => (
            <Reveal key={b.title} delay={i * 0.06} className="flex gap-4 sm:gap-6">
              <span className="font-mono text-sm text-gold-deep">0{i + 1}</span>
              <div>
                <h3 className="font-display text-xl sm:text-2xl text-ink">{b.title}</h3>
                <p className="mt-2 sm:mt-3 max-w-sm font-body text-sm sm:text-base leading-relaxed text-ink-soft">{b.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
