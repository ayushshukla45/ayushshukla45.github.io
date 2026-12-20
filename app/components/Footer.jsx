import { PROFILE } from "../data/portfolio";

export default function Footer() {
  return (
    <footer
      aria-label="Site footer"
      className="bg-black text-white py-12 md:py-16 px-4 border-t-8 border-neo-green font-mono relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12 relative z-10 footer-grid">
        <div className="col-span-1 sm:col-span-2">
          <h2 className="text-3xl md:text-4xl font-black mb-4 text-white">
            {PROFILE.shortName}
          </h2>
          <p className="text-gray-300 max-w-md text-sm md:text-base leading-relaxed">
            {PROFILE.name} — Computer Science &amp; Engineering undergraduate at{" "}
            {PROFILE.university}. Building full-stack applications and applied
            machine learning tools.
          </p>
        </div>

        <nav aria-labelledby="footer-nav-heading">
          <h3
            id="footer-nav-heading"
            className="font-bold text-neo-green mb-4 border-b border-gray-700 pb-2 uppercase"
          >
            Navigation
          </h3>
          <ul className="space-y-2 text-gray-300 text-sm">
            <li>
              <a
                href="#top"
                className="hover:text-white hover:underline decoration-neo-pink decoration-2"
              >
                Home
              </a>
            </li>
            <li>
              <a
                href="#about"
                className="hover:text-white hover:underline decoration-neo-pink decoration-2"
              >
                About
              </a>
            </li>
            <li>
              <a
                href="#skills"
                className="hover:text-white hover:underline decoration-neo-pink decoration-2"
              >
                Tech Stack
              </a>
            </li>
            <li>
              <a
                href="#experience"
                className="hover:text-white hover:underline decoration-neo-pink decoration-2"
              >
                Experience &amp; Achievements
              </a>
            </li>
            <li>
              <a
                href="#projects"
                className="hover:text-white hover:underline decoration-neo-pink decoration-2"
              >
                Projects
              </a>
            </li>
            <li>
              <a
                href="#contact"
                className="hover:text-white hover:underline decoration-neo-pink decoration-2"
              >
                Contact
              </a>
            </li>
          </ul>
        </nav>

        <div>
          <h3
            id="footer-profiles-heading"
            className="font-bold text-neo-green mb-4 border-b border-gray-700 pb-2 uppercase"
          >
            Profiles
          </h3>
          <ul
            aria-labelledby="footer-profiles-heading"
            className="space-y-2.5 text-sm"
          >
            {PROFILE.socials.map((social) => {
              const isExternal = social.url.startsWith("http");
              return (
                <li key={social.name}>
                  <a
                    href={social.url}
                    target={isExternal ? "_blank" : undefined}
                    rel={isExternal ? "noopener noreferrer" : undefined}
                    aria-label={`${social.name} (${social.handle})${
                      isExternal ? " — opens in a new tab" : ""
                    }`}
                    className="text-gray-300 hover:text-neo-yellow transition-colors flex items-center justify-between border border-white/15 px-3 py-1.5 hover:border-neo-yellow"
                  >
                    <span className="font-bold">{social.name}</span>
                    <span className="text-xs text-gray-400">
                      {social.handle}
                    </span>
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      </div>

      <div className="max-w-7xl mx-auto text-center mt-10 md:mt-14 pt-6 border-t border-gray-800 text-gray-400 text-xs md:text-sm relative z-10">
        <p>
          © 2026 {PROFILE.name} · Built with Next.js &amp; Tailwind CSS · Hosted
          on GitHub Pages
        </p>
      </div>
    </footer>
  );
}
