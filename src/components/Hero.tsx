"use client";

import Link from "next/link";
import { useLang } from "@/contexts/LangContext";
import { useTypewriter } from "@/hooks/useTypewriter";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { useCounter } from "@/hooks/useCounter";

const twWords = {
  es: ["convierten.", "escalan.", "impresionan.", "venden."],
  en: ["convert.", "scale.", "impress.", "sell."],
};

export default function Hero() {
  const { lang, t } = useLang();
  const text = useTypewriter(twWords[lang]);
  const { ref: statsRef, isVisible: statsVisible } = useScrollReveal(0.5);

  const count1 = useCounter(20, 1400, statsVisible);
  const count2 = useCounter(3, 1400, statsVisible);
  const count3 = useCounter(100, 1400, statsVisible);

  const fadeIn = (delay: string): React.CSSProperties => ({
    opacity: 0,
    transform: "translateY(28px)",
    animation: `fadeUp .7s ${delay} forwards`,
  });

  return (
    <section
      id="hero"
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "120px clamp(1.5rem,8vw,8rem) 80px",
        position: "relative",
        overflow: "hidden",
        background: "var(--bg)",
      }}
    >
      {/* Grid overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "linear-gradient(rgba(77,159,255,.04) 1px,transparent 1px),linear-gradient(90deg,rgba(77,159,255,.04) 1px,transparent 1px)",
          backgroundSize: "60px 60px",
          maskImage:
            "radial-gradient(ellipse 80% 70% at 50% 30%,black 20%,transparent 100%)",
        }}
      />

      {/* Orbs */}
      <div
        style={{
          position: "absolute",
          width: 600,
          height: 600,
          borderRadius: "50%",
          filter: "blur(80px)",
          background: "radial-gradient(circle,rgba(245,166,35,.12) 0%,transparent 70%)",
          top: -100,
          right: -80,
          animation: "orbFloat 8s ease-in-out infinite",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          width: 380,
          height: 380,
          borderRadius: "50%",
          filter: "blur(80px)",
          background: "radial-gradient(circle,rgba(77,159,255,.1) 0%,transparent 70%)",
          bottom: 0,
          left: "12%",
          animation: "orbFloat2 11s ease-in-out infinite",
          pointerEvents: "none",
        }}
      />

      {/* Tag */}
      <div style={{ ...fadeIn(".2s"), position: "relative" }}>
        <span
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: ".5rem",
            background: "var(--gold-dim)",
            border: "1px solid rgba(245,166,35,.25)",
            color: "var(--gold)",
            fontSize: ".77rem",
            fontFamily: "var(--font-heading)",
            fontWeight: 600,
            letterSpacing: ".08em",
            textTransform: "uppercase",
            padding: ".35rem .9rem",
            borderRadius: 100,
            marginBottom: "2rem",
          }}
        >
          <span
            style={{
              display: "inline-block",
              width: 6,
              height: 6,
              background: "var(--gold)",
              borderRadius: "50%",
              animation: "pulseDot 2s infinite",
            }}
          />
          {t("hero.tag")}
        </span>
      </div>

      {/* Title */}
      <h1
        style={{
          ...fadeIn(".4s"),
          fontFamily: "var(--font-heading)",
          fontSize: "clamp(2.8rem,7vw,6.2rem)",
          fontWeight: 700,
          lineHeight: 1.05,
          letterSpacing: "-.025em",
          color: "var(--text)",
          maxWidth: "16ch",
          marginBottom: "1.5rem",
          position: "relative",
        }}
      >
        {t("hero.titlePre")}
        <br />
        <span style={{ color: "var(--gold)" }}>{text}</span>
        <span
          style={{
            display: "inline-block",
            width: 3,
            height: ".82em",
            background: "var(--gold)",
            marginLeft: 3,
            verticalAlign: "middle",
            animation: "blink 1s step-end infinite",
          }}
        />
      </h1>

      {/* Subtitle */}
      <p
        style={{
          ...fadeIn(".65s"),
          fontSize: "clamp(1rem,1.8vw,1.15rem)",
          color: "var(--muted)",
          maxWidth: "52ch",
          marginBottom: "2.5rem",
          lineHeight: 1.75,
          position: "relative",
        }}
      >
        {t("hero.sub")}
      </p>

      {/* CTAs */}
      <div
        style={{
          ...fadeIn(".85s"),
          display: "flex",
          gap: "1rem",
          flexWrap: "wrap",
          position: "relative",
        }}
      >
        <Link
          href="/#portfolio"
          style={{
            background: "var(--gold)",
            color: "#08111e",
            fontFamily: "var(--font-heading)",
            fontWeight: 700,
            fontSize: ".95rem",
            padding: ".85rem 2rem",
            borderRadius: 8,
            textDecoration: "none",
            display: "inline-flex",
            alignItems: "center",
            gap: ".5rem",
            transition: "transform .2s, box-shadow .2s",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.transform = "translateY(-2px)";
            (e.currentTarget as HTMLElement).style.boxShadow =
              "0 8px 32px var(--gold-glow)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.transform = "none";
            (e.currentTarget as HTMLElement).style.boxShadow = "none";
          }}
        >
          {t("hero.btn1")}
        </Link>
        <Link
          href="/#contact"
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
            (e.currentTarget as HTMLElement).style.borderColor =
              "rgba(255,255,255,.2)";
            (e.currentTarget as HTMLElement).style.background =
              "rgba(255,255,255,.04)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
            (e.currentTarget as HTMLElement).style.background = "transparent";
          }}
        >
          {t("hero.btn2")}
        </Link>
      </div>

      {/* Stats */}
      <div
        ref={statsRef}
        style={{
          ...fadeIn("1.05s"),
          display: "flex",
          gap: "clamp(1.5rem,4vw,3rem)",
          marginTop: "5rem",
          paddingTop: "3rem",
          borderTop: "1px solid var(--border)",
          flexWrap: "wrap",
          position: "relative",
        }}
      >
        {[
          { count: count1, suffix: "+", label: t("hero.stat1") },
          { count: count2, suffix: "+", label: t("hero.stat2") },
          { count: count3, suffix: "%", label: t("hero.stat3") },
        ].map(({ count, suffix, label }) => (
          <div key={label}>
            <div
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "clamp(1.9rem,3vw,2.4rem)",
                fontWeight: 700,
                color: "var(--gold)",
                lineHeight: 1,
              }}
            >
              {count}
              {suffix}
            </div>
            <div
              style={{
                fontSize: ".78rem",
                color: "var(--muted)",
                textTransform: "uppercase",
                letterSpacing: ".06em",
                marginTop: ".25rem",
              }}
            >
              {label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
