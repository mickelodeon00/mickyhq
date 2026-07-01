'use client'

import { useRef } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { ChevronLeft, ChevronRight } from 'lucide-react'

type FeaturedPost = {
  slug: string
  title: string
  excerpt?: string | null
  imageUrl?: string | null
}

type Props = {
  posts: FeaturedPost[]
}

/**
 * FeaturedCarousel — horizontal scroll-snap strip of featured posts,
 * shown full-width after the article body. Arrow buttons nudge scroll;
 * native scroll-snap handles the rest (works on touch too, no JS drag needed).
 */
export function FeaturedCarousel({ posts }: Props) {
  const scrollerRef = useRef<HTMLDivElement>(null)

  if (posts.length === 0) return null

  const scrollByCard = (direction: 1 | -1) => {
    const el = scrollerRef.current
    if (!el) return
    const card = el.querySelector('[data-card]') as HTMLElement | null
    const amount = card ? card.offsetWidth + 20 : 320
    el.scrollBy({ left: amount * direction, behavior: 'smooth' })
  }

  return (
    <div className="relative">
      <div className="flex items-end justify-between mb-5">
        <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground dark:text-foreground/70">
          ★ Featured posts
        </p>
        <div className="hidden sm:flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollByCard(-1)}
            aria-label="Scroll left"
            className="flex items-center justify-center w-8 h-8 rounded-full border border-border text-foreground/60 hover:text-foreground hover:bg-muted/60 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
          >
            <ChevronLeft size={14} />
          </button>
          <button
            type="button"
            onClick={() => scrollByCard(1)}
            aria-label="Scroll right"
            className="flex items-center justify-center w-8 h-8 rounded-full border border-border text-foreground/60 hover:text-foreground hover:bg-muted/60 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
          >
            <ChevronRight size={14} />
          </button>
        </div>
      </div>

      <div
        ref={scrollerRef}
        className="flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-2 -mx-1 px-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {posts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            data-card
            className="group shrink-0 snap-start w-[280px] sm:w-[320px] rounded-[16px] border border-border bg-muted/30 overflow-hidden hover:border-foreground/30 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
          >
            <div className="relative w-full h-[160px] bg-muted">
              {post.imageUrl && (
                <Image
                  src={post.imageUrl}
                  alt={post.title}
                  fill
                  sizes="320px"
                  className="object-cover group-hover:scale-[1.03] transition-transform duration-300"
                />
              )}
            </div>
            <div className="p-4">
              <h3 className="font-semibold text-base leading-snug line-clamp-2 group-hover:text-primary transition-colors duration-200">
                {post.title}
              </h3>
              {post.excerpt && (
                <p className="mt-1.5 text-sm text-foreground/60 line-clamp-2 leading-relaxed">
                  {post.excerpt}
                </p>
              )}
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}