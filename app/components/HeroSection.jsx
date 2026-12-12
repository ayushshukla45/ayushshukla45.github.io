import { PROFILE } from "../data/portfolio";

export default function HeroSection() {
  return (
    <>
      <section
        id="top"
        className="min-h-screen flex flex-col justify-center items-center px-4 pt-28 pb-14 relative overflow-hidden border-b-4 border-black"
      >
        <div
          aria-hidden="true"
          className="hero-deco absolute top-1/3 left-[8%] w-14 h-14 bg-neo-blue border-4 border-black shadow-hard animate-bounce hidden lg:block rotate-12"
        />
        <div
          aria-hidden="true"
          className="hero-deco absolute bottom-1/4 right-[8%] w-20 h-20 bg-neo-pink rounded-full border-4 border-black shadow-hard hidden lg:block animate-pulse"
        />
        <div
          aria-hidden="true"
          className="absolute top-20 right-16 text-8xl opacity-5 font-black select-none pointer-events-none hidden md:block"
        >
          BUILD
        </div>

        <div className="relative z-10 text-center max-w-5xl w-full">
          <div className="inline-flex items-center gap-2 bg-neo-white border-2 border-black px-4 py-1.5 mb-6 shadow-hard rotate-[-1.5deg] reveal">
            <span
              className="font-mono font-bold text-neo-green bg-black px-1.5 text-xs"
              aria-hidden="true"
            >
              ●
            </span>
            <span className="font-mono font-bold text-xs sm:text-sm uppercase tracking-wide">
              {PROFILE.availability}
            </span>
          </div>

          <p className="font-mono font-bold text-sm sm:text-base md:text-lg uppercase tracking-[0.2em] mb-3 reveal">
            {PROFILE.name} · B.Tech CSE @ {PROFILE.university}
          </p>

          <h1
            className="hero-title leading-[0.88] font-black uppercase tracking-tighter mb-6 reveal"
            style={{ fontSize: "clamp(2.5rem, 11vw, 8.75rem)" }}
          >
            {PROFILE.headlineTop}
            <br />
            <span
              className="text-white"
              style={{ WebkitTextStroke: "3px black" }}
            >
              {PROFILE.headlineBottom}
            </span>
          </h1>

          <div className="hero-subtitle font-mono text-sm sm:text-base md:text-lg max-w-2xl mx-auto mb-10 bg-neo-yellow border-2 border-black p-4 md:p-5 shadow-hard reveal">
            <p className="mb-2 leading-relaxed">
              I design and build full-stack web applications and applied
              machine learning tools focused on practical user problems.
            </p>
            <p className="font-bold text-xs sm:text-sm uppercase tracking-wider">
              React · TypeScript · Python · Scikit-learn · MERN
            </p>
          </div>

          <div className="flex flex-col sm:flex-row justify-center items-stretch sm:items-center gap-4 md:gap-5 reveal px-2">
            <a
              href="#projects"
              className="bg-black text-white border-2 border-black px-7 md:px-9 py-4 text-base md:text-lg font-black uppercase shadow-hard hover:bg-neo-green hover:text-black hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all cursor-hover text-center"
            >
              View Projects
            </a>
            <a
              href={PROFILE.resumePath}
              download="Ayush_Shukla_Resume.pdf"
              className="bg-neo-white text-black border-2 border-black px-7 md:px-9 py-4 text-base md:text-lg font-black uppercase shadow-hard hover:bg-neo-pink hover:text-black hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all cursor-hover flex items-center justify-center gap-2"
            >
              <i className="ri-download-line" aria-hidden="true" />
              Download Resume
            </a>
            <a
              href="#contact"
              className="bg-neo-blue text-white border-2 border-black px-7 md:px-9 py-4 text-base md:text-lg font-black uppercase shadow-hard hover:bg-neo-yellow hover:text-black hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all cursor-hover text-center"
            >
              Contact Me
            </a>
          </div>
        </div>
      </section>

      <div
        className="border-b-4 border-black bg-neo-blue py-3 relative z-20 overflow-hidden"
        aria-hidden="true"
      >
        <div className="marquee-container">
          <div className="marquee-content ticker-line font-mono font-bold text-base md:text-xl text-white">
            <span style={{ whiteSpace: "nowrap", paddingRight: "4rem" }}>
              {"/// FULL-STACK DEVELOPMENT /// APPLIED MACHINE LEARNING /// REACT & TYPESCRIPT /// DATA SCIENCE /// PROBLEM SOLVING /// OPEN TO INTERNSHIPS ///"}
            </span>
            <span
              style={{ whiteSpace: "nowrap", paddingRight: "4rem" }}
              aria-hidden="true"
            >
              {"/// FULL-STACK DEVELOPMENT /// APPLIED MACHINE LEARNING /// REACT & TYPESCRIPT /// DATA SCIENCE /// PROBLEM SOLVING /// OPEN TO INTERNSHIPS ///"}
            </span>
          </div>
        </div>
      </div>
    </>
  );
}
