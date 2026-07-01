'use server'

import type { WeatherData } from '@/lib/types/location'

export async function getWeather(
  latitude: number,
  longitude: number
): Promise<WeatherData | null> {
  try {
    const res = await fetch(
      `http://api.weatherapi.com/v1/current.json?key=${process.env.WEATHER_API_KEY}&q=${latitude},${longitude}&aqi=no`,
      { next: { revalidate: 600 } }
    )

    if (!res.ok) return null

    const data = await res.json()
    const c    = data.current

    return {
      temperature: c.temp_c,
      feelsLike:   c.feelslike_c,
      humidity:    c.humidity,
      condition:   c.condition.text,
      // WeatherAPI returns the icon URL directly — no hardcoding
      icon:        `https:${c.condition.icon}`,
    }
  } catch {
    return null
  }
}