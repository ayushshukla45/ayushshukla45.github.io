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
          className="bg-neo-yellow text-[#111] border-2 border-white px-8 py-3 text-xl sm:text-2xl font-black font-mono hover:bg-neo-pink transition-colors"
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
        className="fixed top-0 w-full z-50 px-8 py-4 pointer-events-none"
      >
        <div className="max-w-[1400px] mx-auto flex justify-between items-center pointer-events-auto">
          <a
            href="#top"
            className="bg-neo-white border-2 border-[#111] px-4 py-1.5 text-xl md:text-2xl font-black shadow-[5px_5px_0_#111] hover:bg-neo-yellow transition-all hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-neo-blue focus-visible:outline-offset-2 cursor-hover"
          >
            {PROFILE.shortName}
          </a>

          <div className="hidden lg:flex items-center gap-2 lg:gap-3 bg-white border-2 border-[#111] p-1.5 shadow-[5px_5px_0_#111]">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="px-3 py-1 font-mono font-bold text-xs lg:text-sm hover:bg-[#111] hover:text-white transition-colors focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-neo-blue focus-visible:outline-offset-2 cursor-hover"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => window.PortfolioSearch?.open?.()}
              aria-label="Search portfolio"
              title="Search portfolio (Ctrl+K)"
              className="min-[1440px]:hidden px-3 py-1.5 font-mono font-bold text-base border-2 border-[#111] bg-neo-white hover:bg-neo-yellow transition-colors focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-neo-blue focus-visible:outline-offset-2 cursor-hover inline-flex items-center justify-center"
            >
              <i className="ri-search-line leading-none" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => window.PortfolioGuide?.toggle?.()}
              aria-label="Open portfolio guide"
              title="Quick Portfolio Guide"
              className="min-[1440px]:hidden px-3 py-1.5 font-mono font-bold text-base border-2 border-[#111] bg-neo-green hover:bg-[#111] hover:text-neo-green transition-colors focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-neo-blue focus-visible:outline-offset-2 cursor-hover inline-flex items-center justify-center"
            >
              <i className="ri-message-3-fill leading-none" aria-hidden="true" />
            </button>
            <a
              href="#contact"
              className="px-3 py-1 font-mono font-bold text-xs lg:text-sm bg-neo-yellow border-2 border-[#111] hover:bg-neo-pink transition-colors focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-neo-blue focus-visible:outline-offset-2 cursor-hover"
            >
              CONTACT
            </a>
          </div>

          <div className="lg:hidden flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.PortfolioSearch?.open?.()}
              aria-label="Search portfolio"
              className="w-11 h-11 bg-neo-yellow border-2 border-[#111] shadow-[5px_5px_0_#111] hover:bg-[#111] hover:text-white transition-colors focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-neo-blue focus-visible:outline-offset-2 flex items-center justify-center"
            >
              <i className="ri-search-line text-xl leading-none block" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => window.PortfolioGuide?.toggle?.()}
              aria-label="Open portfolio guide"
              className="w-11 h-11 bg-neo-green border-2 border-[#111] shadow-[5px_5px_0_#111] hover:bg-[#111] hover:text-neo-green transition-colors focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-neo-blue focus-visible:outline-offset-2 flex items-center justify-center"
            >
              <i className="ri-message-3-fill text-xl leading-none block" aria-hidden="true" />
            </button>
            <button
              id="hamburger"
              type="button"
              className="flex flex-col gap-1.5 bg-neo-white border-2 border-[#111] p-3 shadow-[5px_5px_0_#111] focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-neo-blue focus-visible:outline-offset-2"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
            >
              <span className="w-6 h-0.5 bg-[#111] block" />
              <span className="w-6 h-0.5 bg-[#111] block" />
              <span className="w-4 h-0.5 bg-[#111] block" />
            </button>
          </div>
        </div>
      </nav>
    </>
  );
}
