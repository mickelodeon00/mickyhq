export interface LocationData {
  city:        string | null
  region:      string | null
  country:     string | null
  countryCode: string | null
  latitude:    number | null
  longitude:   number | null
}

export interface WeatherData {
  temperature: number
  feelsLike:   number
  humidity:    number
  condition:   string
  icon:        string
}