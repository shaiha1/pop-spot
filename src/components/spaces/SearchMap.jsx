import React, { useEffect, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { MapContainer, TileLayer, Marker, useMap } from 'react-leaflet';
import { CITY_COORDS, ISRAEL_MAP_CENTER, ISRAEL_MAP_DEFAULT_ZOOM } from '@/lib/constants';

// A small jitter so spaces that only have a city-level fallback position
// (no precise lat/lng yet) don't all stack on the exact same pixel.
function jitter(seed) {
  const n = Math.abs(hashCode(seed));
  return ((n % 1000) / 1000 - 0.5) * 0.02;
}
function hashCode(str) {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = (hash << 5) - hash + str.charCodeAt(i);
    hash |= 0;
  }
  return hash;
}

function resolvePosition(space) {
  if (space.latitude && space.longitude) {
    return { lat: space.latitude, lng: space.longitude, approximate: false };
  }
  const cityCenter = CITY_COORDS[space.city];
  if (cityCenter) {
    return {
      lat: cityCenter.lat + jitter(space.id + 'lat'),
      lng: cityCenter.lng + jitter(space.id + 'lng'),
      approximate: true,
    };
  }
  return null;
}

function priceIcon(price, isActive) {
  const html = `
    <div style="
      background:${isActive ? '#004328' : '#ffffff'};
      color:${isActive ? '#ffffff' : '#1c1b1b'};
      border:1px solid ${isActive ? '#004328' : '#E7EBE4'};
      border-radius:999px;
      padding:4px 10px;
      font-family:'Rubik', sans-serif;
      font-weight:700;
      font-size:13px;
      white-space:nowrap;
      box-shadow:0 2px 8px rgba(0,0,0,0.18);
      transform:${isActive ? 'scale(1.08)' : 'scale(1)'};
      transition:transform .15s ease;
    ">₪${price}</div>
  `;
  return L.divIcon({
    html,
    className: 'popspot-price-marker',
    iconSize: null,
    iconAnchor: [20, 16],
  });
}

function FitToMarkers({ positions }) {
  const map = useMap();
  useEffect(() => {
    if (positions.length === 0) return;
    if (positions.length === 1) {
      map.setView([positions[0].lat, positions[0].lng], 13);
      return;
    }
    const bounds = L.latLngBounds(positions.map((p) => [p.lat, p.lng]));
    map.fitBounds(bounds, { padding: [40, 40], maxZoom: 14 });
  }, [positions, map]);
  return null;
}

export default function SearchMap({ spaces, activeId, onMarkerHover }) {
  const navigate = useNavigate();

  const pins = useMemo(() => {
    return spaces
      .map((s) => {
        const pos = resolvePosition(s);
        if (!pos) return null;
        return { space: s, pos };
      })
      .filter(Boolean);
  }, [spaces]);

  return (
    <div className="w-full h-full overflow-hidden" style={{ borderRadius: 'var(--brand-radius-lg)', border: '1px solid var(--brand-border)' }}>
      <MapContainer
        center={[ISRAEL_MAP_CENTER.lat, ISRAEL_MAP_CENTER.lng]}
        zoom={ISRAEL_MAP_DEFAULT_ZOOM}
        scrollWheelZoom
        style={{ width: '100%', height: '100%' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <FitToMarkers positions={pins.map((p) => p.pos)} />
        {pins.map(({ space, pos }) => (
          <Marker
            key={space.id}
            position={[pos.lat, pos.lng]}
            icon={priceIcon(space.starting_price || space.activity_pricing?.[0]?.hourly_price || 0, activeId === space.id)}
            eventHandlers={{
              click: () => navigate(`/space/${space.slug || space.id}`),
              mouseover: () => onMarkerHover?.(space.id),
              mouseout: () => onMarkerHover?.(null),
            }}
          />
        ))}
      </MapContainer>
    </div>
  );
}
