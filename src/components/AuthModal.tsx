"use client";
import { useState } from "react";

type Mode = "login" | "register";
type UserType = "tourist" | "local" | "companion";

export default function AuthModal({
  onClose,
  initialMode = "register",
}: {
  onClose: () => void;
  initialMode?: Mode;
}) {
  const [mode, setMode] = useState<Mode>(initialMode);
  const [userType, setUserType] = useState<UserType>("tourist");
  const [step, setStep] = useState(1);

  const userTypes = [
    { id: "tourist", label: "Sağlık Turisti", icon: "✈️", desc: "Yurt dışından tedavi için geliyorum" },
    { id: "local", label: "Yerel Hasta", icon: "🏥", desc: "Türkiye'de yaşıyorum" },
    { id: "companion", label: "Refakatçi", icon: "🤝", desc: "Yakınıma eşlik ediyorum" },
  ];

  return (
    <div style={{
      position: "fixed", inset: 0, zIndex: 1000,
      background: "rgba(0,0,0,0.75)", backdropFilter: "blur(8px)",
      display: "flex", alignItems: "center", justifyContent: "center",
      padding: "1rem"
    }} onClick={onClose}>
      <div style={{
        background: "#0f1a35", border: "1px solid rgba(20,184,166,0.2)",
        borderRadius: "20px", padding: "40px", width: "100%", maxWidth: 480,
        position: "relative"
      }} onClick={e => e.stopPropagation()}>

        {/* Close */}
        <button onClick={onClose} style={{
          position: "absolute", top: 16, right: 16,
          background: "rgba(255,255,255,0.07)", border: "none",
          color: "rgba(255,255,255,0.5)", width: 32, height: 32,
          borderRadius: "50%", cursor: "pointer", fontSize: 18,
          display: "flex", alignItems: "center", justifyContent: "center"
        }}>×</button>

        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 28 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            background: "linear-gradient(135deg, #14B8A6, #0d9488)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontFamily: "Poppins, sans-serif", fontWeight: 800, fontSize: 18, color: "white"
          }}>H</div>
          <span style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 18, color: "white" }}>Healtheezy</span>
        </div>

        {/* Tab toggle */}
        <div style={{
          display: "flex", background: "rgba(255,255,255,0.05)",
          borderRadius: 10, padding: 4, marginBottom: 28
        }}>
          {(["register", "login"] as Mode[]).map(m => (
            <button key={m} onClick={() => { setMode(m); setStep(1); }} style={{
              flex: 1, padding: "9px 0", borderRadius: 8, border: "none",
              background: mode === m ? "#14B8A6" : "transparent",
              color: mode === m ? "white" : "rgba(255,255,255,0.5)",
              fontFamily: "Poppins, sans-serif", fontWeight: 600, fontSize: 14,
              cursor: "pointer", transition: "all 0.2s"
            }}>
              {m === "register" ? "Üye Ol" : "Giriş Yap"}
            </button>
          ))}
        </div>

        {/* REGISTER FLOW */}
        {mode === "register" && (
          <>
            {step === 1 && (
              <>
                <p style={{ color: "rgba(255,255,255,0.6)", fontSize: 13, fontFamily: "Inter, sans-serif", marginBottom: 20 }}>
                  Sana özel deneyim için kim olduğunu seç:
                </p>
                <div style={{ display: "flex", flexDirection: "column", gap: 12, marginBottom: 28 }}>
                  {userTypes.map(t => (
                    <button key={t.id} onClick={() => setUserType(t.id as UserType)} style={{
                      display: "flex", alignItems: "center", gap: 14,
                      padding: "14px 16px", borderRadius: 12, cursor: "pointer",
                      border: `1px solid ${userType === t.id ? "#14B8A6" : "rgba(255,255,255,0.1)"}`,
                      background: userType === t.id ? "rgba(20,184,166,0.1)" : "rgba(255,255,255,0.03)",
                      transition: "all 0.2s", textAlign: "left"
                    }}>
                      <span style={{ fontSize: 24 }}>{t.icon}</span>
                      <div>
                        <div style={{ color: "white", fontFamily: "Poppins, sans-serif", fontWeight: 600, fontSize: 14 }}>{t.label}</div>
                        <div style={{ color: "rgba(255,255,255,0.45)", fontSize: 12, fontFamily: "Inter, sans-serif" }}>{t.desc}</div>
                      </div>
                      {userType === t.id && (
                        <div style={{ marginLeft: "auto", color: "#14B8A6", fontSize: 18 }}>✓</div>
                      )}
                    </button>
                  ))}
                </div>
                <button onClick={() => setStep(2)} style={{
                  width: "100%", padding: "14px", background: "#14B8A6",
                  color: "white", border: "none", borderRadius: 10,
                  fontFamily: "Poppins, sans-serif", fontWeight: 600, fontSize: 15,
                  cursor: "pointer", transition: "background 0.2s"
                }}
                onMouseEnter={e => e.currentTarget.style.background = "#0d9488"}
                onMouseLeave={e => e.currentTarget.style.background = "#14B8A6"}
                >
                  Devam Et →
                </button>
              </>
            )}

            {step === 2 && (
              <>
                <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 24 }}>
                  <button onClick={() => setStep(1)} style={{
                    background: "none", border: "none", color: "#14B8A6",
                    cursor: "pointer", fontSize: 18, padding: 0
                  }}>←</button>
                  <span style={{ color: "rgba(255,255,255,0.5)", fontSize: 13, fontFamily: "Inter, sans-serif" }}>
                    {userTypes.find(t => t.id === userType)?.icon} {userTypes.find(t => t.id === userType)?.label}
                  </span>
                </div>

                <div style={{ display: "flex", flexDirection: "column", gap: 14, marginBottom: 20 }}>
                  <div style={{ display: "flex", gap: 12 }}>
                    {["Ad", "Soyad"].map(label => (
                      <div key={label} style={{ flex: 1 }}>
                        <label style={{ color: "rgba(255,255,255,0.5)", fontSize: 12, fontFamily: "Inter, sans-serif", display: "block", marginBottom: 6 }}>{label}</label>
                        <input placeholder={label} style={{
                          width: "100%", padding: "11px 14px",
                          background: "rgba(255,255,255,0.05)",
                          border: "1px solid rgba(255,255,255,0.1)",
                          borderRadius: 8, color: "white", fontSize: 14,
                          fontFamily: "Inter, sans-serif", outline: "none"
                        }} />
                      </div>
                    ))}
                  </div>

                  {[
                    { label: "E-posta", placeholder: "ornek@email.com", type: "email" },
                    { label: "Telefon", placeholder: "+90 5XX XXX XX XX", type: "tel" },
                    { label: "Şifre", placeholder: "En az 8 karakter", type: "password" },
                  ].map(field => (
                    <div key={field.label}>
                      <label style={{ color: "rgba(255,255,255,0.5)", fontSize: 12, fontFamily: "Inter, sans-serif", display: "block", marginBottom: 6 }}>{field.label}</label>
                      <input type={field.type} placeholder={field.placeholder} style={{
                        width: "100%", padding: "11px 14px",
                        background: "rgba(255,255,255,0.05)",
                        border: "1px solid rgba(255,255,255,0.1)",
                        borderRadius: 8, color: "white", fontSize: 14,
                        fontFamily: "Inter, sans-serif", outline: "none"
                      }} />
                    </div>
                  ))}

                  {userType === "tourist" && (
                    <div>
                      <label style={{ color: "rgba(255,255,255,0.5)", fontSize: 12, fontFamily: "Inter, sans-serif", display: "block", marginBottom: 6 }}>Ülke</label>
                      <select style={{
                        width: "100%", padding: "11px 14px",
                        background: "#0f1a35", border: "1px solid rgba(255,255,255,0.1)",
                        borderRadius: 8, color: "white", fontSize: 14,
                        fontFamily: "Inter, sans-serif", outline: "none"
                      }}>
                        <option value="">Ülkenizi seçin</option>
                        {["Almanya", "İngiltere", "Hollanda", "Fransa", "ABD", "Körfez Ülkeleri", "Diğer"].map(c => (
                          <option key={c}>{c}</option>
                        ))}
                      </select>
                    </div>
                  )}
                </div>

                <p style={{ color: "rgba(255,255,255,0.35)", fontSize: 11, fontFamily: "Inter, sans-serif", marginBottom: 16, lineHeight: 1.6 }}>
                  Kayıt olarak <span style={{ color: "#14B8A6" }}>Kullanım Koşulları</span>&apos;nı ve <span style={{ color: "#14B8A6" }}>KVKK Aydınlatma Metni</span>&apos;ni kabul etmiş sayılırsınız.
                </p>

                <button style={{
                  width: "100%", padding: "14px", background: "#14B8A6",
                  color: "white", border: "none", borderRadius: 10,
                  fontFamily: "Poppins, sans-serif", fontWeight: 600, fontSize: 15,
                  cursor: "pointer", transition: "background 0.2s"
                }}
                onMouseEnter={e => e.currentTarget.style.background = "#0d9488"}
                onMouseLeave={e => e.currentTarget.style.background = "#14B8A6"}
                >
                  Hesap Oluştur
                </button>
              </>
            )}
          </>
        )}

        {/* LOGIN FLOW */}
        {mode === "login" && (
          <>
            <div style={{ display: "flex", flexDirection: "column", gap: 14, marginBottom: 20 }}>
              {[
                { label: "E-posta", placeholder: "ornek@email.com", type: "email" },
                { label: "Şifre", placeholder: "Şifreniz", type: "password" },
              ].map(field => (
                <div key={field.label}>
                  <label style={{ color: "rgba(255,255,255,0.5)", fontSize: 12, fontFamily: "Inter, sans-serif", display: "block", marginBottom: 6 }}>{field.label}</label>
                  <input type={field.type} placeholder={field.placeholder} style={{
                    width: "100%", padding: "11px 14px",
                    background: "rgba(255,255,255,0.05)",
                    border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: 8, color: "white", fontSize: 14,
                    fontFamily: "Inter, sans-serif", outline: "none"
                  }} />
                </div>
              ))}
            </div>

            <div style={{ textAlign: "right", marginBottom: 20 }}>
              <a href="#" style={{ color: "#14B8A6", fontSize: 13, fontFamily: "Inter, sans-serif", textDecoration: "none" }}>
                Şifremi Unuttum
              </a>
            </div>

            <button style={{
              width: "100%", padding: "14px", background: "#14B8A6",
              color: "white", border: "none", borderRadius: 10,
              fontFamily: "Poppins, sans-serif", fontWeight: 600, fontSize: 15,
              cursor: "pointer", transition: "background 0.2s"
            }}
            onMouseEnter={e => e.currentTarget.style.background = "#0d9488"}
            onMouseLeave={e => e.currentTarget.style.background = "#14B8A6"}
            >
              Giriş Yap
            </button>

            <div style={{ display: "flex", alignItems: "center", gap: 12, margin: "20px 0" }}>
              <div style={{ flex: 1, height: 1, background: "rgba(255,255,255,0.1)" }} />
              <span style={{ color: "rgba(255,255,255,0.3)", fontSize: 12, fontFamily: "Inter, sans-serif" }}>veya</span>
              <div style={{ flex: 1, height: 1, background: "rgba(255,255,255,0.1)" }} />
            </div>

            <button style={{
              width: "100%", padding: "13px",
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.12)",
              borderRadius: 10, color: "white", fontSize: 14,
              fontFamily: "Inter, sans-serif", fontWeight: 500,
              cursor: "pointer", display: "flex", alignItems: "center",
              justifyContent: "center", gap: 10
            }}>
              <span style={{ fontSize: 18 }}>G</span> Google ile Giriş Yap
            </button>
          </>
        )}
      </div>
    </div>
  );
}
