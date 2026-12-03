import React, { useEffect, useRef } from 'react'

/**
 * Samples The Growth Monks upward growth-arrow emblem onto a 4px dot grid
 * on the right-hand side of the Hero. Dots scatter smoothly under the cursor
 * and spring back into the growth shape (matching miscstudio.nl's hero-particles.js).
 */
export function HeroParticles() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let animationId
    let isVisible = true
    let width = 0
    let height = 0
    let particles = []
    const mouse = { x: -9999, y: -9999 }

    const buildParticles = () => {
      const rect = canvas.parentElement?.getBoundingClientRect()
      width = rect ? rect.width : window.innerWidth
      height = rect ? rect.height : 640
      const isMobile = width < 768
      const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 2)
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const size = isMobile ? Math.min(width * 0.6, 240) : Math.min(width * 0.4, height * 0.72, 480)
      const off = document.createElement('canvas')
      off.width = Math.round(size)
      off.height = Math.round(size)
      const octx = off.getContext('2d')
      if (!octx) return

      const s = off.width
      octx.clearRect(0, 0, s, s)
      octx.strokeStyle = '#ffffff'
      octx.fillStyle = '#ffffff'
      octx.lineCap = 'round'
      octx.lineJoin = 'round'

      // Just a big, bold upward growth arrow
      octx.lineWidth = Math.max(12, s * 0.1)
      octx.beginPath()
      octx.moveTo(s * 0.14, s * 0.78)
      octx.lineTo(s * 0.4, s * 0.5)
      octx.lineTo(s * 0.54, s * 0.62)
      octx.lineTo(s * 0.84, s * 0.2)
      octx.stroke()

      // Large crisp arrowhead
      octx.lineWidth = Math.max(11, s * 0.095)
      octx.beginPath()
      octx.moveTo(s * 0.58, s * 0.2)
      octx.lineTo(s * 0.84, s * 0.2)
      octx.lineTo(s * 0.84, s * 0.46)
      octx.stroke()

      const data = octx.getImageData(0, 0, s, s).data
      const gap = isMobile ? 5 : 6
      const originX = isMobile ? width - s * 0.92 : width * 0.76 - s * 0.5
      const originY = isMobile ? height * 0.08 : height * 0.44 - s * 0.5

      particles = []
      for (let y = 0; y < s; y += gap) {
        for (let x = 0; x < s; x += gap) {
          const alpha = data[(y * s + x) * 4 + 3]
          if (alpha > 110) {
            const hx = originX + x
            const hy = originY + y
            particles.push({
              hx,
              hy,
              x: hx,
              y: hy,
              vx: 0,
              vy: 0,
              r: isMobile ? 1.5 : 2,
              a: 0.72 + ((x + y) % 3) * 0.09,
            })
          }
        }
      }
    }

    buildParticles()
    window.addEventListener('resize', buildParticles)

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect()
      mouse.x = e.clientX - rect.left
      mouse.y = e.clientY - rect.top
    }
    const onLeave = () => {
      mouse.x = -9999
      mouse.y = -9999
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerleave', onLeave)

    const tick = () => {
      if (!isVisible) {
        animationId = null
        return
      }
      ctx.clearRect(0, 0, width, height)
      const radius = 105

      for (const p of particles) {
        if (!reduced) {
          const dx = p.x - mouse.x
          const dy = p.y - mouse.y
          const dist = Math.hypot(dx, dy)
          if (dist < radius && dist > 0.01) {
            const force = ((radius - dist) / radius) * 5.2
            p.vx += (dx / dist) * force
            p.vy += (dy / dist) * force
          }

          // Spring back to home position + smooth damping
          p.vx += (p.hx - p.x) * 0.075
          p.vy += (p.hy - p.y) * 0.075
          p.vx *= 0.82
          p.vy *= 0.82
          p.x += p.vx
          p.y += p.vy
        }

        ctx.fillStyle = `rgba(232, 80, 2, ${p.a})`
        ctx.fillRect(p.x - p.r * 0.5, p.y - p.r * 0.5, p.r * 1.4, p.r * 1.4)
      }

      animationId = requestAnimationFrame(tick)
    }

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true
        if (isVisible && !animationId) {
          animationId = requestAnimationFrame(tick)
        }
      },
      { threshold: 0.01, rootMargin: '80px' }
    )
    io.observe(canvas)

    tick()

    return () => {
      io.disconnect()
      if (animationId) cancelAnimationFrame(animationId)
      window.removeEventListener('resize', buildParticles)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  )
}
