import { ACHIEVEMENTS, EXPERIENCES } from "../data/portfolio";
import SectionEyebrow from "./ui/SectionEyebrow";

export default function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="py-16 md:py-24 px-4 max-w-7xl mx-auto"
    >
      <div className="text-center mb-12 md:mb-16">
        <SectionEyebrow className="text-neo-red">
          {"/// INTERNSHIPS & LEADERSHIP"}
        </SectionEyebrow>
        <h2
          id="experience-heading"
          className="text-4xl sm:text-5xl md:text-7xl font-black uppercase tracking-tighter"
        >
          Experience<span className="text-neo-red">_Log</span>
        </h2>
      </div>

      <div className="relative border-l-4 border-black ml-4 sm:ml-6 md:ml-10 space-y-8 md:space-y-10">
        {EXPERIENCES.map((exp) => (
          <article
            key={exp.id}
            aria-labelledby={`exp-heading-${exp.id}`}
            className="reveal relative pl-7 sm:pl-10 md:pl-14 timeline-entry"
          >
            <div
              aria-hidden="true"
              className={`timeline-dot absolute -left-[14px] top-6 w-6 h-6 ${exp.accent} border-4 border-black`}
            />
            <div className="bg-white border-4 border-black p-5 sm:p-6 md:p-8 shadow-hard hover:shadow-hard-xl transition-all">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b-2 border-dashed border-gray-300 pb-4 mb-4">
                <div>
                  <span className="inline-block font-mono text-[11px] font-bold bg-neo-yellow text-black border border-black px-2 py-0.5 mb-2">
                    {exp.badge}
                  </span>
                  <h3
                    id={`exp-heading-${exp.id}`}
                    className="text-xl sm:text-2xl md:text-3xl font-black uppercase tracking-tight"
                  >
                    {exp.role}
                  </h3>
                  <p className="font-mono text-base md:text-lg font-bold text-neo-blue mt-1">
                    @ {exp.organization}
                  </p>
                  {exp.program && (
                    <p className="font-mono text-xs text-gray-600 mt-0.5">
                      {exp.program}
                    </p>
                  )}
                </div>
                <div className="flex flex-col sm:items-end gap-1 shrink-0">
                  <span className="font-mono font-bold bg-neo-black text-white px-3 py-1 text-xs sm:text-sm whitespace-nowrap self-start sm:self-auto">
                    {exp.period}
                  </span>
                  <span className="font-mono text-xs text-gray-600">
                    {exp.location}
                  </span>
                </div>
              </div>

              <ul
                aria-label={`${exp.organization} key contributions`}
                className="list-disc pl-5 font-mono text-sm md:text-base text-gray-800 space-y-2 leading-relaxed"
              >
                {exp.highlights.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            </div>
          </article>
        ))}
      </div>

      {/* Achievements & Certifications */}
      <div
        id="achievements"
        role="region"
        aria-labelledby="achievements-heading"
        className="mt-20 md:mt-24 pt-12 border-t-4 border-black"
      >
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 md:mb-10 gap-3">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-neo-purple mb-2">
              {"/// RECOGNITION & CREDENTIALS"}
            </p>
            <h3
              id="achievements-heading"
              className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight"
            >
              Achievements &amp; Certifications
            </h3>
          </div>
          <span className="font-mono text-xs font-bold bg-neo-black text-white px-3 py-1.5">
            VERIFIED_HIGHLIGHTS
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {ACHIEVEMENTS.map((item) => (
            <article
              key={item.id}
              aria-labelledby={`ach-heading-${item.id}`}
              className="reveal bg-white border-4 border-black p-5 shadow-hard hover:-translate-y-1 transition-transform flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span
                    className={`font-mono text-[11px] font-bold px-2 py-0.5 border border-black ${item.tagBg}`}
                  >
                    {item.level}
                  </span>
                  <span className="font-mono text-xs font-bold text-gray-500">
                    {item.year}
                  </span>
                </div>
                <h4
                  id={`ach-heading-${item.id}`}
                  className="text-lg font-black uppercase leading-snug mb-2"
                >
                  {item.title}
                </h4>
                <p className="font-mono text-xs sm:text-sm text-gray-700 leading-relaxed">
                  {item.detail}
                </p>
              </div>
              {item.credential && (
                <p className="mt-4 pt-2.5 border-t border-dashed border-gray-300 font-mono text-[10px] sm:text-[11px] font-bold text-gray-500 break-all">
                  {item.credential}
                </p>
              )}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
