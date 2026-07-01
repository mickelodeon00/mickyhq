import type { Project, Media } from '@/payload-types'
import Image from 'next/image'
import Link from 'next/link'
import { FaGithub } from 'react-icons/fa6'
import { ExternalLink, ArrowUpRight } from 'lucide-react'
import { motion } from 'motion/react'
import { staggerContainer, zoomIn } from '@/lib/motion/variants'
import { AnimateIn } from '@/lib/motion/animats-in'

type Props = { projects: Project[] }


const ProjectItem = ({ project, index }: { project: Project; index: number }) => {
        const thumbnail = project.thumbnail as Media
        return (
          <div
            key={project.id}
            className="group flex items-center gap-5 rounded-[18px] border border-border/50 bg-background hover:border-border p-5 transition-colors duration-300"
          >
            <span className="font-mono text-[11px] text-muted-foreground/40 w-5 shrink-0 select-none">
              {String(index + 1).padStart(2, '0')}
            </span>

            {thumbnail?.url && (
              <Link href={`/work/${project.slug}`} className="shrink-0">
                <div className="relative h-14 w-[88px] overflow-hidden rounded-[10px] bg-muted border border-border/50">
                  <Image
                    src={thumbnail.url}
                    alt={thumbnail.alt ?? project.title}
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
              </Link>
            )}

            <Link
              href={`/work/${project.slug}`}
              className="flex min-w-0 flex-1 flex-col gap-1"
            >
              <span className="text-[15px] font-medium text-foreground leading-snug">
                {project.title}
              </span>
              <span className="text-[13.5px] leading-[1.6] text-muted-foreground line-clamp-1">
                {project.tagline}
              </span>
            </Link>

            {project.stack && project.stack.length > 0 && (
              <div className="hidden md:flex items-center gap-1.5 shrink-0">
                {project.stack.slice(0, 3).map((s, i) => (
                  <span
                    key={i}
                    className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground bg-muted rounded-full px-2.5 py-0.5"
                  >
                    {s.tech}
                  </span>
                ))}
                {project.stack.length > 3 && (
                  <span className="text-[11px] text-muted-foreground/50">
                    +{project.stack.length - 3}
                  </span>
                )}
              </div>
            )}

            <div className="flex shrink-0 items-center gap-3">
              {project.github_url && (
                <Link
                  href={project.github_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-foreground transition-colors duration-200"
                >
                  <FaGithub size={14} />
                </Link>
              )}
              {project.live_url && (
                <Link
                  href={project.live_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-muted-foreground hover:text-foreground transition-colors duration-200"
                >
                  <ExternalLink size={14} />
                </Link>
              )}
              <Link
                href={`/work/${project.slug}`}
                className="text-muted-foreground hover:text-foreground transition-colors duration-200"
              >
                <ArrowUpRight size={14} />
              </Link>
            </div>
          </div>
        )


}

export function ProjectsList({ projects }: Props) {
  return (
    <motion.div 
      variants={staggerContainer}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      className="flex flex-col gap-2.5"
    >
      {projects.map((project, index) => (
        <AnimateIn key={project.id} variants={zoomIn} delay={index * 0.1}>
          <ProjectItem project={project} index={index} />
        </AnimateIn>
      ))}
    </motion.div>
  )
}


