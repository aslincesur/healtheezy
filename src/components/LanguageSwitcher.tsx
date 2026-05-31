"use client";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";

const languages = [
  { code: "tr", label: "TR", flag: "🇹🇷", name: "Türkçe" },
  { code: "en", label: "EN", flag: "🇬🇧", name: "English" },
  { code: "de", label: "DE", flag: "🇩🇪", name: "Deutsch" },
  { code: "ar", label: "AR", flag: "🇸🇦", name: "العربية" },
];

const locales = ["tr", "en", "de", "ar"];

export default function LanguageSwitcher({ currentLocale }: { currentLocale: string }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const current = languages.find(l => l.code === currentLocale) || languages[0];

  const switchLocale = (code: string) => {
    const segments = pathname.split("/").filter(Boolean);

    // Mevcut locale varsa değiştir, yoksa başa ekle
    if (segments.length > 0 && locales.includes(segments[0])) {
      segments[0] = code;
    } else {
      segments.unshift(code);
    }

    router.push("/" + segments.join("/"));
    setOpen(false);
  };

  return (
    <div style={{ position: "relative" }}>
      <button onClick={() => setOpen(!open)} style={{
        display: "flex", alignItems: "center", gap: 6,
        background: "rgba(255,255,255,0.06)",
        border: "1px solid rgba(255,255,255,0.12)",
        padding: "7px 12px", borderRadius: 8, cursor: "pointer",
        color: "white", fontSize: 13, fontFamily: "Inter, sans-serif",
        transition: "all 0.2s"
      }}>
        <span style={{ fontSize: 16 }}>{current.flag}</span>
        <span style={{ fontWeight: 600 }}>{current.label}</span>
        <span style={{ color: "rgba(255,255,255,0.4)", fontSize: 10 }}>{open ? "▲" : "▼"}</span>
      </button>

      {open && (
        <>
          <div style={{ position: "fixed", inset: 0, zIndex: 99 }} onClick={() => setOpen(false)} />
          <div style={{
            position: "absolute", top: "calc(100% + 8px)", right: 0,
            background: "#0f1a35", border: "1px solid rgba(20,184,166,0.2)",
            borderRadius: 12, overflow: "hidden", zIndex: 100,
            boxShadow: "0 16px 40px rgba(0,0,0,0.4)", minWidth: 160
          }}>
            {languages.map(lang => (
              <button key={lang.code} onClick={() => switchLocale(lang.code)} style={{
                display: "flex", alignItems: "center", gap: 10,
                width: "100%", padding: "11px 16px", border: "none",
                background: lang.code === currentLocale ? "rgba(20,184,166,0.1)" : "transparent",
                color: lang.code === currentLocale ? "#14B8A6" : "rgba(255,255,255,0.8)",
                fontSize: 13, fontFamily: "Inter, sans-serif",
                cursor: "pointer", transition: "background 0.15s", textAlign: "left"
              }}
              onMouseEnter={e => { if (lang.code !== currentLocale) e.currentTarget.style.background = "rgba(255,255,255,0.05)"; }}
              onMouseLeave={e => { if (lang.code !== currentLocale) e.currentTarget.style.background = "transparent"; }}
              >
                <span style={{ fontSize: 18 }}>{lang.flag}</span>
                <span style={{ fontWeight: lang.code === currentLocale ? 600 : 400 }}>{lang.name}</span>
                {lang.code === currentLocale && <span style={{ marginLeft: "auto", fontSize: 12 }}>✓</span>}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
