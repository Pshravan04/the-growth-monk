import React, { useEffect, useRef, useState } from 'react'

/**
 * High-impact editorial intro loader inspired by miscstudio.nl:
 * 1) Converging Branding Orange (#E85002) particle burst + 00 -> 100% counter
 * 2) Kinetic "THE GROWTH MONKS" lockup reveal
 * 3) 4-way architectural shutter split revealing the website
 */
export function IntroLoader({ onComplete }) {
  const [phase, setPhase] = useState(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return 'done'
    }
    return 'loading'
  })
  const [percent, setPercent] = useState(0)
  const canvasRef = useRef(null)

  // Smooth 0 -> 100% counter + phase choreography
  useEffect(() => {
    if (phase === 'done') {
      onComplete?.()
      return
    }

    const start = performance.now()
    const countDuration = 1250
    let rafId

    const tick = (now) => {
      const elapsed = now - start
      const t = Math.min(1, elapsed / countDuration)
      // Ease out cubic
      const eased = 1 - Math.pow(1 - t, 3)
      setPercent(Math.round(eased * 100))

      if (t < 1) {
        rafId = requestAnimationFrame(tick)
      } else {
        setPhase('lockup')
      }
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, []) // run once on mount

  useEffect(() => {
    if (phase === 'lockup') {
      const t1 = setTimeout(() => setPhase('shutters'), 650)
      return () => clearTimeout(t1)
    }
    if (phase === 'shutters') {
      const t2 = setTimeout(() => {
        setPhase('done')
        onComplete?.()
      }, 850)
      return () => clearTimeout(t2)
    }
  }, [phase, onComplete])

  // Particle burst converging into center emblem
  useEffect(() => {
    if (phase === 'done') return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let animId
    let w = (canvas.width = window.innerWidth)
    let h = (canvas.height = window.innerHeight)

    const onResize = () => {
      w = canvas.width = window.innerWidth
      h = canvas.height = window.innerHeight
    }
    window.addEventListener('resize', onResize)

    const COUNT = 140
    const particles = Array.from({ length: COUNT }, (_, i) => {
      const angle = (i / COUNT) * Math.PI * 2 + (i % 5) * 0.2
      const dist = Math.max(w, h) * (0.28 + (i % 7) * 0.08)
      return {
        x: w / 2 + Math.cos(angle) * dist,
        y: h / 2 + Math.sin(angle) * dist,
        tx: w / 2 + Math.cos(angle) * (24 + (i % 4) * 14),
        ty: h / 2 + Math.sin(angle) * (24 + (i % 4) * 14),
        size: i % 4 === 0 ? 3.2 : 2,
        alpha: 0.4 + (i % 5) * 0.14,
        speed: 0.055 + (i % 6) * 0.012,
      }
    })

    const render = () => {
      ctx.clearRect(0, 0, w, h)
      for (const p of particles) {
        if (phase === 'shutters') {
          // Burst outward when shutters open
          p.x += (p.x - w / 2) * 0.12
          p.y += (p.y - h / 2) * 0.12
          p.alpha *= 0.9
        } else {
          p.x += (p.tx - p.x) * p.speed
          p.y += (p.ty - p.y) * p.speed
        }
        ctx.fillStyle = `rgba(232, 80, 2, ${p.alpha})`
        ctx.fillRect(p.x, p.y, p.size, p.size)
      }
      animId = requestAnimationFrame(render)
    }

    render()
    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('resize', onResize)
    }
  }, [phase])

  if (phase === 'done') return null

  const opening = phase === 'shutters'

  return (
    <div
      role="status"
      aria-label="Loading The Growth Monks"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        pointerEvents: opening ? 'none' : 'auto',
        overflow: 'hidden',
      }}
    >
      {/* 4-Way Architectural Shutters */}
      <span
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '50%',
          backgroundColor: '#000000',
          borderBottom: '1px solid rgba(232, 80, 2, 0.35)',
          transform: opening ? 'translateY(-102%)' : 'translateY(0)',
          transition: 'transform 0.8s cubic-bezier(0.77, 0, 0.175, 1)',
        }}
      />
      <span
        aria-hidden="true"
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '50%',
          backgroundColor: '#000000',
          borderTop: '1px solid rgba(232, 80, 2, 0.35)',
          transform: opening ? 'translateY(102%)' : 'translateY(0)',
          transition: 'transform 0.8s cubic-bezier(0.77, 0, 0.175, 1)',
        }}
      />
      <span
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          left: 0,
          width: '50%',
          backgroundColor: '#000000',
          transform: opening ? 'translateX(-102%)' : 'translateX(0)',
          transition: 'transform 0.8s cubic-bezier(0.77, 0, 0.175, 1) 0.05s',
        }}
      />
      <span
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: 0,
          bottom: 0,
          right: 0,
          width: '50%',
          backgroundColor: '#000000',
          transform: opening ? 'translateX(102%)' : 'translateX(0)',
          transition: 'transform 0.8s cubic-bezier(0.77, 0, 0.175, 1) 0.05s',
        }}
      />

      {/* Converging Particle Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
        }}
      />

      {/* Center Emblem + Kinetic Wordmark */}
      <div
        style={{
          position: 'relative',
          zIndex: 2,
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '1.5rem',
          opacity: opening ? 0 : 1,
          transform: opening ? 'scale(0.94)' : 'scale(1)',
          transition: 'opacity 0.35s ease, transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)',
        }}
      >
        {/* Glowing Gradient Tile */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1.1rem',
          }}
        >
          <div
            style={{
              width: '62px',
              height: '62px',
              borderRadius: '16px',
              background: 'linear-gradient(135deg, #000000 0%, #C10801 38%, #F16001 78%, #D9C3AB 100%)',
              display: 'grid',
              placeItems: 'center',
              boxShadow: '0 0 40px rgba(232, 80, 2, 0.45)',
              transform: percent > 15 ? 'scale(1) rotate(0deg)' : 'scale(0.6) rotate(-18deg)',
              transition: 'transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)',
            }}
          >
            <svg viewBox="0 0 38 38" width="36" height="36" fill="none" aria-hidden="true">
              <path
                d="M10.5 24.5L17 15.2L21.5 19.8L27.5 12"
                stroke="#F9F9F9"
                strokeWidth="3.2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="27.5" cy="12" r="2.8" fill="#F9F9F9" />
            </svg>
          </div>

          {/* Sliding Wordmark Reveal */}
          <div style={{ overflow: 'hidden' }}>
            <div
              style={{
                fontSize: 'clamp(1.25rem, 2.8vw, 2rem)',
                fontWeight: 700,
                letterSpacing: '-0.03em',
                color: '#F9F9F9',
                lineHeight: 1,
                transform: phase === 'lockup' || percent > 70 ? 'translateX(0)' : 'translateX(-105%)',
                opacity: phase === 'lockup' || percent > 70 ? 1 : 0,
                transition: 'transform 0.6s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.4s ease',
              }}
            >
              THE GROWTH MONKS
            </div>
            <div
              style={{
                marginTop: '0.35rem',
                fontSize: '0.7rem',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
                color: '#D9C3AB',
                transform: phase === 'lockup' || percent > 82 ? 'translateY(0)' : 'translateY(100%)',
                opacity: phase === 'lockup' || percent > 82 ? 1 : 0,
                transition: 'transform 0.55s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.4s ease',
              }}
            >
              Virar &middot; Mumbai &middot; India
            </div>
          </div>
        </div>

        {/* Precision Counter & Progress Bar */}
        <div
          style={{
            marginTop: '2.25rem',
            width: 'min(260px, 70vw)',
            display: 'flex',
            flexDirection: 'column',
            gap: '0.5rem',
          }}
        >
          <div
            style={{
              height: '2px',
              width: '100%',
              backgroundColor: 'rgba(255,255,255,0.12)',
              borderRadius: '9999px',
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                height: '100%',
                width: `${percent}%`,
                background: 'linear-gradient(90deg, #C10801 0%, #E85002 60%, #D9C3AB 100%)',
                transition: 'width 60ms linear',
              }}
            />
          </div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              fontSize: '0.7rem',
              fontFamily: 'monospace',
              color: '#A7A7A7',
            }}
          >
            <span>OUTCOME-LED GROWTH</span>
            <span style={{ color: '#E85002', fontWeight: 700 }}>
              {String(percent).padStart(2, '0')}%
            </span>
          </div>
        </div>
      </div>

      {/* Skip Intro Button */}
      {!opening && (
        <button
          type="button"
          onClick={() => setPhase('shutters')}
          style={{
            position: 'absolute',
            right: '1.5rem',
            bottom: '1.5rem',
            zIndex: 3,
            borderRadius: '9999px',
            border: '1px solid #333333',
            backgroundColor: 'rgba(255,255,255,0.04)',
            color: '#A7A7A7',
            padding: '0.45rem 0.9rem',
            fontSize: '0.7rem',
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
            cursor: 'pointer',
          }}
        >
          Skip Intro
        </button>
      )}
    </div>
  )
}
