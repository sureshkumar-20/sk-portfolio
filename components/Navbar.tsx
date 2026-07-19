"use client";

import { useEffect, useState } from "react";

const LINKS = [
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#process", label: "Process" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "py-3" : "py-5"
      }`}
    >
      <nav
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-full px-5 py-2.5 transition-all duration-500 ${
          scrolled ? "glass shadow-[0_10px_30px_-15px_rgba(0,0,0,0.3)] mx-6" : ""
        }`}
        aria-label="Primary"
      >
        <a href="#top" className="font-display text-lg font-extrabold tracking-tight text-[var(--color-ink)]">
          S<span className="text-[var(--color-orange)]">K</span>
        </a>

        <ul className="hidden gap-8 sm:flex">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="font-mono-tc text-[11px] uppercase tracking-[0.15em] text-[var(--color-ink)]/70 transition-colors hover:text-[var(--color-orange-deep)]"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="rounded-full bg-[var(--color-ink)] px-4 py-2 text-xs font-semibold text-[var(--color-warmwhite)] transition-transform duration-300 hover:scale-105"
        >
          Hire Me
        </a>
      </nav>
    </header>
  );
}
