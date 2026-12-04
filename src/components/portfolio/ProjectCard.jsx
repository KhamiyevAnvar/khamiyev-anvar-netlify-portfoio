import Image from "next/image";
import { FaGithub } from "react-icons/fa";
import { ExternalLink, ArrowUpRight, Code2 } from "lucide-react";
import "./portfolio.css";

export default function ProjectCard({ project }) {
  return (
    <article className="portfolio-card group overflow-hidden rounded-2xl border transition-all duration-300 hover:-translate-y-2">
      {/* Image */}
      <div className="portfolio-image relative flex aspect-[16/11] items-center justify-center overflow-hidden">
        {project.image ? (
          <Image
            src={project.image}
            alt={project.title}
            fill
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            className="object-cover object-left  transition-transform duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="portfolio-placeholder flex h-full w-full flex-col items-center justify-center gap-4">
            <div className="portfolio-placeholder-icon flex h-20 w-20 items-center justify-center rounded-2xl">
              <Code2 size={38} />
            </div>

            <span className="portfolio-placeholder-text text-sm font-semibold tracking-wide">
              PROJECT PREVIEW
            </span>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6">
        <div className="flex items-center justify-between gap-3">
          <h3 className="portfolio-card-heading mb-3 text-xl font-bold">
            {project.title}
          </h3>

          <ArrowUpRight
            size={20}
            className="shrink-0 text-[#4568f5] transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"
          />
        </div>

        <p className="portfolio-description mb-6 text-sm leading-7">
          {project.description}
        </p>

        {/* Technologies */}
        <div className="mb-7 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="portfolio-tag rounded-md px-3 py-2 text-xs font-semibold"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="portfolio-links flex items-center gap-5 border-t pt-5">
          {project.githubUrl ? (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="portfolio-link inline-flex items-center gap-2 text-sm font-semibold transition-colors"
            >
              <FaGithub size={20} />
              GitHub
            </a>
          ) : (
            <span className="portfolio-link-disabled inline-flex items-center gap-2 text-sm font-semibold">
              <FaGithub size={20} />
              GitHub
            </span>
          )}

          {project.demoUrl ? (
            <a
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="portfolio-demo inline-flex items-center gap-2 text-sm font-semibold transition-colors"
            >
              Live Demo
              <ExternalLink size={16} />
            </a>
          ) : (
            <span className="portfolio-link-disabled inline-flex items-center gap-2 text-sm font-semibold">
              Live Demo
              <ExternalLink size={16} />
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
