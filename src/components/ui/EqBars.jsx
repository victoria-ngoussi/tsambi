import styles from './EqBars.module.css'

const HEIGHTS = [10, 16, 12, 18, 9, 14, 11]

export default function EqBars({ count = 7, height = 18, color = 'var(--mustard)', paused = false }) {
  return (
    <span className={styles.eq} style={{ height, color }} aria-hidden="true">
      {HEIGHTS.slice(0, count).map((h, i) => (
        <span
          key={i}
          className={styles.bar}
          style={{
            '--eq-h': `${(h / 18) * height}px`,
            animationDelay: `${i * 0.11}s`,
            animationDuration: `${0.7 + (i % 3) * 0.18}s`,
            animationPlayState: paused ? 'paused' : 'running',
          }}
        />
      ))}
    </span>
  )
}
