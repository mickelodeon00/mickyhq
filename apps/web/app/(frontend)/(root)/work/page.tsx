import { getPayload } from 'payload'
import config from '@payload-config'
import { Nav } from '@/components/nav'
import { Footer } from '@/components/footer'
import { Background } from '@/components/background'
import { ProjectsContainer } from './_components/projects-container'

export const metadata = {
  title: 'Work — MickyHQ',
  description: "Things I've built.",
}

export const revalidate = 3600

export default async function WorkPage() {
  const payload = await getPayload({ config })

  const { docs: projects } = await payload.find({
    collection: 'projects',
    where: { status: { equals: 'published' } },
    sort: '_order',
    depth: 1,
  })

  return (
    <div className="min-h-screen">
      <Background />
      <Nav />
      <main className="min-h-[calc(100svh-4rem)]">
        <ProjectsContainer projects={projects} />
      </main>
      <Footer />
    </div>
  )
}