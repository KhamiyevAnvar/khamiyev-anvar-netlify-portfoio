"use client";

import { useMemo, useState } from "react";
import { ArrowUpRight, FolderOpen } from "lucide-react";

import projects from "@/data/projects";
import ProjectCard from "@/components/portfolio/ProjectCard";
import PortfolioFilters from "@/components/portfolio/PortfolioFilters";
import { useTranslations } from "next-intl";

import "./portfolio.css";

const INITIAL_PROJECTS = 6;
const LOAD_MORE_COUNT = 6;

export default function PortfolioPage() {
  const t = useTranslations("PortfolioPage");

  const [selectedTechnology, setSelectedTechnology] = useState("All");

  const [selectedYear, setSelectedYear] = useState("all");

  const [visibleCount, setVisibleCount] = useState(INITIAL_PROJECTS);

  // Available years
  const years = useMemo(() => {
    return [...new Set(projects.map((project) => project.year))]
      .filter(Boolean)
      .sort((a, b) => b - a);
  }, []);

  // Filter projects
  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const technologyMatch =
        selectedTechnology === "All" ||
        project.technologies.some((tech) => {
          if (selectedTechnology === "HTML & CSS") {
            return ["HTML", "CSS", "HTML5", "CSS3"].includes(tech);
          }

          return tech === selectedTechnology;
        });

      const yearMatch =
        selectedYear === "all" || String(project.year) === selectedYear;

      return technologyMatch && yearMatch;
    });
  }, [selectedTechnology, selectedYear]);

  const visibleProjects = filteredProjects.slice(0, visibleCount);

  const handleTechnologyChange = (technology) => {
    setSelectedTechnology(technology);
    setVisibleCount(INITIAL_PROJECTS);
  };

  const handleYearChange = (year) => {
    setSelectedYear(year);
    setVisibleCount(INITIAL_PROJECTS);
  };

  const resetFilters = () => {
    setSelectedTechnology("All");
    setSelectedYear("all");
    setVisibleCount(INITIAL_PROJECTS);
  };

  return (
    <main className="portfolio-page">
      <div className="portfolio-page-container">
        {/* Introduction */}
        <section className="portfolio-intro">
          <div className="portfolio-intro-label">
            <span />
            {t("introLabel")}
          </div>

          <h1>
            {t("title")}
            <span>{t("titleHighlight")}</span>
          </h1>

          <p>{t("description")}</p>

          <div className="portfolio-total">
            <FolderOpen size={19} />
            <strong>{projects.length}</strong>
            <span>{t("projects")}</span>
          </div>
        </section>

        {/* Filters */}
        <section className="portfolio-controls">
          <div className="portfolio-controls-heading">
            <div>
              <h2>{t("exploreTitle")}</h2>
              <p>{t("exploreDescription")}</p>
            </div>

            <span className="portfolio-results-count">
              {filteredProjects.length} {t("projectsFound")}
            </span>
          </div>

          <PortfolioFilters
            selectedTechnology={selectedTechnology}
            setSelectedTechnology={handleTechnologyChange}
            selectedYear={selectedYear}
            setSelectedYear={handleYearChange}
            years={years}
          />
        </section>

        {/* Projects */}
        <section className="portfolio-projects-section">
          {visibleProjects.length > 0 ? (
            <div className="portfolio-projects-grid">
              {visibleProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          ) : (
            <div className="portfolio-empty">
              <FolderOpen size={42} />
              <h3> {t("noProjects")}</h3>
              <p>{t("noProjectsDescription")}</p>

              <button type="button" onClick={resetFilters}>
                {t("clearFilters")}
              </button>
            </div>
          )}

          {/* Load More */}
          {visibleCount < filteredProjects.length && (
            <div className="portfolio-load-more">
              <p>
                {t("showing")}
                {visibleProjects.length} {t("of")} {filteredProjects.length}{" "}
                {t("projectsLoad")}{" "}
              </p>

              <button
                type="button"
                onClick={() =>
                  setVisibleCount((prev) => prev + LOAD_MORE_COUNT)
                }
              >
                {t("loadMore")}
                <ArrowUpRight size={18} />
              </button>
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
