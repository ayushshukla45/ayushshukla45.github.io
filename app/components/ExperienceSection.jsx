import { ACHIEVEMENTS, EXPERIENCES } from "../data/portfolio";
import ExperienceCard from "./ExperienceCard";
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

      <div className="relative border-l-4 border-black ml-3 sm:ml-6 md:ml-10 space-y-8 md:space-y-10">
        {EXPERIENCES.map((exp) => (
          <ExperienceCard key={exp.id || exp.organization} exp={exp} />
        ))}
      </div>

      {/* Achievements & Certifications */}
      <div id="achievements" className="mt-20 md:mt-24 pt-12 border-t-4 border-black">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 md:mb-10 gap-3">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-neo-purple mb-2">
              {"/// RECOGNITION & CREDENTIALS"}
            </p>
            <h3 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase tracking-tight">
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
              key={item.title}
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
                <h4 className="text-lg font-black uppercase leading-snug mb-2">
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
