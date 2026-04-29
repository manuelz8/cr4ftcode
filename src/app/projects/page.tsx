"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import ProjectCard from "@/components/ProjectCard";
import DetailPanel from "@/components/DetailPanel";
import { projects, type Project } from "@/lib/projects";
import { useLang } from "@/contexts/LangContext";

function ProjectsContent() {
  const { lang, t } = useLang();
  const searchParams = useSearchParams();
  const [filter, setFilter] = useState<"all" | "shopify" | "react">("all");
  const [openProject, setOpenProject] = useState<Project | null>(null);

  // Auto-open from URL param
  useEffect(() => {
    const openId = searchParams.get("open");
    if (openId) {
      const found = projects.find((p) => p.id === Number(openId));
      if (found) setOpenProject(found);
    }
  }, [searchParams]);

  const visible =
    filter === "all" ? projects : projects.filter((p) => p.cat === filter);

  const filterBtnStyle = (active: boolean): React.CSSProperties => ({
    fontFamily: "var(--font-heading)",
    fontSize: ".8rem",
    fontWeight: 500,
    padding: ".4rem 1.1rem",
    borderRadius: 100,
    border: active ? "1px solid rgba(245,166,35,.3)" : "1px solid var(--border)",
    background: active ? "var(--gold-dim)" : "transparent",
    color: active ? "var(--gold)" : "var(--muted)",
    cursor: "pointer",
    transition: "all .2s",
  });

  return (
    <>
      <Nav />

      {/* Page hero */}
      <div
        style={{
          padding: "130px clamp(1.5rem,8vw,8rem) 60px",
          background: "var(--bg)",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            backgroundImage:
              "linear-gradient(rgba(77,159,255,.04) 1px,transparent 1px),linear-gradient(90deg,rgba(77,159,255,.04) 1px,transparent 1px)",
            backgroundSize: "60px 60px",
            maskImage:
              "radial-gradient(ellipse 80% 100% at 20% 50%,black 20%,transparent 100%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            width: 500,
            height: 500,
            borderRadius: "50%",
            filter: "blur(90px)",
            background:
              "radial-gradient(circle,rgba(245,166,35,.1) 0%,transparent 70%)",
            top: -80,
            right: -60,
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            fontFamily: "var(--font-heading)",
            fontSize: ".74rem",
            fontWeight: 600,
            letterSpacing: ".12em",
            textTransform: "uppercase",
            color: "var(--gold)",
            marginBottom: ".75rem",
            display: "flex",
            alignItems: "center",
            gap: ".5rem",
            position: "relative",
          }}
        >
          <span style={{ display: "block", width: 22, height: 2, background: "var(--gold)" }} />
          {t("page.label")}
        </div>
        <h1
          style={{
            fontFamily: "var(--font-heading)",
            fontSize: "clamp(2.5rem,5vw,4.5rem)",
            fontWeight: 700,
            letterSpacing: "-.025em",
            lineHeight: 1.05,
            color: "var(--text)",
            marginBottom: "1rem",
            position: "relative",
          }}
        >
          {t("page.title")}
        </h1>
        <p
          style={{
            fontSize: "1.05rem",
            color: "var(--muted)",
            maxWidth: "52ch",
            lineHeight: 1.75,
            position: "relative",
          }}
        >
          {t("page.sub")}
        </p>
      </div>

      {/* Projects */}
      <div style={{ padding: "3rem clamp(1.5rem,8vw,8rem) 6rem" }}>
        {/* Filters */}
        <div
          style={{
            display: "flex",
            gap: ".5rem",
            marginBottom: "2.5rem",
            flexWrap: "wrap",
            alignItems: "center",
          }}
        >
          {(["all", "shopify", "react"] as const).map((f) => (
            <button key={f} onClick={() => setFilter(f)} style={filterBtnStyle(filter === f)}>
              {f === "all" ? t("filter.all") : f === "shopify" ? "Shopify" : "React"}
            </button>
          ))}
          <span style={{ marginLeft: "auto", fontFamily: "var(--font-heading)", fontSize: ".8rem", color: "var(--muted)" }}>
            {visible.length} {t("filter.count")}
          </span>
        </div>

        {/* Grid */}
        <div
          className="projects-grid"
          style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "1.75rem" }}
        >
          {visible.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              lang={lang}
              animDelay={`${i * 80}ms`}
              onClick={() => setOpenProject(project)}
            />
          ))}
        </div>
      </div>

      <Footer />

      <DetailPanel
        project={openProject}
        lang={lang}
        onClose={() => setOpenProject(null)}
      />

      <style>{`
        @media (max-width: 1000px) { .projects-grid { grid-template-columns: repeat(2,1fr) !important; } }
        @media (max-width: 580px) { .projects-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </>
  );
}

export default function ProjectsPage() {
  return (
    <Suspense fallback={<div style={{ background: "var(--bg)", minHeight: "100vh" }} />}>
      <ProjectsContent />
    </Suspense>
  );
}
