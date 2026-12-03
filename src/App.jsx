import React, { useEffect, useId, useRef, useState } from 'react'
import { ArrowRight, CheckCircle2, X } from 'lucide-react'
import { HeroParticles } from '@/components/HeroParticles'
import { SeamDivider } from '@/components/SeamDivider'
import { ProcessDial } from '@/components/ProcessDial'
import { WorkOrbit } from '@/components/WorkOrbit'
import { IntroLoader } from '@/components/IntroLoader'
import { ClientLogoCarousel } from '@/components/ClientLogoCarousel'
import { PixelCursor } from '@/components/PixelCursor'
import { FooterWordmarkParticles } from '@/components/FooterWordmarkParticles'
import { WaveGridBackground } from '@/components/ui/wave-grid-background'
import { BlurFade } from '@/components/ui/blur-fade'
import { BorderBeam } from '@/components/ui/border-beam'
import { FlipText } from '@/components/ui/flip-text'
import { Link000, Link002 } from '@/components/ui/skiper-ui/skiper40'
import {
  BRAND_INFO,
  CASE_STUDIES,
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
  'WILL REMEMBER?',
  "CAN'T IGNORE?",
  'TURN INTO SALES?',
  'SCALE EVERY MONTH?',
]

export default function App() {
  const [selectedService, setSelectedService] = useState(null)
  const [selectedIndustry, setSelectedIndustry] = useState(null)
  const [ctaPhraseIdx, setCtaPhraseIdx] = useState(0)
  const [newsletterSent, setNewsletterSent] = useState(false)
  const [istTime, setIstTime] = useState('--:--')
  const [formState, setFormState] = useState('idle') // idle | sending | sent

  const menuDialogRef = useRef(null)
  const detailDialogRef = useRef(null)
  const formId = useId()

  useDialogLightDismiss(menuDialogRef)
  useDialogLightDismiss(detailDialogRef, () => {
    setSelectedService(null)
    setSelectedIndustry(null)
  })

  // Live Mumbai (IST) clock in hero__meta like miscstudio.nl
  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(new Date())
        setIstTime(formatted)
      } catch {
        setIstTime('18:00')
      }
    }
    updateClock()
    const id = setInterval(updateClock, 30000)
    return () => clearInterval(id)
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
  }, [])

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

  const handleContactSubmit = (e) => {
    e.preventDefault()
    setFormState('sending')
    setTimeout(() => {
      setFormState('sent')
      e.target.reset()
      setTimeout(() => setFormState('idle'), 4000)
    }, 650)
  }

  const toolsMarquee = [
    'SEO Services',
    'Google Ads',
    'Meta Ads',
    'Local SEO',
    'Google Business Profile',
    'B2B Lead Gen',
    'React & Vite',
    'WordPress',
    'WhatsApp Funnels',
    'Reels & Video',
    'Core Web Vitals',
    'GA4 & Tag Manager',
    'Brand Identity',
    'Content Marketing',
  ]

  const wordmarkLetters = 'THE GROWTH MONKS'.split('')

  return (
    <>
      <PixelCursor />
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
          <a className="header-control header-control--cta" aria-label="Free Audit" href="#contact">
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
            <a href="#pricing" onClick={closeMenu} style={{ '--i': 4 }}>
              <span className="menu__index">05</span>
              <span>Growth Tracks</span>
            </a>
            <a href="#faq" onClick={closeMenu} style={{ '--i': 5 }}>
              <span className="menu__index">06</span>
              <span>FAQ</span>
            </a>
            <a href="#contact" onClick={closeMenu} style={{ '--i': 6 }}>
              <span className="menu__index">07</span>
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
            <p className="hero__meta">
              <span className="status">Accepting new growth clients</span>
              <span>Virar East, Mumbai</span>
              <span>
                <time>{istTime}</time> in Mumbai
              </span>
            </p>

            <BlurFade delay={0.08} duration={0.5} className="hero__title">
              <h1>
                <FlipText duration={1.15}>Digital Marketing Agency in Vasai-Virar.</FlipText>{' '}
                <span className="sheen">
                  That turns clicks into enquiries, calls and sales across Mumbai &amp; India.
                </span>
              </h1>
            </BlurFade>

            <BlurFade delay={0.18} duration={0.5} className="hero__offer">
              <div className="btn-pair">
                <a className="btn" data-variant="primary" href="#contact">
                  <span className="btn__copy">
                    <span className="btn__label">Get My Free Growth Audit</span>
                    <span className="btn__caption">Free audit &middot; Reply in 1 working day</span>
                  </span>
                  <span className="btn__reveal" aria-hidden="true">
                    <span className="btn__copy">
                      <span className="btn__label">Get My Free Growth Audit</span>
                      <span className="btn__caption">Free audit &middot; Reply in 1 working day</span>
                    </span>
                  </span>
                  <span className="btn__arrow" aria-hidden="true">
                    <ArrowSvg />
                  </span>
                </a>
                <a
                  className="btn"
                  data-variant="secondary"
                  href={BRAND_INFO.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span className="btn__copy">
                    <span className="btn__label">WhatsApp Us</span>
                  </span>
                  <span className="btn__reveal" aria-hidden="true">
                    <span className="btn__copy">
                      <span className="btn__label">WhatsApp Us</span>
                    </span>
                  </span>
                  <span className="btn__arrow" aria-hidden="true">
                    <ArrowSvg />
                  </span>
                </a>
              </div>
            </BlurFade>
          </div>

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
            <h2 className="sr-only" id="approach-title">
              Approach &amp; Why The Growth Monks
            </h2>
            <p className="statement" style={{ marginBottom: 'var(--space-2xl)' }}>
              <FlipText duration={1.1}>Marketing should pay for itself.</FlipText> Most agencies hand you reports full of likes — we
              connect every rupee you spend to{' '}
              <span className="accent">a lead, call or sale you can count.</span>
            </p>

            <div className="bento">
              <article className="card bento__lead relative overflow-hidden" data-reveal>
                <BorderBeam colorFrom="#E85002" colorTo="#F16001" size={140} duration={8} />
                <div style={{ width: 'fit-content', borderRadius: '9999px', background: '#FFFFFF', padding: '0.5rem 1.1rem' }}>
                  <GrowthMonksLogo />
                </div>
                <div style={{ display: 'grid', gap: 'var(--space-sm)' }}>
                  <h3 className="t-narrative balance">
                    <FlipText duration={1.0}>One team.</FlipText>
                    <br />
                    <span className="soft">Every growth channel under one roof.</span>
                  </h3>
                  <p>
                    Based in Virar East, serving Vasai-Virar, Mumbai and India. Trusted by
                    manufacturers, clinics, institutes and local brands including{' '}
                    {BRAND_INFO.trustedClients.join(', ')}.
                  </p>
                </div>
                <div className="bento__foot">
                  <a className="btn btn--compact" data-variant="secondary" href="#services-list">
                    <span className="btn__copy">
                      <span className="btn__label">Explore 7 services</span>
                    </span>
                    <span className="btn__reveal" aria-hidden="true">
                      <span className="btn__copy">
                        <span className="btn__label">Explore 7 services</span>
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
                    <span className="soft">Outcome-led execution.</span>
                  </h3>
                  <p>{reason.body}</p>
                </article>
              ))}

              <article className="card bento__full" data-reveal id="services-list">
                <div className="section__head" style={{ margin: 0 }}>
                  <h3 className="t-heading">
                    <FlipText duration={1.05}>Seven ways we grow your business.</FlipText>
                    <br />
                    <span className="soft">Click any capability to inspect deliverables &amp; FAQ.</span>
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

        {/* ── 5. Growth Tracks / Pricing (miscstudio.nl Paper Surface + .plans) ── */}
        <section className="section" id="pricing" data-surface="paper" aria-labelledby="pricing-title">
          <div className="shell">
            <div className="section__head">
              <div className="section__intro">
                <span className="eyebrow">Where &amp; How We Engage</span>
                <h2 className="t-display lines" id="pricing-title" data-reveal>
                  <span>
                    <FlipText duration={1.0}>Choose.</FlipText>
                  </span>
                  <span>
                    <span className="soft">
                      <FlipText duration={1.1} delay={0.12}>Your growth track.</FlipText>
                    </span>
                  </span>
                </h2>
              </div>
              <p className="section__aside" data-reveal>
                Built for small and mid-size budgets. We start where the return is highest and
                expand only when the numbers justify it.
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
                    <span className="plan__from">Local Dominance</span>
                    <span className="plan__amount plan__amount--text">Virar &middot; Vasai</span>
                  </div>
                </div>
                <div className="plan__body">
                  <p className="plan__desc">{LOCATIONS[0].summary}</p>
                  <ul className="checklist">
                    {LOCATIONS[0].highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                  <a className="btn btn--block" data-variant="grey" href="#contact">
                    <span className="btn__copy">
                      <span className="btn__label">Start Local Growth</span>
                    </span>
                    <span className="btn__reveal" aria-hidden="true">
                      <span className="btn__copy">
                        <span className="btn__label">Start Local Growth</span>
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
                    <span className="plan__badge">Full-Funnel Scale</span>
                  </div>
                  <div className="plan__price">
                    <span className="plan__from">Performance Team</span>
                    <span className="plan__amount plan__amount--text">SEO + Ads + Web</span>
                  </div>
                </div>
                <div className="plan__body">
                  <p className="plan__desc">{LOCATIONS[1].summary}</p>
                  <ul className="checklist">
                    {LOCATIONS[1].highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                  <a className="btn btn--block" data-variant="primary" href="#contact">
                    <span className="btn__copy">
                      <span className="btn__label">Book Mumbai Strategy Call</span>
                    </span>
                    <span className="btn__reveal" aria-hidden="true">
                      <span className="btn__copy">
                        <span className="btn__label">Book Mumbai Strategy Call</span>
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
                    <span className="plan__from">Remote-First</span>
                    <span className="plan__amount plan__amount--text">Pan-India &amp; Export</span>
                  </div>
                </div>
                <div className="plan__body">
                  <p className="plan__desc">{LOCATIONS[2].summary}</p>
                  <ul className="checklist">
                    {LOCATIONS[2].highlights.map((h) => (
                      <li key={h}>{h}</li>
                    ))}
                  </ul>
                  <a className="btn btn--block" data-variant="ink" href="#contact">
                    <span className="btn__copy">
                      <span className="btn__label">Request National Roadmap</span>
                    </span>
                    <span className="btn__reveal" aria-hidden="true">
                      <span className="btn__copy">
                        <span className="btn__label">Request National Roadmap</span>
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
                <span className="eyebrow">FAQ</span>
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
                  Not in the list? Ask it in the audit form below or call {BRAND_INFO.phone}.
                </p>
              </div>

              <div className="faq__list">
                <div className="faq__group">
                  <h3 className="faq__group-title">Agency &amp; Audit</h3>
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
                  <h3 className="faq__group-title">Coverage &amp; Ownership</h3>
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
              <span className="eyebrow">Free Growth Audit</span>
              <h2 className="t-display lines" id="contact-title" data-reveal>
                <span>
                  <FlipText duration={1.05}>Tired of mumbo jumbo?</FlipText>
                </span>
                <span>
                  <span className="soft">
                    <FlipText duration={1.1} delay={0.12}>Let&apos;s speak growth.</FlipText>
                  </span>
                </span>
              </h2>
              <p className="section__aside">
                Tell us your goal. We will review your website, Google Business Profile, ads and
                social pages — and show you the plan, price and timeline.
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
                    <h3 className="cform__title">Tell Us Your Goal. We&apos;ll Show You the Plan.</h3>
                    <p className="cform__subtitle">
                      Get your custom growth roadmap within 2 working days.
                    </p>
                  </div>
                  <span className="cform__badge">Free Audit</span>
                </div>

                <div className="cform__row">
                  <div className="cfield">
                    <label className="cfield__label" htmlFor={`${formId}-name`}>
                      Your name
                    </label>
                    <input id={`${formId}-name`} type="text" placeholder="e.g. Rajesh Sharma" required />
                  </div>
                  <div className="cfield">
                    <label className="cfield__label" htmlFor={`${formId}-phone`}>
                      Phone / WhatsApp
                    </label>
                    <input id={`${formId}-phone`} type="tel" placeholder="+91 98XXX XXXXX" required />
                  </div>
                </div>
                <div className="cform__row">
                  <div className="cfield">
                    <label className="cfield__label" htmlFor={`${formId}-email`}>
                      Work email
                    </label>
                    <input id={`${formId}-email`} type="email" placeholder="you@company.in" required />
                  </div>
                  <div className="cfield">
                    <label className="cfield__label" htmlFor={`${formId}-biz`}>
                      Business type / City
                    </label>
                    <input id={`${formId}-biz`} type="text" placeholder="e.g. Manufacturer, Virar" />
                  </div>
                </div>
                <div className="cfield">
                  <label className="cfield__label" htmlFor={`${formId}-budget`}>
                    Monthly marketing budget
                  </label>
                  <span className="cfield__select">
                    <select id={`${formId}-budget`} defaultValue="">
                      <option value="">Select your monthly budget range</option>
                      <option value="starter">Under ₹25,000 / month</option>
                      <option value="growth">₹25,000 – ₹50,000 / month</option>
                      <option value="scale">₹50,000 – ₹1,00,000 / month</option>
                      <option value="enterprise">₹1,00,000+ / month</option>
                      <option value="one-time">One-time Website / Branding Project</option>
                    </select>
                  </span>
                </div>
                <div className="cfield">
                  <label className="cfield__label" htmlFor={`${formId}-message`}>
                    Your 90-day growth goal
                  </label>
                  <textarea
                    id={`${formId}-message`}
                    rows={3}
                    placeholder="Tell us what leads, calls or sales you want in the next 90 days…"
                    required
                  />
                </div>
                <fieldset className="cservice">
                  <legend className="cservice__legend">
                    What services do you need? <span className="cservice__hint">(select all that apply)</span>
                  </legend>
                  <div className="cservice__grid">
                    <label className="cservice__card">
                      <input type="checkbox" name="service" value="seo" />
                      <span className="cservice__name">SEO &amp; Local Maps</span>
                      <span className="cservice__desc">Page-one Google &amp; GBP rankings.</span>
                    </label>
                    <label className="cservice__card">
                      <input type="checkbox" name="service" value="ads" />
                      <span className="cservice__name">Google &amp; Meta Ads</span>
                      <span className="cservice__desc">Leads and WhatsApp enquiries.</span>
                    </label>
                    <label className="cservice__card">
                      <input type="checkbox" name="service" value="web" />
                      <span className="cservice__name">Website &amp; Branding</span>
                      <span className="cservice__desc">Fast sites &amp; brand systems.</span>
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
                      <span className="btn__label cform__submit-label">Get My Free Growth Audit</span>
                      <span className="btn__label cform__state cform__state--sending" aria-hidden="true">
                        Sending<i>.</i>
                        <i>.</i>
                        <i>.</i>
                      </span>
                      <span className="btn__label cform__state cform__state--sent" aria-hidden="true">
                        Audit Requested
                      </span>
                    </span>
                    <span className="btn__reveal" aria-hidden="true">
                      <span className="btn__copy">
                        <span className="btn__label">Get My Free Growth Audit</span>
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
                  <p className="cform__status" role="status" aria-live="polite">
                    {formState === 'sent'
                      ? 'Thank you! We will reply within one working day.'
                      : 'No spam, no pressure, no obligation.'}
                  </p>
                </div>
              </form>
            </div>
          </div>
        </section>
      </main>

      {/* ── Centered Editorial CTA (Light #F9F9F9) + Architectural Dark Footer (#000000) ── */}
      <footer className="craft-footer-wrap">
        {/* Top Centered CTA Block */}
        <div className="cta-banner">
          <div className="shell cta-banner__inner">
            <p className="cta-banner__eyebrow">
              We design and run performance marketing built to bring enquiries, calls and sales.
            </p>

            <h2 className="cta-banner__title">
              <FlipText duration={1.05}>READY TO BUILD</FlipText>
              <br />
              <FlipText duration={1.15} delay={0.12}>GROWTH YOUR CUSTOMERS</FlipText>
              <br />
              <span className="cta-banner__rotate-wrap">
                <span key={ctaPhraseIdx} className="cta-rotate-word">
                  {ROTATING_CTA_PHRASES[ctaPhraseIdx]}
                </span>
              </span>
            </h2>

            <div className="cta-banner__actions">
              <a href="#contact" className="cta-banner__btn-dark">
                <span>Let&apos;s Grow Together</span>
                <span className="cta-banner__btn-arrow">&rarr;</span>
              </a>
              <a
                href={BRAND_INFO.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="cta-banner__btn-light"
              >
                WhatsApp Us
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
              <span>VASAI-VIRAR &middot; MUMBAI &middot; INDIA</span>
            </div>
          </div>
        </div>
      </footer>

      {/* ── Service / Industry Detail Dialog (<dialog> with @starting-style blur + BorderBeam + BlurFade) ── */}
      <dialog
        ref={detailDialogRef}
        closedby="any"
        aria-labelledby="detail-dialog-title"
        onClose={closeDetail}
        className="detail-dialog overflow-hidden"
        style={{
          width: 'min(92vw, 38rem)',
          borderRadius: '1.5rem',
          background: '#000000',
          color: '#F9F9F9',
          border: '1px solid #333333',
          padding: '2rem',
          boxShadow: '0 32px 90px rgba(0, 0, 0, 0.75)',
        }}
      >
        <BorderBeam colorFrom="#E85002" colorTo="#D9C3AB" size={180} duration={6} />
        {(selectedService || selectedIndustry) && (
          <div style={{ position: 'relative', zIndex: 1 }}>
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
                {selectedService ? selectedService.slug : selectedIndustry.slug}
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

            <BlurFade key={selectedService?.id || selectedIndustry?.id} delay={0.05} duration={0.38}>
              <h1 id="detail-dialog-title" style={{ marginTop: '1rem', fontSize: '1.75rem', fontWeight: 600, lineHeight: 1.15 }}>
                {selectedService ? selectedService.h1 : selectedIndustry.h1}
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
                    <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: '#646464', fontWeight: 600 }}>
                      The Pain
                    </span>
                    <p style={{ marginTop: '0.35rem', fontSize: '0.95rem', color: '#F9F9F9' }}>
                      {selectedIndustry.pain}
                    </p>
                  </div>
                  <div style={{ padding: '1rem', borderRadius: '1rem', background: 'rgba(232,80,2,0.12)', border: '1px solid #E85002' }}>
                    <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', color: '#E85002', fontWeight: 600 }}>
                      The Growth Monks Fix
                    </span>
                    <p style={{ marginTop: '0.35rem', fontSize: '0.95rem', color: '#F9F9F9' }}>
                      {selectedIndustry.fix}
                    </p>
                  </div>
                </div>
              )}
            </BlurFade>

            <div style={{ marginTop: '1.5rem', display: 'flex', justifyContent: 'flex-end' }}>
              <a
                href="#contact"
                onClick={closeDetail}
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
                }}
              >
                <span>Get My Free Growth Audit</span>
                <ArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        )}
      </dialog>
    </>
  )
}
