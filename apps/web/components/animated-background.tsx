'use client'

import { useEffect, useRef, useState } from 'react'

const DOT_DENSITY  = 15000
const CONNECT_DIST = 100
const MAX_SPEED    = 2
const MOUSE_RADIUS = 100
const MOUSE_FORCE  = 0.2

const LIGHT_COLORS = ['rgba(59, 130, 246, 0.3)', 'rgba(99, 102, 241, 0.3)', 'rgba(79, 70, 229, 0.3)']
const DARK_COLORS  = ['rgba(96, 165, 250, 0.3)', 'rgba(129, 140, 248, 0.3)', 'rgba(124, 58, 237, 0.3)']

interface Point { x: number; y: number; vx: number; vy: number; radius: number; color: string }

export function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const mouse     = useRef({ x: 0, y: 0 })
  const points    = useRef<Point[]>([])
  const rafId     = useRef<number | null>(null)
  const [isDark, setIsDark] = useState(false)

  useEffect(() => {
    const check = () => setIsDark(document.documentElement.classList.contains('dark'))
    check()
    const obs = new MutationObserver(check)
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
    return () => obs.disconnect()
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const colors = isDark ? DARK_COLORS : LIGHT_COLORS

    const initPoints = () => {
      points.current = []
      const count = Math.floor((canvas.width * canvas.height) / DOT_DENSITY)
      for (let i = 0; i < count; i++) {
        points.current.push({
          x:      Math.random() * canvas.width,
          y:      Math.random() * canvas.height,
          vx:     (Math.random() - 0.5) * 0.5,
          vy:     (Math.random() - 0.5) * 0.5,
          radius: Math.random() * 2 + 1,
          color:  colors[Math.floor(Math.random() * colors.length)]!,
        })
      }
    }

    const resizeCanvas = () => {
      canvas.width  = window.innerWidth
      canvas.height = window.innerHeight
      initPoints()
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      for (const p of points.current) {
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        ctx.fillStyle = p.color
        ctx.fill()

        p.x += p.vx
        p.y += p.vy
        if (p.x < 0 || p.x > canvas.width)  p.vx *= -1
        if (p.y < 0 || p.y > canvas.height) p.vy *= -1

        const dx   = p.x - mouse.current.x
        const dy   = p.y - mouse.current.y
        const dist = Math.sqrt(dx * dx + dy * dy)
        if (dist < MOUSE_RADIUS) {
          const angle = Math.atan2(dy, dx)
          const force = (MOUSE_RADIUS - dist) / MOUSE_RADIUS
          p.vx += Math.cos(angle) * force * MOUSE_FORCE
          p.vy += Math.sin(angle) * force * MOUSE_FORCE
        }

        const speed = Math.sqrt(p.vx * p.vx + p.vy * p.vy)
        if (speed > MAX_SPEED) {
          p.vx = (p.vx / speed) * MAX_SPEED
          p.vy = (p.vy / speed) * MAX_SPEED
        }
      }

      ctx.beginPath()
      for (let i = 0; i < points.current.length; i++) {
        for (let j = i + 1; j < points.current.length; j++) {
          const a  = points.current[i]!
          const b  = points.current[j]!
          const dx = a.x - b.x
          const dy = a.y - b.y
          const d  = Math.sqrt(dx * dx + dy * dy)
          if (d < CONNECT_DIST) {
            const alpha = ((CONNECT_DIST - d) / CONNECT_DIST) * 0.2
            ctx.strokeStyle = isDark
              ? `rgba(96, 165, 250, ${alpha})`
              : `rgba(59, 130, 246, ${alpha})`
            ctx.moveTo(a.x, a.y)
            ctx.lineTo(b.x, b.y)
          }
        }
      }
      ctx.stroke()

      rafId.current = requestAnimationFrame(draw)
    }

    const onMouseMove = (e: MouseEvent) => { mouse.current = { x: e.clientX, y: e.clientY } }

    window.addEventListener('resize', resizeCanvas)
    window.addEventListener('mousemove', onMouseMove)
    resizeCanvas()
    draw()

    return () => {
      window.removeEventListener('resize', resizeCanvas)
      window.removeEventListener('mousemove', onMouseMove)
      if (rafId.current) cancelAnimationFrame(rafId.current)
    }
  }, [isDark])

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      aria-hidden
    />
  )
}