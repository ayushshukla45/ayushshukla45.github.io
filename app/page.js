"use client";

import { useEffect } from "react";
import Script from "next/script";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import AboutSection from "./components/AboutSection";
import SkillsSection from "./components/SkillsSection";
import ExperienceSection from "./components/ExperienceSection";
import ProjectsSection from "./components/ProjectsSection";
import CodingStatsSection from "./components/CodingStatsSection";
import ContactSection from "./components/ContactSection";
import Footer from "./components/Footer";

export default function Home() {
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    // Reveal animations
    const revealEls = document.querySelectorAll(".reveal");
    let revealObs = null;
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("active"));
    } else {
      revealObs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("active");
              revealObs?.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.08 }
      );
      revealEls.forEach((el) => revealObs.observe(el));
    }

    // Scroll progress bar (rAF-throttled + initial mount sync)
    let scrollRafId = null;
    function updateProgressBar() {
      scrollRafId = null;
      const s = document.body.scrollTop || document.documentElement.scrollTop;
      const h =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
      const bar = document.getElementById("progressBar");
      if (bar && h > 0) {
        bar.style.width = `${Math.min(100, (s / h) * 100)}%`;
      }
    }
    function onScroll() {
      if (scrollRafId !== null) return;
      scrollRafId = window.requestAnimationFrame(updateProgressBar);
    }
    updateProgressBar();
    window.addEventListener("scroll", onScroll, { passive: true });

    // Custom cursor (desktop with fine pointer and motion enabled only)
    const isFinePointer =
      !prefersReducedMotion &&
      window.matchMedia("(min-width: 1024px) and (pointer: fine)").matches;
    const cursor = document.getElementById("cursor");
    const interactiveSelector = ".cursor-hover,a,button,input,textarea";

    function onMouseMove(e) {
      if (!cursor) return;
      cursor.style.left = `${e.clientX}px`;
      cursor.style.top = `${e.clientY}px`;
    }
    function setCursorExpanded(expanded) {
      if (!cursor) return;
      if (expanded) {
        cursor.style.width = "48px";
        cursor.style.height = "48px";
        cursor.style.backgroundColor = "#FBFF48";
        cursor.style.mixBlendMode = "normal";
        cursor.style.border = "2px solid black";
      } else {
        cursor.style.width = "20px";
        cursor.style.height = "20px";
        cursor.style.backgroundColor = "#fff";
        cursor.style.mixBlendMode = "difference";
        cursor.style.border = "none";
      }
    }
    function onPointerOver(e) {
      const target = e.target?.closest?.(interactiveSelector);
      if (target) setCursorExpanded(true);
    }
    function onPointerOut(e) {
      const fromTarget = e.target?.closest?.(interactiveSelector);
      if (!fromTarget) return;
      const toTarget = e.relatedTarget?.closest?.(interactiveSelector);
      if (!toTarget) setCursorExpanded(false);
    }

    if (isFinePointer && cursor) {
      document.addEventListener("mousemove", onMouseMove, { passive: true });
      document.addEventListener("pointerover", onPointerOver, { passive: true });
      document.addEventListener("pointerout", onPointerOut, { passive: true });
    }

    return () => {
      if (revealObs) revealObs.disconnect();
      if (scrollRafId !== null) window.cancelAnimationFrame(scrollRafId);
      window.removeEventListener("scroll", onScroll);
      if (isFinePointer && cursor) {
        document.removeEventListener("mousemove", onMouseMove);
        document.removeEventListener("pointerover", onPointerOver);
        document.removeEventListener("pointerout", onPointerOut);
      }
    };
  }, []);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] bg-neo-yellow text-black border-2 border-black px-4 py-2 font-mono font-bold shadow-hard"
      >
        Skip to main content
      </a>

      <div
        id="cursor"
        aria-hidden="true"
        className="w-5 h-5 bg-white rounded-full border-2 border-black hidden lg:block"
      />
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 h-2 bg-neo-green z-[60] border-b-2 border-black"
        id="progressBar"
        style={{ width: "0%" }}
      />

      <Navbar />

      <main id="main-content">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ExperienceSection />
        <ProjectsSection />
        <CodingStatsSection />
        <ContactSection />
      </main>

      <Footer />

      <Script src="/js/search-widget.js" strategy="afterInteractive" />
      <Script src="/js/assistant-widget.js" strategy="afterInteractive" />
      <Script src="/js/onboarding-hints.js" strategy="afterInteractive" />
    </>
  );
}
