export default function BrandStory() {
  return (
    <section className="bg-[var(--black)] py-24 md:py-36 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 items-center">
          {/* Left — text */}
          <div>
            <p className="text-[10px] tracking-[0.35em] uppercase text-[var(--gold)] mb-6">
              Our Philosophy
            </p>
            <h2 className="font-display text-4xl md:text-5xl text-[var(--beige)] font-normal leading-tight mb-8">
              Crafted for those<br />
              <span className="italic">who know the difference</span>
            </h2>
            <div className="w-16 h-px bg-[var(--gold)] mb-8" />
            <p className="text-[var(--muted)] text-sm leading-relaxed mb-6 font-light">
              INNE was born from a simple belief: your companion deserves the
              same care and intention you bring to your own wardrobe. Each piece
              is designed with the precision of haute couture — materials chosen
              for beauty and comfort, finishings inspected by hand.
            </p>
            <p className="text-[var(--muted)] text-sm leading-relaxed mb-10 font-light">
              Founded in Baku, our atelier draws from the rich tradition of
              Azerbaijani craftsmanship — refined for the modern, global pet owner.
            </p>
            <a
              href="/about"
              className="inline-block text-[11px] tracking-[0.25em] uppercase text-[var(--gold)] border-b border-[var(--gold)] pb-0.5 hover:text-[var(--gold-light)] hover:border-[var(--gold-light)] transition-colors"
            >
              Read Our Story
            </a>
          </div>

          {/* Right — decorative */}
          <div className="relative">
            {/* Outer frame */}
            <div className="border border-[var(--gold)] border-opacity-20 p-12 md:p-16">
              {/* Inner content */}
              <div className="border border-[var(--gold)] border-opacity-10 p-8 text-center">
                <span className="font-display text-[5rem] md:text-[7rem] text-[var(--beige)] opacity-5 font-normal tracking-widest leading-none">
                  INNE
                </span>
                <div className="mt-6 space-y-6">
                  {[
                    { number: "100%", label: "Handcrafted" },
                    { number: "12+", label: "Materials Sourced" },
                    { number: "∞", label: "Love" },
                  ].map((stat) => (
                    <div key={stat.label} className="flex items-center justify-between border-b border-[var(--gold)] border-opacity-10 pb-4">
                      <span className="font-display text-2xl text-[var(--gold)] font-normal">
                        {stat.number}
                      </span>
                      <span className="text-[10px] tracking-[0.2em] uppercase text-[var(--muted)]">
                        {stat.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Corner accents */}
            <div className="absolute top-0 left-0 w-6 h-6 border-t border-l border-[var(--gold)]" />
            <div className="absolute top-0 right-0 w-6 h-6 border-t border-r border-[var(--gold)]" />
            <div className="absolute bottom-0 left-0 w-6 h-6 border-b border-l border-[var(--gold)]" />
            <div className="absolute bottom-0 right-0 w-6 h-6 border-b border-r border-[var(--gold)]" />
          </div>
        </div>
      </div>
    </section>
  );
}
