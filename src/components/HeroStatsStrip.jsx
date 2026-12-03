import React, { useEffect, useState } from 'react'
import { BlurFade } from '@/components/ui/blur-fade'

const INDIA_CITIES = [
  'Mumbai',
  'Navi Mumbai',
  'Delhi',
  'Bengaluru',
  'Hyderabad',
  'Kolkata',
  'Goa',
  'Ahmedabad',
]

const GLOBAL_MARKETS = ['Canada', 'USA', 'Australia']

export function HeroStatsStrip() {
  const [years, setYears] = useState(0)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      setYears(5.5)
      return
    }
    let rafId
    const start = performance.now()
    const duration = 1100
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - t, 3)
      setYears(Number((5.5 * eased).toFixed(1)))
      if (t < 1) rafId = requestAnimationFrame(tick)
    }
    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [])

  const trackItems = [
    ...INDIA_CITIES.map((c) => ({ label: c, global: false })),
    ...GLOBAL_MARKETS.map((c) => ({ label: c, global: true })),
  ]

  return (
    <BlurFade delay={0.26} duration={0.55}>
      <div
        className="shell"
        style={{
          position: 'relative',
          zIndex: 2,
          marginTop: 'clamp(1.25rem, 2.5vw, 2rem)',
          marginBottom: 'clamp(1rem, 2vw, 1.5rem)',
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(16rem, 1fr))',
            alignItems: 'center',
            gap: '1rem 1.5rem',
            padding: '0.95rem 1.25rem',
            borderRadius: '1rem',
            background: 'rgba(255, 255, 255, 0.72)',
            backdropFilter: 'blur(8px)',
            border: '1px solid rgba(17, 17, 17, 0.1)',
            overflow: 'hidden',
          }}
        >
          {/* Left: Animated 5.5+ Years Stat */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.9rem' }}>
            <div
              style={{
                fontSize: 'clamp(1.75rem, 2.5vw, 2.35rem)',
                fontWeight: 700,
                lineHeight: 1,
                letterSpacing: '-0.03em',
                color: '#E85002',
                fontVariantNumeric: 'tabular-nums',
                flexShrink: 0,
              }}
            >
              {years.toFixed(1)}+
            </div>
            <div>
              <div
                style={{
                  fontSize: '0.74rem',
                  fontWeight: 700,
                  letterSpacing: '0.07em',
                  textTransform: 'uppercase',
                  color: '#111111',
                }}
              >
                Years of Building Growth
              </div>
              <div
                style={{
                  fontSize: '0.82rem',
                  color: '#525252',
                  marginTop: '0.15rem',
                }}
              >
                Rooted in India. Working across borders.
              </div>
            </div>
          </div>

          {/* Right: Smooth Animated Markets Ticker + Mindset */}
          <div style={{ minWidth: 0, display: 'grid', gap: '0.4rem' }}>
            <div
              className="marquee"
              aria-label="Indian and Global Markets"
              style={{
                margin: 0,
                marginInline: 0,
                width: '100%',
                overflow: 'hidden',
                padding: '0.15rem 0',
                maskImage: 'linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent)',
                WebkitMaskImage: 'linear-gradient(90deg, transparent, #000 6%, #000 94%, transparent)',
              }}
            >
              <ul className="marquee__track" style={{ gap: '0.5rem', animationDuration: '26s' }}>
                {trackItems.map((item) => (
                  <li
                    key={item.label}
                    style={{
                      fontSize: '0.76rem',
                      fontWeight: item.global ? 600 : 500,
                      color: item.global ? '#E85002' : '#111111',
                      background: item.global ? 'rgba(232, 80, 2, 0.08)' : 'rgba(17, 17, 17, 0.05)',
                      border: item.global ? '1px solid rgba(232, 80, 2, 0.25)' : '1px solid rgba(17, 17, 17, 0.08)',
                      borderRadius: '9999px',
                      padding: '0.2rem 0.65rem',
                      whiteSpace: 'nowrap',
                      listStyle: 'none',
                    }}
                  >
                    {item.label}
                  </li>
                ))}
              </ul>
              <ul className="marquee__track" aria-hidden="true" style={{ gap: '0.5rem', animationDuration: '26s' }}>
                {trackItems.map((item) => (
                  <li
                    key={`${item.label}-dup`}
                    style={{
                      fontSize: '0.76rem',
                      fontWeight: item.global ? 600 : 500,
                      color: item.global ? '#E85002' : '#111111',
                      background: item.global ? 'rgba(232, 80, 2, 0.08)' : 'rgba(17, 17, 17, 0.05)',
                      border: item.global ? '1px solid rgba(232, 80, 2, 0.25)' : '1px solid rgba(17, 17, 17, 0.08)',
                      borderRadius: '9999px',
                      padding: '0.2rem 0.65rem',
                      whiteSpace: 'nowrap',
                      listStyle: 'none',
                    }}
                  >
                    {item.label}
                  </li>
                ))}
              </ul>
            </div>
            <p
              style={{
                margin: 0,
                fontSize: '0.78rem',
                fontWeight: 500,
                color: '#3A3A3A',
                letterSpacing: '0.01em',
              }}
            >
              Local understanding. Global perspective. <span style={{ color: '#E85002', fontWeight: 600 }}>One growth mindset.</span>
            </p>
          </div>
        </div>
      </div>
    </BlurFade>
  )
}
