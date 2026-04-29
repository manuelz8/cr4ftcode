"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useLang } from "@/contexts/LangContext";
import { projects } from "@/lib/projects";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import ProjectCard from "./ProjectCard";

export default function Portfolio() {
  const { lang, t } = useLang();
  const router = useRouter();
  const [filter, setFilter] = useState<"all" | "shopify" | "react">("all");

  const { ref: labelRef, isVisible: labelVisible } = useScrollReveal();
  const { ref: titleRef, isVisible: titleVisible } = useScrollReveal();
  const { ref: subRef, isVisible: subVisible } = useScrollReveal();

  const visible = filter === "all" ? projects : projects.filter((p) => p.cat === filter);

  const filterBtnStyle = (active: boolean): React.CSSProperties => ({
    fontFamily: "var(--font-heading)",
    fontSize: ".78rem",
    fontWeight: 500,
    padding: ".38rem 1rem",
    borderRadius: 100,
    border: active ? "1px solid rgba(245,166,35,.3)" : "1px solid var(--border)",
    background: active ? "var(--gold-dim)" : "transparent",
    color: active ? "var(--gold)" : "var(--muted)",
    cursor: "pointer",
    transition: "all .2s",
  });

  return (
    <section
      id="portfolio"
      style={{
        background: "var(--bg)",
        padding: "clamp(5rem,10vw,9rem) clamp(1.5rem,8vw,8rem)",
      }}
    >
      <div
        ref={labelRef}
        className={`reveal${labelVisible ? " visible" : ""}`}
        style={sectionLabel}
      >
        {t("port.label")}
      </div>
      <h2
        ref={titleRef}
        className={`reveal d1${titleVisible ? " visible" : ""}`}
        style={sectionTitle}
      >
        {t("port.title")}
      </h2>
      <p
        ref={subRef}
        className={`reveal d2${subVisible ? " visible" : ""}`}
        style={sectionSub}
      >
        {t("port.sub")}
      </p>

      {/* Filters */}
      <div style={{ display: "flex", gap: ".5rem", marginBottom: "2.5rem", flexWrap: "wrap" }}>
        {(["all", "shopify", "react"] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            style={filterBtnStyle(filter === f)}
          >
            {f === "all" ? t("port.all") : f === "shopify" ? "Shopify" : "React"}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3,1fr)",
          gap: "1.5rem",
        }}
        className="portfolio-grid"
      >
        {visible.map((project, i) => (
          <ProjectCard
            key={project.id}
            project={project}
            lang={lang}
            animDelay={`${i * 80}ms`}
            onClick={() => router.push(`/projects?open=${project.id}`)}
          />
        ))}
      </div>

      <div style={{ textAlign: "center", marginTop: "3rem" }}>
        <a
          href="/projects"
          style={{
            background: "transparent",
            color: "var(--text)",
            fontFamily: "var(--font-heading)",
            fontWeight: 500,
            fontSize: ".95rem",
            padding: ".85rem 2rem",
            border: "1px solid var(--border)",
            borderRadius: 8,
            textDecoration: "none",
            display: "inline-flex",
            alignItems: "center",
            gap: ".5rem",
            transition: "border-color .2s, background .2s",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,.2)";
            (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,.04)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
            (e.currentTarget as HTMLElement).style.background = "transparent";
          }}
        >
          {t("port.viewAll")}
        </a>
      </div>

      <style>{`
        @media (max-width: 900px) { .portfolio-grid { grid-template-columns: repeat(2,1fr) !important; } }
        @media (max-width: 580px) { .portfolio-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}

const sectionLabel: React.CSSProperties = {
  display: "inline-flex",
  alignItems: "center",
  gap: ".5rem",
  fontFamily: "var(--font-heading)",
  fontSize: ".74rem",
  fontWeight: 600,
  letterSpacing: ".12em",
  textTransform: "uppercase",
  color: "var(--gold)",
  marginBottom: "1rem",
};

const sectionTitle: React.CSSProperties = {
  fontFamily: "var(--font-heading)",
  fontSize: "clamp(2rem,4vw,3rem)",
  fontWeight: 700,
  lineHeight: 1.1,
  letterSpacing: "-.02em",
  color: "var(--text)",
  marginBottom: "1rem",
};

const sectionSub: React.CSSProperties = {
  fontSize: "1rem",
  color: "var(--muted)",
  maxWidth: "56ch",
  lineHeight: 1.75,
  marginBottom: "3.5rem",
};
