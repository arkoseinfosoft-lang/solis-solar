import { nav } from "../data/content";

export default function Footer() {
  const goTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  return (
    <footer className="bg-ink py-16 text-white/70">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="flex flex-col gap-12 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="font-display text-2xl tracking-[0.14em] text-white">
              SOLIS<span className="text-gold">.</span>
            </p>
            <p className="mt-4 max-w-xs font-body text-sm leading-relaxed">
              Solar systems engineered for fine architecture. Residential,
              estate and commercial installations across India.
            </p>
          </div>

          <div className="flex flex-wrap gap-12">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/40">Navigate</p>
              <ul className="mt-4 space-y-2">
                {nav.map((n) => (
                  <li key={n.id}>
                    <button onClick={() => goTo(n.id)} className="font-body text-sm hover:text-white">
                      {n.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/40">Contact</p>
              <ul className="mt-4 space-y-2 font-body text-sm">
                <li>hello@solissolar.example</li>
                <li>+91 00000 00000</li>
                <li>Kanpur, Uttar Pradesh</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-4 border-t border-white/10 pt-8 font-body text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Solis Solar. All rights reserved.</p>
          <p>Placeholder brand — replace copy, contact details and Razorpay keys before going live.</p>
        </div>
      </div>
    </footer>
  );
}
