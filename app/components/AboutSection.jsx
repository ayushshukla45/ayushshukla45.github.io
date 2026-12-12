import { PROFILE } from "../data/portfolio";

export default function AboutSection() {
  return (
    <section
      id="about"
      className="py-16 md:py-24 px-4 sm:px-6 md:px-8 max-w-7xl mx-auto border-x-0 md:border-x-4 border-y-4 md:border-4 border-black bg-white my-8 md:my-12 shadow-none md:shadow-hard-lg"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12 items-center">
        <div className="md:col-span-4 reveal">
          <div className="bg-neo-black text-white border-4 border-black shadow-hard p-6 max-w-xs mx-auto md:max-w-none relative">
            <div className="flex items-center justify-between border-b-2 border-white/20 pb-3 mb-5">
              <span className="bg-neo-yellow text-black px-2 py-0.5 font-mono text-xs font-bold border border-black">
                DEV_ID // 2028
              </span>
              <span className="font-mono text-xs text-neo-green font-bold">
                CGPA {PROFILE.cgpa}
              </span>
            </div>

            <div className="aspect-square bg-neo-white border-4 border-black flex flex-col items-center justify-center p-4 mb-5 relative overflow-hidden">
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-15"
                style={{
                  backgroundImage:
                    "radial-gradient(#000 1.5px, transparent 1.5px)",
                  backgroundSize: "16px 16px",
                }}
              />
              <span className="font-display font-black text-6xl sm:text-7xl text-neo-black tracking-tighter relative z-10">
                AS.
              </span>
              <span className="mt-2 bg-neo-blue text-white px-2.5 py-0.5 font-mono text-xs font-bold border-2 border-black relative z-10">
                AYUSH SHUKLA
              </span>
            </div>

            <div className="font-mono text-xs space-y-1.5 text-gray-300">
              <p>
                <span className="text-neo-yellow font-bold">DEGREE:</span> B.Tech
                CSE
              </p>
              <p>
                <span className="text-neo-yellow font-bold">INSTITUTE:</span>{" "}
                SRM University, AP
              </p>
              <p>
                <span className="text-neo-yellow font-bold">TERM:</span>{" "}
                {PROFILE.graduation}
              </p>
            </div>
          </div>
        </div>

        <div className="md:col-span-8 flex flex-col justify-center reveal">
          <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-neo-purple mb-2">
            {"/// ABOUT_ME"}
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black uppercase mb-5 tracking-tight">
            Building practical software &amp; ML systems.
          </h2>
          <p className="font-mono text-base md:text-lg leading-relaxed mb-4">
            {PROFILE.aboutLead}
          </p>
          <p className="font-mono text-sm md:text-base leading-relaxed text-gray-700 mb-6">
            {PROFILE.aboutBody}
          </p>

          <ul className="font-mono text-sm md:text-base mb-7 text-gray-800 border-l-4 border-neo-purple pl-4 space-y-2">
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
