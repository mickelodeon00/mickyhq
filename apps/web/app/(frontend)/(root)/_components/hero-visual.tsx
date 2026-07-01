'use client'

import React from 'react'

const KEYFRAMES = `
  @keyframes slideUp1   { from { transform: translateY(0); }     to { transform: translateY(-50%); } }
  @keyframes slideUp2   { from { transform: translateY(-10%); }  to { transform: translateY(-60%); } }
  @keyframes slideDown1 { from { transform: translateY(-50%); }  to { transform: translateY(0); } }
`

// ─── Card Shell ──────────────────────────────────────────────────────────────
// dark=true → slate-800 header (like reference navy accent cards in light mode)

function CardShell({
  header,
  footer,
  children,
  dark = false,
}: {
  header: React.ReactNode
  footer: string
  children: React.ReactNode
  dark?: boolean
}) {
  return (
    <div className="w-full rounded-xl overflow-hidden border border-border bg-card shadow-sm">
      <div
        className={`px-3.5 py-2.5 flex items-center justify-between border-b border-border ${
          dark ? 'bg-slate-800 dark:bg-slate-900' : 'bg-muted/50'
        }`}
      >
        {header}
      </div>
      <div className="px-3.5 py-3">{children}</div>
      <div className="px-3.5 py-1.5 border-t border-border">
        <span className="font-mono text-[8.5px] uppercase tracking-widest text-muted-foreground/35">
          {footer}
        </span>
      </div>
    </div>
  )
}

// ─── Cards — heights are purely driven by content ─────────────────────────────

/** Terminal watch — medium */
function LiveStatusCard() {
  return (
    <CardShell
      dark
      footer="relay · cli · dev"
      header={
        <div className="flex items-center gap-2">
          <span className="relative flex h-1.5 w-1.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-green-400" />
          </span>
          <span className="font-mono text-[10px] text-slate-300">relay ~ dev</span>
        </div>
      }
    >
      <div className="font-mono text-[10.5px] leading-[1.8] space-y-0.5">
        <p className="text-green-400">$ relay sync --watch</p>
        <p className="text-slate-400">Watching 3 endpoints…</p>
        <p className="text-slate-500">↳ /api/users{'  '}<span className="text-green-400">✓ live</span></p>
        <p className="text-slate-500">↳ /api/events{'  '}<span className="text-green-400">✓ live</span></p>
        <p className="text-slate-500">↳ /api/metrics{'  '}<span className="text-yellow-400">~ sync</span></p>
      </div>
    </CardShell>
  )
}

/** Stats + bar chart — medium */
function StatsCard() {
  const bars = [30, 50, 40, 68, 48, 88, 62, 45, 70, 55]
  return (
    <CardShell
      footer="scheduler · saas"
      header={
        <span className="font-mono text-[9.5px] uppercase tracking-widest text-muted-foreground">
          API Requests
        </span>
      }
    >
      <p className="text-[24px] font-bold text-foreground leading-tight tracking-tight">84.2k</p>
      <p className="font-mono text-[10px] text-green-600 dark:text-green-400 mt-0.5 mb-3">
        ↑ 12% this week
      </p>
      <div className="flex items-end gap-0.5 h-8">
        {bars.map((h, i) => (
          <div key={i} className="flex-1 flex flex-col justify-end h-full">
            <div
              className={`rounded-sm ${i === 5 ? 'bg-primary' : 'bg-primary/20'}`}
              style={{ height: `${h}%` }}
            />
          </div>
        ))}
      </div>
    </CardShell>
  )
}

/** JSON response — medium */
function ApiCard() {
  return (
    <CardShell
      footer="drift · api · typescript"
      header={
        <>
          <div className="flex items-center gap-2">
            <span className="rounded bg-primary/15 px-1.5 py-0.5 text-[9px] font-mono font-bold text-primary uppercase">
              GET
            </span>
            <span className="font-mono text-[9.5px] text-muted-foreground/60 truncate">
              /api/v1/metrics
            </span>
          </div>
          <span className="text-[8.5px] font-mono rounded px-1.5 py-0.5 bg-green-500/10 text-green-600 dark:text-green-400">
            200
          </span>
        </>
      }
    >
      <div className="font-mono text-[10.5px] leading-[1.8]">
        <p className="text-muted-foreground">{'{'}</p>
        <p className="pl-3"><span className="text-primary">"status"</span><span className="text-muted-foreground">: </span><span className="text-green-600 dark:text-green-400">"ok"</span></p>
        <p className="pl-3"><span className="text-primary">"latency"</span><span className="text-muted-foreground">: </span><span className="text-foreground">42</span><span className="text-muted-foreground/60">ms</span></p>
        <p className="pl-3"><span className="text-primary">"uptime"</span><span className="text-muted-foreground">: </span><span className="text-foreground">99.98%</span></p>
        <p className="text-muted-foreground">{'}'}</p>
      </div>
    </CardShell>
  )
}

/** Python snippet — tall */
function PythonCard() {
  return (
    <CardShell
      footer="pact · python · mobile"
      header={
        <>
          <span className="font-mono text-[9.5px] text-muted-foreground/60">pact/algo.py</span>
          <span className="text-[8.5px] rounded bg-green-500/10 text-green-600 dark:text-green-400 px-1.5 py-0.5 font-mono">
            Python
          </span>
        </>
      }
    >
      <div className="font-mono text-[10.5px] leading-[1.8]">
        <p><span className="text-blue-500 dark:text-blue-400">def </span><span className="text-yellow-600 dark:text-yellow-300">streak</span><span className="text-muted-foreground">(logs):</span></p>
        <p className="pl-4 text-muted-foreground">best, cur = <span className="text-foreground/60">0, 0</span></p>
        <p className="pl-4"><span className="text-blue-500 dark:text-blue-400">for </span><span className="text-foreground">done </span><span className="text-blue-500 dark:text-blue-400">in </span><span className="text-foreground">logs:</span></p>
        <p className="pl-8">cur = cur+<span className="text-foreground/60">1 </span><span className="text-blue-500 dark:text-blue-400">if </span>done <span className="text-blue-500 dark:text-blue-400">else </span><span className="text-foreground/60">0</span></p>
        <p className="pl-8">best = <span className="text-green-600 dark:text-green-400">max</span>(best, cur)</p>
        <p className="pl-4"><span className="text-blue-500 dark:text-blue-400">return </span><span className="text-foreground">best</span></p>
      </div>
    </CardShell>
  )
}

/** Activity feed — medium */
function ActivityCard() {
  const events = [
    { icon: '⚡', label: 'Deploy succeeded', time: '2s ago'  },
    { icon: '🔀', label: 'PR #42 merged',    time: '4m ago'  },
    { icon: '🧪', label: '48 tests passed',  time: '5m ago'  },
    { icon: '💬', label: 'Review requested', time: '12m ago' },
  ]
  return (
    <CardShell
      footer="scheduler · full-stack"
      header={
        <>
          <span className="font-mono text-[9.5px] uppercase tracking-widest text-muted-foreground">Activity</span>
          <span className="relative flex h-1.5 w-1.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-green-500" />
          </span>
        </>
      }
    >
      <div className="space-y-2">
        {events.map(({ icon, label, time }) => (
          <div key={label} className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <span className="text-[11px]">{icon}</span>
              <span className="text-[10.5px] text-foreground">{label}</span>
            </div>
            <span className="font-mono text-[8.5px] text-muted-foreground/60 shrink-0">{time}</span>
          </div>
        ))}
      </div>
    </CardShell>
  )
}

/** DB schema — short (dark header) */
function SchemaCard() {
  const fields = [
    { name: 'id',        type: 'uuid',      pk: true  },
    { name: 'user_id',   type: 'uuid',      pk: false },
    { name: 'timestamp', type: 'timestampz',pk: false },
    { name: 'value',     type: 'float8',    pk: false },
  ]
  return (
    <CardShell
      dark
      footer="drift · postgres"
      header={
        <>
          <span className="font-mono text-[9px] uppercase tracking-wider text-slate-400">table</span>
          <span className="font-mono text-[10px] font-semibold text-slate-100">metrics_log</span>
        </>
      }
    >
      <div className="space-y-2">
        {fields.map(({ name, type, pk }) => (
          <div key={name} className="flex items-center justify-between">
            <div className="flex items-center gap-1.5">
              <span className={`font-mono text-[8.5px] w-3.5 ${pk ? 'text-yellow-500' : 'text-transparent select-none'}`}>PK</span>
              <span className="font-mono text-[10.5px] text-foreground">{name}</span>
            </div>
            <span className="font-mono text-[8.5px] text-muted-foreground/50">{type}</span>
          </div>
        ))}
      </div>
    </CardShell>
  )
}

/** Button variants — short */
function UICard() {
  return (
    <CardShell
      footer="kova · open source"
      header={
        <p className="font-mono text-[9.5px] text-muted-foreground">
          kova/<span className="text-foreground font-semibold">button</span>
        </p>
      }
    >
      <div className="space-y-1.5">
        <div className="w-full rounded-lg bg-primary px-3 py-1.5 text-center text-[10.5px] font-semibold text-primary-foreground">Primary</div>
        <div className="w-full rounded-lg border border-border px-3 py-1.5 text-center text-[10.5px] font-medium text-foreground">Secondary</div>
        <div className="w-full rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-1.5 text-center text-[10.5px] font-medium text-destructive">Destructive</div>
      </div>
    </CardShell>
  )
}

/** Complexity table — short */
function MathCard() {
  const rows = [
    { label: 'Binary search', val: 'O(log n)',  color: 'text-green-600 dark:text-green-400' },
    { label: 'Hash lookup',   val: 'O(1)',       color: 'text-green-600 dark:text-green-400' },
    { label: 'Merge sort',    val: 'O(n log n)', color: 'text-primary'                       },
    { label: 'Naive sort',    val: 'O(n²)',      color: 'text-destructive/70'                },
  ]
  return (
    <CardShell
      footer="algorithms · maths"
      header={
        <span className="font-mono text-[9.5px] uppercase tracking-widest text-muted-foreground">Complexity</span>
      }
    >
      <div className="space-y-2">
        {rows.map(({ label, val, color }) => (
          <div key={label} className="flex items-center justify-between">
            <span className="text-[10.5px] text-muted-foreground">{label}</span>
            <span className={`font-mono text-[10.5px] font-semibold ${color}`}>{val}</span>
          </div>
        ))}
      </div>
    </CardShell>
  )
}

/** Deploy badge — tiny (dark) */
function DeployCard() {
  return (
    <CardShell
      dark
      footer="ci · github actions"
      header={
        <div className="flex items-center gap-2">
          <span className="text-[9px] rounded-full bg-green-500/20 text-green-400 px-2 py-0.5 font-mono font-semibold">✓ passed</span>
          <span className="font-mono text-[9px] text-slate-400">main · 3fa92c1</span>
        </div>
      }
    >
      <p className="text-[10.5px] text-foreground font-medium">Production deploy</p>
      <p className="font-mono text-[9px] text-muted-foreground/60 mt-0.5">kova-app → vercel · 47s</p>
    </CardShell>
  )
}

/** Pricing tier — short */
function PricingCard() {
  return (
    <CardShell
      footer="kova · billing"
      header={
        <span className="font-mono text-[9.5px] uppercase tracking-widest text-muted-foreground">Teams</span>
      }
    >
      <p className="text-[20px] font-bold text-foreground leading-none">
        $39<span className="text-[10px] font-normal text-muted-foreground ml-1">/ mo</span>
      </p>
      <p className="text-[10px] text-muted-foreground mt-1 mb-2">For growing businesses</p>
      <div className="space-y-1">
        {['Up to 10 people', 'Collect data', 'Code extensibility'].map(f => (
          <p key={f} className="text-[9.5px] text-muted-foreground flex items-center gap-1.5">
            <span className="text-primary">✓</span>{f}
          </p>
        ))}
      </div>
    </CardShell>
  )
}

// ─── Column ───────────────────────────────────────────────────────────────────

function Column({ cards, animationName, duration }: {
  cards: React.ReactNode[]
  animationName: string
  duration: string
}) {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        animation: `${animationName} ${duration} linear infinite`,
        willChange: 'transform',
      }}
    >
      {cards.map((card, i) => <div key={`a-${i}`}>{card}</div>)}
      {cards.map((card, i) => <div key={`b-${i}`} aria-hidden="true">{card}</div>)}
    </div>
  )
}

// Mix short + tall cards so column heights feel organic, not uniform
const COL_A = [<DeployCard />, <MathCard />, <StatsCard />, <UICard />, <ActivityCard />]
const COL_B = [<LiveStatusCard />, <SchemaCard />, <ApiCard />, <DeployCard />, <PricingCard />]
const COL_C = [<PythonCard />, <UICard />, <ActivityCard />, <StatsCard />, <MathCard />]

// ─── Hero Visual ─────────────────────────────────────────────────────────────

export function HeroVisual() {
  return (
    <>
      <style>{KEYFRAMES}</style>

      {/* Outer box = the viewport window. overflow-hidden is the only clip. */}
      <div
        className="relative w-full h-[500px] rounded-2xl overflow-hidden border border-border/60 bg-muted/20"
        style={{ perspective: '900px', perspectiveOrigin: '50% 40%' }}
      >
        {/* Dot grid */}
        <div
          className="absolute inset-0 z-0 pointer-events-none"
          style={{
            backgroundImage: 'radial-gradient(circle, hsl(var(--border) / 0.5) 1px, transparent 1px)',
            backgroundSize: '20px 20px',
          }}
        />

        {/*
          Surface positioner:
          Already bleeds past all 4 edges before rotation runs.
          After rotateZ+rotateX foreshorten it, it still fills the window.
        */}
        <div className="absolute z-10" style={{ top: '-30%', left: '-15%', width: '130%', height: '160%' }}>
          <div
            className="grid grid-cols-3 w-full h-full"
            style={{
              gap: '14px',
              transformOrigin: '50% 50%',
              transform: 'rotateX(18deg) rotateY(-8deg) rotateZ(32deg)',
            }}
          >
            <Column cards={COL_A} animationName="slideUp1"   duration="34s" />
            <Column cards={COL_B} animationName="slideDown1" duration="28s" />
            <Column cards={COL_C} animationName="slideUp2"   duration="38s" />
          </div>
        </div>
      </div>
    </>
  )
}