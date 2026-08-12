import Reveal from "./Reveal";
import { testimonials } from "../data/content";

export default function Testimonials() {
  return (
    <section className="relative bg-forest py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.3em] text-gold-pale">Client voices</p>
        </Reveal>
        <div className="mt-10 grid grid-cols-1 gap-10 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.08}>
              <blockquote className="flex h-full flex-col justify-between rounded-2xl border border-white/10 bg-white/[0.04] p-8">
                <p className="font-display text-xl italic leading-relaxed text-white/90">
                  "{t.quote}"
                </p>
                <footer className="mt-8 font-body text-sm text-white/60">
                  <span className="text-white">{t.name}</span> — {t.role}
                </footer>
              </blockquote>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
