import type { Post, Media } from '@/payload-types'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { motion } from 'motion/react'
import { staggerContainer, fadeUp } from '@/lib/motion/variants'
import { AnimateIn } from '@/lib/motion/animats-in'

type Props = { posts: Post[] }

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

export function PostsList({ posts }: Props) {
  return (
    <motion.div
      variants={staggerContainer}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.05 }}
      className="flex flex-col gap-2.5"
    >
      {posts.map((post, index) => {
        const image = post.featuredImage as Media | null
        return (
          <AnimateIn key={post.id} variants={fadeUp}>
            <Link
              href={`/blog/${post.slug}`}
              className="group flex items-center gap-5 rounded-[18px] border border-border/50 bg-background hover:border-border p-5 transition-colors duration-300"
            >
              <span className="font-mono text-[11px] text-muted-foreground/40 w-5 shrink-0 select-none">
                {String(index + 1).padStart(2, '0')}
              </span>

              <div className="relative h-14 w-[88px] shrink-0 overflow-hidden rounded-[10px] bg-foreground/[0.04] border border-border/50">
                {image?.url ? (
                  <Image
                    src={image.url}
                    alt={image.alt ?? post.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent" />
                )}
              </div>

              <div className="flex min-w-0 flex-1 flex-col gap-1">
                <span className="text-[15px] font-medium text-foreground leading-snug line-clamp-1">
                  {post.title}
                </span>
                {post.excerpt && (
                  <span className="text-[13px] leading-[1.6] text-muted-foreground line-clamp-1">
                    {post.excerpt}
                  </span>
                )}
                {post.categories && post.categories.length > 0 && (
                  <div className="flex flex-wrap gap-1.5 mt-1">
                    {post.categories.slice(0, 2).map((c, i) => (
                      <span
                        key={i}
                        className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground bg-muted rounded-full px-2.5 py-0.5"
                      >
                        {c.category}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="hidden md:flex items-center gap-3 shrink-0">
                {post.publishedAt && (
                  <span className="font-mono text-[11px] text-muted-foreground/40">
                    {formatDate(post.publishedAt)}
                  </span>
                )}
                <ArrowUpRight
                  size={14}
                  className="text-muted-foreground group-hover:text-foreground transition-colors duration-200"
                />
              </div>
            </Link>
          </AnimateIn>
        )
      })}
    </motion.div>
  )
}