import React from 'react'
import { ArrowRight } from 'lucide-react'
import { BorderBeam } from '@/components/ui/border-beam'
import { FlipText } from '@/components/ui/flip-text'
import { PORTFOLIO_CATEGORIES } from '@/data/portfolioData'

function ToolIcon({ id }) {
  switch (id) {
    case 'meta':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="#0081FB" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round">
          <path d="M4 15.5c0-3.2 2-6.5 4.2-6.5 2 0 3.2 2.4 3.8 3.6.6-1.2 1.8-3.6 3.8-3.6 2.2 0 4.2 3.3 4.2 6.5 0 2-1.2 3-2.6 3-1.7 0-2.9-1.6-4.4-4.2l-1-1.7-1 1.7C9.5 16.9 8.3 18.5 6.6 18.5 5.2 18.5 4 17.5 4 15.5z" />
        </svg>
      )
    case 'gads':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
          <path d="M5.2 18.5L11.5 6.2a1.8 1.8 0 0 1 3.2 1.6L8.4 20.1a1.8 1.8 0 0 1-3.2-1.6z" fill="#FBBC04" />
          <path d="M18.8 18.5L12.5 6.2a1.8 1.8 0 0 0-3.2 1.6l6.3 12.3a1.8 1.8 0 0 0 3.2-1.6z" fill="#4285F4" />
          <circle cx="6.8" cy="18.8" r="2.2" fill="#34A853" />
        </svg>
      )
    case 'ga4':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
          <rect x="16" y="4" width="3.5" height="16" rx="1.75" fill="#F9AB00" />
          <rect x="10.25" y="10" width="3.5" height="10" rx="1.75" fill="#E37400" />
          <circle cx="6.25" cy="18" r="2" fill="#E37400" />
        </svg>
      )
    case 'gtm':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="#4285F4" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M12 4L4 12l8 8 8-8-8-8z" />
          <circle cx="12" cy="12" r="2.2" fill="#8AB4F8" stroke="none" />
        </svg>
      )
    case 'figma':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
          <path d="M9 4h3v5H9a2.5 2.5 0 0 1 0-5z" fill="#F24E1E" />
          <path d="M12 4h3a2.5 2.5 0 0 1 0 5h-3V4z" fill="#FF7262" />
          <path d="M9 9.5h3v5H9a2.5 2.5 0 0 1 0-5z" fill="#A259FF" />
          <circle cx="14.5" cy="12" r="2.5" fill="#1ABCFE" />
          <path d="M9 15h3v2.5A2.5 2.5 0 1 1 9 15z" fill="#0ACF83" />
        </svg>
      )
    case 'ps':
      return (
        <span style={{ fontSize: '0.78rem', fontWeight: 800, color: '#31A8FF', letterSpacing: '-0.03em' }}>
          Ps
        </span>
      )
    case 'ai':
      return (
        <span style={{ fontSize: '0.78rem', fontWeight: 800, color: '#FF9A00', letterSpacing: '-0.03em' }}>
          Ai
        </span>
      )
    case 'canva':
      return (
        <span style={{ fontSize: '0.76rem', fontWeight: 800, color: '#00C4CC', fontStyle: 'italic' }}>
          Cv
        </span>
      )
    case 'pr':
      return (
        <span style={{ fontSize: '0.78rem', fontWeight: 800, color: '#9999FF', letterSpacing: '-0.03em' }}>
          Pr
        </span>
      )
    case 'ae':
      return (
        <span style={{ fontSize: '0.78rem', fontWeight: 800, color: '#CF96FD', letterSpacing: '-0.03em' }}>
          Ae
        </span>
      )
    case 'davinci':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
          <circle cx="12" cy="7.5" r="2.7" fill="#FF5A5F" />
          <circle cx="8" cy="15.5" r="2.7" fill="#34D399" />
          <circle cx="16" cy="15.5" r="2.7" fill="#60A5FA" />
        </svg>
      )
    case 'reels':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="#E85002" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3.5" y="4.5" width="17" height="15" rx="4" />
          <path d="M10 9.5l5 2.5-5 2.5v-5z" fill="#E85002" stroke="none" />
        </svg>
      )
    case 'react':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="#61DAFB" strokeWidth="1.5">
          <circle cx="12" cy="12" r="2" fill="#61DAFB" stroke="none" />
          <ellipse cx="12" cy="12" rx="9" ry="3.5" />
          <ellipse cx="12" cy="12" rx="9" ry="3.5" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9" ry="3.5" transform="rotate(120 12 12)" />
        </svg>
      )
    case 'next':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="#F9F9F9" strokeWidth="2" strokeLinecap="round">
          <circle cx="12" cy="12" r="8.5" strokeOpacity="0.4" />
          <path d="M9 15.5V8.5l6.5 8.5M15 8.5v4.5" />
        </svg>
      )
    case 'shopify':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none" stroke="#95BF47" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M6 8h12l1 12H5L6 8z" />
          <path d="M9 8V6a3 3 0 0 1 6 0v2" />
        </svg>
      )
    case 'tailwind':
      return (
        <svg viewBox="0 0 24 24" className="w-5 h-5" fill="#38BDF8">
          <path d="M12 6c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C13.39 10.84 14.53 12 17 12c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C15.61 7.16 14.47 6 12 6zM7 12c-2.67 0-4.33 1.33-5 4 1-1.33 2.17-1.83 3.5-1.5.76.19 1.31.74 1.91 1.35C8.39 16.84 9.53 18 12 18c2.67 0 4.33-1.33 5-4-1 1.33-2.17 1.83-3.5 1.5-.76-.19-1.31-.74-1.91-1.35C10.61 13.16 9.47 12 7 12z" />
        </svg>
      )
    default:
      return null
  }
}

const REST_ROTATIONS = ['-7deg', '-2deg', '2deg', '7deg']
const HOVER_ROTATIONS = ['-8deg', '-3deg', '3deg', '8deg']
const HOVER_Y = ['-22px', '-28px', '-28px', '-22px']

export function PortfolioSection({ onSelectCategory }) {
  return (
    <section
      className="section"
      id="portfolio"
      data-surface="void"
      data-seam
      aria-labelledby="portfolio-title"
    >
      <div className="grain" aria-hidden="true" />
      <div className="shell">
        <div className="section__head">
          <div className="section__intro">
            <span className="eyebrow">Portfolio</span>
            <h2 className="t-display lines" id="portfolio-title" data-reveal>
              <span>
                <FlipText duration={1.0}>Selected work.</FlipText>
              </span>
              <span>
                <span className="soft">
                  <FlipText duration={1.1} delay={0.12}>Built to perform.</FlipText>
                </span>
              </span>
            </h2>
          </div>
          <p className="section__aside" data-reveal>
            Explore our work across Performance Ads, Graphics, Videos, and Web Development.
          </p>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(17.5rem, 1fr))',
            gap: '1.25rem',
          }}
        >
          {PORTFOLIO_CATEGORIES.map((item) => (
            <div key={item.id} className="portfolio-card-wrap">
              {/* Ambient orange glow behind the popped-up tools */}
              <div className="portfolio-tools-glow" aria-hidden="true" />

              {/* Tool icons peeking from behind the top edge & fanning up in an arc on hover */}
              <div className="portfolio-tools-dock" aria-hidden="true">
                {item.tools.map((tool, tIdx) => (
                  <div
                    key={tool.id}
                    className="portfolio-tool-badge"
                    title={tool.label}
                    style={{
                      '--i': tIdx,
                      '--rest-rot': REST_ROTATIONS[tIdx] || '0deg',
                      '--hover-rot': HOVER_ROTATIONS[tIdx] || '0deg',
                      '--hover-y': HOVER_Y[tIdx] || '-24px',
                    }}
                  >
                    <ToolIcon id={tool.id} />
                  </div>
                ))}
              </div>

              <article
                className="portfolio-card relative overflow-hidden"
                style={{
                  padding: '1.75rem',
                  borderRadius: '1.35rem',
                  border: '1px solid #262626',
                  background: 'linear-gradient(180deg, #0D0D0D 0%, #050505 100%)',
                  color: '#F9F9F9',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '1.5rem',
                }}
              >
                <BorderBeam colorFrom="#E85002" colorTo="#F16001" size={120} duration={9} />

                <div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      fontSize: '0.72rem',
                      fontFamily: 'monospace',
                      letterSpacing: '0.08em',
                      color: '#E85002',
                      fontWeight: 600,
                    }}
                  >
                    <span>{item.num}</span>
                  </div>

                  <h3
                    style={{
                      marginTop: '0.9rem',
                      fontSize: '1.45rem',
                      fontWeight: 600,
                      lineHeight: 1.2,
                      color: '#F9F9F9',
                    }}
                  >
                    {item.title}
                  </h3>

                  <p
                    style={{
                      marginTop: '0.45rem',
                      fontSize: '0.78rem',
                      color: '#E85002',
                      fontWeight: 500,
                    }}
                  >
                    {item.subtitle}
                  </p>

                  <p
                    style={{
                      marginTop: '0.85rem',
                      fontSize: '0.9rem',
                      lineHeight: 1.55,
                      color: '#A7A7A7',
                    }}
                  >
                    {item.description}
                  </p>
                </div>

                <div>
                  <button
                    type="button"
                    onClick={() => onSelectCategory?.(item.id)}
                    style={{
                      width: '100%',
                      display: 'inline-flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '0.5rem',
                      borderRadius: '9999px',
                      background: '#E85002',
                      color: '#F9F9F9',
                      padding: '0.75rem 1.25rem',
                      fontSize: '0.85rem',
                      fontWeight: 600,
                      border: 0,
                      cursor: 'pointer',
                      transition: 'background-color 0.2s ease',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.background = '#F16001'
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.background = '#E85002'
                    }}
                  >
                    <span>See Projects</span>
                    <ArrowRight className="w-4 h-4 portfolio-card-btn-arrow" />
                  </button>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
