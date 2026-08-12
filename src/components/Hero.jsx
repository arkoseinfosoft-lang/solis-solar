import { motion } from "framer-motion";

const panelRows = 5;
const panelCols = 8;

export default function Hero() {
  const goTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-bone pt-28"
    >
      {/* ambient gradient wash */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-[560px] w-[560px] rounded-full bg-gradient-to-br from-gold-pale/70 via-gold-pale/20 to-transparent blur-3xl" />
      <div className="pointer-events-none absolute -left-32 bottom-0 h-96 w-96 rounded-full bg-forest/5 blur-3xl" />

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-16 px-6 md:px-10 lg:grid-cols-[1.05fr_0.95fr]">
        {/* copy */}
        <div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-6 font-mono text-xs uppercase tracking-[0.3em] text-gold-deep"
          >
            Residential &amp; Commercial Solar — India
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display text-[13vw] leading-[0.98] text-ink sm:text-6xl md:text-7xl lg:text-[5.2rem]"
          >
            Sunlight,
            <br />
            <span className="italic text-gold-deep">engineered</span>
            <br />
            for the estate.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="mt-8 max-w-md font-body text-lg leading-relaxed text-ink-soft"
          >
            Solis designs and installs solar systems that disappear into
            fine architecture — quiet, precise, and built to outlast the
            mortgage.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-10 flex flex-wrap items-center gap-5"
          >
            <button
              onClick={() => goTo("contact")}
              className="rounded-full bg-ink px-8 py-4 font-body text-[13px] uppercase tracking-[0.14em] text-white transition-transform hover:scale-[1.03] hover:bg-forest"
            >
              Book a Site Assessment
            </button>
            <button
              onClick={() => goTo("why")}
              className="font-body text-[13px] uppercase tracking-[0.14em] text-ink-soft underline decoration-gold-deep decoration-1 underline-offset-8 transition-colors hover:text-ink"
            >
              Why go solar
            </button>
          </motion.div>
        </div>

        {/* animated panel grid illustration */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3, ease: "easeOut" }}
          className="relative mx-auto aspect-[4/3] w-full max-w-md rotate-[-6deg] rounded-2xl border border-mist bg-white p-5 shadow-[0_30px_80px_-30px_rgba(20,21,15,0.25)]"
        >
          <div
            className="grid h-full w-full gap-[3px]"
            style={{ gridTemplateColumns: `repeat(${panelCols}, 1fr)`, gridTemplateRows: `repeat(${panelRows}, 1fr)` }}
          >
            {Array.from({ length: panelRows * panelCols }).map((_, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0.25 }}
                animate={{ opacity: [0.25, 0.9, 0.25] }}
                transition={{
                  duration: 3.2,
                  repeat: Infinity,
                  delay: (i % panelCols) * 0.09 + Math.floor(i / panelCols) * 0.05,
                  ease: "easeInOut",
                }}
                className="rounded-[3px] bg-gradient-to-br from-forest to-forest-soft"
              />
            ))}
          </div>
          <div className="absolute -bottom-5 -left-5 rounded-xl bg-ink px-5 py-4 text-white shadow-lg">
            <p className="font-mono text-2xl leading-none">7.4 kW</p>
            <p className="mt-1 font-body text-[11px] uppercase tracking-[0.14em] text-white/60">
              generated today
            </p>
          </div>
        </motion.div>
      </div>

      <motion.button
        onClick={() => goTo("why")}
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-ink-soft/60 md:flex"
        aria-label="Scroll down"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.2em]">Scroll</span>
        <span className="h-8 w-px bg-ink-soft/40" />
      </motion.button>
    </section>
  );
}
