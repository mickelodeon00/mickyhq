'use client'

import { useTheme } from 'next-themes'
import { Moon, Sun } from 'lucide-react'
import { useCallback, useState } from 'react'

export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme()
  const [pending, setPending] = useState(false)

  const toggle = useCallback((e: React.MouseEvent) => {
    if (pending) return
    setPending(true)

    // Ripple originates from exactly where the button was clicked
    document.documentElement.style.setProperty('--ripple-x', `${e.clientX}px`)
    document.documentElement.style.setProperty('--ripple-y', `${e.clientY}px`)

    const next = (resolvedTheme ?? 'light') === 'dark' ? 'light' : 'dark'

    setTimeout(() => {
      if (!document.startViewTransition) {
        setTheme(next)
      } else {
        document.startViewTransition(() => setTheme(next))
      }
    }, 200)

    setTimeout(() => setPending(false), 560)
  }, [resolvedTheme, pending, setTheme])

  return (
    <button
      onClick={toggle}
      aria-label="Toggle theme"
      className="flex items-center justify-center w-8 h-8 rounded-md text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors duration-200 outline-none focus-visible:ring-1 focus-visible:ring-primary"
    >
      <Sun  className="w-4 h-4 rotate-0 scale-100 transition-all duration-300 dark:-rotate-90 dark:scale-0 absolute" />
      <Moon className="w-4 h-4 rotate-90 scale-0 transition-all duration-300 dark:rotate-0 dark:scale-100 absolute" />
      <span className="sr-only">Toggle theme</span>
    </button>
  )
}