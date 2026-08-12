import Reveal from "./Reveal";
import Counter from "./Counter";
import { stats, benefits } from "../data/content";

export default function WhySolar() {
  return (
    <section id="why" className="relative bg-white py-28 md:py-36">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-gold-deep">Why Solar</p>
          <h2 className="mt-4 max-w-2xl font-display text-4xl leading-tight text-ink md:text-5xl">
            The most valuable renovation you'll never have to repaint.
          </h2>
        </Reveal>

        {/* stats strip */}
        <div className="mt-16 grid grid-cols-2 gap-8 border-y border-mist py-10 md:grid-cols-4 md:gap-4">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08}>
              <div className="text-3xl text-ink md:text-4xl">
                <Counter value={s.value} suffix={s.suffix} />
              </div>
              <p className="mt-2 font-body text-xs uppercase tracking-[0.14em] text-ink-soft/70">
                {s.label}
              </p>
            </Reveal>
          ))}
        </div>

        {/* benefits */}
        <div className="mt-20 grid grid-cols-1 gap-x-10 gap-y-14 md:grid-cols-2">
          {benefits.map((b, i) => (
            <Reveal key={b.title} delay={i * 0.06} className="flex gap-6">
              <span className="font-mono text-sm text-gold-deep">0{i + 1}</span>
              <div>
                <h3 className="font-display text-2xl text-ink">{b.title}</h3>
                <p className="mt-3 max-w-sm font-body leading-relaxed text-ink-soft">{b.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
