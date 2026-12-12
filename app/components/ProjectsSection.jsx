"use client";

import { useState } from "react";
import { ADDITIONAL_PROJECTS, FEATURED_PROJECTS } from "../data/portfolio";

function ProjectCard({ project, featured = false }) {
  return (
    <article className="reveal group bg-white border-4 border-black p-4 sm:p-6 shadow-hard hover:shadow-hard-xl transition-all flex flex-col justify-between">
      <div>
        <div className="bg-neo-black border-2 border-black aspect-video relative overflow-hidden mb-5">
          <img
            src={project.image}
            alt={project.imageAlt}
            loading={featured ? "eager" : "lazy"}
            className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-300"
          />
          <span className="absolute top-2 left-2 bg-neo-yellow text-black font-mono text-[10px] font-bold px-2 py-0.5 border-2 border-black">
            {project.tag}
          </span>
        </div>

        <h3
          className={`text-2xl sm:text-3xl font-black uppercase tracking-tight mb-2 transition-colors ${project.accent}`}
        >
          {project.title}
        </h3>

        <p className="font-mono text-xs sm:text-sm font-bold text-neo-black bg-neo-white border-l-4 border-black pl-3 py-1.5 mb-3">
          {project.problem}
        </p>

        <p className="font-mono text-xs sm:text-sm text-gray-700 leading-relaxed mb-4">
          {project.description}
        </p>
      </div>

      <div>
        <div className="flex gap-1.5 font-mono text-[11px] font-bold flex-wrap mb-5">
          {project.tech.map((tech) => (
            <span
              key={tech}
              className="bg-neo-black text-white px-2 py-1 border border-black"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex flex-wrap gap-3 pt-3 border-t-2 border-dashed border-gray-300">
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} source code on GitHub`}
              className="inline-flex items-center gap-2 border-2 border-black bg-neo-green text-black px-4 py-2 font-mono text-xs sm:text-sm font-black uppercase hover:bg-black hover:text-white transition-all cursor-hover shadow-hard-sm"
            >
              <i className="ri-github-fill text-lg" aria-hidden="true" />
              GitHub
            </a>
          )}
          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open ${project.title} live demo`}
              className="inline-flex items-center gap-2 border-2 border-black bg-neo-yellow text-black px-4 py-2 font-mono text-xs sm:text-sm font-black uppercase hover:bg-black hover:text-white transition-all cursor-hover shadow-hard-sm"
            >
              <i className="ri-external-link-line text-lg" aria-hidden="true" />
              Live Demo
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
      className="py-16 md:py-24 bg-neo-yellow border-t-4 border-black px-4 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 md:mb-14 gap-4">
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-[0.2em] text-black mb-2">
              {"/// SELECTED_ENGINEERING_WORK"}
            </p>
            <h2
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

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {FEATURED_PROJECTS.map((project, idx) => (
            <div
              key={project.id}
              className={idx === 0 ? "lg:col-span-2" : ""}
            >
              <ProjectCard project={project} featured />
            </div>
          ))}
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
            className={`grid grid-cols-1 md:grid-cols-2 gap-6 ${
              showMore ? "" : "hidden"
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
