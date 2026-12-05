import { useEffect, useRef } from 'react'

/**
 * Waveform canvas déterministe (seed pseudo-aléatoire via sin).
 * `progress` (0→1) colore la partie déjà jouée.
 */
export default function MiniWave({ seed = 1, color = '#1f6fff', bars = 40, height = 32, progress = 0, className, style }) {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const draw = () => {
      const dpr = window.devicePixelRatio || 1
      const w = canvas.clientWidth
      const h = canvas.clientHeight
      if (!w || !h) return
      canvas.width = w * dpr
      canvas.height = h * dpr
      const ctx = canvas.getContext('2d')
      ctx.scale(dpr, dpr)
      ctx.clearRect(0, 0, w, h)
      const gap = 2
      const bw = Math.max(1.5, (w - gap * (bars - 1)) / bars)
      for (let i = 0; i < bars; i++) {
        const n = Math.abs(Math.sin(seed * 12.9898 + i * 0.83) * Math.sin(i * 0.31 + seed))
        const bh = Math.max(3, (0.18 + n * 0.82) * h)
        const x = i * (bw + gap)
        const played = i / bars < progress
        ctx.fillStyle = color
        ctx.globalAlpha = played ? 1 : progress > 0 ? 0.25 : 0.55
        ctx.beginPath()
        if (ctx.roundRect) ctx.roundRect(x, (h - bh) / 2, bw, bh, bw / 2)
        else ctx.rect(x, (h - bh) / 2, bw, bh)
        ctx.fill()
      }
    }
    draw()
    const ro = new ResizeObserver(draw)
    ro.observe(canvas)
    return () => ro.disconnect()
  }, [seed, color, bars, progress])

  return <canvas ref={ref} className={className} style={{ width: '100%', height, ...style }} aria-hidden="true" />
}
