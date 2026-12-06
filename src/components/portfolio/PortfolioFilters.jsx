"use client";
import { useTranslations } from "next-intl";

const technologies = ["All", "Next.js", "React.js", "JavaScript", "HTML & CSS"];

export default function PortfolioFilters({
  selectedTechnology,
  setSelectedTechnology,
  selectedYear,
  setSelectedYear,
  years,
}) {
  const t = useTranslations("PortfolioPage");

  return (
    <div className="portfolio-filters">
      {/* Technology Filter */}
      <div className="portfolio-filter-group">
        <h3>{t("filterTitle")}</h3>

        <div className="portfolio-filter-options">
          {technologies.map((tech) => (
            <button
              key={tech}
              type="button"
              onClick={() => setSelectedTechnology(tech)}
              className={
                selectedTechnology === tech
                  ? "portfolio-filter-button active"
                  : "portfolio-filter-button"
              }
            >
              {tech}
            </button>
          ))}
        </div>
      </div>

      {/* Year Filter */}
      <div className="portfolio-filter-group portfolio-year-filter">
        <h3>{t("filterYear")}</h3>

        <select
          value={selectedYear}
          onChange={(e) => setSelectedYear(e.target.value)}
          aria-label="Filter projects by year"
        >
          <option value="all">{t("filterAllYear")}</option>

          {years.map((year) => (
            <option key={year} value={String(year)}>
              {year}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
