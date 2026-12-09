import React, { Suspense, lazy, useEffect, useId, useRef, useState } from 'react'
import { ArrowRight, CheckCircle2, X } from 'lucide-react'
import { HeroParticles } from '@/components/HeroParticles'
import { SeamDivider } from '@/components/SeamDivider'
import { ProcessDial } from '@/components/ProcessDial'
import { WorkOrbit } from '@/components/WorkOrbit'
import { IntroLoader } from '@/components/IntroLoader'
import { ClientLogoCarousel } from '@/components/ClientLogoCarousel'
import { PixelCursor } from '@/components/PixelCursor'
import { FooterWordmarkParticles } from '@/components/FooterWordmarkParticles'
import { BlogSection } from '@/components/BlogSection'
import { PortfolioSection } from '@/components/PortfolioSection'
import { PortfolioCategoryPage } from '@/components/PortfolioCategoryPage'
import { HeroStatsStrip } from '@/components/HeroStatsStrip'
import { SoundToggle } from '@/components/SoundToggle'
import { PORTFOLIO_CATEGORIES } from '@/data/portfolioData'
import { isSecretPortalHash } from '@/utils/portalAuth'
import { attachGlobalSfx } from '@/utils/soundEngine'

const BlogAdminPortal = lazy(() =>
  import('@/components/BlogAdminPortal').then((m) => ({ default: m.BlogAdminPortal }))
)
import { WaveGridBackground } from '@/components/ui/wave-grid-background'
import { BlurFade } from '@/components/ui/blur-fade'
import { BorderBeam } from '@/components/ui/border-beam'
import { FlipText } from '@/components/ui/flip-text'
import { Link000, Link002 } from '@/components/ui/skiper-ui/skiper40'
import {
  BRAND_INFO,
  FAQS,
  INDUSTRIES,
  LOCATIONS,
  PROCESS_STEPS,
  REASONS,
  SERVICES,
} from '@/data/growthMonksData'

const ArrowSvg = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 8h10M9 4l4 4-4 4" />
  </svg>
)

function useDialogLightDismiss(dialogRef, onClose) {
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return
    let pressedOutside = false
    const isOutside = (e) => {
      const r = dialog.getBoundingClientRect()
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom
    }
    const onDown = (e) => { pressedOutside = isOutside(e) }
    const onUp = (e) => {
      if (pressedOutside && isOutside(e)) {
        dialog.close()
        onClose?.()
      }
    }
    dialog.addEventListener('pointerdown', onDown)
    dialog.addEventListener('pointerup', onUp)
    return () => {
      dialog.removeEventListener('pointerdown', onDown)
      dialog.removeEventListener('pointerup', onUp)
    }
  }, [dialogRef, onClose])
}

function GrowthMonksLogo({ className = '', variant = 'dark' }) {
  return (
    <img
      src={variant === 'white' ? '/images/tgm-logo-white.png' : '/images/tgm-logo.png'}
      alt="The Growth Monks"
      className={className}
      style={{
        height: '28px',
        width: 'auto',
        maxWidth: '150px',
        objectFit: 'contain',
        display: 'block',
      }}
    />
  )
}

const ROTATING_CTA_PHRASES = [
  'WITH STRATEGY.',
  'WITH PERFORMANCE.',
  'WITH SYSTEMS.',
  'WITH MOMENTUM.',
]

export default function App() {
  const [selectedService, setSelectedService] = useState(null)
  const [selectedIndustry, setSelectedIndustry] = useState(null)
  const [ctaPhraseIdx, setCtaPhraseIdx] = useState(0)
  const [newsletterSent, setNewsletterSent] = useState(false)
  const [formState, setFormState] = useState('idle') // idle | sending | sent | error
  const [formError, setFormError] = useState('')
  const [quickFormState, setQuickFormState] = useState('idle') // idle | sending | sent | error
  const [quickFormError, setQuickFormError] = useState('')
  const [enquiryContext, setEnquiryContext] = useState('Growth Partnership')
  const [isPortalRoute, setIsPortalRoute] = useState(false)
  const [activePortfolioCategory, setActivePortfolioCategory] = useState(() => {
    if (typeof window === 'undefined') return null
    const m = window.location.hash.match(/^#\/portfolio\/([^/?#]+)/)
    if (m && PORTFOLIO_CATEGORIES.some((c) => c.id === m[1])) return m[1]
    return null
  })

  useEffect(() => {
    let active = true
    const checkHashRoute = async () => {
      const hash = window.location.hash
      const portfolioMatch = hash.match(/^#\/portfolio\/([^/?#]+)/)
      if (portfolioMatch && PORTFOLIO_CATEGORIES.some((c) => c.id === portfolioMatch[1])) {
        setActivePortfolioCategory(portfolioMatch[1])
        return
      }
      if (activePortfolioCategory && !hash.startsWith('#/portfolio/')) {
        setActivePortfolioCategory(null)
      }
      const matched = await isSecretPortalHash(hash)
      if (!active) return
      if (matched) {
        setIsPortalRoute(true)
        // Scrub the secret route from the address bar & browser history immediately
        window.history.replaceState(null, '', '#/')
      }
    }
    checkHashRoute()
    window.addEventListener('hashchange', checkHashRoute)
    return () => {
      active = false
      window.removeEventListener('hashchange', checkHashRoute)
    }
  }, [activePortfolioCategory])

  const menuDialogRef = useRef(null)
  const detailDialogRef = useRef(null)
  const enquiryDialogRef = useRef(null)
  const formId = useId()

  useDialogLightDismiss(menuDialogRef)
  useDialogLightDismiss(detailDialogRef, () => {
    setSelectedService(null)
    setSelectedIndustry(null)
  })
  useDialogLightDismiss(enquiryDialogRef, () => {
    setQuickFormState('idle')
  })

  // Global Web Audio SFX for hover, click, and scroll across the entire site
  useEffect(() => {
    return attachGlobalSfx()
  }, [])

  // Rotate closing CTA phrase smoothly
  useEffect(() => {
    const id = setInterval(() => {
      setCtaPhraseIdx((i) => (i + 1) % ROTATING_CTA_PHRASES.length)
    }, 2600)
    return () => clearInterval(id)
  }, [])

  // Reveal observer for [data-reveal] elements (miscstudio.nl animation)
  useEffect(() => {
    if (activePortfolioCategory || isPortalRoute) return
    const els = document.querySelectorAll('[data-reveal]')
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in')
            io.unobserve(entry.target)
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -40px 0px' }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [activePortfolioCategory, isPortalRoute])

  const openPortfolioCategory = (categoryId) => {
    setActivePortfolioCategory(categoryId)
    window.location.hash = `#/portfolio/${categoryId}`
  }

  const backToPortfolio = () => {
    setActivePortfolioCategory(null)
    window.location.hash = '#portfolio'
    requestAnimationFrame(() => {
      setTimeout(() => {
        document.getElementById('portfolio')?.scrollIntoView({ behavior: 'smooth' })
      }, 60)
    })
  }

  const openMenu = () => menuDialogRef.current?.showModal()
  const closeMenu = () => menuDialogRef.current?.close()

  const openServiceDetail = (service) => {
    setSelectedIndustry(null)
    setSelectedService(service)
    detailDialogRef.current?.showModal()
  }

  const openIndustryDetail = (industry) => {
    setSelectedService(null)
    setSelectedIndustry(industry)
    detailDialogRef.current?.showModal()
  }

  const closeDetail = () => {
    detailDialogRef.current?.close()
    setSelectedService(null)
    setSelectedIndustry(null)
  }

  const openQuickEnquiry = (contextLabel = 'Growth Partnership') => {
    setEnquiryContext(contextLabel)
    setQuickFormState('idle')
    if (detailDialogRef.current?.open) {
      detailDialogRef.current.close()
      setSelectedService(null)
      setSelectedIndustry(null)
    }
    if (menuDialogRef.current?.open) {
      menuDialogRef.current.close()
    }
    enquiryDialogRef.current?.showModal()
  }

  const closeEnquiry = () => {
    enquiryDialogRef.current?.close()
    setQuickFormState('idle')
  }

  const submitLeadToPhp = async (formEl, sourceLabel) => {
    const fd = new FormData(formEl)
    if (!fd.get('source')) fd.set('source', sourceLabel)
    const res = await fetch('/send-lead.php', {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: fd,
    })
    const contentType = res.headers.get('content-type') || ''
    if (contentType.includes('application/json')) {
      const data = await res.json()
      if (!res.ok || !data.ok) {
        throw new Error(data.error || 'Could not send enquiry. Please try again.')
      }
      return data
    }
    if (!res.ok) {
      throw new Error('Could not send enquiry. Please try again.')
    }
    return { ok: true }
  }

  const handleQuickEnquirySubmit = async (e) => {
    e.preventDefault()
    const formEl = e.currentTarget
    setQuickFormError('')
    setQuickFormState('sending')
    try {
      await submitLeadToPhp(formEl, enquiryContext)
      setQuickFormState('sent')
      formEl.reset()
    } catch (err) {
      setQuickFormState('error')
      setQuickFormError(err.message || 'Please check your details and try again.')
    }
  }

  const handleContactSubmit = async (e) => {
    e.preventDefault()
    const formEl = e.currentTarget
    setFormError('')
    setFormState('sending')
    try {
      await submitLeadToPhp(formEl, 'Contact Section Form')
      setFormState('sent')
      formEl.reset()
      setTimeout(() => setFormState('idle'), 5000)
    } catch (err) {
      setFormState('error')
      setFormError(err.message || 'Please check your details and try again.')
    }
  }

  const toolsMarquee = [
    'Performance Marketing',
    'Meta & Google Ads',
    'High-Ticket Lead Gen',
    'D2C & E-commerce Sales',
    'Conversion Websites',
    'UI/UX & CRO',
    'Brand Strategy',
    'Reels & Content Shoots',
    'WhatsApp Automation',
    'CRM & AI Workflows',
    'Agentic AI Solutions',
    'Mumbai · India · Global',
  ]

  const wordmarkLetters = 'THE GROWTH MONKS'.split('')

  if (isPortalRoute) {
    return (
      <>
        <PixelCursor />
        <Suspense fallback={<div style={{ minHeight: '100svh', background: '#050505' }} />}>
          <BlogAdminPortal
            onExit={() => {
              window.location.hash = '#top'
              setIsPortalRoute(false)
            }}
          />
        </Suspense>
      </>
    )
  }

  return (
    <>
      <PixelCursor />
      {activePortfolioCategory ? (
        <PortfolioCategoryPage
          categoryId={activePortfolioCategory}
          onSelectCategory={openPortfolioCategory}
          onBackToPortfolio={backToPortfolio}
          onOpenEnquiry={openQuickEnquiry}
        />
      ) : (
        <>
          <IntroLoader />
      <a className="skip-link" href="#main">
        Skip to content
      </a>

      {/* ── Header (Exact miscstudio.nl layout) ── */}
      <header className="site-header">
        <a
          className="brand"
          href="#top"
          aria-label="The Growth Monks, back to top"
          style={{ padding: '0.4rem 1rem' }}
        >
          <GrowthMonksLogo variant="white" />
        </a>
        <nav className="header-actions" aria-label="Quick links">
          <SoundToggle />
          <a
            className="header-control header-control--cta"
            aria-label="Quick Growth Enquiry"
            href="#contact"
            onClick={(e) => {
              e.preventDefault()
              openQuickEnquiry('Quick Growth Enquiry')
            }}
          >
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="2.5" y="4.5" width="15" height="11" rx="2" />
              <path d="M3 5.5l7 5 7-5" />
            </svg>
            <span className="header-control__label--desktop">Free Audit</span>
          </a>
          <a className="header-control header-control--hide-sm" href="#approach">
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <circle cx="10" cy="7" r="3" />
              <path d="M4 17c.7-3 3-4.7 6-4.7s5.3 1.7 6 4.7" />
            </svg>
            <span className="header-control__label--desktop">Services</span>
          </a>
          <button
            className="header-control"
            type="button"
            onClick={openMenu}
            aria-haspopup="dialog"
            aria-controls="site-menu"
          >
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
              <path d="M3.5 7.5h13M3.5 12.5h13" />
            </svg>
            <span>Menu</span>
          </button>
        </nav>
      </header>

      {/* ── Navigation Drawer Dialog ── */}
      <dialog ref={menuDialogRef} className="menu" id="site-menu" closedby="any" aria-label="Main navigation">
        <div className="menu__panel">
          <div className="menu__top">
            <span className="menu__title">Menu</span>
            <button className="menu__close" type="button" autoFocus onClick={closeMenu} aria-label="Close navigation">
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
                <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" />
              </svg>
            </button>
          </div>
          <nav className="menu__links" aria-label="Main navigation">
            <a href="#top" onClick={closeMenu} style={{ '--i': 0 }}>
              <span className="menu__index">01</span>
              <span>Home</span>
            </a>
            <a href="#approach" onClick={closeMenu} style={{ '--i': 1 }}>
              <span className="menu__index">02</span>
              <span>Services &amp; Why Us</span>
            </a>
            <a href="#process" onClick={closeMenu} style={{ '--i': 2 }}>
              <span className="menu__index">03</span>
              <span>How It Works</span>
            </a>
            <a href="#work" onClick={closeMenu} style={{ '--i': 3 }}>
              <span className="menu__index">04</span>
              <span>Industries &amp; Results</span>
            </a>
            <a href="#portfolio" onClick={closeMenu} style={{ '--i': 4 }}>
              <span className="menu__index">05</span>
              <span>Portfolio</span>
            </a>
            <a href="#pricing" onClick={closeMenu} style={{ '--i': 5 }}>
              <span className="menu__index">06</span>
              <span>Growth Tracks</span>
            </a>
            <a href="#faq" onClick={closeMenu} style={{ '--i': 6 }}>
              <span className="menu__index">07</span>
              <span>FAQ</span>
            </a>
            <a href="#contact" onClick={closeMenu} style={{ '--i': 7 }}>
              <span className="menu__index">08</span>
              <span>Free Audit</span>
            </a>
          </nav>
          <div className="menu__foot">
            <span className="status">Virar East &middot; Mumbai &middot; India</span>
            <span className="menu__social">
              <a href={BRAND_INFO.whatsappHref} target="_blank" rel="noreferrer">
                WhatsApp
              </a>
              <a href={BRAND_INFO.phoneHref}>Call</a>
            </span>
          </div>
        </div>
      </dialog>

      <main id="main" tabIndex={-1}>
        {/* ── 1. Hero (miscstudio.nl Light Surface + WaveGridBackground + Interactive Growth Arrow + Wordmark) ── */}
        <section className="hero" id="top" data-surface="light">
          <div
            aria-hidden="true"
            style={{
              position: 'absolute',
              inset: 0,
              zIndex: 0,
              opacity: 0.28,
              pointerEvents: 'none',
            }}
          >
            <WaveGridBackground
              colorBase="#F9F9F9"
              colorHigh="#E85002"
              waveAmplitude={0.45}
              waveSpeed={6}
              vignette={false}
            />
          </div>
          <HeroParticles />
          <div className="grain" aria-hidden="true" />

          <div className="shell grid-page hero__grid">
            <BlurFade delay={0.08} duration={0.5} className="hero__title">
              <p className="eyebrow" style={{ marginBottom: '0.85rem', letterSpacing: '0.06em' }}>
                Independent Growth &amp; Performance Partner.
              </p>
              <h1>
                <span className="gradient-text">
                  <FlipText duration={1.15}>Growth is the only KPI we believe in.</FlipText>
                </span>
              </h1>
              <p
                style={{
                  marginTop: '1.35rem',
                  color: '#000000',
                  fontSize: 'clamp(1.05rem, 1.3vw, 1.32rem)',
                  lineHeight: 1.6,
                  letterSpacing: '0.005em',
                  maxWidth: '48ch',
                  fontWeight: 450,
                }}
              >
                We help ambitious businesses attract the right customers, convert more
                opportunities and build brands that move forward.
              </p>
            </BlurFade>

            <BlurFade delay={0.18} duration={0.5} className="hero__offer">
              <div className="btn-pair">
                <a
                  className="btn"
                  data-variant="primary"
                  href="#contact"
                  onClick={(e) => {
                    e.preventDefault()
                    openQuickEnquiry('Hero · Let’s Build Growth')
                  }}
                >
                  <span className="btn__copy">
                    <span className="btn__label">Let&apos;s Build Growth</span>
                    <span className="btn__caption">No templates · Strategy built for growth</span>
                  </span>
                  <span className="btn__reveal" aria-hidden="true">
                    <span className="btn__copy">
                      <span className="btn__label">Let&apos;s Build Growth</span>
                      <span className="btn__caption">No templates · Strategy built for growth</span>
                    </span>
                  </span>
                  <span className="btn__arrow" aria-hidden="true">
                    <ArrowSvg />
                  </span>
                </a>
                <a className="btn" data-variant="secondary" href="#services-list">
                  <span className="btn__copy">
                    <span className="btn__label">Explore What We Do</span>
                  </span>
                  <span className="btn__reveal" aria-hidden="true">
                    <span className="btn__copy">
                      <span className="btn__label">Explore What We Do</span>
                    </span>
                  </span>
                  <span className="btn__arrow" aria-hidden="true">
                    <ArrowSvg />
                  </span>
                </a>
              </div>
            </BlurFade>
          </div>

          <HeroStatsStrip />

          <div className="shell wordmark">
            <hr />
            <div className="wordmark__inner" aria-hidden="true">
              <div className="wordmark__word" data-turn="out">
                {wordmarkLetters.map((ch, idx) => (
                  <span key={idx} style={{ '--i': idx }}>
                    {ch === ' ' ? '\u00A0' : ch}
                  </span>
                ))}
              </div>
              <div className="wordmark__word" data-turn="in">
                {wordmarkLetters.map((ch, idx) => (
                  <span key={idx} style={{ '--i': idx }}>
                    {ch === ' ' ? '\u00A0' : ch}
                  </span>
                ))}
              </div>
            </div>
            <hr />
          </div>
        </section>

        <SeamDivider from="#F9F9F9" to="#000000" height={116} />

        {/* ── 2. Approach & Bento (miscstudio.nl Void #000000 Surface) ── */}
        <section className="section" id="approach" data-surface="void" data-seam aria-labelledby="approach-title">
          <div className="grain" aria-hidden="true" />
          <div className="shell">
            <h2 className="statement" id="approach-title" style={{ marginBottom: '1rem' }}>
              <FlipText duration={1.1}>We don&apos;t just run marketing. We build growth engines.</FlipText>
            </h2>
            <p
              style={{
                maxWidth: '54ch',
                fontSize: 'clamp(1.05rem, 1.3vw, 1.32rem)',
                lineHeight: 1.6,
                color: '#A7A7A7',
                marginBottom: 'var(--space-2xl)',
              }}
            >
              No vanity metrics. No cookie-cutter playbooks. Just strategy, creativity, technology
              and performance working together to{' '}
              <span style={{ color: '#E85002', fontWeight: 500 }}>move your business forward.</span>
            </p>

            <div className="bento">
              <article className="card bento__lead relative overflow-hidden" data-reveal>
                <BorderBeam colorFrom="#E85002" colorTo="#F16001" size={140} duration={8} />
                <div style={{ width: 'fit-content', borderRadius: '9999px', background: '#FFFFFF', padding: '0.5rem 1.1rem' }}>
                  <GrowthMonksLogo />
                </div>
                <div style={{ display: 'grid', gap: 'var(--space-sm)' }}>
                  <h3 className="t-narrative balance">
                    <FlipText duration={1.0}>Your business needs a growth partner.</FlipText>
                    <br />
                    <span className="soft">Not another agency.</span>
                  </h3>
                  <p>
                    5.5+ years of building growth. Rooted in India across Mumbai, Delhi, Bengaluru,
                    Hyderabad, Kolkata, Goa &amp; Ahmedabad — and working globally in Canada, the USA
                    and Australia. Trusted by {BRAND_INFO.trustedClients.join(', ')}.
                  </p>
                </div>
                <div className="bento__foot">
                  <a className="btn btn--compact" data-variant="secondary" href="#services-list">
                    <span className="btn__copy">
                      <span className="btn__label">Explore 5 capabilities</span>
                    </span>
                    <span className="btn__reveal" aria-hidden="true">
                      <span className="btn__copy">
                        <span className="btn__label">Explore 5 capabilities</span>
                      </span>
                    </span>
                    <span className="btn__arrow" aria-hidden="true">
                      <ArrowSvg />
                    </span>
                  </a>
                </div>
              </article>

              {REASONS.slice(0, 4).map((reason, idx) => (
                <article key={reason.num} className="card" data-reveal style={{ '--d': idx + 1 }}>
                  <span className="card__num">{reason.num}</span>
                  <h3 className="t-heading">
                    {reason.title}.
                    <br />
                    <span className="soft">{reason.subtitle}</span>
                  </h3>
                  <p>{reason.body}</p>
                </article>
              ))}

              <article className="card bento__full" data-reveal id="services-list">
                <div className="section__head" style={{ margin: 0 }}>
                  <h3 className="t-heading">
                    <FlipText duration={1.05}>Beyond the marketing checklist.</FlipText>
                    <br />
                    <span className="soft">Five connected capabilities — click any to inspect deliverables &amp; FAQ.</span>
                  </h3>
                </div>

                {/* Interactive Service Pills Row */}
                <div
                  style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
                    gap: '0.75rem',
                    marginTop: '1.25rem',
                  }}
                >
                  {SERVICES.map((svc) => (
                    <button
                      key={svc.id}
                      type="button"
                      onClick={() => openServiceDetail(svc)}
                      style={{
                        textAlign: 'left',
                        padding: '1rem 1.15rem',
                        borderRadius: '1rem',
                        border: '1px solid var(--brand-graphite-panel)',
                        background: 'rgba(255,255,255,0.03)',
                        color: 'var(--brand-paper)',
                        cursor: 'pointer',
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        gap: '0.75rem',
                      }}
                    >
                      <span>
                        <span
                          style={{
                            display: 'block',
                            fontSize: '0.7rem',
                            color: 'var(--brand-accent)',
                            fontWeight: 600,
                          }}
                        >
                          {svc.number}
                        </span>
                        <span style={{ fontWeight: 600, fontSize: '0.95rem' }}>{svc.title}</span>
                      </span>
                      <ArrowRight className="w-4 h-4 text-[#E85002] shrink-0" />
                    </button>
                  ))}
                </div>

                <div className="marquee" aria-label="Growth channels and stack" style={{ marginTop: '1.5rem' }}>
                  <ul className="marquee__track">
                    {toolsMarquee.map((item) => (
                      <li key={item} className="chip">
                        {item}
                      </li>
                    ))}
                  </ul>
                  <ul className="marquee__track" aria-hidden="true">
                    {toolsMarquee.map((item) => (
                      <li key={`${item}-dup`} className="chip">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <ClientLogoCarousel />
              </article>
            </div>
          </div>
        </section>

        {/* ── 3. Process Dial (miscstudio.nl scroll-pinned pdial + blur + particles) ── */}
        <ProcessDial />

        <SeamDivider from="#000000" to="#F9F9F9" height={116} />

        {/* ── 4. Work & Industries Orbit (miscstudio.nl 3D scroll-orbiting stage) ── */}
        <WorkOrbit onSelectIndustry={openIndustryDetail} />

        <SeamDivider from="#F9F9F9" to="#000000" height={116} />

        {/* ── 5. Portfolio & Case Studies (Dark #000000 Surface) ── */}
        <PortfolioSection onSelectCategory={openPortfolioCategory} />

        <SeamDivider from="#000000" to="#F9F9F9" height={116} />

        {/* ── 6. Growth Tracks / Pricing (miscstudio.nl Paper Surface + .plans) ── */}
        <section className="section" id="pricing" data-surface="paper" aria-labelledby="pricing-title">
          <div className="shell">
            <div className="section__head">
              <div className="section__intro">
                <span className="eyebrow">Rooted in India &middot; Working Across Borders</span>
                <h2 className="t-display lines" id="pricing-title" data-reveal>
                  <span>
                    <FlipText duration={1.0}>5.5+ Years.</FlipText>
                  </span>
                  <span>
                    <span className="soft">
                      <FlipText duration={1.1} delay={0.12}>Of building growth.</FlipText>
                    </span>
                  </span>
                </h2>
              </div>
              <p className="section__aside" data-reveal>
                Local understanding. Global perspective. One growth mindset — built around your
                business, not our service list.
              </p>
            </div>

            <div className="plans">
              <article className="plan plan--small" data-reveal>
                <div className="plan__tile">
                  <div className="grain" aria-hidden="true" />
                  <div className="plan__name-row">
                    <h3 className="t-title">{LOCATIONS[0].label}</h3>
                  </div>
                  <div className="plan__price">
                    <span className="plan__from">Western &amp; Metro Hubs</span>
                    <span className="plan__amount plan__amount--text">Mumbai · Navi Mumbai · Goa</span>
                  </div>
                </div>
                <div className="plan__body">
                  <p className="plan__desc">{LOCATIONS[0].summary}</p>
                  <ul className="checklist">
                    {LOCATIONS[0].highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                  <a
                    className="btn btn--block"
                    data-variant="grey"
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault()
                      openQuickEnquiry(LOCATIONS[0].label)
                    }}
                  >
                    <span className="btn__copy">
                      <span className="btn__label">Let&apos;s Build Growth</span>
                    </span>
                    <span className="btn__reveal" aria-hidden="true">
                      <span className="btn__copy">
                        <span className="btn__label">Let&apos;s Build Growth</span>
                      </span>
                    </span>
                    <span className="btn__arrow" aria-hidden="true">
                      <ArrowSvg />
                    </span>
                  </a>
                </div>
              </article>

              <article className="plan plan--large relative overflow-hidden" data-reveal style={{ '--d': 1 }}>
                <BorderBeam colorFrom="#E85002" colorTo="#D9C3AB" size={160} duration={7} />
                <div className="plan__tile">
                  <div className="grain" aria-hidden="true" />
                  <div className="plan__name-row">
                    <h3 className="t-title">{LOCATIONS[1].label}</h3>
                    <span className="plan__badge">Performance-First</span>
                  </div>
                  <div className="plan__price">
                    <span className="plan__from">Connected Growth Engine</span>
                    <span className="plan__amount plan__amount--text">Delhi · BLR · Hyd · Kol · Ahd</span>
                  </div>
                </div>
                <div className="plan__body">
                  <p className="plan__desc">{LOCATIONS[1].summary}</p>
                  <ul className="checklist">
                    {LOCATIONS[1].highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                  <a
                    className="btn btn--block"
                    data-variant="primary"
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault()
                      openQuickEnquiry(LOCATIONS[1].label)
                    }}
                  >
                    <span className="btn__copy">
                      <span className="btn__label">Let&apos;s Talk Growth</span>
                    </span>
                    <span className="btn__reveal" aria-hidden="true">
                      <span className="btn__copy">
                        <span className="btn__label">Let&apos;s Talk Growth</span>
                      </span>
                    </span>
                    <span className="btn__arrow" aria-hidden="true">
                      <ArrowSvg />
                    </span>
                  </a>
                </div>
              </article>

              <article className="plan plan--custom" data-reveal style={{ '--d': 2 }}>
                <div className="plan__tile">
                  <div className="grain" aria-hidden="true" />
                  <div className="plan__name-row">
                    <h3 className="t-title">{LOCATIONS[2].label}</h3>
                  </div>
                  <div className="plan__price">
                    <span className="plan__from">Cross-Border Growth</span>
                    <span className="plan__amount plan__amount--text">Canada · USA · Australia</span>
                  </div>
                </div>
                <div className="plan__body">
                  <p className="plan__desc">{LOCATIONS[2].summary}</p>
                  <ul className="checklist">
                    {LOCATIONS[2].highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                  <a
                    className="btn btn--block"
                    data-variant="ink"
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault()
                      openQuickEnquiry(LOCATIONS[2].label)
                    }}
                  >
                    <span className="btn__copy">
                      <span className="btn__label">Book Strategy Call</span>
                    </span>
                    <span className="btn__reveal" aria-hidden="true">
                      <span className="btn__copy">
                        <span className="btn__label">Book Strategy Call</span>
                      </span>
                    </span>
                    <span className="btn__arrow" aria-hidden="true">
                      <ArrowSvg />
                    </span>
                  </a>
                </div>
              </article>
            </div>
          </div>
        </section>

        {/* ── 6. FAQ (miscstudio.nl .faq pattern + FAQPage Schema) ── */}
        <section className="section" id="faq" data-surface="paper" aria-labelledby="faq-title" style={{ paddingTop: 'var(--space-lg)' }}>
          <div className="shell">
            <hr style={{ marginBottom: 'var(--space-2xl)' }} />
            <div className="faq">
              <div className="faq__head">
                <span className="eyebrow">Good Questions &middot; Straight Answers</span>
                <h2 className="t-display lines" id="faq-title" data-reveal>
                  <span>
                    <FlipText duration={1.0}>Your questions.</FlipText>
                  </span>
                  <span>
                    <span className="soft">
                      <FlipText duration={1.1} delay={0.12}>Clear answers.</FlipText>
                    </span>
                  </span>
                </h2>
                <p className="section__aside">
                  Not in the list? Tell us about your business below or call {BRAND_INFO.phone}.
                </p>
              </div>

              <div className="faq__list">
                <div className="faq__group">
                  <h3 className="faq__group-title">Positioning &amp; Fit</h3>
                  {FAQS.slice(0, 3).map((faq) => (
                    <details key={faq.q} className="qa" name="faq">
                      <summary>
                        {faq.q}
                        <span className="qa__icon" aria-hidden="true" />
                      </summary>
                      <p className="qa__answer">{faq.a}</p>
                    </details>
                  ))}
                </div>
                <div className="faq__group">
                  <h3 className="faq__group-title">Engagement &amp; Scope</h3>
                  {FAQS.slice(3).map((faq) => (
                    <details key={faq.q} className="qa" name="faq">
                      <summary>
                        {faq.q}
                        <span className="qa__icon" aria-hidden="true" />
                      </summary>
                      <p className="qa__answer">{faq.a}</p>
                    </details>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ── 7. Contact (miscstudio.nl .contact + .cform pattern) ── */}
        <section className="section" id="contact" data-surface="light" aria-labelledby="contact-title">
          <div className="shell contact">
            <div className="contact__head">
              <span className="eyebrow">Let&apos;s Talk Business</span>
              <h2 className="t-display lines" id="contact-title" data-reveal>
                <span>
                  <FlipText duration={1.05}>Tell us where</FlipText>
                </span>
                <span>
                  <span className="soft">
                    <FlipText duration={1.1} delay={0.12}>you want to grow.</FlipText>
                  </span>
                </span>
              </h2>
              <p className="section__aside">
                Every business has a different starting point. Tell us about yours — we&apos;ll take
                a closer look at your goals, challenges and opportunities and figure out what growth
                could look like together.
              </p>

              <div style={{ width: 'fit-content', borderRadius: '9999px', background: '#FFFFFF', padding: '0.5rem 1.1rem', border: '1px solid rgba(0,0,0,0.1)' }}>
                <GrowthMonksLogo />
              </div>

              <ul className="contact__facts">
                <li className="status">We reply within one working day</li>
                <li>
                  <a href={BRAND_INFO.phoneHref} style={{ fontWeight: 600, color: '#000000' }}>
                    Call: {BRAND_INFO.phone}
                  </a>
                </li>
                <li>
                  <a href={BRAND_INFO.emailHref} style={{ fontWeight: 500 }}>
                    {BRAND_INFO.email}
                  </a>
                </li>
                <li>{BRAND_INFO.address}</li>
              </ul>
            </div>

            <div className="contact__form" data-reveal>
              <form className="cform" onSubmit={handleContactSubmit}>
                <div className="cform__header">
                  <div>
                    <h3 className="cform__title">Tell Us Where You Want to Grow.</h3>
                    <p className="cform__subtitle">
                      No generic sales pitch. Just a meaningful conversation about your business.
                    </p>
                  </div>
                  <span className="cform__badge">Growth Call</span>
                </div>

                <div className="cform__row">
                  <div className="cfield">
                    <label className="cfield__label" htmlFor={`${formId}-name`}>
                      Your Name
                    </label>
                    <input id={`${formId}-name`} name="name" type="text" placeholder="e.g. Rajesh Sharma" required />
                  </div>
                  <div className="cfield">
                    <label className="cfield__label" htmlFor={`${formId}-phone`}>
                      Phone Number
                    </label>
                    <input id={`${formId}-phone`} name="phone" type="tel" placeholder="+91 98XXX XXXXX" required />
                  </div>
                </div>
                <div className="cform__row">
                  <div className="cfield">
                    <label className="cfield__label" htmlFor={`${formId}-email`}>
                      Work Email
                    </label>
                    <input id={`${formId}-email`} name="email" type="email" placeholder="you@company.in" required />
                  </div>
                  <div className="cfield">
                    <label className="cfield__label" htmlFor={`${formId}-biz`}>
                      Business / Brand Name &amp; Industry
                    </label>
                    <input id={`${formId}-biz`} name="brand" type="text" placeholder="e.g. Studio Oak · Fashion D2C" />
                  </div>
                </div>
                <div className="cfield">
                  <label className="cfield__label" htmlFor={`${formId}-budget`}>
                    Monthly growth investment
                  </label>
                  <span className="cfield__select">
                    <select id={`${formId}-budget`} name="budget" defaultValue="">
                      <option value="">Select your monthly growth range</option>
                      <option value="mid">₹40,000 – ₹1,00,000 / month</option>
                      <option value="premium">₹1,00,000 – ₹3,00,000 / month</option>
                      <option value="scale">₹3,00,000+ / month</option>
                      <option value="one-time">Website / Branding / AI Automation Project</option>
                    </select>
                  </span>
                </div>
                <div className="cfield">
                  <label className="cfield__label" htmlFor={`${formId}-message`}>
                    What are you looking to achieve?
                  </label>
                  <textarea
                    id={`${formId}-message`}
                    name="message"
                    rows={3}
                    placeholder="Share your website / Instagram URL and what growth looks like for your business…"
                    required
                  />
                </div>
                <fieldset className="cservice">
                  <legend className="cservice__legend">
                    Capabilities you&apos;re exploring <span className="cservice__hint">(select all that apply)</span>
                  </legend>
                  <div className="cservice__grid">
                    <label className="cservice__card">
                      <input type="checkbox" name="service[]" value="Performance & Leads" />
                      <span className="cservice__name">Performance &amp; Leads</span>
                      <span className="cservice__desc">Meta &amp; Google Ads, D2C &amp; funnels.</span>
                    </label>
                    <label className="cservice__card">
                      <input type="checkbox" name="service[]" value="Website & Branding" />
                      <span className="cservice__name">Website &amp; Branding</span>
                      <span className="cservice__desc">Conversion UX, stores &amp; creative.</span>
                    </label>
                    <label className="cservice__card">
                      <input type="checkbox" name="service[]" value="Content & AI Systems" />
                      <span className="cservice__name">Content &amp; AI Systems</span>
                      <span className="cservice__desc">Reels, shoots, WhatsApp &amp; CRM AI.</span>
                    </label>
                  </div>
                </fieldset>
                <div className="cform__foot">
                  <button
                    type="submit"
                    className={`btn cform__submit ${formState === 'sending' ? 'is-sending' : ''} ${formState === 'sent' ? 'is-sent' : ''}`}
                    data-variant="primary"
                  >
                    <span className="btn__copy cform__labels">
                      <span className="btn__label cform__submit-label">Let&apos;s Talk Growth</span>
                      <span className="btn__label cform__state cform__state--sending" aria-hidden="true">
                        Sending<i>.</i>
                        <i>.</i>
                        <i>.</i>
                      </span>
                      <span className="btn__label cform__state cform__state--sent" aria-hidden="true">
                        Enquiry Sent
                      </span>
                    </span>
                    <span className="btn__reveal" aria-hidden="true">
                      <span className="btn__copy">
                        <span className="btn__label">Let&apos;s Talk Growth</span>
                      </span>
                    </span>
                    <span className="btn__arrow" aria-hidden="true">
                      <svg className="cform__icon cform__icon--arrow" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3 8h10M9 4l4 4-4 4" />
                      </svg>
                      <svg className="cform__icon cform__icon--spin" viewBox="0 0 24 24" fill="none">
                        <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeOpacity=".2" strokeWidth="2.2" />
                        <path d="M12 3.5a8.5 8.5 0 0 1 8.5 8.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
                      </svg>
                      <svg className="cform__icon cform__icon--check" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M3.5 8.4l2.9 2.9 6.1-6.6" />
                      </svg>
                    </span>
                  </button>
                  <p className="cform__status" role="status" aria-live="polite" style={formState === 'error' ? { color: '#DC2626' } : undefined}>
                    {formState === 'sent'
                      ? 'Thank you! We will reply within one working day.'
                      : formState === 'error'
                        ? formError
                        : 'No spam, no pressure, no obligation.'}
                  </p>
                </div>
              </form>
            </div>
          </div>
        </section>

        <SeamDivider from="#F9F9F9" to="#000000" height={96} />

        {/* ── 8. Blog / Growth Insights (Dark #000000 Surface) ── */}
        <BlogSection onOpenEnquiry={openQuickEnquiry} />

        <SeamDivider from="#000000" to="#F9F9F9" height={96} />
      </main>

      {/* ── Centered Editorial CTA (Light #F9F9F9) + Architectural Dark Footer (#000000) ── */}
      <footer className="craft-footer-wrap">
        {/* Top Centered CTA Block */}
        <div className="cta-banner">
          <div className="shell cta-banner__inner">
            <p className="cta-banner__eyebrow">
              Your next stage of growth deserves more than another marketing campaign.
            </p>

            <h2 className="cta-banner__title">
              <FlipText duration={1.05}>READY TO BUILD</FlipText>
              <br />
              <FlipText duration={1.15} delay={0.12}>SOMETHING THAT GROWS</FlipText>
              <br />
              <span className="cta-banner__rotate-wrap">
                <span key={ctaPhraseIdx} className="cta-rotate-word">
                  {ROTATING_CTA_PHRASES[ctaPhraseIdx]}
                </span>
              </span>
            </h2>

            <div className="cta-banner__actions">
              <a
                href="#contact"
                className="cta-banner__btn-dark"
                onClick={(e) => {
                  e.preventDefault()
                  openQuickEnquiry('Final CTA · Let’s Build Growth')
                }}
              >
                <span>Let&apos;s Build Growth</span>
                <span className="cta-banner__btn-arrow">&rarr;</span>
              </a>
              <a
                href={BRAND_INFO.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="cta-banner__btn-light"
              >
                Talk To Our Team
              </a>
            </div>
          </div>
        </div>

        <SeamDivider from="#F9F9F9" to="#000000" height={96} />

        {/* Dark Architectural Footer (#000000) */}
        <div className="craft-footer">
          <div className="shell">
            {/* Top Row: 3 Nav Columns + Newsletter */}
            <div className="craft-footer__top">
              <div className="craft-footer__navs">
                <nav className="craft-footer__col" aria-label="Explore">
                  <Link000 href="#top" className="w-fit">
                    Home
                  </Link000>
                  <Link000 href="#work" className="w-fit">
                    Work
                  </Link000>
                  <Link000 href="#portfolio" className="w-fit">
                    Portfolio
                  </Link000>
                  <Link000 href="#approach" className="w-fit">
                    Services
                  </Link000>
                  <Link000 href="#process" className="w-fit">
                    Process
                  </Link000>
                  <Link000 href="#contact" className="w-fit">
                    Contact
                  </Link000>
                </nav>

                <nav className="craft-footer__col" aria-label="Growth">
                  <Link000 href="#pricing" className="w-fit">
                    Locations
                  </Link000>
                  <Link000 href="#faq" className="w-fit">
                    FAQs
                  </Link000>
                  {SERVICES.slice(0, 3).map((svc) => (
                    <a
                      key={svc.id}
                      href="#services-list"
                      onClick={(e) => {
                        e.preventDefault()
                        openServiceDetail(svc)
                      }}
                    >
                      {svc.title}
                    </a>
                  ))}
                </nav>

                <nav className="craft-footer__col" aria-label="Connect">
                  <Link002 href={BRAND_INFO.whatsappHref} className="w-fit">
                    WhatsApp
                  </Link002>
                  <Link000 href={BRAND_INFO.phoneHref} className="w-fit">
                    Call Us
                  </Link000>
                  <Link000 href={BRAND_INFO.emailHref} className="w-fit">
                    Email
                  </Link000>
                </nav>
              </div>

              <div className="craft-footer__newsletter">
                <h3 className="craft-footer__news-title">
                  STAY UPDATED WITH OUR
                  <br />
                  LATEST GROWTH INSIGHTS
                </h3>
                {newsletterSent ? (
                  <p className="craft-footer__news-done" role="status">
                    Subscribed — we&apos;ll send practical SEO &amp; ad insights, never spam.
                  </p>
                ) : (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault()
                      setNewsletterSent(true)
                    }}
                    className="craft-footer__news-form"
                  >
                    <label htmlFor={`${formId}-newsletter`} className="sr-only">
                      Enter your email
                    </label>
                    <input
                      id={`${formId}-newsletter`}
                      type="email"
                      required
                      placeholder="Enter your email"
                    />
                    <button type="submit">Subscribe</button>
                  </form>
                )}
              </div>
            </div>

            {/* Middle NAP Row */}
            <div className="craft-footer__nap">
              <div>
                <span className="craft-footer__nap-label">EMAIL</span>
                <a href={BRAND_INFO.emailHref} className="craft-footer__nap-val">
                  {BRAND_INFO.email}
                </a>
              </div>
              <div>
                <span className="craft-footer__nap-label">LOCATION</span>
                <p className="craft-footer__nap-val">{BRAND_INFO.address}</p>
              </div>
              <div>
                <span className="craft-footer__nap-label">CONTACT</span>
                <a href={BRAND_INFO.phoneHref} className="craft-footer__nap-val">
                  {BRAND_INFO.phone}
                </a>
              </div>
            </div>

            {/* Giant Interactive Particle Wordmark: THE GROWTH MONKS */}
            <FooterWordmarkParticles />

            {/* Bottom Copyright Bar */}
            <div className="craft-footer__bottom">
              <span>ALL COPYRIGHT RESERVED. &copy; {BRAND_INFO.name.toUpperCase()} 2026</span>
              <span>MUMBAI, INDIA &middot; WORKING GLOBALLY</span>
            </div>
          </div>
        </div>
      </footer>

      {/* ── Service / Industry Bottom Drawer (<dialog> bottom sheet with slide-up + BorderBeam + BlurFade) ── */}
      <dialog
        ref={detailDialogRef}
        closedby="any"
        aria-labelledby="detail-dialog-title"
        onClose={closeDetail}
        className="detail-dialog"
        style={{
          width: 'min(100vw, 64rem)',
          maxWidth: '100vw',
          maxHeight: '86svh',
          overflow: 'hidden',
          borderRadius: '1.75rem 1.75rem 0 0',
          background: '#000000',
          color: '#F9F9F9',
          border: '1px solid #333333',
          borderBottom: 'none',
          padding: 0,
          boxShadow: '0 -24px 80px rgba(0, 0, 0, 0.85)',
        }}
      >
        <BorderBeam colorFrom="#E85002" colorTo="#D9C3AB" size={200} duration={6} />
        {(selectedService || selectedIndustry) && (() => {
          const activeIndustry = selectedIndustry
            ? INDUSTRIES.find((ind) => ind.id === selectedIndustry.id) || selectedIndustry
            : null
          return (
          <div
            className="detail-drawer-scroll"
            style={{
              position: 'relative',
              zIndex: 1,
              maxHeight: '86svh',
              overflowY: 'auto',
              overscrollBehavior: 'contain',
              padding: '1.15rem 1.75rem 2rem',
            }}
          >
            {/* Bottom Drawer Handle Pill */}
            <div
              aria-hidden="true"
              style={{
                width: '3rem',
                height: '4px',
                borderRadius: '9999px',
                background: '#3A3A3A',
                margin: '0 auto 1.1rem',
              }}
            />

            {/* Subtle Pixel-Dot Accent Strip */}
            <div
              aria-hidden="true"
              style={{
                position: 'absolute',
                top: '-2rem',
                left: '-2rem',
                right: '-2rem',
                height: '56px',
                backgroundImage:
                  'radial-gradient(rgba(232, 80, 2, 0.28) 1.2px, transparent 1.2px)',
                backgroundSize: '6px 6px',
                WebkitMaskImage: 'linear-gradient(180deg, #000 0%, transparent 100%)',
                maskImage: 'linear-gradient(180deg, #000 0%, transparent 100%)',
                pointerEvents: 'none',
              }}
            />

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.75rem', fontFamily: 'monospace', color: '#E85002' }}>
                {selectedService ? selectedService.slug : activeIndustry.slug}
              </span>
              <button
                type="button"
                autoFocus
                onClick={closeDetail}
                aria-label="Close details"
                style={{
                  width: '2.25rem',
                  height: '2.25rem',
                  borderRadius: '9999px',
                  border: '1px solid #333333',
                  background: 'rgba(255,255,255,0.03)',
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

            <BlurFade key={selectedService?.id || activeIndustry?.id} delay={0.05} duration={0.38}>
              <h1 id="detail-dialog-title" style={{ marginTop: '1rem', fontSize: '1.75rem', fontWeight: 600, lineHeight: 1.15 }}>
                {selectedService ? selectedService.h1 : activeIndustry.h1}
              </h1>

              {selectedService ? (
                <>
                  <p style={{ marginTop: '0.75rem', fontSize: '0.95rem', lineHeight: 1.6, color: '#A7A7A7' }}>
                    {selectedService.story}
                  </p>
                  <ul style={{ marginTop: '1.25rem', display: 'grid', gap: '0.6rem', listStyle: 'none', padding: 0 }}>
                    {selectedService.included.map((item) => (
                      <li key={item} style={{ display: 'flex', gap: '0.6rem', fontSize: '0.9rem', color: '#F9F9F9' }}>
                        <CheckCircle2 className="w-4 h-4 text-[#E85002] shrink-0 mt-1" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div style={{ marginTop: '1.25rem', padding: '1rem', borderRadius: '1rem', background: '#111111', border: '1px solid #333333' }}>
                    <p style={{ fontSize: '0.8rem', fontWeight: 600, color: '#E85002' }}>{selectedService.faq.q}</p>
                    <p style={{ fontSize: '0.85rem', color: '#A7A7A7', marginTop: '0.25rem' }}>{selectedService.faq.a}</p>
                  </div>
                </>
              ) : (
                <div style={{ marginTop: '1.25rem', display: 'grid', gap: '1rem' }}>
                  <div style={{ padding: '1rem', borderRadius: '1rem', background: '#111111', border: '1px solid #333333' }}>
                    <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: '#E85002', fontWeight: 600 }}>
                      What We Do For You
                    </span>
                    {activeIndustry.whatWeDo?.length ? (
                      <ul style={{ marginTop: '0.5rem', display: 'grid', gap: '0.4rem', listStyle: 'none', padding: 0 }}>
                        {activeIndustry.whatWeDo.map((point) => (
                          <li key={point} style={{ display: 'flex', gap: '0.5rem', fontSize: '0.88rem', lineHeight: 1.5, color: '#F9F9F9' }}>
                            <span style={{ color: '#E85002', fontWeight: 700 }}>•</span>
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p style={{ marginTop: '0.35rem', fontSize: '0.95rem', lineHeight: 1.55, color: '#F9F9F9' }}>
                        {activeIndustry.fix}
                      </p>
                    )}
                  </div>

                  <div>
                    <span style={{ display: 'block', fontSize: '0.75rem', textTransform: 'uppercase', color: '#E85002', fontWeight: 600, marginBottom: '0.6rem' }}>
                      What You Will Get
                    </span>
                    <div
                      style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(11.5rem, 1fr))',
                        gap: '0.75rem',
                      }}
                    >
                      {activeIndustry.deliverables?.map((item) => (
                        <div
                          key={item.title}
                          style={{
                            padding: '0.9rem 1rem',
                            borderRadius: '1rem',
                            background: 'rgba(232,80,2,0.08)',
                            border: '1px solid rgba(232,80,2,0.45)',
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                            <CheckCircle2 className="w-4 h-4 text-[#E85002] shrink-0" />
                            <span style={{ fontSize: '0.92rem', fontWeight: 600, color: '#F9F9F9' }}>
                              {item.title}
                            </span>
                          </div>
                          {item.points?.length ? (
                            <ul style={{ marginTop: '0.45rem', display: 'grid', gap: '0.3rem', listStyle: 'none', padding: 0 }}>
                              {item.points.map((pt) => (
                                <li key={pt} style={{ display: 'flex', gap: '0.4rem', fontSize: '0.8rem', lineHeight: 1.45, color: '#D4D4D4' }}>
                                  <span style={{ color: '#E85002' }}>•</span>
                                  <span>{pt}</span>
                                </li>
                              ))}
                            </ul>
                          ) : (
                            <p style={{ marginTop: '0.35rem', fontSize: '0.82rem', lineHeight: 1.5, color: '#A7A7A7' }}>
                              {item.detail}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </BlurFade>

            <div style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'flex-end' }}>
              <button
                type="button"
                onClick={() =>
                  openQuickEnquiry(
                    selectedService ? selectedService.title : activeIndustry?.name || 'Growth Enquiry'
                  )
                }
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
                <span>Let&apos;s Build Growth</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
          )
        })()}
      </dialog>
        </>
      )}

      {/* ── Quick Enquiry Popup (<dialog> centered modal with BorderBeam) ── */}
      <dialog
        ref={enquiryDialogRef}
        closedby="any"
        aria-labelledby="enquiry-dialog-title"
        onClose={closeEnquiry}
        className="enquiry-dialog"
        style={{
          width: 'min(92vw, 34rem)',
          maxHeight: '88svh',
          overflow: 'hidden',
          borderRadius: '1.5rem',
          background: '#000000',
          color: '#F9F9F9',
          border: '1px solid #333333',
          padding: 0,
          boxShadow: '0 32px 90px rgba(0, 0, 0, 0.85)',
        }}
      >
        <BorderBeam colorFrom="#E85002" colorTo="#D9C3AB" size={180} duration={6} />
        <div
          className="detail-drawer-scroll"
          style={{
            position: 'relative',
            zIndex: 1,
            maxHeight: '88svh',
            overflowY: 'auto',
            overscrollBehavior: 'contain',
            padding: '1.75rem',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.75rem' }}>
            <span
              style={{
                fontSize: '0.72rem',
                fontFamily: 'monospace',
                textTransform: 'uppercase',
                letterSpacing: '0.06em',
                color: '#E85002',
              }}
            >
              Quick Enquiry &middot; {enquiryContext}
            </span>
            <button
              type="button"
              autoFocus
              onClick={closeEnquiry}
              aria-label="Close quick enquiry"
              style={{
                width: '2.25rem',
                height: '2.25rem',
                borderRadius: '9999px',
                border: '1px solid #333333',
                background: 'rgba(255,255,255,0.03)',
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

          <h2
            id="enquiry-dialog-title"
            style={{ marginTop: '0.85rem', fontSize: '1.55rem', fontWeight: 600, lineHeight: 1.18 }}
          >
            Tell us where you want to grow.
          </h2>
          <p style={{ marginTop: '0.45rem', fontSize: '0.88rem', lineHeight: 1.5, color: '#A7A7A7' }}>
            No generic sales pitch. Share a few details and we&apos;ll get back within 1 working day.
          </p>

          {quickFormState === 'sent' ? (
            <div
              style={{
                marginTop: '1.35rem',
                padding: '1.25rem',
                borderRadius: '1rem',
                background: 'rgba(232, 80, 2, 0.1)',
                border: '1px solid rgba(232, 80, 2, 0.45)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#F9F9F9', fontWeight: 600 }}>
                <CheckCircle2 className="w-5 h-5 text-[#E85002]" />
                <span>Enquiry Received — We&apos;ll reach out shortly!</span>
              </div>
              <p style={{ marginTop: '0.5rem', fontSize: '0.85rem', color: '#D4D4D4', lineHeight: 1.5 }}>
                Need an immediate response? Message our growth team directly on WhatsApp.
              </p>
              <div style={{ marginTop: '1rem', display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
                <a
                  href={BRAND_INFO.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.45rem',
                    borderRadius: '9999px',
                    background: '#E85002',
                    color: '#F9F9F9',
                    padding: '0.65rem 1.25rem',
                    fontSize: '0.82rem',
                    fontWeight: 600,
                  }}
                >
                  <span>Chat on WhatsApp</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <button
                  type="button"
                  onClick={closeEnquiry}
                  style={{
                    borderRadius: '9999px',
                    border: '1px solid #333333',
                    background: 'transparent',
                    color: '#F9F9F9',
                    padding: '0.65rem 1.25rem',
                    fontSize: '0.82rem',
                    fontWeight: 500,
                    cursor: 'pointer',
                  }}
                >
                  Done
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleQuickEnquirySubmit} style={{ marginTop: '1.25rem', display: 'grid', gap: '0.85rem' }}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(12rem, 1fr))', gap: '0.75rem' }}>
                <div>
                  <label htmlFor={`${formId}-q-name`} style={{ display: 'block', fontSize: '0.75rem', color: '#A7A7A7', marginBottom: '0.3rem' }}>
                    Your Name *
                  </label>
                  <input
                    id={`${formId}-q-name`}
                    name="name"
                    type="text"
                    required
                    placeholder="e.g. Rajesh Sharma"
                    style={{
                      width: '100%',
                      borderRadius: '0.75rem',
                      border: '1px solid #333333',
                      background: '#111111',
                      color: '#F9F9F9',
                      padding: '0.65rem 0.85rem',
                      fontSize: '0.88rem',
                    }}
                  />
                </div>
                <div>
                  <label htmlFor={`${formId}-q-phone`} style={{ display: 'block', fontSize: '0.75rem', color: '#A7A7A7', marginBottom: '0.3rem' }}>
                    Phone / WhatsApp *
                  </label>
                  <input
                    id={`${formId}-q-phone`}
                    name="phone"
                    type="tel"
                    required
                    placeholder="+91 98XXX XXXXX"
                    style={{
                      width: '100%',
                      borderRadius: '0.75rem',
                      border: '1px solid #333333',
                      background: '#111111',
                      color: '#F9F9F9',
                      padding: '0.65rem 0.85rem',
                      fontSize: '0.88rem',
                    }}
                  />
                </div>
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(12rem, 1fr))', gap: '0.75rem' }}>
                <div>
                  <label htmlFor={`${formId}-q-email`} style={{ display: 'block', fontSize: '0.75rem', color: '#A7A7A7', marginBottom: '0.3rem' }}>
                    Work Email
                  </label>
                  <input
                    id={`${formId}-q-email`}
                    name="email"
                    type="email"
                    placeholder="you@company.in"
                    style={{
                      width: '100%',
                      borderRadius: '0.75rem',
                      border: '1px solid #333333',
                      background: '#111111',
                      color: '#F9F9F9',
                      padding: '0.65rem 0.85rem',
                      fontSize: '0.88rem',
                    }}
                  />
                </div>
                <div>
                  <label htmlFor={`${formId}-q-brand`} style={{ display: 'block', fontSize: '0.75rem', color: '#A7A7A7', marginBottom: '0.3rem' }}>
                    Business / Brand Name
                  </label>
                  <input
                    id={`${formId}-q-brand`}
                    name="brand"
                    type="text"
                    placeholder="e.g. Studio Oak"
                    style={{
                      width: '100%',
                      borderRadius: '0.75rem',
                      border: '1px solid #333333',
                      background: '#111111',
                      color: '#F9F9F9',
                      padding: '0.65rem 0.85rem',
                      fontSize: '0.88rem',
                    }}
                  />
                </div>
              </div>

              <div>
                <label htmlFor={`${formId}-q-goal`} style={{ display: 'block', fontSize: '0.75rem', color: '#A7A7A7', marginBottom: '0.3rem' }}>
                  What are you looking to achieve? *
                </label>
                <textarea
                  id={`${formId}-q-goal`}
                  name="message"
                  rows={3}
                  required
                  placeholder="Share your website/Instagram link & your growth goal…"
                  style={{
                    width: '100%',
                    borderRadius: '0.75rem',
                    border: '1px solid #333333',
                    background: '#111111',
                    color: '#F9F9F9',
                    padding: '0.65rem 0.85rem',
                    fontSize: '0.88rem',
                    resize: 'vertical',
                  }}
                />
              </div>

              {quickFormState === 'error' && quickFormError && (
                <p style={{ margin: 0, fontSize: '0.82rem', color: '#FF6B4A' }}>
                  {quickFormError}
                </p>
              )}

              <div style={{ marginTop: '0.25rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '0.75rem' }}>
                <span style={{ fontSize: '0.75rem', color: '#8A8A8A' }}>
                  Or call {BRAND_INFO.phone}
                </span>
                <button
                  type="submit"
                  disabled={quickFormState === 'sending'}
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
                    opacity: quickFormState === 'sending' ? 0.75 : 1,
                  }}
                >
                  <span>{quickFormState === 'sending' ? 'Sending...' : "Let's Talk Growth"}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}
        </div>
      </dialog>
    </>
  )
}
