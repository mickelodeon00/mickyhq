import { useEffect, useState } from "react"

export type ThemeVariant = "ocean" | "forest" | "sunset" | "violet"

const STORAGE_KEY = "theme-variant"

export function useThemeVariant() {
  const [variant, setVariant] = useState<ThemeVariant>(
    () => (localStorage.getItem(STORAGE_KEY) as ThemeVariant) ?? "ocean"
  )

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", variant)
    localStorage.setItem(STORAGE_KEY, variant)
  }, [variant])

  return { variant, setVariant }
}