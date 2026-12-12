import { PROFILE } from "../data/portfolio";

function renderHighlightedLine(line, highlightWord) {
  const idx = line.indexOf(highlightWord);
  if (idx === -1) return line;
  const before = line.slice(0, idx);
  const after = line.slice(idx + highlightWord.length);
  return (
    <>
      {before}
      <span className="bg-neo-yellow text-black px-1.5 py-0.5 border border-black font-bold inline-block leading-tight">
        {highlightWord}
      </span>
      {after}
    </>
  );
}

export default function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-16 md:py-24 px-4 sm:px-6 md:px-8 max-w-7xl mx-auto border-x-0 md:border-x-4 border-y-4 md:border-4 border-black bg-white my-8 md:my-12 shadow-none md:shadow-hard-lg"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-10 lg:gap-12 items-center">
        {/* Left column: illustrated B&W portrait & verified academic card */}
        <div className="md:col-span-5 lg:col-span-4 reveal">
          <div className="bg-neo-black text-white border-4 border-black shadow-hard p-5 sm:p-6 max-w-sm mx-auto md:max-w-none">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b-2 border-white/20 pb-3 mb-4">
              <span className="bg-neo-yellow text-black px-2 py-0.5 font-mono text-[11px] lg:text-xs font-bold border border-black">
                DEV_ID // 2028
              </span>
              <span className="font-mono text-[11px] lg:text-xs text-neo-yellow font-bold">
                CGPA: {PROFILE.cgpa}
              </span>
            </div>

            <div className="aspect-square bg-white border-4 border-black overflow-hidden mb-5">
              <img
                src={PROFILE.portraitPath}
                alt={PROFILE.portraitAlt}
                width={1024}
                height={1024}
                loading="eager"
                className="w-full h-full object-cover object-top block grayscale"
              />
            </div>

            <div className="font-mono text-xs sm:text-sm space-y-2 border-t-2 border-white/20 pt-4 text-white">
              <p>
                <span className="text-neo-yellow font-bold">DEGREE:</span>{" "}
                {PROFILE.degreeShort}
              </p>
              <p>
                <span className="text-neo-yellow font-bold">INSTITUTE:</span>{" "}
                {PROFILE.university}
              </p>
              <p>
                <span className="text-neo-yellow font-bold">TERM:</span>{" "}
                {PROFILE.graduation}
              </p>
            </div>
          </div>
        </div>

        {/* Right column: WHO AM I? narrative & purple-accented statements */}
        <div className="md:col-span-7 lg:col-span-8 flex flex-col justify-center reveal min-w-0">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-neo-purple mb-2">
            {"/// ABOUT_ME"}
          </p>
          <h2
            id="about-heading"
            className="text-4xl sm:text-5xl lg:text-6xl font-black uppercase mb-5 md:mb-6 tracking-tight leading-none"
          >
            {PROFILE.aboutHeading}
          </h2>

          <p className="font-mono text-sm sm:text-base xl:text-[15.5px] leading-relaxed text-neo-black mb-6">
            {PROFILE.aboutIntroLines.map((line, index) => (
              <span key={line} className="inline xl:block xl:whitespace-nowrap">
                {renderHighlightedLine(line, PROFILE.aboutHighlightWord)}
                {index < PROFILE.aboutIntroLines.length - 1 ? " " : ""}
              </span>
            ))}
          </p>

          <ul className="font-mono text-sm sm:text-base md:text-lg mb-7 text-gray-800 border-l-4 border-neo-purple pl-4 py-0.5 space-y-2">
            {PROFILE.aboutBullets.map((item) => (
              <li key={item}>&gt; {item}</li>
            ))}
          </ul>

          <div className="flex flex-wrap items-center gap-3">
            <div className="bg-neo-black text-white px-3.5 py-2 font-mono text-xs md:text-sm border-2 border-black">
              SRM UNIVERSITY, AP
            </div>
            <div className="bg-neo-green text-black px-3.5 py-2 font-mono text-xs md:text-sm font-bold border-2 border-black">
              INTERNSHIP READY
            </div>
            <a
              href="https://github.com/ayushshukla45"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Ayush Shukla on GitHub"
              title="GitHub"
              className="bg-neo-black text-white w-11 h-11 flex items-center justify-center border-2 border-black hover:bg-neo-yellow hover:text-black transition-all cursor-hover shrink-0"
            >
              <i className="ri-github-fill text-xl" aria-hidden="true" />
            </a>
            <a
              href="https://www.linkedin.com/in/urayushshukla/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Ayush Shukla on LinkedIn"
              title="LinkedIn"
              className="bg-neo-black text-white w-11 h-11 flex items-center justify-center border-2 border-black hover:bg-neo-blue hover:text-white transition-all cursor-hover shrink-0"
            >
              <i className="ri-linkedin-fill text-xl" aria-hidden="true" />
            </a>
            <a
              href="https://leetcode.com/u/Ayushshukla67/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Ayush Shukla on LeetCode"
              title="LeetCode"
              className="bg-neo-black text-white px-3 h-11 flex items-center justify-center border-2 border-black font-mono text-xs font-bold hover:bg-neo-orange hover:text-black transition-all cursor-hover shrink-0"
            >
              LC
            </a>
            <a
              href="https://www.codechef.com/users/ayush_shukla9"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Ayush Shukla on CodeChef"
              title="CodeChef"
              className="bg-neo-black text-white px-3 h-11 flex items-center justify-center border-2 border-black font-mono text-xs font-bold hover:bg-neo-pink hover:text-black transition-all cursor-hover shrink-0"
            >
              CC
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
