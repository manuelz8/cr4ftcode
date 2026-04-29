"use client";

import Image from "next/image";
import Link from "next/link";
import { useLang } from "@/contexts/LangContext";

export default function Footer() {
  const { t } = useLang();

  return (
    <footer
      style={{
        background: "var(--bg)",
        borderTop: "1px solid var(--border)",
        padding: "2.5rem clamp(1.5rem,8vw,8rem)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        flexWrap: "wrap",
        gap: "1.5rem",
      }}
    >
      <Link href="/">
        <Image src="/logo.png" alt="Cr4ftcode" width={100} height={26} style={{ height: 26, width: "auto" }} />
      </Link>
      <span style={{ fontSize: ".8rem", color: "var(--muted)" }}>{t("footer.copy")}</span>
      <ul style={{ display: "flex", gap: "1.5rem", listStyle: "none" }}>
        {[
          { href: "/#services", key: "nav.services" },
          { href: "/projects", key: "nav.projects" },
          { href: "/#contact", key: "nav.cta" },
        ].map(({ href, key }) => (
          <li key={key}>
            <Link
              href={href}
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: ".78rem",
                color: "var(--muted)",
                textDecoration: "none",
                transition: "color .2s",
              }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "var(--text)"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "var(--muted)"; }}
            >
              {t(key)}
            </Link>
          </li>
        ))}
      </ul>
    </footer>
  );
}
