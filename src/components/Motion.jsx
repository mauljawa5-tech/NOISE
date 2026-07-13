import { motion, useReducedMotion } from 'framer-motion'

const ease = [0.22, 1, 0.36, 1]

export const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease },
  },
}

export const fadeIn = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { duration: 0.6, ease },
  },
}

export const scaleIn = {
  hidden: { opacity: 0, scale: 0.92 },
  show: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.65, ease },
  },
}

export const staggerContainer = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
}

export const staggerFast = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.02,
    },
  },
}

export function MotionSection({ children, className = '', id, variants = fadeUp, ...props }) {
  const reduce = useReducedMotion()

  return (
    <motion.section
      id={id}
      className={className}
      initial={reduce ? false : 'hidden'}
      whileInView="show"
      viewport={{ once: true, amount: 0.12, margin: '0px 0px -60px 0px' }}
      variants={reduce ? undefined : variants}
      {...props}
    >
      {children}
    </motion.section>
  )
}

export function MotionDiv({
  children,
  className = '',
  variants = fadeUp,
  delay = 0,
  ...props
}) {
  const reduce = useReducedMotion()

  return (
    <motion.div
      className={className}
      initial={reduce ? false : 'hidden'}
      whileInView="show"
      viewport={{ once: true, amount: 0.15 }}
      variants={
        reduce
          ? undefined
          : {
              ...variants,
              show: {
                ...variants.show,
                transition: {
                  ...variants.show?.transition,
                  delay,
                },
              },
            }
      }
      {...props}
    >
      {children}
    </motion.div>
  )
}

export function MotionStagger({ children, className = '', fast = false, style }) {
  const reduce = useReducedMotion()

  return (
    <motion.div
      className={className}
      style={style}
      initial={reduce ? false : 'hidden'}
      whileInView="show"
      viewport={{ once: true, amount: 0.1 }}
      variants={reduce ? undefined : fast ? staggerFast : staggerContainer}
    >
      {children}
    </motion.div>
  )
}

export function MotionItem({ children, className = '', variants = fadeUp }) {
  const reduce = useReducedMotion()
  return (
    <motion.div className={className} variants={reduce ? undefined : variants}>
      {children}
    </motion.div>
  )
}

export { motion }
