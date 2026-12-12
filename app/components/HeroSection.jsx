import { PROFILE } from "../data/portfolio";

export default function HeroSection() {
  return (
    <section
      id="top"
      className="mt-20 min-h-[calc(100vh-80px)] py-6 lg:py-8 px-8 flex items-center relative overflow-x-clip scroll-mt-20"
    >
      {/* Floating geometric accents kept strictly in wide outer negative space */}
      <div
        aria-hidden="true"
        className="hero-deco absolute top-32 left-6 w-10 h-10 bg-[#2563EB] border-2 border-black shadow-[5px_5px_0_#000] animate-bounce motion-reduce:animate-none hidden min-[1600px]:block rotate-12 pointer-events-none z-0"
      />
      <div
        aria-hidden="true"
        className="hero-deco absolute top-24 right-8 w-8 h-8 bg-[#FFF04B] border-2 border-black shadow-[5px_5px_0_#000] hidden min-[1600px]:block rotate-45 animate-pulse motion-reduce:animate-none pointer-events-none z-0"
      />
      <div
        aria-hidden="true"
        className="hero-deco absolute bottom-28 right-8 w-14 h-14 bg-neo-pink rounded-full border-2 border-black shadow-[5px_5px_0_#000] hidden min-[1600px]:block animate-pulse motion-reduce:animate-none pointer-events-none z-0"
      />

      <div className="w-full max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_480px] gap-6 lg:gap-x-16 lg:gap-y-5 items-stretch relative z-10">
        {/* Block 1: availability badge, prominent name, tight display headline */}
        <div className="lg:col-start-1 lg:row-start-1 min-w-0 text-left">
          <div className="inline-flex items-center gap-2 bg-white border-2 border-[#111] px-3.5 py-1.5 mb-4 shadow-[5px_5px_0_#111]">
            <span
              className="w-2.5 h-2.5 rounded-full bg-neo-green border border-[#111] shrink-0"
              aria-hidden="true"
            />
            <span className="font-mono font-bold text-[11px] sm:text-xs uppercase tracking-wider text-[#111]">
              {PROFILE.availability}
            </span>
          </div>

          <p className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight uppercase text-[#111] mb-2">
            {PROFILE.name}
          </p>

          <h1 className="hero-title leading-[0.92] font-black uppercase tracking-tighter text-[#111]">
            {PROFILE.headlineTop}
            <br />
            <span
              className="text-white"
              style={{ WebkitTextStroke: "2.5px #111" }}
            >
              {PROFILE.headlineBottom}
            </span>
          </h1>
        </div>

        {/* Block 2: portrait card — sits after headline on mobile/tablet, stretches full height in col 2 on desktop */}
        <div className="lg:col-start-2 lg:row-start-1 lg:row-span-2 flex flex-col">
          <div className="w-full max-w-[420px] lg:max-w-none mx-auto lg:mx-0 flex-1 flex flex-col bg-white border-2 border-[#111] shadow-[5px_5px_0_#111]">
            <div className="bg-[#111] text-white px-4 py-2.5 flex items-center justify-between gap-2 border-b-2 border-[#111] shrink-0">
              <span className="font-mono text-xs font-bold tracking-wide text-white">
                DEV_ID // 2028
              </span>
              <span className="font-mono text-xs font-bold text-white">
                CGPA: {PROFILE.cgpa}
              </span>
            </div>

            <div className="flex-1 min-h-[260px] aspect-square lg:aspect-auto bg-white overflow-hidden relative">
              <img
                src={PROFILE.portraitPath}
                alt={PROFILE.portraitAlt}
                width={1024}
                height={1024}
                loading="eager"
                className="w-full h-full object-cover object-[50%_18%] block grayscale scale-[1.06]"
              />
            </div>

            <div className="bg-white border-t-2 border-[#111] px-4 py-3 font-mono text-xs sm:text-[13px] space-y-1 text-[#111] shrink-0">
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

        {/* Block 3: Neo-Brutalist yellow intro box + tech stack line and primary CTAs */}
        <div className="lg:col-start-1 lg:row-start-2 self-end min-w-0">
          <div className="bg-[#FFF04B] border-[2.5px] border-black shadow-[5px_5px_0_#000] px-5 py-4 mb-5 max-w-[60ch]">
            <p className="font-mono text-sm sm:text-base text-black font-medium leading-relaxed mb-2.5">
              I design and build full-stack web applications and applied machine
              learning tools focused on practical user problems.
            </p>
            <p className="font-mono font-bold text-xs uppercase tracking-wider text-black">
              REACT · TYPESCRIPT · PYTHON · SCIKIT-LEARN · MERN
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <a
              href="#projects"
              className="bg-[#111] text-white border-2 border-[#111] px-5 sm:px-6 py-3 text-xs sm:text-sm font-black uppercase shadow-[5px_5px_0_#111] hover:bg-neo-green hover:text-[#111] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none active:translate-x-0.5 active:translate-y-0.5 active:shadow-none focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-neo-blue focus-visible:outline-offset-2 transition-all cursor-hover"
            >
              View Projects
            </a>
            <a
              href={PROFILE.resumePath}
              download="Ayush_Shukla_Resume.pdf"
              className="bg-white text-[#111] border-2 border-[#111] px-5 sm:px-6 py-3 text-xs sm:text-sm font-black uppercase shadow-[5px_5px_0_#111] hover:bg-neo-yellow hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none active:translate-x-0.5 active:translate-y-0.5 active:shadow-none focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-neo-blue focus-visible:outline-offset-2 transition-all cursor-hover inline-flex items-center gap-2"
            >
              <i className="ri-download-line" aria-hidden="true" />
              Download Resume
            </a>
            <a
              href="#contact"
              className="bg-neo-blue text-white border-2 border-[#111] px-5 sm:px-6 py-3 text-xs sm:text-sm font-black uppercase shadow-[5px_5px_0_#111] hover:bg-[#111] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none active:translate-x-0.5 active:translate-y-0.5 active:shadow-none focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-neo-blue focus-visible:outline-offset-2 transition-all cursor-hover"
            >
              Contact Me
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
