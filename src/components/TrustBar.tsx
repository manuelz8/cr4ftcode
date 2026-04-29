"use client";

import { useLang } from "@/contexts/LangContext";

const ShopifyIcon = () => (
  <svg width="28" height="28" viewBox="0 0 109 124" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M74.7 14.8s-.3 1-.8 2.7c-5.2-1.5-10.8-1.9-16.3-.4C51.3 6.5 45.5 2 39.3 2c-.3 0-.6 0-.9.1C36.5.8 34.2 0 31.7 0 17.7 0 10.7 17 8.4 25.6 2.9 27.2 0 28 0 28l3 83h72.3L88 28s-8.5-11-13.3-13.2z" fill="#95BF47"/>
    <path d="M75 14.8l-1 .3L88 28l-12.6 83H3L0 28l8.4-2.4C10.7 17 17.7 0 31.7 0c2.5 0 4.8.8 6.7 2.1C39 2 39.3 2 39.6 2c6.2 0 12 4.5 18.3 15.1 5.5-1.5 11.1-1.1 16.3.4.5-1.7.8-2.7.8-2.7z" fill="#5E8E3E"/>
    <path d="M57 90.5L52 75l-8.5 3.5L57 90.5z" fill="#fff"/>
    <path d="M52 75l5 15.5 20-6.5-5.5-15.5L52 75z" fill="#fff" opacity=".4"/>
  </svg>
);

export default function TrustBar() {
  const { t } = useLang();

  const badgeStyle: React.CSSProperties = {
    display: "flex",
    alignItems: "center",
    gap: ".75rem",
    padding: ".6rem 1.4rem",
    border: "1px solid rgba(0,128,96,.3)",
    borderRadius: 10,
    background: "rgba(0,128,96,.07)",
    transition: "border-color .2s, background .2s",
    cursor: "default",
  };

  return (
    <div
      style={{
        background: "var(--bg2)",
        borderTop: "1px solid var(--border)",
        borderBottom: "1px solid var(--border)",
        padding: "2.5rem clamp(1.5rem,8vw,8rem)",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "clamp(2rem,6vw,5rem)",
          flexWrap: "wrap",
        }}
      >
        <span
          style={{
            fontFamily: "var(--font-heading)",
            fontSize: ".72rem",
            fontWeight: 600,
            letterSpacing: ".1em",
            textTransform: "uppercase",
            color: "var(--muted)",
          }}
        >
          {t("trust.label")}
        </span>
        <div style={{ width: 1, height: 32, background: "var(--border)" }} />
        <div
          style={badgeStyle}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.borderColor = "rgba(0,128,96,.5)";
            (e.currentTarget as HTMLElement).style.background = "rgba(0,128,96,.12)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.borderColor = "rgba(0,128,96,.3)";
            (e.currentTarget as HTMLElement).style.background = "rgba(0,128,96,.07)";
          }}
        >
          <ShopifyIcon />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontFamily: "var(--font-heading)", fontSize: ".85rem", fontWeight: 700, color: "#00c67a", lineHeight: 1 }}>
              Shopify Partner
            </span>
            <span style={{ fontSize: ".68rem", color: "var(--muted)", marginTop: ".15rem" }}>
              {t("trust.partner")}
            </span>
          </div>
        </div>
        <div
          style={badgeStyle}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLElement).style.borderColor = "rgba(0,128,96,.5)";
            (e.currentTarget as HTMLElement).style.background = "rgba(0,128,96,.12)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLElement).style.borderColor = "rgba(0,128,96,.3)";
            (e.currentTarget as HTMLElement).style.background = "rgba(0,128,96,.07)";
          }}
        >
          <ShopifyIcon />
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontFamily: "var(--font-heading)", fontSize: ".85rem", fontWeight: 700, color: "#00c67a", lineHeight: 1 }}>
              Shopify Plus
            </span>
            <span style={{ fontSize: ".68rem", color: "var(--muted)", marginTop: ".15rem" }}>
              {t("trust.plus")}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
