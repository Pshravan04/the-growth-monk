import React, { useEffect, useRef } from 'react'

/**
 * Renders a crisp, multi-octave halftone pixel-wave seam matching miscstudio.nl's
 * signature organic dithered transition between light and dark surfaces.
 */
export function SeamDivider({ from = '#F9F9F9', to = '#000000', height = 96 }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    // 1D smooth value noise for organic terrain ridge
    const hash1 = (n) => {
      const s = Math.sin(n * 127.1 + 311.7) * 43758.5453123
      return s - Math.floor(s)
    }

    const noise1D = (x) => {
      const i = Math.floor(x)
      const f = x - i
      const u = f * f * (3 - 2 * f)
      return hash1(i) * (1 - u) + hash1(i + 1) * u
    }

    const fbm = (x) =>
      0.55 * noise1D(x * 3.5) +
      0.28 * noise1D(x * 8.5 + 4.1) +
      0.17 * noise1D(x * 21.0 + 9.7)

    const draw = () => {
      const width = canvas.parentElement?.clientWidth || window.innerWidth
      const cell = 3 // crisp 3px halftone micro-squares
      const cols = Math.ceil(width / cell)
      const rows = Math.ceil(height / cell)

      canvas.width = cols * cell
      canvas.height = rows * cell

      ctx.fillStyle = from
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      const bayer4 = [
        [0, 8, 2, 10],
        [12, 4, 14, 6],
        [3, 11, 1, 9],
        [15, 7, 13, 5],
      ]

      ctx.fillStyle = to
      for (let x = 0; x < cols; x++) {
        const nx = x / cols
        // Organic terrain ridge centered around ~46% height
        const ridge = 0.24 + 0.44 * fbm(nx * 2.6)
        // Subtle per-column micro-jitter for that stippled vertical texture
        const colJitter = (hash1(x * 1.37) - 0.5) * 0.09

        for (let y = 0; y < rows; y++) {
          const ny = y / rows
          const delta = (ny - (ridge + colJitter)) * 3.8
          const threshold = (bayer4[y % 4][x % 4] + 0.5) / 16
          const microNoise = (hash1(x * 19.31 + y * 47.17) - 0.5) * 0.42

          const prob = Math.max(0, Math.min(1, 0.5 + delta + microNoise))
          if (prob > threshold) {
            ctx.fillRect(x * cell, y * cell, cell, cell)
          }
        }
      }
    }

    draw()
    window.addEventListener('resize', draw)
    return () => window.removeEventListener('resize', draw)
  }, [from, to, height])

  return (
    <div
      aria-hidden="true"
      style={{
        width: '100%',
        height: `${height}px`,
        backgroundColor: to,
        overflow: 'hidden',
        lineHeight: 0,
        marginTop: '-1px',
        marginBottom: '-1px',
      }}
    >
      <canvas
        ref={canvasRef}
        style={{
          display: 'block',
          width: '100%',
          height: '100%',
          imageRendering: 'pixelated',
        }}
      />
    </div>
  )
}
