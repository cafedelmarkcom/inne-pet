"use client";

import { useState } from "react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
    }
  };

  return (
    <section className="bg-[var(--beige)] py-20 md:py-28">
      <div className="max-w-2xl mx-auto px-6 text-center">
        <p className="text-[10px] tracking-[0.35em] uppercase text-[var(--gold)] mb-5">
          Stay Connected
        </p>
        <h2 className="font-display text-3xl md:text-4xl text-[var(--black)] font-normal mb-4">
          First to the Atelier
        </h2>
        <p className="text-[var(--muted)] text-sm font-light mb-10 leading-relaxed">
          Receive private previews of new collections, editorial lookbooks,
          and invitations to exclusive events.
        </p>

        {submitted ? (
          <div className="border border-[var(--gold)] border-opacity-30 py-6 px-10">
            <p className="font-display italic text-[var(--black)] text-lg">
              Thank you. We will be in touch.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              required
              className="flex-1 px-5 py-3.5 bg-white border border-[var(--black)] border-opacity-10 text-sm text-[var(--black)] placeholder:text-[var(--muted)] focus:outline-none focus:border-[var(--gold)] transition-colors"
            />
            <button
              type="submit"
              className="px-8 py-3.5 bg-[var(--black)] text-[var(--beige)] text-[11px] tracking-[0.2em] uppercase font-medium hover:bg-[var(--gold)] hover:text-[var(--black)] transition-colors duration-300 whitespace-nowrap"
            >
              Subscribe
            </button>
          </form>
        )}

        <p className="text-[9px] tracking-wider uppercase text-[var(--muted)] mt-6 opacity-60">
          No spam. Unsubscribe anytime.
        </p>
      </div>
    </section>
  );
}
