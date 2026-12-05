import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react'
import { Howl } from 'howler'
import { BEATS, durToSec } from '../data/mock'
import { strum } from '../lib/pluck'

const PlayerCtx = createContext(null)

/**
 * Lecteur global.
 * - Si un beat a un `src` (fichier audio), il est joué via Howler.
 * - Sinon (données mock), la lecture est simulée : la progression avance en temps réel.
 */
export function PlayerProvider({ children }) {
  const [queue] = useState(BEATS)
  const [current, setCurrent] = useState(BEATS[0])
  const [playing, setPlaying] = useState(false)
  const [time, setTime] = useState(0)
  const [volume, setVolume] = useState(0.8)
  const howl = useRef(null)
  const duration = current ? durToSec(current.dur) : 0

  // Charge le son réel si disponible
  useEffect(() => {
    howl.current?.unload()
    howl.current = current?.src ? new Howl({ src: [current.src], html5: true, volume }) : null
    setTime(0)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [current?.id])

  useEffect(() => { howl.current?.volume(volume) }, [volume])

  const next = useCallback(() => {
    setCurrent((c) => {
      const i = queue.findIndex((b) => b.id === c?.id)
      return queue[(i + 1) % queue.length]
    })
  }, [queue])

  const prev = useCallback(() => {
    if (time > 3) { setTime(0); howl.current?.seek(0); return }
    setCurrent((c) => {
      const i = queue.findIndex((b) => b.id === c?.id)
      return queue[(i - 1 + queue.length) % queue.length]
    })
  }, [queue, time])

  // Horloge de lecture
  useEffect(() => {
    if (!playing) { howl.current?.pause(); return }
    howl.current?.play()
    // Pas encore de vrai fichier audio : un accord de tsambi signale le départ
    if (!howl.current) strum()
    const id = setInterval(() => {
      setTime((t) => {
        const nt = howl.current ? howl.current.seek() : t + 0.25
        if (nt >= duration) { next(); return 0 }
        return nt
      })
    }, 250)
    return () => clearInterval(id)
  }, [playing, duration, next])

  const play = useCallback((beat) => {
    if (beat && beat.id !== current?.id) { setCurrent(beat); setPlaying(true); return }
    setPlaying((p) => !p)
  }, [current])

  const seek = useCallback((ratio) => {
    const t = Math.max(0, Math.min(1, ratio)) * duration
    setTime(t); howl.current?.seek(t)
  }, [duration])

  const isPlaying = useCallback((id) => playing && current?.id === id, [playing, current])

  const value = useMemo(() => ({ current, playing, time, duration, volume, setVolume, play, next, prev, seek, isPlaying }),
    [current, playing, time, duration, volume, play, next, prev, seek, isPlaying])

  return <PlayerCtx.Provider value={value}>{children}</PlayerCtx.Provider>
}

export const usePlayer = () => useContext(PlayerCtx)
