import { notFound } from 'next/navigation'
import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { getPayload } from 'payload'
import config from '@payload-config'
import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'
import { Nav } from '@/components/nav'
import { Footer } from '@/components/footer'
import { Breadcrumb } from '@/components/breadcrumb'
import { Article } from '@/components/rich-text/article'
import type { Post, Media } from '@/payload-types'
import { ArrowLeft } from 'lucide-react'
import { FeaturedCarousel } from './_componenets/featured-carousel'

export const revalidate = 3600

type Props = { params: Promise<{ slug: string }> }

// ── helpers ──────────────────────────────────────────────────────────────────

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

function estimateReadTime(content: SerializedEditorState): number {
  let text = ''
  const walk = (node: { text?: string; children?: typeof node[] }) => {
    if (node.text) text += node.text + ' '
    node.children?.forEach(walk)
  }
  content.root.children.forEach(walk as (node: unknown) => void)
  return Math.max(1, Math.ceil(text.trim().split(/\s+/).length / 200))
}

// ── metadata ─────────────────────────────────────────────────────────────────

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const payload = await getPayload({ config })
  const { docs } = await payload.find({
    collection: 'posts',
    where: { slug: { equals: slug }, status: { equals: 'published' } },
    depth: 1,
    limit: 1,
  })
  const post = docs[0] as Post | undefined
  if (!post) return {}

  const ogImage = (post.seo?.ogImage as Media)?.url
    ?? (post.featuredImage as Media)?.url

  return {
    title: post.seo?.seoTitle ?? `${post.title} — MickyHQ`,
    description: post.seo?.seoDescription ?? post.excerpt ?? '',
    openGraph: ogImage ? { images: [{ url: ogImage }] } : undefined,
  }
}

// ── page ─────────────────────────────────────────────────────────────────────

export default async function PostPage({ params }: Props) {
  const { slug } = await params
  const payload = await getPayload({ config })

  const { docs } = await payload.find({
    collection: 'posts',
    where: { slug: { equals: slug }, status: { equals: 'published' } },
    depth: 2,
    limit: 1,
  })

  const post = docs[0] as Post | undefined
  if (!post) notFound()

  const image = post.featuredImage as Media | null
  const readTime = post.content
    ? estimateReadTime(post.content as SerializedEditorState)
    : null

  // Category slugs/names on this post, used for both the "related" query
  // and highlighting the post's own categories in the "browse" list below.
  const postCategories = (post.categories ?? [])
    .map((c) => c.category)
    .filter((c): c is string => Boolean(c))

  // ── Related posts: same category, excluding current post ─────────────
  const relatedPromise = postCategories.length > 0
    ? payload.find({
        collection: 'posts',
        where: {
          and: [
            { status: { equals: 'published' } },
            { slug: { not_equals: slug } },
            { 'categories.category': { in: postCategories } },
          ],
        },
        depth: 1,
        limit: 6,
        sort: '-publishedAt',
      })
    : Promise.resolve({ docs: [] as Post[] })

  // ── All categories in use, for the "browse by category" list ─────────
  // Pulled from a broad, cheap query rather than a dedicated categories
  // collection (categories live as a field on Post, not their own type).
  const allPostsForCategoriesPromise = payload.find({
    collection: 'posts',
    where: { status: { equals: 'published' } },
    depth: 0,
    limit: 200,
    select: { categories: true } as never,
  })

  // ── Featured posts, excluding current post ────────────────────────────
  const featuredPromise = payload.find({
    collection: 'posts',
    where: {
      and: [
        { status: { equals: 'published' } },
        { slug: { not_equals: slug } },
        { featured: { equals: true } },
      ],
    },
    depth: 1,
    limit: 10,
    sort: '-publishedAt',
  })

  const [relatedResult, allPostsResult, featuredResult] = await Promise.all([
    relatedPromise,
    allPostsForCategoriesPromise,
    featuredPromise,
  ])

  const relatedPosts = (relatedResult.docs as Post[]).slice(0, 6)

  const allCategories = Array.from(
    new Set(
      (allPostsResult.docs as Post[])
        .flatMap((p) => (p.categories ?? []).map((c) => c.category))
        .filter((c): c is string => Boolean(c)),
    ),
  ).sort()

  const featuredPosts = (featuredResult.docs as Post[]).map((p) => ({
    slug: p.slug,
    title: p.title,
    excerpt: p.excerpt,
    imageUrl: (p.featuredImage as Media | null)?.url ?? null,
  }))

  return (
    <div className="min-h-screen">
      <Nav />

      <main>
        {/* ── Hero ──────────────────────────────────────────────────────── */}
        <section className="section-base">
          <div className="container-base max-w-6xl mt-4 lg:mt-8">
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_260px] gap-10 lg:gap-16 items-start">

              {/* Main column */}
              <div>
                <Breadcrumb
                  items={[
                    { label: 'Blog', href: '/blog' },
                    { label: post.title },
                  ]}
                />

                {/* Categories — solid fill so they read as tags, not ghosted text */}
                {postCategories.length > 0 && (
                  <div className="flex flex-wrap items-center gap-2 mb-5">
                    {postCategories.map((cat, i) => (
                      <Link
                        key={i}
                        href={`/blog?category=${encodeURIComponent(cat)}`}
                        className="font-mono text-xs font-medium uppercase tracking-wider text-primary-foreground bg-primary rounded-full px-2.5 py-1 hover:opacity-85 transition-opacity duration-200"
                      >
                        {cat}
                      </Link>
                    ))}
                  </div>
                )}

                {/* Title */}
                <h1 className="font-bold leading-[1.08] tracking-tight text-[clamp(2rem,4vw,3.25rem)]">
                  {post.title}
                </h1>

                {/* Excerpt */}
                {post.excerpt && (
                  <p className="mt-4 text-xl leading-relaxed text-muted-foreground dark:text-foreground/75">
                    {post.excerpt}
                  </p>
                )}

                {/* Featured image */}
                {image?.url && (
                  <div className="mt-8 relative w-full h-[300px] sm:h-[420px] lg:h-[520px] overflow-hidden rounded-[20px] border border-border">
                    <Image
                      src={image.url}
                      alt={image.alt ?? post.title}
                      fill
                      priority
                      sizes="(min-width: 1024px) 760px, 100vw"
                      className="object-cover"
                    />
                  </div>
                )}
              </div>

              {/* Meta card */}
              <div className="rounded-[16px] border border-border bg-muted/40 shadow-sm p-5 flex flex-col gap-3 lg:sticky lg:top-24">
                <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground dark:text-foreground/70">
                  Details
                </p>
                <dl className="flex flex-col gap-2.5 text-sm">
                  {post.publishedAt && (
                    <div className="flex items-center justify-between gap-3">
                      <dt className="text-foreground/55 dark:text-foreground/75">Published</dt>
                      <dd className="text-sm text-foreground">{formatDate(post.publishedAt)}</dd>
                    </div>
                  )}
                  {readTime && (
                    <div className="flex items-center justify-between gap-3">
                      <dt className="text-foreground/55 dark:text-foreground/75">Read time</dt>
                      <dd className="text-sm text-foreground">{readTime} min</dd>
                    </div>
                  )}
                  {post.views != null && post.views > 0 && (
                    <div className="flex items-center justify-between gap-3">
                      <dt className="text-foreground/55 dark:text-foreground/75">Views</dt>
                      <dd className="text-sm text-foreground">{post.views.toLocaleString()}</dd>
                    </div>
                  )}
                </dl>
              </div>

            </div>
          </div>
        </section>

        {/* ── Content ───────────────────────────────────────────────────── */}
        <section className="section-base">
          <div className="container-base max-w-6xl">
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_260px] gap-10 lg:gap-16 items-start">

              {/* Article body */}
              {post.content && (
                <Article content={post.content as SerializedEditorState} variant="reading" />
              )}

              {/* Sidebar */}
              <aside className="hidden lg:flex flex-col gap-6 sticky top-24">

                {/* Tags */}
                {post.tags && post.tags.length > 0 && (
                  <div className="rounded-[16px] border border-border bg-muted/40 shadow-sm p-5">
                    <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground dark:text-foreground/70 mb-3">
                      Tags
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {post.tags.map((t, i) => (
                        <span
                          key={i}
                          className="font-mono text-xs uppercase tracking-wider text-foreground/70 dark:text-foreground/85 bg-foreground/[0.05] dark:bg-foreground/[0.08] border border-border rounded-full px-2.5 py-1"
                        >
                          {t.tag}
                        </span>
                      ))}
                    </div>
                  </div>
                )}

                {/* Related posts — same category */}
                {relatedPosts.length > 0 && (
                  <div className="rounded-[16px] border border-border bg-muted/40 shadow-sm p-5">
                    <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground dark:text-foreground/70 mb-3">
                      Related posts
                    </p>
                    <div className="flex flex-col gap-3">
                      {relatedPosts.map((p) => {
                        const img = p.featuredImage as Media | null
                        return (
                          <Link
                            key={p.slug}
                            href={`/blog/${p.slug}`}
                            className="group flex items-center gap-3 rounded-[10px] -m-1.5 p-1.5 hover:bg-foreground/[0.04] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
                          >
                            <div className="relative w-12 h-12 shrink-0 rounded-[8px] overflow-hidden border border-border bg-muted">
                              {img?.url && (
                                <Image src={img.url} alt={p.title} fill sizes="48px" className="object-cover" />
                              )}
                            </div>
                            <span className="text-sm font-medium leading-snug line-clamp-2 group-hover:text-primary transition-colors duration-200">
                              {p.title}
                            </span>
                          </Link>
                        )
                      })}
                    </div>
                  </div>
                )}

                {/* Browse by category */}
                {allCategories.length > 0 && (
                  <div className="rounded-[16px] border border-border bg-muted/40 shadow-sm p-5">
                    <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground dark:text-foreground/70 mb-3">
                      Browse by category
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {allCategories.map((cat) => {
                        const isCurrent = postCategories.includes(cat)
                        return (
                          <Link
                            key={cat}
                            href={`/blog?category=${encodeURIComponent(cat)}`}
                            className={`font-mono text-xs uppercase tracking-wider rounded-full px-2.5 py-1 border transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50 ${
                              isCurrent
                                ? 'bg-primary text-primary-foreground border-primary'
                                : 'text-foreground/70 dark:text-foreground/85 bg-foreground/[0.05] dark:bg-foreground/[0.08] border-border hover:bg-foreground/[0.1]'
                            }`}
                          >
                            {cat}
                          </Link>
                        )
                      })}
                    </div>
                  </div>
                )}

                {/* Back to blog */}
                <div className="rounded-[16px] border border-border bg-muted/40 shadow-sm p-5 flex flex-col gap-3">
                  <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground dark:text-foreground/70">
                    More writing
                  </p>
                  <Link
                    href="/blog"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-foreground hover:text-primary transition-colors duration-200 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
                  >
                    <ArrowLeft size={13} />
                    All posts
                  </Link>
                </div>

              </aside>
            </div>
          </div>
        </section>

        {/* ── Featured posts — full-width carousel ─────────────────────── */}
        {featuredPosts.length > 0 && (
          <section className="section-base">
            <div className="container-base max-w-6xl">
              <FeaturedCarousel posts={featuredPosts} />
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  )
}