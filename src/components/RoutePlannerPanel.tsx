"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import {
  MapContainer,
  Marker,
  Polyline,
  Popup,
  TileLayer,
  useMap,
} from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { operationOptions, type OperationType } from "@/lib/journey-places";
import { leisureCategoryLabels } from "@/lib/leisure-places";
import {
  defaultPreferences,
  formatDuration,
  planExplorationRoute,
  type BudgetPref,
  type PlannedRoute,
  type RouteDuration,
  type RoutePace,
  type RoutePreferences,
  type WalkingPref,
  type LeisureTheme,
} from "@/lib/route-planner";

type RoutePlannerPanelProps = {
  defaultOperation?: OperationType;
};

function createStopIcon(emoji: string, order: number, selected: boolean) {
  const color = selected ? "#FBBF24" : "#14B8A6";
  return L.divIcon({
    className: "",
    html: `<div style="
      width: 36px; height: 36px; border-radius: 50%;
      background: rgba(10,17,40,0.92);
      border: 2px solid ${color};
      display: flex; align-items: center; justify-content: center;
      font-size: 11px; font-weight: 700; color: ${color};
      box-shadow: 0 4px 14px rgba(0,0,0,0.35);
    ">${order}</div>`,
    iconSize: [36, 36],
    iconAnchor: [18, 18],
  });
}

function FitBounds({ positions }: { positions: [number, number][] }) {
  const map = useMap();
  useEffect(() => {
    if (positions.length === 0) return;
    map.fitBounds(L.latLngBounds(positions), { padding: [48, 48] });
  }, [map, positions]);
  return null;
}

function PanTo({ lat, lng }: { lat: number; lng: number }) {
  const map = useMap();
  useEffect(() => {
    map.flyTo([lat, lng], 14, { duration: 0.8 });
  }, [map, lat, lng]);
  return null;
}

const themeOptions: { value: LeisureTheme; label: string; icon: string }[] = [
  { value: "history", label: "Tarih & Kültür", icon: "🏛️" },
  { value: "food", label: "Lezzet Turu", icon: "🍽️" },
  { value: "both", label: "İkisi Birlikte", icon: "✨" },
  { value: "relaxation", label: "Sakin Dinlenme", icon: "🍃" },
];

const durationOptions: { value: RouteDuration; label: string; hint: string }[] = [
  { value: "short", label: "2–3 Saat", hint: "2–3 durak" },
  { value: "half", label: "Yarım Gün", hint: "3–4 durak" },
  { value: "full", label: "Tam Gün", hint: "4–5 durak" },
];

const paceOptions: { value: RoutePace; label: string }[] = [
  { value: "relaxed", label: "Rahat" },
  { value: "moderate", label: "Orta" },
  { value: "active", label: "Aktif" },
];

const walkingOptions: { value: WalkingPref; label: string }[] = [
  { value: "low", label: "Az yürüme" },
  { value: "normal", label: "Normal" },
  { value: "high", label: "Çok yürürüm" },
];

const budgetOptions: { value: BudgetPref; label: string }[] = [
  { value: "budget", label: "Ekonomik" },
  { value: "mid", label: "Orta" },
  { value: "premium", label: "Premium" },
];

function OptionButton({
  active,
  onClick,
  children,
}: {
  active: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      style={{
        background: active ? "#14B8A6" : "rgba(255,255,255,0.05)",
        color: active ? "white" : "rgba(255,255,255,0.55)",
        border: active
          ? "1px solid #14B8A6"
          : "1px solid rgba(255,255,255,0.1)",
        padding: "9px 14px",
        borderRadius: 10,
        fontSize: 12,
        fontWeight: 600,
        fontFamily: "Poppins, sans-serif",
        cursor: "pointer",
        transition: "all 0.2s",
        textAlign: "left",
      }}
    >
      {children}
    </button>
  );
}

function RouteResultView({
  route,
  operation,
  onReset,
}: {
  route: PlannedRoute;
  operation: OperationType;
  onReset: () => void;
}) {
  const [selectedOrder, setSelectedOrder] = useState(1);
  const selectedStop = route.stops.find((s) => s.order === selectedOrder);

  const positions = useMemo(
    () =>
      [
        [route.startPoint.lat, route.startPoint.lng] as [number, number],
        ...route.stops.map(
          (s) => [s.place.lat, s.place.lng] as [number, number],
        ),
      ],
    [route],
  );

  return (
    <div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-start",
          gap: 16,
          marginBottom: 16,
          flexWrap: "wrap",
        }}
      >
        <div>
          <h3
            style={{
              fontFamily: "Poppins, sans-serif",
              color: "white",
              fontSize: "1rem",
              fontWeight: 600,
              margin: "0 0 6px",
            }}
          >
            {route.summary}
          </h3>
          <p style={{ color: "rgba(255,255,255,0.45)", fontSize: 13, margin: 0 }}>
            Tahmini süre: {formatDuration(route.totalMinutes)} · Başlangıç:{" "}
            {route.startPoint.name}
          </p>
        </div>
        <button
          type="button"
          onClick={onReset}
          style={{
            background: "rgba(255,255,255,0.05)",
            color: "rgba(255,255,255,0.6)",
            border: "1px solid rgba(255,255,255,0.12)",
            padding: "8px 14px",
            borderRadius: 8,
            fontSize: 12,
            fontWeight: 600,
            cursor: "pointer",
          }}
        >
          ← Yeniden Planla
        </button>
      </div>

      {route.warnings.map((warning) => (
        <div
          key={warning}
          style={{
            background: "rgba(251,191,36,0.1)",
            border: "1px solid rgba(251,191,36,0.25)",
            borderRadius: 10,
            padding: "10px 14px",
            marginBottom: 12,
            color: "#FBBF24",
            fontSize: 12,
            lineHeight: 1.6,
          }}
        >
          ⚠️ {warning}
        </div>
      ))}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(240px, 300px) 1fr",
          gap: 20,
        }}
      >
        <div
          style={{
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: 16,
            padding: 12,
            maxHeight: 480,
            overflowY: "auto",
          }}
        >
          <p
            style={{
              color: "rgba(255,255,255,0.4)",
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: "0.5px",
              textTransform: "uppercase",
              margin: "4px 8px 12px",
            }}
          >
            Kişisel Keşif Rotası
          </p>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 10,
              padding: "10px 12px",
              marginBottom: 8,
              borderRadius: 10,
              background: "rgba(129,140,248,0.08)",
              border: "1px solid rgba(129,140,248,0.2)",
            }}
          >
            <span style={{ fontSize: 16 }}>🏨</span>
            <div>
              <p style={{ color: "white", fontSize: 12, fontWeight: 600, margin: 0 }}>
                {route.startPoint.name}
              </p>
              <p style={{ color: "rgba(255,255,255,0.4)", fontSize: 11, margin: "2px 0 0" }}>
                Başlangıç noktası
              </p>
            </div>
          </div>
          {route.stops.map((stop) => {
            const isSelected = selectedOrder === stop.order;
            return (
              <button
                key={stop.place.id}
                type="button"
                onClick={() => setSelectedOrder(stop.order)}
                style={{
                  display: "flex",
                  alignItems: "flex-start",
                  gap: 10,
                  width: "100%",
                  textAlign: "left",
                  background: isSelected
                    ? "rgba(20,184,166,0.12)"
                    : "rgba(255,255,255,0.02)",
                  border: isSelected
                    ? "1px solid rgba(20,184,166,0.35)"
                    : "1px solid rgba(255,255,255,0.06)",
                  borderRadius: 12,
                  padding: "12px",
                  marginBottom: 8,
                  cursor: "pointer",
                }}
              >
                <div
                  style={{
                    width: 28,
                    height: 28,
                    borderRadius: "50%",
                    flexShrink: 0,
                    background: "rgba(20,184,166,0.15)",
                    border: "1px solid #14B8A6",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 11,
                    fontWeight: 700,
                    color: "#14B8A6",
                  }}
                >
                  {stop.order}
                </div>
                <div style={{ flex: 1 }}>
                  <p
                    style={{
                      color: "white",
                      fontSize: 12,
                      fontWeight: 600,
                      margin: 0,
                      fontFamily: "Poppins, sans-serif",
                    }}
                  >
                    {stop.place.icon} {stop.place.name}
                  </p>
                  <p
                    style={{
                      color: "rgba(255,255,255,0.4)",
                      fontSize: 11,
                      margin: "4px 0 0",
                    }}
                  >
                    {formatDuration(stop.estimatedMinutes)} ·{" "}
                    {stop.place.categories
                      .map((c) => leisureCategoryLabels[c])
                      .join(", ")}
                  </p>
                  {stop.safetyLevel === "caution" && (
                    <span
                      style={{
                        display: "inline-block",
                        marginTop: 6,
                        background: "rgba(251,191,36,0.15)",
                        color: "#FBBF24",
                        fontSize: 10,
                        fontWeight: 600,
                        padding: "2px 7px",
                        borderRadius: 100,
                      }}
                    >
                      Dikkat gerekli
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        <div
          style={{
            background: "rgba(255,255,255,0.03)",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: 16,
            overflow: "hidden",
            minHeight: 480,
          }}
        >
          <MapContainer
            key={`explore-${operation}-${route.stops.length}`}
            center={[41.06, 28.98]}
            zoom={11}
            style={{ height: 480, width: "100%" }}
            scrollWheelZoom
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
              url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
            />
            <FitBounds positions={positions} />
            {selectedStop && (
              <PanTo lat={selectedStop.place.lat} lng={selectedStop.place.lng} />
            )}
            <Polyline
              positions={positions}
              pathOptions={{
                color: "#FBBF24",
                weight: 3,
                opacity: 0.8,
                dashArray: "6 8",
              }}
            />
            <Marker
              position={[route.startPoint.lat, route.startPoint.lng]}
              icon={createStopIcon("🏨", 0, false)}
            >
              <Popup>
                <strong>{route.startPoint.name}</strong>
                <p style={{ margin: "4px 0 0", fontSize: 12 }}>Başlangıç</p>
              </Popup>
            </Marker>
            {route.stops.map((stop) => (
              <Marker
                key={stop.place.id}
                position={[stop.place.lat, stop.place.lng]}
                icon={createStopIcon(
                  stop.place.icon,
                  stop.order,
                  selectedOrder === stop.order,
                )}
                eventHandlers={{
                  click: () => setSelectedOrder(stop.order),
                }}
              >
                <Popup>
                  <div style={{ minWidth: 180 }}>
                    <strong style={{ fontSize: 13 }}>
                      {stop.order}. {stop.place.name}
                    </strong>
                    <p style={{ margin: "6px 0", fontSize: 12, color: "#555" }}>
                      {stop.place.description}
                    </p>
                    <p style={{ margin: 0, fontSize: 11, color: "#888" }}>
                      {stop.place.address}
                    </p>
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>
      </div>
    </div>
  );
}

export default function RoutePlannerPanel({
  defaultOperation = "hair",
}: RoutePlannerPanelProps) {
  const [operation, setOperation] = useState<OperationType>(defaultOperation);
  const [prefs, setPrefs] = useState<RoutePreferences>(defaultPreferences);
  const [plannedRoute, setPlannedRoute] = useState<PlannedRoute | null>(null);

  useEffect(() => {
    setOperation(defaultOperation);
    setPlannedRoute(null);
  }, [defaultOperation]);

  useEffect(() => {
    setPlannedRoute(null);
  }, [operation]);

  const handleGenerate = () => {
    setPlannedRoute(planExplorationRoute(prefs, operation));
  };

  if (plannedRoute) {
    return (
      <RouteResultView
        route={plannedRoute}
        operation={operation}
        onReset={() => setPlannedRoute(null)}
      />
    );
  }

  return (
    <div>
      <div style={{ marginBottom: 20 }}>
        <h3
          style={{
            fontFamily: "Poppins, sans-serif",
            color: "white",
            fontSize: "1rem",
            fontWeight: 600,
            margin: "0 0 6px",
          }}
        >
          Kişiselleştirilmiş Keşif Rotası
        </h3>
        <p
          style={{
            color: "rgba(255,255,255,0.45)",
            fontSize: 13,
            margin: 0,
            lineHeight: 1.6,
          }}
        >
          Birkaç soruyu yanıtla; operasyon türüne ve tercihlerine göre güvenli bir
          gezi rotası oluşturalım.
        </p>
      </div>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 8,
          marginBottom: 24,
        }}
      >
        {operationOptions.map((op) => (
          <button
            key={op.id}
            type="button"
            onClick={() => setOperation(op.id)}
            style={{
              background:
                operation === op.id
                  ? "rgba(251,191,36,0.18)"
                  : "rgba(255,255,255,0.05)",
              color: operation === op.id ? "#FBBF24" : "rgba(255,255,255,0.55)",
              border:
                operation === op.id
                  ? "1px solid rgba(251,191,36,0.45)"
                  : "1px solid rgba(255,255,255,0.1)",
              padding: "8px 14px",
              borderRadius: 100,
              fontSize: 12,
              fontWeight: 600,
              fontFamily: "Poppins, sans-serif",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: 6,
            }}
          >
            <span>{op.icon}</span>
            {op.label}
          </button>
        ))}
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
          gap: 20,
        }}
      >
        <QuestionBlock title="Ne tür bir gezi istiyorsun?">
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 8 }}>
            {themeOptions.map((opt) => (
              <OptionButton
                key={opt.value}
                active={prefs.theme === opt.value}
                onClick={() => setPrefs({ ...prefs, theme: opt.value })}
              >
                {opt.icon} {opt.label}
              </OptionButton>
            ))}
          </div>
        </QuestionBlock>

        <QuestionBlock title="Ne kadar vaktin var?">
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {durationOptions.map((opt) => (
              <OptionButton
                key={opt.value}
                active={prefs.duration === opt.value}
                onClick={() => setPrefs({ ...prefs, duration: opt.value })}
              >
                {opt.label}{" "}
                <span style={{ opacity: 0.6, fontWeight: 400 }}>· {opt.hint}</span>
              </OptionButton>
            ))}
          </div>
        </QuestionBlock>

        <QuestionBlock title="Tempo tercihin?">
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {paceOptions.map((opt) => (
              <OptionButton
                key={opt.value}
                active={prefs.pace === opt.value}
                onClick={() => setPrefs({ ...prefs, pace: opt.value })}
              >
                {opt.label}
              </OptionButton>
            ))}
          </div>
        </QuestionBlock>

        <QuestionBlock title="Yürüme tercihin?">
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {walkingOptions.map((opt) => (
              <OptionButton
                key={opt.value}
                active={prefs.walking === opt.value}
                onClick={() => setPrefs({ ...prefs, walking: opt.value })}
              >
                {opt.label}
              </OptionButton>
            ))}
          </div>
        </QuestionBlock>

        <QuestionBlock title="Bütçe?">
          <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
            {budgetOptions.map((opt) => (
              <OptionButton
                key={opt.value}
                active={prefs.budget === opt.value}
                onClick={() => setPrefs({ ...prefs, budget: opt.value })}
              >
                {opt.label}
              </OptionButton>
            ))}
          </div>
        </QuestionBlock>

        <QuestionBlock title="Refakatçin var mı?">
          <div style={{ display: "flex", gap: 8 }}>
            <OptionButton
              active={prefs.hasCompanion}
              onClick={() => setPrefs({ ...prefs, hasCompanion: true })}
            >
              Evet
            </OptionButton>
            <OptionButton
              active={!prefs.hasCompanion}
              onClick={() => setPrefs({ ...prefs, hasCompanion: false })}
            >
              Hayır
            </OptionButton>
          </div>
        </QuestionBlock>
      </div>

      <button
        type="button"
        onClick={handleGenerate}
        style={{
          marginTop: 24,
          width: "100%",
          background: "linear-gradient(135deg, #14B8A6, #0d9488)",
          color: "white",
          border: "none",
          padding: "14px 20px",
          borderRadius: 12,
          fontFamily: "Poppins, sans-serif",
          fontWeight: 600,
          fontSize: 15,
          cursor: "pointer",
        }}
      >
        Rotamı Oluştur →
      </button>
    </div>
  );
}

function QuestionBlock({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <div
      style={{
        background: "rgba(255,255,255,0.03)",
        border: "1px solid rgba(255,255,255,0.08)",
        borderRadius: 14,
        padding: "16px",
      }}
    >
      <p
        style={{
          color: "white",
          fontSize: 13,
          fontWeight: 600,
          fontFamily: "Poppins, sans-serif",
          margin: "0 0 12px",
        }}
      >
        {title}
      </p>
      {children}
    </div>
  );
}
