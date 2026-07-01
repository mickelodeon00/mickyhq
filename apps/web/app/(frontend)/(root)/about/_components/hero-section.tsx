"use client"

import Image from "next/image"
import Link from "next/link"
import { Mail, Download, MapPin } from "lucide-react"
import { Button } from "@hq/ui/components/button"

const TRAITS = ['Full-Stack', 'TypeScript', 'React', 'Node', 'PostgreSQL', 'Next.js']

const STATS = [
  { value: '3+', label: 'Years exp.' },
  { value: '15+', label: 'Projects' },
  { value: '5+', label: 'Clients' },
]

export default function AboutHeroSection() {
  return (
    <section className="section-base">
      <div className="container-base">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* ── Left ── */}
          <div className="flex flex-col gap-6">

            {/* Eyebrow */}
            <div className="inline-flex items-center gap-2 w-fit">
              <span className="inline-block w-1 h-4 bg-primary rounded-full" />
              <span className="font-mono text-sm tracking-[0.18em] uppercase text-foreground/70">
                About Me
              </span>
            </div>

            {/* Headline */}
            <h1 className="font-bold text-[clamp(2.8rem,5vw,5rem)] leading-[0.92] tracking-tight text-foreground">
              Hi, I'm{' '}
              <span className="text-primary">Micheal</span>
            </h1>

            {/* Bio */}
            <p className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-md">
              A full-stack developer blending technical precision with a sharp eye for craft — building products where performance and feel are never a trade-off.
            </p>

            {/* Availability + Location */}
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-foreground/70">
              <span className="inline-flex items-center gap-1.5">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-primary" />
                </span>
                Available for work
              </span>
              <span className="text-foreground/30">·</span>
              <span className="inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-primary" />
                Lagos, Nigeria
              </span>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Button onClick={() => (window.location.href = "mailto:mickelodeon00@gmail.com")}>
                <Mail className="w-4 h-4 mr-2" />
                Contact Me
              </Button>
              <Link
                href="/resume.pdf"
                download
                className="inline-flex items-center gap-2 text-sm font-medium text-foreground border border-border bg-card rounded-md px-4 py-2 transition-colors duration-200 hover:bg-muted"
              >
                <Download className="w-4 h-4" />
                Download Résumé
              </Link>
            </div>

          </div>

          {/* ── Right ── */}
          <div className="flex flex-col items-center gap-8">

            {/* Avatar */}
            <div className="relative w-48 h-48 sm:w-60 sm:h-60 rounded-full overflow-hidden
                            ring-2 ring-primary/30 bg-muted shadow-md">
              <Image
                src="/placeholder.svg?height=240&width=240"
                alt="Micheal"
                fill
                className="object-cover"
                priority
              />
            </div>

            {/* Stats */}
            <div className="w-full rounded-xl border border-border bg-card shadow-sm">
              <div className="grid grid-cols-3 divide-x divide-border">
                {STATS.map(({ value, label }) => (
                  <div key={label} className="flex flex-col items-center gap-1.5 py-5 px-4">
                    <span className="font-bold text-3xl text-foreground">{value}</span>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-foreground/60 text-center">
                      {label}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Traits */}
            <div className="flex flex-wrap justify-center gap-2">
              {TRAITS.map((t) => (
                <span
                  key={t}
                  className="font-mono text-xs uppercase tracking-wider
                             text-foreground/70 bg-card border border-border
                             rounded-full px-3 py-1"
                >
                  {t}
                </span>
              ))}
            </div>

          </div>

        </div>
      </div>
    </section>
  )
}