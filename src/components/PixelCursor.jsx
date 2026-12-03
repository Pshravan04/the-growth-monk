import React, { useEffect, useRef } from 'react'

/**
 * Zero-delay pixel-style custom cursor matching The Growth Monks' #E85002
 * pixel-dot aesthetic. Tracks pointermove 1:1 via translate3d with no lag.
 */
export function PixelCursor() {
  const layerRef = useRef(null)
  const cursorRef = useRef(null)
  const ringRef = useRef(null)

  useEffect(() => {
    const layer = layerRef.current
    if (!layer) return

    const supportsPopover = typeof layer.showPopover === 'function'

    const promoteToTopLayer = () => {
      if (!supportsPopover) return
      try {
        if (layer.matches(':popover-open')) {
          layer.hidePopover()
        }
        layer.showPopover()
      } catch {
        // Ignore if element is disconnected or browser rejects popover state
      }
    }

    promoteToTopLayer()

    const observer = new MutationObserver((mutations) => {
      for (const mutation of mutations) {
        if (
          mutation.type === 'attributes' &&
          mutation.attributeName === 'open' &&
          mutation.target instanceof HTMLDialogElement &&
          mutation.target.hasAttribute('open')
        ) {
          promoteToTopLayer()
          break
        }
      }
    })

    observer.observe(document.body, {
      attributes: true,
      attributeFilter: ['open'],
      subtree: true,
    })

    return () => {
      observer.disconnect()
      if (supportsPopover) {
        try {
          if (layer.matches(':popover-open')) {
            layer.hidePopover()
          }
        } catch {
          // Ignore cleanup errors
        }
      }
    }
  }, [])

  useEffect(() => {
    if (typeof window === 'undefined') return
    if (!window.matchMedia('(pointer: fine)').matches) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const cursor = cursorRef.current
    const ring = ringRef.current
    if (!cursor || !ring) return

    let visible = false
    let hovering = false
    let hiddenForOrbit = false

    const setHoverState = (target) => {
      if (!target || !(target instanceof Element)) return
      const inOrbitCard = !!target.closest('.work-orbit__stage') && !!target.closest('button')
      hiddenForOrbit = inOrbitCard
      hovering = !!target.closest('a, button, summary, input, textarea, select, label, [role="button"]')
    }

    const onMove = (e) => {
      if (!visible) {
        visible = true
        cursor.style.opacity = '1'
        ring.style.opacity = '1'
      }

      setHoverState(e.target)

      if (hiddenForOrbit) {
        cursor.style.opacity = '0'
        ring.style.opacity = '0'
      } else {
        cursor.style.opacity = '1'
        ring.style.opacity = '1'
      }

      // 1:1 instant hardware-accelerated positioning (zero delay)
      const tx = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`
      cursor.style.transform = `${tx} translate(-50%, -50%) scale(${hovering ? 1.35 : 1})`
      ring.style.transform = `${tx} translate(-50%, -50%) scale(${hovering ? 1.55 : 1}) rotate(${hovering ? 45 : 0}deg)`
    }

    const onDown = () => {
      cursor.style.transform = cursor.style.transform.replace(/scale\([^)]+\)/, 'scale(0.8)')
      ring.style.transform = ring.style.transform.replace(/scale\([^)]+\)/, 'scale(0.85)')
    }

    const onLeave = () => {
      visible = false
      cursor.style.opacity = '0'
      ring.style.opacity = '0'
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onDown, { passive: true })
    document.addEventListener('mouseleave', onLeave)

    return () => {
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      document.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  return (
    <div
      ref={layerRef}
      popover="manual"
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        width: '100vw',
        height: '100vh',
        margin: 0,
        padding: 0,
        border: 0,
        background: 'transparent',
        pointerEvents: 'none',
        overflow: 'visible',
        zIndex: 2147483647,
      }}
    >
      {/* Instant 1:1 Pixel Core */}
      <div
        ref={cursorRef}
        aria-hidden="true"
        className="pixel-cursor-core"
        style={{
          position: 'fixed',
          left: 0,
          top: 0,
          width: '8px',
          height: '8px',
          backgroundColor: '#E85002',
          boxShadow: '0 0 0 1.5px #000000, 0 0 10px rgba(232, 80, 2, 0.55)',
          pointerEvents: 'none',
          zIndex: 10000,
          opacity: 0,
          willChange: 'transform',
          transition: 'opacity 0.15s ease',
        }}
      />

      {/* 4-Pixel Corner Reticle */}
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pixel-cursor-reticle"
        style={{
          position: 'fixed',
          left: 0,
          top: 0,
          width: '24px',
          height: '24px',
          pointerEvents: 'none',
          zIndex: 9999,
          opacity: 0,
          willChange: 'transform',
          transition: 'opacity 0.15s ease',
        }}
      >
        <span style={{ position: 'absolute', top: 0, left: 0, width: '4px', height: '4px', backgroundColor: '#E85002' }} />
        <span style={{ position: 'absolute', top: 0, right: 0, width: '4px', height: '4px', backgroundColor: '#E85002' }} />
        <span style={{ position: 'absolute', bottom: 0, left: 0, width: '4px', height: '4px', backgroundColor: '#E85002' }} />
        <span style={{ position: 'absolute', bottom: 0, right: 0, width: '4px', height: '4px', backgroundColor: '#E85002' }} />
      </div>
    </div>
  )
}
