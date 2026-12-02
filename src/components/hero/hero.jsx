import Link from "next/link";
import { ArrowUpRight, Code2 } from "lucide-react";
import "./hero.css";

export default function Hero() {
  return (
    <section className="hero-section relative flex min-h-[calc(100svh-84px)] items-center overflow-hidden px-5 py-20 transition-colors duration-300 sm:px-8 lg:px-10">
      {/* Animated Background */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="hero-grid absolute inset-0 opacity-[0.035] dark:opacity-[0.07]" />

        <div
          className="hero-glow absolute -right-40 top-[-100px] h-[500px] w-[500px] animate-pulse rounded-full blur-[120px]"
          style={{ opacity: 0.1 }}
        />

        <div
          className="hero-glow absolute -bottom-40 -left-40 h-[450px] w-[450px] animate-pulse rounded-full blur-[120px]"
          style={{ opacity: 0.1 }}
        />

        <div
          className="absolute right-[12%] top-[18%] h-3 w-3 animate-pulse rounded-full"
          style={{
            background: "var(--hero-primary)",
            boxShadow: "0 0 25px var(--hero-primary)",
          }}
        />

        <div
          className="absolute bottom-[20%] right-[35%] h-2 w-2 animate-pulse rounded-full"
          style={{
            background: "var(--hero-primary-light)",
            boxShadow: "0 0 20px var(--hero-primary-light)",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1280px] items-center gap-16 lg:grid-cols-[1.15fr_0.85fr]">
        {/* Left Content */}
        <div className="max-w-[760px]">
          {/* Availability */}
          <div
            className="mb-8 inline-flex items-center gap-2.5 rounded-full border px-4 py-2"
            style={{
              borderColor: "var(--hero-border)",
              background: "var(--hero-card-soft)",
            }}
          >
            <span className="relative flex h-2.5 w-2.5">
              <span
                className="absolute inline-flex h-full w-full animate-ping rounded-full opacity-60"
                style={{ background: "var(--hero-success-light)" }}
              />
              <span
                className="relative inline-flex h-2.5 w-2.5 rounded-full"
                style={{ background: "var(--hero-success)" }}
              />
            </span>

            <span
              className="text-xs font-semibold tracking-wide"
              style={{ color: "var(--hero-role)" }}
            >
              AVAILABLE FOR OPPORTUNITIES
            </span>
          </div>

          {/* Heading */}
          <p
            className="mb-4 text-base font-semibold tracking-wide"
            style={{ color: "var(--hero-text)" }}
          >
            Hello! My name is Anvar
          </p>

          <h1
            className="text-[42px] font-extrabold leading-[1.12] tracking-[-2px] sm:text-6xl lg:text-[76px] lg:tracking-[-4px]"
            style={{ color: "var(--hero-heading)" }}
          >
            I build
            <span className="block" style={{ color: "var(--hero-primary)" }}>
              digital
            </span>
            experiences.
          </h1>

          {/* Role */}
          <div className="mt-7 flex items-center gap-3">
            <div
              className="h-[2px] w-10"
              style={{ background: "var(--hero-primary)" }}
            />

            <h2
              className="text-lg font-semibold tracking-[-0.4px] sm:text-xl"
              style={{ color: "var(--hero-role)" }}
            >
              I'm a Frontend Developer
            </h2>
          </div>

          {/* Description */}
          <p
            className="mt-6 max-w-[570px] text-[15px] leading-8 sm:text-base"
            style={{ color: "var(--hero-text)" }}
          >
            I create modern, responsive and interactive web experiences. I focus
            on clean code, thoughtful design and building digital products that
            make an impact.
          </p>

          {/* Buttons */}
          <div className="mt-9 flex flex-wrap items-center gap-4">
            <Link
              href="/#contact"
              className="hero-button group inline-flex items-center gap-3 rounded-xl px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:-translate-y-1"
            >
              Hire Me
              <ArrowUpRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>

            <Link
              href="/portfolio"
              className="group inline-flex items-center gap-3 rounded-xl border px-7 py-4 text-sm font-semibold transition-all duration-300 hover:-translate-y-1"
              style={{
                borderColor: "var(--hero-border)",
                background: "var(--hero-card)",
                color: "var(--hero-heading)",
              }}
            >
              View Projects
              <ArrowUpRight
                size={18}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>
          </div>

          {/* Technologies */}
          <div
            className="mt-14 border-t pt-7"
            style={{ borderColor: "var(--hero-border-light)" }}
          >
            <p
              className="mb-4 text-[11px] font-bold tracking-[2px]"
              style={{ color: "var(--hero-muted)" }}
            >
              TECHNOLOGIES I WORK WITH
            </p>

            <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
              {["React", "Next.js", "Tailwind CSS", "JavaScript"].map(
                (tech) => (
                  <span
                    key={tech}
                    className="text-sm font-semibold transition-colors hover:opacity-70"
                    style={{ color: "var(--hero-text)" }}
                  >
                    {tech}
                  </span>
                ),
              )}
            </div>
          </div>
        </div>

        {/* Right Visual */}
        <div className="relative mx-auto hidden h-[480px] w-full max-w-[440px] items-center justify-center lg:flex">
          {/* Outer Glow */}
          <div
            className="absolute h-[360px] w-[360px] rounded-full blur-[80px]"
            style={{
              background: "var(--hero-primary)",
              opacity: 0.1,
            }}
          />

          {/* Main Circle */}
          <div
            className="absolute h-[330px] w-[330px] rounded-full border"
            style={{ borderColor: "var(--hero-border)" }}
          />

          <div
            className="absolute h-[270px] w-[270px] animate-[spin_35s_linear_infinite] rounded-full border border-dashed"
            style={{ borderColor: "var(--hero-primary)" }}
          />

          {/* Center Card */}
          <div className="hero-card relative z-10 w-[310px] rounded-2xl border bg-white/90 p-7 backdrop-blur-xl dark:bg-[#151e30]/90">
            <div className="mb-7 flex items-center justify-between">
              <div className="flex gap-1.5">
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ background: "var(--hero-dot-red)" }}
                />
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ background: "var(--hero-dot-yellow)" }}
                />
                <span
                  className="h-2.5 w-2.5 rounded-full"
                  style={{ background: "var(--hero-dot-green)" }}
                />
              </div>

              <Code2 size={20} style={{ color: "var(--hero-primary)" }} />
            </div>

            <p
              className="mb-5 text-xs font-medium"
              style={{ color: "var(--hero-muted)" }}
            >
              developer.js
            </p>

            <div className="space-y-3 font-mono text-[13px] leading-relaxed">
              <p>
                <span style={{ color: "var(--hero-code-purple)" }}>const</span>{" "}
                <span style={{ color: "var(--hero-primary)" }}>developer</span>{" "}
                <span style={{ color: "var(--hero-text)" }}>= {"{"}</span>
              </p>

              <p className="pl-5">
                <span style={{ color: "var(--hero-code-green)" }}>name</span>
                <span style={{ color: "var(--hero-text)" }}>: </span>
                <span style={{ color: "var(--hero-code-orange)" }}>
                  &quot;Anvar&quot;
                </span>
                ,
              </p>

              <p className="pl-5">
                <span style={{ color: "var(--hero-code-green)" }}>role</span>
                <span style={{ color: "var(--hero-text)" }}>: </span>
                <span style={{ color: "var(--hero-code-orange)" }}>
                  &quot;Frontend Developer&quot;
                </span>
                ,
              </p>

              <p className="pl-5">
                <span style={{ color: "var(--hero-code-green)" }}>passion</span>
                <span style={{ color: "var(--hero-text)" }}>: </span>
                <span style={{ color: "var(--hero-code-orange)" }}>
                  &quot;Creating experiences&quot;
                </span>
                ,
              </p>

              <p className="pl-5">
                <span style={{ color: "var(--hero-code-green)" }}>
                  creative
                </span>
                <span style={{ color: "var(--hero-text)" }}>: </span>
                <span style={{ color: "var(--hero-code-blue)" }}>true</span>
              </p>

              <p style={{ color: "var(--hero-text)" }}>{"};"}</p>
            </div>

            <div
              className="mt-8 flex items-center justify-between border-t pt-5"
              style={{ borderColor: "var(--hero-border-light)" }}
            >
              <span
                className="text-xs font-medium"
                style={{ color: "var(--hero-text)" }}
              >
                Always building something.
              </span>

              <span
                className="h-2 w-2 animate-pulse rounded-full"
                style={{ background: "var(--hero-success)" }}
              />
            </div>
          </div>

          {/* Floating Label */}
          <div
            className="absolute -right-2 top-14 rounded-xl border px-4 py-3 shadow-lg"
            style={{
              borderColor: "var(--hero-border)",
              background: "var(--hero-card)",
            }}
          >
            <p
              className="text-xs font-bold"
              style={{ color: "var(--hero-primary)" }}
            >
              &lt; Creative /&gt;
            </p>
          </div>

          <div
            className="absolute -bottom-1 left-0 rounded-xl border px-4 py-3 shadow-lg"
            style={{
              borderColor: "var(--hero-border)",
              background: "var(--hero-card)",
            }}
          >
            <p
              className="text-xs font-bold"
              style={{ color: "var(--hero-role)" }}
            >
              ✦ Turning ideas into reality
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
