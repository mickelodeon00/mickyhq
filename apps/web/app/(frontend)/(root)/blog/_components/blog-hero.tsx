import type { Post, Media } from '@/payload-types'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

type Props = { featured: Post | null }

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export function BlogHero({ featured }: Props) {
  if (!featured) {
    return (
      <section className="section-base border-b border-border/40">
        <div className="container-base mt-10 lg:mt-20">
          <div className="max-w-2xl">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
              Blog
            </span>
            <h1 className="mt-4 font-bold leading-tight tracking-tight text-[clamp(2.5rem,5vw,4.5rem)]">
              Thoughts &amp; writing.
            </h1>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              On engineering, product thinking, and building things that matter.
            </p>
          </div>
        </div>
      </section>
    )
  }

  const image = featured.featuredImage as Media | null

  return (
    <section className="section-base">
      <div className="container-base mt-10 lg:mt-16">
        {/* Label */}
        <div className="mb-6 flex items-center gap-2">
          <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
            Blog
          </span>
          <span className="text-border/60">·</span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-primary">
            Featured
          </span>
        </div>

        {/* Banner */}
        <Link href={`/blog/${featured.slug}`} className="group block">
          <div className="relative w-full overflow-hidden rounded-[20px] border border-border/50 bg-background">
            {/* Image */}
            {image?.url ? (
              <div className="relative aspect-[21/9] w-full overflow-hidden">
                <Image
                  src={image.url}
                  alt={image.alt ?? featured.title}
                  fill
                  priority
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.02]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/40 to-transparent" />
              </div>
            ) : (
              <div className="relative aspect-[21/9] w-full bg-foreground/[0.04]">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent" />
              </div>
            )}

            {/* Overlay content */}
            <div className="absolute bottom-0 left-0 right-0 p-8 md:p-10">
              {/* Categories */}
              {featured.categories && featured.categories.length > 0 && (
                <div className="mb-3 flex flex-wrap gap-1.5">
                  {featured.categories.map((c, i) => (
                    <span
                      key={i}
                      className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground bg-background/60 backdrop-blur-sm rounded-full px-2.5 py-0.5 border border-border/40"
                    >
                      {c.category}
                    </span>
                  ))}
                </div>
              )}

              <h2 className="text-2xl font-bold leading-snug tracking-tight text-foreground md:text-3xl lg:text-4xl max-w-3xl">
                {featured.title}
              </h2>

              {featured.excerpt && (
                <p className="mt-3 text-[15px] leading-relaxed text-muted-foreground line-clamp-2 max-w-2xl">
                  {featured.excerpt}
                </p>
              )}

              <div className="mt-5 flex items-center gap-4">
                {featured.publishedAt && (
                  <span className="font-mono text-xs text-muted-foreground/60">
                    {formatDate(featured.publishedAt)}
                  </span>
                )}
                <span className="inline-flex items-center gap-1 text-sm font-medium text-foreground group-hover:text-primary transition-colors duration-200">
                  Read article
                  <ArrowUpRight
                    size={14}
                    className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </span>
              </div>
            </div>
          </div>
        </Link>
      </div>
    </section>
  )
}