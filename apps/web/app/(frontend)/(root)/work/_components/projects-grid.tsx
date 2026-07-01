import type { Project } from '@/payload-types'
import { ProjectCard } from './project-card'
import { motion } from 'motion/react'
import { AnimateIn } from '@/lib/motion/animats-in'
import { fadeUp, staggerContainer } from '@/lib/motion/variants'

type Props = { projects: Project[] }

export function ProjectsGrid({ projects }: Props) {
  return (
    // <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">


      <motion.div
        variants={staggerContainer}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {projects.map((p) => (
          <AnimateIn key={p.id} variants={fadeUp} delay={0.2}>
            <ProjectCard project={p} />
          </AnimateIn>
        ))}
      </motion.div>

    // </div>
  )
}