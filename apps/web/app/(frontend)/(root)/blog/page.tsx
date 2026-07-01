import { getPayload } from 'payload'
import config from '@payload-config'
import { Nav } from '@/components/nav'
import { Footer } from '@/components/footer'
import { Background } from '@/components/background'
import { BlogHero } from './_components/blog-hero'
import { PostsContainer } from './_components/posts-container'

export const metadata = {
  title: 'Blog — MickyHQ',
  description: 'Thoughts on engineering, product, and everything in between.',
}

export const revalidate = 3600

export default async function BlogPage() {
  const payload = await getPayload({ config })

  const { docs: posts } = await payload.find({
    collection: 'posts',
    where: { status: { equals: 'published' } },
    sort: '-publishedAt',
    depth: 1,
  })

  const featured = posts.find((p) => p.featured) ?? null
  const rest = posts.filter((p) => !p.featured)

  return (
    <div className="min-h-screen">
      <Background />
      <Nav />
      <main className="min-h-[calc(100svh-4rem)]">
        <BlogHero featured={featured} />
        <PostsContainer posts={posts} />
      </main>
      <Footer />
    </div>
  )
}