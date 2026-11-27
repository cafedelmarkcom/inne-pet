"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/95 backdrop-blur-sm border-b border-[var(--border)]"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Nav links left */}
          <div className="hidden md:flex items-center gap-8">
            <Link
              href="/collections"
              className="text-[11px] tracking-[0.2em] uppercase font-medium text-[var(--black)] hover:text-[var(--gold)] transition-colors"
            >
              Collections
            </Link>
            <Link
              href="/about"
              className="text-[11px] tracking-[0.2em] uppercase font-medium text-[var(--black)] hover:text-[var(--gold)] transition-colors"
            >
              Atelier
            </Link>
          </div>

          {/* Logo center */}
          <Link href="/" className="absolute left-1/2 -translate-x-1/2">
            <span className="font-display text-2xl md:text-3xl tracking-[0.5em] font-normal text-[var(--black)] pr-[0.5em]">
              INNE
            </span>
          </Link>

          {/* Nav links right */}
          <div className="hidden md:flex items-center gap-8 ml-auto">
            <Link
              href="/journal"
              className="text-[11px] tracking-[0.2em] uppercase font-medium text-[var(--black)] hover:text-[var(--gold)] transition-colors"
            >
              Journal
            </Link>
            <Link
              href="/cart"
              className="text-[11px] tracking-[0.2em] uppercase font-medium text-[var(--black)] hover:text-[var(--gold)] transition-colors"
            >
              Cart (0)
            </Link>
          </div>

          {/* Mobile menu button */}
          <button
            className="md:hidden ml-auto p-2"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu"
          >
            <div className="w-6 flex flex-col gap-1.5">
              <span className={`block h-px bg-[var(--black)] transition-all duration-300 ${menuOpen ? "rotate-45 translate-y-2" : ""}`} />
              <span className={`block h-px bg-[var(--black)] transition-all duration-300 ${menuOpen ? "opacity-0" : ""}`} />
              <span className={`block h-px bg-[var(--black)] transition-all duration-300 ${menuOpen ? "-rotate-45 -translate-y-2" : ""}`} />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-[var(--border)] px-6 py-8 flex flex-col gap-6">
          {["Collections", "Atelier", "Journal", "Cart"].map((item) => (
            <Link
              key={item}
              href={`/${item.toLowerCase()}`}
              className="text-[11px] tracking-[0.2em] uppercase font-medium text-[var(--black)]"
              onClick={() => setMenuOpen(false)}
            >
              {item}
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}
