import { motion, useInView } from 'motion/react'
import { useRef, useState } from 'react'
import { photos, type Photo } from '../content/photos'
import { Modal } from './Modal'
import { Splice } from './Splice'

/**
 * Photos come in fives: a large one beside two small ones, then a pair.
 * The large one switches sides each time. On phones it takes the full width.
 */
const layout = (index: number) => {
  const place = index % 5
  if (place === 0) {
    const side = Math.floor(index / 5) % 2 === 1 ? 'md:col-start-3' : ''
    return {
      cell: `col-span-6 md:col-span-4 md:row-span-2 ${side}`,
      sizes: '(min-width: 768px) 64vw, 100vw',
    }
  }
  if (place < 3) return { cell: 'col-span-3 md:col-span-2', sizes: '(min-width: 768px) 32vw, 50vw' }
  return { cell: 'col-span-3', sizes: '50vw' }
}

const WIPE = { duration: 1, ease: [0.22, 1, 0.36, 1] as const }

interface PhotoTileProps {
  photo: Photo
  index: number
  /** Already seen in the viewer, so there is nothing left to reveal. */
  seen: boolean
  onOpen: () => void
}

/** The frame wipes up while the photo inside stays put and settles, like a blind being raised. */
function PhotoTile({ photo, index, seen, onOpen }: PhotoTileProps) {
  const ref = useRef<HTMLButtonElement>(null)
  // Loading starts well before the reveal. The browser's own lazy loading would wait for it.
  const near = useInView(ref, { once: true, margin: '900px 0px' })
  const visible = useInView(ref, { once: true, amount: 0.3 })
  const [loaded, setLoaded] = useState(false)
  const shown = seen || (visible && loaded)
  const { cell, sizes } = layout(index)
  const transition = { ...WIPE, delay: index % 5 === 2 || index % 5 === 4 ? 0.12 : 0 }

  return (
    <button
      ref={ref}
      type="button"
      data-media
      data-photo={index}
      onClick={onOpen}
      aria-label={`Enlarge photo: ${photo.alt}`}
      className={`group relative aspect-3/2 size-full overflow-hidden focus-visible:z-10 ${cell}`}
    >
      <motion.span
        className="absolute inset-0 overflow-hidden"
        initial={{ y: '101%' }}
        animate={{ y: shown ? '0%' : '101%' }}
        transition={transition}
      >
        <motion.span
          className="absolute inset-0"
          initial={{ y: '-101%', scale: 1.25 }}
          animate={shown ? { y: '0%', scale: 1 } : { y: '-101%', scale: 1.25 }}
          transition={transition}
        >
          {near && (
            <img
              src={photo.small}
              srcSet={`${photo.small} 900w, ${photo.large} 2000w`}
              sizes={sizes}
              alt={photo.alt}
              decoding="async"
              onLoad={() => setLoaded(true)}
              className="size-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
          )}
        </motion.span>
      </motion.span>
    </button>
  )
}

export function Photography() {
  const [open, setOpen] = useState<number | null>(null)
  const [seen, setSeen] = useState<number[]>([])
  const show = (index: number) => {
    setOpen(index)
    setSeen((list) => (list.includes(index) ? list : [...list, index]))
  }
  const step = (by: number) => open !== null && show((open + by + photos.length) % photos.length)
  const photo = open === null ? null : photos[open]

  return (
    <section
      id="photography"
      className="gutter section-y pt-0"
      aria-labelledby="photography-title"
    >
      <div className="frame">
        <h2 id="photography-title" className="title">
          <Splice>Photography</Splice>
        </h2>
        <div className="mt-[clamp(1.25rem,3vw,2.5rem)] grid grid-flow-dense grid-cols-6 gap-[clamp(0.5rem,1.2vw,1.25rem)]">
          {photos.map((item, index) => (
            <PhotoTile
              key={item.small}
              photo={item}
              index={index}
              seen={seen.includes(index)}
              onOpen={() => show(index)}
            />
          ))}
        </div>
      </div>

      {photo && open !== null && (
        <Modal
          label="Photo viewer"
          origin={() => document.querySelector<HTMLElement>(`[data-photo="${open}"]`)}
          onClose={() => setOpen(null)}
          onKeyDown={(key) => {
            if (key === 'ArrowRight') step(1)
            if (key === 'ArrowLeft') step(-1)
          }}
        >
          <div className="grid h-full grid-rows-[1fr_auto]">
            <div className="grid min-h-0 place-items-center">
              {/* The small version is already loaded, so it shows until the large one arrives. */}
              <img
                data-stage
                src={photo.large}
                alt={photo.alt}
                className="bg-cover"
                style={{
                  aspectRatio: photo.aspect,
                  width: `min(100%, calc((100dvh - 5rem) * ${photo.aspect}))`,
                  backgroundImage: `url(${photo.small})`,
                }}
              />
            </div>
            <div data-fade className="flex h-20 items-center justify-between gap-4 px-4 font-bold sm:px-8">
              <button type="button" onClick={() => step(-1)} className="py-3 pr-4 hover:text-steel-light">
                Previous
              </button>
              <p aria-live="polite" className="font-medium tabular-nums">
                {open + 1} of {photos.length}
              </p>
              <button type="button" onClick={() => step(1)} className="py-3 pl-4 hover:text-steel-light">
                Next
              </button>
            </div>
          </div>
        </Modal>
      )}
    </section>
  )
}
