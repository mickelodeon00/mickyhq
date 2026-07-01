import { ThemeVariant, useThemeVariant } from "@/hooks/theme";
import { cn } from "@hq/ui/lib/utils"

const VARIANTS: { id: ThemeVariant; label: string; hue: number }[] = [
  { id: "ocean",  label: "Ocean",  hue: 240 },
  { id: "forest", label: "Forest", hue: 155 },
  { id: "sunset", label: "Sunset", hue: 35  },
  { id: "violet", label: "Violet", hue: 290 },
]

export function ThemeVariantSwitcher() {
  const { variant, setVariant } = useThemeVariant()

  return (
    <div className="flex items-center gap-2">
      {VARIANTS.map(({ id, label, hue }) => (
        <button
          key={id}
          onClick={() => setVariant(id)}
          title={label}
          className={cn(
            "size-6 rounded-full border-2 transition-all",
            variant === id
              ? "border-foreground scale-110"
              : "border-transparent opacity-60 hover:opacity-100"
          )}
          style={{
            background: `oklch(0.55 0.22 ${hue})`,
          }}
        />
      ))}
    </div>
  )
}