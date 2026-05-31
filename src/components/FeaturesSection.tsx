"use client";
import { useTranslations } from "next-intl";

export default function FeaturesSection() {
  const t = useTranslations("features");

  const features = [
    { icon: "🗺️", titleKey: "f1title", descKey: "f1desc", tag: "Smart Map", color: "#14B8A6" },
    { icon: "📋", titleKey: "f2title", descKey: "f2desc", tag: "Timeline", color: "#FBBF24" },
    { icon: "🔒", titleKey: "f3title", descKey: "f3desc", tag: "Vault", color: "#14B8A6" },
    { icon: "⭐", titleKey: "f4title", descKey: "f4desc", tag: "VIP Rating", color: "#FBBF24" },
    { icon: "✂️", titleKey: "f5title", descKey: "f5desc", tag: "Care Layer", color: "#14B8A6" },
    { icon: "🛋️", titleKey: "f6title", descKey: "f6desc", tag: "Companion", color: "#FBBF24" },
  ];

  return (
    <section id="features" style={{ padding: "100px 2rem", background: "rgba(0,0,0,0.2)" }}>
      <div style={{ maxWidth: 1100, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: "64px" }}>
          <span style={{
            color: "#14B8A6", fontSize: 13, fontWeight: 600,
            textTransform: "uppercase", letterSpacing: "2px", fontFamily: "Inter, sans-serif"
          }}>{t("badge")}</span>
          <h2 style={{
            fontFamily: "Poppins, sans-serif", fontSize: "clamp(1.8rem, 3vw, 2.6rem)",
            fontWeight: 700, color: "white", marginTop: 12, letterSpacing: "-0.5px"
          }}>{t("title")}</h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "24px" }}>
          {features.map((f) => (
            <div key={f.titleKey} style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: "16px", padding: "28px", transition: "all 0.25s", cursor: "default"
            }}
            onMouseEnter={e => { const el = e.currentTarget; el.style.background = "rgba(20,184,166,0.05)"; el.style.borderColor = "rgba(20,184,166,0.25)"; el.style.transform = "translateY(-4px)"; }}
            onMouseLeave={e => { const el = e.currentTarget; el.style.background = "rgba(255,255,255,0.03)"; el.style.borderColor = "rgba(255,255,255,0.08)"; el.style.transform = "translateY(0)"; }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "16px" }}>
                <span style={{ fontSize: 32 }}>{f.icon}</span>
                <span style={{
                  background: f.color === "#14B8A6" ? "rgba(20,184,166,0.15)" : "rgba(251,191,36,0.15)",
                  color: f.color, fontSize: 11, fontWeight: 600,
                  padding: "4px 10px", borderRadius: "100px", fontFamily: "Inter, sans-serif"
                }}>{f.tag}</span>
              </div>
              <h3 style={{ fontFamily: "Poppins, sans-serif", fontSize: "1rem", fontWeight: 600, color: "white", marginBottom: "10px" }}>
                {t(f.titleKey)}
              </h3>
              <p style={{ color: "rgba(255,255,255,0.55)", fontSize: 14, lineHeight: 1.7, fontFamily: "Inter, sans-serif" }}>
                {t(f.descKey)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
