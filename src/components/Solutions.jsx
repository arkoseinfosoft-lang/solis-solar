import { motion } from "framer-motion";
import Reveal from "./Reveal";
import { solutions } from "../data/content";

export default function Solutions() {
  const goToContact = () => {
    const el = document.getElementById("contact");
    if (el) {
      const navOffset = 76;
      const elementPosition = el.getBoundingClientRect().top + window.pageYOffset;
      window.scrollTo({
        top: Math.max(0, elementPosition - navOffset),
        behavior: "smooth",
      });
    }
  };

  return (
    <section id="solutions" className="relative bg-bone py-16 sm:py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <Reveal>
          <p className="font-mono text-xs uppercase tracking-[0.25em] text-gold-deep sm:tracking-[0.3em]">Solutions</p>
          <h2 className="mt-3 sm:mt-4 max-w-2xl font-display text-3xl leading-tight text-ink sm:text-4xl md:text-5xl">
            One system philosophy, sized to your roofline.
          </h2>
        </Reveal>

        <div className="mt-10 sm:mt-16 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {solutions.map((s, i) => (
            <Reveal key={s.name} delay={i * 0.1}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className="group flex h-full flex-col rounded-2xl border border-mist bg-white p-6 sm:p-8 shadow-[0_1px_0_0_theme(colors.mist)] transition-shadow hover:shadow-[0_30px_60px_-30px_rgba(20,21,15,0.2)]"
              >
                <p className="font-mono text-xs uppercase tracking-[0.2em] text-gold-deep">{s.kw}</p>
                <h3 className="mt-3 sm:mt-4 font-display text-2xl text-ink">{s.name}</h3>
                <p className="mt-3 sm:mt-4 flex-1 font-body text-sm sm:text-base leading-relaxed text-ink-soft">{s.description}</p>
                <ul className="mt-6 space-y-2.5 border-t border-mist pt-6">
                  {s.features.map((f) => (
                    <li key={f} className="flex items-center gap-3 font-body text-sm text-ink-soft">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
                      {f}
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={goToContact}
                  className="mt-6 sm:mt-8 self-start font-body text-[13px] uppercase tracking-[0.14em] text-ink underline decoration-gold-deep decoration-1 underline-offset-8 transition-colors group-hover:text-gold-deep cursor-pointer py-1"
                >
                  Enquire for this system
                </button>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
