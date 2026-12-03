import React, { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { CASE_STUDIES, INDUSTRIES } from '@/data/growthMonksData'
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

const VERT = /* glsl */ `
uniform float uAlong;
uniform float uSpan;
varying vec2 vUv;
varying float vEdge;
void main() {
  vUv = uv;
  vEdge = abs(uAlong + (uv.x - 0.5) * uSpan);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`

const FRAG = /* glsl */ `
precision highp float;
uniform sampler2D uTex;
uniform float uAspect;
uniform float uRadius;
uniform float uHover;
uniform float uReady;
uniform vec2 uFade;
uniform float uCell;
uniform vec3 uDot;
varying vec2 vUv;
varying float vEdge;
float roundedBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
float hash(vec2 c) { return fract(sin(dot(c, vec2(12.9898, 78.233))) * 43758.5453); }
void main() {
  vec2 p = (vUv - 0.5) * vec2(uAspect, 1.0);
  float d = roundedBox(p, vec2(uAspect, 1.0) * 0.5, uRadius);
  float aa = fwidth(d);
  float mask = 1.0 - smoothstep(-aa, aa, d);
  vec4 tex = texture2D(uTex, vUv);
  float cover = (1.0 - smoothstep(uFade.x, uFade.y, vEdge)) * uReady;
  vec2 cell = floor(gl_FragCoord.xy / uCell);
  vec2 f = fract(gl_FragCoord.xy / uCell) - 0.5;
  float v = cover * 1.5 - hash(cell) * 0.45;
  float side = v >= 1.0 ? 1.0 : (v > 0.0 ? mix(0.5, 1.0, v) : 0.0);
  float inDot = side > 0.0 ? step(max(abs(f.x), abs(f.y)), side * 0.5) : 0.0;
  vec3 col = v >= 1.0 ? tex.rgb : uDot;
  gl_FragColor = vec4(col, mask * inDot);
}`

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

function createCardTexture(item, maxAniso) {
  const c = document.createElement('canvas')
  c.width = 1600
  c.height = 1000
  const ctx = c.getContext('2d')

  if (item.theme === 'gradient') {
    const grad = ctx.createLinearGradient(0, 0, c.width, c.height)
    grad.addColorStop(0, '#000000')
    grad.addColorStop(0.38, '#C10801')
    grad.addColorStop(0.76, '#F16001')
    grad.addColorStop(1, '#D9C3AB')
    ctx.fillStyle = grad
    ctx.fillRect(0, 0, c.width, c.height)
  } else if (item.theme === 'light') {
    ctx.fillStyle = '#FFFFFF'
    ctx.fillRect(0, 0, c.width, c.height)
    ctx.strokeStyle = 'rgba(0,0,0,0.12)'
    ctx.lineWidth = 4
    ctx.strokeRect(2, 2, c.width - 4, c.height - 4)
  } else {
    const grad = ctx.createLinearGradient(0, 0, c.width, c.height)
    grad.addColorStop(0, '#080808')
    grad.addColorStop(1, '#222222')
    ctx.fillStyle = grad
    ctx.fillRect(0, 0, c.width, c.height)
  }

  const fg = item.theme === 'light' ? '#000000' : '#F9F9F9'
  const muted = item.theme === 'light' ? '#646464' : '#D9C3AB'
  const accent = '#E85002'

  // Top label + orange dot
  ctx.fillStyle = muted
  ctx.font = '600 28px "Plus Jakarta Sans", Helvetica, Arial, sans-serif'
  ctx.fillText((item.kind === 'industry' ? item.slug : item.tag).toUpperCase(), 96, 120)

  ctx.fillStyle = accent
  ctx.beginPath()
  ctx.arc(c.width - 104, 110, 14, 0, Math.PI * 2)
  ctx.fill()

  // Headline
  ctx.fillStyle = fg
  ctx.font = '600 72px "Plus Jakarta Sans", Helvetica, Arial, sans-serif'
  const afterTitleY = wrapText(ctx, item.headline, 96, 280, c.width - 192, 86)

  // Body
  ctx.fillStyle = item.theme === 'light' ? '#333333' : 'rgba(249,249,249,0.85)'
  ctx.font = '400 36px "Plus Jakarta Sans", Helvetica, Arial, sans-serif'
  wrapText(ctx, item.body, 96, afterTitleY + 92, c.width - 192, 52)

  // Bottom pills
  const pills = item.tags || [item.title, 'Outcome-Led ROI']
  let px = 96
  const py = c.height - 130
  ctx.font = '600 26px "Plus Jakarta Sans", Helvetica, Arial, sans-serif'
  for (const label of pills) {
    const tw = ctx.measureText(label).width + 52
    ctx.strokeStyle = item.theme === 'light' ? 'rgba(0,0,0,0.22)' : 'rgba(249,249,249,0.35)'
    ctx.lineWidth = 2.5
    ctx.beginPath()
    ctx.roundRect(px, py, tw, 56, 28)
    ctx.stroke()

    ctx.fillStyle = fg
    ctx.fillText(label, px + 26, py + 37)
    px += tw + 18
  }

  const tex = new THREE.CanvasTexture(c)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = maxAniso
  return tex
}

const ORBIT_ITEMS = [
  ...INDUSTRIES.map((ind, i) => ({
    id: ind.id,
    kind: 'industry',
    title: ind.name,
    tag: 'Industry Blueprint · 2026',
    headline: ind.h1,
    body: ind.fix,
    slug: ind.slug,
    raw: ind,
    theme: i % 2 === 0 ? 'dark' : 'gradient',
  })),
  ...CASE_STUDIES.map((cs, i) => ({
    id: cs.id,
    kind: 'case',
    title: cs.client,
    tag: `${cs.industry} · ${cs.metric}`,
    headline: cs.client,
    body: cs.summary,
    tags: cs.tags,
    raw: cs,
    theme: i === 1 ? 'light' : 'dark',
  })),
]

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

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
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
    const dotColor = new THREE.Color('#E85002')

    const meshes = ORBIT_ITEMS.map((item, i) => {
      const tex = createCardTexture(item, maxAniso)
      const mat = new THREE.ShaderMaterial({
        vertexShader: VERT,
        fragmentShader: FRAG,
        transparent: true,
        side: THREE.DoubleSide,
        depthWrite: false,
        extensions: { derivatives: true },
        uniforms: {
          uTex: { value: tex },
          uAspect: { value: CARD_W / CARD_H },
          uRadius: { value: 0.045 },
          uHover: { value: 0 },
          uReady: { value: 1 },
          uFade: { value: new THREE.Vector2(FADE_FROM, FADE_TO) },
          uAlong: { value: 0 },
          uSpan: { value: CARD_W / RADIUS },
          uCell: { value: 4 * renderer.getPixelRatio() },
          uDot: { value: dotColor },
        },
      })
      const mesh = new THREE.Mesh(geometry, mat)
      mesh.userData = { index: i, hover: 0, item }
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
        const u = h.object.material.uniforms
        const a = Math.abs(u.uAlong.value + (h.uv.x - 0.5) * u.uSpan.value)
        if (a < FADE_FROM) return h.object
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

      meshes.forEach((m, i) => {
        const along = i * STEP - rot
        m.position
          .set(RADIUS * Math.sin(along), 0, RADIUS * Math.cos(along))
          .applyQuaternion(bottle.quaternion)

        qUpright.setFromAxisAngle(yAxis, along)
        qTipped.copy(lean < 0 ? qBack : qForward).multiply(qUpright)
        m.quaternion.copy(qUpright).slerp(qTipped, Math.abs(lean))

        m.material.uniforms.uAlong.value = along
        m.renderOrder = Math.round(Math.cos(along) * 100)

        const isHover = m === hovered
        m.userData.hover += ((isHover ? 1 : 0) - m.userData.hover) * 0.15
        m.material.uniforms.uHover.value = m.userData.hover
        const s = 1 + m.userData.hover * 0.035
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
        m.material.uniforms.uTex.value?.dispose()
        m.material.dispose()
      })
      renderer.dispose()
    }
  }, [total])

  return (
    <section
      ref={sectionRef}
      className="work-orbit is-orbit"
      id="work"
      data-surface="light"
      aria-labelledby="work-title"
      style={{ height: '540svh' }}
    >
      <div ref={stageRef} className="work-orbit__stage" tabIndex={-1}>
        <div className="grain" aria-hidden="true" />

        <div className="shell work-orbit__top">
          <span className="eyebrow">Industries &amp; Results</span>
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

        <h2 className="work-orbit__title t-mega lines is-in" id="work-title">
          <span>
            <FlipText duration={1.05}>Built for growth.</FlipText>
          </span>
          <span>
            <span className="soft">
              <span className="gradient-text">Proven results.</span>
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
                <span className="btn__label">
                  {activeItem.kind === 'industry' ? 'View industry fix' : 'Get similar results'}
                </span>
              </span>
              <span className="btn__reveal" aria-hidden="true">
                <span className="btn__copy">
                  <span className="btn__label">
                    {activeItem.kind === 'industry' ? 'View industry fix' : 'Get similar results'}
                  </span>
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
  )
}
