import React, { useMemo, useRef, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { GoogleMap, OverlayView, useJsApiLoader } from '@react-google-maps/api';
import { CITY_COORDS, ISRAEL_MAP_CENTER, ISRAEL_MAP_DEFAULT_ZOOM } from '@/lib/constants';

const GOOGLE_MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
// Google defaults new projects to the vector map renderer, which renders
// nothing but a grey box unless a Map ID is supplied — see
// https://console.cloud.google.com/google/maps-apis/map-ids
const GOOGLE_MAPS_MAP_ID = import.meta.env.VITE_GOOGLE_MAPS_MAP_ID;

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
    return { lat: space.latitude, lng: space.longitude };
  }
  const cityCenter = CITY_COORDS[space.city];
  if (cityCenter) {
    return {
      lat: cityCenter.lat + jitter(space.id + 'lat'),
      lng: cityCenter.lng + jitter(space.id + 'lng'),
    };
  }
  return null;
}

const containerStyle = { width: '100%', height: '100%' };

// Minimal map styling — hide the clutter (POIs, transit) so listing pins stand out.
const MAP_STYLES = [
  { featureType: 'poi', stylers: [{ visibility: 'off' }] },
  { featureType: 'transit', stylers: [{ visibility: 'off' }] },
];

function PricePin({ price, isActive, onClick, onMouseEnter, onMouseLeave }) {
  return (
    <div
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      style={{
        transform: 'translate(-50%, -100%)',
        cursor: 'pointer',
        background: isActive ? '#004328' : '#ffffff',
        color: isActive ? '#ffffff' : '#1c1b1b',
        border: `1px solid ${isActive ? '#004328' : '#E7EBE4'}`,
        borderRadius: 999,
        padding: '4px 10px',
        fontFamily: "'Rubik', sans-serif",
        fontWeight: 700,
        fontSize: 13,
        whiteSpace: 'nowrap',
        boxShadow: '0 2px 8px rgba(0,0,0,0.18)',
        scale: isActive ? '1.08' : '1',
        transition: 'transform .15s ease',
      }}
    >
      ₪{price}
    </div>
  );
}

export default function SearchMap({ spaces, activeId, onMarkerHover }) {
  const navigate = useNavigate();
  const mapRef = useRef(null);

  const { isLoaded, loadError } = useJsApiLoader({
    id: 'popspot-google-maps',
    googleMapsApiKey: GOOGLE_MAPS_API_KEY || '',
  });

  const pins = useMemo(() => {
    return spaces
      .map((s) => {
        const pos = resolvePosition(s);
        if (!pos) return null;
        return { space: s, pos };
      })
      .filter(Boolean);
  }, [spaces]);

  const onLoad = useCallback((map) => {
    mapRef.current = map;
    if (pins.length === 1) {
      map.setCenter(pins[0].pos);
      map.setZoom(13);
    } else if (pins.length > 1 && window.google) {
      const bounds = new window.google.maps.LatLngBounds();
      pins.forEach((p) => bounds.extend(p.pos));
      map.fitBounds(bounds, 60);
    }
  }, [pins]);

  if (!GOOGLE_MAPS_API_KEY) {
    return (
      <div className="w-full h-full flex items-center justify-center text-center p-6"
           style={{ borderRadius: 'var(--brand-radius-lg)', border: '1px solid var(--brand-border)', background: 'var(--brand-muted)' }}>
        <p className="text-sm" style={{ color: 'var(--brand-muted-foreground)' }}>
          כדי להציג מפת חיפוש יש להגדיר מפתח Google Maps (VITE_GOOGLE_MAPS_API_KEY) בקובץ .env
        </p>
      </div>
    );
  }

  if (loadError) {
    return (
      <div className="w-full h-full flex items-center justify-center text-center p-6"
           style={{ borderRadius: 'var(--brand-radius-lg)', border: '1px solid var(--brand-border)', background: 'var(--brand-muted)' }}>
        <p className="text-sm" style={{ color: 'var(--brand-muted-foreground)' }}>שגיאה בטעינת מפת Google</p>
      </div>
    );
  }

  if (!isLoaded) {
    return (
      <div className="w-full h-full flex items-center justify-center"
           style={{ borderRadius: 'var(--brand-radius-lg)', border: '1px solid var(--brand-border)', background: 'var(--brand-surface)' }}>
        <div className="w-8 h-8 border-4 rounded-full animate-spin"
             style={{ borderColor: 'var(--brand-muted)', borderTopColor: 'var(--brand-primary)' }} />
      </div>
    );
  }

  return (
    <div className="w-full h-full overflow-hidden" style={{ borderRadius: 'var(--brand-radius-lg)', border: '1px solid var(--brand-border)' }}>
      <GoogleMap
        mapContainerStyle={containerStyle}
        center={{ lat: ISRAEL_MAP_CENTER.lat, lng: ISRAEL_MAP_CENTER.lng }}
        zoom={ISRAEL_MAP_DEFAULT_ZOOM}
        onLoad={onLoad}
        options={{
          ...(GOOGLE_MAPS_MAP_ID ? { mapId: GOOGLE_MAPS_MAP_ID } : { styles: MAP_STYLES }),
          disableDefaultUI: true,
          zoomControl: true,
          clickableIcons: false,
        }}
      >
        {pins.map(({ space, pos }) => (
          <OverlayView key={space.id} position={pos} mapPaneName={OverlayView.OVERLAY_MOUSE_TARGET}>
            <PricePin
              price={space.starting_price || space.activity_pricing?.[0]?.hourly_price || 0}
              isActive={activeId === space.id}
              onClick={() => navigate(`/space/${space.slug || space.id}`)}
              onMouseEnter={() => onMarkerHover?.(space.id)}
              onMouseLeave={() => onMarkerHover?.(null)}
            />
          </OverlayView>
        ))}
      </GoogleMap>
    </div>
  );
}
