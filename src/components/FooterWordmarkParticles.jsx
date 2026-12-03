import React, { useEffect, useRef } from 'react'

/**
 * Renders "THE GROWTH MONKS" in Branding Orange (#E85002) micro-particles
 * on a crisp dot grid in the footer. Scatters smoothly under the cursor and
 * springs back into formation (matching HeroParticles & miscstudio.nl).
 */
export function FooterWordmarkParticles() {
  const wrapRef = useRef(null)
  const canvasRef = useRef(null)

  useEffect(() => {
    const wrap = wrapRef.current
    const canvas = canvasRef.current
    if (!wrap || !canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let animId = null
    let visible = true
    let width = 0
    let height = 0
    let particles = []
    const mouse = { x: -9999, y: -9999 }

    const build = () => {
      width = wrap.clientWidth || 1000
      // Scale height proportionally to width so "THE GROWTH MONKS" fits edge-to-edge
      const fontSize = Math.max(26, Math.min(138, width * 0.088))
      height = Math.max(76, Math.round(fontSize * 1.45))

      const isMobile = width < 768
      const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 2)
      canvas.width = width * dpr
      canvas.height = height * dpr
      canvas.style.height = `${height}px`
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const off = document.createElement('canvas')
      off.width = Math.round(width)
      off.height = Math.round(height)
      const octx = off.getContext('2d')
      if (!octx) return

      octx.clearRect(0, 0, off.width, off.height)
      octx.fillStyle = '#ffffff'
      octx.textAlign = 'center'
      octx.textBaseline = 'middle'
      octx.font = `700 ${fontSize}px "Plus Jakarta Sans", Inter, Helvetica, Arial, sans-serif`

      // Measure and scale slightly if needed so all 16 chars fit inside width
      const text = 'THE GROWTH MONKS'
      const measured = octx.measureText(text).width
      const maxAllowed = off.width * 0.96
      if (measured > maxAllowed && measured > 0) {
        const adjusted = fontSize * (maxAllowed / measured)
        octx.font = `700 ${adjusted}px "Plus Jakarta Sans", Inter, Helvetica, Arial, sans-serif`
      }

      octx.fillText(text, off.width / 2, off.height / 2 + 2)

      const data = octx.getImageData(0, 0, off.width, off.height).data
      const gap = width < 640 ? 3 : 4
      const dotSize = width < 640 ? 2 : 2.6

      particles = []
      for (let y = 0; y < off.height; y += gap) {
        for (let x = 0; x < off.width; x += gap) {
          const alpha = data[(y * off.width + x) * 4 + 3]
          if (alpha > 105) {
            particles.push({
              hx: x,
              hy: y,
              x,
              y,
              vx: 0,
              vy: 0,
              s: dotSize,
              a: 0.8 + ((x + y) % 3) * 0.06,
            })
          }
        }
      }
    }

    const render = () => {
      if (!visible) {
        animId = null
        return
      }
      ctx.clearRect(0, 0, width, height)
      const radius = width < 640 ? 55 : 95

      for (const p of particles) {
        if (!reduced) {
          const dx = p.x - mouse.x
          const dy = p.y - mouse.y
          const dist = Math.hypot(dx, dy)
          if (dist < radius && dist > 0.01) {
            const force = ((radius - dist) / radius) * 5.8
            p.vx += (dx / dist) * force
            p.vy += (dy / dist) * force
          }

          p.vx += (p.hx - p.x) * 0.085
          p.vy += (p.hy - p.y) * 0.085
          p.vx *= 0.8
          p.vy *= 0.8
          p.x += p.vx
          p.y += p.vy
        }

        ctx.fillStyle = `rgba(232, 80, 2, ${p.a})`
        ctx.fillRect(p.x - p.s * 0.5, p.y - p.s * 0.5, p.s, p.s)
      }

      animId = requestAnimationFrame(render)
    }

    const wake = () => {
      if (!animId && visible) {
        animId = requestAnimationFrame(render)
      }
    }

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect()
      mouse.x = e.clientX - rect.left
      mouse.y = e.clientY - rect.top
      wake()
    }
    const onLeave = () => {
      mouse.x = -9999
      mouse.y = -9999
    }

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true
        if (visible) wake()
      },
      { threshold: 0.01 }
    )
    io.observe(wrap)

    build()
    if (document.fonts?.ready) {
      document.fonts.ready.then(() => {
        build()
        wake()
      })
    }
    wake()

    window.addEventListener('resize', build)
    wrap.addEventListener('pointermove', onMove, { passive: true })
    wrap.addEventListener('pointerleave', onLeave)

    return () => {
      if (animId) cancelAnimationFrame(animId)
      io.disconnect()
      window.removeEventListener('resize', build)
      wrap.removeEventListener('pointermove', onMove)
      wrap.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return (
    <div
      ref={wrapRef}
      aria-label="THE GROWTH MONKS"
      style={{
        width: '100%',
        padding: '0.75rem 0 1.25rem',
        borderBottom: '1px solid rgba(255, 255, 255, 0.12)',
        overflow: 'hidden',
      }}
    >
      <canvas
        ref={canvasRef}
        style={{
          display: 'block',
          width: '100%',
        }}
      />
    </div>
  )
}
