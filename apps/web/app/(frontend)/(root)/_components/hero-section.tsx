import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { HeroVisual } from './hero-visual'
import { AnimatedBackground } from '@/components/animated-background'

const STACK = ['TypeScript', 'Python', 'React', 'Next.js', 'Node', 'PostgreSQL'] as const


export function HeroSection() {
  return (
    <section className="section-base">
      <div className="container-base mt-10 lg:mt-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Left — text */}
          <div className="flex flex-col gap-8">

            {/* Role badge */}
            <div className="inline-flex items-center gap-2 w-fit">
              <span className="relative flex h-1.5 w-1.5" aria-hidden>
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-primary" />
              </span>
              <span className="font-mono text-sm tracking-[0.18em] uppercase text-muted-foreground">
                Full-stack developer
              </span>
            </div>

            {/* Headline */}
            <h1 className="font-bold leading-[0.92] tracking-tight text-[clamp(3rem,6vw,5.75rem)]">
              Engineering complexity
              <br />
              <span className="text-primary">into simplicity.</span>
            </h1>

            {/* Body */}
            <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed max-w-[48ch]">
              Full-stack products that close the gap between what works and what feels right — fast, clean, and built with intent.
            </p>

            {/* CTAs */}
            <div className="flex items-center gap-8">
              <Link
                href="/work"
                className="group inline-flex items-center gap-1.5 text-sm font-semibold text-foreground border-b border-foreground/30 pb-0.5 hover:border-primary hover:text-primary transition-colors duration-200"
              >
                See my work
                <ArrowUpRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
              <Link
                href="/about"
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-200"
              >
                About
              </Link>
            </div>

            {/* Stack */}
            <div className="flex flex-wrap gap-2">
              {STACK.map((tag) => (
                <span
                  key={tag}
                  className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground bg-foreground/[0.06] border border-foreground/[0.12] rounded-full px-3 py-1"
                >
                  {tag}
                </span>
              ))}
            </div>

          </div>

          {/* Right — animated visual */}
          <div className="w-full">
            <HeroVisual />
          </div>

        </div>
      </div>
    </section>
  )
}