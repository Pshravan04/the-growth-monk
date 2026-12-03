/**
 * Blog persistence helper backed by localStorage with curated initial articles.
 */

const BLOG_STORAGE_KEY = 'tgm_blogs_v1'
export const BLOG_UPDATED_EVENT = 'tgm:blogs-updated'

export const DEFAULT_BLOGS = [
  {
    id: 'blog-performance-over-promises',
    title: 'Why Growth Is the Only KPI That Matters in Marketing',
    category: 'Growth Strategy',
    readTime: '4 min read',
    publishedAt: '2026-11-18',
    status: 'published',
    excerpt:
      'Likes, reach, and impressions look good in monthly decks — until you check your bank account. Here is how we align every rupee to real business outcomes.',
    content: [
      'Most marketing agencies report vanity numbers because they are easy to inflate. A boosted post can generate thousands of impressions and zero qualified enquiries.',
      'At The Growth Monks, we build every campaign backwards from business outcomes: qualified leads, store/site visits, repeat D2C orders, and lower customer acquisition cost.',
      'When performance marketing, conversion-focused websites, creative direction, and WhatsApp automation work as one connected system, every impression has a clear path to revenue.',
    ],
  },
  {
    id: 'blog-website-conversion-leaks',
    title: '5 Reasons Your Website Gets Traffic But Zero Enquiries',
    category: 'Websites & CRO',
    readTime: '5 min read',
    publishedAt: '2026-11-24',
    status: 'published',
    excerpt:
      'Sending paid ad traffic to a slow, generic website burns budget fast. Fix these five conversion leaks before scaling your ad spend.',
    content: [
      'Your website should do more than look good — it should work hard. If a visitor takes more than three seconds to understand what you do and why they should trust you, they bounce.',
      'Common leaks include buried CTAs, slow mobile load times, generic stock messaging, zero social proof, and clunky multi-step forms without WhatsApp quick-capture.',
      'Fixing conversion rate optimisation before increasing ad spend often doubles lead volume without spending an extra rupee on clicks.',
    ],
  },
  {
    id: 'blog-ai-whatsapp-automation',
    title: 'How AI & WhatsApp Automation Stop Lead Leakage in 2026',
    category: 'AI & Automation',
    readTime: '4 min read',
    publishedAt: '2026-12-01',
    status: 'published',
    excerpt:
      'Responding to a high-intent lead 4 hours later cuts conversion rates dramatically. Intelligent workflows qualify and book prospects in seconds.',
    content: [
      'Speed-to-lead is one of the highest-leverage fixes in modern growth. Whether you sell real estate site visits, academy trials, or B2B contracts, buyers message multiple vendors at once.',
      'By connecting Meta & Google lead forms directly to WhatsApp automation and your CRM, every prospect receives an instant, personalised response and qualification flow.',
      'Less repetitive manual follow-up for your team — and more qualified conversations booked straight onto your calendar.',
    ],
  },
]

export function loadBlogs() {
  try {
    const raw = localStorage.getItem(BLOG_STORAGE_KEY)
    if (!raw) {
      localStorage.setItem(BLOG_STORAGE_KEY, JSON.stringify(DEFAULT_BLOGS))
      return DEFAULT_BLOGS
    }
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed) ? parsed : DEFAULT_BLOGS
  } catch {
    return DEFAULT_BLOGS
  }
}

export function saveBlogs(blogs) {
  localStorage.setItem(BLOG_STORAGE_KEY, JSON.stringify(blogs))
  window.dispatchEvent(new CustomEvent(BLOG_UPDATED_EVENT, { detail: blogs }))
}

export function createBlogPost(input) {
  const blogs = loadBlogs()
  const newPost = {
    id: `blog-${Date.now()}`,
    title: input.title.trim(),
    category: input.category.trim() || 'Growth Insights',
    readTime: input.readTime.trim() || '4 min read',
    publishedAt: input.publishedAt || new Date().toISOString().slice(0, 10),
    status: input.status === 'draft' ? 'draft' : 'published',
    excerpt: input.excerpt.trim(),
    content: Array.isArray(input.content)
      ? input.content
      : String(input.content || '')
          .split(/\n\s*\n/)
          .map((p) => p.trim())
          .filter(Boolean),
  }
  const next = [newPost, ...blogs]
  saveBlogs(next)
  return next
}

export function updateBlogPost(id, patch) {
  const blogs = loadBlogs()
  const next = blogs.map((post) => {
    if (post.id !== id) return post
    const content =
      patch.content === undefined
        ? post.content
        : Array.isArray(patch.content)
          ? patch.content
          : String(patch.content)
              .split(/\n\s*\n/)
              .map((p) => p.trim())
              .filter(Boolean)
    return { ...post, ...patch, content }
  })
  saveBlogs(next)
  return next
}

export function deleteBlogPost(id) {
  const blogs = loadBlogs().filter((p) => p.id !== id)
  saveBlogs(blogs)
  return blogs
}
