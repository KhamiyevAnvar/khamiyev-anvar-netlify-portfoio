"use client";

import { useEffect, useState } from "react";
// import Link from "next/link";
import { useTranslations } from "next-intl";
// import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight, ChevronDown, Sun, Moon } from "lucide-react";
import { useLocale } from "next-intl";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";

export default function Navbar() {
  // const pathname = usePathname();

  const [menuOpen, setMenuOpen] = useState(false);

  // language
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const language = locale.toUpperCase();

  const [languageOpen, setLanguageOpen] = useState(false);

  // mode
  const [darkMode, setDarkMode] = useState(true);

  const closeMenu = () => setMenuOpen(false);

  const changeLanguage = (lang, closeMenu = false) => {
    router.replace(pathname, { locale: lang });

    if (closeMenu) {
      setLanguageOpen(false);
    }
  };

  const isActive = (href) => {
    if (href === "/") return pathname === "/";
    if (href === "/portfolio") {
      return pathname.startsWith("/portfolio");
    }
    return false;
  };

  useEffect(() => {
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  useEffect(() => {
    if (pathname !== "/") return;

    const hash = window.location.hash;

    if (!hash) return;

    const timer = setTimeout(() => {
      const element = document.querySelector(hash);

      element?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }, 300);

    return () => clearTimeout(timer);
  }, [pathname]);

  const t = useTranslations("Navbar");

  const navigation = [
    { label: t("home"), href: "/" },
    { label: t("about"), href: "/#about" },
    { label: t("skills"), href: "/#skills" },
    { label: t("portfolio"), href: "/portfolio" },
    { label: t("contact"), href: "/#contact" },
  ];

  return (
    <header className="sticky top-0 z-[100] w-full border-b border-[#edf0f7] bg-white/90 backdrop-blur-2xl transition-colors duration-300 dark:border-[#252b3b] dark:bg-dark/95">
      <div className="mx-auto flex h-[84px] max-w-[1280px] items-center justify-between px-5 sm:px-6 lg:px-10">
        {/* Logo */}
        <Link
          href="/"
          onClick={closeMenu}
          className="text-[30px] font-extrabold tracking-[-2px] text-dark dark:text-white"
        >
          AK<span className="text-primary">.</span>
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-5 lg:flex xl:gap-[34px]"
        >
          {navigation.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={`relative text-sm font-medium tracking-[-0.2px] transition-colors duration-200 hover:text-primary ${
                isActive(item.href)
                  ? "text-primary after:absolute after:-bottom-[9px] after:left-0 after:h-[2px] after:w-full after:rounded-full after:bg-primary"
                  : "text-muted dark:text-[#a1a9ba]"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>
        {/*  */}

        {/*  */}
        {/* Actions */}
        <div className="hidden items-center gap-6 lg:flex">
          {/* Language */}
          <div className="relative">
            <button
              onClick={() => setLanguageOpen(!languageOpen)}
              aria-expanded={languageOpen}
              className="flex cursor-pointer items-center gap-1.5 px-1 py-2 text-[13px] font-semibold text-[#344054] dark:text-[#e2e8f0]"
            >
              {language}

              <ChevronDown
                size={14}
                className={`transition-transform ${
                  languageOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {languageOpen && (
              <div className="absolute right-0 top-[calc(100%+12px)] min-w-[145px] rounded-xl border border-[#edf0f7] bg-white p-1.5 shadow-xl dark:border-[#343c50] dark:bg-[#1c2536]">
                {[
                  { code: "en", label: "English" },
                  { code: "az", label: "Azərbaycan" },
                ].map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => changeLanguage(lang.code, true)}
                    className={`block w-full cursor-pointer rounded-lg px-3 py-2.5 text-left text-sm transition-colors ${
                      locale === lang.code
                        ? "bg-[#f5f7ff] text-primary dark:bg-[#293651] dark:text-[#7895ff]"
                        : "text-muted hover:bg-[#f5f7ff] hover:text-primary dark:text-[#cbd5e1] dark:hover:bg-[#293651] dark:hover:text-[#7895ff]"
                    }`}
                  >
                    {lang.label}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Theme Toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            aria-label="Toggle dark mode"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#edf0f7] bg-[#f5f7ff] text-primary transition-all duration-200 hover:bg-primary hover:text-white dark:border-[#343c50] dark:bg-[#202a3d] dark:text-[#fbbf24] dark:hover:bg-primary dark:hover:text-white"
          >
            {darkMode ? <Sun size={17} /> : <Moon size={17} />}
          </button>

          {/* Contact CTA */}
          {/* <Link
            href="/#contact"
            className="inline-flex items-center justify-center gap-2.5 rounded-lg bg-dark px-5 py-[13px] text-[13px] font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-primary dark:bg-primary dark:hover:bg-[#5b7cff]"
          >
            Lets Talk
            <ArrowUpRight size={16} />
          </Link> */}
        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="flex cursor-pointer items-center justify-center p-2 text-dark transition-colors dark:text-white lg:hidden"
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <div
        className={`absolute left-0 top-full w-full overflow-hidden border-b border-[#edf0f7] bg-white transition-all duration-300 dark:border-[#252b3b] dark:bg-dark lg:hidden ${
          menuOpen
            ? "max-h-[500px] px-5 pb-6 pt-3 opacity-100"
            : "max-h-0 px-5 py-0 opacity-0"
        }`}
      >
        <nav className="flex flex-col">
          {navigation.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={closeMenu}
              className="flex items-center justify-between border-b border-[#f0f2f5] py-[15px] text-[15px] font-medium text-[#344054] transition-colors hover:text-primary dark:border-[#252b3b] dark:text-[#cbd5e1] dark:hover:text-[#7895ff]"
            >
              {item.label}
              <ArrowUpRight size={16} />
            </Link>
          ))}

          <div className="flex justify-between gap-3 pt-5">
            {/* Mobile Language */}
            <div className="flex gap-3">
              {routing.locales.map((lang) => (
                <button
                  key={lang}
                  onClick={() => changeLanguage(lang)}
                  className={`cursor-pointer rounded-md border px-4 py-2 text-sm ${
                    locale === lang
                      ? "border-primary bg-[#f5f7ff] text-primary dark:border-primary dark:bg-[#293651] dark:text-[#7895ff]"
                      : "border-[#edf0f7] bg-white text-[#344054] dark:border-[#343c50] dark:bg-[#1c2536] dark:text-[#cbd5e1]"
                  }`}
                >
                  {lang.toUpperCase()}
                </button>
              ))}
            </div>
            {/* Mobile Theme Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              aria-label="Toggle dark mode"
              className="flex items-center gap-2 rounded-full border border-[#edf0f7] bg-[#f5f7ff] px-4 py-2 text-sm font-medium text-primary transition-colors hover:bg-primary hover:text-white dark:border-[#343c50] dark:bg-[#202a3d] dark:text-[#fbbf24] dark:hover:bg-primary dark:hover:text-white"
            >
              {darkMode ? <Sun size={16} /> : <Moon size={16} />}
              {darkMode ? "Light Mode" : "Dark Mode"}
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}
