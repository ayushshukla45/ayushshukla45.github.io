"use client";

import { useRef, useState } from "react";
import { SKILL_CATEGORIES } from "../data/portfolio";
import SectionEyebrow from "./ui/SectionEyebrow";

const DOMAIN_FILTERS = [
  { id: "all", label: "All Domains (6)", categories: null },
  {
    id: "web",
    label: "Web & Backend",
    categories: ["frontend", "backend"],
  },
  {
    id: "core",
    label: "Languages & Core CS",
    categories: ["programming", "tools"],
  },
  {
    id: "ml-ai",
    label: "ML & GenAI Study",
    categories: ["ml", "genai-learning"],
  },
];

export default function SkillsSection() {
  const [activeFilter, setActiveFilter] = useState("all");
  const filterBtnRefs = useRef([]);

  const activeConfig =
    DOMAIN_FILTERS.find((item) => item.id === activeFilter) || DOMAIN_FILTERS[0];
  const visibleCount = activeConfig.categories
    ? SKILL_CATEGORIES.filter((cat) =>
        activeConfig.categories.includes(cat.id)
      ).length
    : SKILL_CATEGORIES.length;

  function handleFilterKeyDown(e, index) {
    let nextIndex = null;
    if (e.key === "ArrowRight") nextIndex = (index + 1) % DOMAIN_FILTERS.length;
    else if (e.key === "ArrowLeft")
      nextIndex = (index - 1 + DOMAIN_FILTERS.length) % DOMAIN_FILTERS.length;
    else if (e.key === "Home") nextIndex = 0;
    else if (e.key === "End") nextIndex = DOMAIN_FILTERS.length - 1;

    if (nextIndex !== null) {
      e.preventDefault();
      filterBtnRefs.current[nextIndex]?.focus();
    }
  }

  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="py-16 md:py-24 bg-neo-black text-neo-white border-y-4 border-black relative overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage:
            "linear-gradient(#333 1px, transparent 1px), linear-gradient(90deg, #333 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="max-w-7xl mx-auto px-4 relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 md:mb-10 border-b-4 border-white pb-5 gap-4">
          <div>
            <SectionEyebrow className="text-neo-green">
              {"/// TECHNICAL_CAPABILITIES"}
            </SectionEyebrow>
            <h2
              id="skills-heading"
              className="text-4xl sm:text-5xl md:text-7xl font-black uppercase text-white tracking-tighter"
            >
              TECH<span className="text-neo-green">_STACK</span>
            </h2>
          </div>
          <p className="font-mono text-xs sm:text-sm text-gray-300 max-w-md">
            Organized by engineering domain and actual project/coursework
            experience—without artificial skill bars.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-8">
          <div
            role="group"
            aria-label="Filter skills by engineering domain"
            className="flex flex-wrap gap-2.5"
          >
            {DOMAIN_FILTERS.map((filter, index) => {
              const isSelected = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  ref={(el) => {
                    filterBtnRefs.current[index] = el;
                  }}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveFilter(filter.id)}
                  onKeyDown={(e) => handleFilterKeyDown(e, index)}
                  className={`font-mono text-xs font-bold uppercase px-3.5 py-2 border-2 transition-all cursor-hover focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-neo-blue focus-visible:outline-offset-2 ${
                    isSelected
                      ? "bg-neo-green text-black border-white shadow-[3px_3px_0_0_#FFF]"
                      : "bg-[#171717] text-white border-white/60 hover:border-white hover:bg-white hover:text-black"
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
            {activeFilter !== "all" && (
              <button
                type="button"
                onClick={() => {
                  setActiveFilter("all");
                  filterBtnRefs.current[0]?.focus();
                }}
                className="font-mono text-xs font-bold uppercase px-3 py-2 border-2 border-neo-yellow text-neo-yellow bg-black hover:bg-neo-yellow hover:text-black transition-colors cursor-hover focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-neo-blue focus-visible:outline-offset-2"
              >
                Reset
              </button>
            )}
          </div>
          <p
            aria-live="polite"
            className="font-mono text-xs text-gray-300 uppercase tracking-wider shrink-0"
          >
            Showing {visibleCount} of {SKILL_CATEGORIES.length} categories
          </p>
        </div>

        <div className="reveal grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_CATEGORIES.map((category) => {
            const isVisible =
              !activeConfig.categories ||
              activeConfig.categories.includes(category.id);

            return (
              <article
                key={category.id}
                hidden={!isVisible}
                className={`skill-category-card border-4 border-white bg-[#171717] p-6 shadow-[6px_6px_0_0_#33FF57] hover:-translate-y-1 transition-transform flex-col h-full ${
                  isVisible ? "flex" : "hidden"
                }`}
              >
                <div className="flex items-start justify-between gap-3 mb-4 pb-3 border-b-2 border-white/20 min-h-[3.75rem] md:min-h-[4.25rem]">
                  <h3 className="text-xl font-black uppercase text-white tracking-tight leading-tight">
                    {category.title}
                  </h3>
                  <span
                    className={`font-mono text-[10px] font-bold px-2 py-0.5 border border-black shrink-0 mt-0.5 ${category.accent}`}
                  >
                    {category.badge}
                  </span>
                </div>

                {category.id === "genai-learning" ? (
                  <p className="font-mono text-xs text-neo-yellow bg-black border border-neo-yellow/60 px-2.5 py-1.5 mb-3">
                    STUDY ONLY · {category.note} (non-production)
                  </p>
                ) : (
                  category.note && (
                    <p className="font-mono text-xs text-neo-yellow mb-3">
                      * {category.note}
                    </p>
                  )
                )}

                <ul className="flex flex-wrap gap-2 content-start">
                  {category.items.map((skill) => (
                    <li
                      key={skill}
                      className="skill-pill font-mono text-xs font-bold bg-black text-white border border-white/30 px-2.5 py-1.5 hover:bg-neo-yellow hover:text-black hover:border-black transition-colors"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
                <p className="mt-auto pt-4 font-mono text-[11px] text-gray-400 uppercase tracking-wider">
                  {category.items.length}{" "}
                  {category.id === "genai-learning" ? "study topics" : "items"}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
