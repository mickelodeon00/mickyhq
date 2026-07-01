export function Background() {
  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none" aria-hidden>
      <div
        className="absolute w-[70vw] h-[70vw] bg-primary/[0.07] top-[-20%] right-[-20%]"
        style={{ animation: 'blob-shift 18s ease-in-out infinite' }}
      />
      <div
        className="absolute w-[50vw] h-[50vw] bg-primary/[0.05] bottom-[-15%] left-[-15%]"
        style={{ animation: 'blob-shift-2 22s ease-in-out infinite' }}
      />
    </div>
  )
}