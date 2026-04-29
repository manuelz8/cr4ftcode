"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useLang } from "@/contexts/LangContext";

export default function Nav() {
  const { lang, setLang, t } = useLang();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  const navStyle: React.CSSProperties = {
    position: "fixed",
    top: 0,
    left: 0,
    right: 0,
    zIndex: 100,
    height: 72,
    padding: "0 clamp(1.5rem,5vw,4rem)",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    transition: "background .4s, backdrop-filter .4s",
    background: scrolled ? "rgba(8,17,30,.9)" : "transparent",
    backdropFilter: scrolled ? "blur(18px)" : "none",
    borderBottom: scrolled ? "1px solid var(--border)" : "none",
  };

  return (
    <>
      <nav style={navStyle}>
        <Link href="/" onClick={closeMenu}>
          <Image src="/logo.png" alt="Cr4ftcode" width={120} height={30} style={{ height: 30, width: "auto" }} priority />
        </Link>

        {/* Hamburger */}
        <button
          onClick={() => setMenuOpen((o) => !o)}
          aria-label="Menu"
          aria-expanded={menuOpen}
          style={{
            display: "none",
            flexDirection: "column",
            gap: 5,
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: 6,
            zIndex: 101,
          }}
          className="hamburger-btn"
        >
          <span
            style={{
              display: "block",
              width: 22,
              height: 2,
              background: "var(--text)",
              borderRadius: 2,
              transition: "transform .3s, opacity .3s",
              transform: menuOpen ? "translateY(7px) rotate(45deg)" : "none",
            }}
          />
          <span
            style={{
              display: "block",
              width: 22,
              height: 2,
              background: "var(--text)",
              borderRadius: 2,
              transition: "opacity .3s",
              opacity: menuOpen ? 0 : 1,
            }}
          />
          <span
            style={{
              display: "block",
              width: 22,
              height: 2,
              background: "var(--text)",
              borderRadius: 2,
              transition: "transform .3s, opacity .3s",
              transform: menuOpen ? "translateY(-7px) rotate(-45deg)" : "none",
            }}
          />
        </button>

        {/* Desktop nav */}
        <div className="nav-right-desktop" style={{ display: "flex", alignItems: "center", gap: "2rem" }}>
          <NavLinks t={t} onClose={closeMenu} />
          <LangToggle lang={lang} setLang={setLang} />
        </div>
      </nav>

      {/* Mobile nav */}
      <div
        className="nav-mobile"
        style={{
          position: "fixed",
          top: 72,
          left: 0,
          right: 0,
          background: "rgba(8,17,30,.98)",
          backdropFilter: "blur(20px)",
          borderBottom: "1px solid var(--border)",
          padding: "1.5rem clamp(1.5rem,5vw,4rem)",
          display: "flex",
          flexDirection: "column",
          gap: "1.5rem",
          zIndex: 99,
          transform: menuOpen ? "translateY(0)" : "translateY(-110%)",
          opacity: menuOpen ? 1 : 0,
          pointerEvents: menuOpen ? "all" : "none",
          transition: "transform .35s cubic-bezier(.22,1,.36,1), opacity .3s",
        }}
      >
        <NavLinks t={t} onClose={closeMenu} mobile />
        <LangToggle lang={lang} setLang={setLang} />
      </div>

      <style>{`
        @media (max-width: 768px) {
          .hamburger-btn { display: flex !important; }
          .nav-right-desktop { display: none !important; }
        }
      `}</style>
    </>
  );
}

function NavLinks({
  t,
  onClose,
  mobile,
}: {
  t: (k: string) => string;
  onClose: () => void;
  mobile?: boolean;
}) {
  const linkStyle: React.CSSProperties = {
    color: "var(--muted)",
    textDecoration: "none",
    fontFamily: "var(--font-heading)",
    fontSize: mobile ? ".9rem" : ".83rem",
    fontWeight: 500,
    letterSpacing: ".04em",
    textTransform: "uppercase",
    transition: "color .2s",
  };

  const ctaStyle: React.CSSProperties = {
    ...linkStyle,
    background: "var(--gold)",
    color: "#08111e",
    padding: ".4rem 1.1rem",
    borderRadius: 6,
    fontWeight: 700,
  };

  return (
    <ul
      style={{
        display: "flex",
        flexDirection: mobile ? "column" : "row",
        gap: mobile ? ".75rem" : "1.75rem",
        listStyle: "none",
        alignItems: mobile ? "flex-start" : "center",
      }}
    >
      <li>
        <Link href="/#services" style={linkStyle} onClick={onClose}>
          {t("nav.services")}
        </Link>
      </li>
      <li>
        <Link href="/projects" style={linkStyle} onClick={onClose}>
          {t("nav.projects")}
        </Link>
      </li>
      <li>
        <Link href="/#why" style={linkStyle} onClick={onClose}>
          {t("nav.about")}
        </Link>
      </li>
      <li>
        <Link href="/#contact" style={ctaStyle} onClick={onClose}>
          {t("nav.cta")}
        </Link>
      </li>
    </ul>
  );
}

function LangToggle({
  lang,
  setLang,
}: {
  lang: string;
  setLang: (l: "es" | "en") => void;
}) {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        background: "var(--bg3)",
        border: "1px solid var(--border)",
        borderRadius: 100,
        padding: 3,
        gap: 2,
      }}
    >
      {(["ES", "EN"] as const).map((code) => (
        <button
          key={code}
          onClick={() => setLang(code.toLowerCase() as "es" | "en")}
          style={{
            fontFamily: "var(--font-heading)",
            fontSize: ".72rem",
            fontWeight: 700,
            letterSpacing: ".06em",
            padding: ".25rem .65rem",
            border: "none",
            borderRadius: 100,
            cursor: "pointer",
            transition: "all .2s",
            background: lang === code.toLowerCase() ? "var(--gold)" : "transparent",
            color: lang === code.toLowerCase() ? "#08111e" : "var(--muted)",
          }}
        >
          {code}
        </button>
      ))}
    </div>
  );
}
