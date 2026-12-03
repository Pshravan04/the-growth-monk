import React, { useEffect, useState } from 'react'

const BRAND_TEXT = 'THE GROWTH MONKS'

/**
 * Editorial Split-Text Intro Loader:
 * 1) Letters of "THE GROWTH MONKS" flip in one-by-one with 3D rotateX + blur animation
 * 2) Glowing Branding Orange (#E85002) cut line slices across the middle
 * 3) Top & bottom halves split apart while the website clears from blur(20px) to blur(0px)
 */
export function IntroLoader({ onComplete }) {
  const [phase, setPhase] = useState(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return 'done'
    }
    return 'typing'
  })
  const [revealedCount, setRevealedCount] = useState(0)
  const [percent, setPercent] = useState(0)

  // Stage 1: Reveal letters one-by-one with 3D blur-flip + 0 -> 100% counter
  useEffect(() => {
    if (phase !== 'typing') return

    const total = BRAND_TEXT.length
    const letterIntervalMs = 75
    let count = 0

    const id = setInterval(() => {
      count += 1
      setRevealedCount(count)
      setPercent(Math.round((count / total) * 100))

      if (count >= total) {
        clearInterval(id)
        // Pause briefly so the full flipped wordmark is clearly read before cutting
        setTimeout(() => setPhase('cut'), 380)
      }
    }, letterIntervalMs)

    return () => clearInterval(id)
  }, [phase])

  // Stage 2 -> Stage 3: Laser cut -> Split halves apart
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
        perspective: '900px',
        clipPath: half === 'top' ? 'inset(0 0 50% 0)' : 'inset(50% 0 0 0)',
      }}
    >
      {BRAND_TEXT.split('').map((ch, idx) => {
        const isOrange = idx >= 4 && idx <= 9 // "GROWTH"
        const isVisible = idx < revealedCount
        return (
          <span
            key={idx}
            style={{
              display: 'inline-block',
              color: isOrange ? '#E85002' : '#F9F9F9',
              transformOrigin: '50% 60%',
              backfaceVisibility: 'hidden',
              opacity: isVisible ? 1 : 0,
              filter: isVisible ? 'blur(0px)' : 'blur(10px)',
              transform: isVisible
                ? 'rotateX(0deg) translateY(0)'
                : 'rotateX(-90deg) translateY(0.3em)',
              transition:
                'opacity 0.42s cubic-bezier(0.16, 1, 0.3, 1), filter 0.42s cubic-bezier(0.16, 1, 0.3, 1), transform 0.52s cubic-bezier(0.16, 1, 0.3, 1)',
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
