import { motion } from 'motion/react'

const half = (from: string) => ({
  apart: { x: from },
  joined: { x: '0em' },
})

/** Display text cut in half like a film splice. The halves slide together when it comes into view. */
export function Splice({ children, delay = 0 }: { children: string; delay?: number }) {
  const transition = { duration: 0.7, ease: [0.16, 1, 0.3, 1] as const, delay }

  // The unclipped parent watches the viewport: clipped halves would never count as fully visible.
  return (
    <motion.span
      className="relative inline-block"
      initial="apart"
      whileInView="joined"
      viewport={{ once: true, amount: 0.6 }}
    >
      <span className="sr-only">{children}</span>
      <motion.span
        aria-hidden
        className="block [clip-path:inset(-20%_-20%_49%_-20%)]"
        variants={half('-0.35em')}
        transition={transition}
      >
        {children}
      </motion.span>
      <motion.span
        aria-hidden
        className="absolute inset-0 block [clip-path:inset(50%_-20%_-30%_-20%)]"
        variants={half('0.35em')}
        transition={transition}
      >
        {children}
      </motion.span>
    </motion.span>
  )
}
