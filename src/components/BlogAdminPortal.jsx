import React, { useEffect, useState } from 'react'
import {
  ArrowLeft,
  Download,
  Eye,
  EyeOff,
  KeyRound,
  Lock,
  LogOut,
  Pencil,
  Plus,
  ShieldCheck,
  Trash2,
  Upload,
} from 'lucide-react'
import {
  authenticatePortal,
  getLockoutStatus,
  logoutPortal,
  updatePortalPassword,
  verifyActiveSession,
} from '@/utils/portalAuth'
import {
  createBlogPost,
  deleteBlogPost,
  loadBlogs,
  saveBlogs,
  updateBlogPost,
} from '@/data/blogStorage'

const EMPTY_FORM = {
  title: '',
  category: 'Growth Strategy',
  readTime: '4 min read',
  publishedAt: new Date().toISOString().slice(0, 10),
  status: 'published',
  excerpt: '',
  content: '',
}

export function BlogAdminPortal({ onExit }) {
  const [checkingSession, setCheckingSession] = useState(true)
  const [session, setSession] = useState(null)

  // Login state
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [authError, setAuthError] = useState('')
  const [authBusy, setAuthBusy] = useState(false)
  const [lockCountdown, setLockCountdown] = useState(0)

  // CMS state
  const [blogs, setBlogs] = useState(() => loadBlogs())
  const [editingId, setEditingId] = useState(null)
  const [form, setForm] = useState(EMPTY_FORM)
  const [statusMsg, setStatusMsg] = useState('')

  // Password change modal/panel
  const [showSecurityPanel, setShowSecurityPanel] = useState(false)
  const [currentPwd, setCurrentPwd] = useState('')
  const [newPwd, setNewPwd] = useState('')
  const [pwdMsg, setPwdMsg] = useState('')

  useEffect(() => {
    let active = true
    verifyActiveSession().then((payload) => {
      if (!active) return
      setSession(payload)
      setCheckingSession(false)
    })
    const lock = getLockoutStatus()
    if (lock.locked) setLockCountdown(lock.remainingSec)
    return () => {
      active = false
    }
  }, [])

  useEffect(() => {
    if (lockCountdown <= 0) return
    const id = setInterval(() => {
      const lock = getLockoutStatus()
      setLockCountdown(lock.locked ? lock.remainingSec : 0)
    }, 1000)
    return () => clearInterval(id)
  }, [lockCountdown])

  const handleLogin = async (e) => {
    e.preventDefault()
    setAuthError('')
    setAuthBusy(true)
    try {
      const res = await authenticatePortal(username, password)
      if (!res.ok) {
        setAuthError(res.error)
        if (res.lock?.locked) setLockCountdown(res.lock.remainingSec)
        return
      }
      const verified = await verifyActiveSession()
      setSession(verified)
      setPassword('')
      setBlogs(loadBlogs())
    } finally {
      setAuthBusy(false)
    }
  }

  const handleLogout = () => {
    logoutPortal()
    setSession(null)
    setUsername('')
    setPassword('')
  }

  const handleSavePost = (e) => {
    e.preventDefault()
    if (editingId) {
      const next = updateBlogPost(editingId, form)
      setBlogs(next)
      setStatusMsg('Article updated.')
    } else {
      const next = createBlogPost(form)
      setBlogs(next)
      setStatusMsg('Article created & saved.')
    }
    setEditingId(null)
    setForm({ ...EMPTY_FORM, publishedAt: new Date().toISOString().slice(0, 10) })
    setTimeout(() => setStatusMsg(''), 3000)
  }

  const handleEdit = (post) => {
    setEditingId(post.id)
    setForm({
      title: post.title,
      category: post.category,
      readTime: post.readTime,
      publishedAt: post.publishedAt,
      status: post.status,
      excerpt: post.excerpt,
      content: Array.isArray(post.content) ? post.content.join('\n\n') : String(post.content || ''),
    })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleDelete = (id, title) => {
    if (!window.confirm(`Delete "${title}" permanently?`)) return
    setBlogs(deleteBlogPost(id))
    if (editingId === id) {
      setEditingId(null)
      setForm(EMPTY_FORM)
    }
    setStatusMsg('Article deleted.')
    setTimeout(() => setStatusMsg(''), 3000)
  }

  const handleToggleStatus = (post) => {
    const nextStatus = post.status === 'published' ? 'draft' : 'published'
    setBlogs(updateBlogPost(post.id, { status: nextStatus }))
  }

  const handleExportJson = () => {
    const blob = new Blob([JSON.stringify(blogs, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `growth-monks-blogs-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  const handleImportJson = (e) => {
    const file = e.target.files?.[0]
    if (!file) return
    const reader = new FileReader()
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result || '[]'))
        if (!Array.isArray(parsed)) throw new Error('Invalid format')
        saveBlogs(parsed)
        setBlogs(parsed)
        setStatusMsg(`Imported ${parsed.length} articles.`)
      } catch {
        setStatusMsg('Invalid JSON backup file.')
      }
      setTimeout(() => setStatusMsg(''), 3500)
    }
    reader.readAsText(file)
    e.target.value = ''
  }

  const handlePasswordChange = async (e) => {
    e.preventDefault()
    setPwdMsg('')
    const res = await updatePortalPassword(currentPwd, newPwd)
    if (!res.ok) {
      setPwdMsg(res.error)
      return
    }
    setCurrentPwd('')
    setNewPwd('')
    setPwdMsg('Password rotated with new PBKDF2-SHA256 salt.')
  }

  const inputStyle = {
    width: '100%',
    borderRadius: '0.75rem',
    border: '1px solid #2E2E2E',
    background: '#111111',
    color: '#F9F9F9',
    padding: '0.7rem 0.9rem',
    fontSize: '0.9rem',
  }

  if (checkingSession) {
    return (
      <div style={{ minHeight: '100svh', background: '#050505', color: '#F9F9F9', display: 'grid', placeItems: 'center' }}>
        <span style={{ fontFamily: 'monospace', color: '#E85002' }}>Verifying secure session…</span>
      </div>
    )
  }

  if (!session) {
    return (
      <div
        style={{
          minHeight: '100svh',
          background: '#050505',
          color: '#F9F9F9',
          display: 'grid',
          placeItems: 'center',
          padding: '1.5rem',
        }}
      >
        <div
          style={{
            width: 'min(100%, 27rem)',
            borderRadius: '1.5rem',
            border: '1px solid #2A2A2A',
            background: '#0B0B0B',
            padding: '2rem',
            boxShadow: '0 28px 80px rgba(0,0,0,0.75)',
          }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                fontSize: '0.75rem',
                fontFamily: 'monospace',
                color: '#E85002',
                textTransform: 'uppercase',
              }}
            >
              <Lock className="w-3.5 h-3.5" />
              Private Editorial Portal
            </span>
            <button
              type="button"
              onClick={onExit}
              style={{
                background: 'transparent',
                border: '1px solid #2E2E2E',
                color: '#A7A7A7',
                borderRadius: '9999px',
                padding: '0.35rem 0.8rem',
                fontSize: '0.75rem',
                cursor: 'pointer',
              }}
            >
              Back to Site
            </button>
          </div>

          <h1 style={{ marginTop: '1rem', fontSize: '1.55rem', fontWeight: 600 }}>
            The Growth Monks CMS
          </h1>
          <p style={{ marginTop: '0.35rem', fontSize: '0.85rem', color: '#8A8A8A', lineHeight: 1.5 }}>
            PBKDF2-SHA256 hashed authentication &middot; HMAC session token &middot; Brute-force lockout.
          </p>

          <form onSubmit={handleLogin} style={{ marginTop: '1.4rem', display: 'grid', gap: '0.95rem' }}>
            <div>
              <label htmlFor="portal-user" style={{ display: 'block', fontSize: '0.75rem', color: '#A7A7A7', marginBottom: '0.35rem' }}>
                Admin Username
              </label>
              <input
                id="portal-user"
                type="text"
                autoComplete="username"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter username"
                style={inputStyle}
              />
            </div>

            <div>
              <label htmlFor="portal-pass" style={{ display: 'block', fontSize: '0.75rem', color: '#A7A7A7', marginBottom: '0.35rem' }}>
                Password
              </label>
              <div style={{ position: 'relative' }}>
                <input
                  id="portal-pass"
                  type={showPassword ? 'text' : 'password'}
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter password"
                  style={{ ...inputStyle, paddingRight: '2.75rem' }}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  aria-label={showPassword ? 'Hide password' : 'Show password'}
                  style={{
                    position: 'absolute',
                    right: '0.65rem',
                    top: '50%',
                    transform: 'translateY(-50%)',
                    background: 'transparent',
                    border: 0,
                    color: '#8A8A8A',
                    cursor: 'pointer',
                  }}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {authError && (
              <p style={{ margin: 0, fontSize: '0.82rem', color: '#FF6B4A', lineHeight: 1.45 }}>
                {authError}
              </p>
            )}

            <button
              type="submit"
              disabled={authBusy || lockCountdown > 0}
              style={{
                marginTop: '0.25rem',
                borderRadius: '9999px',
                border: 0,
                background: '#E85002',
                color: '#F9F9F9',
                padding: '0.8rem 1.4rem',
                fontSize: '0.88rem',
                fontWeight: 600,
                cursor: lockCountdown > 0 ? 'not-allowed' : 'pointer',
                opacity: authBusy || lockCountdown > 0 ? 0.65 : 1,
              }}
            >
              {lockCountdown > 0
                ? `Locked (${lockCountdown}s)`
                : authBusy
                  ? 'Verifying Hash…'
                  : 'Sign In to Portal'}
            </button>
          </form>
        </div>
      </div>
    )
  }

  return (
    <div style={{ minHeight: '100svh', background: '#050505', color: '#F9F9F9', padding: '2rem 1.25rem 4rem' }}>
      <div style={{ maxWidth: '72rem', margin: '0 auto', display: 'grid', gap: '1.75rem' }}>
        {/* Top Bar */}
        <header
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '1rem',
            paddingBottom: '1.25rem',
            borderBottom: '1px solid #222222',
          }}
        >
          <div>
            <span style={{ fontSize: '0.72rem', fontFamily: 'monospace', color: '#E85002', textTransform: 'uppercase' }}>
              <ShieldCheck className="w-3.5 h-3.5 inline mr-1" />
              Authenticated as {session.sub}
            </span>
            <h1 style={{ margin: '0.25rem 0 0', fontSize: '1.65rem', fontWeight: 600 }}>
              Blog Management Portal
            </h1>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
            <button
              type="button"
              onClick={onExit}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                borderRadius: '9999px',
                border: '1px solid #333333',
                background: '#111111',
                color: '#F9F9F9',
                padding: '0.55rem 1rem',
                fontSize: '0.8rem',
                cursor: 'pointer',
              }}
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>View Website</span>
            </button>

            <button
              type="button"
              onClick={() => setShowSecurityPanel((s) => !s)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                borderRadius: '9999px',
                border: '1px solid #333333',
                background: '#111111',
                color: '#F9F9F9',
                padding: '0.55rem 1rem',
                fontSize: '0.8rem',
                cursor: 'pointer',
              }}
            >
              <KeyRound className="w-3.5 h-3.5 text-[#E85002]" />
              <span>Change Password</span>
            </button>

            <button
              type="button"
              onClick={handleLogout}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                borderRadius: '9999px',
                border: '1px solid rgba(232,80,2,0.5)',
                background: 'rgba(232,80,2,0.12)',
                color: '#F9F9F9',
                padding: '0.55rem 1rem',
                fontSize: '0.8rem',
                cursor: 'pointer',
              }}
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </header>

        {/* Security Panel */}
        {showSecurityPanel && (
          <form
            onSubmit={handlePasswordChange}
            style={{
              borderRadius: '1.25rem',
              border: '1px solid rgba(232,80,2,0.45)',
              background: '#0D0D0D',
              padding: '1.25rem',
              display: 'grid',
              gap: '0.85rem',
            }}
          >
            <strong style={{ fontSize: '0.95rem' }}>Rotate Admin Password (PBKDF2-SHA256)</strong>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(13rem, 1fr))', gap: '0.75rem' }}>
              <input
                type="password"
                required
                placeholder="Current password"
                value={currentPwd}
                onChange={(e) => setCurrentPwd(e.target.value)}
                style={inputStyle}
              />
              <input
                type="password"
                required
                minLength={8}
                placeholder="New password (min 8 chars)"
                value={newPwd}
                onChange={(e) => setNewPwd(e.target.value)}
                style={inputStyle}
              />
              <button
                type="submit"
                style={{
                  borderRadius: '0.75rem',
                  border: 0,
                  background: '#E85002',
                  color: '#F9F9F9',
                  padding: '0.7rem 1rem',
                  fontWeight: 600,
                  cursor: 'pointer',
                }}
              >
                Update Hash
              </button>
            </div>
            {pwdMsg && <p style={{ margin: 0, fontSize: '0.82rem', color: '#D9C3AB' }}>{pwdMsg}</p>}
          </form>
        )}

        {statusMsg && (
          <div
            style={{
              padding: '0.8rem 1rem',
              borderRadius: '0.85rem',
              background: 'rgba(232,80,2,0.14)',
              border: '1px solid #E85002',
              fontSize: '0.86rem',
            }}
          >
            {statusMsg}
          </div>
        )}

        {/* Create / Edit Form + Posts List */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(20rem, 1fr))', gap: '1.5rem', alignItems: 'start' }}>
          {/* Editor */}
          <form
            onSubmit={handleSavePost}
            style={{
              borderRadius: '1.25rem',
              border: '1px solid #262626',
              background: '#0B0B0B',
              padding: '1.5rem',
              display: 'grid',
              gap: '0.9rem',
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h2 style={{ margin: 0, fontSize: '1.15rem', fontWeight: 600 }}>
                {editingId ? 'Edit Article' : 'Publish New Article'}
              </h2>
              {editingId && (
                <button
                  type="button"
                  onClick={() => {
                    setEditingId(null)
                    setForm(EMPTY_FORM)
                  }}
                  style={{
                    background: 'transparent',
                    border: '1px solid #333333',
                    color: '#A7A7A7',
                    borderRadius: '9999px',
                    padding: '0.3rem 0.75rem',
                    fontSize: '0.75rem',
                    cursor: 'pointer',
                  }}
                >
                  Cancel Edit
                </button>
              )}
            </div>

            <input
              type="text"
              required
              placeholder="Article Title"
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              style={inputStyle}
            />

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
              <input
                type="text"
                required
                placeholder="Category (e.g. Performance)"
                value={form.category}
                onChange={(e) => setForm({ ...form, category: e.target.value })}
                style={inputStyle}
              />
              <input
                type="text"
                placeholder="Read time (e.g. 4 min read)"
                value={form.readTime}
                onChange={(e) => setForm({ ...form, readTime: e.target.value })}
                style={inputStyle}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.75rem' }}>
              <input
                type="date"
                value={form.publishedAt}
                onChange={(e) => setForm({ ...form, publishedAt: e.target.value })}
                style={inputStyle}
              />
              <select
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
                style={inputStyle}
              >
                <option value="published">Published (Live)</option>
                <option value="draft">Draft (Hidden)</option>
              </select>
            </div>

            <textarea
              rows={2}
              required
              placeholder="Short excerpt shown on the blog card…"
              value={form.excerpt}
              onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
              style={{ ...inputStyle, resize: 'vertical' }}
            />

            <textarea
              rows={7}
              required
              placeholder="Full article body (separate paragraphs with a blank line)…"
              value={form.content}
              onChange={(e) => setForm({ ...form, content: e.target.value })}
              style={{ ...inputStyle, resize: 'vertical' }}
            />

            <button
              type="submit"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.45rem',
                borderRadius: '9999px',
                border: 0,
                background: '#E85002',
                color: '#F9F9F9',
                padding: '0.8rem 1.4rem',
                fontSize: '0.88rem',
                fontWeight: 600,
                cursor: 'pointer',
              }}
            >
              <Plus className="w-4 h-4" />
              <span>{editingId ? 'Save Changes' : 'Create Article'}</span>
            </button>
          </form>

          {/* Existing Articles */}
          <div style={{ display: 'grid', gap: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.5rem' }}>
              <h2 style={{ margin: 0, fontSize: '1.15rem', fontWeight: 600 }}>
                All Articles ({blogs.length})
              </h2>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button
                  type="button"
                  onClick={handleExportJson}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                    borderRadius: '9999px',
                    border: '1px solid #333333',
                    background: '#111111',
                    color: '#F9F9F9',
                    padding: '0.4rem 0.85rem',
                    fontSize: '0.75rem',
                    cursor: 'pointer',
                  }}
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Export JSON</span>
                </button>
                <label
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.35rem',
                    borderRadius: '9999px',
                    border: '1px solid #333333',
                    background: '#111111',
                    color: '#F9F9F9',
                    padding: '0.4rem 0.85rem',
                    fontSize: '0.75rem',
                    cursor: 'pointer',
                  }}
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>Import JSON</span>
                  <input type="file" accept="application/json" onChange={handleImportJson} style={{ display: 'none' }} />
                </label>
              </div>
            </div>

            {blogs.map((post) => (
              <div
                key={post.id}
                style={{
                  borderRadius: '1rem',
                  border: '1px solid #262626',
                  background: '#0B0B0B',
                  padding: '1.1rem 1.2rem',
                  display: 'grid',
                  gap: '0.6rem',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem' }}>
                  <span style={{ fontSize: '0.72rem', fontFamily: 'monospace', color: '#E85002', textTransform: 'uppercase' }}>
                    {post.category} &middot; {post.publishedAt}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleToggleStatus(post)}
                    style={{
                      borderRadius: '9999px',
                      border: '1px solid #333333',
                      background: post.status === 'published' ? 'rgba(34,197,94,0.14)' : 'rgba(255,255,255,0.06)',
                      color: post.status === 'published' ? '#4ADE80' : '#A7A7A7',
                      padding: '0.2rem 0.65rem',
                      fontSize: '0.7rem',
                      fontWeight: 600,
                      textTransform: 'uppercase',
                      cursor: 'pointer',
                    }}
                  >
                    {post.status}
                  </button>
                </div>

                <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 600 }}>{post.title}</h3>
                <p style={{ margin: 0, fontSize: '0.84rem', color: '#A7A7A7', lineHeight: 1.5 }}>{post.excerpt}</p>

                <div style={{ display: 'flex', gap: '0.5rem', marginTop: '0.25rem' }}>
                  <button
                    type="button"
                    onClick={() => handleEdit(post)}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                      borderRadius: '9999px',
                      border: '1px solid #333333',
                      background: '#161616',
                      color: '#F9F9F9',
                      padding: '0.4rem 0.85rem',
                      fontSize: '0.76rem',
                      cursor: 'pointer',
                    }}
                  >
                    <Pencil className="w-3.5 h-3.5" />
                    <span>Edit</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(post.id, post.title)}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.35rem',
                      borderRadius: '9999px',
                      border: '1px solid rgba(239,68,68,0.4)',
                      background: 'rgba(239,68,68,0.1)',
                      color: '#FCA5A5',
                      padding: '0.4rem 0.85rem',
                      fontSize: '0.76rem',
                      cursor: 'pointer',
                    }}
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    <span>Delete</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
