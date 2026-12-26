import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react'
import { useRef, type ReactNode } from 'react'

interface DriftProps {
  children: ReactNode
  /** Starting offset. Eases to zero by the time the block's top is two thirds of the way down the screen. */
  x?: string
  y?: string
  scale?: number
  className?: string
  /** Lets the content use the block's full height. */
  fill?: boolean
}

/** Ties a block's entrance to the scroll position, so it moves only as fast as the visitor does. */
export function Drift({ children, x = '0%', y = '0%', scale = 1, className, fill }: DriftProps) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 65%'] })
  const progress = useSpring(scrollYProgress, { stiffness: 160, damping: 32, mass: 0.4 })
  const style = {
    x: useTransform(progress, [0, 1], [x, '0%']),
    y: useTransform(progress, [0, 1], [y, '0%']),
    scale: useTransform(progress, [0, 1], [scale, 1]),
  }

  // The outer block stays still and is measured. Only the inner one moves.
  return (
    <div ref={ref} className={className}>
      <motion.div className={fill ? 'h-full' : ''} style={reduced ? undefined : style}>
        {children}
      </motion.div>
    </div>
  )
}
