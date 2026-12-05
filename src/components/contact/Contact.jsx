import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { useTranslations } from "next-intl";

import "./contact.css";

// const contactInfo = [
//   {
//     icon: Mail,
//     label: "Email",
//     value: "your.email@gmail.com",
//     href: "mailto:your.email@gmail.com",
//   },
//   {
//     icon: MapPin,
//     label: "Location",
//     value: "Baku, Azerbaijan",
//     href: "https://maps.google.com/?q=Baku,Azerbaijan",
//   },
//   {
//     icon: Phone,
//     label: "Phone",
//     value: "+994 XX XXX XX XX",
//     href: "tel:+994XXXXXXXXX",
//   },
// ];

// const socialLinks = [
//   {
//     icon: FaGithub,
//     label: "GitHub",
//     href: "https://github.com/KhamiyevAnvar",
//   },
//   {
//     icon: FaLinkedin,
//     label: "LinkedIn",
//     href: "https://az.linkedin.com/in/anvarkhamiyev",
//   },
// ];

// const footerLinks = [
//   { label: "Home", href: "/" },
//   { label: "About", href: "/#about" },
//   { label: "Skills", href: "/#skills" },
//   { label: "Portfolio", href: "/portfolio" },
//   { label: "Contact", href: "/#contact" },
// ];

export default function Contact() {
  const t = useTranslations("Contact");

  const contactInfo = [
    {
      icon: Mail,
      label: t("contactInfo.email"),
      value: "your.email@gmail.com",
      href: "mailto:your.email@gmail.com",
    },
    {
      icon: MapPin,
      label: t("contactInfo.location"),
      value: "Baku, Azerbaijan",
      href: "https://maps.google.com/?q=Baku,Azerbaijan",
    },
    {
      icon: Phone,
      label: t("contactInfo.phone"),
      value: "+994 XX XXX XX XX",
      href: "tel:+994XXXXXXXXX",
    },
  ];

  const socialLinks = [
    {
      icon: FaGithub,
      label: t("socialLinks.github"),
      href: "https://github.com/KhamiyevAnvar",
    },
    {
      icon: FaLinkedin,
      label: t("socialLinks.linkedin"),
      href: "https://az.linkedin.com/in/anvarkhamiyev",
    },
  ];

  const footer = t.raw("footer");

  const footerLinks = [
    { label: t("footerLinks.home"), href: "/" },
    { label: t("footerLinks.about"), href: "/#about" },
    { label: t("footerLinks.skills"), href: "/#skills" },
    { label: t("footerLinks.portfolio"), href: "/portfolio" },
    { label: t("footerLinks.contact"), href: "/#contact" },
  ];

  return (
    <footer
      id="contact"
      className="scroll-mt-[100px] contact-section mt-5 px-5   rounded-t-[32px] lg:px-10 xl:px-0"
    >
      <div className="mx-auto w-full max-w-[1280px] ">
        {/* Contact Content */}
        <div className="grid gap-14 py-20 lg:grid-cols-[1fr_0.85fr]  lg:py-24 ">
          {/* Left Content */}
          <div>
            <p className="contact-eyebrow mb-4">{t("subtitle")}</p>

            <h2 className="contact-heading max-w-[600px] text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              {t("heading")}{" "}
              <span className="contact-accent"> {t("headingHighlight")}</span>
            </h2>

            <p className="contact-description mt-6 max-w-[490px] text-base leading-8">
              {t("description")}
            </p>

            <Link
              href="mailto:your.email@gmail.com"
              className="contact-email-button mt-9 inline-flex items-center gap-3 rounded-xl px-6 py-4 text-sm font-bold"
            >
              {t("sendEmail")}
              <ArrowUpRight size={19} />
            </Link>
          </div>

          {/* Right Contact Information */}
          <div className="flex flex-col justify-center gap-4">
            {contactInfo.map((item) => {
              const Icon = item.icon;

              return (
                <a
                  key={item.label}
                  href={item.href}
                  target={item.label === "Location" ? "_blank" : undefined}
                  rel={
                    item.label === "Location"
                      ? "noopener noreferrer"
                      : undefined
                  }
                  className="contact-info-card group flex items-center gap-5 rounded-2xl border p-5 transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="contact-info-icon flex h-12 w-12 shrink-0 items-center justify-center rounded-xl">
                    <Icon size={21} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="contact-info-label mb-1 text-xs font-semibold">
                      {item.label}
                    </p>

                    <p className="contact-info-value truncate text-sm font-bold sm:text-base">
                      {item.value}
                    </p>
                  </div>

                  <ArrowUpRight
                    size={19}
                    className="contact-arrow shrink-0 transition-transform duration-300 group-hover:-translate-y-1 group-hover:translate-x-1"
                  />
                </a>
              );
            })}
          </div>
        </div>

        {/* Social Links */}
        <div className="contact-social-row flex flex-col gap-5 border-t py-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="contact-social-title text-sm font-semibold">
            {t("findMeSocial")}
          </p>

          <div className="flex items-center gap-3">
            {socialLinks.map((item) => {
              const Icon = item.icon;

              return (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.label}
                  className="contact-social-icon flex h-11 w-11 items-center justify-center rounded-xl border transition-all duration-300 hover:-translate-y-1"
                >
                  <Icon size={19} />
                </a>
              );
            })}
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="flex flex-col gap-6 py-7 md:flex-row md:items-center md:justify-between">
          <Link
            href="/"
            className="contact-logo text-3xl font-extrabold tracking-[-2px]"
          >
            AK<span className="contact-accent">.</span>
          </Link>

          <nav className="flex flex-wrap gap-x-6 gap-y-3">
            {footerLinks.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="contact-footer-link text-xs font-semibold transition-colors"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <p className="contact-copyright text-xs">
            © {new Date().getFullYear()} {t("copyright")}
          </p>
        </div>
      </div>
    </footer>
  );
}
