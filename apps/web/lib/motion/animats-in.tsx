'use client'

import { motion } from 'motion/react'
import type { Variants } from 'motion/react'
import { fadeUp } from '@/lib/motion/variants'

type Props = {
  children: React.ReactNode
  variants?: Variants
  delay?: number
  className?: string
  amount?: number
}

export function AnimateIn({
  children,
  variants = fadeUp,
  delay = 0,
  className,
  amount = 0.2,
}: Props) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
      variants={{
        ...variants,
        show: {
          ...(typeof variants.show === 'object' ? variants.show : {}),
          transition: {
            ...(typeof variants.show === 'object' && 'transition' in variants.show
              ? (variants.show as { transition?: object }).transition
              : {}),
            delay,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  )
}