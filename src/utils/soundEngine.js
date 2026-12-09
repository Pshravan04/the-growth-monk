/**
 * Tactile Web Audio API sound effects engine for The Growth Monks.
 * Synthesizes crisp, audible studio micro-SFX for hover, click, and scroll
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

function withRunningContext(fn) {
  if (!enabled || typeof window === 'undefined') return
  const ctx = getContext()
  if (!ctx) return
  if (ctx.state === 'running') {
    fn(ctx)
  } else {
    ctx.resume().then(() => {
      if (enabled && ctx.state === 'running') fn(ctx)
    }).catch(() => {})
  }
}

/**
 * Crisp, audible hover tick (~45ms).
 */
export function playHover() {
  if (!enabled || typeof window === 'undefined') return
  const nowMs = performance.now()
  if (nowMs - lastHoverAt < 55) return
  lastHoverAt = nowMs

  const ctx = getContext()
  if (!ctx || ctx.state !== 'running') return

  const t = ctx.currentTime
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()

  osc.type = 'sine'
  osc.frequency.setValueAtTime(580, t)
  osc.frequency.exponentialRampToValueAtTime(980, t + 0.04)

  gain.gain.setValueAtTime(0.0001, t)
  gain.gain.linearRampToValueAtTime(0.09, t + 0.006)
  gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.048)

  osc.connect(gain)
  gain.connect(ctx.destination)
  osc.start(t)
  osc.stop(t + 0.05)
}

/**
 * Satisfying tactile mechanical click (~65ms).
 */
export function playClick() {
  withRunningContext((ctx) => {
    const t = ctx.currentTime

    // Warm tactile body
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    osc.type = 'triangle'
    osc.frequency.setValueAtTime(240, t)
    osc.frequency.exponentialRampToValueAtTime(70, t + 0.06)

    gain.gain.setValueAtTime(0.0001, t)
    gain.gain.linearRampToValueAtTime(0.18, t + 0.004)
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.065)

    osc.connect(gain)
    gain.connect(ctx.destination)
    osc.start(t)
    osc.stop(t + 0.068)

    // Crisp transient snap
    const snap = ctx.createOscillator()
    const snapGain = ctx.createGain()
    snap.type = 'sine'
    snap.frequency.setValueAtTime(1400, t)
    snap.frequency.exponentialRampToValueAtTime(520, t + 0.025)

    snapGain.gain.setValueAtTime(0.0001, t)
    snapGain.gain.linearRampToValueAtTime(0.08, t + 0.003)
    snapGain.gain.exponentialRampToValueAtTime(0.0001, t + 0.028)

    snap.connect(snapGain)
    snapGain.connect(ctx.destination)
    snap.start(t)
    snap.stop(t + 0.03)
  })
}

/**
 * Subtle, audible scroll detent tick every ~120px of scroll travel.
 */
export function playScrollTick() {
  if (!enabled || typeof window === 'undefined') return
  const nowMs = performance.now()
  if (nowMs - lastScrollAt < 110) return
  lastScrollAt = nowMs

  const ctx = getContext()
  if (!ctx || ctx.state !== 'running') return

  const t = ctx.currentTime
  const osc = ctx.createOscillator()
  const gain = ctx.createGain()

  osc.type = 'sine'
  osc.frequency.setValueAtTime(320, t)
  osc.frequency.exponentialRampToValueAtTime(140, t + 0.032)

  gain.gain.setValueAtTime(0.0001, t)
  gain.gain.linearRampToValueAtTime(0.075, t + 0.005)
  gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.036)

  osc.connect(gain)
  gain.connect(ctx.destination)
  osc.start(t)
  osc.stop(t + 0.04)
}

/**
 * Attaches global delegated hover, click, and scroll SFX across the entire document.
 * Returns a cleanup function.
 */
export function attachGlobalSfx() {
  if (typeof window === 'undefined') return () => {}

  const INTERACTIVE_SELECTOR =
    'a, button, summary, [role="button"], .qa summary, .portfolio-card-wrap, .tgm-stair-card, .tgm-arch-card, .card'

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
    if (Math.abs(y - lastScrollY) >= 120) {
      lastScrollY = y
      playScrollTick()
    }
  }

  window.addEventListener('pointerdown', onPointerDown, { passive: true, capture: true })
  window.addEventListener('touchstart', unlock, { passive: true })
  window.addEventListener('keydown', unlock, { passive: true })
  document.addEventListener('pointerover', onPointerOver, { passive: true })
  document.addEventListener('pointerout', onPointerOut, { passive: true })
  window.addEventListener('scroll', onScroll, { passive: true })

  return () => {
    window.removeEventListener('pointerdown', onPointerDown, { capture: true })
    window.removeEventListener('touchstart', unlock)
    window.removeEventListener('keydown', unlock)
    document.removeEventListener('pointerover', onPointerOver)
    document.removeEventListener('pointerout', onPointerOut)
    window.removeEventListener('scroll', onScroll)
  }
}
