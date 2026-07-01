import type { Project, Media } from '@/payload-types'
import Image from 'next/image'
import Link from 'next/link'
import { FaGithub } from 'react-icons/fa6'
import { ExternalLink } from 'lucide-react'

type Props = { project: Project }

export function ProjectCard({ project }: Props) {
  const thumbnail = project.thumbnail as Media

  return (
    <div className="group flex flex-col rounded-[18px] border border-border/50 bg-background overflow-hidden hover:border-border transition-colors duration-300">
      <Link href={`/work/${project.slug}`} className="block overflow-hidden">
        <div className="relative aspect-[16/10] bg-muted">
          {thumbnail?.url && (
            <Image
              src={thumbnail.url}
              alt={thumbnail.alt ?? project.title}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
            />
          )}
        </div>
      </Link>

      <div className="flex flex-col gap-4 p-[22px]">
        <Link href={`/work/${project.slug}`} className="flex flex-col gap-1.5">
          <h3 className="text-[15px] font-semibold text-foreground leading-snug">
            {project.title}
          </h3>
          <p className="text-[13.5px] leading-[1.6] text-muted-foreground line-clamp-2">
            {project.tagline}
          </p>
        </Link>

        {project.stack && project.stack.length > 0 && (
          <div className="flex flex-wrap gap-1.5">
            {project.stack.map((s, i) => (
              <span
                key={i}
                className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground bg-muted rounded-full px-2.5 py-0.5"
              >
                {s.tech}
              </span>
            ))}
          </div>
        )}

        <div className="h-[1px] w-full bg-border/50" />

        <div className="flex items-center gap-3">
          {project.github_url && (
            <Link
              href={project.github_url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors duration-200"
            >
              <FaGithub size={15} />
            </Link>
          )}
          {project.live_url && (
            <Link
              href={project.live_url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-foreground transition-colors duration-200"
            >
              <ExternalLink size={15} />
            </Link>
          )}
        </div>
      </div>
    </div>
  )
}