"use client";

import { useRef, useState } from "react";

export default function ExperienceCard({ exp }) {
  const [expanded, setExpanded] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const toggleBtnRef = useRef(null);
  const breakdown = exp.technicalBreakdown;
  const panelId = `experience-breakdown-${exp.id}`;

  function handleBreakdownKeyDown(e) {
    if (e.key === "Escape" && expanded) {
      e.stopPropagation();
      setExpanded(false);
      toggleBtnRef.current?.focus();
    }
  }

  async function handleCopyCredential() {
    if (!exp.credentialCode) return;
    try {
      await navigator.clipboard.writeText(exp.credentialCode);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 2500);
    } catch {
      setCopiedCode(false);
    }
  }

  return (
    <article className="reveal relative pl-7 sm:pl-10 md:pl-14 timeline-entry">
      <div
        aria-hidden="true"
        className={`timeline-dot absolute -left-[14px] top-6 w-6 h-6 ${exp.accent} border-4 border-black`}
      />
      <div className="bg-white border-4 border-black p-5 sm:p-6 md:p-8 shadow-hard hover:shadow-hard-xl transition-all">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b-2 border-dashed border-gray-300 pb-4 mb-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              {exp.credentialTier && (
                <span
                  className={`inline-block font-mono text-[10px] sm:text-[11px] font-bold border border-black px-2 py-0.5 uppercase ${exp.tierStyle || "bg-neo-yellow text-black"}`}
                >
                  {exp.credentialTier}
                </span>
              )}
              <span className="inline-block font-mono text-[10px] sm:text-[11px] font-bold bg-neo-white text-[#111] border border-black px-2 py-0.5">
                {exp.badge}
              </span>
              {exp.credentialCode && (
                <>
                  <button
                    type="button"
                    onClick={handleCopyCredential}
                    aria-label={`Copy certificate reference ${exp.credentialCode}`}
                    className="inline-flex items-center gap-1 font-mono text-[10px] sm:text-[11px] font-bold bg-white text-[#111] hover:bg-neo-green border border-black px-2 py-0.5 uppercase transition-colors cursor-hover focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-neo-blue focus-visible:outline-offset-2"
                  >
                    <i
                      className={copiedCode ? "ri-check-line" : "ri-file-copy-line"}
                      aria-hidden="true"
                    />
                    <span>{copiedCode ? "Copied Ref" : "Copy Ref"}</span>
                  </button>
                  <span className="sr-only" aria-live="polite">
                    {copiedCode
                      ? `Certificate reference ${exp.credentialCode} copied to clipboard.`
                      : ""}
                  </span>
                </>
              )}
            </div>

            <h3 className="text-xl sm:text-2xl md:text-3xl font-black uppercase tracking-tight">
              {exp.role}
            </h3>
            <p className="font-mono text-base md:text-lg font-bold text-neo-blue mt-1">
              @ {exp.organization}
            </p>
            {exp.program && (
              <p className="font-mono text-xs text-gray-600 mt-0.5">
                {exp.program}
              </p>
            )}
          </div>

          <div className="flex flex-col md:items-end gap-1 shrink-0">
            <span className="font-mono font-bold bg-neo-black text-white px-3 py-1 text-xs sm:text-sm whitespace-nowrap self-start md:self-auto">
              {exp.period}
            </span>
            <span className="font-mono text-xs text-gray-600">
              {exp.location}
            </span>
          </div>
        </div>

        <ul className="list-disc pl-5 font-mono text-sm md:text-base text-gray-800 space-y-2 leading-relaxed">
          {exp.highlights.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>

        {breakdown && (
          <div
            className="mt-5 pt-4 border-t-2 border-dashed border-gray-300"
            onKeyDown={handleBreakdownKeyDown}
          >
            <button
              ref={toggleBtnRef}
              type="button"
              aria-expanded={expanded}
              aria-controls={panelId}
              onClick={() => setExpanded((prev) => !prev)}
              className="inline-flex items-center gap-2 bg-neo-black text-white hover:bg-neo-yellow hover:text-black border-2 border-black px-3.5 py-2 font-mono text-xs font-bold uppercase shadow-hard-sm transition-colors cursor-hover focus-visible:outline focus-visible:outline-[3px] focus-visible:outline-neo-blue focus-visible:outline-offset-2"
            >
              <span>
                {expanded
                  ? `Hide ${breakdown.projectTitle} Breakdown`
                  : `Inspect ${breakdown.projectTitle} Breakdown`}
              </span>
              <i
                className={
                  expanded ? "ri-arrow-up-s-line" : "ri-arrow-down-s-line"
                }
                aria-hidden="true"
              />
            </button>

            <div
              id={panelId}
              hidden={!expanded}
              className="mt-4 border-2 border-black bg-neo-white p-4 sm:p-5 space-y-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-black/20 pb-3">
                <p className="font-mono text-xs font-black uppercase tracking-wider text-[#111]">
                  {`/// ${breakdown.projectTitle} · VERIFIED STACK`}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {breakdown.metrics.map((metric) => (
                    <span
                      key={metric}
                      className="font-mono text-[10px] font-bold bg-neo-yellow text-black border border-black px-2 py-0.5"
                    >
                      {metric}
                    </span>
                  ))}
                </div>
              </div>

              <ul className="flex flex-wrap gap-1.5">
                {breakdown.stack.map((tech) => (
                  <li
                    key={tech}
                    className="font-mono text-[11px] font-bold bg-white text-[#111] border border-black px-2 py-0.5"
                  >
                    {tech}
                  </li>
                ))}
              </ul>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {breakdown.modules.map((mod) => (
                  <div
                    key={mod.area}
                    className="bg-white border-2 border-black p-3"
                  >
                    <p className="font-mono text-xs font-black uppercase text-neo-blue mb-1">
                      {mod.area}
                    </p>
                    <p className="font-mono text-xs text-gray-800 leading-relaxed">
                      {mod.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
