import Link from "next/link";
import Image from "next/image";

const collections = [
  {
    id: 1,
    name: "The Noir Edit",
    category: "Outerwear",
    items: "12 pieces",
    bg: "#0A0A0A",
    textColor: "#F5EFE6",
    accent: "#C9A84C",
    description: "Matte black silhouettes for the après-dark hour.",
    image: "/images/collection-dogs.jpg",
  },
  {
    id: 2,
    name: "Champagne & Cream",
    category: "Accessories",
    items: "8 pieces",
    bg: "#F5EFE6",
    textColor: "#0A0A0A",
    accent: "#C9A84C",
    description: "Soft tones, gold hardware. Effortless luxury.",
    image: "/images/collection-cats.jpg",
  },
  {
    id: 3,
    name: "Gold Standard",
    category: "Collars & Leads",
    items: "6 pieces",
    bg: "#C9A84C",
    textColor: "#0A0A0A",
    accent: "#0A0A0A",
    description: "Hand-stitched leather. 24k gold plated fittings.",
    image: "/images/collection-dogs.jpg",
  },
];

export default function Collections() {
  return (
    <section className="bg-[var(--beige)] py-24 md:py-36">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section header */}
        <div className="flex items-end justify-between mb-16">
          <div>
            <p className="text-[10px] tracking-[0.35em] uppercase text-[var(--gold)] mb-4">
              Current Season
            </p>
            <h2 className="font-display text-4xl md:text-5xl text-[var(--black)] font-normal">
              Collections
            </h2>
          </div>
          <Link
            href="/collections"
            className="hidden md:inline-block text-[11px] tracking-[0.2em] uppercase border-b border-[var(--black)] pb-0.5 hover:border-[var(--gold)] hover:text-[var(--gold)] transition-colors"
          >
            View All
          </Link>
        </div>

        {/* Collection grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {collections.map((col) => (
            <Link
              key={col.id}
              href={`/collections/${col.id}`}
              className="group relative overflow-hidden aspect-[3/4] flex flex-col justify-between cursor-pointer"
              style={{ backgroundColor: col.bg }}
            >
              {/* Background image */}
              <Image
                src={col.image}
                alt={col.name}
                fill
                className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                sizes="(max-width: 768px) 100vw, 33vw"
              />

              {/* Dark overlay */}
              <div
                className="absolute inset-0 transition-opacity duration-500"
                style={{
                  background: `linear-gradient(to top, ${col.bg}ee 0%, ${col.bg}88 40%, ${col.bg}22 100%)`,
                }}
              />

              {/* Category badge */}
              <div className="relative z-10 p-8">
                <span
                  className="text-[9px] tracking-[0.3em] uppercase font-medium"
                  style={{ color: col.accent }}
                >
                  {col.category}
                </span>
              </div>

              {/* Bottom content */}
              <div className="relative z-10 p-8">
                <p
                  className="text-xs mb-3 leading-relaxed font-light"
                  style={{ color: col.textColor, opacity: 0.75 }}
                >
                  {col.description}
                </p>
                <h3
                  className="font-display text-2xl md:text-3xl font-normal mb-1"
                  style={{ color: col.textColor }}
                >
                  {col.name}
                </h3>
                <p
                  className="text-[10px] tracking-[0.2em] uppercase"
                  style={{ color: col.accent }}
                >
                  {col.items}
                </p>

                {/* Hover arrow */}
                <div
                  className="mt-6 flex items-center gap-2 text-[10px] tracking-[0.2em] uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                  style={{ color: col.accent }}
                >
                  <span>Discover</span>
                  <span>→</span>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Mobile view all */}
        <div className="mt-10 text-center md:hidden">
          <Link
            href="/collections"
            className="text-[11px] tracking-[0.2em] uppercase border-b border-[var(--black)] pb-0.5"
          >
            View All Collections
          </Link>
        </div>
      </div>
    </section>
  );
}
