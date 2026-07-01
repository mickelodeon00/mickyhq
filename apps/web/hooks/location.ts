import { useQuery } from '@tanstack/react-query'
import { getWeather } from '@/actions/weather'
import type { LocationData, WeatherData } from '@/lib/types/location'

// ─────────────────────────────────────────────────────────────────────────────
// IP Geolocation — called client-side so it uses the VISITOR's IP, not the
// server's. ipwho.is is free, no API key, HTTPS, returns city/region/country.
// ─────────────────────────────────────────────────────────────────────────────
async function getLocationFromIP(): Promise<LocationData> {
  // ip-api.com — free, no key, no CORS issues, works client-side
  // fields param limits response to only what we need
  const res  = await fetch('http://ip-api.com/json/?fields=city,regionName,country,countryCode,lat,lon')
  const data = await res.json()

  return {
    city:        data.city        ?? null,
    region:      data.regionName  ?? null,
    country:     data.country     ?? null,
    countryCode: data.countryCode ?? null,
    latitude:    data.lat         ?? null,
    longitude:   data.lon         ?? null,
  }
}

// ─────────────────────────────────────────────────────────────────────────────
// Browser geolocation — asks permission. Falls back to IP if denied/unavailable.
// ─────────────────────────────────────────────────────────────────────────────
async function getLocationFromBrowser(): Promise<LocationData> {
  return new Promise((resolve) => {
    if (!('geolocation' in navigator)) {
      resolve(getLocationFromIP())
      return
    }

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        // Browser gave us coords — reverse geocode via ipwho.is isn't needed,
        // we just use the coords for weather. For display name, still use IP.
        const ipData = await getLocationFromIP()
        resolve({
          ...ipData,
          latitude:  pos.coords.latitude,
          longitude: pos.coords.longitude,
        })
      },
      async () => {
        // Denied or error — fall back to IP silently
        resolve(await getLocationFromIP())
      },
      { timeout: 5000 }
    )
  })
}

// ─────────────────────────────────────────────────────────────────────────────
// Hooks
// ─────────────────────────────────────────────────────────────────────────────

export function useLocation() {
  return useQuery<LocationData>({
    queryKey: ['userLocation'],
    queryFn:  getLocationFromIP,   // silent — no permission prompt
    staleTime: 1000 * 60 * 60,    // 1 hour
    retry: 1,
  })
}

export function useWeather(latitude?: number | null, longitude?: number | null) {
  return useQuery<WeatherData | null>({
    queryKey: ['weather', latitude, longitude],
    queryFn:  () => getWeather(latitude!, longitude!),
    enabled:  !!latitude && !!longitude,
    staleTime: 1000 * 60 * 10,    // 10 minutes
    retry: 1,
  })
}

// ─────────────────────────────────────────────────────────────────────────────
// Helpers
// ─────────────────────────────────────────────────────────────────────────────

export function formatLocation(data?: LocationData | null): string {
  if (!data) return '...'
  const parts = [data.city, data.countryCode].filter(Boolean)
  return parts.join(', ') || '...'
}