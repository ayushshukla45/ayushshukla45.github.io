import { PROFILE } from "../data/portfolio";

export default function HeroSection() {
  return (
    <section
      id="top"
      className="mt-20 min-h-[calc(100vh-80px)] py-8 pt-16 lg:pt-8 px-8 flex items-center relative overflow-x-clip scroll-mt-20"
    >
      <div className="w-full max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-[minmax(0,1fr)_520px] gap-8 lg:gap-16 items-stretch relative z-10">
        {/* Left column: flex-col, left-aligned, centered vertically on desktop; dissolves on <1024px so photo sits after title */}
        <div className="contents lg:flex lg:flex-col lg:items-start lg:justify-center lg:col-start-1 lg:row-start-1 min-w-0 relative z-10">
          <div className="order-1 lg:order-none w-full max-w-[720px] text-left relative">
            {/* Blue square: 40px, left edge of hero, 24px above badge */}
            <div
              aria-hidden="true"
              className="hero-deco absolute left-0 bottom-[calc(100%+24px)] w-10 h-10 bg-[#2563EB] border-2 border-[#111] shadow-[5px_5px_0_#111] rotate-12 animate-bounce motion-reduce:animate-none pointer-events-none z-0"
            />

            <div className="inline-flex items-center gap-2 bg-white border-2 border-[#111] px-3.5 py-1.5 mb-6 shadow-[5px_5px_0_#111]">
              <span
                className="w-2.5 h-2.5 rounded-full bg-neo-green border border-[#111] shrink-0"
                aria-hidden="true"
              />
              <span className="font-mono font-bold text-[11px] sm:text-xs uppercase tracking-wider text-[#111]">
                {PROFILE.availability}
              </span>
            </div>

            <p className="font-display text-[32px] leading-tight font-extrabold tracking-tight uppercase text-[#111] mb-2">
              {PROFILE.name}
            </p>

            <h1 className="hero-title leading-[0.95] font-black uppercase tracking-tighter text-[#111]">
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

          <div className="order-3 lg:order-none w-full max-w-[720px] lg:mt-8">
            <div className="bg-[#FFF04B] border-2 border-[#111] shadow-[5px_5px_0_#111] px-5 py-4 mb-7 w-full">
              <p className="font-mono text-sm sm:text-base text-[#111] font-medium leading-relaxed mb-2.5">
                I design and build full-stack web applications and applied
                machine learning tools focused on practical user problems.
              </p>
              <p className="font-mono font-bold text-xs uppercase tracking-wider text-[#111]">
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

        {/* Right column: portrait card — sits after title below 1024px, stretches badge-top to buttons-bottom on desktop */}
        <div className="order-2 lg:order-none lg:col-start-2 lg:row-start-1 w-full max-w-[420px] lg:max-w-none mx-auto lg:mx-0 flex flex-col relative z-10">
          <div className="relative isolate flex-1 flex flex-col">
            {/* Background CODE word behind card: "CO" left of card, "DE" top half above top card edge */}
            <span
              aria-hidden="true"
              className="hidden lg:block font-display font-black uppercase text-[160px] leading-none tracking-tighter text-[#EFEBE0] select-none pointer-events-none absolute -top-[74px] -left-[186px] z-0"
            >
              CODE
            </span>

            {/* Pink circle: behind card, 68px desktop / 48px mobile, proportional corner accent */}
            <div
              aria-hidden="true"
              className="hero-deco absolute -right-5 -bottom-5 lg:-right-[26px] lg:-bottom-[26px] w-12 h-12 lg:w-[68px] lg:h-[68px] z-0 bg-neo-pink rounded-full border-2 border-[#111] shadow-[5px_5px_0_#111] animate-pulse motion-reduce:animate-none pointer-events-none"
            />

            <div className="relative z-[1] bg-white border-2 border-[#111] shadow-[5px_5px_0_#111] flex-1 flex flex-col">
              <div className="bg-[#111] text-white px-4 py-2.5 flex items-center justify-between gap-2 border-b-2 border-[#111] shrink-0">
                <span className="font-mono text-xs font-bold tracking-wide text-white">
                  DEV_ID // 2028
                </span>
                <span className="font-mono text-xs font-bold text-white">
                  CGPA: {PROFILE.cgpa}
                </span>
              </div>

              <div className="aspect-square lg:aspect-auto lg:flex-1 lg:min-h-0 bg-white overflow-hidden relative">
                <div className="w-full h-full lg:absolute lg:inset-0 flex items-end justify-center bg-white">
                  <div className="w-full h-full lg:w-auto lg:h-full max-w-full aspect-square overflow-hidden">
                    <img
                      src={PROFILE.portraitPath}
                      alt={PROFILE.portraitAlt}
                      width={1024}
                      height={1024}
                      loading="eager"
                      className="w-full h-full object-cover object-bottom bg-white block grayscale scale-[1.06]"
                    />
                  </div>
                </div>
              </div>

              <div className="bg-white border-t-2 border-[#111] px-4 py-3 font-mono text-xs sm:text-[13px] space-y-1 text-[#111] shrink-0">
                <p>
                  <span className="font-bold">DEGREE:</span>{" "}
                  {PROFILE.degreeShort}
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
      </div>
    </section>
  );
}
