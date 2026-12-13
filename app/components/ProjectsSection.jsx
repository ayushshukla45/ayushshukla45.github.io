"use client";

import { useState } from "react";
import { ADDITIONAL_PROJECTS, FEATURED_PROJECTS } from "../data/portfolio";
import SectionEyebrow from "./ui/SectionEyebrow";

function ProjectCard({ project, featured = false }) {
  return (
    <article className="reveal group bg-white border-4 border-black p-4 sm:p-5 shadow-hard hover:shadow-hard-xl transition-all flex flex-col h-full">
      <div className="bg-black border-2 border-black aspect-video relative overflow-hidden mb-5">
        <img
          src={project.image}
          alt={project.imageAlt}
          loading={featured ? "eager" : "lazy"}
          className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-300"
        />
      </div>

      <div className="flex flex-col sm:flex-row justify-between items-start gap-4 flex-1">
        <div className="flex-1 min-w-0">
          <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-neo-purple mb-1">
            {project.tag}
          </p>
          <h3
            className={`text-2xl sm:text-3xl font-black uppercase tracking-tight leading-tight mb-2 transition-colors ${project.accent}`}
          >
            {project.title}
          </h3>
          <p className="font-mono text-xs sm:text-sm font-bold text-neo-black mb-2 leading-relaxed">
            {project.problem}
          </p>
          <p className="font-mono text-xs sm:text-sm text-gray-700 leading-relaxed mb-4">
            {project.description}
          </p>

          <div className="flex gap-1.5 font-mono text-[11px] font-bold flex-wrap">
            {project.tech.map((tech) => (
              <span key={tech} className="bg-neo-black text-white px-2 py-1">
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-row sm:flex-col gap-3 self-start shrink-0 pt-1">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} source code on GitHub`}
              title="GitHub Repository"
              className="w-12 h-12 border-2 border-black bg-neo-green text-black flex items-center justify-center hover:bg-black hover:text-white transition-all cursor-hover shadow-hard-sm"
            >
              <i className="ri-github-fill text-2xl" aria-hidden="true" />
            </a>
          )}
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${project.title} live demo`}
              title="Live Demo"
              className="w-12 h-12 border-2 border-black bg-neo-yellow text-black flex items-center justify-center hover:bg-black hover:text-white transition-all cursor-hover shadow-hard-sm"
            >
              <i className="ri-external-link-line text-2xl" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default function ProjectsSection() {
  const [showMore, setShowMore] = useState(false);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="py-16 md:py-24 bg-neo-yellow border-t-4 border-black px-4 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 md:mb-14 gap-4">
          <div>
            <SectionEyebrow className="text-black">
              {"/// SELECTED_ENGINEERING_WORK"}
            </SectionEyebrow>
            <h2
              id="projects-heading"
              className="font-black uppercase tracking-tighter text-white drop-shadow-[4px_4px_0_rgba(0,0,0,1)] leading-[0.9]"
              style={{
                fontSize: "clamp(2.5rem, 8vw, 6.5rem)",
                WebkitTextStroke: "3px black",
              }}
            >
              Featured Projects
            </h2>
          </div>
          <p className="font-mono text-xs sm:text-sm bg-white border-2 border-black px-3 py-2 shadow-hard-sm max-w-sm">
            Full-stack web apps and applied ML systems built with React,
            TypeScript, MERN, Python, and Scikit-learn.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
          {FEATURED_PROJECTS.map((project, idx) => {
            const isTrailingOdd =
              FEATURED_PROJECTS.length % 2 === 1 &&
              idx === FEATURED_PROJECTS.length - 1;
            return (
              <div
                key={project.id}
                className={
                  isTrailingOdd
                    ? "md:col-span-2 md:w-[calc(50%-1.25rem)] md:mx-auto w-full"
                    : ""
                }
              >
                <ProjectCard project={project} featured />
              </div>
            );
          })}
        </div>

        <div className="mt-12 md:mt-16">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8 pb-4 border-b-4 border-black">
            <div>
              <h3 className="text-2xl sm:text-3xl font-black uppercase tracking-tight">
                Additional Engineering Projects
              </h3>
              <p className="font-mono text-xs sm:text-sm text-black/80">
                Applied ML classification and data-structures systems.
              </p>
            </div>
            <button
              id="projects-toggle-btn"
              type="button"
              onClick={() => setShowMore((prev) => !prev)}
              aria-expanded={showMore}
              className="bg-neo-black text-white px-6 py-3 font-bold font-mono text-sm sm:text-base hover:bg-white hover:text-black border-2 border-black transition-all shadow-hard hover:shadow-none cursor-hover"
            >
              {showMore ? "HIDE ADDITIONAL ▲" : "SHOW MORE PROJECTS ▼"}
            </button>
          </div>

          <div
            className={`grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 ${showMore ? "" : "hidden"
              }`}
          >
            {ADDITIONAL_PROJECTS.map((project) => (
              <div key={project.id} className="extra-project-card">
                <ProjectCard project={project} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
