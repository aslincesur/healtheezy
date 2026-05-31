"use client";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useState } from "react";
import { operationByUserLabel } from "@/lib/journey-places";

const MapPanel = dynamic(() => import("@/components/MapPanel"), {
  ssr: false,
  loading: () => (
    <div
      style={{
        background: "rgba(255,255,255,0.03)",
        border: "1px solid rgba(255,255,255,0.08)",
        borderRadius: 16,
        padding: "48px",
        textAlign: "center",
        color: "rgba(255,255,255,0.45)",
        fontSize: 14,
      }}
    >
      Harita yükleniyor…
    </div>
  ),
});

const mockUser = {
  name: "Ahmet Yılmaz",
  type: "Sağlık Turisti",
  country: "Almanya",
  operation: "Saç Ekimi",
  operationDate: "15 Haziran 2025",
  clinic: "MedHair Klinik, İstanbul",
  avatar: "AY",
};

const timelineSteps = [
  { day: "Gün 0", title: "Havalimanı Karşılama", icon: "✈️", status: "done" },
  { day: "Gün 1", title: "Klinik Konsültasyonu", icon: "🏥", status: "done" },
  { day: "Gün 2", title: "Saç Ekimi Operasyonu", icon: "⚕️", status: "active" },
  { day: "Gün 3", title: "İlk Yıkama & Bakım", icon: "💆", status: "upcoming" },
  { day: "Gün 4", title: "Post-Op Kontrol", icon: "📋", status: "upcoming" },
  { day: "Gün 5", title: "Şehir & Dinlenme", icon: "🗺️", status: "upcoming" },
  { day: "Gün 6", title: "Dönüş Transferi", icon: "🏠", status: "upcoming" },
];

const documents = [
  { name: "Uçak Bileti", type: "PDF", icon: "✈️", date: "10 Haz 2025", color: "#14B8A6" },
  { name: "Otel Rezervasyonu", type: "PDF", icon: "🏨", date: "10 Haz 2025", color: "#14B8A6" },
  { name: "Ön Konsültasyon Raporu", type: "PDF", icon: "📋", date: "14 Haz 2025", color: "#FBBF24" },
  { name: "Kan Tahlili Sonuçları", type: "PDF", icon: "🧪", date: "14 Haz 2025", color: "#FBBF24" },
];

const tabs = ["Genel Bakış", "Belgelerim", "Harita", "Destek"];

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState("Genel Bakış");

  return (
    <div style={{ minHeight: "100vh", background: "#0A1128", fontFamily: "Inter, sans-serif" }}>

      {/* Top navbar */}
      <nav style={{
        background: "rgba(10,17,40,0.95)", backdropFilter: "blur(12px)",
        borderBottom: "1px solid rgba(20,184,166,0.15)",
        padding: "0 2rem", height: 64,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        position: "sticky", top: 0, zIndex: 50
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 32, height: 32, borderRadius: 8,
            background: "linear-gradient(135deg, #14B8A6, #0d9488)",
            display: "flex", alignItems: "center", justifyContent: "center",
            fontFamily: "Poppins, sans-serif", fontWeight: 800, fontSize: 16, color: "white"
          }}>H</div>
          <span style={{ fontFamily: "Poppins, sans-serif", fontWeight: 700, fontSize: 17, color: "white" }}>Healtheezy</span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{
            display: "flex", alignItems: "center", gap: 8,
            background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)",
            padding: "6px 14px", borderRadius: 100
          }}>
            <div style={{
              width: 28, height: 28, borderRadius: "50%",
              background: "linear-gradient(135deg, #14B8A6, #0d9488)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 11, fontWeight: 700, color: "white"
            }}>{mockUser.avatar}</div>
            <span style={{ color: "white", fontSize: 13, fontWeight: 500 }}>{mockUser.name}</span>
          </div>
          <Link href="/" style={{
            color: "rgba(255,255,255,0.5)", fontSize: 13, textDecoration: "none",
            transition: "color 0.2s"
          }}
          onMouseEnter={e => e.currentTarget.style.color = "#14B8A6"}
          onMouseLeave={e => e.currentTarget.style.color = "rgba(255,255,255,0.5)"}
          >← Ana Sayfa</Link>
        </div>
      </nav>

      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "36px 2rem" }}>

        {/* Welcome banner */}
        <div style={{
          background: "linear-gradient(135deg, rgba(20,184,166,0.12), rgba(20,184,166,0.04))",
          border: "1px solid rgba(20,184,166,0.2)",
          borderRadius: 16, padding: "24px 28px", marginBottom: 32,
          display: "flex", alignItems: "center", justifyContent: "space-between",
          flexWrap: "wrap", gap: 16
        }}>
          <div>
            <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 13, marginBottom: 4 }}>Hoş geldin 👋</p>
            <h1 style={{
              fontFamily: "Poppins, sans-serif", fontSize: "1.6rem",
              fontWeight: 700, color: "white", margin: 0
            }}>{mockUser.name}</h1>
            <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 13, marginTop: 6 }}>
              {mockUser.type} · {mockUser.country} · {mockUser.operation}
            </p>
          </div>
          <div style={{ textAlign: "right" }}>
            <div style={{
              background: "rgba(251,191,36,0.15)", border: "1px solid rgba(251,191,36,0.3)",
              borderRadius: 10, padding: "10px 18px"
            }}>
              <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 11, margin: 0 }}>Operasyon</p>
              <p style={{ color: "#FBBF24", fontSize: 14, fontWeight: 600, margin: "4px 0 0", fontFamily: "Poppins, sans-serif" }}>
                {mockUser.operationDate}
              </p>
              <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 11, margin: "2px 0 0" }}>{mockUser.clinic}</p>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div style={{
          display: "flex", gap: 4, marginBottom: 28,
          background: "rgba(255,255,255,0.04)",
          border: "1px solid rgba(255,255,255,0.08)",
          borderRadius: 12, padding: 4
        }}>
          {tabs.map(tab => (
            <button key={tab} onClick={() => setActiveTab(tab)} style={{
              flex: 1, padding: "10px 0", borderRadius: 9, border: "none",
              background: activeTab === tab ? "#14B8A6" : "transparent",
              color: activeTab === tab ? "white" : "rgba(255,255,255,0.5)",
              fontFamily: "Poppins, sans-serif", fontWeight: 600, fontSize: 13,
              cursor: "pointer", transition: "all 0.2s"
            }}>{tab}</button>
          ))}
        </div>

        {/* GENEL BAKIŞ */}
        {activeTab === "Genel Bakış" && (
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>

            {/* Timeline */}
            <div style={{
              background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: 16, padding: "24px"
            }}>
              <h2 style={{ fontFamily: "Poppins, sans-serif", fontSize: "1rem", fontWeight: 600, color: "white", marginBottom: 20 }}>
                📍 Süreç Takibi
              </h2>
              <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
                {timelineSteps.map((step, i) => (
                  <div key={i} style={{
                    display: "flex", alignItems: "center", gap: 12,
                    opacity: step.status === "upcoming" ? 0.45 : 1
                  }}>
                    <div style={{
                      width: 36, height: 36, borderRadius: "50%", flexShrink: 0,
                      background: step.status === "done" ? "rgba(20,184,166,0.2)"
                        : step.status === "active" ? "rgba(251,191,36,0.2)"
                        : "rgba(255,255,255,0.05)",
                      border: `2px solid ${step.status === "done" ? "#14B8A6" : step.status === "active" ? "#FBBF24" : "rgba(255,255,255,0.1)"}`,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 15
                    }}>{step.status === "done" ? "✓" : step.icon}</div>
                    <div style={{ flex: 1 }}>
                      <p style={{ color: "white", fontSize: 13, fontWeight: 500, margin: 0 }}>{step.title}</p>
                      <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 11, margin: "2px 0 0" }}>{step.day}</p>
                    </div>
                    {step.status === "active" && (
                      <span style={{
                        background: "rgba(251,191,36,0.15)", color: "#FBBF24",
                        fontSize: 10, fontWeight: 600, padding: "3px 8px",
                        borderRadius: 100, letterSpacing: "0.5px"
                      }}>BUGÜN</span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Right column */}
            <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>

              {/* Stats */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 12 }}>
                {[
                  { label: "Kalan Gün", value: "4", color: "#14B8A6" },
                  { label: "Tamamlanan", value: "2/7", color: "#FBBF24" },
                  { label: "Belgeler", value: "4", color: "#14B8A6" },
                  { label: "Aktif Adım", value: "Gün 2", color: "#FBBF24" },
                ].map(stat => (
                  <div key={stat.label} style={{
                    background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)",
                    borderRadius: 12, padding: "16px"
                  }}>
                    <p style={{ color: "rgba(255,255,255,0.45)", fontSize: 11, margin: 0 }}>{stat.label}</p>
                    <p style={{ color: stat.color, fontFamily: "Poppins, sans-serif", fontSize: "1.4rem", fontWeight: 700, margin: "6px 0 0" }}>{stat.value}</p>
                  </div>
                ))}
              </div>

              {/* Son belgeler */}
              <div style={{
                background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)",
                borderRadius: 16, padding: "20px"
              }}>
                <h2 style={{ fontFamily: "Poppins, sans-serif", fontSize: "0.95rem", fontWeight: 600, color: "white", marginBottom: 14 }}>
                  🔒 Son Yüklenen Belgeler
                </h2>
                {documents.slice(0, 3).map((doc, i) => (
                  <div key={i} style={{
                    display: "flex", alignItems: "center", gap: 10,
                    padding: "10px 0",
                    borderBottom: i < 2 ? "1px solid rgba(255,255,255,0.06)" : "none"
                  }}>
                    <span style={{ fontSize: 18 }}>{doc.icon}</span>
                    <div style={{ flex: 1 }}>
                      <p style={{ color: "white", fontSize: 12, fontWeight: 500, margin: 0 }}>{doc.name}</p>
                      <p style={{ color: "rgba(255,255,255,0.35)", fontSize: 11, margin: "2px 0 0" }}>{doc.date}</p>
                    </div>
                    <span style={{
                      background: "rgba(20,184,166,0.1)", color: "#14B8A6",
                      fontSize: 10, fontWeight: 600, padding: "3px 8px", borderRadius: 6
                    }}>{doc.type}</span>
                  </div>
                ))}
              </div>

              {/* Destek */}
              <div style={{
                background: "linear-gradient(135deg, rgba(20,184,166,0.1), rgba(20,184,166,0.04))",
                border: "1px solid rgba(20,184,166,0.2)",
                borderRadius: 16, padding: "20px"
              }}>
                <h2 style={{ fontFamily: "Poppins, sans-serif", fontSize: "0.95rem", fontWeight: 600, color: "white", marginBottom: 8 }}>
                  💬 7/24 Koordinatörün
                </h2>
                <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 12, lineHeight: 1.6, marginBottom: 14 }}>
                  Mehmet Aksoy sana özel atandı. Sorularını iletmek için hazır.
                </p>
                <button style={{
                  background: "#14B8A6", color: "white", border: "none",
                  padding: "10px 20px", borderRadius: 8, fontSize: 13,
                  fontWeight: 600, fontFamily: "Poppins, sans-serif", cursor: "pointer"
                }}>Mesaj Gönder →</button>
              </div>
            </div>
          </div>
        )}

        {/* BELGELERİM */}
        {activeTab === "Belgelerim" && (
          <div>
            <div style={{
              display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20
            }}>
              <h2 style={{ fontFamily: "Poppins, sans-serif", color: "white", fontSize: "1.1rem", fontWeight: 600, margin: 0 }}>
                🔒 Dijital Sağlık Kasası
              </h2>
              <button style={{
                background: "#14B8A6", color: "white", border: "none",
                padding: "9px 18px", borderRadius: 8, fontSize: 13,
                fontWeight: 600, fontFamily: "Poppins, sans-serif", cursor: "pointer"
              }}>+ Belge Yükle</button>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))", gap: 16 }}>
              {documents.map((doc, i) => (
                <div key={i} style={{
                  background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)",
                  borderRadius: 14, padding: "20px", cursor: "pointer", transition: "all 0.2s"
                }}
                onMouseEnter={e => { e.currentTarget.style.borderColor = "rgba(20,184,166,0.3)"; e.currentTarget.style.background = "rgba(20,184,166,0.05)"; }}
                onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)"; e.currentTarget.style.background = "rgba(255,255,255,0.03)"; }}
                >
                  <div style={{ fontSize: 32, marginBottom: 12 }}>{doc.icon}</div>
                  <p style={{ color: "white", fontSize: 13, fontWeight: 600, margin: 0, fontFamily: "Poppins, sans-serif" }}>{doc.name}</p>
                  <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 11, margin: "6px 0 12px" }}>{doc.date}</p>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span style={{
                      background: doc.color === "#14B8A6" ? "rgba(20,184,166,0.15)" : "rgba(251,191,36,0.15)",
                      color: doc.color, fontSize: 10, fontWeight: 600,
                      padding: "3px 8px", borderRadius: 6
                    }}>{doc.type}</span>
                    <span style={{ color: "rgba(255,255,255,0.3)", fontSize: 11 }}>🔐 Şifreli</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* HARİTA */}
        {activeTab === "Harita" && (
          <div
            style={{
              background: "rgba(255,255,255,0.03)",
              border: "1px solid rgba(255,255,255,0.08)",
              borderRadius: 16,
              padding: "24px",
            }}
          >
            <MapPanel
              defaultOperation={
                operationByUserLabel[mockUser.operation] ?? "hair"
              }
            />
          </div>
        )}

        {/* DESTEK */}
        {activeTab === "Destek" && (
          <div style={{
            background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: 16, padding: "48px", textAlign: "center"
          }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>💬</div>
            <h2 style={{ fontFamily: "Poppins, sans-serif", color: "white", fontSize: "1.2rem", fontWeight: 600, marginBottom: 10 }}>
              7/24 Destek Hattı
            </h2>
            <p style={{ color: "rgba(255,255,255,0.45)", fontSize: 14, lineHeight: 1.7, maxWidth: 400, margin: "0 auto 24px" }}>
              Koordinatörün Mehmet Aksoy her an yanında. Canlı chat yakında aktif olacak.
            </p>
            <span style={{
              background: "rgba(251,191,36,0.15)", color: "#FBBF24",
              fontSize: 12, fontWeight: 600, padding: "6px 16px", borderRadius: 100
            }}>Yakında · Canlı Destek</span>
          </div>
        )}
      </div>
    </div>
  );
}
