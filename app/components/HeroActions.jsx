"use client";

import { useEffect, useRef, useState } from "react";
import { PROFILE } from "../data/portfolio";
import NeoActionLink from "./ui/NeoActionLink";

export default function HeroActions() {
  const [downloaded, setDownloaded] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  function handleResumeDownload() {
    setDownloaded(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setDownloaded(false), 2600);
  }

  return (
    <div
      role="group"
      aria-label="Primary hero actions"
      className="flex flex-wrap items-center gap-3 sm:gap-4"
    >
      <NeoActionLink
        variant="dark"
        href="#projects"
        className="px-5 sm:px-6 py-3 text-xs sm:text-sm font-black uppercase"
      >
        View Projects
      </NeoActionLink>
      <NeoActionLink
        variant="light"
        href={PROFILE.resumePath}
        download="Ayush_Shukla_Resume.pdf"
        onClick={handleResumeDownload}
        className={`px-5 sm:px-6 py-3 text-xs sm:text-sm font-black uppercase inline-flex items-center gap-2 ${
          downloaded ? "!bg-neo-green text-[#111]" : ""
        }`}
      >
        <i
          className={downloaded ? "ri-check-line" : "ri-download-line"}
          aria-hidden="true"
        />
        <span>Download Resume</span>
      </NeoActionLink>
      <NeoActionLink
        variant="blue"
        href="#contact"
        className="px-5 sm:px-6 py-3 text-xs sm:text-sm font-black uppercase"
      >
        Contact Me
      </NeoActionLink>
      <span className="sr-only" aria-live="polite">
        {downloaded
          ? "Ayush Shukla Resume PDF download started."
          : ""}
      </span>
    </div>
  );
}
