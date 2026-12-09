import React, { useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ArrowLeft, ArrowRight, CheckCircle2, X } from 'lucide-react'
import { SeamDivider } from '@/components/SeamDivider'
import { FooterWordmarkParticles } from '@/components/FooterWordmarkParticles'
import { SoundToggle } from '@/components/SoundToggle'
import { BRAND_INFO } from '@/data/growthMonksData'
import { PORTFOLIO_CATEGORIES } from '@/data/portfolioData'

gsap.registerPlugin(ScrollTrigger)

/**
 * 01. Custom Cinematic Loader using The Growth Monks logo.
 */
function CinematicBrandLoader({ category }) {
  const [done, setDone] = useState(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return true
    }
    return false
  })
  const rootRef = useRef(null)
  const topCurtainRef = useRef(null)
  const bottomCurtainRef = useRef(null)
  const centerRef = useRef(null)
  const lineRef = useRef(null)

  useLayoutEffect(() => {
    if (typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDone(true)
      return
    }
    setDone(false)

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ onComplete: () => setDone(true) })
      tl.fromTo(
        centerRef.current,
        { opacity: 0, y: 12, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, duration: 0.38, ease: 'power3.out' }
      )
        .fromTo(
          lineRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.32, ease: 'power2.inOut' },
          '-=0.1'
        )
        .to(centerRef.current, { opacity: 0, scale: 0.96, duration: 0.2, ease: 'power2.in' }, '+=0.1')
        .to(lineRef.current, { opacity: 0, duration: 0.16 }, '<')
        .to(topCurtainRef.current, { yPercent: -102, duration: 0.5, ease: 'power4.inOut' }, '-=0.05')
        .to(bottomCurtainRef.current, { yPercent: 102, duration: 0.5, ease: 'power4.inOut' }, '<')
    }, rootRef)

    return () => ctx.revert()
  }, [category.id])

  if (done) return null

  return (
    <div
      ref={rootRef}
      role="status"
      aria-label={`Loading ${category.title}`}
      style={{ position: 'fixed', inset: 0, zIndex: 9998, overflow: 'hidden', pointerEvents: 'auto' }}
    >
      <div
        ref={topCurtainRef}
        style={{
          position: 'absolute',
          inset: '0 0 50% 0',
          background: '#000000',
          borderBottom: '1px solid rgba(232, 80, 2, 0.35)',
        }}
      />
      <div
        ref={bottomCurtainRef}
        style={{
          position: 'absolute',
          inset: '50% 0 0 0',
          background: '#000000',
          borderTop: '1px solid rgba(232, 80, 2, 0.35)',
        }}
      />
      <div
        ref={lineRef}
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '50%',
          left: 0,
          right: 0,
          height: '2px',
          transformOrigin: 'center center',
          background:
            'linear-gradient(90deg, transparent 0%, #E85002 25%, #F9F9F9 50%, #E85002 75%, transparent 100%)',
        }}
      />
      <div
        ref={centerRef}
        style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '0.75rem',
        }}
      >
        <img
          src="/images/tgm-logo-white.png"
          alt="The Growth Monks"
          style={{ height: '28px', width: 'auto', objectFit: 'contain' }}
        />
        <span
          style={{
            fontSize: '0.7rem',
            fontFamily: 'monospace',
            letterSpacing: '0.2em',
            color: '#E85002',
            textTransform: 'uppercase',
          }}
        >
          {category.num} &middot; {category.title}
        </span>
      </div>
    </div>
  )
}

/**
 * Radial Semi-Circular Arch Showcase with Smooth Infinite Loop + Mouse Interactive Physics
 */
function RadialArchShowcase({ category, onInspectProject, onOpenEnquiry }) {
  const [hoveredArchItem, setHoveredArchItem] = useState(null)
  const stageRef = useRef(null)
  const cardRefs = useRef([])
  const hoveredIdxRef = useRef(-1)
  const mouseRef = useRef({ x: 0, y: 0, active: false, nx: 0, ny: 0 })

  // Build 10 arch cards for a full seamless loop around the semi-circle
  const basePool = [
    ...(category.projects || []),
    ...(category.archiveFrames || []).map((f, i) => ({
      id: f.id,
      num: `A${i + 1}`,
      title: f.title,
      client: category.title,
      industry: f.category,
      image: f.image,
      summary: `${f.title} — ${f.category}.`,
      challenge: 'Standing out in crowded feeds with clear, performance-led creative.',
      solution: 'Crafted bespoke visual & strategic assets aligned to business KPIs.',
      deliverables: [category.title, f.category],
    })),
    ...(category.projects || []).slice(0, 2),
  ].slice(0, 10)

  useEffect(() => {
    const stage = stageRef.current
    if (!stage) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let rafId
    let phase = 0
    let currentSpeed = 0.075
    const smoothMouse = { x: 0, y: 0, nx: 0, ny: 0, blend: 0 }
    const count = basePool.length
    const totalSpan = 190
    const cardStates = Array.from({ length: count }, () => ({
      hover: 0,
      pushX: 0,
      pushY: 0,
      proxScale: 0,
    }))

    const tick = () => {
      const stageRect = stage.getBoundingClientRect()
      const rx = Math.min(600, Math.max(400, stageRect.width * 0.43))
      const ry = Math.min(440, Math.max(310, stageRect.width * 0.32))

      // Smoothly lerp pointer state so entering/leaving the stage never snaps
      const targetBlend = mouseRef.current.active ? 1 : 0
      smoothMouse.blend += (targetBlend - smoothMouse.blend) * 0.08
      if (mouseRef.current.active) {
        smoothMouse.x += (mouseRef.current.x - smoothMouse.x) * 0.12
        smoothMouse.y += (mouseRef.current.y - smoothMouse.y) * 0.12
        smoothMouse.nx += (mouseRef.current.nx - smoothMouse.nx) * 0.08
        smoothMouse.ny += (mouseRef.current.ny - smoothMouse.ny) * 0.08
      } else {
        smoothMouse.nx += (0 - smoothMouse.nx) * 0.06
        smoothMouse.ny += (0 - smoothMouse.ny) * 0.06
      }

      // Smoothly lerp orbit speed so hovering slows down gradually without braking jerk
      if (!reduced) {
        const isHoveringCard = hoveredIdxRef.current !== -1
        const steer = smoothMouse.nx * 0.04 * smoothMouse.blend
        const targetSpeed = isHoveringCard ? 0.012 : 0.075 + steer
        currentSpeed += (targetSpeed - currentSpeed) * 0.07
        phase = (phase + currentSpeed + totalSpan) % totalSpan
      }

      for (let i = 0; i < count; i++) {
        const el = cardRefs.current[i]
        if (!el) continue
        const st = cardStates[i]

        const rawDeg = ((i / count) * totalSpan + phase) % totalSpan
        const angleDeg = rawDeg - totalSpan / 2
        const rad = (angleDeg * Math.PI) / 180

        const edgeRatio = Math.abs(angleDeg) / (totalSpan / 2)
        const opacity = edgeRatio > 0.8 ? Math.max(0, 1 - (edgeRatio - 0.8) / 0.2) : 1

        let x = Math.sin(rad) * rx + smoothMouse.nx * 14 * smoothMouse.blend
        let y = (1 - Math.cos(rad)) * ry + smoothMouse.ny * 10 * smoothMouse.blend
        const baseRot = angleDeg * 0.62

        // Smoothly lerp hover state [0..1]
        const isThisHovered = hoveredIdxRef.current === i
        st.hover += ((isThisHovered ? 1 : 0) - st.hover) * 0.12

        // Smoothly lerp magnetic cursor proximity push
        let targetPushX = 0
        let targetPushY = 0
        let targetProxScale = 0
        if (!isThisHovered && smoothMouse.blend > 0.02 && !reduced) {
          const cardCenterX = stageRect.width / 2 + x
          const cardCenterY = 60 + y + 84
          const dx = cardCenterX - smoothMouse.x
          const dy = cardCenterY - smoothMouse.y
          const dist = Math.hypot(dx, dy)
          if (dist < 190 && dist > 1) {
            const factor = ((190 - dist) / 190) * smoothMouse.blend
            targetPushX = (dx / dist) * factor * 14
            targetPushY = (dy / dist) * factor * 14
            targetProxScale = factor * 0.06
          }
        }

        st.pushX += (targetPushX - st.pushX) * 0.1
        st.pushY += (targetPushY - st.pushY) * 0.1
        st.proxScale += (targetProxScale - st.proxScale) * 0.1

        x += st.pushX
        y += st.pushY - st.hover * 16
        const rot = baseRot * (1 - st.hover)
        const scale = 1 + st.proxScale + st.hover * 0.16

        el.style.opacity = opacity.toFixed(3)
        el.style.zIndex = st.hover > 0.15 ? '20' : String(Math.round(10 - Math.abs(angleDeg) * 0.05))
        el.style.transform = `translate3d(calc(-50% + ${x.toFixed(2)}px), ${y.toFixed(2)}px, 0) rotate(${rot.toFixed(2)}deg) scale(${scale.toFixed(3)})`
      }

      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [basePool.length, category.id])

  const handlePointerMove = (e) => {
    const stage = stageRef.current
    if (!stage) return
    const rect = stage.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    mouseRef.current = {
      x,
      y,
      active: true,
      nx: (x / rect.width - 0.5) * 2,
      ny: (y / rect.height - 0.5) * 2,
    }
  }

  const handlePointerLeave = () => {
    mouseRef.current.active = false
    hoveredIdxRef.current = -1
    setHoveredArchItem(null)
  }

  return (
    <section
      style={{
        position: 'relative',
        background: '#F9F9F9',
        color: '#111111',
        overflow: 'hidden',
        paddingBlock: 'clamp(4rem, 7vw, 6.5rem)',
      }}
    >
      {/* Subtle Architectural Vertical Gridlines */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          pointerEvents: 'none',
          maxWidth: '1720px',
          marginInline: 'auto',
        }}
      >
        {[0, 1, 2, 3].map((col) => (
          <div key={col} style={{ borderRight: '1px solid rgba(0,0,0,0.05)', height: '100%' }} />
        ))}
      </div>

      <div className="shell" style={{ position: 'relative', zIndex: 1 }}>
        {/* Top-left & Top-right Micro Editorial Captions */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            gap: '2rem',
            flexWrap: 'wrap',
            marginBottom: 'clamp(2rem, 4vw, 3rem)',
          }}
        >
          <p
            style={{
              maxWidth: '34ch',
              fontSize: '0.72rem',
              lineHeight: 1.55,
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              color: '#525252',
              fontWeight: 500,
            }}
          >
            ENGAGING IN PERFORMANCE EXPERIMENTS AND CRAFTING VISUALS THAT MOVE REAL BUSINESS METRICS.
          </p>
          <p
            style={{
              maxWidth: '34ch',
              fontSize: '0.72rem',
              lineHeight: 1.55,
              textTransform: 'uppercase',
              letterSpacing: '0.06em',
              color: '#525252',
              fontWeight: 500,
              textAlign: 'right',
            }}
          >
            AN EXPERTLY CURATED ARCHIVE OF {category.title.toUpperCase()} CAMPAIGNS &amp; CREATIVE SYSTEMS.
          </p>
        </div>

        {/* Desktop Semi-Circular 180° Arch + Centered Headline */}
        <div
          ref={stageRef}
          className="tgm-arch-stage"
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
        >
          <div className="tgm-arch-ring">
            {basePool.map((item, idx) => (
              <button
                key={`${item.id}-${idx}`}
                ref={(el) => {
                  cardRefs.current[idx] = el
                }}
                type="button"
                onClick={() => onInspectProject(item)}
                onMouseEnter={() => {
                  hoveredIdxRef.current = idx
                  setHoveredArchItem(item)
                }}
                onMouseLeave={() => {
                  if (hoveredIdxRef.current === idx) {
                    hoveredIdxRef.current = -1
                    setHoveredArchItem(null)
                  }
                }}
                className="tgm-arch-card"
                title={item.title}
              >
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
              </button>
            ))}
          </div>

          {/* Centered Statement Inside the Arch */}
          <div className="tgm-arch-center">
            <span
              style={{
                fontSize: '0.68rem',
                fontFamily: 'monospace',
                letterSpacing: '0.14em',
                textTransform: 'uppercase',
                color: '#E85002',
                fontWeight: 700,
                marginBottom: '0.45rem',
                minHeight: '1.1rem',
              }}
            >
              {hoveredArchItem ? `${hoveredArchItem.num} · ${hoveredArchItem.industry}` : `${category.num} · ${category.title} Archive`}
            </span>
            <h2
              style={{
                fontSize: 'clamp(2.4rem, 5.5vw, 4.6rem)',
                fontWeight: 800,
                letterSpacing: '-0.04em',
                lineHeight: 0.94,
                textTransform: 'uppercase',
                color: '#111111',
              }}
            >
              SHOWCASE<span style={{ color: '#E85002' }}>.</span>
            </h2>
            <p
              style={{
                marginTop: '0.85rem',
                maxWidth: '40ch',
                fontSize: '0.78rem',
                lineHeight: 1.55,
                textTransform: 'uppercase',
                letterSpacing: '0.05em',
                color: '#525252',
                fontWeight: 500,
              }}
            >
              {hoveredArchItem
                ? hoveredArchItem.title
                : `Where strategy takes shape. Hover or click any frame along the arch to inspect ${category.title}.`}
            </p>
            <button
              type="button"
              onClick={() => onOpenEnquiry?.(`Portfolio · ${category.title}`)}
              style={{
                marginTop: '1.25rem',
                borderRadius: '0.35rem',
                background: '#111111',
                color: '#F9F9F9',
                padding: '0.75rem 1.4rem',
                fontSize: '0.76rem',
                fontWeight: 700,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
                border: 0,
                cursor: 'pointer',
              }}
            >
              Contact Us
            </button>
          </div>
        </div>

        {/* Mobile Tilted Interactive Arch Strip (hidden on desktop >= 1024px) */}
        <div className="tgm-arch-mobile">
          {basePool.slice(0, 6).map((item, idx) => (
            <button
              key={`mob-${item.id}-${idx}`}
              type="button"
              onClick={() => onInspectProject(item)}
              className="tgm-arch-mobile-card"
              style={{
                transform: `rotate(${idx % 2 === 0 ? '-2.2deg' : '2.2deg'})`,
              }}
            >
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
              <span
                style={{
                  position: 'absolute',
                  left: '0.55rem',
                  right: '0.55rem',
                  bottom: '0.55rem',
                  padding: '0.32rem 0.5rem',
                  borderRadius: '0.45rem',
                  background: 'rgba(0,0,0,0.78)',
                  color: '#F9F9F9',
                  fontSize: '0.68rem',
                  fontWeight: 600,
                  textAlign: 'left',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {item.title}
              </span>
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}

export function PortfolioCategoryPage({
  categoryId,
  onSelectCategory,
  onBackToPortfolio,
  onOpenEnquiry,
}) {
  const category =
    PORTFOLIO_CATEGORIES.find((c) => c.id === categoryId) || PORTFOLIO_CATEGORIES[0]

  const [activeStepIdx, setActiveStepIdx] = useState(0)
  const [stepPaused, setStepPaused] = useState(false)
  const [hoveredCaseIdx, setHoveredCaseIdx] = useState(0)
  const [selectedProject, setSelectedProject] = useState(null)

  const pageRef = useRef(null)
  const dialogRef = useRef(null)
  const previewCardRef = useRef(null)

  useEffect(() => {
    setActiveStepIdx(0)
    setStepPaused(false)
    setHoveredCaseIdx(0)
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [category.id])

  // Gentle auto-advance on Strategy-First Process (pauses on hover/click)
  useEffect(() => {
    if (stepPaused) return
    const total = category.craftSteps?.length || 0
    if (total <= 1) return
    const id = setInterval(() => {
      setActiveStepIdx((prev) => (prev + 1) % total)
    }, 4200)
    return () => clearInterval(id)
  }, [stepPaused, category.craftSteps])

  // GSAP + ScrollTrigger animations matching the reference's crisp staggered motion
  useLayoutEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const ctx = gsap.context(() => {
      gsap.from('.tgm-ref-hero-in', {
        y: 26,
        opacity: 0,
        duration: 0.72,
        stagger: 0.08,
        ease: 'power3.out',
        delay: 0.75,
      })

      gsap.from('.tgm-stair-card', {
        y: 34,
        scale: 0.9,
        opacity: 0,
        duration: 0.68,
        stagger: 0.09,
        ease: 'power3.out',
        delay: 0.85,
      })

      // Subtle continuous breathing loop on the hero staircase cards
      gsap.to('.tgm-stair-card', {
        y: (idx) => (idx % 2 === 0 ? -5 : 5),
        duration: 2.6,
        stagger: { each: 0.22, from: 'start' },
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: 1.5,
      })

      gsap.utils.toArray('.tgm-reveal-up').forEach((el) => {
        gsap.from(el, {
          y: 22,
          opacity: 0,
          duration: 0.65,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 86%',
            once: true,
          },
        })
      })
    }, pageRef)

    return () => ctx.revert()
  }, [category.id])

  const openProject = (project) => {
    setSelectedProject(project)
    dialogRef.current?.showModal()
  }

  const closeProject = () => {
    dialogRef.current?.close()
    setSelectedProject(null)
  }

  const staircaseItems = [
    ...(category.projects || []),
    ...(category.archiveFrames || []).slice(0, 1).map((f) => ({
      id: f.id,
      num: '05',
      title: f.title,
      client: category.title,
      industry: f.category,
      image: f.image,
      summary: `${f.title} — ${f.category}.`,
      challenge: 'Standing out in crowded feeds with clear, performance-led creative.',
      solution: 'Crafted bespoke visual & strategic assets aligned to business KPIs.',
      deliverables: [category.title, f.category],
    })),
  ].slice(0, 5)

  const activeStep = category.craftSteps?.[activeStepIdx] || category.craftSteps?.[0]

  // Split headline into 3 punchy stacked lines for the reference's giant condensed look
  const headlineWords = category.title.toUpperCase().split(' ')

  return (
    <>
      <CinematicBrandLoader category={category} />

      <div ref={pageRef} style={{ minHeight: '100svh', background: '#0B0B0B', color: '#F9F9F9', overflowX: 'clip' }}>
        {/* 01. Top Announcement Strip */}
        <div
          style={{
            background: '#000000',
            color: '#F9F9F9',
            textAlign: 'center',
            paddingBlock: '0.42rem',
            fontSize: '0.68rem',
            fontFamily: 'monospace',
            letterSpacing: '0.14em',
            textTransform: 'uppercase',
            borderBottom: '1px solid #1C1C1C',
          }}
        >
          THE GROWTH MONKS &middot; MUMBAI &middot; PAN-INDIA &middot; GLOBAL
        </div>

        {/* 02. Clean White Architectural Header (Mobile-Compact + Desktop Editorial) */}
        <header
          style={{
            position: 'sticky',
            top: 0,
            zIndex: 60,
            background: '#FFFFFF',
            color: '#111111',
            borderBottom: '1px solid rgba(0,0,0,0.08)',
          }}
        >
          <div className="shell tgm-cat-header-inner">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexShrink: 0 }}>
              <button
                type="button"
                onClick={onBackToPortfolio}
                aria-label="Back to Portfolio"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.35rem',
                  borderRadius: '9999px',
                  border: '1px solid rgba(0,0,0,0.14)',
                  background: '#F9F9F9',
                  color: '#111111',
                  padding: '0.36rem 0.78rem',
                  fontSize: '0.74rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                <ArrowLeft className="w-3.5 h-3.5 text-[#E85002]" />
                <span>Back</span>
              </button>
              <img
                src="/images/tgm-logo.png"
                alt="The Growth Monks"
                style={{ height: '22px', width: 'auto', objectFit: 'contain' }}
              />
            </div>

            <nav aria-label="Portfolio categories" className="tgm-cat-nav">
              {PORTFOLIO_CATEGORIES.map((cat) => {
                const active = cat.id === category.id
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => onSelectCategory(cat.id)}
                    style={{
                      flexShrink: 0,
                      borderRadius: '9999px',
                      padding: '0.36rem 0.8rem',
                      fontSize: '0.72rem',
                      fontWeight: 600,
                      textTransform: 'uppercase',
                      letterSpacing: '0.04em',
                      cursor: 'pointer',
                      border: active ? '1px solid #E85002' : '1px solid transparent',
                      background: active ? '#E85002' : 'transparent',
                      color: active ? '#FFFFFF' : '#525252',
                      transition: 'all 0.2s ease',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {cat.title}
                  </button>
                )
              })}
            </nav>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexShrink: 0 }}>
              <SoundToggle light />
              <span className="tgm-cat-header-tag">
                PERFORMANCE-FIRST PARTNER
              </span>
            </div>
          </div>
        </header>

        {/* ── 03. Dark Editorial Grid Hero with Cascading Diagonal Photo Staircase ── */}
        <section
          style={{
            position: 'relative',
            background: '#0D0D0D',
            color: '#F9F9F9',
            overflow: 'hidden',
          }}
        >
          {/* Subtle Architectural Vertical Gridlines */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              pointerEvents: 'none',
              maxWidth: '1720px',
              marginInline: 'auto',
            }}
          >
            {[0, 1, 2, 3].map((col) => (
              <div key={col} style={{ borderRight: '1px solid rgba(255,255,255,0.05)', height: '100%' }} />
            ))}
          </div>

          <div
            className="shell"
            style={{
              position: 'relative',
              zIndex: 1,
              paddingTop: 'clamp(2.5rem, 5vw, 4.25rem)',
              paddingBottom: 'clamp(2rem, 4vw, 3rem)',
            }}
          >
            <div className="tgm-ref-hero-grid">
              {/* LEFT: Giant Stacked Display Headline + Metadata */}
              <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '2.5rem' }}>
                <div>
                  <span
                    className="tgm-ref-hero-in"
                    style={{
                      display: 'inline-block',
                      fontSize: '0.72rem',
                      fontFamily: 'monospace',
                      letterSpacing: '0.12em',
                      textTransform: 'uppercase',
                      color: '#E85002',
                    }}
                  >
                    PORTFOLIO ARCHIVE &middot; {category.num}
                  </span>

                  <h1
                    className="tgm-ref-hero-in"
                    style={{
                      marginTop: '1rem',
                      fontSize: 'clamp(3.1rem, 7vw, 6.2rem)',
                      fontWeight: 800,
                      letterSpacing: '-0.045em',
                      lineHeight: 0.9,
                      textTransform: 'uppercase',
                      color: '#F9F9F9',
                    }}
                  >
                    {headlineWords.map((w, i) => (
                      <span key={i} style={{ display: 'block' }}>
                        {w}
                      </span>
                    ))}
                    <span style={{ display: 'block', color: '#E85002' }}>PORTFOLIO.</span>
                  </h1>

                  <div
                    className="tgm-ref-hero-in"
                    style={{
                      marginTop: '1.75rem',
                      paddingLeft: 'clamp(0rem, 4vw, 3.5rem)',
                      display: 'grid',
                      gap: '0.25rem',
                      fontSize: '0.72rem',
                      fontFamily: 'monospace',
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      color: '#8E8E8E',
                    }}
                  >
                    <span>5.5+ YEARS OF BUILDING GROWTH</span>
                    <span>MUMBAI &middot; PAN-INDIA &middot; GLOBAL</span>
                    <span style={{ color: '#E85002' }}>EXPLORE WORK &darr;</span>
                  </div>
                </div>

                <p
                  className="tgm-ref-hero-in"
                  style={{
                    maxWidth: '40ch',
                    fontSize: '0.75rem',
                    lineHeight: 1.6,
                    textTransform: 'uppercase',
                    letterSpacing: '0.05em',
                    color: '#A7A7A7',
                  }}
                >
                  {category.heroSubcopy}
                </p>
              </div>

              {/* RIGHT: Subcopy + Cascading Diagonal Staircase + Metrics + Bottom Action Strip */}
              <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '2rem' }}>
                <p
                  className="tgm-ref-hero-in"
                  style={{
                    maxWidth: '44ch',
                    fontSize: '0.76rem',
                    lineHeight: 1.6,
                    textTransform: 'uppercase',
                    letterSpacing: '0.06em',
                    color: '#D4D4D4',
                  }}
                >
                  {category.heroHeadline}
                </p>

                {/* Staircase + Left Metrics Stack */}
                <div className="tgm-stair-wrap">
                  <div className="tgm-stair-metrics tgm-ref-hero-in">
                    <div>
                      <div style={{ fontSize: '1.35rem', fontWeight: 700, color: '#F9F9F9' }}>5.5+</div>
                      <div style={{ fontSize: '0.68rem', color: '#8A8A8A', letterSpacing: '0.08em' }}>
                        YEARS BUILDING GROWTH
                      </div>
                    </div>
                    <div>
                      <div style={{ fontSize: '1.35rem', fontWeight: 700, color: '#F9F9F9' }}>100%</div>
                      <div style={{ fontSize: '0.68rem', color: '#8A8A8A', letterSpacing: '0.08em' }}>
                        CLIENT-OWNED ASSETS
                      </div>
                    </div>
                    <div>
                      <div style={{ fontSize: '1.35rem', fontWeight: 700, color: '#E85002' }}>05</div>
                      <div style={{ fontSize: '0.68rem', color: '#8A8A8A', letterSpacing: '0.08em' }}>
                        CONNECTED CAPABILITIES
                      </div>
                    </div>
                  </div>

                  {/* Diagonal Cascading Staircase of 5 Project Images */}
                  <div className="tgm-staircase">
                    {staircaseItems.map((item, idx) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => openProject(item)}
                        className={`tgm-stair-card tgm-stair-card--${idx}`}
                        title={item.title}
                      >
                        <span className="tgm-stair-inner" style={{ display: 'block', width: '100%', height: '100%' }}>
                          <img
                            src={item.image}
                            alt={item.title}
                            style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                          />
                        </span>
                        <span
                          aria-hidden="true"
                          style={{
                            position: 'absolute',
                            bottom: '0.35rem',
                            right: '0.4rem',
                            padding: '0.1rem 0.35rem',
                            borderRadius: '0.25rem',
                            background: 'rgba(0,0,0,0.72)',
                            fontSize: '0.6rem',
                            fontFamily: 'monospace',
                            color: '#E85002',
                            fontWeight: 700,
                          }}
                        >
                          {item.num}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Bottom Architectural Action Bar (Responsive on Mobile + Desktop) */}
                <div className="tgm-ref-hero-in tgm-hero-actionbar">
                  <button
                    type="button"
                    onClick={() => onOpenEnquiry?.(`Portfolio · ${category.title}`)}
                    className="tgm-hero-actionbar-cta"
                  >
                    Start a Project
                  </button>
                  {PORTFOLIO_CATEGORIES.map((cat) => {
                    const isActive = cat.id === category.id
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => onSelectCategory(cat.id)}
                        title={cat.title}
                        style={{
                          background: isActive ? '#E85002' : '#141414',
                          color: '#F9F9F9',
                          border: 0,
                          borderLeft: '1px solid #262626',
                          paddingBlock: '0.85rem',
                          fontSize: '0.74rem',
                          fontFamily: 'monospace',
                          fontWeight: 700,
                          cursor: 'pointer',
                        }}
                      >
                        {cat.num}
                      </button>
                    )
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>

        <SeamDivider from="#0D0D0D" to="#F9F9F9" height={104} />

        {/* ── 04. Light #F9F9F9 Radial Semi-Circular Arch Showcase ("SHOWCASE.") ── */}
        <RadialArchShowcase
          category={category}
          onInspectProject={openProject}
          onOpenEnquiry={onOpenEnquiry}
        />

        <SeamDivider from="#F9F9F9" to="#000000" height={104} />

        {/* ── 05. Architectural Process & Interactive Case-Study Stage (Dark #000000) ── */}
        <section
          style={{
            position: 'relative',
            background: '#000000',
            color: '#F9F9F9',
            paddingBlock: 'clamp(4.5rem, 8vw, 7rem)',
            overflow: 'hidden',
          }}
        >
          {/* Matching Architectural Vertical Gridlines */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              pointerEvents: 'none',
              maxWidth: '1720px',
              marginInline: 'auto',
            }}
          >
            {[0, 1, 2, 3].map((col) => (
              <div key={col} style={{ borderRight: '1px solid rgba(255,255,255,0.05)', height: '100%' }} />
            ))}
          </div>
          <div className="grain" aria-hidden="true" />

          <div className="shell" style={{ position: 'relative', zIndex: 1 }}>
            {/* Part A: Architectural Process Stage */}
            <div
              className="tgm-reveal-up"
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'flex-end',
                gap: '1.5rem',
                flexWrap: 'wrap',
                marginBottom: 'clamp(2.25rem, 4vw, 3.5rem)',
              }}
            >
              <div>
                <span className="eyebrow">Strategy-First Process</span>
                <h2
                  style={{
                    marginTop: '0.75rem',
                    fontSize: 'clamp(2rem, 4vw, 3.35rem)',
                    fontWeight: 700,
                    letterSpacing: '-0.04em',
                    lineHeight: 0.98,
                  }}
                >
                  How we build <span style={{ color: '#E85002' }}>{category.title.toLowerCase()}.</span>
                </h2>
              </div>
              <span style={{ fontSize: '0.72rem', fontFamily: 'monospace', color: '#7A7A7A', letterSpacing: '0.1em' }}>
                01 &rarr; 04 DISCIPLINE WORKFLOW
              </span>
            </div>

            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(19rem, 1fr))',
                gap: 'clamp(2rem, 4vw, 4.5rem)',
                alignItems: 'center',
                paddingBottom: 'clamp(3.5rem, 6vw, 5.5rem)',
                borderBottom: '1px solid #1E1E1E',
              }}
            >
              {/* Left: Oversized Kinetic Numeral + Active Step Narrative */}
              {activeStep && (
                <div style={{ display: 'grid', gap: '1rem' }}>
                  <div style={{ display: 'flex', alignItems: 'baseline', gap: '1.25rem' }}>
                    <span
                      style={{
                        fontSize: 'clamp(4.5rem, 9vw, 7.5rem)',
                        fontWeight: 800,
                        letterSpacing: '-0.05em',
                        lineHeight: 0.85,
                        color: '#E85002',
                        fontVariantNumeric: 'tabular-nums',
                      }}
                    >
                      {activeStep.num}
                    </span>
                    <span
                      style={{
                        fontSize: '0.76rem',
                        fontFamily: 'monospace',
                        textTransform: 'uppercase',
                        letterSpacing: '0.14em',
                        color: '#8E8E8E',
                      }}
                    >
                      / 04 &middot; {activeStep.title}
                    </span>
                  </div>

                  <h3
                    style={{
                      fontSize: 'clamp(1.5rem, 2.6vw, 2.25rem)',
                      fontWeight: 600,
                      lineHeight: 1.15,
                      color: '#F9F9F9',
                      maxWidth: '22ch',
                    }}
                  >
                    {activeStep.headline}
                  </h3>

                  <p
                    style={{
                      fontSize: '0.98rem',
                      lineHeight: 1.65,
                      color: '#A7A7A7',
                      maxWidth: '46ch',
                    }}
                  >
                    {activeStep.detail}
                  </p>
                </div>
              )}

              {/* Right: Sharp Hairline Editorial Step Selector */}
              <div
                style={{ display: 'grid' }}
                onMouseEnter={() => setStepPaused(true)}
                onMouseLeave={() => setStepPaused(false)}
              >
                {category.craftSteps?.map((step, idx) => {
                  const isActive = idx === activeStepIdx
                  return (
                    <button
                      key={step.num}
                      type="button"
                      onClick={() => {
                        setStepPaused(true)
                        setActiveStepIdx(idx)
                      }}
                      onMouseEnter={() => {
                        setStepPaused(true)
                        setActiveStepIdx(idx)
                      }}
                      style={{
                        position: 'relative',
                        textAlign: 'left',
                        padding: '1.25rem 0.5rem',
                        background: 'transparent',
                        border: 0,
                        borderTop: idx === 0 ? '1px solid #222222' : 'none',
                        borderBottom: '1px solid #222222',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '1rem',
                        transition: 'padding-left 0.3s cubic-bezier(0.22, 1, 0.36, 1)',
                        paddingLeft: isActive ? '1rem' : '0.25rem',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '1.15rem' }}>
                        <span
                          style={{
                            fontSize: '0.78rem',
                            fontFamily: 'monospace',
                            fontWeight: 700,
                            color: isActive ? '#E85002' : '#525252',
                            transition: 'color 0.25s ease',
                          }}
                        >
                          {step.num}
                        </span>
                        <span
                          style={{
                            fontSize: 'clamp(1.1rem, 1.8vw, 1.4rem)',
                            fontWeight: 600,
                            color: isActive ? '#F9F9F9' : '#6E6E6E',
                            transition: 'color 0.25s ease',
                          }}
                        >
                          {step.title}
                        </span>
                      </div>

                      <ArrowRight
                        className="w-4 h-4"
                        style={{
                          color: isActive ? '#E85002' : '#3A3A3A',
                          transform: isActive ? 'translateX(4px)' : 'none',
                          transition: 'transform 0.25s ease, color 0.25s ease',
                        }}
                      />

                      {/* Animated Orange Active Underline */}
                      <span
                        aria-hidden="true"
                        style={{
                          position: 'absolute',
                          left: 0,
                          bottom: '-1px',
                          height: '2px',
                          width: isActive ? '100%' : '0%',
                          background: '#E85002',
                          transition: 'width 0.38s cubic-bezier(0.22, 1, 0.36, 1)',
                        }}
                      />
                    </button>
                  )
                })}
              </div>
            </div>

            {/* Part B: Interactive Case-Study Index with Live Floating Preview Frame */}
            <div style={{ paddingTop: 'clamp(3.5rem, 6vw, 5.5rem)' }}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-end',
                  gap: '1rem',
                  flexWrap: 'wrap',
                  marginBottom: '2rem',
                }}
              >
                <div>
                  <span className="eyebrow">Selected Case Studies</span>
                  <h3
                    style={{
                      marginTop: '0.6rem',
                      fontSize: 'clamp(1.5rem, 2.8vw, 2.35rem)',
                      fontWeight: 700,
                      letterSpacing: '-0.03em',
                    }}
                  >
                    Hover to preview. Click to inspect.
                  </h3>
                </div>
              </div>

              <div className="tgm-case-split">
                {/* Left: Editorial Row Index */}
                <div>
                  {category.projects.map((project, idx) => {
                    const isFocused = idx === hoveredCaseIdx
                    return (
                      <button
                        key={project.id}
                        type="button"
                        onClick={() => openProject(project)}
                        onMouseEnter={() => setHoveredCaseIdx(idx)}
                        onFocus={() => setHoveredCaseIdx(idx)}
                        style={{
                          width: '100%',
                          textAlign: 'left',
                          background: isFocused ? 'rgba(232, 80, 2, 0.06)' : 'transparent',
                          border: 0,
                          borderTop: idx === 0 ? '1px solid #222222' : 'none',
                          borderBottom: '1px solid #222222',
                          padding: '1.35rem 0.85rem',
                          paddingLeft: isFocused ? '1.35rem' : '0.5rem',
                          cursor: 'pointer',
                          display: 'grid',
                          gridTemplateColumns: 'auto 1fr auto',
                          alignItems: 'center',
                          gap: '1.25rem',
                          transition:
                            'background-color 0.25s ease, padding-left 0.32s cubic-bezier(0.22, 1, 0.36, 1)',
                        }}
                      >
                        <span
                          style={{
                            fontSize: '0.78rem',
                            fontFamily: 'monospace',
                            color: isFocused ? '#E85002' : '#646464',
                            fontWeight: 700,
                          }}
                        >
                          {project.num}
                        </span>
                        <div>
                          <div
                            style={{
                              fontSize: 'clamp(1.08rem, 1.65vw, 1.38rem)',
                              fontWeight: 600,
                              color: isFocused ? '#F9F9F9' : '#B5B5B5',
                              transition: 'color 0.2s ease',
                            }}
                          >
                            {project.title}
                          </div>
                          <div style={{ marginTop: '0.2rem', fontSize: '0.8rem', color: '#7A7A7A' }}>
                            {project.client} &middot; {project.industry}
                          </div>
                        </div>
                        <ArrowRight
                          className="w-4 h-4"
                          style={{
                            color: isFocused ? '#E85002' : '#444444',
                            transform: isFocused ? 'translateX(4px)' : 'none',
                            transition: 'transform 0.25s ease, color 0.2s ease',
                          }}
                        />
                      </button>
                    )
                  })}
                </div>

                {/* Right: Live Synced Visual Preview Card with 3D Pointer Tilt */}
                {category.projects[hoveredCaseIdx] && (() => {
                  const preview = category.projects[hoveredCaseIdx]
                  return (
                    <div
                      ref={previewCardRef}
                      onClick={() => openProject(preview)}
                      onPointerMove={(e) => {
                        const card = previewCardRef.current
                        if (!card) return
                        const r = card.getBoundingClientRect()
                        const rx = ((e.clientY - r.top) / r.height - 0.5) * -7
                        const ry = ((e.clientX - r.left) / r.width - 0.5) * 7
                        card.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-3px)`
                      }}
                      onPointerLeave={() => {
                        if (previewCardRef.current) {
                          previewCardRef.current.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0)'
                        }
                      }}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault()
                          openProject(preview)
                        }
                      }}
                      className="tgm-case-preview"
                    >
                      <div
                        style={{
                          aspectRatio: '16 / 10',
                          borderRadius: '1rem',
                          overflow: 'hidden',
                          border: '1px solid #262626',
                          background: '#111111',
                        }}
                      >
                        <img
                          key={preview.id}
                          src={preview.image}
                          alt={preview.title}
                          style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'cover',
                            display: 'block',
                          }}
                        />
                      </div>
                      <div style={{ marginTop: '1rem', display: 'grid', gap: '0.45rem' }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <span style={{ fontSize: '0.72rem', fontFamily: 'monospace', color: '#E85002' }}>
                            CASE {preview.num} &middot; {preview.industry.toUpperCase()}
                          </span>
                          <span style={{ fontSize: '0.76rem', fontWeight: 600, color: '#F9F9F9' }}>
                            Open Case &rarr;
                          </span>
                        </div>
                        <p style={{ fontSize: '0.88rem', lineHeight: 1.55, color: '#A7A7A7' }}>
                          {preview.summary}
                        </p>
                      </div>
                    </div>
                  )
                })()}
              </div>
            </div>
          </div>
        </section>

        <SeamDivider from="#000000" to="#F9F9F9" height={96} />

        {/* ── 06. Architectural Editorial Closing CTA (#F9F9F9) + Compact Dark Footer (#000000) ── */}
        <section
          style={{
            position: 'relative',
            background: '#F9F9F9',
            color: '#111111',
            paddingBlock: 'clamp(4rem, 7vw, 6.5rem)',
            overflow: 'hidden',
          }}
        >
          {/* Matching 4-Column Vertical Architectural Gridlines */}
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              display: 'grid',
              gridTemplateColumns: 'repeat(4, 1fr)',
              pointerEvents: 'none',
              maxWidth: '1720px',
              marginInline: 'auto',
            }}
          >
            {[0, 1, 2, 3].map((col) => (
              <div key={col} style={{ borderRight: '1px solid rgba(0,0,0,0.05)', height: '100%' }} />
            ))}
          </div>

          <div className="shell" style={{ position: 'relative', zIndex: 1 }}>
            {/* Top Meta Row */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '1rem',
                flexWrap: 'wrap',
                paddingBottom: '2rem',
                borderBottom: '1px solid rgba(0,0,0,0.1)',
                marginBottom: 'clamp(2.5rem, 5vw, 4rem)',
              }}
            >
              <span className="eyebrow" style={{ color: '#525252' }}>
                Next Step &middot; {category.title}
              </span>
              <span
                style={{
                  fontSize: '0.72rem',
                  fontFamily: 'monospace',
                  letterSpacing: '0.12em',
                  color: '#525252',
                  textTransform: 'uppercase',
                }}
              >
                MUMBAI &middot; PAN-INDIA &middot; GLOBAL
              </span>
            </div>

            {/* Split Editorial Headline + Architectural Action Stack */}
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(auto-fit, minmax(19rem, 1fr))',
                gap: 'clamp(2rem, 5vw, 4.5rem)',
                alignItems: 'end',
              }}
            >
              <div>
                <h2
                  style={{
                    fontSize: 'clamp(2.8rem, 6.5vw, 5.5rem)',
                    fontWeight: 800,
                    letterSpacing: '-0.045em',
                    lineHeight: 0.9,
                    textTransform: 'uppercase',
                    color: '#111111',
                  }}
                >
                  <span style={{ display: 'block' }}>LET&apos;S MAKE</span>
                  <span style={{ display: 'block', color: '#E85002' }}>GROWTH</span>
                  <span style={{ display: 'block' }}>HAPPEN.</span>
                </h2>
                <p
                  style={{
                    marginTop: '1.35rem',
                    maxWidth: '44ch',
                    fontSize: '0.96rem',
                    lineHeight: 1.6,
                    color: '#525252',
                  }}
                >
                  No generic pitch decks. Share your business goals and we&apos;ll map out a{' '}
                  {category.title.toLowerCase()} strategy built around measurable growth.
                </p>
              </div>

              <div style={{ display: 'grid', gap: '1.25rem' }}>
                {/* Architectural Hairline Action Stack */}
                <div
                  style={{
                    border: '1px solid rgba(0,0,0,0.16)',
                    borderRadius: '0.45rem',
                    overflow: 'hidden',
                    background: '#FFFFFF',
                  }}
                >
                  <button
                    type="button"
                    onClick={() => onOpenEnquiry?.(`Portfolio · ${category.title}`)}
                    className="tgm-closing-cta-primary"
                    style={{
                      width: '100%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '1.15rem 1.35rem',
                      background: '#E85002',
                      color: '#FFFFFF',
                      fontSize: '0.85rem',
                      fontWeight: 700,
                      letterSpacing: '0.08em',
                      textTransform: 'uppercase',
                      border: 0,
                      cursor: 'pointer',
                      transition: 'background-color 0.2s ease',
                    }}
                  >
                    <span>Start a {category.title} Project</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <div
                    style={{
                      display: 'grid',
                      gridTemplateColumns: '1fr 1fr',
                      borderTop: '1px solid rgba(0,0,0,0.12)',
                    }}
                  >
                    <a
                      href={BRAND_INFO.whatsappHref}
                      target="_blank"
                      rel="noreferrer"
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '0.95rem 1.25rem',
                        fontSize: '0.76rem',
                        fontWeight: 700,
                        letterSpacing: '0.06em',
                        textTransform: 'uppercase',
                        color: '#111111',
                        textDecoration: 'none',
                        borderRight: '1px solid rgba(0,0,0,0.12)',
                      }}
                    >
                      <span>WhatsApp</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#E85002]" />
                    </a>
                    <button
                      type="button"
                      onClick={onBackToPortfolio}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        padding: '0.95rem 1.25rem',
                        fontSize: '0.76rem',
                        fontWeight: 700,
                        letterSpacing: '0.06em',
                        textTransform: 'uppercase',
                        color: '#111111',
                        background: 'transparent',
                        border: 0,
                        cursor: 'pointer',
                      }}
                    >
                      <span>All Categories</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#E85002]" />
                    </button>
                  </div>
                </div>

                {/* Direct Contact Micro Row */}
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    gap: '1rem',
                    flexWrap: 'wrap',
                    fontSize: '0.78rem',
                    color: '#525252',
                  }}
                >
                  <a href={BRAND_INFO.phoneHref} style={{ color: '#111111', fontWeight: 600, textDecoration: 'none' }}>
                    {BRAND_INFO.phone}
                  </a>
                  <a href={BRAND_INFO.emailHref} style={{ color: '#525252', textDecoration: 'none' }}>
                    {BRAND_INFO.email}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </section>

        <SeamDivider from="#F9F9F9" to="#000000" height={80} />

        {/* Compact Dark Architectural Footer with Interactive Particle Wordmark */}
        <footer style={{ background: '#000000', color: '#F9F9F9', paddingTop: '1.5rem', paddingBottom: '2rem' }}>
          <div className="shell">
            <FooterWordmarkParticles />
            <div className="craft-footer__bottom">
              <span>ALL COPYRIGHT RESERVED. &copy; {BRAND_INFO.name.toUpperCase()} 2026</span>
              <span>MUMBAI, INDIA &middot; WORKING GLOBALLY</span>
            </div>
          </div>
        </footer>

        {/* Detailed Case-Study Preview Dialog */}
        <dialog
          ref={dialogRef}
          closedby="any"
          aria-labelledby="project-preview-title"
          onClose={closeProject}
          className="detail-dialog"
          style={{
            width: 'min(100vw, 56rem)',
            maxWidth: '100vw',
            maxHeight: '88svh',
            overflow: 'hidden',
            borderRadius: '1.75rem 1.75rem 0 0',
            background: '#080808',
            color: '#F9F9F9',
            border: '1px solid #2C2C2C',
            borderBottom: 'none',
            padding: 0,
            boxShadow: '0 -24px 80px rgba(0, 0, 0, 0.88)',
          }}
        >
          {selectedProject && (
            <div
              className="detail-drawer-scroll"
              style={{
                maxHeight: '88svh',
                overflowY: 'auto',
                overscrollBehavior: 'contain',
                padding: '1.25rem 1.75rem 2rem',
              }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <span style={{ fontSize: '0.74rem', fontFamily: 'monospace', color: '#E85002' }}>
                  {category.title.toUpperCase()} &middot; CASE {selectedProject.num}
                </span>
                <button
                  type="button"
                  autoFocus
                  onClick={closeProject}
                  aria-label="Close case study"
                  style={{
                    width: '2.25rem',
                    height: '2.25rem',
                    borderRadius: '9999px',
                    border: '1px solid #2A2A2A',
                    background: 'transparent',
                    color: '#F9F9F9',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                  }}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div
                style={{
                  aspectRatio: '16 / 9',
                  borderRadius: '1rem',
                  overflow: 'hidden',
                  border: '1px solid #222222',
                  background: '#111111',
                }}
              >
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
              </div>

              <h2
                id="project-preview-title"
                style={{ marginTop: '1.25rem', fontSize: '1.65rem', fontWeight: 600, lineHeight: 1.2 }}
              >
                {selectedProject.title}
              </h2>
              <p style={{ marginTop: '0.3rem', fontSize: '0.86rem', color: '#E85002', fontWeight: 500 }}>
                {selectedProject.client} &middot; {selectedProject.industry}
              </p>
              <p style={{ marginTop: '0.8rem', fontSize: '0.95rem', lineHeight: 1.65, color: '#A7A7A7' }}>
                {selectedProject.summary}
              </p>

              <div
                style={{
                  marginTop: '1.25rem',
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fit, minmax(14rem, 1fr))',
                  gap: '0.85rem',
                }}
              >
                <div style={{ padding: '1rem', borderRadius: '1rem', background: '#111111', border: '1px solid #242424' }}>
                  <span style={{ fontSize: '0.7rem', fontFamily: 'monospace', color: '#E85002', textTransform: 'uppercase' }}>
                    Challenge
                  </span>
                  <p style={{ marginTop: '0.4rem', fontSize: '0.86rem', lineHeight: 1.55, color: '#D4D4D4' }}>
                    {selectedProject.challenge}
                  </p>
                </div>
                <div style={{ padding: '1rem', borderRadius: '1rem', background: 'rgba(232, 80, 2, 0.08)', border: '1px solid rgba(232, 80, 2, 0.35)' }}>
                  <span style={{ fontSize: '0.7rem', fontFamily: 'monospace', color: '#E85002', textTransform: 'uppercase' }}>
                    Strategy &amp; Build
                  </span>
                  <p style={{ marginTop: '0.4rem', fontSize: '0.86rem', lineHeight: 1.55, color: '#F9F9F9' }}>
                    {selectedProject.solution}
                  </p>
                </div>
              </div>

              {selectedProject.deliverables?.length > 0 && (
                <div style={{ marginTop: '1.15rem', display: 'flex', flexWrap: 'wrap', gap: '0.55rem' }}>
                  {selectedProject.deliverables.map((item) => (
                    <span
                      key={item}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '0.4rem',
                        padding: '0.4rem 0.85rem',
                        borderRadius: '9999px',
                        background: '#121212',
                        border: '1px solid #262626',
                        fontSize: '0.8rem',
                        color: '#F9F9F9',
                      }}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#E85002]" />
                      {item}
                    </span>
                  ))}
                </div>
              )}

              <div style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'flex-end' }}>
                <button
                  type="button"
                  onClick={() => {
                    const projectTitle = selectedProject.title
                    closeProject()
                    onOpenEnquiry?.(`${category.title} · ${projectTitle}`)
                  }}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    borderRadius: '9999px',
                    background: '#E85002',
                    color: '#F9F9F9',
                    padding: '0.75rem 1.5rem',
                    fontSize: '0.85rem',
                    fontWeight: 600,
                    border: 0,
                    cursor: 'pointer',
                  }}
                >
                  <span>Build Similar Growth</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </dialog>
      </div>
    </>
  )
}
