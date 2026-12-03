import React, { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { INDUSTRIES } from '@/data/growthMonksData'
import { FlipText } from '@/components/ui/flip-text'

const RADIUS = 6
const CAMERA_Z = 19
const CARD_W = 5.6
const CARD_H = CARD_W / 1.6
const STEP = 1.2
const TILT = 0.2
const LEAN_BACK = 0.1
const TIP_BACK = 2
const LEAN_SPEED = 0.02
const FADE_FROM = 1.15
const FADE_TO = 1.62
const SEG_X = 64

function smoothstep(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)))
  return t * t * (3 - 2 * t)
}

function screenGeometry() {
  const g = new THREE.BufferGeometry()
  const pos = []
  const uv = []
  const idx = []
  const span = CARD_W / RADIUS
  for (let i = 0; i <= SEG_X; i++) {
    const u = i / SEG_X
    const a = (u - 0.5) * span
    const x = RADIUS * Math.sin(a)
    const z = RADIUS * Math.cos(a) - RADIUS
    pos.push(x, -CARD_H / 2, z, x, CARD_H / 2, z)
    uv.push(u, 0, u, 1)
  }
  for (let i = 0; i < SEG_X; i++) {
    const a = i * 2
    idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2)
  }
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3))
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2))
  g.setIndex(idx)
  return g
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(' ')
  let line = ''
  let currY = y
  for (let n = 0; n < words.length; n++) {
    const testLine = line + words[n] + ' '
    if (ctx.measureText(testLine).width > maxWidth && n > 0) {
      ctx.fillText(line.trim(), x, currY)
      line = words[n] + ' '
      currY += lineHeight
    } else {
      line = testLine
    }
  }
  if (line.trim()) ctx.fillText(line.trim(), x, currY)
  return currY
}

const WORK_IMAGES = {
  cafes: '/images/work-cafes.jpg',
  'sports-academy': '/images/work-sports.jpg',
  'fashion-d2c': '/images/work-fashion.jpg',
  'real-estate': '/images/work-real-estate.jpg',
}

function drawCardCanvas(ctx, c, item, img) {
  ctx.save()
  ctx.clearRect(0, 0, c.width, c.height)

  // Rounded card mask directly on canvas
  ctx.beginPath()
  ctx.roundRect(0, 0, c.width, c.height, 44)
  ctx.clip()

  if (img && img.complete && img.naturalWidth > 0) {
    const scale = Math.max(c.width / img.naturalWidth, c.height / img.naturalHeight)
    const dw = img.naturalWidth * scale
    const dh = img.naturalHeight * scale
    const dx = (c.width - dw) / 2
    const dy = (c.height - dh) / 2
    ctx.drawImage(img, dx, dy, dw, dh)

    const scrim = ctx.createLinearGradient(0, 0, 0, c.height)
    scrim.addColorStop(0, 'rgba(0, 0, 0, 0.28)')
    scrim.addColorStop(0.5, 'rgba(0, 0, 0, 0.12)')
    scrim.addColorStop(1, 'rgba(0, 0, 0, 0.86)')
    ctx.fillStyle = scrim
    ctx.fillRect(0, 0, c.width, c.height)
  } else {
    const grad = ctx.createLinearGradient(0, 0, c.width, c.height)
    grad.addColorStop(0, '#0B0B0B')
    grad.addColorStop(1, '#262626')
    ctx.fillStyle = grad
    ctx.fillRect(0, 0, c.width, c.height)
  }

  // Top minimal badge + orange indicator dot
  ctx.fillStyle = 'rgba(249, 249, 249, 0.88)'
  ctx.font = '600 26px "Plus Jakarta Sans", Helvetica, Arial, sans-serif'
  ctx.fillText(item.tag.toUpperCase(), 76, 92)

  ctx.fillStyle = '#E85002'
  ctx.beginPath()
  ctx.arc(c.width - 84, 82, 12, 0, Math.PI * 2)
  ctx.fill()

  // Bottom minimal title + one-line promise
  ctx.fillStyle = '#F9F9F9'
  ctx.font = '600 68px "Plus Jakarta Sans", Helvetica, Arial, sans-serif'
  ctx.fillText(item.title, 76, c.height - 152, c.width - 152)

  ctx.fillStyle = 'rgba(217, 195, 171, 0.94)'
  ctx.font = '400 32px "Plus Jakarta Sans", Helvetica, Arial, sans-serif'
  wrapText(ctx, item.headline, 76, c.height - 92, c.width - 152, 44)

  ctx.restore()
}

function createCardTexture(item, maxAniso, onReady) {
  const c = document.createElement('canvas')
  c.width = 1600
  c.height = 1000
  const ctx = c.getContext('2d')

  drawCardCanvas(ctx, c, item, null)

  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = maxAniso

  const src = WORK_IMAGES[item.id]
  if (src) {
    const img = new Image()
    img.onload = () => {
      drawCardCanvas(ctx, c, item, img)
      tex.needsUpdate = true
      onReady?.()
    }
    img.src = src
  }

  return tex
}

const CARD_VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

const CARD_FRAGMENT_SHADER = `
  uniform sampler2D uMap;
  uniform float uFade;
  uniform float uAlong;
  uniform vec3 uPixelColor;
  varying vec2 vUv;

  float bayer4(vec2 p) {
    int x = int(mod(p.x, 4.0));
    int y = int(mod(p.y, 4.0));
    int idx = x + y * 4;
    if (idx == 0)  return 0.0 / 16.0;
    if (idx == 1)  return 8.0 / 16.0;
    if (idx == 2)  return 2.0 / 16.0;
    if (idx == 3)  return 10.0 / 16.0;
    if (idx == 4)  return 12.0 / 16.0;
    if (idx == 5)  return 4.0 / 16.0;
    if (idx == 6)  return 14.0 / 16.0;
    if (idx == 7)  return 6.0 / 16.0;
    if (idx == 8)  return 3.0 / 16.0;
    if (idx == 9)  return 11.0 / 16.0;
    if (idx == 10) return 1.0 / 16.0;
    if (idx == 11) return 9.0 / 16.0;
    if (idx == 12) return 15.0 / 16.0;
    if (idx == 13) return 7.0 / 16.0;
    if (idx == 14) return 13.0 / 16.0;
    return 5.0 / 16.0;
  }

  void main() {
    vec4 tex = texture2D(uMap, vUv);
    if (tex.a < 0.02) discard;

    if (uFade >= 0.995) {
      gl_FragColor = tex;
      return;
    }

    vec2 grid = floor(vUv * vec2(176.0, 110.0));
    float dither = bayer4(grid);

    // Dissolve from the outer leading/trailing edge inward into crisp pixels
    float edgeDist = uAlong >= 0.0 ? (1.0 - vUv.x) : vUv.x;
    float threshold = clamp(uFade * 1.45 - (1.0 - edgeDist) * 0.45, 0.0, 1.0);

    if (threshold <= dither) {
      discard;
    }

    // Pixelated orange/red fringe along the dissolving border
    float fringe = step(threshold, dither + 0.22);
    vec3 finalRgb = mix(tex.rgb, uPixelColor, fringe * 0.85);
    gl_FragColor = vec4(finalRgb, tex.a);
  }
`

function createCardMaterial(tex) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uMap: { value: tex },
      uFade: { value: 1.0 },
      uAlong: { value: 0.0 },
      uPixelColor: { value: new THREE.Color('#E85002') },
    },
    vertexShader: CARD_VERTEX_SHADER,
    fragmentShader: CARD_FRAGMENT_SHADER,
    transparent: true,
    side: THREE.DoubleSide,
    depthWrite: false,
  })
}

const ORBIT_ITEMS = INDUSTRIES.map((ind, i) => ({
  id: ind.id,
  kind: 'industry',
  title: ind.name,
  tag: 'Industry Blueprint · 2026',
  headline: ind.h1,
  body: ind.fix,
  slug: ind.slug,
  raw: ind,
  theme: i % 2 === 0 ? 'dark' : 'gradient',
}))

const ArrowSvg = () => (
  <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 8h10M9 4l4 4-4 4" />
  </svg>
)

export function WorkOrbit({ onSelectIndustry }) {
  const sectionRef = useRef(null)
  const stageRef = useRef(null)
  const canvasRef = useRef(null)
  const cursorRef = useRef(null)

  const [activeIndex, setActiveIndex] = useState(0)
  const [isEmpty, setIsEmpty] = useState(true)
  const activeIndexRef = useRef(0)
  const isEmptyRef = useRef(true)

  const total = ORBIT_ITEMS.length
  const itemsSignature = ORBIT_ITEMS.map((o) => `${o.id}:${o.title}:${o.headline}`).join('|')
  const activeItem = ORBIT_ITEMS[activeIndex]

  const scrollToIndex = (idx) => {
    const section = sectionRef.current
    if (!section) return
    const clamped = Math.max(0, Math.min(total - 1, idx))
    const top = section.getBoundingClientRect().top + window.scrollY
    const scrollable = section.offsetHeight - window.innerHeight
    const lead = STEP * 1.45
    const totalRotSpan = (total - 1) * STEP + lead * 2
    const targetRot = clamped * STEP
    const p = (targetRot + lead) / totalRotSpan
    const target = top + p * scrollable
    window.scrollTo({ top: target, behavior: 'smooth' })
  }

  const handleAction = (item) => {
    if (item.kind === 'industry') {
      onSelectIndustry(item.raw)
    } else {
      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  useEffect(() => {
    const section = sectionRef.current
    const stage = stageRef.current
    const canvas = canvasRef.current
    const cursorEl = cursorRef.current
    if (!section || !stage || !canvas) return

    let renderer
    try {
      renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      })
    } catch {
      return
    }

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1.5 : 2))
    renderer.outputColorSpace = THREE.SRGBColorSpace

    const scene = new THREE.Scene()
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 100)
    camera.position.set(0, 0, CAMERA_Z)

    const bottle = new THREE.Group()
    bottle.rotation.order = 'ZXY'
    bottle.rotation.z = -TILT
    bottle.rotation.x = LEAN_BACK
    scene.add(bottle)
    bottle.updateMatrixWorld()

    const lead = STEP * 1.45
    const totalRotSpan = (total - 1) * STEP + lead * 2

    let lean = 0
    let rot = -lead
    let scrollRot = -lead
    let hovered = null
    let visible = true
    let running = false

    const yAxis = new THREE.Vector3(0, 1, 0)
    const qUpright = new THREE.Quaternion()
    const qTipped = new THREE.Quaternion()
    const qForward = new THREE.Quaternion().setFromEuler(new THREE.Euler(LEAN_BACK, 0, TILT, 'ZXY'))
    const qBack = new THREE.Quaternion().setFromEuler(
      new THREE.Euler(LEAN_BACK, 0, -TILT * TIP_BACK, 'ZXY')
    )

    const geometry = screenGeometry()
    const maxAniso = renderer.capabilities.getMaxAnisotropy()

    const meshes = ORBIT_ITEMS.map((item, i) => {
      const tex = createCardTexture(item, maxAniso, () => wake())
      const mat = createCardMaterial(tex)
      const mesh = new THREE.Mesh(geometry, mat)
      mesh.userData = { index: i, hover: 0, item, along: 0 }
      scene.add(mesh)
      return mesh
    })

    const readScroll = () => {
      const rect = section.getBoundingClientRect()
      const scrollable = section.offsetHeight - window.innerHeight
      if (scrollable <= 0) {
        scrollRot = -lead
        return
      }
      const p = Math.max(0, Math.min(1, -rect.top / scrollable))
      scrollRot = -lead + p * totalRotSpan
    }

    const pointer = new THREE.Vector2(-9, -9)
    const raycaster = new THREE.Raycaster()
    const pick = () => {
      if (pointer.x < -2) return null
      raycaster.setFromCamera(pointer, camera)
      const hits = raycaster.intersectObjects(meshes, false)
      for (const h of hits) {
        if (Math.abs(h.object.userData.along) < FADE_FROM) return h.object
      }
      return null
    }

    const resize = () => {
      const w = stage.clientWidth || window.innerWidth
      const h = stage.clientHeight || window.innerHeight
      renderer.setSize(w, h, false)
      camera.aspect = w / h
      camera.fov = camera.aspect < 1 ? 58 : 32
      camera.updateProjectionMatrix()
      wake()
    }

    const frame = () => {
      if (!running) return
      readScroll()
      const goal = scrollRot
      const before = rot
      rot += (goal - rot) * 0.14

      const want = Math.max(-1, Math.min(1, (rot - before) / LEAN_SPEED))
      lean += (want - lean) * (Math.abs(want) > Math.abs(lean) ? 0.12 : 0.045)
      if (Math.abs(lean) < 0.0005 && want === 0) lean = 0

      const isPortrait = camera.aspect < 1
      meshes.forEach((m, i) => {
        const along = i * STEP - rot
        m.userData.along = along

        const pop = Math.exp(-(along * along) / 0.22)
        const activeRadius = RADIUS + pop * (isPortrait ? 1.85 : 1.15)

        m.position
          .set(activeRadius * Math.sin(along), 0, activeRadius * Math.cos(along))
          .applyQuaternion(bottle.quaternion)

        qUpright.setFromAxisAngle(yAxis, along)
        qTipped.copy(lean < 0 ? qBack : qForward).multiply(qUpright)
        m.quaternion.copy(qUpright).slerp(qTipped, Math.abs(lean))

        const fade = 1 - smoothstep(0.92, FADE_TO, Math.abs(along))
        m.material.uniforms.uFade.value = fade
        m.material.uniforms.uAlong.value = along
        m.visible = fade > 0.01
        m.renderOrder = Math.round(Math.cos(along) * 100 + pop * 50)

        const isHover = m === hovered
        m.userData.hover += ((isHover ? 1 : 0) - m.userData.hover) * 0.15
        const s = 1 + pop * (isPortrait ? 0.18 : 0.12) + m.userData.hover * 0.04
        m.scale.set(s, s, s)
      })

      const nearestIdx = Math.min(total - 1, Math.max(0, Math.round(rot / STEP)))
      if (nearestIdx !== activeIndexRef.current) {
        activeIndexRef.current = nearestIdx
        setActiveIndex(nearestIdx)
      }

      const emptyNow = Math.abs(rot - nearestIdx * STEP) > STEP * 0.72
      if (emptyNow !== isEmptyRef.current) {
        isEmptyRef.current = emptyNow
        setIsEmpty(emptyNow)
      }

      hovered = pick()
      if (cursorEl) {
        cursorEl.classList.toggle('is-on', !!hovered)
      }
      stage.style.cursor = hovered ? 'none' : 'default'

      renderer.render(scene, camera)

      const settled =
        Math.abs(goal - rot) < 0.0005 &&
        Math.abs(lean) < 0.001 &&
        meshes.every((m) => Math.abs(m.userData.hover - (m === hovered ? 1 : 0)) < 0.005)
      if (settled || !visible) {
        running = false
        return
      }
      requestAnimationFrame(frame)
    }

    function wake() {
      if (running || !visible) return
      running = true
      requestAnimationFrame(frame)
    }

    const onScroll = () => wake()
    const onPointerMove = (e) => {
      const rect = stage.getBoundingClientRect()
      pointer.x = ((e.clientX - rect.left) / rect.width) * 2 - 1
      pointer.y = -((e.clientY - rect.top) / rect.height) * 2 + 1
      if (cursorEl) {
        cursorEl.style.transform = `translate3d(${e.clientX - rect.left}px, ${e.clientY - rect.top}px, 0) translate(-50%, -50%)`
      }
      wake()
    }
    const onPointerLeave = () => {
      pointer.set(-9, -9)
      hovered = null
      if (cursorEl) cursorEl.classList.remove('is-on')
      wake()
    }
    const onClick = () => {
      if (hovered) {
        handleAction(hovered.userData.item)
      }
    }

    const io = new IntersectionObserver(
      (entries) => {
        visible = entries[0]?.isIntersecting ?? true
        if (visible) wake()
      },
      { threshold: 0.01 }
    )
    io.observe(section)

    resize()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', resize)
    stage.addEventListener('pointermove', onPointerMove)
    stage.addEventListener('pointerleave', onPointerLeave)
    canvas.addEventListener('click', onClick)
    wake()

    return () => {
      running = false
      io.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', resize)
      stage.removeEventListener('pointermove', onPointerMove)
      stage.removeEventListener('pointerleave', onPointerLeave)
      canvas.removeEventListener('click', onClick)
      geometry.dispose()
      meshes.forEach((m) => {
        m.material.uniforms?.uMap?.value?.dispose()
        m.material.dispose()
      })
      renderer.dispose()
    }
  }, [total, itemsSignature])

  return (
    <>
    <section
      ref={sectionRef}
      className="work-orbit is-orbit"
      id="work"
      data-surface="light"
      aria-labelledby="work-title"
      style={{ height: '380svh' }}
    >
      <div ref={stageRef} className="work-orbit__stage" tabIndex={-1}>
        <div className="grain" aria-hidden="true" />

        <div className="shell work-orbit__top">
          <span className="eyebrow">Strategy Meets Execution</span>
          <span
            className="counter work-orbit__counter"
            style={{
              opacity: isEmpty ? 0 : 1,
              translate: isEmpty ? '0 0.5rem' : '0 0',
            }}
          >
            <b>{String(activeIndex + 1).padStart(2, '0')}</b> / {String(total).padStart(2, '0')}
          </span>
        </div>

        <h2
          className="work-orbit__title t-mega lines is-in"
          id="work-title"
          style={{
            fontSize: 'clamp(1.45rem, 6.4vw, 6.25rem)',
            maxWidth: '92vw',
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
          }}
        >
          <span style={{ whiteSpace: 'nowrap' }}>
            <FlipText duration={1.05}>Built for growth.</FlipText>
          </span>
          <span style={{ whiteSpace: 'nowrap' }}>
            <span className="soft">
              <span className="gradient-text">Proven by performance.</span>
            </span>
          </span>
        </h2>

        <canvas ref={canvasRef} className="work-orbit__canvas" aria-hidden="true" />

        <span
          ref={cursorRef}
          className="work-orbit__cursor"
          aria-hidden="true"
          style={{ backgroundColor: '#E85002', color: '#F9F9F9' }}
        >
          <span>View</span>
        </span>

        <div
          className="shell work-orbit__caption"
          style={{
            opacity: isEmpty ? 0 : 1,
            translate: isEmpty ? '0 0.75rem' : '0 0',
            pointerEvents: isEmpty ? 'none' : 'auto',
          }}
        >
          <p className="work-orbit__now" aria-live="polite">
            <span className="work__title">{activeItem.title}</span>
            <span className="work__tag">{activeItem.tag}</span>
          </p>
          <div className="work-orbit__nav">
            <button
              className="work-orbit__arrow"
              type="button"
              onClick={() => scrollToIndex(activeIndex - 1)}
              disabled={activeIndex === 0}
              aria-label="Previous item"
            >
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M13 8H3M7 4L3 8l4 4" />
              </svg>
            </button>
            <button
              className="work-orbit__arrow"
              type="button"
              onClick={() => scrollToIndex(activeIndex + 1)}
              disabled={activeIndex === total - 1}
              aria-label="Next item"
            >
              <ArrowSvg />
            </button>
            <button
              type="button"
              className="btn btn--compact"
              data-variant="primary"
              onClick={() => handleAction(activeItem)}
            >
              <span className="btn__copy">
                <span className="btn__label">View industry fix</span>
              </span>
              <span className="btn__reveal" aria-hidden="true">
                <span className="btn__copy">
                  <span className="btn__label">View industry fix</span>
                </span>
              </span>
              <span className="btn__arrow" aria-hidden="true">
                <ArrowSvg />
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>

    <div
      data-surface="light"
      style={{
        background: '#F9F9F9',
        padding: '0 0 clamp(2.5rem, 5vw, 4rem)',
        position: 'relative',
        zIndex: 2,
      }}
    >
      <div className="shell" style={{ display: 'flex', justifyContent: 'center' }}>
        <div
          style={{
            background: '#FFFFFF',
            border: '1px solid rgba(17, 17, 17, 0.12)',
            borderRadius: '1.25rem',
            padding: '1rem 1.35rem',
            maxWidth: 'min(100%, 68rem)',
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '0.65rem',
          }}
        >
          <span
            style={{
              color: '#E85002',
              fontWeight: 700,
              textTransform: 'uppercase',
              fontSize: '0.74rem',
              letterSpacing: '0.08em',
              lineHeight: 1.2,
              textAlign: 'center',
            }}
          >
            Additional Industry Experience
          </span>
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              justifyContent: 'center',
              gap: '0.4rem 0.55rem',
            }}
          >
            {[
              'Manufacturing',
              'Chemical Trading',
              'Logistics',
              'Education',
              'Healthcare',
              'Beauty & Makeup',
              'Kids & Lifestyle',
              'Professional Services',
            ].map((ind) => (
              <span
                key={ind}
                style={{
                  fontSize: '0.82rem',
                  fontWeight: 500,
                  color: '#111111',
                  background: 'rgba(17, 17, 17, 0.04)',
                  border: '1px solid rgba(17, 17, 17, 0.1)',
                  borderRadius: '9999px',
                  padding: '0.3rem 0.75rem',
                  whiteSpace: 'nowrap',
                  lineHeight: 1.35,
                }}
              >
                {ind}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
    </>
  )
}
