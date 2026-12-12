"use client";

import { useEffect, useState } from "react";
import { PROFILE } from "../data/portfolio";

const NAV_LINKS = [
  { href: "#about", label: "/ABOUT" },
  { href: "#skills", label: "/SKILLS" },
  { href: "#experience", label: "/EXPERIENCE" },
  { href: "#projects", label: "/PROJECTS" },
  { href: "#coding-stats", label: "/STATS" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  const close = () => setMenuOpen(false);

  return (
    <>
      <div
        id="mobile-menu"
        className={menuOpen ? "open" : ""}
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation menu"
        aria-hidden={!menuOpen}
      >
        <a
          href="#top"
          className="text-white text-2xl sm:text-3xl font-black font-mono hover:text-neo-yellow transition-colors"
          onClick={close}
        >
          /HOME
        </a>
        {NAV_LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="text-white text-2xl sm:text-3xl font-black font-mono hover:text-neo-yellow transition-colors"
            onClick={close}
          >
            {link.label}
          </a>
        ))}
        <a
          href="#contact"
          className="bg-neo-yellow text-black border-2 border-white px-8 py-3 text-xl sm:text-2xl font-black font-mono hover:bg-neo-pink transition-colors"
          onClick={close}
        >
          CONTACT ME
        </a>
        <button
          type="button"
          onClick={close}
          className="absolute top-6 right-6 text-white text-4xl font-black w-12 h-12 flex items-center justify-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-neo-yellow"
          aria-label="Close navigation menu"
        >
          &times;
        </button>
      </div>

      <nav
        aria-label="Primary navigation"
        className="fixed top-0 w-full z-50 px-4 py-4 pointer-events-none"
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center pointer-events-auto">
          <a
            href="#top"
            className="bg-neo-white border-2 border-black px-4 py-1.5 text-xl md:text-2xl font-black shadow-hard hover:bg-neo-yellow transition-all hover:translate-x-1 hover:translate-y-1 hover:shadow-none cursor-hover"
          >
            {PROFILE.shortName}
          </a>

          <div className="hidden md:flex items-center gap-2 lg:gap-3 bg-white border-2 border-black p-1.5 shadow-hard">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-3 py-1 font-mono font-bold text-xs lg:text-sm hover:bg-black hover:text-white transition-colors cursor-hover"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="px-3 py-1 font-mono font-bold text-xs lg:text-sm bg-neo-yellow border border-black hover:bg-neo-pink transition-colors cursor-hover"
            >
              CONTACT
            </a>
          </div>

          <button
            id="hamburger"
            type="button"
            className="md:hidden flex flex-col gap-1.5 bg-neo-white border-2 border-black p-3 shadow-hard"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            <span className="w-6 h-0.5 bg-black block" />
            <span className="w-6 h-0.5 bg-black block" />
            <span className="w-4 h-0.5 bg-black block" />
          </button>
        </div>
      </nav>
    </>
  );
}
