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
import { ProjectCarousel } from './_components/project-carousel'
import type { Project, Media } from '@/payload-types'
import { ExternalLink, Star } from 'lucide-react'
import { FaGithub } from 'react-icons/fa6'

export const revalidate = 3600

type Props = { params: Promise<{ slug: string }> }

// ── helpers ──────────────────────────────────────────────────────────────────

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString('en-GB', {
    month: 'long',
    year: 'numeric',
  })
}

// ── metadata ─────────────────────────────────────────────────────────────────

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const payload = await getPayload({ config })
  const { docs } = await payload.find({
    collection: 'projects',
    where: { slug: { equals: slug }, status: { equals: 'published' } },
    depth: 1,
    limit: 1,
  })
  const project = docs[0] as Project | undefined
  if (!project) return {}

  const ogImage = (project.thumbnail as Media)?.url

  return {
    title: `${project.title} — MickyHQ`,
    description: project.tagline,
    openGraph: ogImage ? { images: [{ url: ogImage }] } : undefined,
  }
}

// ── page ─────────────────────────────────────────────────────────────────────

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params
  const payload = await getPayload({ config })

  const { docs } = await payload.find({
    collection: 'projects',
    where: { slug: { equals: slug }, status: { equals: 'published' } },
    depth: 2,
    limit: 1,
  })

  const project = docs[0] as Project | undefined
  if (!project) notFound()

  // All published projects, in their admin (orderable) sequence — needed
  // both to find this project's position and to build the sidebar window.
  const { docs: allProjects } = await payload.find({
    collection: 'projects',
    where: { status: { equals: 'published' } },
    depth: 1,
    limit: 200,
    sort: '_order' as never, // falls back to collection default order if unsupported
  })

  const ordered = allProjects as Project[]
  const currentIndex = ordered.findIndex((p) => p.slug === slug)

  // ── Windowed "nearby" projects (~5-6), shifting at the edges ─────────
  const WINDOW_SIZE = 6
  const others = ordered.filter((_, i) => i !== currentIndex)
  let nearbyProjects: Project[] = []

  if (currentIndex !== -1 && ordered.length > 1) {
    const total = ordered.length
    const half = Math.floor(WINDOW_SIZE / 2)
    let start = currentIndex - half
    let end = currentIndex + half + (WINDOW_SIZE % 2)

    if (start < 0) {
      end += -start
      start = 0
    }
    if (end > total) {
      start -= end - total
      end = total
      start = Math.max(0, start)
    }

    nearbyProjects = ordered
      .slice(start, end)
      .filter((p) => p.slug !== slug)
      .slice(0, WINDOW_SIZE)
  } else {
    nearbyProjects = others.slice(0, WINDOW_SIZE)
  }

  const thumbnail = project.thumbnail as Media
  const gallery = (project.images ?? [])
    .map((entry) => entry.image as Media | null)
    .filter((img): img is Media => Boolean(img?.url))

  const slides = [
    ...(thumbnail?.url ? [{ url: thumbnail.url, alt: thumbnail.alt ?? project.title }] : []),
    ...gallery.map((img) => ({ url: img.url as string, alt: img.alt ?? project.title })),
  ]

  const stack = (project.stack ?? []).map((s) => s.tech).filter(Boolean) as string[]
  const highlights = (project.highlights ?? []).map((h) => h.point).filter(Boolean) as string[]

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
                    { label: 'Work', href: '/work' },
                    { label: project.title },
                  ]}
                />

                {project.featured && (
                  <div className="flex items-center gap-2 mb-5">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs font-medium uppercase tracking-wider text-primary-foreground bg-primary rounded-full px-2.5 py-1">
                      <Star size={11} fill="currentColor" />
                      Featured
                    </span>
                  </div>
                )}

                {/* Title */}
                <h1 className="font-bold leading-[1.08] tracking-tight text-[clamp(2rem,4vw,3.25rem)]">
                  {project.title}
                </h1>

                {/* Tagline — always present (required field) */}
                <p className="mt-4 text-xl leading-relaxed text-muted-foreground dark:text-foreground/75">
                  {project.tagline}
                </p>

                {/* Quick links — primary action for a portfolio visitor */}
                {(project.live_url || project.github_url) && (
                  <div className="flex flex-wrap items-center gap-3 mt-6">
                    {project.live_url && (
                      <a
                        href={project.live_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-medium bg-primary text-primary-foreground rounded-full px-4 py-2.5 hover:opacity-90 transition-opacity duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
                      >
                        <ExternalLink size={15} />
                        Live site
                      </a>
                    )}
                    {project.github_url && (
                      <a
                        href={project.github_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm font-medium border border-border rounded-full px-4 py-2.5 hover:bg-foreground/[0.05] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
                      >
                        <FaGithub size={15} />
                        Source
                      </a>
                    )}
                  </div>
                )}

                {/* Image carousel — thumbnail + gallery combined */}
                <ProjectCarousel slides={slides} />
              </div>

              {/* Meta card */}
              <div className="rounded-[16px] border border-border bg-muted/40 shadow-sm p-5 flex flex-col gap-4 lg:sticky lg:top-24">
                <div>
                  <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground dark:text-foreground/70 mb-3">
                    Details
                  </p>
                  <dl className="flex flex-col gap-2.5 text-sm">
                    {project.built_at && (
                      <div className="flex items-center justify-between gap-3">
                        <dt className="text-foreground/55 dark:text-foreground/75">Built</dt>
                        <dd className="text-sm text-foreground">{formatDate(project.built_at)}</dd>
                      </div>
                    )}
                  </dl>
                </div>

                {stack.length > 0 && (
                  <div>
                    <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground dark:text-foreground/70 mb-3">
                      Stack
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {stack.map((tech, i) => (
                        <span
                          key={i}
                          className="font-mono text-xs uppercase tracking-wider text-foreground/70 dark:text-foreground/85 bg-foreground/[0.05] dark:bg-foreground/[0.08] border border-border rounded-full px-2.5 py-1"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>

            </div>
          </div>
        </section>

        {/* ── Content ───────────────────────────────────────────────────── */}
        <section className="section-base">
          <div className="container-base max-w-6xl">
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_260px] gap-10 lg:gap-16 items-start">

              {/* Main column: highlights + description */}
              <div className="flex flex-col gap-10">

                {/* Highlights — scannable list, not buried in prose */}
                {highlights.length > 0 && (
                  <div>
                    <h2 className="font-bold tracking-tight text-2xl mb-4">Key Features</h2>
                    <ul className="grid sm:grid-cols-2 gap-3">
                      {highlights.map((point, i) => (
                        <li
                          key={i}
                          className="flex items-start gap-2.5 text-base leading-relaxed text-foreground/85 rounded-[12px] border border-border bg-muted/30 px-4 py-3"
                        >
                          <span className="mt-2 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {/* Description — shared rich-text component, compact showcase variant */}
                {project.description && (
                  <div>
                    {highlights.length > 0 && (
                      <h2 className="font-bold tracking-tight text-2xl mb-4">About this project</h2>
                    )}
                    <Article
                      content={project.description as SerializedEditorState}
                      variant="showcase"
                    />
                  </div>
                )}
              </div>

              {/* Sidebar: more projects, windowed around current position */}
              <aside className="hidden lg:flex flex-col gap-6 sticky top-24">
                {nearbyProjects.length > 0 && (
                  <div className="rounded-[16px] border border-border bg-muted/40 shadow-sm p-5">
                    <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground dark:text-foreground/70 mb-3">
                      More projects
                    </p>
                    <div className="flex flex-col gap-3">
                      {nearbyProjects.map((p) => {
                        const thumb = p.thumbnail as Media | null
                        return (
                          <Link
                            key={p.slug}
                            href={`/work/${p.slug}`}
                            className="group flex items-center gap-3 rounded-[10px] -m-1.5 p-1.5 hover:bg-foreground/[0.04] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
                          >
                            <div className="relative w-14 h-14 shrink-0 rounded-[8px] overflow-hidden border border-border bg-muted">
                              {thumb?.url && (
                                <Image src={thumb.url} alt={p.title} fill sizes="56px" className="object-cover" />
                              )}
                            </div>
                            <div className="min-w-0">
                              <p className="text-sm font-medium leading-snug line-clamp-2 group-hover:text-primary transition-colors duration-200">
                                {p.title}
                              </p>
                              <p className="text-xs text-foreground/50 line-clamp-1 mt-0.5">
                                {p.tagline}
                              </p>
                            </div>
                          </Link>
                        )
                      })}
                    </div>
                  </div>
                )}

                <div className="rounded-[16px] border border-border bg-muted/40 shadow-sm p-5 flex flex-col gap-3">
                  <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground dark:text-foreground/70">
                    All work
                  </p>
                  <Link
                    href="/work"
                    className="text-sm font-medium text-foreground hover:text-primary transition-colors duration-200 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
                  >
                    View all projects →
                  </Link>
                </div>
              </aside>

            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}