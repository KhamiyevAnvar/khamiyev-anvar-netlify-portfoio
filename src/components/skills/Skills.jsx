import {
  Code2,
  Layout,
  Database,
  Wrench,
  Monitor,
  Smartphone,
  GitBranch,
  Palette,
  Server,
  Layers,
} from "lucide-react";
import { useTranslations } from "next-intl";

import "./skills.css";

// const additionalSkills = [
//   { icon: Monitor, title: "Responsive Design" },
//   { icon: Smartphone, title: "Mobile First" },
//   { icon: GitBranch, title: "Version Control" },
//   { icon: Palette, title: "UI / UX Principles" },
//   { icon: Server, title: "API Integration" },
//   { icon: Layers, title: "Component Architecture" },
// ];

export default function Skills() {
  const t = useTranslations("Skills");

  const skillGroups = [
    {
      number: "01",
      icon: Layout,
      skills: [
        "HTML5",
        "CSS3",
        "JavaScript",
        "React.js",
        "Next.js",
        "Redux Toolkit",
        "Tailwind CSS",
      ],
    },
    {
      number: "02",
      icon: Database,
      skills: ["Php", "Laravel", "REST API", "MySql"],
    },
    {
      number: "03",
      icon: Wrench,
      skills: ["Git", "GitHub", "VS Code", "npm"],
    },
  ];

  const additionalSkills = [
    { icon: Monitor },
    { icon: Smartphone },
    { icon: GitBranch },
    { icon: Palette },
    { icon: Server },
    { icon: Layers },
  ];
  return (
    <section
      id="skills"
      className="skills-section my-5 rounded-[28px] px-5 py-12 sm:px-8 lg:px-10 lg:py-24"
    >
      <div className="mx-auto max-w-[1280px]">
        {/* Heading */}
        <div className="mb-16">
          <p className="skills-subtitle mb-3 text-sm font-bold uppercase tracking-[3px]">
            {t("subtitle")}
          </p>

          <h2 className="skills-heading text-4xl font-extrabold tracking-tight sm:text-5xl">
            {t("title")}{" "}
            <span className="skills-highlight">{t("titleHighlight")}</span>
          </h2>

          <p className="skills-description mt-5 max-w-[600px] text-base leading-8">
            {t("description")}
          </p>
        </div>

        {/* Main Skill Cards */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, index) => {
            const Icon = group.icon;

            return (
              <div
                key={group.number}
                className="skills-card rounded-2xl border p-7 transition-all duration-300 hover:-translate-y-2"
              >
                <div className="mb-7 flex items-center justify-between">
                  <div className="skills-icon flex h-14 w-14 items-center justify-center rounded-xl">
                    <Icon size={26} />
                  </div>

                  <span className="skills-number text-sm font-bold">
                    {group.number}
                  </span>
                </div>

                <h3 className="skills-card-heading mb-3 text-xl font-bold">
                  {t(`groups.${index}.title`)}
                </h3>

                <p className="skills-description mb-7 text-sm leading-7">
                  {t(`groups.${index}.description`)}
                </p>

                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="skills-tag rounded-lg px-3 py-2 text-xs font-semibold"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Additional Skills */}
        <div className="mt-20">
          <div className="mb-9">
            <h3 className="skills-heading text-2xl font-bold">
              {t("otherStrengths")}
            </h3>

            <p className="skills-description mt-3 text-sm">
              {t("otherDescription")}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {additionalSkills.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={t(`additionalSkills.${index}`)}
                  className="skills-feature flex flex-col items-center justify-center gap-4 rounded-xl border p-5 text-center transition-all duration-300 hover:-translate-y-1"
                >
                  <Icon size={25} className="skills-feature-icon" />

                  <span className="skills-feature-text text-xs font-semibold leading-5">
                    {t(`additionalSkills.${index}`)}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
