import { useEffect, useRef } from 'react'

/**
 * Fond « veillée » : la lune (halo bleu, en haut à droite), le feu (braise
 * qui respire, en bas), un halo bleu qui dérive et des étincelles qui montent.
 */
export default function Background() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let w, h, raf, last = 0

    const sparks = []
    const spawn = (initial = false) => ({
      x: 0.25 + Math.random() * 0.5,
      y: initial ? Math.random() : 1.02,
      vy: 0.00006 + Math.random() * 0.00012,
      sway: Math.random() * Math.PI * 2,
      r: 0.6 + Math.random() * 1.6,
      life: 0.4 + Math.random() * 0.6,
    })
    for (let i = 0; i < 46; i++) sparks.push(spawn(true))

    const resize = () => {
      w = window.innerWidth; h = window.innerHeight
      canvas.width = w * dpr; canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const glow = (x, y, r, rgb, a) => {
      const g = ctx.createRadialGradient(x, y, 0, x, y, r)
      g.addColorStop(0, `rgba(${rgb},${a})`)
      g.addColorStop(1, `rgba(${rgb},0)`)
      ctx.fillStyle = g
      ctx.fillRect(0, 0, w, h)
    }

    const frame = (t) => {
      const dt = Math.min(64, t - last || 16); last = t
      ctx.clearRect(0, 0, w, h)
      const m = Math.max(w, h)

      // La lune
      glow(w * 0.86, h * 0.12, m * 0.38, '0,194,255', 0.08)
      glow(w * 0.86, h * 0.12, m * 0.06, '190,235,255', 0.06)
      // Halo bleu qui dérive
      glow((0.15 + Math.sin(t * 0.00009) * 0.07) * w, (0.35 + Math.cos(t * 0.00007) * 0.08) * h, m * 0.36, '31,111,255', 0.06)
      // Le feu : respire comme une braise
      const breath = 0.5 + 0.5 * Math.sin(t * 0.0011) * Math.sin(t * 0.00037 + 1)
      glow(w * 0.5, h * 1.05, m * (0.42 + breath * 0.05), '255,110,40', 0.09 + breath * 0.04)
      glow(w * 0.5, h * 1.02, m * 0.16, '255,176,32', 0.05 + breath * 0.03)

      // Grille très discrète
      ctx.strokeStyle = 'rgba(255,200,150,0.016)'
      ctx.lineWidth = 1
      ctx.beginPath()
      for (let x = 0; x < w; x += 56) { ctx.moveTo(x + 0.5, 0); ctx.lineTo(x + 0.5, h) }
      for (let y = 0; y < h; y += 56) { ctx.moveTo(0, y + 0.5); ctx.lineTo(w, y + 0.5) }
      ctx.stroke()

      // Étincelles
      for (let i = 0; i < sparks.length; i++) {
        const s = sparks[i]
        s.y -= s.vy * dt
        s.sway += 0.002 * dt
        const px = (s.x + Math.sin(s.sway) * 0.012) * w
        const py = s.y * h
        const fade = Math.max(0, Math.min(1, (s.y - (1 - s.life)) / 0.25))
        const flick = 0.6 + 0.4 * Math.sin(t * 0.02 + i)
        ctx.fillStyle = `rgba(255,${150 + (i % 5) * 18},70,${0.55 * fade * flick})`
        ctx.shadowColor = 'rgba(255,120,40,0.9)'
        ctx.shadowBlur = 6
        ctx.beginPath(); ctx.arc(px, py, s.r, 0, Math.PI * 2); ctx.fill()
        if (fade <= 0) sparks[i] = spawn()
      }
      ctx.shadowBlur = 0

      if (!reduce) raf = requestAnimationFrame(frame)
    }

    resize()
    raf = requestAnimationFrame(frame)
    window.addEventListener('resize', resize)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize) }
  }, [])

  return <canvas ref={ref} aria-hidden="true" style={{ position: 'fixed', inset: 0, width: '100%', height: '100%', zIndex: 0, pointerEvents: 'none' }} />
}
