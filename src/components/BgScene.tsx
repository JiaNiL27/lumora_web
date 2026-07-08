import { useEffect, useRef, useState } from 'react'
import bgScene from '../img/lumora_v1.mp4'
import bgPoster from '../img/lumora.png'

// Seconds before a clip ends to begin cross-dissolving into the fresh copy.
// Must match the CSS opacity transition on .bg-scene-video so the seam is
// fully masked by the fade.
const FADE = 0.9

/**
 * Fixed dreamy background. Two stacked copies of the same clip cross-dissolve
 * at the loop point, hiding the video's non-matching first/last frame so the
 * loop reads as smooth instead of a hard cut. Falls back to the still poster
 * under prefers-reduced-motion.
 */
export default function BgScene() {
  const a = useRef<HTMLVideoElement>(null)
  const b = useRef<HTMLVideoElement>(null)
  const [active, setActive] = useState(0)
  const switching = useRef(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const refs = [a.current, b.current]
    const cur = refs[active]
    if (!cur) return

    cur.play().catch(() => {})
    switching.current = false

    const onTime = () => {
      if (switching.current || !cur.duration) return
      if (cur.currentTime >= cur.duration - FADE) {
        switching.current = true
        const next = refs[active ^ 1]
        if (next) {
          next.currentTime = 0
          next.play().catch(() => {})
        }
        setActive((i) => i ^ 1)
      }
    }

    cur.addEventListener('timeupdate', onTime)
    return () => cur.removeEventListener('timeupdate', onTime)
  }, [active])

  return (
    <div className="bg-scene" aria-hidden="true">
      {[a, b].map((ref, i) => (
        <video
          key={i}
          ref={ref}
          src={bgScene}
          poster={bgPoster}
          muted
          playsInline
          preload="auto"
          className="bg-scene-video"
          style={{ opacity: active === i ? 1 : 0 }}
        />
      ))}
    </div>
  )
}
