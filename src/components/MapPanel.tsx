"use client";

import dynamic from "next/dynamic";
import { useEffect, useMemo, useState } from "react";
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
import {
  getJourneyPlaces,
  getRouteCoordinates,
  operationOptions,
  placeCategories,
  type JourneyPlace,
  type OperationType,
  type PlaceCategory,
} from "@/lib/journey-places";

const RoutePlannerPanel = dynamic(() => import("@/components/RoutePlannerPanel"), {
  ssr: false,
  loading: () => (
    <div style={{ padding: 48, textAlign: "center", color: "rgba(255,255,255,0.45)" }}>
      Rota planlayıcı yükleniyor…
    </div>
  ),
});

type MapMode = "medical" | "explore";

type MapPanelProps = {
  defaultOperation?: OperationType;
};

function createPlaceIcon(place: JourneyPlace, selected: boolean) {
  const color = placeCategories[place.category].color;
  return L.divIcon({
    className: "",
    html: `<div style="
      width: 38px; height: 38px; border-radius: 50%;
      background: ${selected ? color : "rgba(10,17,40,0.92)"};
      border: 2px solid ${color};
      display: flex; align-items: center; justify-content: center;
      font-size: 16px;
      box-shadow: 0 4px 14px rgba(0,0,0,0.35);
      transform: ${selected ? "scale(1.12)" : "scale(1)"};
      transition: transform 0.15s ease;
    ">${place.icon}</div>`,
    iconSize: [38, 38],
    iconAnchor: [19, 19],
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

function PanToPlace({ place }: { place: JourneyPlace | null }) {
  const map = useMap();

  useEffect(() => {
    if (!place) return;
    map.flyTo([place.lat, place.lng], 14, { duration: 0.8 });
  }, [map, place]);

  return null;
}

type FilterKey = "all" | PlaceCategory;

const filters: { key: FilterKey; label: string }[] = [
  { key: "all", label: "Tümü" },
  { key: "transfer", label: "Transfer" },
  { key: "clinic", label: "Klinik" },
  { key: "hotel", label: "Otel" },
  { key: "care", label: "Bakım" },
  { key: "pharmacy", label: "Eczane" },
  { key: "restaurant", label: "Restoran" },
];

export default function MapPanel({ defaultOperation = "hair" }: MapPanelProps) {
  const [mapMode, setMapMode] = useState<MapMode>("medical");
  const [operation, setOperation] = useState<OperationType>(defaultOperation);
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");

  const places = useMemo(() => getJourneyPlaces(operation), [operation]);
  const [selectedId, setSelectedId] = useState<string | null>(
    places[0]?.id ?? null,
  );

  useEffect(() => {
    setSelectedId(places[0]?.id ?? null);
    setActiveFilter("all");
  }, [operation, places]);

  const filteredPlaces = useMemo(() => {
    if (activeFilter === "all") return places;
    return places.filter((p) => p.category === activeFilter);
  }, [activeFilter, places]);

  const selectedPlace = places.find((p) => p.id === selectedId) ?? null;

  const visibleRoute = useMemo(() => {
    if (activeFilter === "all") return getRouteCoordinates(places);
    return getRouteCoordinates(filteredPlaces);
  }, [activeFilter, places, filteredPlaces]);

  return (
    <div>
      <div
        style={{
          display: "inline-flex",
          background: "rgba(255,255,255,0.05)",
          border: "1px solid rgba(255,255,255,0.1)",
          borderRadius: 12,
          padding: 4,
          marginBottom: 20,
        }}
      >
        {(
          [
            { key: "medical" as const, label: "Medikal Rota" },
            { key: "explore" as const, label: "Keşif Rotası Oluştur" },
          ] as const
        ).map((mode) => (
          <button
            key={mode.key}
            type="button"
            onClick={() => setMapMode(mode.key)}
            style={{
              padding: "10px 18px",
              borderRadius: 9,
              border: "none",
              background: mapMode === mode.key ? "#14B8A6" : "transparent",
              color: mapMode === mode.key ? "white" : "rgba(255,255,255,0.5)",
              fontFamily: "Poppins, sans-serif",
              fontWeight: 600,
              fontSize: 13,
              cursor: "pointer",
              transition: "all 0.2s",
            }}
          >
            {mode.label}
          </button>
        ))}
      </div>

      {mapMode === "explore" ? (
        <RoutePlannerPanel defaultOperation={operation} />
      ) : (
        <>
      <div style={{ marginBottom: 20 }}>
        <h2
          style={{
            fontFamily: "Poppins, sans-serif",
            color: "white",
            fontSize: "1.1rem",
            fontWeight: 600,
            margin: "0 0 6px",
          }}
        >
          Medikal Öncelikli Akıllı Harita
        </h2>
        <p
          style={{
            color: "rgba(255,255,255,0.45)",
            fontSize: 13,
            margin: 0,
            lineHeight: 1.6,
          }}
        >
          Operasyon türünü seç, sana özel rota duraklarını haritada gör.
          Klinik, transfer, eczane ve restoran noktalarına tıklayarak detay al.
        </p>
      </div>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 8,
          marginBottom: 16,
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
              transition: "all 0.2s",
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
          display: "flex",
          flexWrap: "wrap",
          gap: 8,
          marginBottom: 20,
        }}
      >
        {filters.map((filter) => (
          <button
            key={filter.key}
            type="button"
            onClick={() => setActiveFilter(filter.key)}
            style={{
              background:
                activeFilter === filter.key
                  ? "#14B8A6"
                  : "rgba(255,255,255,0.05)",
              color:
                activeFilter === filter.key
                  ? "white"
                  : "rgba(255,255,255,0.55)",
              border:
                activeFilter === filter.key
                  ? "1px solid #14B8A6"
                  : "1px solid rgba(255,255,255,0.1)",
              padding: "7px 14px",
              borderRadius: 100,
              fontSize: 12,
              fontWeight: 600,
              fontFamily: "Poppins, sans-serif",
              cursor: "pointer",
              transition: "all 0.2s",
            }}
          >
            {filter.label}
          </button>
        ))}
      </div>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "minmax(240px, 300px) 1fr",
          gap: 20,
          alignItems: "stretch",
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
            Rota Durakları ({filteredPlaces.length})
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            {filteredPlaces.map((place, index) => {
              const isSelected = selectedId === place.id;
              const category = placeCategories[place.category];
              return (
                <button
                  key={place.id}
                  type="button"
                  onClick={() => setSelectedId(place.id)}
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
                    cursor: "pointer",
                    transition: "all 0.2s",
                  }}
                >
                  <div
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: "50%",
                      flexShrink: 0,
                      background: `${category.color}22`,
                      border: `1px solid ${category.color}`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontSize: 14,
                    }}
                  >
                    {place.icon}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 6,
                        marginBottom: 4,
                      }}
                    >
                      <span
                        style={{
                          color: category.color,
                          fontSize: 10,
                          fontWeight: 700,
                        }}
                      >
                        {index + 1}
                      </span>
                      <span
                        style={{
                          color: "rgba(255,255,255,0.4)",
                          fontSize: 10,
                        }}
                      >
                        {place.day}
                      </span>
                    </div>
                    <p
                      style={{
                        color: "white",
                        fontSize: 12,
                        fontWeight: 600,
                        margin: 0,
                        fontFamily: "Poppins, sans-serif",
                      }}
                    >
                      {place.name}
                    </p>
                    <p
                      style={{
                        color: "rgba(255,255,255,0.4)",
                        fontSize: 11,
                        margin: "4px 0 0",
                      }}
                    >
                      {place.timelineStep}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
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
            key={operation}
            center={[41.06, 28.98]}
            zoom={11}
            style={{ height: 480, width: "100%" }}
            scrollWheelZoom
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
              url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
            />
            <FitBounds positions={visibleRoute} />
            <PanToPlace place={selectedPlace} />
            <Polyline
              positions={visibleRoute}
              pathOptions={{
                color: "#14B8A6",
                weight: 3,
                opacity: 0.75,
                dashArray: "8 10",
              }}
            />
            {filteredPlaces.map((place) => (
              <Marker
                key={place.id}
                position={[place.lat, place.lng]}
                icon={createPlaceIcon(place, selectedId === place.id)}
                eventHandlers={{
                  click: () => setSelectedId(place.id),
                }}
              >
                <Popup>
                  <div style={{ minWidth: 180 }}>
                    <strong style={{ fontSize: 13 }}>{place.name}</strong>
                    <p style={{ margin: "6px 0", fontSize: 12, color: "#555" }}>
                      {place.description}
                    </p>
                    <p style={{ margin: 0, fontSize: 11, color: "#888" }}>
                      {place.address}
                    </p>
                    {place.postOpSafe && (
                      <span
                        style={{
                          display: "inline-block",
                          marginTop: 8,
                          background: "#14B8A622",
                          color: "#0d9488",
                          fontSize: 10,
                          fontWeight: 700,
                          padding: "3px 8px",
                          borderRadius: 100,
                        }}
                      >
                        Post-op güvenli
                      </span>
                    )}
                  </div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </div>
      </div>
        </>
      )}
    </div>
  );
}
