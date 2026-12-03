import React, { useEffect, useRef, useState } from 'react'

const CLIENT_LOGOS = [
  { name: 'Atul', file: 'ATUL.png' },
  { name: 'IG Chem', file: 'IG-CHEM.png' },
  { name: 'DPCL', file: 'DPCL.png' },
  { name: 'Cloos', file: 'CLOOS.png' },
  { name: 'Dynalog', file: 'DYNALOG.png' },
  { name: 'NIFD Panvel', file: 'NIFD-Panvel-Square-Logo.png' },
  { name: 'Gamethon', file: 'GAMETHON.png' },
  { name: 'Godavari', file: 'GODAVARI.png' },
  { name: 'Fibrotops', file: 'FIBROTOPS.png' },
  { name: 'Akar Abhinav', file: 'AKAR-ABHINAV.png' },
  { name: 'Khyristor Legal', file: 'KHYRISTOR-LEGAL.png' },
  { name: 'Redmatic', file: 'REDMATIC.png' },
  { name: 'Mantra', file: 'MANTRA.png' },
  { name: 'Khatri', file: 'KHATRI.png' },
  { name: 'Vibhuti', file: 'VIBHUTI.png' },
  { name: 'Himanshu Pal', file: 'HIMANSHU-PAL.png' },
  { name: 'SME', file: 'SME.png' },
  { name: 'BB', file: 'BB.png' },
  { name: 'MK', file: 'MK.png' },
]

export function ClientLogoCarousel() {
  const wrapRef = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const el = wrapRef.current
    if (!el) return
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) setInView(true)
      },
      { threshold: 0.12 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div
      ref={wrapRef}
      style={{
        marginTop: '1.75rem',
        paddingTop: '1.5rem',
        borderTop: '1px solid rgba(255, 255, 255, 0.08)',
        opacity: inView ? 1 : 0,
        filter: inView ? 'blur(0px)' : 'blur(10px)',
        transform: inView ? 'translateY(0)' : 'translateY(14px)',
        transition: 'opacity 0.7s cubic-bezier(0.22, 1, 0.36, 1), filter 0.7s cubic-bezier(0.22, 1, 0.36, 1), transform 0.7s cubic-bezier(0.22, 1, 0.36, 1)',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '1rem',
          marginBottom: '1rem',
          flexWrap: 'wrap',
        }}
      >
        <span
          style={{
            fontSize: '0.72rem',
            fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: '0.16em',
            color: '#E85002',
          }}
        >
          Trusted Client Partners
        </span>
        <span style={{ fontSize: '0.78rem', color: '#A7A7A7' }}>
          Industrial &middot; Chemical &middot; Legal &middot; Education &middot; Retail
        </span>
      </div>

      {/* Smooth Blur-Edge Marquee Viewport */}
      <div
        className="marquee"
        aria-label="Client logos"
        style={{
          position: 'relative',
          overflow: 'hidden',
          WebkitMaskImage:
            'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.4) 6%, #000 14%, #000 86%, rgba(0,0,0,0.4) 94%, transparent 100%)',
          maskImage:
            'linear-gradient(90deg, transparent 0%, rgba(0,0,0,0.4) 6%, #000 14%, #000 86%, rgba(0,0,0,0.4) 94%, transparent 100%)',
        }}
      >
        {[0, 1].map((trackIdx) => (
          <ul
            key={trackIdx}
            className="marquee__track"
            aria-hidden={trackIdx === 1}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              paddingBlock: '0.4rem',
              animationDuration: '38s',
            }}
          >
            {CLIENT_LOGOS.map((client) => (
              <li
                key={`${trackIdx}-${client.file}`}
                style={{
                  flex: '0 0 auto',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '136px',
                  height: '66px',
                  borderRadius: '0.9rem',
                  backgroundColor: 'rgba(249, 249, 249, 0.95)',
                  border: '1px solid rgba(255, 255, 255, 0.14)',
                  padding: '0.65rem 1rem',
                  boxShadow: '0 6px 20px rgba(0, 0, 0, 0.25)',
                  transition: 'transform 0.25s ease, border-color 0.25s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = 'translateY(-3px) scale(1.03)'
                  e.currentTarget.style.borderColor = '#E85002'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = 'none'
                  e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.14)'
                }}
              >
                <img
                  src={`/images/clients/${client.file}`}
                  alt={trackIdx === 0 ? `${client.name} logo` : ''}
                  loading="lazy"
                  decoding="async"
                  style={{
                    maxWidth: '100%',
                    maxHeight: '100%',
                    objectFit: 'contain',
                    display: 'block',
                  }}
                />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  )
}
