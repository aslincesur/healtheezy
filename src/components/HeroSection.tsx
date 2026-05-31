"use client";
import Link from "next/link";
import { useLocale, useTranslations } from "next-intl";

export default function HeroSection() {
  const t = useTranslations("hero");
  const locale = useLocale();

  const scrollToTimeline = () => {
    document.getElementById("timeline")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section style={{
      minHeight: "100vh", display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      padding: "120px 2rem 80px",
      background: "radial-gradient(ellipse 80% 60% at 50% 0%, rgba(20,184,166,0.12) 0%, transparent 70%)",
      position: "relative", overflow: "hidden"
    }}>
      <div style={{
        position: "absolute", inset: 0, zIndex: 0,
        backgroundImage: "linear-gradient(rgba(20,184,166,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(20,184,166,0.04) 1px, transparent 1px)",
        backgroundSize: "48px 48px"
      }} />

      <div style={{
        position: "relative", zIndex: 1,
        display: "inline-flex", alignItems: "center", gap: "8px",
        background: "rgba(20,184,166,0.1)", border: "1px solid rgba(20,184,166,0.3)",
        padding: "6px 16px", borderRadius: "100px", marginBottom: "28px"
      }}>
        <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#14B8A6", display: "block" }} />
        <span style={{ color: "#14B8A6", fontSize: 13, fontWeight: 500, fontFamily: "Inter, sans-serif" }}>
          {t("badge")}
        </span>
      </div>

      <h1 style={{
        position: "relative", zIndex: 1,
        fontFamily: "Poppins, sans-serif",
        fontSize: "clamp(2.4rem, 5vw, 4rem)",
        fontWeight: 800, color: "white",
        textAlign: "center", lineHeight: 1.15,
        maxWidth: 780, marginBottom: "24px", letterSpacing: "-1px"
      }}>
        {t("title1")}{" "}
        <span style={{ color: "#14B8A6" }}>{t("title2")}</span>{" "}
        {t("title3")}{" "}
        <span style={{
          background: "linear-gradient(90deg, #FBBF24, #f59e0b)",
          WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent"
        }}>{t("title4")}</span>{" "}
        {t("title5")}
      </h1>

      <p style={{
        position: "relative", zIndex: 1,
        color: "rgba(255,255,255,0.6)", fontSize: "clamp(1rem, 2vw, 1.15rem)",
        textAlign: "center", maxWidth: 580, lineHeight: 1.8,
        marginBottom: "44px", fontFamily: "Inter, sans-serif"
      }}>{t("subtitle")}</p>

      <div style={{ position: "relative", zIndex: 1, display: "flex", gap: "16px", flexWrap: "wrap", justifyContent: "center" }}>
        <Link href={`/${locale}/dashboard`} style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 8,
          background: "linear-gradient(135deg, #FBBF24, #F59E0B)",
          color: "#0A1128",
          border: "none",
          padding: "14px 32px",
          borderRadius: 100,
          fontSize: 16,
          fontWeight: 700,
          fontFamily: "Poppins, sans-serif",
          textDecoration: "none",
          cursor: "pointer",
          boxShadow: "0 0 0 1px rgba(251,191,36,0.35), 0 6px 24px rgba(251,191,36,0.25)",
          transition: "all 0.2s",
        }}
        onMouseEnter={e => {
          e.currentTarget.style.background = "linear-gradient(135deg, #FCD34D, #FBBF24)";
          e.currentTarget.style.boxShadow = "0 0 0 1px rgba(251,191,36,0.5), 0 8px 28px rgba(251,191,36,0.38)";
          e.currentTarget.style.transform = "translateY(-2px)";
        }}
        onMouseLeave={e => {
          e.currentTarget.style.background = "linear-gradient(135deg, #FBBF24, #F59E0B)";
          e.currentTarget.style.boxShadow = "0 0 0 1px rgba(251,191,36,0.35), 0 6px 24px rgba(251,191,36,0.25)";
          e.currentTarget.style.transform = "translateY(0)";
        }}
        >
          <span style={{ fontSize: 17 }}>📍</span>
          {t("processBtn")}
        </Link>

        <button onClick={scrollToTimeline} style={{
          background: "#14B8A6", color: "white", border: "none",
          padding: "14px 32px", borderRadius: "10px", fontSize: 16,
          fontWeight: 600, fontFamily: "Poppins, sans-serif",
          cursor: "pointer", transition: "all 0.2s"
        }}
        onMouseEnter={e => { e.currentTarget.style.background = "#0d9488"; e.currentTarget.style.transform = "translateY(-2px)"; }}
        onMouseLeave={e => { e.currentTarget.style.background = "#14B8A6"; e.currentTarget.style.transform = "translateY(0)"; }}
        >{t("planBtn")}</button>

        <button onClick={scrollToTimeline} style={{
          background: "transparent", color: "white",
          border: "1px solid rgba(255,255,255,0.2)",
          padding: "14px 32px", borderRadius: "10px", fontSize: 16,
          fontWeight: 500, fontFamily: "Inter, sans-serif",
          cursor: "pointer", transition: "all 0.2s"
        }}
        onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(20,184,166,0.5)"; e.currentTarget.style.color = "#14B8A6"; }}
        onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.2)"; e.currentTarget.style.color = "white"; }}
        >{t("howBtn")}</button>
      </div>

      <div style={{
        position: "relative", zIndex: 1,
        display: "flex", gap: "48px", marginTop: "72px",
        flexWrap: "wrap", justifyContent: "center"
      }}>
        {[
          { num: "1.4M+", label: t("stat1") },
          { num: "360°", label: t("stat2") },
          { num: "%100", label: t("stat3") },
          { num: "24/7", label: t("stat4") },
        ].map(stat => (
          <div key={stat.num} style={{ textAlign: "center" }}>
            <div style={{ fontFamily: "Poppins, sans-serif", fontSize: "1.8rem", fontWeight: 700, color: "#14B8A6" }}>{stat.num}</div>
            <div style={{ color: "rgba(255,255,255,0.5)", fontSize: 13, marginTop: 4, fontFamily: "Inter, sans-serif" }}>{stat.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
