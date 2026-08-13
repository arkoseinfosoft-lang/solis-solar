import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { nav } from "../data/content";
import { useScrollSpy } from "../hooks/useScrollSpy";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useScrollSpy(nav.map((n) => n.id));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when mobile menu is open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  // Close menu on resize to desktop or on Escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    const handleResize = () => {
      if (window.innerWidth >= 768) setOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const goTo = (id) => {
    setOpen(false);

    // Give the state update a tick so menu collapse does not interrupt scroll calculation
    setTimeout(() => {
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
    }, 60);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "bg-white/95 backdrop-blur-md shadow-[0_1px_0_0_theme(colors.mist)]"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4 md:px-10 md:py-5">
        <button
          type="button"
          onClick={() => goTo("home")}
          className="font-display text-xl tracking-[0.14em] text-ink cursor-pointer focus:outline-none"
        >
          SOLIS<span className="text-gold">.</span>
        </button>

        <ul className="hidden items-center gap-10 md:flex">
          {nav.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => goTo(item.id)}
                className={`relative py-1 font-body text-[13px] uppercase tracking-[0.16em] transition-colors cursor-pointer focus:outline-none ${
                  active === item.id ? "text-ink font-medium" : "text-ink-soft/70 hover:text-ink"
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
          type="button"
          onClick={() => goTo("contact")}
          className="hidden rounded-full border border-ink px-6 py-2.5 font-body text-[13px] uppercase tracking-[0.14em] text-ink transition-colors hover:bg-ink hover:text-white md:inline-block cursor-pointer focus:outline-none"
        >
          Get Quote
        </button>

        {/* Mobile Hamburger Button */}
        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className="flex h-11 w-11 items-center justify-center rounded-lg -mr-2 text-ink transition-colors hover:bg-mist/40 active:bg-mist/60 focus:outline-none md:hidden cursor-pointer"
        >
          <div className="flex h-5 w-6 flex-col justify-between">
            <span
              className={`h-0.5 w-6 rounded-full bg-ink transition-all duration-300 ease-in-out ${
                open ? "translate-y-2 rotate-45" : ""
              }`}
            />
            <span
              className={`h-0.5 w-6 rounded-full bg-ink transition-all duration-200 ease-in-out ${
                open ? "opacity-0 scale-x-0" : "opacity-100"
              }`}
            />
            <span
              className={`h-0.5 w-6 rounded-full bg-ink transition-all duration-300 ease-in-out ${
                open ? "-translate-y-2.5 -rotate-45" : ""
              }`}
            />
          </div>
        </button>
      </nav>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25, ease: "easeInOut" }}
            className="overflow-hidden border-t border-mist bg-white/98 shadow-xl backdrop-blur-lg md:hidden"
          >
            <ul className="flex flex-col px-6 py-4 space-y-1">
              {nav.map((item) => {
                const isActive = active === item.id;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      onClick={() => goTo(item.id)}
                      className={`flex w-full items-center justify-between py-3.5 px-3 rounded-lg font-body text-sm uppercase tracking-[0.14em] transition-all active:bg-bone cursor-pointer ${
                        isActive
                          ? "bg-bone font-medium text-ink"
                          : "text-ink-soft/80 hover:bg-bone hover:text-ink"
                      }`}
                    >
                      <span>{item.label}</span>
                      {isActive && (
                        <span className="h-1.5 w-1.5 rounded-full bg-gold-deep" />
                      )}
                    </button>
                  </li>
                );
              })}
              <li className="pt-3 pb-2">
                <button
                  type="button"
                  onClick={() => goTo("contact")}
                  className="flex w-full items-center justify-center rounded-full bg-ink py-3.5 px-6 font-body text-xs font-semibold uppercase tracking-[0.16em] text-white shadow-sm transition-all hover:bg-forest active:scale-[0.98] cursor-pointer"
                >
                  Book a Site Assessment
                </button>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
