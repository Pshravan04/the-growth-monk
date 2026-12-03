import React, { useEffect, useState } from 'react'

const BRAND_TEXT = 'THE GROWTH MONKS'

/**
 * Editorial Split-Text Intro Loader:
 * 1) Animates "THE GROWTH MONKS" letter-by-letter on a #000000 stage
 * 2) Slices a glowing Branding Orange (#E85002) line across the middle
 * 3) Splits the top & bottom halves apart while revealing the website through a smooth blur-to-sharp transition
 */
export function IntroLoader({ onComplete }) {
  const [phase, setPhase] = useState(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return 'done'
    }
    return 'enter'
  })
  const [percent, setPercent] = useState(0)

  useEffect(() => {
    if (phase === 'done') {
      onComplete?.()
      return
    }

    const start = performance.now()
    const duration = 1150
    let rafId

    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration)
      const eased = 1 - Math.pow(1 - t, 3)
      setPercent(Math.round(eased * 100))
      if (t < 1) {
        rafId = requestAnimationFrame(tick)
      } else {
        setPhase('cut')
      }
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [])

  useEffect(() => {
    if (phase === 'cut') {
      const t1 = setTimeout(() => setPhase('split'), 420)
      return () => clearTimeout(t1)
    }
    if (phase === 'split') {
      const t2 = setTimeout(() => {
        setPhase('done')
        onComplete?.()
      }, 950)
      return () => clearTimeout(t2)
    }
  }, [phase, onComplete])

  if (phase === 'done') return null

  const isCut = phase === 'cut' || phase === 'split'
  const isSplit = phase === 'split'

  const renderWordmark = (half) => (
    <div
      style={{
        fontSize: 'clamp(1.75rem, 6.2vw, 5.2rem)',
        fontWeight: 700,
        letterSpacing: '-0.04em',
        lineHeight: 1,
        textTransform: 'uppercase',
        whiteSpace: 'nowrap',
        userSelect: 'none',
        clipPath: half === 'top' ? 'inset(0 0 50% 0)' : 'inset(50% 0 0 0)',
        color: '#F9F9F9',
      }}
    >
      {BRAND_TEXT.split('').map((ch, idx) => {
        const isOrange = idx >= 4 && idx <= 9 // "GROWTH" highlighted in Branding Orange
        return (
          <span
            key={idx}
            style={{
              display: 'inline-block',
              color: isOrange ? '#E85002' : '#F9F9F9',
              opacity: percent > (idx / BRAND_TEXT.length) * 85 ? 1 : 0,
              filter: percent > (idx / BRAND_TEXT.length) * 85 ? 'blur(0px)' : 'blur(8px)',
              transform:
                percent > (idx / BRAND_TEXT.length) * 85
                  ? 'translateY(0)'
                  : 'translateY(14px)',
              transition:
                'opacity 0.38s cubic-bezier(0.16, 1, 0.3, 1), filter 0.38s ease, transform 0.42s cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            {ch === ' ' ? '\u00A0' : ch}
          </span>
        )
      })}
    </div>
  )

  return (
    <div
      role="status"
      aria-label="Loading The Growth Monks"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        pointerEvents: isSplit ? 'none' : 'auto',
        overflow: 'hidden',
        // Blur veil over the website that clears smoothly as the halves split apart
        backdropFilter: isSplit ? 'blur(0px)' : 'blur(20px)',
        WebkitBackdropFilter: isSplit ? 'blur(0px)' : 'blur(20px)',
        transition: 'backdrop-filter 0.9s cubic-bezier(0.16, 1, 0.3, 1)',
      }}
    >
      {/* Top Half Shutter + Top Half of Wordmark */}
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '50%',
          backgroundColor: '#000000',
          borderBottom: isCut ? '1.5px solid #E85002' : '1.5px solid transparent',
          boxShadow: isCut ? '0 0 24px rgba(232, 80, 2, 0.65)' : 'none',
          transform: isSplit ? 'translateY(-104%)' : 'translateY(0)',
          transition:
            'transform 0.9s cubic-bezier(0.77, 0, 0.175, 1), border-color 0.25s ease, box-shadow 0.25s ease',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: '50%',
            transform: 'translate(-50%, 50%)',
          }}
        >
          {renderWordmark('top')}
        </div>
      </div>

      {/* Bottom Half Shutter + Bottom Half of Wordmark */}
      <div
        style={{
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          height: '50%',
          backgroundColor: '#000000',
          borderTop: isCut ? '1.5px solid #E85002' : '1.5px solid transparent',
          boxShadow: isCut ? '0 0 24px rgba(232, 80, 2, 0.65)' : 'none',
          transform: isSplit ? 'translateY(104%)' : 'translateY(0)',
          transition:
            'transform 0.9s cubic-bezier(0.77, 0, 0.175, 1), border-color 0.25s ease, box-shadow 0.25s ease',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: '50%',
            transform: 'translate(-50%, -50%)',
          }}
        >
          {renderWordmark('bottom')}
        </div>

        {/* Sub-label & live percentage below the wordmark */}
        <div
          style={{
            position: 'absolute',
            top: 'clamp(3.2rem, 7vw, 5.5rem)',
            left: '50%',
            transform: 'translateX(-50%)',
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            fontSize: '0.72rem',
            fontFamily: 'monospace',
            letterSpacing: '0.16em',
            textTransform: 'uppercase',
            color: '#A7A7A7',
            opacity: isSplit ? 0 : 1,
            transition: 'opacity 0.25s ease',
            whiteSpace: 'nowrap',
          }}
        >
          <span>VIRAR &middot; MUMBAI &middot; INDIA</span>
          <span style={{ color: '#E85002', fontWeight: 700 }}>
            {String(percent).padStart(2, '0')}%
          </span>
        </div>
      </div>

      {/* Center Laser Cut Line */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          height: '2px',
          width: isCut ? '100%' : '0%',
          transform: 'translate(-50%, -50%)',
          background:
            'linear-gradient(90deg, transparent 0%, #E85002 20%, #F9F9F9 50%, #E85002 80%, transparent 100%)',
          opacity: isSplit ? 0 : 1,
          transition: 'width 0.38s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.25s ease',
          pointerEvents: 'none',
        }}
      />

      {/* Skip Intro Button */}
      {!isSplit && (
        <button
          type="button"
          onClick={() => setPhase('split')}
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
