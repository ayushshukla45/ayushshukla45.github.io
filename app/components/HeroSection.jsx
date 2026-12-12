import { PROFILE } from "../data/portfolio";

export default function HeroSection() {
  return (
    <section
      id="top"
      className="pt-28 sm:pt-32 pb-10 md:pb-12 px-4 sm:px-6 lg:px-16 min-[1440px]:px-4 relative overflow-x-clip"
    >
      {/* Animated Neo-Brutalist geometric accents & BUILD watermark */}
      <div
        aria-hidden="true"
        className="hero-deco absolute top-52 left-2 min-[1440px]:left-4 w-11 h-11 bg-neo-blue border-4 border-black shadow-hard animate-bounce hidden lg:block rotate-12 z-0"
      />
      <div
        aria-hidden="true"
        className="hero-deco absolute bottom-8 right-2 min-[1440px]:right-4 w-16 h-16 bg-neo-pink rounded-full border-4 border-black shadow-hard hidden lg:block animate-pulse z-0"
      />
      <div
        aria-hidden="true"
        className="absolute top-16 right-10 text-7xl xl:text-8xl opacity-[0.06] font-black select-none pointer-events-none hidden lg:block z-0"
      >
        BUILD
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center relative z-10">
        {/* Left column: identity, stacked typography, summary, and primary CTAs */}
        <div className="lg:col-span-7 text-left">
          <div className="inline-flex items-center gap-2 bg-white border-2 border-black px-3.5 py-1.5 mb-5 shadow-hard-sm reveal">
            <span
              className="w-2.5 h-2.5 rounded-full bg-neo-green border border-black shrink-0"
              aria-hidden="true"
            />
            <span className="font-mono font-bold text-[11px] sm:text-xs uppercase tracking-wider text-neo-black">
              {PROFILE.availability}
            </span>
          </div>

          <p className="font-display font-black text-3xl sm:text-4xl lg:text-5xl uppercase tracking-tight text-neo-black mb-1 reveal">
            {PROFILE.name}
          </p>

          <h1
            className="hero-title leading-[0.9] font-black uppercase tracking-tighter mb-6 reveal"
            style={{ fontSize: "clamp(2.5rem, 6vw, 5.25rem)" }}
          >
            {PROFILE.headlineTop}
            <br />
            <span
              className="text-white"
              style={{ WebkitTextStroke: "2.5px black" }}
            >
              {PROFILE.headlineBottom}
            </span>
          </h1>

          <div className="bg-white border-l-4 border-neo-yellow px-4 py-3 max-w-xl mb-7 shadow-hard-sm reveal">
            <p className="font-mono text-sm sm:text-base text-gray-800 leading-relaxed">
              I design and build full-stack web applications and applied machine
              learning tools focused on practical user problems.
            </p>
            <p className="mt-2 font-mono font-bold text-[11px] sm:text-xs uppercase tracking-wider text-neo-black">
              REACT · TYPESCRIPT · PYTHON · SCIKIT-LEARN · MERN
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4 reveal">
            <a
              href="#projects"
              className="bg-neo-black text-white border-2 border-black px-5 sm:px-6 py-3 text-xs sm:text-sm font-black uppercase shadow-hard-sm hover:bg-neo-green hover:text-black hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none active:translate-x-0.5 active:translate-y-0.5 active:shadow-none focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-neo-blue focus-visible:outline-offset-2 transition-all cursor-hover"
            >
              View Projects
            </a>
            <a
              href={PROFILE.resumePath}
              download="Ayush_Shukla_Resume.pdf"
              className="bg-white text-black border-2 border-black px-5 sm:px-6 py-3 text-xs sm:text-sm font-black uppercase shadow-hard-sm hover:bg-neo-yellow hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none active:translate-x-0.5 active:translate-y-0.5 active:shadow-none focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-neo-blue focus-visible:outline-offset-2 transition-all cursor-hover inline-flex items-center gap-2"
            >
              <i className="ri-download-line" aria-hidden="true" />
              Download Resume
            </a>
            <a
              href="#contact"
              className="bg-neo-blue text-white border-2 border-black px-5 sm:px-6 py-3 text-xs sm:text-sm font-black uppercase shadow-hard-sm hover:bg-neo-black hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none active:translate-x-0.5 active:translate-y-0.5 active:shadow-none focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-neo-blue focus-visible:outline-offset-2 transition-all cursor-hover"
            >
              Contact Me
            </a>
          </div>
        </div>

        {/* Right column: framed B&W portrait & academic profile card */}
        <div className="lg:col-span-5 reveal">
          <div className="max-w-sm lg:max-w-[380px] mx-auto lg:ml-auto lg:mr-0 bg-white border-4 border-black shadow-hard-lg">
            <div className="bg-neo-black text-white px-4 py-2.5 flex items-center justify-between gap-2 border-b-4 border-black">
              <span className="font-mono text-xs font-bold tracking-wide text-white">
                DEV_ID // 2028
              </span>
              <span className="font-mono text-xs font-bold text-white">
                CGPA: {PROFILE.cgpa}
              </span>
            </div>

            <div className="aspect-square bg-white overflow-hidden">
              <img
                src={PROFILE.portraitPath}
                alt={PROFILE.portraitAlt}
                width={1024}
                height={1024}
                loading="eager"
                className="w-full h-full object-cover object-top block grayscale"
              />
            </div>

            <div className="bg-white border-t-4 border-black px-4 py-3.5 font-mono text-xs sm:text-[13px] space-y-1 text-neo-black">
              <p>
                <span className="font-bold">DEGREE:</span> {PROFILE.degreeShort}
              </p>
              <p>
                <span className="font-bold">INSTITUTE:</span>{" "}
                {PROFILE.university}
              </p>
              <p>
                <span className="font-bold">TERM:</span> {PROFILE.graduation}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
