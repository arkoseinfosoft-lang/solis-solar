import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { nav } from "../data/content";
import { useScrollSpy } from "../hooks/useScrollSpy";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useScrollSpy(nav.map((n) => n.id));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const goTo = (id) => {
    setOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-white/85 backdrop-blur-md shadow-[0_1px_0_0_theme(colors.mist)]" : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-10">
        <button
          onClick={() => goTo("home")}
          className="font-display text-xl tracking-[0.14em] text-ink"
        >
          SOLIS<span className="text-gold">.</span>
        </button>

        <ul className="hidden items-center gap-10 md:flex">
          {nav.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => goTo(item.id)}
                className={`relative py-1 font-body text-[13px] uppercase tracking-[0.16em] transition-colors ${
                  active === item.id ? "text-ink" : "text-ink-soft/60 hover:text-ink"
                }`}
              >
                {item.label}
                {active === item.id && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute -bottom-1 left-0 right-0 h-px bg-gold-deep"
                  />
                )}
              </button>
            </li>
          ))}
        </ul>

        <button
          onClick={() => goTo("contact")}
          className="hidden rounded-full border border-ink px-6 py-2.5 font-body text-[13px] uppercase tracking-[0.14em] text-ink transition-colors hover:bg-ink hover:text-white md:inline-block"
        >
          Get Quote
        </button>

        <button
          aria-label="Toggle menu"
          onClick={() => setOpen((o) => !o)}
          className="flex h-9 w-9 flex-col items-center justify-center gap-1.5 md:hidden"
        >
          <span className={`h-px w-6 bg-ink transition-transform ${open ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`h-px w-6 bg-ink transition-opacity ${open ? "opacity-0" : ""}`} />
          <span className={`h-px w-6 bg-ink transition-transform ${open ? "-translate-y-2 -rotate-45" : ""}`} />
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className="overflow-hidden bg-white/95 backdrop-blur-md md:hidden"
          >
            {nav.map((item) => (
              <li key={item.id} className="border-t border-mist">
                <button
                  onClick={() => goTo(item.id)}
                  className={`w-full px-6 py-4 text-left font-body text-sm uppercase tracking-[0.14em] ${
                    active === item.id ? "text-ink" : "text-ink-soft/70"
                  }`}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
}
