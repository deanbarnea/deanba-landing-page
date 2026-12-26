import { motion, useInView, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { useEffect, useRef, useState } from 'react'
import tallLoop from '../assets/hero/tall.mp4'
import tallStill from '../assets/hero/tall.webp'
import wideLoop from '../assets/hero/wide.mp4'
import wideStill from '../assets/hero/wide.webp'
import { photos } from '../content/photos'
import { contact, site } from '../content/site'
import { featured } from '../content/videos'
import { PlayIcon } from './PlayIcon'
import { Splice } from './Splice'
import type { PlayVideo } from './VideoTile'
import { WhatsAppIcon } from './WhatsAppIcon'

/** Upright screens get their own edit, cut from the vertical videos. */
const UPRIGHT = '(max-aspect-ratio: 4/5)'
/** Photos the opening cuts through before the showreel starts. */
const cuts = [0, 6, 14, 3, 8, 11].map((index) => photos[index].small)
/** Milliseconds per shot. Stays under three cuts per second for photosensitive visitors. */
const SHOT = 420
/** On a slow connection, skip the photos after this long and go straight to the video. */
const PATIENCE = 2500

function useOpeningCuts(reduced: boolean) {
  const [shot, setShot] = useState(-1)
  const [landed, setLanded] = useState(reduced)

  useEffect(() => {
    if (reduced) return
    let started = false
    let timer = window.setTimeout(() => {
      started = true
      setLanded(true)
    }, PATIENCE)
    const land = () => {
      setShot(-1)
      setLanded(true)
    }
    const preload = cuts.map((src) => {
      const image = new Image()
      image.src = src
      return image.decode()
    })
    let cancelled = false
    Promise.all(preload)
      .then(() => {
        if (cancelled || started) return
        window.clearTimeout(timer)
        let next = 0
        const cut = () => {
          if (next === cuts.length) return land()
          setShot(next++)
          timer = window.setTimeout(cut, SHOT)
        }
        cut()
      })
      .catch(() => !cancelled && land())
    return () => {
      cancelled = true
      window.clearTimeout(timer)
    }
  }, [reduced])

  return { shot, landed }
}

interface HeroProps {
  onPlay: PlayVideo
  /** True while the full-screen player is open, so the two never play together. */
  covered: boolean
}

export function Hero({ onPlay, covered }: HeroProps) {
  const section = useRef<HTMLElement>(null)
  const clip = useRef<HTMLVideoElement>(null)
  const reduced = useReducedMotion() ?? false
  const { shot, landed } = useOpeningCuts(reduced)
  const visible = useInView(section, { amount: 0.2 })
  const [wanted, setWanted] = useState(!reduced)
  const [playing, setPlaying] = useState(false)
  const [revealed, setRevealed] = useState(false)

  const shouldPlay = landed && visible && wanted && !covered
  useEffect(() => {
    const video = clip.current
    if (!video) return
    // A browser may refuse autoplay, for example in low power mode. The still frame stays up then.
    if (shouldPlay) video.play().catch(() => setWanted(false))
    else video.pause()
  }, [shouldPlay])

  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end start'] })
  const still = [0, 0]
  const stageY = useTransform(scrollYProgress, [0, 1], reduced ? still : [0, 160])
  const stageOpacity = useTransform(scrollYProgress, [0, 0.9], reduced ? [1, 1] : [1, 0.15])
  const firstX = useTransform(scrollYProgress, [0, 1], reduced ? still : [0, -260])
  const lastX = useTransform(scrollYProgress, [0, 1], reduced ? still : [0, 260])

  return (
    <section ref={section} className="relative overflow-clip">
      <motion.div className="absolute inset-0" style={{ y: stageY, opacity: stageOpacity }}>
        {/* Each shot fills the screen. The whole stage eases back slowly as the showreel takes over. */}
        <motion.div
          className="absolute inset-0"
          initial={false}
          animate={{ scale: landed ? 1 : 1.12 }}
          transition={{ duration: 1.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <picture>
            <source srcSet={tallStill} media={UPRIGHT} />
            <img
              src={wideStill}
              alt=""
              fetchPriority="high"
              className="absolute inset-0 size-full object-cover"
            />
          </picture>
          <motion.video
            ref={clip}
            muted
            loop
            playsInline
            aria-hidden
            tabIndex={-1}
            preload={reduced ? 'none' : 'auto'}
            onPlaying={() => {
              setPlaying(true)
              setRevealed(true)
            }}
            onPause={() => setPlaying(false)}
            className="absolute inset-0 size-full object-cover"
            initial={false}
            animate={{ opacity: revealed ? 1 : 0 }}
            transition={{ duration: 0.5 }}
          >
            <source src={tallLoop} media={UPRIGHT} type="video/mp4" />
            <source src={wideLoop} type="video/mp4" />
          </motion.video>
          {cuts.map((src, index) => (
            <img
              key={src}
              src={src}
              alt=""
              className="absolute inset-0 size-full object-cover"
              style={{ opacity: shot === index ? 1 : 0 }}
            />
          ))}
        </motion.div>
        {/* Shades keep the text readable over the brightest shots. */}
        <div className="absolute inset-0 bg-charcoal/15 max-lg:landscape:bg-charcoal/50" />
        <div className="absolute inset-x-0 top-0 h-36 bg-linear-to-b from-charcoal via-charcoal/60 to-transparent" />
      </motion.div>

      <div className="relative flex min-h-svh flex-col">
        <header className="gutter flex items-center justify-between gap-6 py-5 font-medium">
          <nav aria-label="Main">
            <ul className="flex gap-5 sm:gap-8">
              {['Work', 'Photography'].map((label) => (
                <li key={label}>
                  <a href={`#${label.toLowerCase()}`} className="py-2 hover:text-steel-light">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <a href="#contact" className="py-2 hover:text-steel-light">
            Contact
          </a>
        </header>

        <div className="gutter mt-auto bg-linear-to-t from-charcoal via-charcoal/75 via-70% to-transparent pt-28 pb-22 max-lg:landscape:pt-2 md:pb-[clamp(1.5rem,5svh,3.5rem)]">
          <h1 className="display text-[min(20vw,17svh)] sm:text-[min(11.5vw,26svh,13.5rem)] sm:whitespace-nowrap">
            <motion.span className="block sm:inline-block" style={{ x: firstX }}>
              <Splice>{site.firstName}</Splice>
            </motion.span>{' '}
            <motion.span className="block sm:inline-block" style={{ x: lastX }}>
              <Splice delay={0.08}>{site.lastName}</Splice>
            </motion.span>
          </h1>

          <div className="mt-[clamp(0.75rem,3svh,2rem)] flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
            <p className="max-w-[46ch] max-lg:landscape:max-w-none text-[clamp(1.05rem,1.4vw,1.5rem)] leading-normal text-pretty">
              {site.pitch}
            </p>
            <div className="flex flex-wrap items-center gap-3 text-base font-bold whitespace-nowrap sm:text-lg">
              <a
                href={contact.whatsapp.href}
                className="group relative isolate flex items-center gap-3 overflow-hidden rounded-full bg-white py-4 pr-7 pl-5 text-charcoal"
              >
                {/* Green spreads out from the icon on hover. */}
                <span
                  aria-hidden
                  className="absolute top-1/2 left-8 -z-10 aspect-square w-[220%] -translate-1/2 scale-0 rounded-full bg-whatsapp transition-transform duration-500 ease-out group-hover:scale-100 group-focus-visible:scale-100 motion-reduce:transition-none"
                />
                <WhatsAppIcon className="size-6 shrink-0" />
                Message me on WhatsApp
              </a>
              <button
                type="button"
                onClick={(event) => onPlay(featured, event.currentTarget)}
                aria-label={`Watch with sound: ${featured.title}`}
                className="flex items-center gap-3 rounded-full bg-steel px-6 py-4 hover:bg-white hover:text-charcoal"
              >
                <PlayIcon className="size-4 shrink-0" />
                Watch with sound
              </button>
              <button
                type="button"
                onClick={() => setWanted(!playing)}
                aria-label={playing ? 'Pause background video' : 'Play background video'}
                className="grid size-12 place-items-center rounded-full border-2 border-white/70 hover:bg-white hover:text-charcoal"
              >
                {playing ? (
                  <svg viewBox="0 0 12 14" aria-hidden className="size-4" fill="currentColor">
                    <path d="M1 0h3.5v14H1zM7.5 0H11v14H7.5z" />
                  </svg>
                ) : (
                  <PlayIcon className="size-4" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
