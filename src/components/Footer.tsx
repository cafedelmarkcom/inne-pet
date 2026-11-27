import Link from "next/link";

const links = {
  Shop: ["Collections", "New Arrivals", "Collars & Leads", "Apparel", "Accessories"],
  Atelier: ["Our Story", "Craftsmanship", "Materials", "Care Guide"],
  Support: ["Sizing Guide", "Shipping", "Returns", "Contact"],
};

export default function Footer() {
  return (
    <footer className="bg-[var(--black)] border-t border-[var(--border)]">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <span className="font-display text-2xl tracking-[0.5em] text-[var(--beige)] font-normal pr-[0.5em]">
              INNE
            </span>
            <p className="text-[9px] tracking-[0.25em] uppercase text-[var(--gold)] mt-2 mb-6">
              Pet Atelier
            </p>
            <p className="text-xs text-[var(--muted)] leading-relaxed font-light">
              Luxury fashion for the discerning pet. Designed and crafted in Baku, Azerbaijan.
            </p>
          </div>

          {/* Links */}
          {Object.entries(links).map(([category, items]) => (
            <div key={category}>
              <h4 className="text-[10px] tracking-[0.2em] uppercase text-[var(--beige)] mb-5 font-medium">
                {category}
              </h4>
              <ul className="space-y-3">
                {items.map((item) => (
                  <li key={item}>
                    <Link
                      href={`/${item.toLowerCase().replace(/\s+/g, "-")}`}
                      className="text-xs text-[var(--muted)] hover:text-[var(--gold)] transition-colors font-light"
                    >
                      {item}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-[var(--border)] px-6 md:px-12 py-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[9px] tracking-wider uppercase text-[var(--muted)]">
            © {new Date().getFullYear()} INNE. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {["Privacy", "Terms", "Cookies"].map((item) => (
              <Link
                key={item}
                href={`/${item.toLowerCase()}`}
                className="text-[9px] tracking-wider uppercase text-[var(--muted)] hover:text-[var(--gold)] transition-colors"
              >
                {item}
              </Link>
            ))}
          </div>
          <p className="text-[9px] tracking-wider uppercase text-[var(--muted)]">
            Baku, Azerbaijan
          </p>
        </div>
      </div>
    </footer>
  );
}
