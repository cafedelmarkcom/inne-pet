"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";

export default function Hero() {
  const lineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const timer = setTimeout(() => {
      if (lineRef.current) {
        lineRef.current.style.width = "100%";
      }
    }, 600);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center bg-[var(--black)] overflow-hidden">
      {/* Hero background image */}
      <div className="absolute inset-0">
        <Image
          src="/images/hero-dog.jpg"
          alt="INNE Pet Atelier"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw"
        />
        {/* Dark overlay for text legibility */}
        <div className="absolute inset-0 bg-[var(--black)] opacity-60" />
      </div>

      {/* Gold diagonal texture overlay */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `repeating-linear-gradient(
            45deg,
            var(--gold) 0px,
            var(--gold) 1px,
            transparent 1px,
            transparent 60px
          )`,
        }}
      />

      {/* Gold top line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-[var(--gold)] opacity-30" />

      {/* Content */}
      <div className="relative z-10 text-center px-6 max-w-5xl mx-auto">
        {/* Pre-title */}
        <p className="text-[10px] tracking-[0.4em] uppercase text-[var(--gold)] mb-10 font-light">
          Luxury Pet Fashion · Baku
        </p>

        {/* Main logo/title */}
        <h1 className="font-display text-[14vw] md:text-[11rem] lg:text-[13rem] leading-none tracking-[0.3em] text-[var(--beige)] font-normal pr-[0.3em]">
          INNE
        </h1>

        {/* Gold animated line */}
        <div className="flex items-center justify-center my-8">
          <div
            ref={lineRef}
            className="h-px bg-gradient-to-r from-transparent via-[var(--gold)] to-transparent transition-all duration-1000 ease-out"
            style={{ width: "0%" }}
          />
        </div>

        {/* Tagline */}
        <p className="font-display italic text-[var(--beige)] opacity-60 text-lg md:text-2xl tracking-widest mb-14">
          Pet Atelier
        </p>

        {/* CTA */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <Link
            href="/collections"
            className="inline-block px-10 py-4 bg-[var(--gold)] text-[var(--black)] text-[11px] tracking-[0.25em] uppercase font-medium hover:bg-[var(--gold-light)] transition-colors duration-300"
          >
            Explore Collection
          </Link>
          <Link
            href="/about"
            className="inline-block px-10 py-4 border border-[var(--beige)] border-opacity-30 text-[var(--beige)] text-[11px] tracking-[0.25em] uppercase font-medium hover:border-[var(--gold)] hover:text-[var(--gold)] transition-colors duration-300"
          >
            Our Atelier
          </Link>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
        <span className="text-[9px] tracking-[0.3em] uppercase text-[var(--muted)]">
          Scroll
        </span>
        <div className="w-px h-12 bg-gradient-to-b from-[var(--gold)] to-transparent animate-pulse" />
      </div>
    </section>
  );
}
