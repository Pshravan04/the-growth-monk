/**
 * Tactile Web Audio API sound effects engine for The Growth Monks.
 * Synthesizes subtle, low-latency studio micro-SFX for hover, click, scroll, and modal transitions
 * with zero external audio asset dependencies and full mute/unmute control.
 */

const STORAGE_KEY = 'tgm_sfx_enabled'
export const SFX_CHANGED_EVENT = 'tgm:sfx-changed'

let audioCtx = null
let enabled = true
let lastHoverAt = 0
let lastScrollAt = 0
let lastScrollY = 0
let lastHoveredEl = null

try {
  const saved = localStorage.getItem(STORAGE_KEY)
  if (saved === 'false') enabled = false
} catch {
  // Ignore storage access errors
}

function getContext() {
  if (typeof window === 'undefined') return null
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext
    if (!Ctx) return null
    audioCtx = new Ctx()
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {})
  }
  return audioCtx
}

export function isSfxEnabled() {
  return enabled
}

export function setSfxEnabled(next) {
  enabled = Boolean(next)
  try {
    localStorage.setItem(STORAGE_KEY, String(enabled))
  } catch {
    // Ignore storage errors
  }
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(SFX_CHANGED_EVENT, { detail: enabled }))
  }
  if (enabled) {
    getContext()
    playClick()
  }
}

export function toggleSfx() {
  setSfxEnabled(!enabled)
  return enabled
}

function canPlay() {
  if (!enabled || typeof window === 'undefined') return false
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return false
  return true
}

/**
 * Crisp, ultra-light hover tick (~28ms).
 */
export function playHover() {
  if (!canPlay()) return
  const nowMs = performance.now()
  if (nowMs - lastHoverAt < 65) return
  lastHoverAt = nowMs

  const ctx = getContext()
  if (!ctx || ctx.state !== 'running') return

  const t = ctx.currentTime
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()

  osc.type = 'sine'
  osc.frequency.setValueAtTime(640, t)
  osc.frequency.exponentialRampToValueAtTime(920, t + 0.026)

  gain.gain.setValueAtTime(0.0001, t)
  gain.gain.linearRampToValueAtTime(0.026, t + 0.004)
  gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.03)

  osc.connect(gain)
  gain.connect(ctx.destination)
  osc.start(t)
  osc.stop(t + 0.032)
}

/**
 * Satisfying tactile mechanical click (~45ms).
 */
export function playClick() {
  if (!canPlay()) return
  const ctx = getContext()
  if (!ctx) return
  if (ctx.state === 'suspended') {
    ctx.resume().then(() => playClickInternal(ctx)).catch(() => {})
    return
  }
  playClickInternal(ctx)
}

function playClickInternal(ctx) {
  const t = ctx.currentTime

  // Low tactile body
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()
  osc.type = 'triangle'
  osc.frequency.setValueAtTime(210, t)
  osc.frequency.exponentialRampToValueAtTime(75, t + 0.045)

  gain.gain.setValueAtTime(0.0001, t)
  gain.gain.linearRampToValueAtTime(0.065, t + 0.003)
  gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.048)

  osc.connect(gain)
  gain.connect(ctx.destination)
  osc.start(t)
  osc.stop(t + 0.05)

  // Crisp transient snap
  const snap = ctx.createOscillator()
  const snapGain = ctx.createGain()
  snap.type = 'sine'
  snap.frequency.setValueAtTime(1350, t)
  snap.frequency.exponentialRampToValueAtTime(620, t + 0.018)

  snapGain.gain.setValueAtTime(0.0001, t)
  snapGain.gain.linearRampToValueAtTime(0.025, t + 0.002)
  snapGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.02)

  snap.connect(snapGain)
  snapGain.connect(ctx.destination)
  snap.start(t)
  snap.stop(t + 0.022)
}

/**
 * Subtle scroll detent tick every ~200px of scroll travel.
 */
export function playScrollTick() {
  if (!canPlay()) return
  const nowMs = performance.now()
  if (nowMs - lastScrollAt < 140) return
  lastScrollAt = nowMs

  const ctx = getContext()
  if (!ctx || ctx.state !== 'running') return

  const t = ctx.currentTime
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()

  osc.type = 'sine'
  osc.frequency.setValueAtTime(280, t)
  osc.frequency.exponentialRampToValueAtTime(150, t + 0.022)

  gain.gain.setValueAtTime(0.0001, t)
  gain.gain.linearRampToValueAtTime(0.018, t + 0.003)
  gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.024)

  osc.connect(gain)
  gain.connect(ctx.destination)
  osc.start(t)
  osc.stop(t + 0.026)
}

/**
 * Attaches global delegated hover, click, and scroll SFX across the entire document.
 * Returns a cleanup function.
 */
export function attachGlobalSfx() {
  if (typeof window === 'undefined') return () => {}

  const INTERACTIVE_SELECTOR =
    'a, button, summary, [role="button"], .qa summary, .portfolio-card-wrap, .tgm-stair-card, .tgm-arch-card'

  const unlock = () => {
    if (enabled) getContext()
  }

  const onPointerOver = (e) => {
    if (!(e.target instanceof Element)) return
    const target = e.target.closest(INTERACTIVE_SELECTOR)
    if (!target || target === lastHoveredEl) return
    lastHoveredEl = target
    playHover()
  }

  const onPointerOut = (e) => {
    if (!(e.target instanceof Element)) return
    if (lastHoveredEl && !e.relatedTarget?.closest?.(INTERACTIVE_SELECTOR)) {
      lastHoveredEl = null
    }
  }

  const onPointerDown = (e) => {
    unlock()
    if (!(e.target instanceof Element)) return
    const target = e.target.closest(INTERACTIVE_SELECTOR)
    if (target) {
      playClick()
    }
  }

  const onScroll = () => {
    const y = window.scrollY
    if (Math.abs(y - lastScrollY) >= 200) {
      lastScrollY = y
      playScrollTick()
    }
  }

  window.addEventListener('pointerdown', onPointerDown, { passive: true })
  window.addEventListener('keydown', unlock, { passive: true, once: true })
  document.addEventListener('pointerover', onPointerOver, { passive: true })
  document.addEventListener('pointerout', onPointerOut, { passive: true })
  window.addEventListener('scroll', onScroll, { passive: true })

  return () => {
    window.removeEventListener('pointerdown', onPointerDown)
    window.removeEventListener('keydown', unlock)
    document.removeEventListener('pointerover', onPointerOver)
    document.removeEventListener('pointerout', onPointerOut)
    window.removeEventListener('scroll', onScroll)
  }
}
