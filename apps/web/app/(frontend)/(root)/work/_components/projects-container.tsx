'use client'

import { useState } from 'react'
import type { Project } from '@/payload-types'
import { ProjectsToolbar } from './projects-toolbar'
import { ProjectsGrid } from './projects-grid'
import { ProjectsList } from './projects-list'

type Props = { projects: Project[] }

export function ProjectsContainer({ projects }: Props) {
  const [view, setView] = useState<'grid' | 'list'>('grid')
  const [featuredOnly, setFeaturedOnly] = useState(false)

  const filtered = featuredOnly ? projects.filter((p) => p.featured) : projects

  return (
    <section className="section-base">
      <div className="container-base mt-10 lg:mt-20">
        <div className="mb-10">
          <h1 className="font-bold leading-tight tracking-tight text-[clamp(2.5rem,5vw,4.5rem)]">
            Work
          </h1>
          <p className="mt-3 text-lg text-muted-foreground">
            Things I've built.
          </p>
        </div>
        <ProjectsToolbar
          view={view}
          onViewChange={setView}
          featuredOnly={featuredOnly}
          onFeaturedChange={setFeaturedOnly}
          total={filtered.length}
        />
        {filtered.length === 0 ? (
          <p className="text-muted-foreground py-12 text-center">
            No projects found.
          </p>
        ) : view === 'grid' ? (
          <ProjectsGrid projects={filtered} />
        ) : (
          <ProjectsList projects={filtered} />
        )}
      </div>
    </section>
  )
}