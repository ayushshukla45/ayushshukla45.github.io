export default function ProjectCard({
  project,
  featured = false,
  revealed = false,
}) {
  return (
    <article
      aria-labelledby={`project-heading-${project.id}`}
      className={`${revealed ? "reveal active" : "reveal"} group bg-white border-4 border-black p-4 sm:p-5 shadow-hard hover:shadow-hard-xl transition-all flex flex-col h-full`}
    >
      <div className="bg-black border-2 border-black aspect-video relative overflow-hidden mb-5">
        <img
          src={project.image}
          alt={project.imageAlt}
          width={project.imageWidth}
          height={project.imageHeight}
          loading={featured ? "eager" : "lazy"}
          decoding="async"
          className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-300"
        />
      </div>

      <div className="flex flex-col sm:flex-row justify-between items-start gap-4 flex-1">
        <div className="flex-1 min-w-0">
          <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-neo-purple mb-1">
            {project.tag}
          </p>
          <h3
            id={`project-heading-${project.id}`}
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

          <ul
            aria-label={`${project.title} technologies`}
            className="flex gap-1.5 font-mono text-[11px] font-bold flex-wrap"
          >
            {project.tech.map((tech) => (
              <li key={tech} className="bg-neo-black text-white px-2 py-1">
                <span>{tech}</span>
              </li>
            ))}
          </ul>
        </div>

        <div
          role="group"
          aria-label={`${project.title} links`}
          className="flex flex-row sm:flex-col gap-3 self-start shrink-0 pt-1"
        >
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
