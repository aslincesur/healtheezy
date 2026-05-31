"use client";
import Link from "next/link";
import { useState } from "react";
import { useTranslations, useLocale } from "next-intl";
import AuthModal from "./AuthModal";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Navbar() {
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<"login" | "register">("register");
  const t = useTranslations("nav");
  const locale = useLocale();

  const openAuth = (mode: "login" | "register") => {
    setAuthMode(mode);
    setAuthOpen(true);
  };

  return (
    <>
      <nav style={{
        position: "fixed", top: 0, left: 0, right: 0, zIndex: 50,
        background: "rgba(10,17,40,0.92)", backdropFilter: "blur(12px)",
        borderBottom: "1px solid rgba(20,184,166,0.15)",
        padding: "0 2rem", height: "68px",
        display: "flex", alignItems: "center", justifyContent: "space-between"
      }}>
        <Link href={`/${locale}`} style={{
          display: "flex", alignItems: "center", gap: "10px", textDecoration: "none"
        }}>
          <div style={{
            width: 36, height: 36, borderRadius: "10px",
            background: "linear-gradient(135deg, #14B8A6, #0d9488)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontSize: 18, fontWeight: 800, color: "white", fontFamily: "Poppins, sans-serif"
          }}>H</div>
          <span style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 20, color: "white", letterSpacing: "-0.3px" }}>
            Healtheezy
          </span>
        </Link>

        <div style={{ display: "flex", gap: "1.5rem", alignItems: "center" }}>
          {[
            { key: "services", label: t("services"), href: "#features" },
            { key: "flights", label: t("flights"), href: "#flights" },
            { key: "howItWorks", label: t("howItWorks"), href: "#timeline" },
            { key: "clinics", label: t("clinics"), href: "#" },
            { key: "contact", label: t("contact"), href: "#" },
          ].map(item => (
            <a key={item.key} href={item.href} style={{
              color: "rgba(255,255,255,0.7)", fontSize: 14,
              fontFamily: "Inter, sans-serif", textDecoration: "none",
              transition: "color 0.2s"
            }}
            onMouseEnter={e => (e.currentTarget.style.color = "#14B8A6")}
            onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.7)")}
            >{item.label}</a>
          ))}

          <div
            style={{
              width: 1,
              height: 28,
              background: "rgba(255,255,255,0.12)",
              margin: "0 4px",
              flexShrink: 0,
            }}
            aria-hidden
          />

          <Link href={`/${locale}/dashboard`} style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            color: "#0A1128",
            fontSize: 13,
            fontFamily: "Poppins, sans-serif",
            fontWeight: 700,
            textDecoration: "none",
            padding: "9px 18px",
            borderRadius: 100,
            background: "linear-gradient(135deg, #FBBF24, #F59E0B)",
            boxShadow: "0 0 0 1px rgba(251,191,36,0.35), 0 4px 16px rgba(251,191,36,0.22)",
            transition: "all 0.2s",
            letterSpacing: "0.2px",
            flexShrink: 0,
          }}
          onMouseEnter={e => {
            e.currentTarget.style.background = "linear-gradient(135deg, #FCD34D, #FBBF24)";
            e.currentTarget.style.boxShadow = "0 0 0 1px rgba(251,191,36,0.5), 0 6px 22px rgba(251,191,36,0.35)";
            e.currentTarget.style.transform = "translateY(-1px)";
          }}
          onMouseLeave={e => {
            e.currentTarget.style.background = "linear-gradient(135deg, #FBBF24, #F59E0B)";
            e.currentTarget.style.boxShadow = "0 0 0 1px rgba(251,191,36,0.35), 0 4px 16px rgba(251,191,36,0.22)";
            e.currentTarget.style.transform = "translateY(0)";
          }}
          >
            <span style={{ fontSize: 14 }}>📍</span>
            {t("myProcess")}
          </Link>

          <div
            style={{
              width: 1,
              height: 28,
              background: "rgba(255,255,255,0.12)",
              margin: "0 4px",
              flexShrink: 0,
            }}
            aria-hidden
          />

          <LanguageSwitcher currentLocale={locale} />

          <button onClick={() => openAuth("login")} style={{
            background: "transparent", color: "rgba(255,255,255,0.8)",
            border: "1px solid rgba(255,255,255,0.15)",
            padding: "8px 18px", borderRadius: "8px", fontSize: 14,
            fontWeight: 500, fontFamily: "Inter, sans-serif",
            cursor: "pointer", transition: "all 0.2s"
          }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(20,184,166,0.4)"; e.currentTarget.style.color = "#14B8A6"; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.15)"; e.currentTarget.style.color = "rgba(255,255,255,0.8)"; }}
          >{t("login")}</button>

          <button onClick={() => openAuth("register")} style={{
            background: "#14B8A6", color: "white",
            padding: "8px 20px", borderRadius: "8px", fontSize: 14,
            fontWeight: 600, fontFamily: "Poppins, sans-serif",
            border: "none", cursor: "pointer", transition: "background 0.2s"
          }}
          onMouseEnter={e => (e.currentTarget.style.background = "#0d9488")}
          onMouseLeave={e => (e.currentTarget.style.background = "#14B8A6")}
          >{t("register")}</button>
        </div>
      </nav>

      {authOpen && <AuthModal initialMode={authMode} onClose={() => setAuthOpen(false)} />}
    </>
  );
}
