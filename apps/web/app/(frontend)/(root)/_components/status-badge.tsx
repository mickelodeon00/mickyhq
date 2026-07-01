export function StatusBadge() {
  return (
    <div className="inline-flex items-center gap-2.5">
      <span className="relative flex h-2 w-2" aria-hidden>
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
        <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
      </span>
      <span className="font-mono text-[11px] tracking-[0.2em] uppercase text-muted-foreground">
        Open to work · Lagos, NG
      </span>
    </div>
  )
}