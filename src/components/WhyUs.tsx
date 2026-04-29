"use client";

import { useLang } from "@/contexts/LangContext";
import { useScrollReveal } from "@/hooks/useScrollReveal";

function Reveal({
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

export default function WhyUs() {
  const { t } = useLang();

  const cards = [
    { num: "01", tKey: "w1.t", dKey: "w1.d", delay: undefined },
    { num: "02", tKey: "w2.t", dKey: "w2.d", delay: "1" },
    { num: "03", tKey: "w3.t", dKey: "w3.d", delay: "2" },
    { num: "04", tKey: "w4.t", dKey: "w4.d", delay: "3" },
  ];

  return (
    <section
      id="why"
      style={{
        background: "var(--bg2)",
        padding: "clamp(5rem,10vw,9rem) clamp(1.5rem,8vw,8rem)",
      }}
    >
      <Reveal>
        <div style={sectionLabel}>{t("why.label")}</div>
      </Reveal>
      <Reveal delay="1">
        <h2 style={sectionTitle}>{t("why.title")}</h2>
      </Reveal>
      <Reveal delay="2">
        <p style={sectionSub}>{t("why.sub")}</p>
      </Reveal>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(240px,1fr))",
          gap: "1.5rem",
        }}
      >
        {cards.map((card) => (
          <WhyCard key={card.num} card={card} t={t} />
        ))}
      </div>
    </section>
  );
}

function WhyCard({
  card,
  t,
}: {
  card: { num: string; tKey: string; dKey: string; delay?: string };
  t: (k: string) => string;
}) {
  const { ref, isVisible } = useScrollReveal();

  return (
    <div
      ref={ref}
      className={`reveal${card.delay ? ` d${card.delay}` : ""}${isVisible ? " visible" : ""}`}
      style={{
        padding: "2rem",
        border: "1px solid var(--border)",
        borderRadius: 12,
        background: "var(--bg)",
        transition: "border-color .3s",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = "rgba(245,166,35,.2)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
      }}
    >
      <div
        style={{
          fontFamily: "var(--font-heading)",
          fontSize: "2.8rem",
          fontWeight: 700,
          color: "var(--gold-dim)",
          lineHeight: 1,
          marginBottom: "1rem",
          letterSpacing: "-.03em",
        }}
      >
        {card.num}
      </div>
      <div
        style={{
          fontFamily: "var(--font-heading)",
          fontSize: "1.05rem",
          fontWeight: 700,
          color: "var(--text)",
          marginBottom: ".45rem",
        }}
      >
        {t(card.tKey)}
      </div>
      <div style={{ fontSize: ".88rem", color: "var(--muted)", lineHeight: 1.7 }}>
        {t(card.dKey)}
      </div>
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
