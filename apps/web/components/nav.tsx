'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'
import { ThemeToggle } from '@/components/theme-toggle'
import { ThemeVariantSwitcher } from './theme-switcher'

const NAV_LINKS = [
  { label: 'Work', href: '/work' },
  { label: 'Blog', href: '/blog' },
  { label: 'About', href: '/about' },
] as const

export function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 20)
    handler() // set initial state on mount
    window.addEventListener('scroll', handler, { passive: true })
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`)

  return (
    <header
      className={[
        'fixed top-0 inset-x-0 z-50 h-16 backdrop-blur-md transition-colors duration-300',
        scrolled
          ? 'bg-background/80 border-b border-border/30'
          : 'bg-transparent border-b border-transparent',
      ].join(' ')}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center justify-between gap-6">

        {/* ── Logo ── anchors the hierarchy: biggest weight, tightest tracking */}
        <Link
          href="/"
          className="shrink-0 font-mono text-lg sm:text-xl font-bold tracking-tight text-foreground hover:text-primary transition-colors duration-200 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
        >
          mky/hq
        </Link>

        {/* ── Links ── */}
        <nav className="hidden md:flex items-center gap-1" aria-label="Primary navigation">
          {NAV_LINKS.map(({ label, href }) => {
            const active = isActive(href)
            return (
              <Link
                key={label}
                href={href}
                aria-current={active ? 'page' : undefined}
                className="group relative flex items-center px-4 py-3 font-mono text-base uppercase tracking-wide transition-colors duration-200 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                {/* Left bracket — dim on hover, lit + primary-colored when active */}
                <span
                  aria-hidden="true"
                  className={[
                    'select-none -translate-x-1 opacity-0 transition-all duration-200 ease-out motion-reduce:transition-none',
                    active
                      ? 'translate-x-0 text-primary opacity-60'
                      : 'text-foreground group-hover:translate-x-0 group-hover:opacity-40',
                  ].join(' ')}
                >[</span>

                {/* Label — opacity tiers on `foreground` carry the state, no new tokens */}
                <span
                  className={[
                    'mx-0.5 transition-colors duration-200',
                    active
                      ? 'font-semibold text-foreground'
                      : 'text-foreground/55 group-hover:text-foreground/80',
                  ].join(' ')}
                >
                  {label}
                </span>

                {/* Right bracket */}
                <span
                  aria-hidden="true"
                  className={[
                    'select-none translate-x-1 opacity-0 transition-all duration-200 ease-out motion-reduce:transition-none',
                    active
                      ? 'translate-x-0 text-primary opacity-60'
                      : 'text-foreground group-hover:translate-x-0 group-hover:opacity-40',
                  ].join(' ')}
                >]</span>

                {/* Active-page indicator — grows from center, primary token auto-recolors per theme */}
                <span
                  aria-hidden="true"
                  className={[
                    'absolute bottom-1 left-1/2 h-[2px] -translate-x-1/2 rounded-full bg-primary transition-all duration-300 ease-out motion-reduce:transition-none',
                    active ? 'w-6 opacity-100' : 'w-0 opacity-0',
                  ].join(' ')}
                />
              </Link>
            )
          })}
        </nav>

        {/* ── Utility ── smallest tier in the hierarchy, visually grouped off to the side */}
        <div className="flex items-center gap-3 border-l border-border/40 pl-3">
          <ThemeToggle />
          <ThemeVariantSwitcher />
        </div>
      </div>
    </header>
  )
}