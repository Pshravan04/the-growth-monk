import React, { useEffect, useRef, useState } from 'react'
import { PROCESS_STEPS } from '@/data/growthMonksData'
import { FlipText } from '@/components/ui/flip-text'

const STEP_ANGLE = 28
const PARTICLE_COUNT = 1100

/**
 * Draws a bold geometric icon onto a 200x200 offscreen canvas and samples
 * PARTICLE_COUNT (x, y) normalized coordinates in [-1, 1] so particles morph
 * into recognizable shapes for Goal, Analysis, Strategy, Execution, and Repeat.
 */
function sampleStepShape(stepIndex) {
  const size = 200
  const off = document.createElement('canvas')
  off.width = size
  off.height = size
  const octx = off.getContext('2d')
  if (!octx) return []

  octx.clearRect(0, 0, size, size)
  octx.strokeStyle = '#ffffff'
  octx.fillStyle = '#ffffff'
  octx.lineCap = 'round'
  octx.lineJoin = 'round'

  const c = size / 2

  if (stepIndex === 0) {
    // 01 Goal: Bullseye target + arrow
    octx.lineWidth = 10
    octx.beginPath()
    octx.arc(c, c, 74, 0, Math.PI * 2)
    octx.stroke()

    octx.beginPath()
    octx.arc(c, c, 44, 0, Math.PI * 2)
    octx.stroke()

    octx.beginPath()
    octx.arc(c, c, 15, 0, Math.PI * 2)
    octx.fill()

    // Diagonal arrow into center
    octx.lineWidth = 9
    octx.beginPath()
    octx.moveTo(c + 12, c - 12)
    octx.lineTo(176, 24)
    octx.stroke()
  } else if (stepIndex === 1) {
    // 02 Analysis: Magnifying glass + rising analytics bars
    octx.lineWidth = 11
    octx.beginPath()
    octx.arc(84, 84, 52, 0, Math.PI * 2)
    octx.stroke()

    octx.lineWidth = 14
    octx.beginPath()
    octx.moveTo(122, 122)
    octx.lineTo(174, 174)
    octx.stroke()

    // 3 bars inside lens
    octx.fillRect(60, 88, 10, 20)
    octx.fillRect(78, 72, 10, 36)
    octx.fillRect(96, 56, 10, 52)
  } else if (stepIndex === 2) {
    // 03 Strategy: Connected growth roadmap / branching nodes
    octx.lineWidth = 9
    octx.beginPath()
    octx.moveTo(42, 150)
    octx.lineTo(95, 98)
    octx.lineTo(156, 46)
    octx.moveTo(95, 98)
    octx.lineTo(154, 146)
    octx.moveTo(95, 98)
    octx.lineTo(46, 50)
    octx.stroke()

    const nodes = [
      [42, 150, 14],
      [95, 98, 18],
      [156, 46, 16],
      [154, 146, 13],
      [46, 50, 13],
    ]
    for (const [nx, ny, nr] of nodes) {
      octx.beginPath()
      octx.arc(nx, ny, nr, 0, Math.PI * 2)
      octx.fill()
    }
  } else if (stepIndex === 3) {
    // 04 Execution: Bold lightning bolt / launch thrust
    octx.beginPath()
    octx.moveTo(116, 18)
    octx.lineTo(46, 108)
    octx.lineTo(96, 108)
    octx.lineTo(82, 182)
    octx.lineTo(156, 88)
    octx.lineTo(106, 88)
    octx.closePath()
    octx.fill()
  } else {
    // 05 Repeat: Circular growth loop + upward arrow
    octx.lineWidth = 12
    octx.beginPath()
    octx.arc(c, c, 62, -Math.PI * 0.25, Math.PI * 1.45)
    octx.stroke()

    // Loop arrowhead
    octx.beginPath()
    octx.moveTo(c - 6, 22)
    octx.lineTo(c + 22, 36)
    octx.lineTo(c - 4, 54)
    octx.closePath()
    octx.fill()

    // Upward growth trend inside
    octx.lineWidth = 10
    octx.beginPath()
    octx.moveTo(68, 124)
    octx.lineTo(94, 98)
    octx.lineTo(110, 112)
    octx.lineTo(136, 78)
    octx.stroke()
  }

  const data = octx.getImageData(0, 0, size, size).data
  const lit = []
  for (let y = 0; y < size; y += 2) {
    for (let x = 0; x < size; x += 2) {
      if (data[(y * size + x) * 4 + 3] > 120) {
        lit.push([(x - c) / (size * 0.5), (y - c) / (size * 0.5)])
      }
    }
  }

  if (lit.length === 0) return []
  const points = []
  for (let i = 0; i < PARTICLE_COUNT; i++) {
    // Deterministic spread across all lit pixels
    const idx = Math.floor((i / PARTICLE_COUNT) * lit.length)
    const [px, py] = lit[idx]
    const jx = ((Math.sin(i * 12.9898) * 43758.5453) % 1) * 0.025
    const jy = ((Math.sin(i * 78.233) * 43758.5453) % 1) * 0.025
    points.push([px + jx, py + jy])
  }
  return points
}

export function ProcessDial() {
  const sectionRef = useRef(null)
  const canvasRef = useRef(null)
  const activeIndexRef = useRef(0)
  const [progress, setProgress] = useState(0)

  const activeIndex = Math.min(
    PROCESS_STEPS.length - 1,
    Math.max(0, Math.round(progress * (PROCESS_STEPS.length - 1)))
  )
  activeIndexRef.current = activeIndex

  // Track scroll progress through the 520svh pinned section
  useEffect(() => {
    let rafId = null
    const update = () => {
      const el = sectionRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const scrollable = el.offsetHeight - window.innerHeight
      if (scrollable <= 0) {
        setProgress(0)
        return
      }
      const p = Math.max(0, Math.min(1, -rect.top / scrollable))
      setProgress(p)
    }

    const onScroll = () => {
      if (rafId) cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  // Morphing Branding Orange (#E85002) particle shape canvas
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const shapes = PROCESS_STEPS.map((_, idx) => sampleStepShape(idx))

    let animId
    let isVisible = true
    let w = 0
    let h = 0

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      w = rect.width || 500
      h = rect.height || 600
      const isMobile = window.innerWidth < 768
      const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.25 : 2)
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    window.addEventListener('resize', resize)

    // Initialize live particle positions
    const particles = Array.from({ length: PARTICLE_COUNT }, (_, i) => {
      const init = shapes[0]?.[i] || [0, 0]
      return {
        x: init[0],
        y: init[1],
        phase: i * 0.17,
        size: i % 6 === 0 ? 2.4 : 1.7,
        alpha: 0.45 + (i % 5) * 0.12,
      }
    })

    let t = 0
    const render = () => {
      if (!isVisible) {
        animId = null
        return
      }
      t += 0.022
      ctx.clearRect(0, 0, w, h)

      const cx = w * 0.54
      const cy = h * 0.51
      const scale = Math.min(w, h) * 0.34
      const targetShape = shapes[activeIndexRef.current] || shapes[0]

      for (let i = 0; i < PARTICLE_COUNT; i++) {
        const p = particles[i]
        const target = targetShape[i] || [0, 0]

        // Smooth morph toward active step's icon coordinates
        p.x += (target[0] - p.x) * 0.085
        p.y += (target[1] - p.y) * 0.085

        // Subtle organic shimmer
        const driftX = Math.sin(t + p.phase) * 2.2
        const driftY = Math.cos(t * 0.85 + p.phase) * 2.2

        const px = cx + p.x * scale + driftX
        const py = cy + p.y * scale + driftY

        ctx.fillStyle = `rgba(232, 80, 2, ${p.alpha})`
        ctx.fillRect(px, py, p.size, p.size)
      }

      animId = requestAnimationFrame(render)
    }

    const io = new IntersectionObserver(
      (entries) => {
        isVisible = entries[0]?.isIntersecting ?? true
        if (isVisible && !animId) {
          animId = requestAnimationFrame(render)
        }
      },
      { threshold: 0.01, rootMargin: '120px' }
    )
    io.observe(canvas)

    render()
    return () => {
      io.disconnect()
      if (animId) cancelAnimationFrame(animId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  const scrollToStep = (idx) => {
    const el = sectionRef.current
    if (!el) return
    const top = el.getBoundingClientRect().top + window.scrollY
    const scrollable = el.offsetHeight - window.innerHeight
    const target = top + (idx / (PROCESS_STEPS.length - 1)) * scrollable
    window.scrollTo({ top: target, behavior: 'smooth' })
  }

  const continuousIndex = progress * (PROCESS_STEPS.length - 1)

  return (
    <section
      ref={sectionRef}
      className="pdial is-dial"
      id="process"
      data-surface="void"
      aria-labelledby="process-title"
    >
      <div className="pdial__stage">
        <div className="grain" aria-hidden="true" />

        {/* Top Header Row */}
        <div className="shell pdial__top">
          <span className="eyebrow">How we work</span>
          <h2 className="pdial__heading" id="process-title">
            <FlipText duration={1.0}>From Goal to Growth in Five Steps.</FlipText>
          </h2>
          <span className="counter pdial__counter">
            <b>{PROCESS_STEPS[activeIndex].step}</b> / 05
          </span>
        </div>

        {/* Rotating Arc Dial (uses CSS --step-angle & --dial-dir for both desktop and mobile) */}
        <div className="pdial__dial" aria-hidden="true">
          <div className="pdial__ring" />
          <div
            className="pdial__wheel"
            style={{
              '--dial': continuousIndex,
              transform: 'rotate(calc(var(--dial, 0) * var(--step-angle) * var(--dial-dir, 1) * -1))',
              transition: 'transform 80ms linear',
            }}
          >
            {PROCESS_STEPS.map((st, idx) => {
              const isActive = idx === activeIndex
              return (
                <span
                  key={st.step}
                  className={`pdial__num ${isActive ? 'is-active' : ''}`}
                  style={{ '--i': idx }}
                >
                  <span
                    onClick={() => scrollToStep(idx)}
                    style={{ pointerEvents: 'auto', cursor: 'pointer' }}
                  >
                    <i
                      style={
                        isActive
                          ? {
                              backgroundColor: '#E85002',
                              boxShadow: '0 0 14px rgba(232, 80, 2, 0.9)',
                            }
                          : undefined
                      }
                    />
                    {st.step}
                  </span>
                </span>
              )
            })}
          </div>
        </div>

        {/* Right-side Morphing Particle Shape Canvas */}
        <canvas ref={canvasRef} className="pdial__particles" aria-hidden="true" />

        {/* Center Scroll-Blurred Steps */}
        <ol className="pdial__steps">
          {PROCESS_STEPS.map((st, idx) => {
            const dist = idx - continuousIndex
            const absDist = Math.abs(dist)
            const blurPx = Math.min(11, Math.max(0, (absDist - 0.15) * 9.5))
            const opacity = Math.max(0.16, 1 - absDist * 0.72)
            const translateY = dist * 38

            return (
              <li
                key={st.step}
                className="pdial__step"
                style={{
                  transform: `translateY(calc(-50% + ${translateY}vh))`,
                  filter: `blur(${blurPx.toFixed(2)}px)`,
                  opacity: opacity.toFixed(3),
                  pointerEvents: absDist < 0.45 ? 'auto' : 'none',
                }}
              >
                <span className="pdial__label">Step {st.step}</span>
                <h3 className="t-display">{st.title}</h3>
                <p>{st.detail}</p>
                <ul className="pills">
                  <li className="pill">{st.headline}</li>
                </ul>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
