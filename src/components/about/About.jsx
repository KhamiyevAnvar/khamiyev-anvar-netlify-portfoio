import Link from "next/link";
import { ArrowUpRight, Code2, Monitor, Lightbulb, Rocket } from "lucide-react";

import "./about.css";

const highlights = [
  {
    icon: Code2,
    title: "Clean Code",
    description: "Writing maintainable and reusable code.",
  },
  {
    icon: Monitor,
    title: "Responsive Design",
    description: "Creating experiences for every screen.",
  },
  {
    icon: Lightbulb,
    title: "Creative Thinking",
    description: "Turning ideas into practical solutions.",
  },
  {
    icon: Rocket,
    title: "Continuous Growth",
    description: "Always learning and improving my skills.",
  },
];

const qualities = [
  ["01", "Creative Mindset"],
  ["02", "Clean Development"],
  ["03", "Modern Technologies"],
  ["04", "Always Learning"],
];

export default function About() {
  return (
    <section
      id="about"
      className="about-section rounded-xl mx-3 my-5 px-5 py-16 transition-colors duration-300 sm:px-8 lg:mx-0 lg:px-10  lg:py-24"
    >
      <div className="mx-auto max-w-[1280px] ">
        {/* Section Heading */}
        <div className="mb-16">
          <p
            className="mb-3 text-sm font-bold uppercase tracking-[3px]"
            style={{ color: "var(--about-primary)" }}
          >
            Get To Know Me
          </p>

          <h2
            className="text-4xl font-extrabold tracking-tight sm:text-5xl"
            style={{ color: "var(--about-heading)" }}
          >
            About <span style={{ color: "var(--about-primary)" }}>Me.</span>
          </h2>
        </div>

        <div className="grid gap-14 lg:grid-cols-2">
          {/* Left Content */}
          <div>
            <h3
              className="mb-6 text-2xl font-bold leading-snug sm:text-3xl"
              style={{ color: "var(--about-heading)" }}
            >
              Passionate about building
              <span style={{ color: "var(--about-primary)" }}>
                {" "}
                digital experiences.
              </span>
            </h3>

            <p
              className="mb-5 text-base leading-8"
              style={{ color: "var(--about-description)" }}
            >
              Hello! I'm Anvar, a Frontend Developer who enjoys creating modern,
              responsive and user-friendly websites.
            </p>

            <p
              className="mb-8 text-base leading-8"
              style={{ color: "var(--about-description)" }}
            >
              I focus on combining clean code with thoughtful design to build
              digital experiences that are both functional and visually
              appealing. I'm always exploring new technologies and improving my
              development skills.
            </p>

            <Link
              href="/#contact"
              className="about-button group inline-flex items-center gap-3 rounded-xl px-6 py-4 text-sm font-semibold"
            >
              Let's Work Together
              <ArrowUpRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </div>

          {/* Right Highlights */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {highlights.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="about-card rounded-2xl border p-6"
                >
                  <div className="about-icon mb-5 flex h-12 w-12 items-center justify-center rounded-xl">
                    <Icon size={23} />
                  </div>

                  <h4
                    className="mb-2 text-lg font-bold"
                    style={{ color: "var(--about-heading)" }}
                  >
                    {item.title}
                  </h4>

                  <p
                    className="text-sm leading-7"
                    style={{ color: "var(--about-description)" }}
                  >
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Qualities */}
        <div
          className="mt-20 grid grid-cols-2 gap-6 border-t pt-10 sm:grid-cols-4"
          style={{ borderColor: "var(--about-border)" }}
        >
          {qualities.map(([number, label]) => (
            <div key={number}>
              <p
                className="mb-2 text-2xl font-extrabold"
                style={{ color: "var(--about-primary)" }}
              >
                {number}
              </p>

              <p
                className="text-sm font-semibold"
                style={{ color: "var(--about-description)" }}
              >
                {label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
