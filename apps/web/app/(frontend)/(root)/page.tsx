
import { Nav } from '@/components/nav'
import { Footer } from '@/components/footer'
import { Background } from '@/components/background'
import { HeroSection } from './_components/hero-section'

export const metadata = {
  title: 'MickyHQ',
  description: 'Full-stack developer. The internet should feel good.',
}


export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Background />
      <Nav />

      <main className="min-h-[calc(100svh-4rem)] ">
        <HeroSection />
      </main>

      <Footer />
    </div>
  )
}