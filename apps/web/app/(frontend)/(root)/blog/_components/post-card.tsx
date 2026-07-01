import type { Post, Media } from '@/payload-types'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

type Props = { post: Post }

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

export function PostCard({ post }: Props) {
  const image = post.featuredImage as Media | null

  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group flex flex-col rounded-[18px] border border-border/50 bg-background hover:border-border transition-colors duration-300 overflow-hidden"
    >
      {/* Image */}
      <div className="relative aspect-[16/10] bg-foreground/[0.04] overflow-hidden">
        {image?.url ? (
          <Image
            src={image.url}
            alt={image.alt ?? post.title}
            fill
            className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-foreground/[0.02]" />
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col gap-3 p-5">
        {/* Categories */}
        {post.categories && post.categories.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {post.categories.map((c, i) => (
              <span
                key={i}
                className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground bg-muted rounded-full px-2.5 py-0.5"
              >
                {c.category}
              </span>
            ))}
          </div>
        )}

        <div className="flex flex-1 flex-col gap-1.5">
          <h3 className="text-[15px] font-semibold text-foreground leading-snug line-clamp-2">
            {post.title}
          </h3>
          {post.excerpt && (
            <p className="text-[13.5px] leading-[1.6] text-muted-foreground line-clamp-2">
              {post.excerpt}
            </p>
          )}
        </div>

        <div className="h-[1px] w-full bg-border/40" />

        <div className="flex items-center justify-between">
          {post.publishedAt && (
            <span className="font-mono text-[11px] text-muted-foreground/50">
              {formatDate(post.publishedAt)}
            </span>
          )}
          <span className="flex items-center gap-1 text-xs font-medium text-muted-foreground group-hover:text-foreground transition-colors duration-200">
            Read
            <ArrowUpRight
              size={12}
              className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </span>
        </div>
      </div>
    </Link>
  )
}