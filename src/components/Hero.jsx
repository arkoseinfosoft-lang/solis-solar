import { motion } from "framer-motion";

const panelRows = 5;
const panelCols = 8;

export default function Hero() {
  const goTo = (id) => {
    const el = document.getElementById(id);
    if (el) {
      if (id === "home") {
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        const navOffset = 76;
        const elementPosition = el.getBoundingClientRect().top + window.pageYOffset;
        window.scrollTo({
          top: Math.max(0, elementPosition - navOffset),
          behavior: "smooth",
        });
      }
    }
  };

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-bone pt-28 pb-16 sm:pb-20 md:pt-36 md:pb-24"
    >
      {/* ambient gradient wash */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-[560px] w-[560px] rounded-full bg-gradient-to-br from-gold-pale/70 via-gold-pale/20 to-transparent blur-3xl" />
      <div className="pointer-events-none absolute -left-32 bottom-0 h-96 w-96 rounded-full bg-forest/5 blur-3xl" />

      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-6 sm:gap-16 md:px-10 lg:grid-cols-[1.05fr_0.95fr]">
        {/* copy */}
        <div>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-4 font-mono text-xs uppercase tracking-[0.25em] text-gold-deep sm:mb-6 sm:tracking-[0.3em]"
          >
            Residential &amp; Commercial Solar — India
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="font-display text-4xl leading-[1.08] text-ink sm:text-6xl md:text-7xl lg:text-[5.2rem]"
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
            className="mt-6 max-w-md font-body text-base leading-relaxed text-ink-soft sm:mt-8 sm:text-lg"
          >
            Solis designs and installs solar systems that disappear into
            fine architecture — quiet, precise, and built to outlast the
            mortgage.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-8 flex flex-col items-stretch gap-4 sm:mt-10 sm:flex-row sm:items-center sm:gap-5"
          >
            <button
              type="button"
              onClick={() => goTo("contact")}
              className="flex items-center justify-center rounded-full bg-ink px-8 py-4 font-body text-[13px] uppercase tracking-[0.14em] text-white shadow-sm transition-transform hover:scale-[1.03] hover:bg-forest active:scale-[0.98] cursor-pointer"
            >
              Book a Site Assessment
            </button>
            <button
              type="button"
              onClick={() => goTo("why")}
              className="text-center font-body text-[13px] uppercase tracking-[0.14em] text-ink-soft underline decoration-gold-deep decoration-1 underline-offset-8 transition-colors hover:text-ink cursor-pointer py-2"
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
          className="relative mx-auto aspect-[4/3] w-full max-w-md rounded-2xl border border-mist bg-white p-4 shadow-[0_30px_80px_-30px_rgba(20,21,15,0.25)] sm:rotate-[-6deg] sm:p-5"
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
          <div className="absolute bottom-3 left-3 rounded-xl bg-ink px-4 py-3 text-white shadow-lg sm:-bottom-5 sm:-left-5 sm:px-5 sm:py-4">
            <p className="font-mono text-xl leading-none sm:text-2xl">7.4 kW</p>
            <p className="mt-1 font-body text-[10px] uppercase tracking-[0.14em] text-white/60 sm:text-[11px]">
              generated today
            </p>
          </div>
        </motion.div>
      </div>

      <motion.button
        type="button"
        onClick={() => goTo("why")}
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-ink-soft/60 cursor-pointer md:flex"
        aria-label="Scroll down"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.2em]">Scroll</span>
        <span className="h-8 w-px bg-ink-soft/40" />
      </motion.button>
    </section>
  );
}
