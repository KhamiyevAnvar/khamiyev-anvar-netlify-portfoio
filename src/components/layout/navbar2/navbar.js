"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ArrowUpRight, ChevronDown } from "lucide-react";
import style from "./navbar.module.css";

const navigation = [
  { label: "Home", href: "/" },
  { label: "About", href: "/#about" },
  { label: "Skills", href: "/#skills" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Contact", href: "/#contact" },
];

export default function Navbar() {
  const pathname = usePathname();

  const [menuOpen, setMenuOpen] = useState(false);
  const [language, setLanguage] = useState("EN");
  const [languageOpen, setLanguageOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className={style.navbar}>
      <div className={style.navbar_container}>
        {/* Logo */}
        <Link href="/" className={style.navbar_logo} onClick={closeMenu}>
          AK<span>.</span>
        </Link>

        {/* Desktop Navigation */}
        <nav className={style.navbar_links} aria-label="Main navigation">
          {navigation.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : item.href === "/portfolio"
                  ? pathname.startsWith("/portfolio")
                  : false;

            return (
              <Link
                key={item.label}
                href={item.href}
                className={
                  style.navbar_link + `${isActive ? "style.active" : ""}`
                }
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Actions */}
        <div className={style.navbar_actions}>
          {/* Language */}
          <div className="style.language-wrapper">
            <button
              className={style.language_button}
              onClick={() => setLanguageOpen(!languageOpen)}
              aria-expanded={languageOpen}
              aria-label="Select language"
            >
              {language}
              <ChevronDown size={14} />
            </button>

            {languageOpen && (
              <div className={style.language_dropdown}>
                {["EN", "AZ"].map((lang) => (
                  <button
                    key={lang}
                    className={language === lang ? "selected" : ""}
                    onClick={() => {
                      setLanguage(lang);
                      setLanguageOpen(false);
                    }}
                  >
                    {lang === "EN" ? "English" : "Azərbaycan"}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Contact CTA */}
          <Link href="/#contact" className={style.navbar_cta}>
            Lets Talk
            <ArrowUpRight size={16} />
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          className={style.navbar_mobile_toggle}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      <div className={style.mobile_menu + `${menuOpen ? "open" : ""}`}>
        <nav aria-label="Mobile navigation">
          {navigation.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              onClick={closeMenu}
              className={style.mobile_menu_link}
            >
              {item.label}
              <ArrowUpRight size={16} />
            </Link>
          ))}

          <div className={style.mobile_language}>
            <button onClick={() => setLanguage("EN")}>EN</button>
            <button onClick={() => setLanguage("AZ")}>AZ</button>
          </div>
        </nav>
      </div>
    </header>
  );
}
