import Image from "next/image";
import Link from "next/link";
import { FaGithub } from "react-icons/fa";
import { ExternalLink, ArrowUpRight, Code2 } from "lucide-react";

import projects from "@/data/projects";
import "./portfolio.css";
import ProjectCard from "./ProjectCard";

export default function Portfolio() {
  return (
    <section
      id="portfolio"
      className="portfolio-section my-5 rounded-[28px] w-full px-5 py-12 sm:px-8 lg:px-10 lg:py-24"
    >
      <div className="mx-auto  max-w-[1280px]">
        {/* Heading */}
        <div className="mb-16">
          <p className="portfolio-subtitle mb-3 text-sm font-bold uppercase tracking-[3px]">
            My Recent Work
          </p>

          <h2 className="portfolio-heading text-4xl font-extrabold tracking-tight sm:text-5xl">
            Selected <span className="portfolio-highlight">Projects.</span>
          </h2>

          <p className="portfolio-description mt-5 max-w-[600px] text-base leading-8">
            Here are some of the projects I have worked on, showcasing my skills
            and experience in web development.
          </p>
        </div>

        {/* Project Cards */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {projects
            .filter((project) => project.featured === true)
            .map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
        </div>

        {/* Load More Projects */}
        <div className="portfolio-load-more mt-16 flex flex-col items-center text-center">
          <p className="portfolio-load-description mb-5 max-w-md text-sm leading-7">
            Want to see more of my work? Explore my full portfolio to discover
            more projects, ideas and creative solutions.
          </p>

          <Link
            href="/portfolio"
            className="portfolio-load-button group inline-flex items-center gap-3 rounded-xl px-7 py-4 text-sm font-bold"
          >
            Load More Projects
            <ArrowUpRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}

//  <article
//               key={project.id}
//               className="portfolio-card group overflow-hidden rounded-2xl border transition-all duration-300 hover:-translate-y-2"
//             >
//               {/* Project Image */}
//               <div className="portfolio-image relative flex aspect-[16/11] items-center justify-center overflow-hidden">
//                 {project.image ? (
//                   <Image
//                     src={project.image}
//                     alt={project.title}
//                     fill
//                     sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
//                     className="object-cover transition-transform duration-500 group-hover:scale-105"
//                   />
//                 ) : (
//                   <div className="portfolio-placeholder flex h-full w-full flex-col items-center justify-center gap-4">
//                     <div className="portfolio-placeholder-icon flex h-20 w-20 items-center justify-center rounded-2xl">
//                       <Code2 size={38} />
//                     </div>

//                     <span className="portfolio-placeholder-text text-sm font-semibold tracking-wide">
//                       PROJECT PREVIEW
//                     </span>
//                   </div>
//                 )}

//                 {/* <span className="portfolio-project-number absolute right-5 top-5 rounded-lg px-3 py-2 text-xs font-bold">
//                   0{project.id}
//                 </span> */}
//               </div>

//               {/* Project Content */}
//               <div className="p-6">
//                 <h3 className="portfolio-card-heading mb-3 text-xl font-bold">
//                   {project.title}
//                 </h3>

//                 <p className="portfolio-description mb-6 text-sm leading-7">
//                   {project.description}
//                 </p>

//                 {/* Technologies */}
//                 <div className="mb-7 flex flex-wrap gap-2">
//                   {project.technologies.map((tech) => (
//                     <span
//                       key={tech}
//                       className="portfolio-tag rounded-md px-3 py-2 text-xs font-semibold"
//                     >
//                       {tech}
//                     </span>
//                   ))}
//                 </div>

//                 {/* Project Links */}
//                 <div className="portfolio-links flex items-center gap-5 border-t pt-5">
//                   {project.githubUrl ? (
//                     <a
//                       href={project.githubUrl}
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       className="portfolio-link inline-flex items-center gap-2 text-sm font-semibold transition-colors"
//                     >
//                       <FaGithub size={20} />
//                       GitHub
//                     </a>
//                   ) : (
//                     <span className="portfolio-link-disabled inline-flex items-center gap-2 text-sm font-semibold">
//                       <FaGithub size={20} />
//                       GitHub
//                     </span>
//                   )}

//                   {project.demoUrl ? (
//                     <a
//                       href={project.demoUrl}
//                       target="_blank"
//                       rel="noopener noreferrer"
//                       className="portfolio-demo inline-flex items-center gap-2 text-sm font-semibold transition-colors"
//                     >
//                       Live Demo
//                       <ExternalLink size={16} />
//                     </a>
//                   ) : (
//                     <span className="portfolio-link-disabled inline-flex items-center gap-2 text-sm font-semibold">
//                       Live Demo
//                       <ExternalLink size={16} />
//                     </span>
//                   )}
//                 </div>
//               </div>
//             </article>
