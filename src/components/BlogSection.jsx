import React, { useEffect, useRef, useState } from 'react'
import { ArrowRight, BookOpen, X } from 'lucide-react'
import { BorderBeam } from '@/components/ui/border-beam'
import { FlipText } from '@/components/ui/flip-text'
import { BLOG_UPDATED_EVENT, loadBlogs } from '@/data/blogStorage'

export function BlogSection({ onOpenEnquiry }) {
  const [blogs, setBlogs] = useState(() => loadBlogs().filter((b) => b.status === 'published'))
  const [activePost, setActivePost] = useState(null)
  const readerDialogRef = useRef(null)

  useEffect(() => {
    const sync = () => {
      setBlogs(loadBlogs().filter((b) => b.status === 'published'))
    }
    window.addEventListener(BLOG_UPDATED_EVENT, sync)
    window.addEventListener('storage', sync)
    return () => {
      window.removeEventListener(BLOG_UPDATED_EVENT, sync)
      window.removeEventListener('storage', sync)
    }
  }, [])

  const openPost = (post) => {
    setActivePost(post)
    readerDialogRef.current?.showModal()
  }

  const closePost = () => {
    readerDialogRef.current?.close()
    setActivePost(null)
  }

  return (
    <section
      className="section"
      id="blog"
      data-surface="void"
      aria-labelledby="blog-title"
    >
      <div className="grain" aria-hidden="true" />
      <div className="shell">
        <div className="section__head">
          <div className="section__intro">
            <span className="eyebrow">Growth Insights &amp; Playbooks</span>
            <h2 className="t-display lines" id="blog-title" data-reveal>
              <span>
                <FlipText duration={1.0}>Ideas built for</FlipText>
              </span>
              <span>
                <span className="soft">
                  <FlipText duration={1.1} delay={0.12}>measurable growth.</FlipText>
                </span>
              </span>
            </h2>
          </div>
          <p className="section__aside" data-reveal>
            Practical notes on performance marketing, conversion websites, creative strategy, and AI
            automation — zero fluff.
          </p>
        </div>

        {blogs.length === 0 ? (
          <div
            style={{
              padding: '2.5rem',
              borderRadius: '1.25rem',
              border: '1px solid #262626',
              background: '#0A0A0A',
              textAlign: 'center',
              color: '#A7A7A7',
            }}
          >
            New growth insights are being published soon.
          </div>
        ) : (
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(18rem, 1fr))',
              gap: '1.25rem',
            }}
          >
            {blogs.map((post, idx) => (
              <article
                key={post.id}
                onClick={() => openPost(post)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    openPost(post)
                  }
                }}
                style={{
                  position: 'relative',
                  padding: '1.6rem',
                  borderRadius: '1.35rem',
                  border: '1px solid #262626',
                  background: 'linear-gradient(180deg, #0D0D0D 0%, #050505 100%)',
                  color: '#F9F9F9',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  gap: '1.15rem',
                  cursor: 'pointer',
                  transition: 'border-color 0.25s ease, transform 0.25s ease',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = '#E85002'
                  e.currentTarget.style.transform = 'translateY(-3px)'
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = '#262626'
                  e.currentTarget.style.transform = 'translateY(0)'
                }}
              >
                <div>
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'center',
                      gap: '0.75rem',
                      fontSize: '0.72rem',
                      fontFamily: 'monospace',
                      textTransform: 'uppercase',
                      letterSpacing: '0.06em',
                    }}
                  >
                    <span style={{ color: '#E85002', fontWeight: 600 }}>{post.category}</span>
                    <span style={{ color: '#7A7A7A' }}>
                      {String(idx + 1).padStart(2, '0')} &middot; {post.readTime}
                    </span>
                  </div>

                  <h3
                    style={{
                      marginTop: '0.9rem',
                      fontSize: '1.25rem',
                      fontWeight: 600,
                      lineHeight: 1.28,
                      color: '#F9F9F9',
                    }}
                  >
                    {post.title}
                  </h3>

                  <p
                    style={{
                      marginTop: '0.7rem',
                      fontSize: '0.9rem',
                      lineHeight: 1.55,
                      color: '#A7A7A7',
                    }}
                  >
                    {post.excerpt}
                  </p>
                </div>

                <div
                  style={{
                    paddingTop: '0.9rem',
                    borderTop: '1px solid #1E1E1E',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    fontSize: '0.82rem',
                  }}
                >
                  <span style={{ color: '#7A7A7A' }}>{post.publishedAt}</span>
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      color: '#F9F9F9',
                      fontWeight: 600,
                    }}
                  >
                    <BookOpen className="w-3.5 h-3.5 text-[#E85002]" />
                    <span>Read Article</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#E85002]" />
                  </span>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>

      {/* Blog Article Reader Bottom Drawer */}
      <dialog
        ref={readerDialogRef}
        closedby="any"
        aria-labelledby="blog-reader-title"
        onClose={() => setActivePost(null)}
        className="detail-dialog"
        style={{
          width: 'min(100vw, 56rem)',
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
        {activePost && (
          <div
            className="detail-drawer-scroll"
            style={{
              position: 'relative',
              zIndex: 1,
              maxHeight: '86svh',
              overflowY: 'auto',
              overscrollBehavior: 'contain',
              padding: '1.25rem 1.85rem 2.25rem',
            }}
          >
            <div
              aria-hidden="true"
              style={{
                width: '3rem',
                height: '4px',
                borderRadius: '9999px',
                background: '#3A3A3A',
                margin: '0 auto 1.15rem',
              }}
            />

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem' }}>
              <span style={{ fontSize: '0.75rem', fontFamily: 'monospace', color: '#E85002', textTransform: 'uppercase' }}>
                {activePost.category} &middot; {activePost.readTime} &middot; {activePost.publishedAt}
              </span>
              <button
                type="button"
                autoFocus
                onClick={closePost}
                aria-label="Close article"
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
              id="blog-reader-title"
              style={{ marginTop: '1rem', fontSize: 'clamp(1.45rem, 2.4vw, 2rem)', fontWeight: 600, lineHeight: 1.2 }}
            >
              {activePost.title}
            </h2>

            <p style={{ marginTop: '0.9rem', fontSize: '1rem', lineHeight: 1.6, color: '#D9C3AB' }}>
              {activePost.excerpt}
            </p>

            <div style={{ marginTop: '1.4rem', display: 'grid', gap: '1rem', borderTop: '1px solid #222222', paddingTop: '1.25rem' }}>
              {activePost.content.map((para, i) => (
                <p key={i} style={{ margin: 0, fontSize: '0.96rem', lineHeight: 1.72, color: '#D4D4D4' }}>
                  {para}
                </p>
              ))}
            </div>

            <div style={{ marginTop: '1.75rem', display: 'flex', justifyContent: 'flex-end' }}>
              <button
                type="button"
                onClick={() => {
                  const title = activePost.title
                  closePost()
                  onOpenEnquiry?.(`Blog · ${title}`)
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
                <span>Let&apos;s Build Growth</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}
      </dialog>
    </section>
  )
}
