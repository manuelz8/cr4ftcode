"use client";

import { useState } from "react";
import { useLang } from "@/contexts/LangContext";
import { useScrollReveal } from "@/hooks/useScrollReveal";

export default function Contact() {
  const { lang, t } = useLang();
  const [sent, setSent] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const { ref: leftRef, isVisible: leftVisible } = useScrollReveal();
  const { ref: rightRef, isVisible: rightVisible } = useScrollReveal();

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name || !email) {
      alert(lang === "es" ? "Por favor completa nombre y email." : "Please fill in name and email.");
      return;
    }
    setSent(true);
  }

  return (
    <section
      id="contact"
      style={{
        background: "var(--bg2)",
        padding: "clamp(5rem,10vw,9rem) clamp(1.5rem,8vw,8rem)",
      }}
    >
      <div style={{ display: "inline-flex", alignItems: "center", gap: ".5rem", fontFamily: "var(--font-heading)", fontSize: ".74rem", fontWeight: 600, letterSpacing: ".12em", textTransform: "uppercase" as const, color: "var(--gold)", marginBottom: "1rem" }}>
        {t("contact.label")}
      </div>

      <div className="contact-wrap" style={{ display: "grid", gridTemplateColumns: "1fr 1.2fr", gap: "5rem", alignItems: "start" }}>
        {/* Left */}
        <div ref={leftRef} className={`reveal${leftVisible ? " visible" : ""}`}>
          <h2 style={{ fontFamily: "var(--font-heading)", fontSize: "clamp(2rem,4vw,3rem)", fontWeight: 700, lineHeight: 1.1, letterSpacing: "-.02em", color: "var(--text)", marginBottom: "1rem" }}>
            {t("contact.title")}
          </h2>
          <p style={{ fontSize: "1rem", color: "var(--muted)", maxWidth: "56ch", lineHeight: 1.75, marginBottom: "3.5rem" }}>
            {t("contact.sub")}
          </p>
          <Channel href="mailto:hola@cr4ftcode.com" icon="✉️" label="Email" value="hola@cr4ftcode.com" />
          <Channel href="https://wa.me/1234567890" icon="💬" label="WhatsApp" value="+1 (234) 567-890" />
        </div>

        {/* Right: form */}
        <div ref={rightRef} className={`reveal d1${rightVisible ? " visible" : ""}`} style={{ background: "var(--bg)", border: "1px solid var(--border)", borderRadius: 16, padding: "2.25rem" }}>
          <div style={{ fontFamily: "var(--font-heading)", fontSize: "1.25rem", fontWeight: 700, color: "var(--text)", marginBottom: "1.75rem" }}>
            {t("contact.formTitle")}
          </div>

          {sent ? (
            <div style={{ textAlign: "center", padding: "2rem" }}>
              <div style={{ fontSize: "2.2rem", marginBottom: ".5rem" }}>✅</div>
              <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "1.05rem" }}>{t("form.okTitle")}</h3>
              <p style={{ color: "var(--muted)", fontSize: ".9rem", marginTop: ".5rem" }}>{t("form.okSub")}</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div className="form-row" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginBottom: "1.1rem" }}>
                <Field label={t("form.name")} placeholder={t("form.namePh")}>
                  <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder={t("form.namePh")} style={inputStyle} />
                </Field>
                <Field label={t("form.email")} placeholder={t("form.emailPh")}>
                  <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder={t("form.emailPh")} style={inputStyle} />
                </Field>
              </div>
              <Field label={t("form.service")} style={{ marginBottom: "1.1rem" }}>
                <select style={inputStyle}>
                  <option value="" disabled>{t("form.servicePh")}</option>
                  <option>{t("form.opt1")}</option>
                  <option>{t("form.opt2")}</option>
                  <option>{t("form.opt3")}</option>
                  <option>{t("form.opt4")}</option>
                </select>
              </Field>
              <Field label={t("form.msg")} style={{ marginBottom: "1.1rem" }}>
                <textarea rows={4} placeholder={t("form.msgPh")} style={{ ...inputStyle, resize: "vertical", minHeight: 90 }} />
              </Field>
              <button
                type="submit"
                style={{
                  width: "100%",
                  background: "var(--gold)",
                  color: "#08111e",
                  fontFamily: "var(--font-heading)",
                  fontWeight: 700,
                  fontSize: ".95rem",
                  padding: ".85rem",
                  border: "none",
                  borderRadius: 8,
                  cursor: "pointer",
                  marginTop: ".5rem",
                  transition: "opacity .2s, transform .2s",
                }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.opacity = ".9"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.opacity = "1"; }}
              >
                {t("form.send")}
              </button>
            </form>
          )}
        </div>
      </div>

      <style>{`
        @media (max-width: 800px) { .contact-wrap { grid-template-columns: 1fr !important; gap: 3rem !important; } }
        @media (max-width: 500px) { .form-row { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  );
}

function Channel({ href, icon, label, value }: { href: string; icon: string; label: string; value: string }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      style={{
        display: "flex",
        alignItems: "center",
        gap: "1rem",
        padding: ".9rem 1.2rem",
        border: "1px solid var(--border)",
        borderRadius: 10,
        marginBottom: ".75rem",
        textDecoration: "none",
        color: "var(--text)",
        background: "var(--bg3)",
        transition: "border-color .2s, background .2s",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = "rgba(245,166,35,.25)";
        (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,.03)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.borderColor = "var(--border)";
        (e.currentTarget as HTMLElement).style.background = "var(--bg3)";
      }}
    >
      <div style={{ width: 38, height: 38, borderRadius: 8, background: "var(--gold-dim)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "1rem", flexShrink: 0 }}>
        {icon}
      </div>
      <div>
        <div style={{ fontFamily: "var(--font-heading)", fontSize: ".7rem", fontWeight: 600, letterSpacing: ".06em", textTransform: "uppercase", color: "var(--muted)" }}>{label}</div>
        <div style={{ fontSize: ".92rem", color: "var(--text)", marginTop: ".05rem" }}>{value}</div>
      </div>
    </a>
  );
}

function Field({ label, children, style }: { label: string; children: React.ReactNode; placeholder?: string; style?: React.CSSProperties }) {
  return (
    <div style={style}>
      <label style={{ display: "block", fontFamily: "var(--font-heading)", fontSize: ".72rem", fontWeight: 600, letterSpacing: ".05em", textTransform: "uppercase", color: "var(--muted)", marginBottom: ".4rem" }}>
        {label}
      </label>
      {children}
    </div>
  );
}

const inputStyle: React.CSSProperties = {
  width: "100%",
  background: "var(--bg2)",
  border: "1px solid var(--border)",
  borderRadius: 8,
  color: "var(--text)",
  fontFamily: "var(--font-body)",
  fontSize: ".93rem",
  padding: ".7rem .95rem",
  outline: "none",
  appearance: "none",
};
