"use client";

import { useLang } from "@/contexts/LangContext";
import { useScrollReveal } from "@/hooks/useScrollReveal";

function RevealDiv({
  children,
  delay,
  style,
}: {
  children: React.ReactNode;
  delay?: string;
  style?: React.CSSProperties;
}) {
  const { ref, isVisible } = useScrollReveal();
  return (
    <div
      ref={ref}
      className={`reveal${delay ? ` d${delay}` : ""}${isVisible ? " visible" : ""}`}
      style={style}
    >
      {children}
    </div>
  );
}

export default function Services() {
  const { t } = useLang();

  const cards = [
    {
      icon: "🛒",
      nameKey: "s1.name",
      descKey: "s1.desc",
      tags: ["Shopify", "Liquid", "Shopify Plus", "Integraciones", "CRO"],
      delay: undefined,
    },
    {
      icon: "⚛️",
      nameKey: "s2.name",
      descKey: "s2.desc",
      tags: ["React", "Next.js", "TypeScript", "Tailwind", "Node.js"],
      delay: "1",
    },
    {
      icon: "📱",
      nameKey: "s3.name",
      descKey: "s3.desc",
      tags: ["React Native", "Expo", "iOS", "Android"],
      comingSoon: true,
      delay: "2",
    },
  ];

  return (
    <section
      id="services"
      style={{
        background: "var(--bg2)",
        padding: "clamp(5rem,10vw,9rem) clamp(1.5rem,8vw,8rem)",
      }}
    >
      <RevealDiv>
        <div style={sectionLabel}>{t("services.label")}</div>
      </RevealDiv>
      <RevealDiv delay="1">
        <h2 style={sectionTitle}>{t("services.title")}</h2>
      </RevealDiv>
      <RevealDiv delay="2">
        <p style={sectionSub}>{t("services.sub")}</p>
      </RevealDiv>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(300px,1fr))",
          gap: "1.5px",
          background: "var(--border)",
          border: "1px solid var(--border)",
          borderRadius: 16,
          overflow: "hidden",
        }}
      >
        {cards.map((card) => (
          <ServiceCard key={card.nameKey} card={card} t={t} />
        ))}
      </div>
    </section>
  );
}

function ServiceCard({
  card,
  t,
}: {
  card: {
    icon: string;
    nameKey: string;
    descKey: string;
    tags: string[];
    comingSoon?: boolean;
    delay?: string;
  };
  t: (k: string) => string;
}) {
  const { ref, isVisible } = useScrollReveal();

  return (
    <div
      ref={ref}
      className={`reveal${card.delay ? ` d${card.delay}` : ""}${isVisible ? " visible" : ""}`}
      style={{
        background: "var(--bg2)",
        padding: "2.75rem",
        position: "relative",
        overflow: "hidden",
        transition: "background .3s",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.background = "var(--bg3)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.background = "var(--bg2)";
      }}
    >
      <div
        style={{
          width: 50,
          height: 50,
          borderRadius: 12,
          background: "var(--gold-dim)",
          border: "1px solid rgba(245,166,35,.2)",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          marginBottom: "1.5rem",
          fontSize: "1.4rem",
        }}
      >
        {card.icon}
      </div>
      <div
        style={{
          fontFamily: "var(--font-heading)",
          fontSize: "1.35rem",
          fontWeight: 700,
          color: "var(--text)",
          marginBottom: ".7rem",
        }}
      >
        {t(card.nameKey)}
      </div>
      <p style={{ color: "var(--muted)", fontSize: ".93rem", lineHeight: 1.7, marginBottom: "1.5rem" }}>
        {t(card.descKey)}
      </p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: ".4rem" }}>
        {card.tags.map((tag) => (
          <span
            key={tag}
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: ".7rem",
              fontWeight: 500,
              color: "var(--muted)",
              background: "rgba(255,255,255,.05)",
              border: "1px solid var(--border)",
              padding: ".22rem .65rem",
              borderRadius: 100,
            }}
          >
            {tag}
          </span>
        ))}
      </div>
      {card.comingSoon && (
        <div
          style={{
            marginTop: "1.5rem",
            fontFamily: "var(--font-heading)",
            fontSize: ".78rem",
            color: "var(--blue)",
            display: "flex",
            alignItems: "center",
            gap: ".4rem",
            opacity: 0.8,
          }}
        >
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
            <circle cx="6" cy="6" r="5" stroke="currentColor" strokeWidth="1.5"/>
            <path d="M6 3.5v3l1.5 1.5" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round"/>
          </svg>
          {t("s3.soon")}
        </div>
      )}
    </div>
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
