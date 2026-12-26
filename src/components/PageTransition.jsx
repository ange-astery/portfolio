import { motion, useReducedMotion } from 'motion/react'

// The page grows out of the clicked dock icon, like an app window opening
function PageTransition({ origin, children }) {
  const reduce = useReducedMotion()
  const transformOrigin = origin ? `${origin.x}px ${origin.y}px` : '50% 50vh'

  return (
    <motion.div
      style={{ transformOrigin }}
      initial={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.35, filter: 'blur(8px)' }}
      animate={reduce ? { opacity: 1 } : { opacity: 1, scale: 1, filter: 'blur(0px)', transitionEnd: { filter: 'none' } }}
      exit={{ opacity: 0, scale: reduce ? 1 : 0.96, transition: { duration: 0.16 } }}
      transition={{ type: 'spring', duration: 0.55, bounce: 0.15 }}
    >
      {children}
    </motion.div>
  )
}

export default PageTransition
