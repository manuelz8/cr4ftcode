"use client";

import { useLang } from "@/contexts/LangContext";
import { useScrollReveal } from "@/hooks/useScrollReveal";

function ReviewCard({
  initials,
  textKey,
  nameKey,
  coKey,
  delay,
  t,
}: {
  initials: string;
  textKey: string;
  nameKey: string;
  coKey: string;
  delay?: string;
  t: (k: string) => string;
}) {
  const { ref, isVisible } = useScrollReveal();

  return (
    <div
      ref={ref}
      className={`reveal${delay ? ` d${delay}` : ""}${isVisible ? " visible" : ""}`}
      style={{
        background: "var(--bg2)",
        border: "1px solid var(--border)",
        borderRadius: 14,
        padding: "1.75rem",
        display: "flex",
        flexDirection: "column",
        gap: "1rem",
        transition: "border-color .3s",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = "rgba(245,166,35,.18)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
      }}
    >
      <div style={{ display: "flex", gap: 3 }}>
        {[...Array(5)].map((_, i) => (
          <span key={i} style={{ color: "var(--gold)", fontSize: "1rem" }}>★</span>
        ))}
      </div>
      <p
        style={{
          fontSize: ".92rem",
          color: "var(--text)",
          lineHeight: 1.7,
          fontStyle: "italic",
          flex: 1,
        }}
      >
        &ldquo;{t(textKey)}&rdquo;
      </p>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: ".75rem",
          paddingTop: ".75rem",
          borderTop: "1px solid var(--border)",
        }}
      >
        <div
          style={{
            width: 38,
            height: 38,
            borderRadius: "50%",
            background: "var(--gold-dim)",
            border: "1px solid rgba(245,166,35,.25)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: "var(--font-heading)",
            fontSize: ".85rem",
            fontWeight: 700,
            color: "var(--gold)",
            flexShrink: 0,
          }}
        >
          {initials}
        </div>
        <div>
          <div
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: ".88rem",
              fontWeight: 700,
              color: "var(--text)",
              lineHeight: 1.2,
            }}
          >
            {t(nameKey)}
          </div>
          <div style={{ fontSize: ".75rem", color: "var(--muted)", marginTop: ".1rem" }}>
            {t(coKey)}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Reviews() {
  const { t } = useLang();
  const { ref: labelRef, isVisible: labelVisible } = useScrollReveal();
  const { ref: titleRef, isVisible: titleVisible } = useScrollReveal();
  const { ref: subRef, isVisible: subVisible } = useScrollReveal();

  const reviews = [
    { initials: "MG", textKey: "r1.text", nameKey: "r1.name", coKey: "r1.co" },
    { initials: "CR", textKey: "r2.text", nameKey: "r2.name", coKey: "r2.co", delay: "1" },
    { initials: "AL", textKey: "r3.text", nameKey: "r3.name", coKey: "r3.co", delay: "2" },
    { initials: "JP", textKey: "r4.text", nameKey: "r4.name", coKey: "r4.co", delay: "3" },
  ];

  return (
    <section
      id="reviews"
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
        {t("rev.label")}
      </div>
      <h2
        ref={titleRef}
        className={`reveal d1${titleVisible ? " visible" : ""}`}
        style={sectionTitle}
      >
        {t("rev.title")}
      </h2>
      <p
        ref={subRef}
        className={`reveal d2${subVisible ? " visible" : ""}`}
        style={sectionSub}
      >
        {t("rev.sub")}
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(280px,1fr))",
          gap: "1.5rem",
        }}
      >
        {reviews.map((r) => (
          <ReviewCard key={r.textKey} {...r} t={t} />
        ))}
      </div>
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
