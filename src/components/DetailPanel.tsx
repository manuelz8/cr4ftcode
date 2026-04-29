"use client";

import { useEffect } from "react";
import type { Project } from "@/lib/projects";
import type { Lang } from "@/lib/translations";
import { translations } from "@/lib/translations";

interface Props {
  project: Project | null;
  lang: Lang;
  onClose: () => void;
}

export default function DetailPanel({ project, lang, onClose }: Props) {
  const isOpen = !!project;
  const T = translations[lang] as Record<string, string>;

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === "Escape") onClose(); };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [onClose]);

  return (
    <>
      {/* Overlay */}
      <div
        onClick={onClose}
        style={{
          position: "fixed",
          inset: 0,
          background: "rgba(0,0,0,.7)",
          zIndex: 300,
          opacity: isOpen ? 1 : 0,
          pointerEvents: isOpen ? "all" : "none",
          transition: "opacity .35s",
          backdropFilter: "blur(4px)",
        }}
      />

      {/* Panel */}
      <div
        style={{
          position: "fixed",
          top: 0,
          right: 0,
          bottom: 0,
          width: "min(680px, 100vw)",
          background: "var(--bg2)",
          borderLeft: "1px solid var(--border)",
          zIndex: 400,
          overflowY: "auto",
          transform: isOpen ? "translateX(0)" : "translateX(100%)",
          transition: "transform .4s cubic-bezier(.22,1,.36,1)",
        }}
      >
        {/* Sticky header */}
        <div
          style={{
            position: "sticky",
            top: 0,
            zIndex: 10,
            background: "rgba(12,26,46,.95)",
            backdropFilter: "blur(12px)",
            borderBottom: "1px solid var(--border)",
            padding: ".9rem 1.5rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ fontFamily: "var(--font-heading)", fontSize: ".78rem", color: "var(--muted)", display: "flex", alignItems: "center", gap: ".5rem" }}>
            <span>{T["bread.projects"] ?? (lang === "es" ? "Proyectos" : "Projects")}</span>
            <span>›</span>
            <span style={{ color: "var(--text)" }}>{project?.name[lang] ?? "—"}</span>
          </div>
          <button
            onClick={onClose}
            style={{
              width: 34,
              height: 34,
              borderRadius: "50%",
              background: "var(--bg3)",
              border: "1px solid var(--border)",
              color: "var(--muted)",
              cursor: "pointer",
              fontSize: ".9rem",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transition: "all .2s",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.background = "var(--gold-dim)";
              (e.currentTarget as HTMLElement).style.borderColor = "rgba(245,166,35,.3)";
              (e.currentTarget as HTMLElement).style.color = "var(--gold)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.background = "var(--bg3)";
              (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
              (e.currentTarget as HTMLElement).style.color = "var(--muted)";
            }}
          >
            ✕
          </button>
        </div>

        {/* Body */}
        {project && (
          <div className="dp-body-wrap" style={{ padding: "2rem 2.5rem 3rem" }}>
            <div style={{ fontFamily: "var(--font-heading)", fontSize: ".7rem", fontWeight: 700, letterSpacing: ".1em", textTransform: "uppercase", color: project.cat === "react" ? "var(--blue)" : "#4ac67e", marginBottom: ".5rem" }}>
              {project.cat === "shopify" ? "Shopify" : "React"} — {project.ind[lang]}
            </div>
            <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(1.7rem,3vw,2.4rem)", fontWeight: 700, letterSpacing: "-.02em", color: "var(--text)", marginBottom: ".4rem", lineHeight: 1.1 }}>
              {project.name[lang]}
            </h2>
            <p style={{ fontSize: ".88rem", color: "var(--muted)", marginBottom: "2rem" }}>
              {project.sub[lang]}
            </p>

            {/* Screenshots */}
            <div className="dp-screens" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "2rem" }}>
              <div style={{ gridColumn: "1/-1" }}>
                <ScreenPh icon={project.emoji} label={`Screenshot — ${project.name[lang]}`} ratio="16/9" />
              </div>
              <ScreenPh icon="📱" label={lang === "es" ? "Vista móvil" : "Mobile view"} ratio="4/3" />
              <ScreenPh icon="🛒" label={lang === "es" ? "Detalle / interior" : "Detail / interior"} ratio="4/3" />
            </div>

            {/* Metrics */}
            <div className="dp-metrics" style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "1rem", marginBottom: "2rem" }}>
              {project.metrics.map((m) => (
                <div key={m.num} style={{ background: "var(--bg)", border: "1px solid var(--border)", borderRadius: 10, padding: "1rem 1.25rem", textAlign: "center" }}>
                  <div style={{ fontFamily: "var(--font-heading)", fontSize: "1.8rem", fontWeight: 700, color: "var(--gold)", lineHeight: 1 }}>{m.num}</div>
                  <div style={{ fontSize: ".75rem", color: "var(--muted)", marginTop: ".3rem", lineHeight: 1.3 }}>{m.label[lang]}</div>
                </div>
              ))}
            </div>

            <DpSection title={T["dp.challenge"]}><p style={{ fontSize: ".95rem", color: "var(--muted)", lineHeight: 1.75 }}>{project.challenge[lang]}</p></DpSection>
            <DpSection title={T["dp.solution"]}><p style={{ fontSize: ".95rem", color: "var(--muted)", lineHeight: 1.75 }}>{project.solution[lang]}</p></DpSection>
            <DpSection title={T["dp.tech"]}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: ".4rem" }}>
                {project.tags.map((tag) => (
                  <span key={tag} style={{ fontFamily: "var(--font-heading)", fontSize: ".72rem", padding: ".3rem .75rem", borderRadius: 100, background: "rgba(255,255,255,.05)", border: "1px solid var(--border)", color: "var(--text)" }}>
                    {tag}
                  </span>
                ))}
              </div>
            </DpSection>
            <DpSection title={T["dp.testimonial"]}>
              <div style={{ background: "var(--bg)", border: "1px solid var(--border)", borderRadius: 12, padding: "1.5rem", position: "relative" }}>
                <span style={{ fontFamily: "var(--font-heading)", fontSize: "4rem", color: "var(--gold-dim)", lineHeight: 0, position: "absolute", top: "1.8rem", left: "1.2rem" }}>"</span>
                <p style={{ fontSize: ".95rem", color: "var(--text)", lineHeight: 1.7, fontStyle: "italic", paddingLeft: "1rem" }}>{project.quote[lang]}</p>
                <div style={{ fontFamily: "var(--font-heading)", fontSize: ".78rem", fontWeight: 600, color: "var(--gold)", marginTop: ".75rem", paddingLeft: "1rem" }}>{project.client[lang]}</div>
              </div>
            </DpSection>

            {/* CTAs */}
            <div className="dp-ctas" style={{ display: "flex", gap: "1rem", flexWrap: "wrap", paddingTop: "1.5rem", borderTop: "1px solid var(--border)" }}>
              <a
                href="#"
                style={{ background: "var(--gold)", color: "#08111e", fontFamily: "var(--font-heading)", fontWeight: 700, fontSize: ".9rem", padding: ".8rem 1.8rem", border: "none", borderRadius: 8, textDecoration: "none", display: "inline-flex", alignItems: "center", gap: ".5rem", transition: "transform .2s, box-shadow .2s" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)"; (e.currentTarget as HTMLElement).style.boxShadow = "0 8px 28px var(--gold-glow)"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.transform = "none"; (e.currentTarget as HTMLElement).style.boxShadow = "none"; }}
              >
                {T["dp.btn1"]} ↗
              </a>
              <a
                href="/#contact"
                style={{ background: "transparent", color: "var(--text)", fontFamily: "var(--font-heading)", fontWeight: 500, fontSize: ".9rem", padding: ".8rem 1.8rem", border: "1px solid var(--border)", borderRadius: 8, textDecoration: "none", display: "inline-flex", alignItems: "center", gap: ".5rem", transition: "border-color .2s, background .2s" }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,.2)"; (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,.04)"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.borderColor = "var(--border)"; (e.currentTarget as HTMLElement).style.background = "transparent"; }}
              >
                {T["dp.btn2"]}
              </a>
            </div>
          </div>
        )}
      </div>

      <style>{`
        @media (max-width: 580px) {
          .dp-body-wrap { padding: 1.5rem 1.25rem 2.5rem !important; }
          .dp-screens { grid-template-columns: 1fr !important; }
          .dp-screens > div:first-child { grid-column: 1 !important; }
          .dp-metrics { grid-template-columns: repeat(2,1fr) !important; }
          .dp-ctas { flex-direction: column !important; }
          .dp-ctas a { justify-content: center; text-align: center; }
        }
      `}</style>
    </>
  );
}

function ScreenPh({ icon, label, ratio }: { icon: string; label: string; ratio: string }) {
  return (
    <div style={{ aspectRatio: ratio, background: "var(--bg3)", borderRadius: 10, overflow: "hidden", border: "1px solid var(--border)", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: ".5rem", position: "relative" }}>
      <div style={{ position: "absolute", inset: 0, backgroundImage: "repeating-linear-gradient(-45deg,transparent,transparent 8px,rgba(255,255,255,.018) 8px,rgba(255,255,255,.018) 16px)" }} />
      <span style={{ fontSize: "1.5rem", position: "relative", zIndex: 1 }}>{icon}</span>
      <span style={{ fontFamily: "Courier New, monospace", fontSize: ".6rem", color: "var(--muted)", textAlign: "center", padding: ".3rem .7rem", background: "rgba(0,0,0,.3)", borderRadius: 4, position: "relative", zIndex: 1 }}>{label}</span>
    </div>
  );
}

function DpSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div style={{ marginBottom: "1.75rem" }}>
      <div style={{ fontFamily: "var(--font-heading)", fontSize: ".72rem", fontWeight: 700, letterSpacing: ".1em", textTransform: "uppercase", color: "var(--gold)", marginBottom: ".75rem", display: "flex", alignItems: "center", gap: ".5rem" }}>
        <span style={{ display: "block", width: 16, height: 2, background: "var(--gold)" }} />
        {title}
      </div>
      {children}
    </div>
  );
}
