"use client";
import { useState } from "react";
import { useTranslations } from "next-intl";

type TripType = "roundTrip" | "oneWay";

const flightOptions = [
  {
    airline: "Turkish Airlines",
    route: "BER -> IST",
    time: "09:40 - 13:35",
    duration: "2sa 55dk",
    baggage: "23 kg bagaj",
    price: "€218",
    tag: "Koordinatör önerisi",
  },
  {
    airline: "Pegasus",
    route: "FRA -> SAW",
    time: "14:10 - 18:05",
    duration: "2sa 55dk",
    baggage: "20 kg bagaj",
    price: "€164",
    tag: "Ekonomik",
  },
  {
    airline: "Lufthansa",
    route: "MUC -> IST",
    time: "18:20 - 22:05",
    duration: "2sa 45dk",
    baggage: "23 kg bagaj",
    price: "€246",
    tag: "Esnek değişim",
  },
];

export default function FlightTicketsSection() {
  const [tripType, setTripType] = useState<TripType>("roundTrip");
  const t = useTranslations("flights");

  return (
    <section id="flights" style={{ padding: "100px 2rem", background: "rgba(255,255,255,0.02)" }}>
      <div style={{ maxWidth: 1120, margin: "0 auto" }}>
        <div style={{ display: "flex", justifyContent: "space-between", gap: 32, alignItems: "end", marginBottom: 36, flexWrap: "wrap" }}>
          <div>
            <span style={{
              color: "#FBBF24", fontSize: 13, fontWeight: 600,
              textTransform: "uppercase", letterSpacing: "2px", fontFamily: "Inter, sans-serif"
            }}>{t("badge")}</span>
            <h2 style={{
              fontFamily: "Poppins, sans-serif", fontSize: "clamp(1.8rem, 3vw, 2.6rem)",
              fontWeight: 700, color: "white", marginTop: 12
            }}>{t("title")}</h2>
            <p style={{ color: "rgba(255,255,255,0.55)", fontSize: 15, lineHeight: 1.7, maxWidth: 560, marginTop: 12 }}>
              {t("subtitle")}
            </p>
          </div>
          <div style={{
            display: "inline-flex", background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.1)", borderRadius: 10, padding: 4
          }}>
            {(["roundTrip", "oneWay"] as TripType[]).map(type => (
              <button key={type} onClick={() => setTripType(type)} style={{
                padding: "9px 16px", borderRadius: 8, border: "none",
                background: tripType === type ? "#14B8A6" : "transparent",
                color: tripType === type ? "white" : "rgba(255,255,255,0.55)",
                fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: 13,
                cursor: "pointer"
              }}>{t(type)}</button>
            ))}
          </div>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "minmax(300px, 0.9fr) minmax(320px, 1.1fr)", gap: 24 }}>
          <div style={{
            background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.09)",
            borderRadius: 16, padding: 24
          }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 14 }}>
              {[
                { label: t("from"), value: "Berlin", hint: "BER" },
                { label: t("to"), value: "İstanbul", hint: "IST / SAW" },
              ].map(field => (
                <label key={field.label} style={{ display: "block" }}>
                  <span style={{ display: "block", color: "rgba(255,255,255,0.45)", fontSize: 12, marginBottom: 6 }}>{field.label}</span>
                  <span style={{
                    display: "block", background: "rgba(10,17,40,0.7)", border: "1px solid rgba(255,255,255,0.1)",
                    borderRadius: 10, padding: "12px 14px"
                  }}>
                    <span style={{ display: "block", color: "white", fontWeight: 600 }}>{field.value}</span>
                    <span style={{ display: "block", color: "rgba(255,255,255,0.35)", fontSize: 11, marginTop: 2 }}>{field.hint}</span>
                  </span>
                </label>
              ))}
            </div>

            <div style={{ display: "grid", gridTemplateColumns: tripType === "roundTrip" ? "1fr 1fr" : "1fr", gap: 14, marginBottom: 14 }}>
              <label>
                <span style={{ display: "block", color: "rgba(255,255,255,0.45)", fontSize: 12, marginBottom: 6 }}>{t("departure")}</span>
                <input type="date" defaultValue="2026-06-15" style={inputStyle} />
              </label>
              {tripType === "roundTrip" && (
                <label>
                  <span style={{ display: "block", color: "rgba(255,255,255,0.45)", fontSize: 12, marginBottom: 6 }}>{t("return")}</span>
                  <input type="date" defaultValue="2026-06-22" style={inputStyle} />
                </label>
              )}
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 14, marginBottom: 20 }}>
              <label>
                <span style={{ display: "block", color: "rgba(255,255,255,0.45)", fontSize: 12, marginBottom: 6 }}>{t("passengers")}</span>
                <select defaultValue="1" style={inputStyle}>
                  <option value="1">1 {t("adult")}</option>
                  <option value="2">2 {t("adult")}</option>
                  <option value="3">3 {t("adult")}</option>
                </select>
              </label>
              <label>
                <span style={{ display: "block", color: "rgba(255,255,255,0.45)", fontSize: 12, marginBottom: 6 }}>{t("class")}</span>
                <select defaultValue="economy" style={inputStyle}>
                  <option value="economy">{t("economy")}</option>
                  <option value="business">{t("business")}</option>
                </select>
              </label>
            </div>

            <button style={{
              width: "100%", background: "#14B8A6", color: "white", border: "none",
              padding: "13px 18px", borderRadius: 10, fontFamily: "Poppins, sans-serif",
              fontWeight: 600, fontSize: 15, cursor: "pointer"
            }}>{t("search")}</button>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
            {flightOptions.map(option => (
              <div key={`${option.airline}-${option.time}`} style={{
                display: "grid", gridTemplateColumns: "1fr auto", gap: 16, alignItems: "center",
                background: "rgba(255,255,255,0.035)", border: "1px solid rgba(255,255,255,0.09)",
                borderRadius: 14, padding: "18px 20px"
              }}>
                <div>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8, flexWrap: "wrap" }}>
                    <span style={{ fontSize: 22 }}>✈️</span>
                    <strong style={{ color: "white", fontFamily: "Poppins, sans-serif", fontSize: 15 }}>{option.airline}</strong>
                    <span style={{
                      background: "rgba(251,191,36,0.15)", color: "#FBBF24", fontSize: 11,
                      padding: "3px 9px", borderRadius: 100, fontWeight: 600
                    }}>{option.tag}</span>
                  </div>
                  <p style={{ color: "rgba(255,255,255,0.86)", fontSize: 14, fontWeight: 600, marginBottom: 5 }}>
                    {option.route} · {option.time}
                  </p>
                  <p style={{ color: "rgba(255,255,255,0.45)", fontSize: 12 }}>
                    {option.duration} · {option.baggage} · {t("transfer")}
                  </p>
                </div>
                <div style={{ textAlign: "right" }}>
                  <div style={{ color: "#14B8A6", fontFamily: "Poppins, sans-serif", fontSize: 24, fontWeight: 700 }}>{option.price}</div>
                  <button style={{
                    marginTop: 8, background: "rgba(20,184,166,0.12)", color: "#14B8A6",
                    border: "1px solid rgba(20,184,166,0.28)", padding: "8px 12px",
                    borderRadius: 8, fontWeight: 600, cursor: "pointer"
                  }}>{t("add")}</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

const inputStyle = {
  width: "100%",
  background: "rgba(10,17,40,0.7)",
  border: "1px solid rgba(255,255,255,0.1)",
  borderRadius: 10,
  padding: "13px 14px",
  color: "white",
  fontFamily: "Inter, sans-serif",
  fontSize: 14,
  outline: "none",
};
