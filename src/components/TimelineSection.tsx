"use client";
import { useState } from "react";

const operations = [
  { id: "hair", label: "Saç Ekimi", icon: "💆" },
  { id: "dental", label: "Diş Tedavisi", icon: "🦷" },
  { id: "aesthetic", label: "Estetik Cerrahi", icon: "✨" },
  { id: "eye", label: "Göz Ameliyatı", icon: "👁️" },
  { id: "ortho", label: "Ortopedi", icon: "🦴" },
];

const timelineData: Record<string, { day: string; title: string; desc: string; icon: string; color: string }[]> = {
  hair: [
    { day: "Gün 0", title: "Havalimanı Karşılama", desc: "VIP transfer aracı ve Türkçe/İngilizce tercümanınız sizi karşılar.", icon: "✈️", color: "#14B8A6" },
    { day: "Gün 1", title: "Klinik Konsültasyonu", desc: "Uzman doktorla ön görüşme, saç analizi ve operasyon planlaması.", icon: "🏥", color: "#14B8A6" },
    { day: "Gün 2", title: "Saç Ekimi Operasyonu", desc: "FUE/DHI tekniği ile 6-8 saatlik operasyon. Refakatçiniz için konfor alanı hazır.", icon: "⚕️", color: "#FBBF24" },
    { day: "Gün 3", title: "İlk Yıkama & Bakım", desc: "Medikal sertifikalı partnerde hassas ilk yıkama ve bakım kontrolü.", icon: "💆", color: "#14B8A6" },
    { day: "Gün 4", title: "Post-Op Kontrol", desc: "Doktor kontrolü, ilaç düzenlemesi ve taburculuk raporu hazırlanır.", icon: "📋", color: "#14B8A6" },
    { day: "Gün 5", title: "Şehir & Dinlenme", desc: "Post-op onaylı hafif aktivite. Akıllı haritadan uygun restoran önerileri.", icon: "🗺️", color: "#FBBF24" },
    { day: "Gün 6", title: "Dönüş Transferi", desc: "VIP transfer ile havalimanına ulaşım. Dijital epikriz kasanıza eklendi.", icon: "🏠", color: "#14B8A6" },
  ],
  dental: [
    { day: "Gün 0", title: "Havalimanı Karşılama", desc: "VIP transfer aracı ve koordinatörünüz sizi karşılar.", icon: "✈️", color: "#14B8A6" },
    { day: "Gün 1", title: "Diş Analizi & X-Ray", desc: "Panoramik röntgen, 3D tarama ve tedavi planı hazırlanır.", icon: "🦷", color: "#14B8A6" },
    { day: "Gün 2", title: "Hazırlık Seansı", desc: "Diş eti tedavisi ve gerekli ön işlemler tamamlanır.", icon: "⚕️", color: "#FBBF24" },
    { day: "Gün 3", title: "Ana Tedavi", desc: "İmplant, veneer veya kaplama uygulaması gerçekleştirilir.", icon: "✨", color: "#FBBF24" },
    { day: "Gün 4", title: "Kontrol & Onay", desc: "Final kontrol, uyum testi ve bakım talimatları verilir.", icon: "📋", color: "#14B8A6" },
    { day: "Gün 5", title: "Dönüş Transferi", desc: "VIP transfer ile havalimanına ulaşım. Belgeler kasanıza eklendi.", icon: "🏠", color: "#14B8A6" },
  ],
  aesthetic: [
    { day: "Gün 0", title: "Havalimanı Karşılama", desc: "Gizlilik öncelikli VIP transfer ve kişisel koordinatör.", icon: "✈️", color: "#14B8A6" },
    { day: "Gün 1", title: "Doktor Konsültasyonu", desc: "Detaylı analiz, beklenti görüşmesi ve operasyon planlaması.", icon: "🏥", color: "#14B8A6" },
    { day: "Gün 2", title: "Pre-Op Hazırlık", desc: "Kan tahlilleri, anestezi değerlendirmesi ve son onay.", icon: "💉", color: "#FBBF24" },
    { day: "Gün 3", title: "Operasyon Günü", desc: "Cerrahi müdahale. Refakatçiniz için premium bekleme alanı.", icon: "⚕️", color: "#FBBF24" },
    { day: "Gün 4-5", title: "Klinik Gözlemi", desc: "Doktor gözetiminde iyileşme, ağrı yönetimi ve takip.", icon: "🛏️", color: "#14B8A6" },
    { day: "Gün 6", title: "Post-Op Bakım", desc: "Medikal cilt bakımı ve sertifikalı partner salon ziyareti.", icon: "💆", color: "#14B8A6" },
    { day: "Gün 7", title: "Taburculuk & Dönüş", desc: "Final kontrol, epikriz ve VIP havalimanı transferi.", icon: "🏠", color: "#14B8A6" },
  ],
  eye: [
    { day: "Gün 0", title: "Havalimanı Karşılama", desc: "VIP transfer ve göz kliniği koordinatörü karşılaması.", icon: "✈️", color: "#14B8A6" },
    { day: "Gün 1", title: "Göz Analizi", desc: "Kornea haritalaması, göz içi basınç ölçümü ve uygunluk testi.", icon: "👁️", color: "#14B8A6" },
    { day: "Gün 2", title: "Laser Operasyonu", desc: "LASIK/LASEK işlemi. 20-30 dakikalık operasyon.", icon: "⚕️", color: "#FBBF24" },
    { day: "Gün 3", title: "İlk Kontrol", desc: "Sabah görme testi ve göz damlası düzenlemesi.", icon: "📋", color: "#14B8A6" },
    { day: "Gün 4", title: "Dönüş Transferi", desc: "Final onay ve VIP havalimanı transferi.", icon: "🏠", color: "#14B8A6" },
  ],
  ortho: [
    { day: "Gün 0", title: "Havalimanı Karşılama", desc: "Medikal ekipman uyumlu araç ve koordinatör karşılaması.", icon: "✈️", color: "#14B8A6" },
    { day: "Gün 1", title: "Ortopedi Konsültasyonu", desc: "MR, röntgen analizi ve cerrahi plan hazırlanması.", icon: "🦴", color: "#14B8A6" },
    { day: "Gün 2", title: "Pre-Op Hazırlık", desc: "Tahliller, anestezi değerlendirmesi ve ameliyathane hazırlığı.", icon: "💉", color: "#FBBF24" },
    { day: "Gün 3", title: "Ameliyat", desc: "Ortopedik cerrahi müdahale. Refakatçi için konfor alanı mevcut.", icon: "⚕️", color: "#FBBF24" },
    { day: "Gün 4-6", title: "Klinik Rehabilitasyon", desc: "Fizyoterapi başlangıcı, hareket eğitimi ve ağrı takibi.", icon: "🏃", color: "#14B8A6" },
    { day: "Gün 7", title: "Taburculuk & Dönüş", desc: "Rehabilitasyon planı, epikriz ve VIP transfer.", icon: "🏠", color: "#14B8A6" },
  ],
};

export default function TimelineSection() {
  const [selected, setSelected] = useState("hair");
  const [activeStep, setActiveStep] = useState<number | null>(null);
  const steps = timelineData[selected];

  return (
    <section id="timeline" style={{ padding: "100px 2rem", position: "relative" }}>
      {/* Background accent */}
      <div style={{
        position: "absolute", top: 0, left: "50%", transform: "translateX(-50%)",
        width: "600px", height: "400px", borderRadius: "50%",
        background: "radial-gradient(ellipse, rgba(20,184,166,0.06) 0%, transparent 70%)",
        pointerEvents: "none"
      }} />

      <div style={{ maxWidth: 900, margin: "0 auto", position: "relative", zIndex: 1 }}>
        {/* Header */}
        <div style={{ textAlign: "center", marginBottom: "48px" }}>
          <span style={{
            color: "#14B8A6", fontSize: 13, fontWeight: 600,
            textTransform: "uppercase", letterSpacing: "2px", fontFamily: "Inter, sans-serif"
          }}>İnteraktif Süreç Zaman Çizelgesi</span>
          <h2 style={{
            fontFamily: "Poppins, sans-serif", fontSize: "clamp(1.8rem, 3vw, 2.4rem)",
            fontWeight: 700, color: "white", marginTop: 12, letterSpacing: "-0.5px"
          }}>
            Sürecin Her Adımı Şeffaf
          </h2>
          <p style={{ color: "rgba(255,255,255,0.5)", fontFamily: "Inter, sans-serif", fontSize: 15, marginTop: 10 }}>
            Operasyon türünü seç, sana özel yol haritanı gör
          </p>
        </div>

        {/* Operation selector */}
        <div style={{
          display: "flex", gap: 10, justifyContent: "center",
          flexWrap: "wrap", marginBottom: "56px"
        }}>
          {operations.map(op => (
            <button key={op.id} onClick={() => { setSelected(op.id); setActiveStep(null); }} style={{
              display: "flex", alignItems: "center", gap: 8,
              padding: "10px 20px", borderRadius: "100px", cursor: "pointer",
              border: `1px solid ${selected === op.id ? "#14B8A6" : "rgba(255,255,255,0.12)"}`,
              background: selected === op.id ? "rgba(20,184,166,0.15)" : "rgba(255,255,255,0.04)",
              color: selected === op.id ? "#14B8A6" : "rgba(255,255,255,0.6)",
              fontFamily: "Inter, sans-serif", fontWeight: selected === op.id ? 600 : 400,
              fontSize: 14, transition: "all 0.2s"
            }}>
              <span>{op.icon}</span> {op.label}
            </button>
          ))}
        </div>

        {/* Timeline */}
        <div style={{ position: "relative" }}>
          {/* Vertical line */}
          <div style={{
            position: "absolute", left: "50%", top: 0, bottom: 0,
            width: 2, background: "linear-gradient(to bottom, #14B8A6, rgba(20,184,166,0.1))",
            transform: "translateX(-50%)"
          }} />

          <div style={{ display: "flex", flexDirection: "column", gap: "32px" }}>
            {steps.map((step, i) => (
              <div key={i} style={{
                display: "flex",
                flexDirection: i % 2 === 0 ? "row" : "row-reverse",
                alignItems: "center", gap: "0"
              }}>
                {/* Card */}
                <div style={{ flex: 1, padding: i % 2 === 0 ? "0 40px 0 0" : "0 0 0 40px" }}>
                  <div onClick={() => setActiveStep(activeStep === i ? null : i)} style={{
                    background: activeStep === i ? "rgba(20,184,166,0.08)" : "rgba(255,255,255,0.03)",
                    border: `1px solid ${activeStep === i ? "rgba(20,184,166,0.35)" : "rgba(255,255,255,0.08)"}`,
                    borderRadius: "14px", padding: "20px 22px",
                    cursor: "pointer", transition: "all 0.25s",
                    transform: activeStep === i ? "scale(1.02)" : "scale(1)"
                  }}
                  onMouseEnter={e => {
                    if (activeStep !== i) {
                      e.currentTarget.style.borderColor = "rgba(20,184,166,0.2)";
                      e.currentTarget.style.background = "rgba(255,255,255,0.05)";
                    }
                  }}
                  onMouseLeave={e => {
                    if (activeStep !== i) {
                      e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
                      e.currentTarget.style.background = "rgba(255,255,255,0.03)";
                    }
                  }}
                  >
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 6 }}>
                      <span style={{
                        background: step.color === "#FBBF24" ? "rgba(251,191,36,0.15)" : "rgba(20,184,166,0.15)",
                        color: step.color, fontSize: 11, fontWeight: 600,
                        padding: "3px 10px", borderRadius: "100px",
                        fontFamily: "Inter, sans-serif", letterSpacing: "0.5px"
                      }}>{step.day}</span>
                      <span style={{ fontSize: 11, color: "rgba(255,255,255,0.3)", fontFamily: "Inter, sans-serif" }}>
                        {activeStep === i ? "▲ kapat" : "▼ detay"}
                      </span>
                    </div>
                    <h3 style={{
                      fontFamily: "Poppins, sans-serif", fontSize: "0.95rem",
                      fontWeight: 600, color: "white", margin: "6px 0 0"
                    }}>{step.title}</h3>
                    {activeStep === i && (
                      <p style={{
                        color: "rgba(255,255,255,0.6)", fontSize: 13,
                        fontFamily: "Inter, sans-serif", lineHeight: 1.7,
                        marginTop: 10, borderTop: "1px solid rgba(255,255,255,0.07)",
                        paddingTop: 10
                      }}>{step.desc}</p>
                    )}
                  </div>
                </div>

                {/* Center dot */}
                <div style={{
                  width: 44, height: 44, borderRadius: "50%", flexShrink: 0,
                  background: step.color === "#FBBF24" ? "rgba(251,191,36,0.15)" : "rgba(20,184,166,0.15)",
                  border: `2px solid ${step.color}`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  fontSize: 18, zIndex: 1, transition: "all 0.2s",
                  boxShadow: `0 0 16px ${step.color}40`
                }}>
                  {step.icon}
                </div>

                {/* Empty side */}
                <div style={{ flex: 1 }} />
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div style={{ textAlign: "center", marginTop: 64 }}>
          <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 14, fontFamily: "Inter, sans-serif", marginBottom: 20 }}>
            Kendi sürecini planlamaya hazır mısın?
          </p>
          <button style={{
            background: "#14B8A6", color: "white", border: "none",
            padding: "14px 36px", borderRadius: "10px", fontSize: 15,
            fontWeight: 600, fontFamily: "Poppins, sans-serif", cursor: "pointer",
            transition: "all 0.2s"
          }}
          onMouseEnter={e => { e.currentTarget.style.background = "#0d9488"; e.currentTarget.style.transform = "translateY(-2px)"; }}
          onMouseLeave={e => { e.currentTarget.style.background = "#14B8A6"; e.currentTarget.style.transform = "translateY(0)"; }}
          >
            Ücretsiz Süreç Planla →
          </button>
        </div>
      </div>
    </section>
  );
}
