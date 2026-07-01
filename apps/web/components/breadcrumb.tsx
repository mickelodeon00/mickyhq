import Link from 'next/link'
import { ChevronRight } from 'lucide-react'

type Crumb = {
  label: string
  href?: string // omit href on the final (current page) crumb
}

type Props = {
  items: Crumb[]
  className?: string
}

/**
 * Breadcrumb — `Section / Current page` pattern, no "Home" root
 * (the logo in Nav already covers that). Mono caps to match the
 * existing "ALL POSTS" / "FEATURED" label styling already used
 * across the site.
 */
export function Breadcrumb({ items, className = '' }: Props) {
  return (
    <nav
      aria-label="Breadcrumb"
      className={`flex items-center gap-1.5 font-mono text-sm uppercase tracking-wider mb-8 ${className}`}
    >
      {items.map((item, i) => {
        const isLast = i === items.length - 1
        return (
          <span key={i} className="flex items-center gap-1.5 min-w-0">
            {item.href && !isLast ? (
              <Link
                href={item.href}
                className="text-foreground/55 hover:text-foreground transition-colors duration-200 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
              >
                {item.label}
              </Link>
            ) : (
              <span
                className={`truncate ${isLast ? 'text-foreground/85' : 'text-foreground/55'}`}
                aria-current={isLast ? 'page' : undefined}
              >
                {item.label}
              </span>
            )}
            {!isLast && (
              <ChevronRight size={12} className="text-foreground/30 shrink-0" />
            )}
          </span>
        )
      })}
    </nav>
  )
}