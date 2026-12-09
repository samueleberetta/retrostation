"use client";

import Link from "next/link";
import { useState } from "react";
import { LINKS } from "@/lib/links";
import { InstagramIcon } from "./icons";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/chi-siamo", label: "Chi siamo" },
  { href: "/#dove-trovarci", label: "Dove trovarci" },
  { href: "/#vendi-a-noi", label: "Vendi a noi" },
  { href: "/contatti", label: "Contatti" },
];

const linkClass =
  "text-text-medium hover:text-neon-blue transition-colors text-sm tracking-wide uppercase font-heading font-semibold";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 px-4 bg-retro-dark/95 backdrop-blur-md border-b border-retro-border">
      <div className="max-w-6xl mx-auto">
        <div className="flex lg:grid lg:grid-cols-[1fr_auto_1fr] items-center justify-between h-16 sm:h-20">
          <Link href="/" className="font-logo tracking-wider flex items-baseline gap-0.5 shrink-0 justify-self-start">
            <span className="text-neon-blue text-base sm:text-xl md:text-2xl">RETRO</span>
            <span className="text-neon-purple text-base sm:text-xl md:text-2xl">STATION</span>
          </Link>

          <nav className="hidden lg:flex items-center gap-7">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className={linkClass}>
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2 justify-self-end -mr-2">
            <a
              href={LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="hidden lg:inline-flex p-2 text-text-dark hover:text-pink-500 transition-colors"
            >
              <InstagramIcon className="w-6 h-6" />
            </a>

            <button
              className="lg:hidden p-2"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Menu"
              aria-expanded={menuOpen}
            >
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                {menuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav className="lg:hidden pb-4 border-t border-retro-border pt-4 flex flex-col gap-3">
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} onClick={() => setMenuOpen(false)} className={linkClass}>
                {item.label}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
