import { nav } from "../data/content";

export default function Footer() {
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
    <footer className="bg-ink py-12 sm:py-16 text-white/70">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div>
            <button
              type="button"
              onClick={() => goTo("home")}
              className="font-display text-2xl tracking-[0.14em] text-white cursor-pointer focus:outline-none"
            >
              SOLIS<span className="text-gold">.</span>
            </button>
            <p className="mt-3 sm:mt-4 max-w-xs font-body text-sm leading-relaxed text-white/70">
              Solar systems engineered for fine architecture. Residential,
              estate and commercial installations across India.
            </p>
          </div>

          <div className="flex flex-wrap gap-10 sm:gap-12">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/40">Navigate</p>
              <ul className="mt-3 sm:mt-4 space-y-1.5 sm:space-y-2">
                {nav.map((n) => (
                  <li key={n.id}>
                    <button
                      type="button"
                      onClick={() => goTo(n.id)}
                      className="py-1 font-body text-sm text-white/70 transition-colors hover:text-white cursor-pointer"
                    >
                      {n.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/40">Contact</p>
              <ul className="mt-3 sm:mt-4 space-y-1.5 sm:space-y-2 font-body text-sm text-white/70">
                <li>hello@solissolar.example</li>
                <li>+91 00000 00000</li>
                <li>Kanpur, Uttar Pradesh</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 sm:mt-16 flex flex-col gap-3 border-t border-white/10 pt-6 sm:pt-8 font-body text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Solis Solar. All rights reserved.</p>
          <p>Placeholder brand — replace copy, contact details and Razorpay keys before going live.</p>
        </div>
      </div>
    </footer>
  );
}
