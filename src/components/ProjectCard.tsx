"use client";

import { useState } from "react";
import type { Project } from "@/lib/projects";
import type { Lang } from "@/lib/translations";

interface Props {
  project: Project;
  lang: Lang;
  onClick: () => void;
  animDelay?: string;
}

export default function ProjectCard({ project, lang, onClick, animDelay }: Props) {
  const [hovered, setHovered] = useState(false);

  const isReact = project.cat === "react";

  return (
    <div
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: "var(--surface)",
        border: hovered
          ? "1px solid rgba(245,166,35,.2)"
          : "1px solid var(--border)",
        borderRadius: 16,
        overflow: "hidden",
        cursor: "pointer",
        display: "flex",
        flexDirection: "column",
        transform: hovered ? "translateY(-6px)" : "none",
        boxShadow: hovered
          ? "0 28px 70px rgba(0,0,0,.45), 0 0 0 1px rgba(245,166,35,.15)"
          : "none",
        transition: "transform .3s, box-shadow .3s, border-color .3s",
        opacity: 0,
        animation: `cardIn .5s ${animDelay ?? "0ms"} forwards`,
      }}
    >
      {/* Thumbnail */}
      <div style={{ aspectRatio: "16/10", position: "relative", overflow: "hidden" }}>
        <div
          style={{
            width: "100%",
            height: "100%",
            background: "var(--bg3)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: ".5rem",
            position: "relative",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              backgroundImage:
                "repeating-linear-gradient(-45deg,transparent,transparent 8px,rgba(255,255,255,.018) 8px,rgba(255,255,255,.018) 16px)",
            }}
          />
          <span style={{ fontSize: "2rem", position: "relative", zIndex: 1 }}>
            {project.emoji}
          </span>
          <span
            style={{
              fontFamily: "Courier New, monospace",
              fontSize: ".6rem",
              color: "var(--muted)",
              textAlign: "center",
              padding: ".3rem .7rem",
              background: "rgba(0,0,0,.3)",
              borderRadius: 4,
              position: "relative",
              zIndex: 1,
            }}
          >
            Screenshot
            <br />
            {project.name[lang]}
          </span>
        </div>
        {/* Overlay */}
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(to top,rgba(8,17,30,.9),transparent 60%)",
            opacity: hovered ? 1 : 0,
            transition: "opacity .3s",
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "space-between",
            padding: "1.1rem 1.2rem",
          }}
        >
          <span />
          <span
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: ".78rem",
              fontWeight: 700,
              color: "var(--gold)",
              background: "var(--gold-dim)",
              border: "1px solid rgba(245,166,35,.3)",
              padding: ".35rem .9rem",
              borderRadius: 100,
            }}
          >
            {lang === "es" ? "Ver detalle →" : "View detail →"}
          </span>
        </div>
      </div>

      {/* Info */}
      <div
        style={{
          padding: "1.3rem 1.5rem 1.5rem",
          flex: 1,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <div
          style={{
            fontFamily: "var(--font-heading)",
            fontSize: ".68rem",
            fontWeight: 600,
            letterSpacing: ".1em",
            textTransform: "uppercase",
            marginBottom: ".4rem",
            color: isReact ? "var(--blue)" : "#4ac67e",
          }}
        >
          {project.cat === "shopify" ? "Shopify" : "React"}
        </div>
        <div
          style={{
            fontFamily: "var(--font-heading)",
            fontSize: "1.05rem",
            fontWeight: 700,
            color: "var(--text)",
            marginBottom: ".35rem",
          }}
        >
          {project.name[lang]}
        </div>
        <div
          style={{
            fontSize: ".85rem",
            color: "var(--muted)",
            lineHeight: 1.6,
            flex: 1,
          }}
        >
          {project.desc[lang]}
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginTop: "1.1rem",
            paddingTop: ".9rem",
            borderTop: "1px solid var(--border)",
          }}
        >
          <span style={{ fontSize: ".72rem", color: "var(--muted)" }}>
            {project.ind[lang]}
          </span>
          <div
            style={{
              width: 26,
              height: 26,
              border: hovered ? "1px solid var(--gold)" : "1px solid var(--border)",
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: hovered ? "var(--gold)" : "transparent",
              color: hovered ? "#08111e" : "var(--muted)",
              fontSize: ".75rem",
              transition: "all .2s",
            }}
          >
            →
          </div>
        </div>
      </div>
    </div>
  );
}
