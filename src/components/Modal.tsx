import { animate, useReducedMotion } from 'motion/react'
import { useEffectEvent, useLayoutEffect, useRef, type ReactNode } from 'react'

interface ModalProps {
  label: string
  onClose: () => void
  onKeyDown?: (key: string) => void
  /** The element on the page this opened from. Asked again on closing, as it may have changed. */
  origin: () => HTMLElement | null
  /** Must contain one element marked data-stage: the media that zooms out of and into the origin. */
  children: ReactNode
}

const ZOOM = { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const }

/** Where the stage has to sit, and how small, to cover the origin. */
const covering = (stage: DOMRect, origin: DOMRect) => ({
  x: origin.left + origin.width / 2 - (stage.left + stage.width / 2),
  y: origin.top + origin.height / 2 - (stage.top + stage.height / 2),
  scale: Math.max(origin.width / stage.width, origin.height / stage.height),
})

/** Tiles disappear while their media is lifted out of the page. Plain buttons stay. */
const lift = (origin: HTMLElement | null, lifted: boolean) => {
  if (origin?.dataset.media !== undefined) origin.style.opacity = lifted ? '0' : ''
}

/** Native dialog: traps focus, closes on Escape and returns focus to the opener. */
export function Modal({ label, onClose, onKeyDown, origin, children }: ModalProps) {
  const dialog = useRef<HTMLDialogElement>(null)
  const closing = useRef(false)
  const returnTo = useRef<HTMLElement | null>(null)
  const reduced = useReducedMotion()

  const parts = () => ({
    stage: dialog.current?.querySelector<HTMLElement>('[data-stage]') ?? null,
    surroundings: [...(dialog.current?.querySelectorAll<HTMLElement>('[data-fade]') ?? [])],
  })

  const open = useEffectEvent(() => {
    const from = origin()
    const rect = from?.getBoundingClientRect()
    dialog.current?.showModal()
    const { stage, surroundings } = parts()
    if (reduced || !stage || !rect) return () => {}
    const start = covering(stage.getBoundingClientRect(), rect)
    lift(from, true)
    const running = [
      animate(stage, { x: [start.x, 0], y: [start.y, 0], scale: [start.scale, 1] }, ZOOM),
      animate(surroundings, { opacity: [0, 1] }, { duration: 0.35 }),
    ]
    return () => {
      running.forEach((animation) => animation.stop())
      lift(from, false)
    }
  })

  useLayoutEffect(() => {
    const element = dialog.current
    const undo = open()
    document.documentElement.style.overflow = 'hidden'
    return () => {
      undo()
      element?.close()
      // Only now: the page cannot take focus while the dialog is open.
      returnTo.current?.focus({ preventScroll: true })
      document.documentElement.style.overflow = ''
    }
  }, [])

  const close = async () => {
    if (closing.current) return
    closing.current = true
    const to = origin()
    const { stage, surroundings } = parts()
    if (!reduced && stage && to) {
      const { top, bottom } = to.getBoundingClientRect()
      if (bottom < 0 || top > window.innerHeight) {
        to.scrollIntoView({ block: 'center', behavior: 'instant' })
      }
      lift(to, true)
      const end = covering(stage.getBoundingClientRect(), to.getBoundingClientRect())
      await Promise.all([
        animate(stage, end, { ...ZOOM, duration: 0.45 }),
        animate(stage, { opacity: 0 }, { duration: 0.12, delay: 0.33 }),
        animate(surroundings, { opacity: 0 }, { duration: 0.35 }),
        // The page's own picture returns as the zoomed one fades, so there is no gap.
        new Promise<void>((resolve) =>
          setTimeout(() => {
            lift(to, false)
            resolve()
          }, 320),
        ),
      ])
    }
    returnTo.current = to
    onClose()
  }

  return (
    <dialog
      ref={dialog}
      aria-label={label}
      className="m-0 h-dvh max-h-none w-screen max-w-none overflow-clip bg-transparent text-white backdrop:bg-transparent"
      onCancel={(event) => {
        event.preventDefault()
        close()
      }}
      onKeyDown={(event) => onKeyDown?.(event.key)}
      onClick={(event) => {
        const target = event.target as HTMLElement
        if (!target.closest('button, video, iframe, img, h2, p')) close()
      }}
    >
      <div data-fade className="absolute inset-0 bg-charcoal" />
      {/* First in the dialog so it takes focus. A focused video iframe would swallow Escape. */}
      <button
        type="button"
        data-fade
        onClick={close}
        className="absolute top-3 right-3 z-10 rounded-full bg-steel px-6 py-3 font-bold hover:bg-white hover:text-charcoal sm:top-5 sm:right-5"
      >
        Close
      </button>
      <div className="relative h-full">{children}</div>
    </dialog>
  )
}
