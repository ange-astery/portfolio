import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'motion/react'

// Only for a real mouse, and not when the visitor asked for less motion
const enabled = window.matchMedia(
  '(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)',
).matches

function Cursor() {
  const x = useMotionValue(-100)
  const y = useMotionValue(-100)
  const springX = useSpring(x, { stiffness: 500, damping: 40 })
  const springY = useSpring(y, { stiffness: 500, damping: 40 })
  const [big, setBig] = useState(false)

  useEffect(() => {
    if (!enabled) return
    function move(event) {
      x.set(event.clientX)
      y.set(event.clientY)
      setBig(Boolean(event.target.closest?.('a, button')))
    }
    window.addEventListener('pointermove', move)
    return () => window.removeEventListener('pointermove', move)
  }, [x, y])

  if (!enabled) return null

  return (
    <motion.div aria-hidden="true" style={{ x: springX, y: springY }} className="pointer-events-none fixed top-0 left-0 z-50">
      <motion.span animate={{ scale: big ? 3 : 1, opacity: big ? 0.3 : 0.8 }} className="-mt-1.5 -ml-1.5 block h-3 w-3 rounded-full bg-secondary-500" />
    </motion.div>
  )
}

export default Cursor
