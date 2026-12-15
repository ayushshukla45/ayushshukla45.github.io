import { PROFILE } from "../data/portfolio";
import NeoActionLink from "./ui/NeoActionLink";
import SectionEyebrow from "./ui/SectionEyebrow";

function renderHighlightedLine(line, highlightWord) {
  const idx = line.indexOf(highlightWord);
  if (idx === -1) return line;
  const before = line.slice(0, idx);
  const after = line.slice(idx + highlightWord.length);
  return (
    <>
      {before}
      <span className="bg-neo-yellow text-[#111] px-1.5 py-0.5 border border-[#111] font-bold inline-block leading-tight">
        {highlightWord}
      </span>
      {after}
    </>
  );
}

const ABOUT_PROFILES = PROFILE.socials.filter((item) => item.name !== "Email");

const PROFILE_BUTTON_VARIANTS = {
  GitHub: "black",
  LinkedIn: "linkedIn",
  LeetCode: "yellow",
  CodeChef: "green",
};

export default function AboutSection() {
  return (
    <>
      {/* Animated Neo-Brutalist blue ticker between Hero and WHO AM I ? */}
      <div
        className="border-y-2 border-[#111] bg-neo-blue py-3 relative z-20 overflow-hidden"
        aria-hidden="true"
      >
        <div className="marquee-container">
          <div className="marquee-content ticker-line font-mono font-bold text-base md:text-xl text-white">
            <span
              className="marquee-primary"
              style={{ whiteSpace: "nowrap", paddingRight: "4rem" }}
            >
              {"/// FULL-STACK DEVELOPMENT /// APPLIED MACHINE LEARNING /// REACT & TYPESCRIPT /// DATA SCIENCE /// PROBLEM SOLVING /// OPEN TO INTERNSHIPS ///"}
            </span>
            <span
              className="marquee-duplicate"
              style={{ whiteSpace: "nowrap", paddingRight: "4rem" }}
            >
              {"/// FULL-STACK DEVELOPMENT /// APPLIED MACHINE LEARNING /// REACT & TYPESCRIPT /// DATA SCIENCE /// PROBLEM SOLVING /// OPEN TO INTERNSHIPS ///"}
            </span>
          </div>
        </div>
      </div>

      <section
        id="about"
        aria-labelledby="about-heading"
        className="pt-12 md:pt-16 pb-16 md:pb-20 px-8"
      >
        <div className="max-w-[1400px] mx-auto border-2 border-[#111] bg-white shadow-[5px_5px_0_#111] p-6 sm:p-8 md:p-10 grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 items-start reveal">
          {/* Left column: WHO AM I ? heading and colorized profile links */}
          <div className="md:col-span-4 flex flex-col items-start">
            <SectionEyebrow className="text-neo-purple">
              {"/// ABOUT_ME"}
            </SectionEyebrow>
            <h2
              id="about-heading"
              className="text-4xl sm:text-5xl font-black uppercase tracking-tight leading-none mb-5"
            >
              WHO AM I<span className="inline-block ml-1.5">?</span>
            </h2>

            <div className="flex flex-wrap gap-2.5">
              {ABOUT_PROFILES.map((social) => (
                <NeoActionLink
                  key={social.name}
                  variant={PROFILE_BUTTON_VARIANTS[social.name] ?? "light"}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Ayush Shukla on ${social.name}`}
                  className="px-3.5 py-1.5 font-mono text-xs font-bold"
                >
                  {social.name}
                </NeoActionLink>
              ))}
            </div>
          </div>

          {/* Right column: 3-line desktop intro with intuition highlight + quotes */}
          <div className="md:col-span-8 min-w-0">
            <p className="font-mono text-sm sm:text-base xl:text-[15.5px] leading-relaxed text-[#111] mb-5">
              {PROFILE.aboutIntroLines.map((line, index) => (
                <span
                  key={line}
                  className="inline xl:block xl:whitespace-nowrap"
                >
                  {renderHighlightedLine(line, PROFILE.aboutHighlightWord)}
                  {index < PROFILE.aboutIntroLines.length - 1 ? " " : ""}
                </span>
              ))}
            </p>

            <ul className="font-mono text-sm sm:text-base text-gray-800 border-l-4 border-neo-purple pl-4 py-0.5 space-y-1.5">
              {PROFILE.aboutBullets.map((item) => (
                <li key={item}>&gt; {item}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Academic Foundation & Core Coursework Strip */}
        <div className="max-w-[1400px] mx-auto mt-6 border-2 border-[#111] bg-neo-white shadow-[5px_5px_0_#111] p-5 sm:p-6 md:px-10 grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-8 items-center reveal">
          <div className="lg:col-span-5 border-b-2 lg:border-b-0 lg:border-r-2 border-dashed border-[#111]/25 pb-4 lg:pb-0 lg:pr-6">
            <SectionEyebrow className="text-neo-blue mb-1.5">
              {"/// ACADEMIC_RECORD"}
            </SectionEyebrow>
            <h3 className="font-display text-lg sm:text-xl font-black uppercase tracking-tight text-[#111]">
              {PROFILE.degree}
            </h3>
            <div className="mt-2 flex flex-wrap items-center gap-2 font-mono text-xs text-gray-800">
              <span className="font-bold text-[#111]">
                {PROFILE.university}
              </span>
              <span aria-hidden="true">·</span>
              <span>{PROFILE.graduation}</span>
              <span className="bg-neo-yellow text-[#111] border border-[#111] px-2 py-0.5 font-bold">
                CGPA: {PROFILE.cgpa}
              </span>
            </div>
          </div>

          <div className="lg:col-span-7 min-w-0">
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-neo-purple mb-2">
              {"/// CORE_COURSEWORK & FOCUS"}
            </p>
            <ul className="flex flex-wrap gap-2 mb-2.5">
              {PROFILE.coreCoursework.map((course) => (
                <li
                  key={course}
                  className="font-mono text-xs font-bold bg-white text-[#111] border border-[#111] px-2.5 py-1"
                >
                  {course}
                </li>
              ))}
            </ul>
            <p className="font-mono text-xs text-gray-700 leading-relaxed">
              {PROFILE.academicFocus}
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
