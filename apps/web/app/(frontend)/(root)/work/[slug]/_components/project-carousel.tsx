'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ChevronLeft, ChevronRight } from 'lucide-react'

type Slide = {
  url: string
  alt: string
}

type Props = {
  slides: Slide[]
}

/**
 * ProjectCarousel — thumbnail is always slides[0]; images[] (if any) follow.
 * No lightbox/click-to-expand — just prev/next + dots, inline in the page.
 * Degrades cleanly to a static single image when there's only one slide.
 */
export function ProjectCarousel({ slides }: Props) {
  const [index, setIndex] = useState(0)

  if (slides.length === 0) return null

  const hasMultiple = slides.length > 1
  // Clamp defensively. Note: with noUncheckedIndexedAccess, any `slides[i]`
  // access types as `Slide | undefined` regardless of runtime guards — the
  // explicit `if (!current)` below is what actually narrows it for TS.
  const safeIndex = Math.min(index, slides.length - 1)
  const current = slides[safeIndex]
  if (!current) return null

  const goTo = (i: number) => {
    setIndex((i + slides.length) % slides.length)
  }

  return (
    <div className="mt-8 relative">
      <div className="relative w-full h-[300px] sm:h-[420px] lg:h-[520px] overflow-hidden rounded-[20px] border border-border bg-muted/30">
        <Image
          src={current.url}
          alt={current.alt}
          fill
          priority={safeIndex === 0}
          sizes="(min-width: 1024px) 760px, 100vw"
          className="object-cover"
        />

        {hasMultiple && (
          <>
            <button
              type="button"
              onClick={() => goTo(safeIndex - 1)}
              aria-label="Previous image"
              className="absolute left-3 top-1/2 -translate-y-1/2 flex items-center justify-center w-9 h-9 rounded-full bg-background/80 backdrop-blur border border-border text-foreground/70 hover:text-foreground hover:bg-background transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
            >
              <ChevronLeft size={16} />
            </button>
            <button
              type="button"
              onClick={() => goTo(safeIndex + 1)}
              aria-label="Next image"
              className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center justify-center w-9 h-9 rounded-full bg-background/80 backdrop-blur border border-border text-foreground/70 hover:text-foreground hover:bg-background transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
            >
              <ChevronRight size={16} />
            </button>

            {/* Slide counter */}
            <div className="absolute top-3 right-3 font-mono text-xs text-foreground/80 bg-background/80 backdrop-blur border border-border rounded-full px-2.5 py-1">
              {safeIndex + 1} / {slides.length}
            </div>
          </>
        )}
      </div>

      {hasMultiple && (
        <div className="flex items-center justify-center gap-1.5 mt-4">
          {slides.map((_, i) => (
            <button
              key={i}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Go to image ${i + 1}`}
              aria-current={i === safeIndex}
              className={`h-1.5 rounded-full transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 ${
                i === safeIndex ? 'w-6 bg-primary' : 'w-1.5 bg-foreground/20 hover:bg-foreground/35'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  )
}