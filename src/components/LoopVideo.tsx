import { useEffect, useRef, useState } from 'react'
import { poster, video } from '../lib/media'
import { reducedMotion } from '../lib/motion'

type Props = { slug: string; label: string; className?: string }

// Muted, looping, no audio. Plays only while on screen. Reduced motion shows the poster.
export function LoopVideo({ slug, label, className }: Props) {
  const ref = useRef<HTMLVideoElement>(null)
  const [paused, setPaused] = useState(reducedMotion())
  const onScreen = useRef(false)
  // The poster frame is fetched only when the section is close to the viewport.
  const [near, setNear] = useState(false)
  const wrap = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = wrap.current
    if (!el) return
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true)
          io.disconnect()
        }
      },
      { rootMargin: '600px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (paused) {
      el.pause()
      return
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        onScreen.current = entry.isIntersecting
        if (entry.isIntersecting && !document.hidden) el.play().catch(() => {})
        else el.pause()
      },
      { threshold: 0.25 },
    )
    io.observe(el)
    // A background tab pauses the loop. Returning to it resumes only if the section is on screen.
    const onVisibility = () => {
      if (document.hidden) el.pause()
      else if (onScreen.current) el.play().catch(() => {})
    }
    document.addEventListener('visibilitychange', onVisibility)
    return () => {
      io.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [paused])

  return (
    <div ref={wrap} className={`loop ${className ?? ''}`}>
      <video
        ref={ref}
        src={video(slug)}
        poster={near ? poster(slug) : undefined}
        muted
        loop
        playsInline
        preload="none"
        aria-label={label}
      />
      <button
        type="button"
        className="loop__toggle"
        onClick={() => setPaused((p) => !p)}
      >
        {paused ? 'Play' : 'Pause'} footage
      </button>
    </div>
  )
}
