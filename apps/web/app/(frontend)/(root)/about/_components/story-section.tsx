const traits = [
  {
    icon: "📡",
    title: "Always learning",
    description: "Constantly exploring new tech to stay sharp and ahead of what's next.",
  },
  {
    icon: "🎞️",
    title: "Off the screen",
    description: "Classic films, chess, and new music — the things that sharpen how I think.",
  },
] as const

const minis = [
  { icon: "♟️", title: "Chess player", description: "Strategic thinking on and off the board." },
  { icon: "🎵", title: "Music explorer", description: "Always hunting for the next great sound." },
] as const

export default function AboutStorySection() {
  return (
    <section className="section-base border-t border-border/40">
      <div className="container-base">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 auto-rows-fr">

          {/* Main — 2 cols × 2 rows */}
          <div className="col-span-2 row-span-2 flex flex-col justify-between gap-7 rounded-[18px] border border-border/50 bg-background p-[30px]">
            <div className="flex flex-col gap-5">
              <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-muted px-2.5 py-1 text-[11px] font-medium uppercase tracking-[0.05em] text-muted-foreground">
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 21c3 0 7-1 7-8V5c0-1.25-.756-2.017-2-2H4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2 1 0 1 0 1 1v1c0 1-1 2-2 2s-1 .008-1 1.031V20c0 1 0 1 1 1z"/><path d="M15 21c3 0 7-1 7-8V5c0-1.25-.757-2.017-2-2h-4c-1.25 0-2 .75-2 1.972V11c0 1.25.75 2 2 2h.75c0 2.25.25 4-2.75 4v3c0 1 0 1 1 1z"/></svg>
                about me
              </span>
              <p className="text-xl font-medium leading-[1.5] tracking-[-0.015em] text-foreground">
                "A developer driven by curiosity — building things that feel as good as they work."
              </p>
            </div>
            <div className="flex flex-col gap-4">
              <div className="h-[1.5px] w-8 rounded-full bg-border" />
              <p className="text-[15px] leading-[1.75] text-muted-foreground">
                My journey started in college where I discovered the joy of bringing ideas to life
                through code. Since then I've shipped everything from personal projects to
                large-scale enterprise applications — always chasing work that's both functional
                and beautiful.
              </p>
            </div>
          </div>

          {/* Trait cards */}
          {traits.map(({ icon, title, description }) => (
            <div
              key={title}
              className="col-span-1 flex flex-col gap-4 rounded-[18px] border border-border/50 bg-background p-6"
            >
              <div className="flex h-[38px] w-[38px] items-center justify-center rounded-[10px] border border-border/50 text-lg">
                {icon}
              </div>
              <div className="flex flex-col gap-1.5">
                <h3 className="text-sm font-medium text-foreground">{title}</h3>
                <p className="text-[13.5px] leading-[1.6] text-muted-foreground">{description}</p>
              </div>
            </div>
          ))}

          {/* Mini cards */}
          {minis.map(({ icon, title, description }) => (
            <div
              key={title}
              className="col-span-1 flex flex-col gap-2.5 rounded-[18px] border border-border/50 bg-background p-6"
            >
              <div className="flex h-[38px] w-[38px] items-center justify-center rounded-[10px] border border-border/50 text-lg">
                {icon}
              </div>
              <h3 className="text-sm font-medium text-foreground">{title}</h3>
              <p className="text-[13px] leading-[1.55] text-muted-foreground/70">{description}</p>
            </div>
          ))}

        </div>
      </div>
    </section>
  )
}