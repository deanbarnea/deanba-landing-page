import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'motion/react'
import { useLayoutEffect, useRef, useState, type FocusEvent } from 'react'
import type { Video } from '../content/videos'
import { Splice } from './Splice'
import { VideoTile, type PlayVideo } from './VideoTile'

interface ReelProps {
  id: string
  title: string
  videos: Video[]
  onPlay: PlayVideo
}

/**
 * A strip of film. The section pins to the screen and scrolling down runs the strip sideways,
 * one pixel across for each pixel down. With reduced motion it is a plain sideways-scrolling row.
 */
export function Reel({ id, title, videos, onPlay }: ReelProps) {
  const section = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const [travel, setTravel] = useState(0)
  const reduced = useReducedMotion()

  useLayoutEffect(() => {
    const strip = track.current
    if (!strip) return
    const measure = () =>
      setTravel(Math.max(0, strip.offsetWidth - document.documentElement.clientWidth))
    const observer = new ResizeObserver(measure)
    observer.observe(strip)
    observer.observe(document.documentElement)
    return () => observer.disconnect()
  }, [])

  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] })
  const progress = useSpring(scrollYProgress, { stiffness: 220, damping: 36, mass: 0.3 })
  const x = useTransform(() => -progress.get() * travel)
  const skewX = useTransform(useVelocity(progress), [-1, 0, 1], [5, 0, -5])

  // Tabbing to a video that is off screen scrolls the page until the strip shows it.
  const showFocused = (event: FocusEvent<HTMLDivElement>) => {
    const tile = event.target
    if (reduced || !section.current || !tile.matches(':focus-visible')) return
    const { left, right } = tile.getBoundingClientRect()
    if (left >= 0 && right <= document.documentElement.clientWidth) return
    const centered = tile.offsetLeft - (document.documentElement.clientWidth - tile.offsetWidth) / 2
    const top = section.current.getBoundingClientRect().top + window.scrollY
    window.scrollTo({ top: top + Math.min(travel, Math.max(0, centered)), behavior: 'instant' })
  }

  return (
    <section
      ref={section}
      aria-labelledby={id}
      style={reduced ? undefined : { height: `calc(100svh + ${travel}px)` }}
    >
      <div
        className={
          reduced
            ? 'section-y'
            : 'sticky top-0 flex h-svh flex-col justify-center gap-[clamp(0.75rem,3.5svh,2.5rem)] overflow-clip pb-14 md:pb-0'
        }
      >
        <h2 id={id} className="title gutter">
          <Splice>{title}</Splice>
        </h2>
        <div className={reduced ? 'mt-8 overflow-x-auto' : ''}>
          <motion.div
            ref={track}
            onFocus={showFocused}
            style={reduced ? undefined : { x, skewX }}
            className="gutter relative flex w-max gap-[clamp(0.75rem,1.4vw,1.5rem)]"
          >
            {videos.map((video) => (
              <VideoTile
                key={video.number}
                video={video}
                onPlay={onPlay}
                className="rounded-2xl h-[max(11rem,min(100svh-15rem,128vw,50rem))]"
              />
            ))}
          </motion.div>
        </div>
        {!reduced && (
          <div className="gutter" aria-hidden>
            <div className="h-1 overflow-hidden bg-steel">
              <motion.div
                className="h-full origin-left bg-steel-light"
                style={{ scaleX: progress }}
              />
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
