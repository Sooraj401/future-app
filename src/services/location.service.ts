export interface Coordinates {
  lat: number;
  lng: number;
}

// Default fallback: Alakode / Cherupuzha area coordinates
export const DEFAULT_COORDS: Coordinates = {
  lat: 12.1645,
  lng: 75.4745,
};

/**
 * Fetches current browser geolocation.
 * Falls back gracefully if permission is denied or unavailable.
 */
export function getCurrentLocation(): Promise<{
  coords: Coordinates;
  isLive: boolean;
}> {
  return new Promise((resolve) => {
    if (typeof window === "undefined" || !navigator.geolocation) {
      resolve({ coords: DEFAULT_COORDS, isLive: false });
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          coords: {
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          },
          isLive: true,
        });
      },
      () => {
        resolve({ coords: DEFAULT_COORDS, isLive: false });
      },
      {
        enableHighAccuracy: true,
        timeout: 8000,
        maximumAge: 60000,
      }
    );
  });
}

/**
 * Calculates distance in kilometers between two lat/lng points (Haversine formula).
 */
export function calculateDistanceKm(
  from: Coordinates,
  to: Coordinates
): number {
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const R = 6371; // Earth radius in km

  const dLat = toRad(to.lat - from.lat);
  const dLng = toRad(to.lng - from.lng);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(from.lat)) *
      Math.cos(toRad(to.lat)) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  const distance = R * c;

  return Math.round(distance * 10) / 10; // 1 decimal place (e.g., 1.4 km)
}

export function formatDistance(km: number): string {
  if (km < 1) {
    return `${Math.round(km * 1000)} m`;
  }
  return `${km.toFixed(1)} km`;
}

/**
 * Generates a Google Maps directions URL from user's location to destination.
 */
export function getGoogleMapsDirectionsUrl(
  destination: Coordinates,
  origin?: Coordinates | null,
  placeName?: string
): string {
  const destParam = `${destination.lat},${destination.lng}`;
  const originParam = origin ? `${origin.lat},${origin.lng}` : "";

  const params = new URLSearchParams({
    api: "1",
    destination: destParam,
    travelmode: "driving",
  });

  if (originParam) {
    params.set("origin", originParam);
  }
  if (placeName) {
    params.set("destination_place_id", ""); // kept clean
  }

  return `https://www.google.com/maps/dir/?${params.toString()}`;
}