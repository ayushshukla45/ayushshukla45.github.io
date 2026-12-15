import { SKILL_CATEGORIES } from "../data/portfolio";
import SectionEyebrow from "./ui/SectionEyebrow";

export default function SkillsSection() {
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
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 md:mb-12 border-b-4 border-white pb-5 gap-4">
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

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {SKILL_CATEGORIES.map((category) => (
            <article
              key={category.id}
              aria-labelledby={`skill-heading-${category.id}`}
              className="reveal skill-category-card border-4 border-white bg-[#171717] p-6 shadow-[6px_6px_0_0_#33FF57] hover:-translate-y-1 transition-transform flex flex-col h-full"
            >
              <div className="flex items-start justify-between gap-3 mb-4 pb-3 border-b-2 border-white/20 min-h-[3.75rem] md:min-h-[4.25rem]">
                <h3
                  id={`skill-heading-${category.id}`}
                  className="text-xl font-black uppercase text-white tracking-tight leading-tight"
                >
                  {category.title}
                </h3>
                <span
                  className={`font-mono text-[10px] font-bold px-2 py-0.5 border border-black shrink-0 mt-0.5 ${category.accent}`}
                >
                  {category.badge}
                </span>
              </div>

              {category.note && (
                <p className="font-mono text-xs text-neo-yellow mb-3">
                  * {category.note}
                </p>
              )}

              <ul
                aria-label={`${category.title} skills`}
                className="flex flex-wrap gap-2 content-start"
              >
                {category.items.map((skill) => (
                  <li
                    key={skill}
                    className="skill-pill font-mono text-xs font-bold bg-black text-white border border-white/30 px-2.5 py-1.5 hover:bg-neo-yellow hover:text-black hover:border-black transition-colors"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
